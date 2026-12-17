"""Tests production root/subfolder URLs, file references, SEO and recovery payloads."""
from pathlib import Path
from urllib.parse import urljoin,urlsplit,unquote
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.request import urlopen
from functools import partial
from lxml import html,etree
from collections import Counter
import json,sys

root=Path(sys.argv[1]).resolve()
pages=sorted(p for p in root.rglob('index.html') if 'development' not in p.relative_to(root).parts)
assert len(pages)==60
assert sum('services' in p.relative_to(root).parts for p in pages)==57
checks=0
all_paths=set()
schema_count=0
for p in pages:
    rel=p.relative_to(root).as_posix()
    doc=html.parse(str(p))
    directory=rel.removesuffix('index.html')
    assert len(doc.xpath('//h1'))==1,rel
    canonical=doc.xpath('//link[@rel="canonical"]/@href')
    assert canonical==['https://bagchi.org/'+directory],(rel,canonical)
    assert len(doc.xpath('//link[@rel="alternate"][@hreflang]'))==4,rel
    graph=json.loads(doc.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
    assert any(n['@type']=='WebPage' for n in graph)
    service='services' in p.relative_to(root).parts
    if service:
        for s in ['Service','LocalBusiness','Person','WebSite','WebPage','BreadcrumbList','FAQPage']:
            assert any(n['@type']==s for n in graph),(rel,s)
        faq=next(n for n in graph if n['@type']=='FAQPage')['mainEntity']
        assert len(faq)==3
        assert all(q['name'] in doc.xpath('//body')[0].text_content() and q['acceptedAnswer']['text'] in doc.xpath('//body')[0].text_content() for q in faq),rel
        schema_count+=1
        for name in ['site.css','service-page.css']:
            v=doc.xpath('//template[@id=$id]/style/text()',id='css-recovery-'+name.replace('.','-'))
            assert v==[(root/'source/assets'/name).read_text()],(rel,name)
        assert doc.xpath('//template[@id="js-recovery-service"]/script/text()')==[(root/'source/assets/service-page.js').read_text()],rel
    assert doc.xpath('//script[@id="local-file-navigation"]'),rel
    for a in doc.xpath('//*[@href or @src or @poster or @action]'):
        for attr in ('href','src','poster','action'):
            raw=a.get(attr)
            if not raw or raw.startswith(('#','//')) or urlsplit(raw).scheme:continue
            assert not raw.startswith('/'),(rel,raw)
            # local disk, root-domain, and prefixed hosting must resolve to identical site targets
            for prefix in ['', 'preview/bagchi/']:
                u=urlsplit(urljoin('http://example.test/'+prefix+directory,raw))
                assert u.path.startswith('/'+prefix),(rel,raw,prefix)
                target=unquote(u.path[len('/'+prefix):])
                fp=root/target
                if fp.is_dir():fp=fp/'index.html'
                assert fp.is_file(),(rel,raw,str(fp))
                all_paths.add('/'+target)
                if u.fragment and fp.suffix=='.html':
                    t=html.parse(str(fp))
                    assert t.xpath('//*[@id=$id]',id=unquote(u.fragment)),(rel,raw,'anchor missing')
            disk=urlsplit(urljoin(p.as_uri(),raw))
            fp=Path(unquote(disk.path))
            if fp.is_dir():fp=fp/'index.html'
            assert fp.is_file() and fp.is_relative_to(root),(rel,raw,disk)
            checks+=1
print(f'PASS {len(pages)} pages, {schema_count} service schema graphs, {checks} local link/asset references under root, subfolder, and file.')
# HTTP test without external dependencies: site root and preview subdirectory.
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
for d,prefix in [(root,''),(root.parent,'/'+root.name)]:
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(d)))
    Thread(target=server.serve_forever,daemon=True).start()
    try:
        for path in all_paths:
            with urlopen('http://127.0.0.1:'+str(server.server_port)+prefix+path,timeout=5) as resp:
                data=resp.read()
                assert resp.status==200 and data,(prefix,path)
                if path.endswith('.css'):assert 'text/css' in resp.headers.get('Content-Type',''),(prefix,path)
                if path.endswith('.js'):assert 'javascript' in resp.headers.get('Content-Type',''),(prefix,path)
        print('HTTP PASS:',prefix or '/',len(all_paths),'page/asset targets')
    finally:server.shutdown();server.server_close()
