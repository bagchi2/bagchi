"""Build the multilingual static website plus service detail pages. Run from this directory."""
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
import build as b
import json, copy, re, shutil
from urllib.parse import quote, urlsplit, urljoin
from lxml import html as lh, etree
ROOT=b.ROOT; BASE=b.BASE; T=b.T; S=b.S; SLUGS=b.SLUGS; LANGS=b.LANGS; LOCALES=b.LOCALES
P=json.loads(Path('service-planning.json').read_text())
def path(i,k=None):return ('/' if i==0 else '/'+LANGS[i]+'/')+('services/'+SLUGS[k]+'/' if k is not None else '')
def url(i,k=None):return BASE+path(i,k)
def booking(i,k):return path(i)+'?service='+SLUGS[k]+'#contact'
def e(s):return b.e(s)
def ser(doc):return lh.tostring(doc,encoding='unicode',method='html',doctype='<!DOCTYPE html>')
def write(doc,p):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(ser(doc),encoding='utf-8')
def add(el,markup):el.append(lh.fragment_fromstring(markup))
def node(doc,id):return doc.get_element_by_id(id)
def schema(doc):return json.loads(doc.xpath('//script[@type="application/ld+json"]')[0].text)
def schema_set(doc,graph):doc.xpath('//script[@type="application/ld+json"]')[0].text=b.j(graph)
def patch_assets(doc):
 for el in doc.xpath('//*[@href or @src]'):
  for attr in ['href','src']:
   v=el.get(attr)
   if v and re.match(r'^(?:\./|\.\./|/)?assets/',v):el.set(attr,re.sub(r'assets/','source/assets/',v,count=1))
def label(i,key):return e(T[key][i])
def l(i,*args):return e(args[i])
def icon(s):return f'<i class="fa-solid {s}" aria-hidden="true"></i>'
def btn(href,txt,typ='primary',ic='fa-calendar-check',external=False):
 return f'<a class="btn btn-{typ}" href="{e(href)}"'+(' target="_blank" rel="noopener noreferrer"' if external else '')+f'>{icon(ic) if ic else ""}{txt}</a>'
def wa(i,k):
 text=[f'নমস্কার, {S[k][2]} সম্পর্কে জানতে চাই।',f'Namaskar, I would like to enquire about {S[k][3]}.',f'नमस्कार, मुझे {S[k][4]} के बारे में जानकारी चाहिए।'][i]
 return 'https://wa.me/919804958080?text='+quote(text)
# Place all runtime assets in public_html/source/assets. Original generator emits to the old dir.
source=ROOT/'source';source.mkdir(exist_ok=True)
dest=source/'assets'
if dest.exists():shutil.rmtree(dest)
shutil.move(str(ROOT/'assets'),str(dest))
for f in ['service-page.css','service-page.js']:shutil.copy2(f,dest/f)
jsfile=dest/'site.js';js=jsfile.read_text()
# Original runtime rewrites the footer to booking links. Preserve static links to full service pages.
js=re.sub(r"  // Footer list\n  \$\('#footerServices'\)\.innerHTML = SERVICES\.map\(\(s, i\) =>\n.*?\.join\(''\);","  // Footer links are pre-rendered, crawlable service URLs.",js,count=1,flags=re.S)
assert "$('#footerServices').innerHTML" not in js
marker="goStep(1);\n\nwindow.addEventListener('load'"
assert marker in js
js=js.replace(marker,"""goStep(1);
const requestedService=SLUGS.indexOf(new URLSearchParams(location.search).get('service'));
if(requestedService>=0){
 const radio=$('input[name="etype"][value="booking"]');
 radio.checked=true;state.type='booking';toggleTypeFields();$('#fService').value=String(requestedService);goStep(2);
}
window.addEventListener('load'""",1)
jsfile.write_text(js)
homes=[]
for i in range(3):
 filename=ROOT/path(i).strip('/')/'index.html'
 doc=lh.document_fromstring(filename.read_text());patch_assets(doc)
 # Every service card links to its own detail page, retains booking CTA; title and picture are clickable.
 for k,slug in enumerate(SLUGS):
  card=doc.xpath(f'//article[@data-svc="{k}"]')[0]
  detail=card.xpath(f'.//a[@href="#puja-{slug}"]')[0];detail.set('href',path(i,k))
  detail.find('i').set('class','fa-solid fa-arrow-right-long')
  h=card.xpath('.//h3')[0]; title=h.text_content();h.text=None;add(h,f'<a href="{path(i,k)}">{e(title)}</a>')
  guide=node(doc,'puja-'+slug)
  actions=guide.xpath('.//*[@class="extra-buttons"]')[0]
  add(actions,btn(path(i,k),l(i,'সম্পূর্ণ পূজার পাতা','Full service page','पूजा का पूरा पृष्ठ'),'ghost','fa-arrow-right'))
  a=node(doc,'footerServices').xpath('.//a')[k];a.set('href',path(i,k));a.attrib.pop('data-book-svc',None)
 graph=schema(doc)
 for n in graph['@graph']:
  if n['@type']=='LocalBusiness':n['logo']=BASE+'/source/assets/logo.png'
  if n['@type']=='Service':n['url']=url(i,SLUGS.index(n['@id'].split('#service-')[1]))
 schema_set(doc,graph)
 write(doc,filename);homes.append(doc)
