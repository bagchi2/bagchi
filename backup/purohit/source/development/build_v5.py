from pathlib import Path
from lxml import html, etree
from urllib.parse import urljoin,urlsplit,parse_qs,urlencode
from copy import deepcopy
import csv,json,re,posixpath
R=Path(__file__).resolve().parents[2]; DEV=Path(__file__).parent
if (R/'contact/index.html').exists(): raise SystemExit('V5 already generated. Run this migration against a clean V4 copy with these V5 source files.')
BASE='https://bagchi.org/'; LANG=['bn','en','hi']; PREFIX=['','en/','hi/']; LC=['bn-IN','en-IN','hi-IN']
rows=list(csv.DictReader((DEV/'locations.tsv').open(),delimiter='|'))
guide={x[0]:x[1:] for x in csv.reader((DEV/'location-guidance.tsv').open(),delimiter='|')}
answer={x[0]:x[1:] for x in csv.reader((DEV/'location-answers.tsv').open(),delimiter='|')}
topic={x[0]:x[1:] for x in csv.reader((DEV/'location-topics.tsv').open(),delimiter='|')}
assert len(rows)==len(guide)==len(topic)==32
by_slug={r['slug']:r for r in rows}
def el(tag,text=None,**attrs):
    a=html.Element(tag,attrib={k.replace('_','-'):str(v) for k,v in attrs.items()});a.text=text;return a
def setinner(a,s):
    for c in list(a):a.remove(c)
    a.text=None
    f=html.fragment_fromstring(s,create_parent='div');a.text=f.text
    for c in f:a.append(c)
def write(p,s):
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text('<!DOCTYPE html>\n'+html.tostring(s.getroot(),encoding='unicode',method='html'),encoding='utf-8')
def rel(p,t):
    depth=len(p.relative_to(R).parts)-1
    return ('../'*depth or './')+t
def parse(p):return html.parse(str(p))
def select(s,x):return s.xpath(x)[0]
def setmeta(s,key,val):
    for x in s.xpath(f'//meta[@name="{key}" or @property="{key}"]'):x.set('content',val)
def jsonwrite(node,data):
    node.text=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
def info(s):
    j=select(s,'//script[@type="application/ld+json"]');return j,json.loads(j.text)
def metadata(s,title,desc,url):
    select(s,'//title').text=title
    for key in ['og:title','twitter:title']:setmeta(s,key,title)
    for key in ['description','og:description','twitter:description']:setmeta(s,key,desc)
    for key in ['og:url','twitter:url']:setmeta(s,key,url)
    select(s,'//link[@rel="canonical"]').set('href',url)
def faq_schema(g,faqs,i):
    q=next(x for x in g if x['@type']=='FAQPage')
    q['mainEntity']=[{'@type':'Question','name':f[i],'acceptedAnswer':{'@type':'Answer','text':f[i+3]}} for f in faqs]
def loc_list(p,i,slug,cls):
    u=el('ul',class_=cls);u.set('class',cls);u.attrib.pop('class-',None)
    for r in rows:
        a=el('a',r[LANG[i]],href=rel(p,PREFIX[i]+'locations/'+r['slug']+'/'))
        if slug==r['slug']:a.set('aria-current','page')
        l=el('li');l.append(a);u.append(l)
    return u
