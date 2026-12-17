from pathlib import Path
from lxml import html,etree
from urllib.parse import urlsplit, urljoin,unquote
import json,collections,re,csv
R=Path(__file__).resolve().parents[2]
L=['bn','en','hi'];P=['','en/','hi/'];BASE='https://bagchi.org/';rows=list(csv.DictReader(open(R/'source/development/locations.tsv'),delimiter='|'))
expected={r['slug'] for r in rows}
pages={};errors=[];counts=collections.Counter();faq_local={x:set() for x in L};guide_local={x:set() for x in L}
def chk(test,msg):
 if not test:errors.append(msg)
for p in R.glob('**/index.html'):
 if 'source' in p.relative_to(R).parts:continue
 s=html.parse(str(p));rel=p.relative_to(R).as_posix().removesuffix('index.html');url=BASE+rel;pages[url]=(p,s)
id_cache={p:set(s.xpath('//*[@id]/@id')) for p,s in pages.values()}
for u,(p,s) in pages.items():
 lang=s.getroot().get('lang');i=L.index(lang);path=p.relative_to(R).as_posix()
 chk(s.xpath('//link[@rel="canonical"]/@href')==[u],path+' canonical')
 chk(len(s.xpath('//main//h1'))==1,path+' H1')
 ids=s.xpath('//*[@id]/@id');chk(len(ids)==len(set(ids)),path+' duplicate IDs')
 chk(len(s.xpath('//meta[@name="description"]/@content'))==1,path+' description')
 for sel in ['//nav[@class="nav"]//ul[@class="location-nav-list"]/li/a','//*[@id="mobileNav"]//ul[@class="location-nav-list"]/li/a','//footer//ul[@class="location-list"]/li/a']:
  links=[urljoin(u,a.get('href')) for a in s.xpath(sel)];chk(set(links)=={BASE+P[i]+'locations/'+sl+'/' for sl in expected} and len(links)==32,path+' location directory '+sel)
 for sel in ['//nav[@class="nav"]/ul/li/a','//*[@id="mobileNav"]/ul/li/a','//footer//a']:
  chk(BASE+P[i]+'contact/' in [urljoin(u,a.get('href')) for a in s.xpath(sel)],path+' Contact nav')
 a={x.get('hreflang'):x.get('href') for x in s.xpath('//head/link[@rel="alternate"]')}
 chk(set(a)=={'bn-IN','en-IN','hi-IN','x-default'},path+' alternate codes')
 for k,v in a.items():
  chk(v in pages,path+' missing alternate '+v)
  if v in pages:
   alt=pages[v][1].xpath('//head/link[@rel="alternate"]/@href');chk(u in alt,path+' nonreciprocal hreflang')
 for a in s.xpath('//*[@href or @src]'):
  attr='href' if 'href' in a.attrib else 'src';h=a.get(attr)
  if not h or h.startswith(('tel:','mailto:','data:','javascript:','https://','http://','//')):continue
  t=urlsplit(urljoin(u,h));dest=R/unquote(t.path.lstrip('/'))
  if dest.is_dir():dest/= 'index.html'
  chk(dest.exists(),path+' broken: '+h)
  if t.fragment and dest.exists() and dest.suffix=='.html':
   if dest not in id_cache:id_cache[dest]=set(html.parse(str(dest)).xpath('//*[@id]/@id'))
   chk(t.fragment in id_cache[dest],path+' missing hash: '+h)
 j=json.loads(s.xpath('//script[@type="application/ld+json"]')[0].text);graph=j['@graph']
 chk(len(set(x['@id'] for x in graph if '@id' in x))==len([x for x in graph if '@id' in x]),path+' dup schema IDs')
 if '/locations/' in u:
  counts['locations']+=1;c=json.loads(s.xpath('//*[@id="location-data"]')[0].text);fs=c['faqs'];sl=c['slug']
  visible=[(x.xpath('.//*[contains(@class,"q-text")]')[0].text_content(),x.xpath('.//div[contains(@class,"faq-a")]/p')[0].text_content()) for x in s.xpath('//*[@id="faqList"]/div')]
  chk(visible==[(f[i],f[3+i]) for f in fs],path+' FAQ config mismatch')
  fq=next(x for x in graph if x['@type']=='FAQPage')
  chk(visible==[(x['name'],x['acceptedAnswer']['text']) for x in fq['mainEntity']],path+' FAQ schema mismatch')
  chk(len(visible)==12,path+' 12 FAQ')
  faq_local[lang].add(visible[2]);guide_local[lang].add(s.xpath('//*[contains(@class,"location-guidance")]/p')[0].text_content())
  chk(len(s.xpath('//nav[@class="location-crumb"]'))==1,path+' breadcrumb missing')
 elif '/services/' in u:counts['services']+=1
 elif '/contact/' in u:
  counts['contact']+=1;chk(len(s.xpath('//form[@id="enquiryForm"]'))==1,path+' contact form');chk(len(s.xpath('//iframe'))==1,path+' map');chk(any(x['@type']=='ContactPage' for x in graph),path+' contact schema')
 else:counts['home']+=1
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','x':'http://www.w3.org/1999/xhtml'}
sm=etree.parse(str(R/'sitemap.xml'))
children=sm.xpath('/s:sitemapindex/s:sitemap/s:loc/text()',namespaces=ns)
chk(children==[BASE+'sitemap-pages.xml',BASE+'sitemap-services.xml',BASE+'sitemap-locations.xml'],'sitemap index')
urls=[]
sitemap_counts={}
for child in children:
 f=R/urlsplit(child).path.lstrip('/')
 childtree=etree.parse(str(f))
 nodes=childtree.xpath('/s:urlset/s:url',namespaces=ns)
 sitemap_counts[f.name]=len(nodes)
 for a in nodes:
  url=a.xpath('./s:loc/text()',namespaces=ns)[0]
  urls.append(url)
  alternates={x.get('hreflang'):x.get('href') for x in a.xpath('./x:link',namespaces=ns)}
  chk(url in pages,'sitemap unknown URL '+url)
  if url in pages:
   expected_alts={x.get('hreflang'):x.get('href') for x in pages[url][1].xpath('//head/link[@rel="alternate"]')}
   chk(alternates==expected_alts,'sitemap hreflang mismatch '+url)
  else:chk(len(alternates)==4,'sitemap alternate '+url)
  chk(bool(a.xpath('./s:lastmod/text()',namespaces=ns)),'missing lastmod '+url)
  parts=urlsplit(url).path.strip('/').split('/')
  if parts[0] in {'en','hi'}:parts=parts[1:]
  kind=parts[0] if parts and parts[0] in {'services','locations'} else 'pages'
  chk(f.name=='sitemap-'+kind+'.xml','wrong sitemap category '+url)
