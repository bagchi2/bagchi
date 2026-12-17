from pathlib import Path
from lxml import html
from html import escape
from urllib.parse import urljoin,urlsplit
from copy import deepcopy
from collections import Counter
import csv,json,re

ROOT=Path(__file__).resolve().parents[2]
BASE='https://bagchi.org/'
BIZ=BASE+'#business';PERSON=BASE+'#purohit';WEBSITE=BASE+'#website';CAT=BASE+'#puja-catalog';CP=BASE+'#contact-point';LOGO=BASE+'#logo'
PHONE='+919804958080'
PREF={'bn':'','en':'en/','hi':'hi/'}
LC={'bn':'bn-IN','en':'en-IN','hi':'hi-IN'}
LOC=list(csv.DictReader((ROOT/'source/development/locations.tsv').open(),delimiter='|'))
TEXT={
 'bn':{'ask':'পূজা বুকিংয়ের অনুরোধ পাঠান','desc':'এটি বুকিংয়ের অনুরোধ মাত্র। পুরোহিতের সঙ্গে তারিখ, সময় ও দক্ষিণা নিশ্চিত করুন।','faq':'বুকিং সম্পর্কে সাধারণ জিজ্ঞাসা','guide':'পূজার প্রস্তুতি ও ফর্দ','home':'হোম','locs':'আমার পরিষেবার এলাকা'},
 'en':{'ask':'Send a puja booking enquiry','desc':'This is a booking request only. Confirm date, time and dakshina directly with the priest.','faq':'Booking & enquiry FAQs','guide':'Puja preparation & checklists','home':'Home','locs':'My Service Locations'},
 'hi':{'ask':'पूजा बुकिंग का अनुरोध भेजें','desc':'यह केवल बुकिंग अनुरोध है। तिथि, समय और दक्षिणा पुरोहित से सीधे सुनिश्चित करें।','faq':'बुकिंग से जुड़े सामान्य प्रश्न','guide':'पूजा की तैयारी और सामग्री सूची','home':'होम','locs':'मेरे सेवा क्षेत्र'}
}
CONTACT_Q={
 'bn':[
 ('কীভাবে পূজার বুকিং অনুরোধ পাঠাব?','বুকিং ফর্মে পূজার ধরন, পছন্দের তারিখ, সময়, ঠিকানা ও যোগাযোগের তথ্য দিন। WhatsApp-এ প্রস্তুত বার্তাটি নিজে পাঠান। প্রয়োজনে 98049 58080 নম্বরে ফোন করুন।'),
 ('ফর্ম জমা দিলেই কি বুকিং নিশ্চিত হবে?','না। ফর্মটি কেবল একটি বুকিং অনুরোধ তৈরি করে। পুরোহিতের সঙ্গে সরাসরি কথা বলে তারিখ, সময়, যাতায়াত ও দক্ষিণা নিশ্চিত করুন।'),
 ('ওয়েবসাইটে কি অনলাইন পেমেন্ট নেওয়া হয়?','না। এই ওয়েবসাইটে অনলাইন পেমেন্ট নেওয়া হয় না। দক্ষিণা ও অন্যান্য প্রয়োজনীয় তথ্য পুরোহিতের সঙ্গে সরাসরি আলোচনা করুন।')],
 'en':[
 ('How do I send a puja booking request?','Enter the ceremony type, preferred date, time, address and contact details in the booking form. Send the prepared message yourself in WhatsApp. You can also call 98049 58080.'),
 ('Does submitting the form confirm a booking?','No. The form prepares a booking request only. Confirm the date, time, travel arrangements and dakshina directly with the priest.'),
 ('Can I pay online on this website?','No. The website does not collect online payments. Discuss the dakshina and other arrangements directly with the priest.')],
 'hi':[
 ('मैं पूजा बुकिंग का अनुरोध कैसे भेजूं?','बुकिंग फॉर्म में पूजा का प्रकार, पसंद की तिथि, समय, पता और संपर्क विवरण भरें। तैयार संदेश को व्हाट्सऐप पर स्वयं भेजें। आप 98049 58080 पर फोन भी कर सकते हैं।'),
 ('क्या फॉर्म भेजते ही बुकिंग निश्चित हो जाती है?','नहीं। फॉर्म केवल बुकिंग का अनुरोध तैयार करता है। तिथि, समय, यात्रा और दक्षिणा पुरोहित से सीधे सुनिश्चित करें।'),
 ('क्या वेबसाइट पर ऑनलाइन भुगतान होता है?','नहीं। इस वेबसाइट पर ऑनलाइन भुगतान नहीं लिया जाता। दक्षिणा और अन्य व्यवस्थाओं के बारे में पुरोहित से सीधे बात करें।')]
}

def ref(i):return {'@id':i}
def normalized(s):return ' '.join(s.split())
def get_graph(tree):return json.loads(tree.xpath('//script[@type="application/ld+json"]')[0].text)['@graph']
def one(g,t):return next(x for x in g if x.get('@type')==t)
def prop_link(n,k,v):
    old=n.get(k,[])
    if not isinstance(old,list):old=[old]
    if v not in old:old.append(v)
    n[k]=old