def add_directory(s,p,i,slug=None,contact=False):
    title=['পরিষেবার এলাকা','Service Areas','सेवा क्षेत्र'][i]
    for container in s.xpath('//nav[@class="nav"]/ul|//*[@id="mobileNav"]/ul'):
        # Insert immediately before Contact.
        contact_a=container.xpath('.//a[@data-i18n="nav_contact" or .//*[@data-i18n="nav_contact"]]')[0]
        contact_a.set('href',rel(p,PREFIX[i]+'contact/'))
        if contact:contact_a.set('aria-current','page');contact_a.set('class','active')
        li=el('li');d=el('details');d.set('class','nav-locations'+(' current' if slug else ''))
        summ=el('summary');summ.append(html.fragment_fromstring('<i class="fa-solid fa-location-dot" aria-hidden="true"></i>') if container.getparent().get('id')=='mobileNav' else el('span'))
        a=el('span',title);summ.append(a);summ.append(html.fragment_fromstring('<i class="fa-solid fa-chevron-down" aria-hidden="true"></i>'))
        d.append(summ);d.append(loc_list(p,i,slug,'location-nav-list'));li.append(d);contact_a.getparent().addprevious(li)
    for a in s.xpath('//footer//a[.//*[@data-i18n="nav_contact"]]'):a.set('href',rel(p,PREFIX[i]+'contact/'))
    for old in s.xpath('//footer//*[contains(concat(" ",normalize-space(@class)," ")," location-directory ")]'):old.getparent().remove(old)
    q=select(s,'//footer/div[1]/*[3]/ul');entry=el('li');entry.set('class','location-directory');d=el('details',id='service-areas');d.append(el('summary',title));d.append(loc_list(p,i,slug,'location-list'));entry.append(d);q.append(entry)
    head=select(s,'//head')
    if not s.xpath('//link[contains(@href,"location-directory.css")]'):head.append(el('link',rel='stylesheet',href=rel(p,'source/assets/location-directory.css?v=5.0.0')))
    head.append(el('link',rel='stylesheet',href=rel(p,'source/assets/v5-site.css?v=5.0.0')))
    sc=el('script',src=rel(p,'source/assets/v5-nav.js?v=5.0.0'));sc.text='';select(s,'//*[@id="local-file-navigation"]').addprevious(sc)
    for x in s.xpath('//script[@src]|//link[@href]'):
        attr='src' if x.tag=='script' else 'href'
        if 'source/assets/' in x.get(attr,''):x.set(attr,re.sub(r'\?v=[\d.]+$','?v=5.0.0',x.get(attr)))
def breadcrumb(s,p,i,label):
    n=el('nav',aria_label=['পথনির্দেশ','Breadcrumb','पृष्ठ मार्ग'][i]);n.set('class','location-crumb')
    d=el('div');d.set('class','container');d.append(el('a',['হোম','Home','होम'][i],href=rel(p,PREFIX[i])));d.append(html.fragment_fromstring('<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>'));d.append(el('span',label,aria_current='page'));n.append(d)
    return n
def img_seo(s):
    for a in s.xpath('//img'):
        src=a.get('src','')
        if 'commons.wikimedia.org/wiki/Special:FilePath/' not in src or 'width=' not in src:continue
        if a.get('srcset'):continue
        u=urlsplit(src);w=int(parse_qs(u.query).get('width',['1000'])[0])
        url=src.split('?')[0]
        widths=sorted({min(w,360),min(w,640),min(w,1000),w})
        a.set('srcset',', '.join(f'{url}?width={n} {n}w' for n in widths))
        hero=any('hero-bg' in x.get('class','').split() for x in a.iterancestors())
        sizes='100vw' if hero else '(max-width: 600px) 90vw, (max-width: 1024px) 45vw, 32vw'
        a.set('sizes',sizes);a.set('decoding','async')
        if a.get('fetchpriority')=='high':
            for x in s.xpath('//link[@rel="preload"][@as="image"]'):
                if x.get('href','').split('?')[0]==url:x.set('imagesrcset',a.get('srcset'));x.set('imagesizes',sizes)