# Detail pages reuse site header, topbar, footer, floating and mobile contact UI.
def page_data(i,k):
 name=S[k][2+i]
 title=[f'{name} সোদপুর ও কলকাতায় | শ্রী সুদর্শন বাগচী',f'{name} in Sodepur, Kolkata | Sri Sudarsan Bagchi',f'सोडपुर, कोलकाता में {name} | श्री सुदर्शन बागची'][i]
 desc=[f'{name} উপলক্ষে বাঙালি পুরোহিত শ্রী সুদর্শন বাগচীর সঙ্গে যোগাযোগ করুন। সোদপুর ও কলকাতায় পূজার ফর্দ, প্রস্তুতি ও বুকিং।',f'Plan {name} with Bengali Purohit Sri Sudarsan Bagchi in Sodepur, Kolkata. View the preparation checklist and request a booking.',f'{name} के लिए सोडपुर, कोलकाता के बंगाली पुरोहित श्री सुदर्शन बागची से संपर्क करें। तैयारी, सामग्री सूची और बुकिंग अनुरोध।'][i]
 questions=[
 (P[k]['question'][i],P[k]['answer'][i]),
 ([f'{name}র জন্য কী কী প্রস্তুতি নেব?',f'What should I prepare for {name}?',f'{name} के लिए क्या तैयारी करें?'][i],T['commonItems'][i]+' '+b.CHECK[k][i]+' '+T['checklistNote'][i]),
 ([f'{name}র বুকিং কীভাবে নিশ্চিত করব?',f'How do I confirm a booking for {name}?',f'{name} की बुकिंग कैसे सुनिश्चित करें?'][i],b.F[0][3+i])]
 return name,title,desc,questions
