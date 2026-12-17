from pathlib import Path
from urllib.parse import urljoin,urlsplit,unquote
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.request import urlopen
from functools import partial
from lxml import html,etree
import json,csv,sys,re,subprocess
from collections import Counter

root=Path(sys.argv[1]).resolve()
files=sorted(p for p in root.rglob('index.html') if 'development' not in p.relative_to(root).parts)
assert len(files)==156,len(files)
orig=Path(sys.argv[2]).resolve() if len(sys.argv)>2 else None
docs={};routes={}
for p in files:
    rel=p.relative_to(root).as_posix()
    path='/'+rel.removesuffix('index.html')
    d=html.parse(str(p))
    docs[path]=d;routes[path]=p
    assert len(d.xpath('//h1'))==1,(rel,'H1')
    assert d.xpath('//link[@rel="canonical"]/@href')==['https://bagchi.org'+path],rel
    if orig and '/services/' in path:assert p.read_bytes()==(orig/rel).read_bytes(),rel
assert Counter('location' if '/locations/' in p else 'service' if '/services/' in p else 'home' for p in docs)=={'location':96,'service':57,'home':3}
refs=0;targets=set();titles=set();descs=set();plans=set();configs=[];location_groups={}
for path,d in docs.items():
    canonical='https://bagchi.org'+path
    alt=dict(zip(d.xpath('//link[@rel="alternate"]/@hreflang'),d.xpath('//link[@rel="alternate"]/@href')))
    assert set(alt)=={'bn-IN','en-IN','hi-IN','x-default'}
    for u in alt.values():
        dest=docs[urlsplit(u).path]
        assert set(dest.xpath('//link[@rel="alternate"]/@href'))==set(alt.values()),(path,u)
    local='/locations/' in path
    graph=json.loads(d.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
    if local:
        slug=path.strip('/').split('/')[-1]
        lang=d.getroot().get('lang')
        i=['bn','en','hi'].index(lang)
        cfg=json.loads(d.xpath('//script[@id="location-data"]')[0].text);configs.append(cfg)
        assert cfg['slug']==slug
        assert cfg['names'][i] in d.xpath('//h1')[0].text_content()
        title=d.xpath('//title/text()')[0]
        desc=d.xpath('//meta[@name="description"]/@content')[0]
        assert title not in titles and desc not in descs,(path,'duplicate title/desc')
        titles.add(title);descs.add(desc)
        assert len(d.xpath('//*[@id="footerServices"]//a'))==19 and len(d.xpath('//article[@data-svc]'))==19,path
        assert len(d.xpath('//*[@id="service-areas"]//a'))==32
        assert len(d.xpath('//*[@id="service-areas"]//a[@aria-current="page"]'))==1
        assert len(d.xpath('//a[@data-lang]'))==3
        for a in d.xpath('//a[@data-lang]'):
            target=urlsplit(urljoin(canonical,a.get('href'))).path
            assert target==urlsplit(alt[['bn-IN','en-IN','hi-IN'][['bn','en','hi'].index(a.get('data-lang'))]]).path
        assert len(d.xpath('//main/section'))==len(docs['/' if i==0 else '/'+lang+'/'].xpath('//main/section'))
        assert any('location-page.js' in v for v in d.xpath('//script/@src'))
        biz=next(n for n in graph if n['@type']=='LocalBusiness')
        assert biz['address']['postalCode']=='700111' and 'Ghola' in biz['address']['streetAddress'] and biz['@id']=='https://bagchi.org/#business'
        page=next(n for n in graph if n['@type']=='WebPage')
        service=next(n for n in graph if n['@id']==page['mainEntity']['@id'])
        assert service['@type']=='Service' and service['provider']['@id']==biz['@id'] and service['url']==canonical
        place=next(n for n in graph if n['@id']==service['areaServed']['@id'])
        assert place['@type']=='Place' and place['name']==cfg['names'][i]
        assert page['@id']==canonical+'#webpage'
        assert next(n for n in graph if n['@type']=='BreadcrumbList')['itemListElement'][-1]['item']==canonical
        faq=next(n for n in graph if n['@type']=='FAQPage')
        actual=[(f.xpath('.//*[@class="q-text"]')[0].text_content(),f.xpath('.//*[@class="faq-a"]/p')[0].text_content()) for f in d.xpath('//*[@id="faqList"]/*[contains(@class,"faq-item")]')]
        assert actual==[(q['name'],q['acceptedAnswer']['text']) for q in faq['mainEntity']]
        assert actual==[(f[i],f[3+i]) for f in cfg['faqs']]
        assert len(actual)>=10
        assert actual[1][1] not in plans,(path,'duplicate local plan')
        plans.add(actual[1][1])
        # Verify all localized text survives the real JS translation source.
        for el in d.xpath('//*[@data-i18n]'):
            k=el.get('data-i18n')
            if k in cfg['translations']:
                expect=html.fragment_fromstring(cfg['translations'][k][i],create_parent='div').text_content()
                assert el.text_content()==expect,(path,k,el.text_content(),expect)
        assert len(d.xpath('//*[@id="fAddress"]'))==1
        location_groups.setdefault(slug,[]).append(lang)
    elif '/services/' not in path:
        assert len(d.xpath('//*[@id="service-areas"]//a'))==32
    for val in d.xpath('//@href|//@src|//@action|//@poster'):
        if not val or val.startswith(('#','//')) or urlsplit(val).scheme:continue
        assert not val.startswith('/'),(path,val)
        for prefix in ['', '/staging/site']:
            u=urlsplit(urljoin('http://localhost'+prefix+path,val))
            assert u.path.startswith(prefix+'/'),(path,val,prefix)
            target=unquote(u.path[len(prefix):])
            fp=root/target.lstrip('/')
            if fp.is_dir(): fp=fp/'index.html'
            assert fp.is_file(),(path,val,fp)
            targets.add(target)
            if u.fragment and fp.suffix=='.html':
                dd=docs.get(target)
                if dd is None:dd=html.parse(str(fp))
                assert dd.xpath('//*[@id=$id]',id=unquote(u.fragment)),(path,val)
        disk=urlsplit(urljoin(routes[path].as_uri(),val))
        fp=Path(unquote(disk.path));fp=fp/'index.html' if fp.is_dir() else fp
        assert fp.is_file() and fp.is_relative_to(root),(path,val)
        refs+=1
assert len(location_groups)==32 and all(set(x)=={'bn','en','hi'} for x in location_groups.values())
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','x':'http://www.w3.org/1999/xhtml'}
s=etree.parse(str(root/'sitemap.xml'))
urls=s.xpath('//s:loc/text()',namespaces=ns)
assert len(urls)==len(set(urls))==156
assert set(urls)=={'https://bagchi.org'+p for p in docs}
for el in s.xpath('//s:url',namespaces=ns):
    p=urlsplit(el.xpath('./s:loc/text()',namespaces=ns)[0]).path
    assert set(el.xpath('./x:link/@href',namespaces=ns))==set(docs[p].xpath('//link[@rel="alternate"]/@href'))
print(f'PASS: {len(files)} pages, {len(location_groups)} unique locations, {len(titles)} unique localized titles/descriptions, {len(plans)} unique venue guidance paragraphs, {refs} local references (root, subfolder, file), reciprocal hreflang, matching FAQ/schema/sitemap; existing service pages byte-identical.')
# Exercise the actual JS configuration initializer for all pages (no browser required).
js=(root/'source/assets/location-page.js').read_text().split('const GAL_INITIAL =')[0]
node_script="""const vm=require('vm'),fs=require('fs');const input=JSON.parse(fs.readFileSync(0,'utf8'));for(const cfg of input.configs){const ctx={document:{getElementById(){return {textContent:JSON.stringify(cfg)}}}};vm.runInNewContext(input.code+'\\nif(T.h1_title[1]!==cityConfig.translations.h1_title[1]||FAQS[1][4]!==cityConfig.faqs[1][4])throw Error("bad localized hydration");',ctx)}console.log('PASS JS hydration: '+input.configs.length+' location pages');"""
subprocess.run(['node','-e',node_script],input=json.dumps({'code':js,'configs':configs}),text=True,check=True)
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
for base_path,prefix in [(root,''),(root.parent,'/'+root.name)]:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(base_path)))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        for path in set(docs)|targets:
            with urlopen('http://127.0.0.1:'+str(server.server_port)+prefix+path,timeout=8) as r:
                assert r.status==200 and r.read(),path
                if path.endswith('.css'):assert 'text/css' in r.headers.get('Content-Type','')
                if path.endswith('.js'):assert 'javascript' in r.headers.get('Content-Type','')
        print('HTTP PASS:',prefix or '/',len(set(docs)|targets),'page/asset targets')
    finally:server.shutdown();server.server_close()