chk(len(urls)==len(set(urls))==len(pages) and set(urls)==set(pages),'sitemap URL set and uniqueness')
chk(sitemap_counts=={'sitemap-pages.xml':6,'sitemap-services.xml':57,'sitemap-locations.xml':96},'sitemap page counts')
chk('Sitemap: '+BASE+'sitemap.xml' in (R/'robots.txt').read_text(),'robots sitemap index')
for url,(p,s) in pages.items():
 desktop=s.xpath('//header//nav[@class="nav"]/ul/li')
 chk(len(desktop)==7,str(p)+' seven nav items')
 chk(len(s.xpath('//header//nav[@class="nav"]/ul/li/details/summary'))==1,str(p)+' dropdown summary')
 chk(len(s.xpath('//link[contains(@href,"v5-site.css?v=5.1.0")]'))==1,str(p)+' new CSS reference')
 chk(len(s.xpath('//script[contains(@src,"v5-nav.js?v=5.1.0")]'))==1,str(p)+' new JS reference')
print('Sitemap index:',sitemap_counts)
chk(counts=={'locations':96,'services':57,'home':3,'contact':3},'page counts')
chk(all(len(x)==32 for x in faq_local.values()),'FAQ uniqueness')
chk(all(len(x)==32 for x in guide_local.values()),'guidance uniqueness')
print('Pages',len(pages),'types',dict(counts))
print('Local text uniqueness:',{k:len(v) for k,v in guide_local.items()},'FAQ uniqueness:',{k:len(v) for k,v in faq_local.items()})
print('Errors',len(errors));print('\n'.join(errors[:50]));assert not errors
