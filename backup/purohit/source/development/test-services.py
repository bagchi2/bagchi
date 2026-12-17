from pathlib import Path
from urllib.parse import urlsplit,urljoin,unquote
from lxml import html,etree
import json,re
root=Path('build-purohit/public_html')
base='https://bagchi.org'
files=list(root.glob('**/index.html'))
assert len(files)==60,len(files)
docs={}
for file in files:
 url=base+'/'+file.parent.relative_to(root).as_posix().strip('.')+('/' if file.parent!=root else '')
 doc=html.parse(str(file))
 assert len(doc.xpath('//h1'))==1,(url,'H1')
 assert doc.xpath('//link[@rel="canonical"]/@href')==[url],(url,doc.xpath('//link[@rel="canonical"]/@href'))
 docs[url]=doc
errors=[];total=0
for url,doc in docs.items():
 alts=dict(zip(doc.xpath('//link[@rel="alternate"]/@hreflang'),doc.xpath('//link[@rel="alternate"]/@href')))
 assert len(alts)==4 and set(alts)=={'bn-IN','en-IN','hi-IN','x-default'},url
 for u in alts.values():
  assert u in docs,(url,u)
  assert set(docs[u].xpath('//link[@rel="alternate"]/@href'))==set(alts.values()),(url,u)
 # Every internal href/src and anchor exists; ignore external links, mailto, tel, data URLs.
 for v in doc.xpath('//@href|//@src'):
  u=urlsplit(urljoin(url,v))
  if u.scheme!='https' or u.netloc!='bagchi.org':continue
  f=root/unquote(u.path.lstrip('/'))
  if f.is_dir():f=f/'index.html'
  total+=1
  if not f.is_file():errors.append((url,v,'missing file'));continue
  if u.fragment and f.suffix=='.html':
   dest=docs.get(base+u.path)
   if dest is None:dest=html.parse(str(f))
   if not dest.xpath('//*[@id=$frag]',frag=unquote(u.fragment)):errors.append((url,v,'missing anchor'))
 graph=json.loads(doc.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
 if '/services/' in url:
  types={x['@type'] for x in graph}
  assert types=={'WebSite','WebPage','LocalBusiness','Person','Service','BreadcrumbList','FAQPage'},(url,types)
  fa=next(x for x in graph if x['@type']=='FAQPage')
  visible=[(x.xpath('./summary')[0].text_content().strip(),x.xpath('./p')[0].text_content().strip()) for x in doc.xpath('//div[@class="service-faqs"]/details')]
  assert visible==[(x['name'],x['acceptedAnswer']['text']) for x in fa['mainEntity']],url
  assert doc.xpath('//a[@data-lang]/@href')==[urlsplit(alts[x]).path for x in ['bn-IN','en-IN','hi-IN']],url
 else:
  cards=doc.xpath('//article[@data-svc]');assert len(cards)==19
  assert len(doc.xpath('//*[@id="footerServices"]//a[contains(@href,"/services/")]'))==19
  for c in cards:assert len(c.xpath('./div//a[contains(@href,"/services/")]'))>=1
assert not errors,errors[:20]
sitemap=etree.parse(str(root/'sitemap.xml'));ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','x':'http://www.w3.org/1999/xhtml'}
assert set(sitemap.xpath('//s:loc/text()',namespaces=ns))==set(docs)
for el in sitemap.xpath('//s:url',namespaces=ns):
 loc=el.xpath('./s:loc/text()',namespaces=ns)[0]
 assert set(el.xpath('./x:link/@href',namespaces=ns))==set(docs[loc].xpath('//link[@rel="alternate"]/@href'))
assert (root/'source/development/.htaccess').is_file()
assert (root/'source/assets/site.js').is_file()
assert not (root/'assets').exists()
print(f'PASS: 60 pages, 57 service pages, reciprocal hreflang, 57 matching FAQ schemas, sitemap and {total} verified internal references.')