# hand-picked related ceremonies, not random links
related=[[11,5,14],[9,12,17],[3,6,8],[6,16,8],[5,14,8],[14,6,4],[3,14,5],[12,18,9],[14,3,6],[12,10,17],[17,9,15],[0,3,6],[18,7,15],[6,10,17],[8,5,6],[12,9,18],[3,6,17],[10,9,15],[12,7,15]]
for i in range(3):
 for k,slug in enumerate(SLUGS):
  doc=copy.deepcopy(homes[i]);doc.set('data-root','/');body=doc.find('body');body.set('class','service-page')
  name,title,desc,questions=page_data(i,k);purl=url(i,k);image=b.wm(S[k][0],1200);book=booking(i,k);whatsapp=wa(i,k)
  # Update head metadata, reuse fonts and theme bootstrap only.
  head=doc.find('head');head.find('title').text=title
  meta={'description':desc,'og:title':title,'og:description':desc,'og:url':purl,'og:image':image,'og:image:alt':name,'twitter:title':title,'twitter:description':desc,'twitter:image':image,'twitter:image:alt':name}
  for el in head.xpath('./meta'): 
   key=el.get('name') or el.get('property')
   if key in meta:el.set('content',meta[key])
  for el in list(head.xpath('./link')):
   rel=el.get('rel');h=el.get('href','')
   if rel=='canonical':el.set('href',purl)
   elif rel=='alternate':
    code=el.get('hreflang');el.set('href',url(0 if code=='x-default' else LOCALES.index(code),k))
   elif rel=='preload' and el.get('as')=='image':el.set('href',image)
   elif 'cdn.jsdelivr.net/npm/' in h:head.remove(el)
   elif h.startswith(('./','../')):el.set('href',urlsplit(urljoin(url(i),h)).path)
  add(head,'<link rel="stylesheet" href="/source/assets/service-page.css">')
  # All old homepage content is removed, leaving shared chrome.
  allowed={'topbar','header','overlay','mobile-nav','footer','float-wa','float-call','to-top','mobile-booking','skip-link'}
  for el in list(body):
   if not isinstance(el.tag,str) or el.get('class','').split(' ')[0] not in allowed:body.remove(el)
  # Make navigation work no matter how deep the route is. Language switching stays on the same puja.
  for a in body.xpath('.//a'):
   href=a.get('href','')
   if a.get('class')=='skip-link':a.set('href','#service-main');continue
   if a.get('data-lang'):
    a.set('href',path(LANGS.index(a.get('data-lang')),k));continue
   if a.get('data-book') is not None:a.set('href',book);a.attrib.pop('data-book',None)
   elif href.startswith('#'):a.set('href',path(i)+href)
   elif href.startswith(('./','../')):a.set('href',urlsplit(urljoin(url(i),href)).path)
   if href==path(i,k):a.set('aria-current','page')
   if href=='#home' and 'active' in a.get('class','').split():a.attrib.pop('class',None)
   if href=='#services' and a.xpath('ancestor::header|ancestor::aside'):a.set('class','active')
   if href=='https://wa.me/919804958080':a.set('href',whatsapp)
  mobile=node(doc,'mobileNav')
  add(mobile,'<div class="service-mobile-langs">'+''.join(f'<a href="{path(n,k)}" hreflang="{LOCALES[n]}" lang="{LANGS[n]}"'+(' aria-current="page"' if n==i else '')+f'>{["বাংলা","English","हिन्दी"][n]}</a>' for n in range(3))+'</div>')
  # Individual service content, static HTML for crawler and no-JS browsing.
  qs=''.join(f'<details'+(' open' if n==0 else '')+f'><summary>{e(q)}</summary><p>{e(a)}</p></details>' for n,(q,a) in enumerate(questions))
  related_html=''
  for r in related[k]:
   related_html+=f'<article class="service-related-card"><a href="{path(i,r)}" aria-label="{e(S[r][2+i])}"><div class="img-wrap"><img src="{e(b.wm(S[r][0],700))}" alt="{e(S[r][2+i])}" loading="lazy" decoding="async" width="700" height="438"></div></a><div class="service-related-copy"><h3><a href="{path(i,r)}">{e(S[r][2+i])}</a></h3><p>{e(S[r][5+i])}</p><a href="{path(i,r)}">{label(i,"details")} {icon("fa-arrow-right")}</a></div></article>'
  steps=[
   (T['step1_t'][i],['পূজার তারিখ, স্থান এবং যোগাযোগের তথ্য দিয়ে বুকিং অনুরোধ করুন।','Choose a date and location, and send your contact details with a booking request.','तिथि, स्थान और संपर्क जानकारी के साथ बुकिंग अनुरोध भेजें।'][i]),
   (T['step2_t'][i],['পুরোহিতের সঙ্গে শুভ সময়, সামগ্রী ও পারিবারিক রীতি নিয়ে কথা বলুন।','Discuss timing, ritual materials and family customs directly with the priest.','पुरोहित से शुभ समय, सामग्री और पारिवारिक रीति पर चर्चा करें।'][i]),
   (['বুকিং নিশ্চিত করুন','Confirm booking','बुकिंग सुनिश्चित करें'][i],['উপলব্ধতা ও অন্যান্য ব্যবস্থা পুরোহিতের সঙ্গে নিশ্চিত করুন।','Confirm availability and arrangements directly before the ceremony.','अनुष्ठान से पहले उपलब्धता और व्यवस्था सीधे सुनिश्चित करें।'][i])]
  steps_html=''.join(f'<li><span>{n+1:02}</span><div><h3>{e(t)}</h3><p>{e(d)}</p></div></li>' for n,(t,d) in enumerate(steps))
  markup=f"""<main id="service-main" tabindex="-1">
<div class="container"><nav class="service-crumb" aria-label="{l(i,'পৃষ্ঠার পথ','Breadcrumb','पृष्ठ का मार्ग')}"><a href="{path(i)}">{label(i,'nav_home')}</a>{icon('fa-chevron-right')}<a href="{path(i)}#services">{label(i,'nav_services')}</a>{icon('fa-chevron-right')}<span aria-current="page">{e(name)}</span></nav></div>
<section class="service-hero"><div class="container service-hero-grid">
<div class="service-hero-copy"><span class="service-eyebrow">{icon(S[k][1])}{l(i,'বাঙালি পূজা ও পৌরোহিত্য','Bengali Puja & Priest Services','बंगाली पूजा और पौरोहित्य')}</span><h1>{e(name)}</h1><p>{e(S[k][5+i])}</p>
<div class="service-facts"><span>{icon('fa-location-dot')}{l(i,'সোদপুর · পানিহাটি · কলকাতা','Sodepur · Panihati · Kolkata','सोडपुर · पानीहाटी · कोलकाता')}</span><span>{icon('fa-user')}{label(i,'brand_name')}</span></div>
<div class="service-actions">{btn(book,label(i,'book_now'))}{btn(whatsapp,'WhatsApp','wa','',True)}</div></div>
<figure class="service-visual"><div class="img-wrap"><img src="{e(image)}" width="1200" height="900" alt="{e(name)}" fetchpriority="high" decoding="async"></div><div class="service-seal">{icon('fa-award')}<div><strong>31+</strong>{label(i,'exp_label')}</div></div><figcaption>{label(i,'illustrative')}</figcaption></figure>
</div></section>
<section class="service-detail-area"><div class="container service-detail-grid"><div class="service-content">
<article class="service-panel"><h2>{l(i,'এই অনুষ্ঠান সম্পর্কে','About this ceremony','इस अनुष्ठान के बारे में')}</h2><p>{e(S[k][5+i])}</p><p>{e(P[k]['focus'][i])}</p><p>{l(i,'পারিবারিক আচার এবং পূজার ধরন অনুযায়ী পুরোহিতের সঙ্গে অনুষ্ঠানের বিবরণ আগে আলোচনা করুন।','Discuss the ceremony details with the priest in advance, according to your family traditions and the type of puja.','पारिवारिक परंपराओं और पूजा के प्रकार के अनुसार अनुष्ठान का विवरण पुरोहित से पहले तय करें।')}</p></article>
<article class="service-panel" id="service-checklist"><h2>{l(i,'পূজার প্রস্তুতি ও সামগ্রীর ফর্দ','Preparation & puja checklist','पूजा की तैयारी और सामग्री सूची')}</h2><ul class="service-list"><li>{icon('fa-circle-check')}<span>{label(i,'commonItems')}</span></li><li>{icon('fa-circle-check')}<span>{e(b.CHECK[k][i])}</span></li></ul><p class="service-note">{label(i,'checklistNote')}</p><div class="service-actions"><button id="servicePrint" data-js-only type="button" class="btn btn-ghost">{icon('fa-print')}{label(i,'print')}</button><button id="serviceShare" data-js-only type="button" class="btn btn-ghost" data-copied="{label(i,'copied')}" data-fallback="{label(i,'copyFallback')}">{icon('fa-share-nodes')}{label(i,'share')}</button></div><p id="serviceShareStatus" class="service-share-status" role="status"></p></article>
<article class="service-panel"><h2>{l(i,'বুকিং পদ্ধতি','How to book','बुकिंग प्रक्रिया')}</h2><ol class="service-process">{steps_html}</ol></article>
<article class="service-panel" id="service-faq"><h2>{label(i,'faq_title')}</h2><div class="service-faqs">{qs}</div></article>
</div><aside class="service-book-card"><span class="service-eyebrow">{icon('fa-calendar-days')}{l(i,'বুকিং অনুরোধ','Booking request','बुकिंग अनुरोध')}</span><h2>{e(name)}</h2><p>{l(i,'আপনার পছন্দের তারিখ, সময় ও ঠিকানা জানান। বুকিংয়ের জন্য সরাসরি যোগাযোগ করুন।','Share your preferred date, time and address. Contact the priest directly to confirm your booking.','अपनी पसंदीदा तिथि, समय और पता बताएं। बुकिंग की पुष्टि के लिए सीधे पुरोहित से संपर्क करें।')}</p><div class="service-actions">{btn(book,label(i,'book_now'))}{btn(whatsapp,'WhatsApp','wa','',True)}{btn('tel:+919804958080',label(i,'ci_phone'),'ghost','fa-phone')}</div><a class="service-phone" href="tel:+919804958080">+91 98049 58080</a><p class="service-note">{label(i,'requestOnly')}</p><p>{label(i,'addr_full')}</p><a href="{e(b.MAP)}" target="_blank" rel="noopener noreferrer">{icon('fa-location-dot')} {label(i,'directions')}</a></aside>
</div></section>
<section class="service-related"><div class="container"><div class="service-related-head"><h2>{l(i,'অন্যান্য পূজা ও অনুষ্ঠান','Related pujas & ceremonies','अन्य संबंधित पूजा और अनुष्ठान')}</h2>{btn(path(i)+'#services',label(i,'nav_services'),'ghost','fa-arrow-right')}</div><div class="service-related-grid">{related_html}</div></div></section></main>"""
  main=lh.fragment_fromstring(markup);footer=body.xpath('./footer')[0];body.insert(body.index(footer),main)
  add(body,'<script src="/source/assets/service-page.js" defer></script>')
  # Build linked entity graph, with stable entity ids and locale-specific page URLs.
  common=schema(homes[i])['@graph']; site,person,biz=[copy.deepcopy(n) for n in common[:3]]
  biz.pop('hasOfferCatalog',None);person['url']=url(i)+'#about'
  sid=BASE+'/#service-'+slug; pg=purl+'#webpage';faqid=purl+'#faq';breadcrumb=purl+'#breadcrumb'
  service=copy.deepcopy(next(n for n in common if n['@id']==sid));service.update(url=purl,image=image,mainEntityOfPage={'@id':pg})
  page={'@type':'WebPage','@id':pg,'url':purl,'name':title,'description':desc,'inLanguage':LOCALES[i],'isPartOf':{'@id':site['@id']},'mainEntity':{'@id':sid},'about':{'@id':sid},'breadcrumb':{'@id':breadcrumb},'hasPart':{'@id':faqid}}
  crumbs={'@type':'BreadcrumbList','@id':breadcrumb,'itemListElement':[{'@type':'ListItem','position':n+1,'name':t,'item':u} for n,(t,u) in enumerate([(T['nav_home'][i],url(i)),(T['nav_services'][i],url(i)+'#services'),(name,purl)])]}
  faq={'@type':'FAQPage','@id':faqid,'url':purl+'#service-faq','inLanguage':LOCALES[i],'isPartOf':{'@id':pg},'mainEntity':[{'@type':'Question','name':q,'acceptedAnswer':{'@type':'Answer','text':a}} for q,a in questions]}
  schema_set(doc,{'@context':'https://schema.org','@graph':[site,person,biz,service,page,crumbs,faq]})
  write(doc,ROOT/path(i,k).strip('/')/'index.html')