# Build standalone contact from each untouched home page, retaining the exact form UI.
CT=[['যোগাযোগ ও পূজা বুকিং','পূজার তারিখ, ফর্দ ও অনুষ্ঠানের বিস্তারিত আলোচনা করুন। ফোন বা হোয়াটসঅ্যাপে যোগাযোগ করুন: 98049 58080।'],['Contact & Puja Booking','Request a ceremony date, puja checklist or general enquiry with Sri Sudarsan Bagchi. Call or WhatsApp 98049 58080.'],['संपर्क और पूजा बुकिंग','पूजा की तिथि, सामग्री सूची या सामान्य पूछताछ के लिए श्री सुदर्शन बागची से संपर्क करें। फोन या व्हाट्सऐप: 98049 58080।']]
for i in range(3):
    old=R/(PREFIX[i]+'index.html');p=R/(PREFIX[i]+'contact/index.html');s=parse(old);root=s.getroot();root.set('data-root',rel(p,''))
    # All paths rebased relative to the new contact directory.
    for a in s.xpath('//*[@href or @src]'):
        attr='href' if a.get('href') is not None else 'src';v=a.get(attr)
        if not v or v.startswith(('#','/')) or re.match(r'^[a-z][a-z0-9+.-]*:',v,re.I):continue
        a.set(attr,'../'+v)
    for a in s.xpath('//a[@href]'):
        v=a.get('href')
        if v.startswith('#') and v not in ['#contact','#privacy','#'] and not a.get('data-book'):a.set('href',rel(p,PREFIX[i])+v)
    for a in s.xpath('//*[contains(@class,"lang-menu")]//a'):
        j=LANG.index(a.get('data-lang'));a.set('href',rel(p,PREFIX[j]+'contact/'))
    main=select(s,'//main')
    for child in list(main):
        if child.get('id') not in ['contact','privacy']:main.remove(child)
    for a in s.xpath('//*[@id="lightbox"]'):a.getparent().remove(a)
    # Preserve existing booking form. Add a clear heading & actual contact address map.
    h=el('section');h.set('class','contact-page-heading');d=el('div');d.set('class','container');d.append(el('h1',CT[i][0]));d.append(el('p',CT[i][1]));h.append(d);main.insert(0,h)
    main.insert(0,breadcrumb(s,p,i,CT[i][0]))
    contact=select(s,'//*[@id="contact"]'); main.set('id','contact-main');main.set('tabindex','-1')
    select(s,'//a[@class="skip-link"]').set('href','#contact-main')
    # Keep map button and add lazy embedded actual address (no fabricated branch).
    map_link=contact.xpath('.//a[contains(@href,"google") or contains(@href,"maps")]')
    if map_link and not contact.xpath(".//iframe"):
        f=el('iframe',title=['পুরোহিতের যোগাযোগের ঠিকানা','Priest contact address','पुरोहित का संपर्क पता'][i],loading='lazy',src='https://maps.google.com/maps?'+urlencode({'q':'Purbanchal Block B Shib Mandir, Ghola, Sodepur, Panihati, Kolkata 700111, West Bengal, India','output':'embed'}),referrerpolicy='no-referrer-when-downgrade');f.set('class','contact-page-map');map_link[0].addnext(f)
    for a in s.xpath('//nav[@class="nav"]//a|//*[@id="mobileNav"]//a'):
        if 'active' in a.get('class','').split():a.attrib.pop('class',None)
    for a in s.xpath('//link[@rel="alternate"]'):
        j={'bn-IN':0,'en-IN':1,'hi-IN':2,'x-default':0}[a.get('hreflang')];a.set('href',BASE+PREFIX[j]+'contact/')
    for a in s.xpath('//link[@rel="preload"]|//script[contains(@src,"swiper")]|//link[contains(@href,"swiper")]'):a.getparent().remove(a)
    for a in s.xpath('//script[contains(@src,"/site.js")]'):a.set('src',rel(p,'source/assets/contact-page.js?v=5.0.0'))
    url=BASE+PREFIX[i]+'contact/';title=CT[i][0]+' | '+['শ্রী সুদর্শন বাগচী','Sri Sudarsan Bagchi','श्री सुदर्शन बागची'][i]
    metadata(s,title,CT[i][1],url)
    j,graph=info(s)
    graph['@graph']=[x for x in graph['@graph'] if x['@type'] in ['WebSite','Person','LocalBusiness']]
    # Remove unresolved OfferCatalog references only on Contact.
    for x in graph['@graph']:x.pop('hasOfferCatalog',None)
    graph['@graph'] += [{'@type':'ContactPage','@id':url+'#webpage','url':url,'name':title,'description':CT[i][1],'inLanguage':LC[i],'isPartOf':{'@id':BASE+'#website'},'about':{'@id':BASE+'#business'},'breadcrumb':{'@id':url+'#breadcrumb'}},{'@type':'BreadcrumbList','@id':url+'#breadcrumb','itemListElement':[{'@type':'ListItem','position':1,'name':['হোম','Home','होम'][i],'item':BASE+PREFIX[i]},{'@type':'ListItem','position':2,'name':CT[i][0],'item':url}]}]
    jsonwrite(j,graph);write(p,s)
# Update every language, including 57 services, 96 locations, 3 home and 3 contact.
paths=list(R.glob('index.html'))+list(R.glob('en/index.html'))+list(R.glob('hi/index.html'))
for pref in PREFIX:
    for section in ['services','locations','contact']:
        paths+=list((R/pref/section).glob('*/index.html')) if section!='contact' else [R/pref/'contact/index.html']
