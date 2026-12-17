"""Static graph, visible FAQ, links, and optional V5.2 preservation checks."""
from pathlib import Path
from lxml import html
from urllib.parse import urljoin,urlsplit
from collections import Counter
import csv,json,re,sys
ROOT=Path(__file__).resolve().parents[2]
BASE='https://bagchi.org/'
B=BASE+'#business';P=BASE+'#purohit';CP=BASE+'#contact-point';C=BASE+'#puja-catalog'
PHONE='+919804958080'
slugs={r['slug'] for r in csv.DictReader(open(ROOT/'source/development/locations.tsv'),delimiter='|')}
counts=Counter(); issues=[]
def chk(test,msg):
    if not test:issues.append(msg)
def norm(s):return ' '.join(s.split())
def walk(n):
    if isinstance(n,dict):
        yield n
        for v in n.values():yield from walk(v)
    elif isinstance(n,list):
        for v in n:yield from walk(v)
def strip_schema(s):return re.sub(r'<script\b[^>]*type="application/ld\+json"[^>]*>.*?</script>\n?', '',s,flags=re.S)
pages={BASE+p.relative_to(ROOT).as_posix().removesuffix('index.html'):p for p in ROOT.glob('**/index.html') if 'source' not in p.relative_to(ROOT).parts}
for url,p in pages.items():
    path=p.relative_to(ROOT).as_posix()
    t=html.parse(str(p)); lang=t.getroot().get('lang')
    j=t.xpath('//script[@type="application/ld+json"]')
    chk(len(j)==1,path+' single JSON-LD block')
    d=json.loads(j[0].text); chk(d['@context']=='https://schema.org',path+' context')
    g=d['@graph'];by={x['@id']:x for x in g}
    chk(len(g)==len(by),path+' unique graph IDs')
    typ=Counter(n['@type'] for n in g); counts.update(typ.keys())
    for n in walk(g):
        chk(n.get('@type') not in ('Product','Review','Rating','AggregateRating'),path+' disallowed type')
        chk(not any(k in n for k in ('review','reviewRating','aggregateRating','ratingValue','ratingCount','reviewCount')),path+' unverified review property')
    defs={n['@id'] for n in walk(g) if '@id' in n and len(n)>1}
    refs={n['@id'] for n in walk(g) if '@id' in n and len(n)==1}
    chk(refs<=defs,path+' unresolved IDs '+str(refs-defs))
    biz=by[B];person=by[P]; page=by[url+'#webpage']
    chk(biz['@type']=='LocalBusiness' and person['@type']=='Person',path+' entity type')
    chk(biz['telephone']==person['telephone']==biz['contactPoint']['telephone']==PHONE,path+' telephone')
    chk(biz['contactPoint']['@id']==CP and person['contactPoint']=={'@id':CP},path+' contact linkage')
    chk(biz['address']['postalCode']=='700111',path+' physical address')
    chk(biz['hasOfferCatalog']=={'@id':C},path+' catalog ref')
    areas={x['@id'] for x in biz['areaServed']}
    chk(areas=={BASE+'#area-'+s for s in slugs},path+' service areas')
    chk(all(by[a]['@type']=='Place' for a in areas),path+' area type')
    svc=[n for n in g if n['@type']=='Service' and n['@id'].startswith(BASE+'#service-')]
    chk(len(svc)==19,path+' 19 global services')
    chk({n['itemOffered']['@id'] for n in by[C]['itemListElement']}=={s['@id'] for s in svc},path+' catalog completeness')
    for s in svc:
        chk(s['provider']=={'@id':B} and s['url'] in pages,path+' provider/service URL')
        chk({x['@id'] for x in s['areaServed']}==areas,path+' service area coverage')
        chk(s['availableChannel']['servicePhone']=={'@id':CP},path+' service channel')
    booking=by[url+'#booking-enquiry'];target=booking['target']['urlTemplate']
    chk(booking['@type']=='CommunicateAction' and page['potentialAction']=={'@id':booking['@id']},path+' booking action')
    chk(target==urljoin(url,t.xpath('//header//a[contains(@class,"header-book")]/@href')[0]),path+' true booking target')
    u=urlsplit(target); dest=pages.get(BASE+u.path.lstrip('/'))
    chk(dest is not None and u.fragment in html.parse(str(dest)).xpath('//*[@id]/@id'),path+' working booking fragment')
    links=t.xpath('//section[@class="service-areas-section"]//a[@class="service-area-card"]')
    dirs=by[url+'#service-areas-list']
    chk([(norm(a.xpath('./span[@class="service-area-name"]')[0].text_content()),urljoin(url,a.get('href'))) for a in links]==[(i['name'],i['url']) for i in dirs['itemListElement']],path+' location list parity')
    chk(dirs['numberOfItems']==32 and all(i['url'] in pages for i in dirs['itemListElement']),path+' location links')
    fq=by[url+'#faq']
    pairs=[(norm(x['name']),norm(x['acceptedAnswer']['text'])) for x in fq['mainEntity']]
    if '/services/' in url or '/contact/' in url:
        selector='//div[@class="service-faqs"]/details' if '/services/' in url else '//*[@id="booking-faq"]//details'
        actual=[(norm(x.xpath('./summary')[0].text_content()),norm(x.xpath('./p')[0].text_content())) for x in t.xpath(selector)]
    else:actual=[(norm(x.xpath('.//*[contains(@class,"q-text")]')[0].text_content()),norm(x.xpath('.//div[contains(@class,"faq-a")]/p')[0].text_content())) for x in t.xpath('//*[@id="faqList"]/div')]
    chk(actual==pairs and len(actual)>=3,path+' FAQ exact visible match')
    chk(fq['inLanguage']==page['inLanguage']==lang+'-IN',path+' schema locale')
    if '/services/' in url:
        article=by[url+'#preparation-article'];panel=t.xpath('//*[@id="service-checklist"]')[0]
        body='\n'.join(norm(x.text_content()) for x in panel.xpath('./ul/li|./p') if norm(x.text_content()))
        chk(article['@type']=='Article' and article['articleBody']==body,path+' article visible text')
    else:chk('Article' not in typ,path+' no false article')
    if '/locations/' in url:
        area=BASE+'#area-'+p.parent.name
        local=by[page['mainEntity']['@id']]
        chk(local['@type']=='Service' and local['areaServed']=={'@id':area},path+' local service area')
    if len(sys.argv)>1:
        old=(Path(sys.argv[1])/path).read_text();new=p.read_text()
        if '/contact/' in url:
            new=re.sub(r'<section class="extra-section schema-contact-faq"[^>]*>.*?</section>\n','',new,flags=re.S)
            new=re.sub(r'<link rel="stylesheet" href="[^"]*schema-contact-faq\.css\?v=5\.3\.0">\n','',new)
        chk(strip_schema(old)==strip_schema(new),path+' non-schema preservation')