def script_text(graph):
    # Escape angle brackets to prevent literal HTML from terminating a JSON-LD script.
    return json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False,separators=(',',':')).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')

def save_graph(text,graph):
    new=script_text(graph)
    pattern=r'(<script\b[^>]*type="application/ld\+json"[^>]*>).*?(</script>)'
    if re.search(pattern,text,re.S):return re.sub(pattern,lambda m:m[1]+new+m[2],text,count=1,flags=re.S)
    return text.replace('</head>','<script type="application/ld+json">'+new+'</script>\n</head>',1)

def make_faq(url,lang,pairs):
    return {'@type':'FAQPage','@id':url+'#faq','url':url+'#booking-faq','inLanguage':LC[lang],'isPartOf':ref(url+'#webpage'),'mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in pairs]}

def add_contact_faq(text,tree,lang,url):
    if 'id="booking-faq"' in text:return text
    items=''.join('<details><summary>'+escape(q)+'</summary><p>'+escape(a)+'</p></details>' for q,a in CONTACT_Q[lang])
    block='<section class="extra-section schema-contact-faq" id="booking-faq" aria-labelledby="booking-faq-title"><div class="container"><div class="sec-head"><h2 class="sec-title" id="booking-faq-title">'+escape(TEXT[lang]['faq'])+'</h2></div><div class="faq-contact-list">'+items+'</div></div></section>\n'
    marker='<section class="extra-section privacy-block" id="privacy">'
    assert marker in text
    css=tree.xpath('//link[contains(@href,"source/assets/v5-site.css")]/@href')[0].split('source/assets/v5-site.css')[0]+'source/assets/schema-contact-faq.css?v=5.3.0'
    return text.replace(marker,block+marker,1).replace('</head>','<link rel="stylesheet" href="'+css+'">\n</head>',1)

# Reuse the actual services already advertised on the site's language homepages.
templates={}
for lang,pre in PREF.items():
    g=get_graph(html.parse(str(ROOT/pre/'index.html')))
    templates[lang]={'services':[deepcopy(n) for n in g if n['@type']=='Service'],'catalog':deepcopy(one(g,'OfferCatalog'))}

def create_area(lang,row):
    return {'@type':'Place','@id':BASE+'#area-'+row['slug'],'name':row[lang],
            'alternateName':[row[l] for l in PREF if l!=lang],
            'containedInPlace':{'@type':'State','name':'West Bengal','containedInPlace':{'@type':'Country','name':'India'}}}

def area_list(tree,url,lang):
    links=tree.xpath('//section[@class="service-areas-section"]//a[@class="service-area-card"]')
    assert len(links)==32
    entries=[]
    for i,a in enumerate(links,1):
        target=urljoin(url,a.get('href'));name=normalized(a.xpath('./span[@class="service-area-name"]')[0].text_content())
        entries.append({'@type':'ListItem','position':i,'name':name,'url':target})
    return {'@type':'ItemList','@id':url+'#service-areas-list','name':TEXT[lang]['locs'],'itemListElement':entries,'numberOfItems':len(entries)}

page_counts=Counter();type_counts=Counter()
for p in ROOT.glob('**/index.html'):
    rel=p.relative_to(ROOT)
    if 'source' in rel.parts:continue
    text=p.read_text();tree=html.parse(str(p));lang=tree.getroot().get('lang')
    url=tree.xpath('//link[@rel="canonical"]/@href')[0];prefix=PREF[lang]
    path=urlsplit(url).path
    kind='service' if '/services/' in path else 'location' if '/locations/' in path else 'contact' if '/contact/' in path else 'home'
    page_counts[kind]+=1
    graph=get_graph(tree);by={x['@id']:x for x in graph}
    assert url+'#booking-enquiry' not in by, 'Already upgraded; run only on a clean V5.2 copy'
    biz=by[BIZ];person=by[PERSON];page=by[url+'#webpage']
    # Stable provider, contact and logo identifiers. No invented ratings, hours or locations.
    assert biz.get('telephone')==person.get('telephone')==PHONE
    biz['contactPoint']={'@type':'ContactPoint','@id':CP,'telephone':PHONE,'contactType':'booking and customer enquiries','url':BASE+prefix+'contact/','availableLanguage':['bn','en','hi']}
    biz['logo']={'@type':'ImageObject','@id':LOGO,'contentUrl':BASE+'source/assets/logo.png','url':BASE+'source/assets/logo.png'}
    person['contactPoint']=ref(CP)
    # Reuse 32 verified site-listed service areas, not physical branch addresses.
    places=[create_area(lang,r) for r in LOC];areas=[ref(x['@id']) for x in places]
    for place in places:
        if place['@id'] not in by:graph.append(place);by[place['@id']]=place
    biz['areaServed']=areas
    # Same 19 public services shown in the footer; complete the catalog on contact/service pages.
    for s in templates[lang]['services']:
        if s['@id'] not in by:node=deepcopy(s);graph.append(node);by[node['@id']]=node
    if CAT not in by:node=deepcopy(templates[lang]['catalog']);graph.append(node);by[CAT]=node
    biz['hasOfferCatalog']=ref(CAT)
    for node in graph:
        if node['@type']=='Service':
            if node['@id'].startswith(BASE+'#service-'):node['areaServed']=areas
            node['availableChannel']={'@type':'ServiceChannel','serviceUrl':node['url'],'servicePhone':ref(CP)}
    # Visible booking CTA: sends enquiry, not an automatically confirmed reservation.
    booking=tree.xpath('//header//a[contains(@class,"header-book")]/@href')[0]
    target=urljoin(url,booking)
    act={'@type':'CommunicateAction','@id':url+'#booking-enquiry','name':TEXT[lang]['ask'],'description':TEXT[lang]['desc'],'recipient':ref(BIZ),
         'target':{'@type':'EntryPoint','urlTemplate':target}}
    graph.append(act);page['potentialAction']=ref(act['@id'])
    # The main service (when relevant) leads to the same actual enquiry form.
    main=page.get('mainEntity',{}).get('@id') if isinstance(page.get('mainEntity'),dict) else None
    if main in by and by[main]['@type']=='Service':by[main]['potentialAction']=ref(act['@id'])
    if kind=='contact':
        page['mainEntity']=ref(BIZ)
        text=add_contact_faq(text,tree,lang,url)
        fq=make_faq(url,lang,CONTACT_Q[lang]);graph.append(fq);prop_link(page,'hasPart',ref(fq['@id']))
    # Mark the actual visible service areas list. This is not a collection of
    # independent local businesses and contains no invented aggregate ratings.
    directory=area_list(tree,url,lang);graph.append(directory);prop_link(page,'mentions',ref(directory['@id']))
    # Representative image from the page, with the existing descriptive alt.
    # Contact pages do not have a hero photo; only their real logo is marked.
    imgs=tree.xpath('//main//img[@src and @alt]')
    if imgs:
        a=imgs[0];img={'@type':'ImageObject','@id':url+'#primaryimage','contentUrl':urljoin(url,a.get('src')),'caption':a.get('alt')}
        graph.append(img);page['primaryImageOfPage']=ref(img['@id'])
    # Mark the actual authored-in-HTML checklist article on individual service pages.
    # Do not relabel a homepage, contact page, or location sales landing page as a standalone article.
    if kind=='service':
        panel=tree.xpath('//*[@id="service-checklist"]')[0]
        header=normalized(panel.xpath('./h2')[0].text_content())
        body='\n'.join(normalized(x.text_content()) for x in panel.xpath('./ul/li|./p') if normalized(x.text_content()))
        if not body:body=normalized(panel.text_content())
        article={'@type':'Article','@id':url+'#preparation-article','url':url+'#service-checklist','headline':by[main]['name']+' — '+header,'articleBody':body,'inLanguage':LC[lang],
                 'isPartOf':ref(page['@id']),'about':ref(main),'publisher':ref(BIZ)}
        if imgs:article['image']=ref(img['@id'])
        graph.append(article);prop_link(page,'hasPart',ref(article['@id']))
    elif kind in ('home','location'):
        panel=tree.xpath('//*[@id="puja-guides"]')[0]
        work={'@type':'WebPageElement','@id':url+'#preparation-guides','url':url+'#puja-guides','name':normalized(panel.xpath('.//h2')[0].text_content()),'inLanguage':LC[lang],'isPartOf':ref(page['@id'])}
        graph.append(work);prop_link(page,'hasPart',ref(work['@id']))
        if kind=='location':
            hint=tree.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," location-guidance ")]')[0]
            title=normalized(hint.xpath('./h3')[0].text_content())
            body=normalized(hint.xpath('./p')[0].text_content())
            work={'@type':'WebPageElement','@id':url+'#local-planning','name':title,'text':body,'inLanguage':LC[lang],'isPartOf':ref(page['@id']),'about':ref(BASE+'#area-'+p.parent.name)}
            graph.append(work);prop_link(page,'hasPart',ref(work['@id']))
    # No fabricated reviews, Product markup, or duplicate breadcrumbs.
    assert len({x['@id'] for x in graph})==len(graph),p
    text=save_graph(text,graph);p.write_text(text)
    for t in set(x['@type'] for x in graph):type_counts[t]+=1

# 404 is deliberately noindex, not a service, article, business branch, or FAQ.
p=ROOT/'404.html';text=p.read_text();tree=html.parse(str(p))
url=BASE+'404.html';directory=area_list(tree,url,'bn')
g=[{'@type':'WebPage','@id':url+'#webpage','url':url,'name':'404 | Bagchi.org','description':'পাতাটি খুঁজে পাওয়া যায়নি','inLanguage':'bn-IN','isPartOf':ref(WEBSITE),'mentions':ref(directory['@id'])},directory]
p.write_text(save_graph(text,g))
print('Updated pages:',dict(page_counts),'plus 404 noindex')
print('Top-level schema page counts:',dict(type_counts))