for p in paths:
    s=parse(p);i=LANG.index(s.getroot().get('lang'));url=select(s,'//link[@rel="canonical"]').get('href');slug=p.parent.name if '/locations/' in str(p) else None
    j,graph=info(s);g=graph['@graph'];contact=p.parent.name=='contact'
    if slug:
        r=by_slug[slug]; cfg_node=select(s,'//*[@id="location-data"]');cfg=json.loads(cfg_node.text);tr=cfg['translations'];f=cfg['faqs']
        # Two original locality-specific practical blocks, one dedicated FAQ, authentic service coverage.
        names=[r[k] for k in LANG];plans=[r[k+'_plan'] for k in LANG]
        tr['about_p2']=[tr['about_p2'][a]+' '+guide[slug][a] for a in range(3)]
        # Avoid repeating the new guidance verbatim inside the main copy and FAQ:
        tr['about_p2']=[tr['about_p2'][a].removesuffix(' '+guide[slug][a]) for a in range(3)]
        # Add a useful location-specific section in the existing about design.
        about=select(s,'//*[@id="about"]//*[contains(concat(" ",normalize-space(@class)," ")," about-content ")]')
        block=el('div');block.set('class','location-guidance');block.append(el('h3',topic[slug][i]));block.append(el('p',guide[slug][i]));about.append(block)
        # FAQ: the dedicated question answers a distinct local requirement, and rotates into the original list.
        f[1]=[f[1][0],f[1][1],f[1][2],*plans]
        f[9]=topic[slug]+answer[slug]
        # Re-order common questions differently by the type of local ceremony, but retain actual common answers.
        # Keep booking and venue questions first, then the locality-specific question.
        f=[f[0],f[1],f[9]]+[x for k,x in enumerate(f) if k not in (0,1,9)]
        cfg['faqs']=f
        # Shorter titles/descriptions, precision rather than repetitive keyword variants.
        tr['doc_title']=[f'{names[0]} বাঙালি পুরোহিত | সুদর্শন বাগচী',f'Bengali Priest in {names[1]} | Bagchi',f'{names[2]} में बंगाली पुरोहित | बागची']
        desc=[f'{names[0]} অঞ্চলে বাঙালি পুরোহিত শ্রী সুদর্শন বাগচী। পূজার ফর্দ, বিবাহ ও অনুষ্ঠান বুকিং: 98049 58080।',f'Bengali priest Sri Sudarsan Bagchi for {names[1]}. Puja preparation, weddings and ceremony enquiries: 98049 58080.',f'{names[2]} में बंगाली पुरोहित श्री सुदर्शन बागची। पूजा, विवाह और अनुष्ठान की पूछताछ: 98049 58080।'][i]
        metadata(s,tr['doc_title'][i],desc,url);jsonwrite(cfg_node,cfg)
        for a in s.xpath('//*[@data-i18n]'):
            k=a.get('data-i18n')
            if k in tr:setinner(a,tr[k][i])
        faq=select(s,'//*[@id="faqList"]')
        for a,row in zip(faq.xpath('./div'),f):
            select(a,'.//*[contains(@class,"q-text")]').text=row[i];select(a,'.//div[contains(@class,"faq-a")]/p').text=row[3+i]
        faq_schema(g,f,i)
        for x in g:
            if x['@type']=='WebPage':x.update(name=tr['doc_title'][i],description=desc)
        main=select(s,'//main');main.insert(0,breadcrumb(s,p,i,names[i]))
    add_directory(s,p,i,slug,contact)
    # Single real business; areaServed identifies enquiry coverage, not office locations.
    for node in g:
        if node['@type']=='LocalBusiness':
            node['areaServed']=[{'@type':'Place','name':r[LANG[i]]} for r in rows]
    jsonwrite(j,graph);img_seo(s)
    write(p,s)
# Add three contact sitemap entries and meaningful modified date on refreshed production pages.
NS='http://www.sitemaps.org/schemas/sitemap/0.9';X='http://www.w3.org/1999/xhtml'
s=etree.parse(str(R/'sitemap.xml'));root=s.getroot()
for i in range(3):
    e=etree.SubElement(root,'{'+NS+'}url');etree.SubElement(e,'{'+NS+'}loc').text=BASE+PREFIX[i]+'contact/'
    for j,k in enumerate(LC+['x-default']):etree.SubElement(e,'{'+X+'}link',rel='alternate',hreflang=k,href=BASE+PREFIX[j if j<3 else 0]+'contact/')
for e in root:
    old=e.find('{'+NS+'}lastmod')
    if old is None:old=etree.Element('{'+NS+'}lastmod');e.insert(1,old)
    old.text='2026-12-17'
s.write(str(R/'sitemap.xml'),encoding='UTF-8',xml_declaration=True,pretty_print=True)
h=R/'.htaccess';h.write_text(h.read_text().replace('(?:(?:services|locations)/[a-z0-9-]+/)?','(?:(?:services|locations)/[a-z0-9-]+/|contact/)?'))
llm=R/'llms.txt';llm.write_text(llm.read_text()+'\n## Contact\n'+''.join('- ['+CT[i][0]+']('+BASE+PREFIX[i]+'contact/)\n' for i in range(3)))
print('Updated',len(paths),'indexable pages')
