"""Expand Bagchi.org V3 home template into 32 local service landing pages x 3 languages."""
from pathlib import Path
from urllib.parse import urljoin,urlsplit,urlunsplit,quote
from lxml import html,etree
from copy import deepcopy
from posixpath import relpath
import csv,json,re,sys,shutil

BASE='https://bagchi.org'
LANGS=['bn','en','hi']; LOCALES=['bn-IN','en-IN','hi-IN']; LABELS=['বাংলা','English','हिन्दी']
VERSION='4.0.0'
DEV=Path(__file__).resolve().parent

def href(i,slug=None):
    return ('/' if i==0 else '/'+LANGS[i]+'/')+('locations/'+slug+'/' if slug else '')
def url(i,slug=None):return BASE+href(i,slug)
def escape(s):
    import html as h
    return h.escape(s,quote=True)
def dumps(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def inner(el,s):
    # replace contents, preserving element attributes and class
    for ch in list(el):el.remove(ch)
    el.text=None
    content=html.fragment_fromstring(s,create_parent='div')
    el.text=content.text
    for ch in list(content):el.append(ch)
def write(doc,p):
    p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(html.tostring(doc,encoding='unicode',method='html',doctype='<!DOCTYPE html>'),encoding='utf-8')
def relative(path,target):
    parts=urlsplit(target)
    depth=len([n for n in path.split('/') if n])
    prefix='../'*depth or './'
    return urlunsplit(('','',prefix+parts.path.lstrip('/'),parts.query,parts.fragment))
def add_css(doc,path):
    for old in doc.xpath('//link[@id="location-directory-styles"]'):old.getparent().remove(old)
    e=etree.Element('link',id='location-directory-styles',rel='stylesheet',href=relative(path,'/source/assets/location-directory.css?v='+VERSION))
    doc.find('head').append(e)

def add_directory(doc,i,path,locs,current=None):
    # One collapsed, keyboard-accessible list inside the existing footer layout.
    quick=doc.xpath('//footer//ul[@class="f-links"]')[0]
    for old in quick.xpath('./li[@class="location-directory"]|./li[@class="location-main-site"]'):quick.remove(old)
    if current:
        home=etree.SubElement(quick,'li',{'class':'location-main-site'})
        a=etree.SubElement(home,'a',href=relative(path,href(i)));a.text=['মূল ওয়েবসাইট','Main website','मुख्य वेबसाइट'][i]
    li=etree.SubElement(quick,'li',{'class':'location-directory'})
    details=etree.SubElement(li,'details',id='service-areas')
    sum=etree.SubElement(details,'summary'); sum.text=['পরিষেবার এলাকা','Service areas','सेवा क्षेत्र'][i]
    listing=etree.SubElement(details,'ul',{'class':'location-list'})
    for l in locs:
        b=etree.SubElement(listing,'li');a=etree.SubElement(b,'a',href=relative(path,href(i,l['slug'])))
        a.text=l[LANGS[i]]
        if l['slug']==current:a.set('aria-current','page')
    add_css(doc,path)
def content(loc):
    bn,en,hi=[loc[l] for l in LANGS]
    plans=[loc[l+'_plan'] for l in LANGS]
    b,e,h=map(escape,(bn,en,hi))
    return {
      'doc_title':[f'{bn} অঞ্চলে বাঙালি পুরোহিত | শ্রী সুদর্শন বাগচী',f'Bengali Purohit in {en} | Sri Sudarsan Bagchi',f'{hi} में बंगाली पुरोहित | श्री सुदर्शन बागची'],
      'h1_title':[f'{b} অঞ্চলে <span>বাঙালি পুরোহিত</span>',f'Bengali Purohit in <span>{e}</span>',f'{h} में <span>बंगाली पुरोहित</span>'],
      'h1_text':[f'৩১+ বছরের অভিজ্ঞ বরেন্দ্র কুলীন ব্রাহ্মণ পুরোহিত শ্রী সুদর্শন বাগচী। {b} অঞ্চলে বিবাহ, গৃহপ্রবেশ, অন্নপ্রাশন এবং অন্যান্য শাস্ত্রসম্মত পূজার জন্য যোগাযোগ করুন।',f'Barendra Kulin Brahmin priest Sri Sudarsan Bagchi has 31+ years of experience. Request traditional wedding, Griha Pravesh, Annaprashan or festival puja services in {e}.',f'31+ वर्षों के अनुभवी बारेंद्र कुलीन ब्राह्मण पुरोहित श्री सुदर्शन बागची। {h} में विवाह, गृहप्रवेश, अन्नप्राशन और पारंपरिक पूजा के लिए संपर्क करें।'],
      'h2_title':[f'{b} অঞ্চলে <span>বিবাহের পুরোহিত</span>',f'Bengali Wedding Priest in <span>{e}</span>',f'{h} में <span>विवाह पुरोहित</span>'],
      'h2_text':[f'সম্প্রদান, মালাবদল, সাতপাক ও যজ্ঞসহ পারিবারিক রীতি অনুযায়ী বিবাহের আয়োজন। {b} অঞ্চলে অনুষ্ঠানের স্থান ও লগ্ন জানিয়ে আগে যোগাযোগ করুন।',f'Plan a traditional Bengali wedding with Sampradan, Mala Badal, Saat Paak and Yajna. Share your {e} venue and preferred lagna in advance.',f'सम्प्रदान, माला बदल, सात पाक और यज्ञ सहित पारंपरिक बंगाली विवाह। {h} के स्थल और मुहूर्त की जानकारी पहले दें।'],
      'h3_title':[f'{b} অঞ্চলে <span>পূজা ও উৎসব</span>',f'Pujas & Festivals in <span>{e}</span>',f'{h} में <span>पूजा और उत्सव</span>'],
      'h3_text':[f'দুর্গা, লক্ষ্মী, কালী, নারায়ণ বা পারিবারিক পূজা—{b} অঞ্চলের অনুষ্ঠানস্থল ও পছন্দের তারিখ জানান।',f'Durga, Lakshmi, Kali, Narayan and family pujas: tell us your preferred date and venue in {e}.',f'दुर्गा, लक्ष्मी, काली, नारायण और पारिवारिक पूजा के लिए {h} का स्थल और पसंदीदा तिथि बताएं।'],
      'h4_title':[f'{b} অঞ্চলে <span>গৃহপ্রবেশ ও হোম</span>',f'Griha Pravesh & Homa in <span>{e}</span>',f'{h} में <span>गृहप्रवेश और हवन</span>'],
      'h4_text':[f'নতুন বাড়ির পূজার জন্য বাস্তু, হোমযজ্ঞ ও শান্তির আচার। {b} অঞ্চলে অনুষ্ঠানের পূর্ণ ঠিকানা এবং শুভ সময় নিয়ে আলোচনা করুন।',f'Plan Vastu Puja, Homa-Yajna and a traditional new-home ceremony at your {e} address. Discuss auspicious timings and venue preparation.',f'नए घर में वास्तु पूजा, हवन और शांति संस्कार। {h} के पूरे पते और शुभ समय पर पहले चर्चा करें।'],
      'about_tag':[f'{b} অঞ্চলে পৌরোহিত্য',f'Priestly Services in {e}',f'{h} में पौरोहित्य'],
      'about_p2':[f'আমার যোগাযোগের ঠিকানা সোদপুর ঘোলায়। {b} অঞ্চলে পূজার জন্য বুকিংয়ের অনুরোধ গ্রহণ করি; তারিখ, যাতায়াত ও সামগ্রী সরাসরি আলোচনার মাধ্যমে নিশ্চিত করা হয়। {escape(plans[0])}',f'My contact address is in Sodepur Ghola. Ceremony enquiries for {e} are welcome, subject to confirmation of the date, travel and ritual requirements. {escape(plans[1])}',f'मेरा संपर्क पता सोडपुर घोला में है। {h} में पूजा के अनुरोध स्वीकार हैं; तिथि, यात्रा और अनुष्ठान की जरूरत सीधे चर्चा से सुनिश्चित होती है। {escape(plans[2])}'],
      'svc_title':[f'{b} অঞ্চলে পূজা ও সংস্কার',f'Puja & Ceremony Services in {e}',f'{h} में पूजा और संस्कार'],
      'svc_text':[f'বিবাহ, অন্নপ্রাশন, গৃহপ্রবেশ, শ্রাদ্ধ এবং ১৯ ধরনের পূজার তালিকা দেখুন। {b} অঞ্চলে অনুষ্ঠানের উপযোগী ফর্দ ও সময় জানতে যোগাযোগ করুন।',f'Explore 19 services for weddings, Annaprashan, Griha Pravesh, Shraddha and festivals. Contact the priest about your {e} venue, checklist and schedule.',f'विवाह, अन्नप्राशन, गृहप्रवेश, श्राद्ध और त्योहारों की 19 सेवाएं देखें। {h} के स्थल, सामग्री सूची और समय के लिए पुरोहित से बात करें।'],
      'steps_title':[f'{b} অঞ্চলে পূজা বুক করার ৩টি ধাপ',f'Book a Puja in {e} in 3 Steps',f'{h} में पूजा बुक करने के 3 चरण'],
      'step1_d':[f'{b} অঞ্চলে অনুষ্ঠানের ঠিকানা, পূজার ধরন ও পছন্দের তারিখ ফোন বা হোয়াটসঅ্যাপে জানান।',f'Share the {e} venue, service type and preferred date by phone, WhatsApp or the form.',f'{h} का स्थल, पूजा का प्रकार और पसंदीदा तिथि फोन, व्हाट्सऐप या फॉर्म से बताएं।'],
      'step2_d':['শুভ সময়, পরিবারের রীতি, উপকরণ এবং অনুষ্ঠানের প্রস্তুতি নিয়ে সরাসরি আলোচনা করুন।','Discuss timing, family customs, materials and venue preparation directly.','शुभ समय, पारिवारिक रीति, सामग्री और स्थल की तैयारी पर सीधे चर्चा करें।'],
      'step3_d':['পুরোহিতের উপলব্ধতা ও বুকিং নিশ্চিত হলে নির্ধারিত অনুষ্ঠানের প্রস্তুতি নিন।','Prepare for the agreed ceremony once the priest confirms availability and booking.','पुरोहित की उपलब्धता और बुकिंग की पुष्टि के बाद तय अनुष्ठान की तैयारी करें।'],
      'faq_title':[f'{b} অঞ্চলে পূজা সংক্রান্ত প্রশ্ন',f'FAQs for Puja Booking in {e}',f'{h} में पूजा बुकिंग के प्रश्न'],
      'faq_text':[f'{b} অঞ্চলের অনুষ্ঠানস্থল, বুকিং ও শাস্ত্রসম্মত পূজার সাধারণ প্রশ্নোত্তর।',f'Answers about ceremony planning, venue details and booking for {e}.',f'{h} में अनुष्ठान की योजना, स्थल और बुकिंग से जुड़े प्रश्नोत्तर।'],
      'contact_title':[f'{b} অঞ্চলে পূজা বুকিং',f'Puja Booking in {e}',f'{h} में पूजा बुकिंग'],
      'contact_text':[f'{b} অঞ্চলের অনুষ্ঠানের সঠিক ঠিকানা এবং তারিখ লিখুন। ফর্ম থেকে WhatsApp-এ অনুরোধ পাঠিয়ে উপলব্ধতা নিশ্চিত করুন।',f'Enter your actual ceremony address in {e} and preferred date. Send the enquiry via WhatsApp to confirm availability.',f'{h} का सही आयोजन पता और पसंदीदा तिथि लिखें। उपलब्धता की पुष्टि के लिए व्हाट्सऐप से अनुरोध भेजें।'],
      'form_sub':[f'{b} অঞ্চলের জন্য ৪টি সহজ ধাপ',f'4 simple steps for {e}',f'{h} के लिए 4 आसान चरण'],
      'ph_address':[f'{bn} অঞ্চলে বাড়ি/হল, রাস্তা, পিন কোড',f'{en}: house or hall, street, PIN',f'{hi}: घर या हॉल, सड़क, पिन कोड'],
      'cta_title':[f'{b} অঞ্চলে পূজার আয়োজন করুন',f'Plan Your Ceremony in {e}',f'{h} में अपना अनुष्ठान तय करें'],
      'cta_text':['পূজার ধরন, ঠিকানা এবং পছন্দের সময় জানিয়ে আগে থেকে বুকিংয়ের অনুরোধ করুন।','Request a booking with the actual ceremony address, service type and preferred timing.','वास्तविक स्थल, पूजा का प्रकार और पसंदीदा समय बताकर पहले बुकिंग का अनुरोध करें।'],
    }

def descriptions(loc):
    b,e,h=[loc[l] for l in LANGS]
    return [f'{b} অঞ্চলে ৩১+ বছরের অভিজ্ঞ বাঙালি পুরোহিত শ্রী সুদর্শন বাগচী। বিবাহ, দুর্গাপূজা, গৃহপ্রবেশ, অন্নপ্রাশন, শ্রাদ্ধের বুকিং: 98049 58080।',
            f'Book Bengali Purohit Sri Sudarsan Bagchi in {e}. 31+ years of experience in weddings, Griha Pravesh, Durga Puja, Annaprashan and Shraddha. Call 98049 58080.',
            f'{h} में 31+ वर्षों के अनुभवी बंगाली पुरोहित श्री सुदर्शन बागची। विवाह, गृहप्रवेश, दुर्गा पूजा, अन्नप्राशन और श्राद्ध के लिए 98049 58080 पर संपर्क करें।']

def faqs_for(loc,base):
    b,e,h=[loc[l] for l in LANGS]
    out=deepcopy(base)
    out[0]=[f'{b} অঞ্চলে পুরোহিত বুক করব কীভাবে?',f'How can I request a priest in {e}?',f'{h} में पुरोहित कैसे बुक करें?',
           f'98049 58080 নম্বরে ফোন বা হোয়াটসঅ্যাপ করুন, অথবা {b} অঞ্চলের সম্পূর্ণ অনুষ্ঠানস্থল, পূজার ধরন ও পছন্দের তারিখ দিয়ে ফর্ম পাঠান। পুরোহিতের সঙ্গে উপলব্ধতা ও বুকিং নিশ্চিত করুন।',
           f'Call or WhatsApp 98049 58080, or complete the form with your full {e} venue address, ceremony type and preferred date. Confirm availability and booking directly with the priest.',
           f'98049 58080 पर फोन या व्हाट्सऐप करें, या {h} के पूरे स्थल पते, पूजा के प्रकार और पसंदीदा तिथि के साथ फॉर्म भेजें। उपलब्धता और बुकिंग सीधे पुरोहित से सुनिश्चित करें।']
    out[1]=[f'{b} অঞ্চলে পূজার আগে স্থান সম্পর্কে কী জানাব?',f'What venue details should I provide for a puja in {e}?',f'{h} में पूजा के लिए स्थल की कौन-सी जानकारी दें?',loc['bn_plan'],loc['en_plan'],loc['hi_plan']]
    return out

def patch_runtime(root):
    src=(root/'source/assets/site.js').read_text()
    # Only location pages use this variant. Preserve the existing runtime on old pages.
    inject="""// Per-location translations and FAQ are pre-rendered in HTML and hydrated consistently.
const cityConfig = JSON.parse(document.getElementById('location-data').textContent);
Object.assign(T, cityConfig.translations);
FAQS.splice(0, FAQS.length, ...cityConfig.faqs);
"""
    mark='const GAL_INITIAL ='
    assert mark in src
    src=src.replace(mark,inject+mark,1)
    src=src.replace("$('.svc-name', card).textContent = s[2 + LI[lang]];","const svcName=$('.svc-name', card); (svcName.querySelector('a')||svcName).textContent = s[2 + LI[lang]];")
    marker="  if ($('#fEmail').value.trim()) rows.push"
    assert marker in src
    src=src.replace(marker,"  rows.push([['পরিষেবার এলাকা','Enquiry area','सेवा क्षेत्र'][LI[lang]], cityConfig.names[LI[lang]]]);\n"+marker,1)
    (root/'source/assets/location-page.js').write_text(src)
    (root/'source/assets/location-directory.css').write_text("""/* Match the existing footer without a new section or layout shift. */
.location-directory details{min-width:0}
.location-directory summary{cursor:pointer;font-size:.93rem;color:inherit;overflow-wrap:anywhere}
.location-directory summary:hover,.location-directory summary:focus-visible{color:var(--accent)}
.location-list{list-style:none;padding:10px 0 0 10px;max-height:290px;overflow:auto;overscroll-behavior:contain;border-left:1px solid rgba(255,255,255,.18);scrollbar-width:thin}
.location-list li{margin-bottom:7px!important}
.location-list a{font-size:.88rem;line-height:1.4;overflow-wrap:anywhere}
.location-list a[aria-current="page"]{color:var(--accent);font-weight:600}
""")
    m=re.search(r'(?m)^const FAQS = (.*);$',src)
    return json.loads(m.group(1))

def create(root):
    root=Path(root).resolve()
    with open(DEV/'locations.tsv',encoding='utf-8') as f:locs=list(csv.DictReader(f,delimiter='|'))
    assert len(locs)==len({l['slug'] for l in locs})==32
    base_faq=patch_runtime(root)
    templates=[html.document_fromstring((root/href(i).strip('/')/'index.html').read_text()) for i in range(3)]
    for loc in locs:
        trans=content(loc);desc=descriptions(loc);faqs=faqs_for(loc,base_faq)
        for i,lang in enumerate(LANGS):
            path=href(i,loc['slug']);purl=url(i,loc['slug'])
            doc=deepcopy(templates[i]);doc.set('data-root','../'*(len([n for n in path.split('/') if n])))
            head=doc.find('head');body=doc.find('body')
            # Rebase all local references from original homepage to new nested path.
            for el in doc.xpath('//*[@href or @src or @poster or @action]'):
                for attr in ['href','src','poster','action']:
                    raw=el.get(attr)
                    if not raw or raw.startswith(('#','//')) or urlsplit(raw).scheme:continue
                    full=urlsplit(urljoin(url(i),raw))
                    target=urlunsplit(('','',full.path,full.query,full.fragment))
                    if full.path=='/source/assets/site.js':
                        target='/source/assets/location-page.js?v='+VERSION
                    el.set(attr,relative(path,target))
            # Use same service and content markup, with correct localized links.
            for link in head.xpath('./link[@rel="canonical"]'):link.set('href',purl)
            for link in head.xpath('./link[@rel="alternate"]'):
                code=link.get('hreflang');j=0 if code=='x-default' else LOCALES.index(code)
                link.set('href',url(j,loc['slug']))
            for a in doc.xpath('//a[@data-lang]'):
                j=LANGS.index(a.get('data-lang'));a.set('href',relative(path,href(j,loc['slug'])))
            heads=trans['doc_title'][i];head.find('title').text=heads
            for el in head.xpath('./meta'):
                key=el.get('name') or el.get('property')
                if key in ['description','og:description','twitter:description']:el.set('content',desc[i])
                elif key in ['og:title','twitter:title']:el.set('content',heads)
                elif key=='og:url':el.set('content',purl)
            for el in doc.xpath('//*[@data-i18n]'):
                key=el.get('data-i18n')
                if key in trans:inner(el,trans[key][i])
            for el in doc.xpath('//*[@data-i18n-ph="ph_address"]'):el.set('placeholder',trans['ph_address'][i])
            for idx,fi in enumerate(doc.xpath('//*[@id="faqList"]/*[contains(@class,"faq-item")]')):
                fi.xpath('.//*[@class="q-text"]')[0].text=faqs[idx][i]
                fi.xpath('.//*[@class="faq-a"]/p')[0].text=faqs[idx][3+i]
            # Direct contact buttons include locality; the actual address field stays editable/required.
            message=[f'নমস্কার, {loc["bn"]} অঞ্চলে পূজার জন্য পুরোহিত বুকিং সম্পর্কে জানতে চাই।',
                     f'Namaskar, I would like to enquire about a Bengali puja in {loc["en"]}.',
                     f'नमस्कार, मैं {loc["hi"]} में बंगाली पूजा की बुकिंग के बारे में जानना चाहता/चाहती हूँ।'][i]
            for a in doc.xpath('//a[@href="https://wa.me/919804958080"]'):a.set('href','https://wa.me/919804958080?text='+quote(message))
            payload=etree.Element('script',id='location-data',type='application/json')
            payload.text=dumps({'translations':trans,'faqs':faqs,'names':[loc[l] for l in LANGS],'slug':loc['slug']})
            head.append(payload)
            # Stable business identity and location-specific service/Place/Breadcrumb nodes.
            sc=doc.xpath('//script[@type="application/ld+json"]')[0]
            data=json.loads(sc.text);graph=data['@graph']
            page=next(n for n in graph if n['@type']=='WebPage');faq=next(n for n in graph if n['@type']=='FAQPage')
            bid=BASE+'/#business';areaid=BASE+'/#area-'+loc['slug'];sid=BASE+'/#local-purohit-'+loc['slug']
            pgid=purl+'#webpage';faqid=purl+'#faq';crumbid=purl+'#breadcrumb'
            page.update({'@id':pgid,'url':purl,'name':heads,'description':desc[i],'mainEntity':{'@id':sid},'about':[{'@id':bid},{'@id':areaid}],'hasPart':{'@id':faqid},'breadcrumb':{'@id':crumbid}})
            faq.update({'@id':faqid,'url':faqid,'isPartOf':{'@id':pgid},'mainEntity':[{'@type':'Question','name':f[i],'acceptedAnswer':{'@type':'Answer','text':f[3+i]}} for f in faqs]})
            local_name=[f'{loc["bn"]} অঞ্চলে বাঙালি পুরোহিত',f'Bengali Purohit in {loc["en"]}',f'{loc["hi"]} में बंगाली पुरोहित'][i]
            graph.extend([
                {'@type':'Place','@id':areaid,'name':loc[lang],'alternateName':[loc[l] for l in LANGS if l!=lang],'containedInPlace':{'@type':'State','name':'West Bengal','containedInPlace':{'@type':'Country','name':'India'}}},
                {'@type':'Service','@id':sid,'url':purl,'name':local_name,'serviceType':['বাঙালি পৌরোহিত্য ও পূজা','Bengali priestly and puja services','बंगाली पौरोहित्य और पूजा सेवाएं'][i],'description':desc[i],'provider':{'@id':bid},'areaServed':{'@id':areaid},'hasOfferCatalog':{'@id':BASE+'/#puja-catalog'},'mainEntityOfPage':{'@id':pgid}},
                {'@type':'BreadcrumbList','@id':crumbid,'itemListElement':[{'@type':'ListItem','position':1,'name':['হোম','Home','होम'][i],'item':url(i)},{'@type':'ListItem','position':2,'name':loc[lang],'item':purl}]}
            ])
            sc.text=dumps(data)
            add_directory(doc,i,path,locs,loc['slug'])
            write(doc,root/path.strip('/')/'index.html')
    # Discovery link list in existing homes; no new homepage section or visual redesign.
    for i,doc in enumerate(templates):
        add_directory(doc,i,href(i),locs)
        write(doc,root/href(i).strip('/')/'index.html')
    ns='http://www.sitemaps.org/schemas/sitemap/0.9';x='http://www.w3.org/1999/xhtml'
    sitemap=etree.parse(str(root/'sitemap.xml'));r=sitemap.getroot()
    for el in list(r):
        loc=el.find('{'+ns+'}loc')
        if loc is not None and '/locations/' in (loc.text or ''):r.remove(el)
    for loc in locs:
        for i in range(3):
            item=etree.SubElement(r,'{'+ns+'}url');etree.SubElement(item,'{'+ns+'}loc').text=url(i,loc['slug'])
            for j,code in enumerate(LOCALES):etree.SubElement(item,'{'+x+'}link',rel='alternate',hreflang=code,href=url(j,loc['slug']))
            etree.SubElement(item,'{'+x+'}link',rel='alternate',hreflang='x-default',href=url(0,loc['slug']))
    etree.indent(sitemap,space='  ');sitemap.write(str(root/'sitemap.xml'),encoding='UTF-8',xml_declaration=True,pretty_print=True)
    llms=root/'llms.txt';text=llms.read_text().split('\n## Service areas\n')[0]
    text+='\n## Service areas\nLocation-specific ceremony enquiries; availability must be confirmed. The contact address remains Sodepur Ghola.\n'
    for loc in locs:text+=f'- {loc["en"]}: '+ ' · '.join(f'[{LABELS[i]}]({url(i,loc["slug"])})' for i in range(3))+'\n'
    llms.write_text(text)
    ht=root/'.htaccess';s=ht.read_text()
    s=s.replace('(?:services/[a-z0-9-]+/)?','(?:(?:services|locations)/[a-z0-9-]+/)?')
    ht.write_text(s)
    outdev=root/'source/development';outdev.mkdir(parents=True,exist_ok=True)
    for filename in ['build_locations.py','locations.tsv','test_locations.py']:
        src=DEV/filename;dest=outdev/filename
        if src.resolve()!=dest.resolve():shutil.copy2(src,dest)
    print('Generated 96 location pages; total production pages = 156.')

if __name__=='__main__':create(sys.argv[1])