# Sitemap, crawl rules and optional Apache redirects.
NS='http://www.sitemaps.org/schemas/sitemap/0.9'; X='http://www.w3.org/1999/xhtml'
sitemap=etree.Element('{'+NS+'}urlset',nsmap={None:NS,'xhtml':X})
for k in [None,*range(19)]:
 for i in range(3):
  item=etree.SubElement(sitemap,'{'+NS+'}url');etree.SubElement(item,'{'+NS+'}loc').text=url(i,k)
  for loc,n in [*zip(LOCALES,range(3)),('x-default',0)]:etree.SubElement(item,'{'+X+'}link',rel='alternate',hreflang=loc,href=url(n,k))
(ROOT/'sitemap.xml').write_bytes(etree.tostring(sitemap,encoding='UTF-8',xml_declaration=True,pretty_print=True))
(ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\nDisallow: /source/development/\n\nSitemap: https://bagchi.org/sitemap.xml\n')
(ROOT/'llms.txt').write_text((ROOT/'llms.txt').read_text().replace('/en/#puja-','/en/services/'))
# Fix slash endings and include other language variants.
llms=(ROOT/'llms.txt').read_text()
for k in range(19):
 llms=llms.replace(f'[{S[k][3]}](https://bagchi.org/en/services/{SLUGS[k]})',f'[{S[k][3]}]({url(1,k)}) · [বাংলা]({url(0,k)}) · [हिन्दी]({url(2,k)})')
(ROOT/'llms.txt').write_text(llms)
ht=ROOT/'.htaccess';s=ht.read_text().replace('(?:en|hi)/)?index','(?:en/|hi/)?(?:services/[a-z0-9-]+/)?)index').replace('# Apache/cPanel configuration for bagchi.org; no rewrite is required to serve the three language folders.','# Apache/cPanel configuration: native directory URLs for all pages.')
# Use exact known URL prefix patterns instead of a broad redirect rule.
s=re.sub(r'(?m)^RewriteCond %\{THE_REQUEST\}.*$',r'RewriteCond %{THE_REQUEST} \\s/+((?:en/|hi/)?(?:services/[a-z0-9-]+/)?)index\\.html(?:[?\\s]) [NC]',s)
s=re.sub(r'(?m)^RewriteRule .*$',r'RewriteRule ^((?:en/|hi/)?(?:services/[a-z0-9-]+/)?)index\\.html$ /$1 [R=301,L,NE]',s)
ht.write_text(s)
(source/'.htaccess').write_text('Options -Indexes\n')
dev=source/'development';dev.mkdir(exist_ok=True);(dev/'.htaccess').write_text('Options -Indexes\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nOrder allow,deny\nDeny from all\n</IfModule>\n')
for f in ['build.py','extend_services.py','original.js','site-data.json','extras.json','checklist.json','festivals.json','site-extra.js','site-extra.css','service-planning.json','service-page.css','service-page.js','portable_paths.py','test_portable.py']:
 target=dev/f
 if Path(f).resolve()!=target.resolve():shutil.copy2(f,target)
(dev/'upload').mkdir(exist_ok=True);shutil.copy2('upload/purohit(1).html',dev/'upload/purohit(1).html')
(dev/'requirements.txt').write_text('lxml\nPillow\nreportlab\n')
from portable_paths import make_portable
make_portable(ROOT)
print('Generated 60 index pages, 57 standalone service pages in three languages.')