chk(len(pages)==159,'159 indexable pages')
for k,n in {'LocalBusiness':159,'Person':159,'Service':159,'FAQPage':159,'Place':159,'CommunicateAction':159,'ItemList':159,'Article':57,'BreadcrumbList':156,'ContactPage':3}.items():chk(counts[k]==n,k+' coverage')
p=ROOT/'404.html';t=html.parse(str(p));g=json.loads(t.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
chk('noindex' in t.xpath('//meta[@name="robots"]/@content')[0],'404 noindex')
chk({n['@type'] for n in g}=={'WebPage','ItemList'},'404 minimal schema')
if len(sys.argv)>1:
    oldroot=Path(sys.argv[1])
    for p in (ROOT/'source/assets').glob('*'):
        if p.name=='schema-contact-faq.css' or p.is_dir():continue
        chk(p.read_bytes()==(oldroot/'source/assets'/p.name).read_bytes(),p.name+' existing asset unchanged')
    for p in [*ROOT.glob('sitemap*.xml'),ROOT/'robots.txt',ROOT/'.htaccess']:
        chk(p.read_bytes()==(oldroot/p.name).read_bytes(),p.name+' unchanged')
print('Schema type counts by page:',dict(counts))
print('FAQ parity, booking, entity links, directory, locale, and preservation errors:',len(issues))
print('\n'.join(issues[:20]))
assert not issues
