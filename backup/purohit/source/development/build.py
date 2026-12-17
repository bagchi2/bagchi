import json,re,html,urllib.parse,pathlib,copy,datetime
from lxml import html as lh
from lxml import etree
from PIL import Image,ImageDraw,ImageFont
from reportlab.graphics.barcode.qr import QrCodeWidget
BASE='https://bagchi.org'; ROOT=pathlib.Path('build-purohit/public_html'); SOURCE=pathlib.Path('upload/purohit(1).html').read_text()
data=json.loads(pathlib.Path('site-data.json').read_text()); T=data['T']; S=data['SERVICES']; F=data['FAQS']; G=data['GALLERY']; I=data['IMAGES']; EXTRA=json.loads(pathlib.Path('extras.json').read_text()); T.update(EXTRA)
CHECK=json.loads(pathlib.Path('checklist.json').read_text()); FEST=json.loads(pathlib.Path('festivals.json').read_text())
SLUGS=['bengali-wedding','manasa','loknath','gopal','biswakarma','vastu-homa','narayana','jagadhatri','laxmi','kali','rudravishekam','annaprasana','durga','shraddha-shanti','laxmi-ganesh','chandi-path','dol-purnima','shiva','basanti']
# Replace clearly mislabelled images with relevant remote illustrations. No owner photographs are claimed.
S[2][0]='https://handicraftbazaar.in/cdn/shop/products/IMG_2256copy.jpg?crop=center&height=600&v=1673343978&width=600'
S[11][0]='https://static.wixstatic.com/media/36c8e4_3a55b14167914540b58bc06b3349c24b~mv2.jpg/v1/fill/w_1017%2Ch_667%2Cfp_0.50_0.50%2Cq_90/36c8e4_3a55b14167914540b58bc06b3349c24b~mv2.jpg'
S[13][0]='Ritual_of_Śrāddha.jpg'; S[14][0]='https://ashopi.com/cdn/shop/files/AA4572PYA_B_large.jpg?v=1772011528'
# Fix a mismatched gallery caption: the original image is Durga Puja, not Basanti.
G[18][1]=12
T['stat3']=['শাস্ত্রসম্মত','Shastra Based','शास्त्रसम्मत']
T['gal_text']=['বাঙালির পূজা ও সংস্কারের প্রতীকী চিত্র।','Illustrative images of Bengali pujas and ceremonies.','बंगाली पूजा और संस्कारों के प्रतीकात्मक चित्र।']
# Correct overstatements about help, service region or ritual commitments not expressly supplied.
F[0][3]='98049 58080 নম্বরে ফোন বা হোয়াটসঅ্যাপ করুন। ফর্মে পূজার তারিখ ও সময় দিয়ে WhatsApp-এ বার্তা পাঠান। পুরোহিতের সঙ্গে কথা বলে উপলব্ধতা ও বুকিং নিশ্চিত করুন।'
F[0][4]='Call or WhatsApp 98049 58080, or send a booking request using the form. Confirm availability and the booking directly with the priest.'
F[0][5]='98049 58080 पर फोन या WhatsApp करें अथवा फॉर्म से अनुरोध भेजें। उपलब्धता और बुकिंग सीधे पुरोहित से सुनिश्चित करें।'
F[2][3]='পূজার ধরন ও পারিবারিক রীতি জানিয়ে পূজার সামগ্রীর চূড়ান্ত তালিকার জন্য সরাসরি আলোচনা করুন।'
F[2][4]='Discuss the ceremony and family customs with the priest to confirm the exact list of puja materials.'
F[2][5]='अनुष्ठान और पारिवारिक रीति बताकर पूजा सामग्री की अंतिम सूची पुरोहित से सुनिश्चित करें।'
F[9][3]='পূজাস্থল পরিষ্কার রাখুন এবং পুরোহিতের নিশ্চিত করা ফর্দ অনুযায়ী সামগ্রী প্রস্তুত রাখুন।'
F[9][4]='Keep the puja area clean and prepare the materials from the checklist confirmed by the priest.'
F[9][5]='पूजा स्थल साफ रखें और पुरोहित द्वारा पुष्टि की गई सूची के अनुसार सामग्री तैयार करें।'
T['slots'][1][1]='Morning (8 AM–12 PM)'
T['doc_title']=['সোদপুর ও কলকাতার বাঙালি পুরোহিত | শ্রী সুদর্শন বাগচী','Bengali Purohit in Kolkata & Sodepur | Sri Sudarsan Bagchi','कोलकाता में बंगाली पुरोहित | श्री सुदर्शन बागची']
DESC=['৩১+ বছরের অভিজ্ঞ বাঙালি পুরোহিত শ্রী সুদর্শন বাগচী। সোদপুর, পানিহাটি ও কলকাতায় বিবাহ, অন্নপ্রাশন, দুর্গাপূজা, গৃহপ্রবেশ, শ্রাদ্ধ ও অন্যান্য পূজার জন্য যোগাযোগ করুন।','Book a Bengali Purohit with 31+ years of experience in Sodepur, Panihati and Kolkata. Weddings, Annaprashan, Durga Puja, Shraddha and 19 puja services.','31+ वर्षों के अनुभवी बंगाली पुरोहित श्री सुदर्शन बागची। सोडपुर, पानीहाटी और कोलकाता में विवाह, अन्नप्राशन, गृह प्रवेश और धार्मिक पूजा हेतु संपर्क करें।']
LANGS=['bn','en','hi']; LOCALES=['bn-IN','en-IN','hi-IN']; URLS=[BASE+'/',BASE+'/en/',BASE+'/hi/']
PROFILE='https://share.google/eDvY0L5P5YfGAYNIT'; PHONE='+919804958080'
PAN='https://www.drikpanchang.com/bengali/calendar/bengali-calendar.html?geoname-id=1275004&year=2027'
DAILY='https://www.drikpanchang.com/bengali/bengali-day-panjika.html?geoname-id=1275004'
MAP='https://www.google.com/maps/dir/?api=1&destination='+urllib.parse.quote('Purbanchal Block B Shib Mandir, Sodepur, Ghola, Panihati, Kolkata 700111, India')
def wm(v,w=1000):return v if v.startswith('http') else 'https://commons.wikimedia.org/wiki/Special:FilePath/'+urllib.parse.quote(v,safe='')+'?width='+str(w)
def e(s):return html.escape(str(s),quote=True)
def j(obj):return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
for folder in ['assets','en','hi']:(ROOT/folder).mkdir(parents=True,exist_ok=True)
# Local utility assets only; all puja photography remains remotely linked.
qr=QrCodeWidget('https://wa.me/919804958080');qr.qr.make(); matrix=qr.qr.modules; n=len(matrix); scale=5
im=Image.new('RGB',((n+8)*scale,(n+8)*scale),'white');d=ImageDraw.Draw(im)
for y,row in enumerate(matrix):
 for x,v in enumerate(row):
  if v:d.rectangle(((x+4)*scale,(y+4)*scale,(x+5)*scale-1,(y+5)*scale-1),fill='black')
im.save(ROOT/'assets/whatsapp-qr.png')
fav=Image.new('RGBA',(96,96),(0,0,0,0)); d=ImageDraw.Draw(fav);d.ellipse((3,3,93,93),fill='#7D0F17',outline='#F57C29',width=5)
try:font=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoSansDevanagari-Bold.ttf',46)
except:font=ImageFont.load_default()
d.text((48,47),'ॐ',font=font,fill='white',anchor='mm');fav.save(ROOT/'favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64)])
fav.save(ROOT/'assets/logo.png')
(ROOT/'assets/sudarsan-bagchi.vcf').write_text('BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Purohit Sri Sudarsan Bagchi\r\nTEL;TYPE=CELL:+919804958080\r\nADR;TYPE=WORK:;;Sodepur Ghola Purbanchal Block B, Panihati;Kolkata;West Bengal;700111;India\r\nURL:https://bagchi.org/\r\nEND:VCARD\r\n')
# CSS unchanged apart from accessibility / new-feature overrides.
css=re.search(r'<style>([\s\S]*?)</style>',SOURCE)[1]+'\n'+pathlib.Path('site-extra.css').read_text()
(ROOT/'assets/site.css').write_text(css)
# Script: preserve original components, patch state and fallback handling.
js=pathlib.Path('original.js').read_text()
start=js.index('const IMAGES'); end=js.index('const GAL_INITIAL')
js=js[:start]+'\n'.join('const '+k+' = '+j(v)+';' for k,v in [('IMAGES',I),('T',T),('SERVICES',S),('FAQS',F),('GALLERY',G),('SLUGS',SLUGS),('CHECKLIST',CHECK),('FESTIVALS',FEST)])+'\n'+js[end:]
def replace(a,b):
 global js
 if a not in js:raise ValueError('Missing JS target: '+a[:100])
 js=js.replace(a,b,1)
# Static content hydration, not a client-side-only site.
start=js.index('const svcWrap =');end=js.index('function updateServicesText()',start)
js=js[:start]+'''const svcWrap = $('#servicesWrap'); // Pre-rendered service cards, hydrated in place.
'''+js[end:]
replace("if (!key.startsWith('hero1')) img.loading = 'lazy';","if (!key.startsWith('hero1')) img.loading = 'lazy';\n  if(img.complete && !img.naturalWidth) img.closest('.img-wrap')?.classList.add('img-failed');")
replace("if (target) { target.classList.add('open'); const a = $('.faq-a', target); a.style.maxHeight = a.scrollHeight + 'px'; }","if (target) { target.classList.add('open'); $('.faq-q',target).setAttribute('aria-expanded','true'); const a = $('.faq-a', target); a.style.maxHeight = a.scrollHeight + 'px'; }")
# gallery filter and accessibility: preserve original image layout classes and initial pre-render
a=js.index('let galShown =');b=js.index("const form = $('#enquiryForm')",a)
js=js[:a]+'''let galleryFilterValue='all',galleryVisible=Array.from({length:GAL_INITIAL},(_,i)=>i),galShown=GAL_INITIAL;
const galGrid=$('#galleryGrid'); let lbIdx=0,lbLastFocus=null;
const lb=$('#lightbox');
function galCaption(i){return SERVICES[GALLERY[i][1]][2+LI[lang]]}
function filteredGallery(){return GALLERY.map((g,i)=>i).filter(i=>galleryFilterValue==='all'||String(GALLERY[i][1])===galleryFilterValue)}
function bindGallery(){ $$('.g-item',galGrid).forEach(el=>{if(el.dataset.bound)return;el.dataset.bound='1';const b=$('button',el); if(b)b.addEventListener('click',()=>openLB(+el.dataset.idx));}) }
function loadGallery(count){
 const all=filteredGallery(),end=Math.min(galShown+count,all.length);
 for(let pos=galShown;pos<end;pos++){const i=all[pos],g=GALLERY[i],el=document.createElement('div');
 el.className='g-item img-wrap '+g[2];el.dataset.idx=i;el.style.animationDelay=((pos-galShown)*80)+'ms';
 el.innerHTML='<img src="'+wm(g[0],800)+'" alt="'+esc(galCaption(i))+'" loading="lazy"><div class="g-cap"><span class="g-cap-t">'+esc(galCaption(i))+'</span><i class="fa-solid fa-expand"></i></div><button type="button" aria-label="'+esc(galCaption(i))+'"></button>';galGrid.append(el);galleryVisible.push(i)}
 galShown=end;bindGallery();updateLoadMore()
}
function updateLoadMore(){const b=$('#loadMore');const done=galShown>=filteredGallery().length;b.disabled=done;b.style.opacity=done?.6:1;b.innerHTML='<i class="fa-solid fa-'+(done?'check':'rotate')+'"></i> <span>'+t(done?'no_more':'load_more')+'</span>';$('#galleryEmpty').hidden=galShown!==0}
$('#loadMore').addEventListener('click',()=>loadGallery(GAL_STEP));
function openLB(i){if(!galleryVisible.includes(i))return;lbLastFocus=document.activeElement;lbIdx=galleryVisible.indexOf(i);showLB();lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';$('#lbClose').focus()}
function showLB(){let n=galleryVisible[lbIdx];const img=$('#lbImg');img.style.visibility='visible';img.src=wm(GALLERY[n][0],1600);img.alt=galCaption(n);$('#lbCap').textContent=galCaption(n)+' · '+num(lbIdx+1)+' / '+num(galShown)}
function closeLB(){lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow=$('#mobileNav').classList.contains('open')?'hidden':'';lbLastFocus?.focus()}
$('#lbClose').onclick=closeLB;
$('#lbPrev').onclick=e=>{e.stopPropagation();lbIdx=(lbIdx-1+galShown)%galShown;showLB()};
$('#lbNext').onclick=e=>{e.stopPropagation();lbIdx=(lbIdx+1)%galShown;showLB()};
$('#lbImg').addEventListener('error',()=>{$('#lbImg').style.visibility='hidden'});
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
document.addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')closeLB();if(e.key==='ArrowLeft')$('#lbPrev').click();if(e.key==='ArrowRight')$('#lbNext').click();if(e.key==='Tab'){const a=$$('.lb-btn',lb),first=a[0],last=a.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
''' + js[b:]
# calendar: native fallback, consistent IST, no hidden mandatory fields
a=js.index('function initCalendar()');b=js.index('function toggleTypeFields()',a)
js=js[:a]+'''function todayIST(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return p.year+'-'+p.month+'-'+p.day}
function initCalendar(){
 const input=$('#fDate');input.min=todayIST();
 if(typeof flatpickr==='undefined'){input.type='date';input.style.display='';input.value=state.date;return}
 try{
  if(fp)fp.destroy();input.type='text';input.style.display='';
  const locale=(lang!=='en'&&flatpickr.l10ns?.[lang])?flatpickr.l10ns[lang]:'default';
  fp=flatpickr(input,{inline:true,minDate:todayIST(),dateFormat:'Y-m-d',disableMobile:true,defaultDate:state.date||null,locale,appendTo:$('.cal-wrap'),onChange:(d,str)=>{state.date=str;$('#pickedDate').textContent=fmtDate(str);$('#dateGroup').classList.remove('invalid')}});
  input.style.display='none';
 }catch(e){input.type='date';input.min=todayIST();input.style.display='';input.value=state.date;fp=null}
 $('#pickedDate').textContent=fmtDate(state.date)
}
$('#fDate').addEventListener('change',e=>{state.date=e.target.value;$('#pickedDate').textContent=fmtDate(state.date);$('#dateGroup').classList.remove('invalid')});
function bookingTimeValid(){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(state.date)||state.date<todayIST())return false; const exact=$('#fExactTime').value;if(exact)return new Date(state.date+'T'+exact+':00+05:30').getTime()>Date.now();if(state.slot<0)return false;const end=['08:00','12:00','16:00','19:00','22:00','23:59'][state.slot];return new Date(state.date+'T'+end+':00+05:30').getTime()>Date.now()}
''' + js[b:]
replace("state.slot = +b.dataset.slot;","state.slot = +b.dataset.slot; $('#fExactTime').value='';")
replace("function setInvalid(el, bad) { el.closest('.f-group').classList.toggle('invalid', bad); return !bad; }","function setInvalid(el,bad){el.closest('.f-group').classList.toggle('invalid',bad);el.setAttribute('aria-invalid',String(bad));return !bad}")
replace("function cleanPhone(v) { let p = v.replace(/[^\\d]/g, '');", "function cleanPhone(v) { let p = v.replace(/[০-৯]/g,c=>'০১২৩৪৫৬৭৮৯'.indexOf(c)).replace(/[०-९]/g,c=>'०१२३४५६७८९'.indexOf(c)).replace(/[^\\d]/g, '');")
replace("const dOk = !!state.date;","const dOk = !!state.date && state.date>=todayIST();")
replace("const tOk = state.slot >= 0 || !!$('#fExactTime').value;", "const tOk = bookingTimeValid();")
replace("if (firstBad) firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });","if (firstBad) {firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });firstBad.querySelector('input:not([type=hidden]),select,textarea,button')?.focus({preventScroll:true})}")
replace("state.step = n;","n=Math.max(1,Math.min(4,n));state.step = n;")
replace("if (n === 4) buildReview();","if (n === 4) {buildReview();$('#calendarSave').hidden=state.type!=='booking';$('#consentError').hidden=true}")
replace("$('#fExactTime').addEventListener('input', () => $('#timeGroup').classList.remove('invalid'));","$('#fExactTime').addEventListener('input', () => {$('#timeGroup').classList.remove('invalid');if($('#fExactTime').value){state.slot=-1;renderSlots()}});")
replace("if (!validate(2) || !validate(3)) return;","if(state.step<4){if(validate(state.step))goStep(state.step+1);return} if(!validate(1)){goStep(1);return} if(!validate(2)){goStep(2);validate(2);return} if(!validate(3)){goStep(3);validate(3);return} if(!$('#consent').checked){$('#consentError').hidden=false;$('#consent').focus();return}")
replace("const win = window.open(url, '_blank');\n  if (!win) window.location.href = url;","window.location.assign(url);")
replace("if (state.step === 1) goStep(2);","if (state.step === 1 || state.step === 4) goStep(2);")
# Explicitly patch the booking-link handler rather than the radio callback.
replace("if (svcBtn) $('#fService').value = svcBtn.dataset.bookSvc;\n  if (state.step === 1) goStep(2);","if (svcBtn) $('#fService').value = svcBtn.dataset.bookSvc;\n  if(state.step!==2)goStep(2);")
# Language navigation uses physical URLs and never overwrites a page based on local storage.
replace("lang = l; store.set('purohit-lang', l);","lang = l;")
replace("$$('.lang-menu button').forEach(b => b.classList.toggle('active', b.dataset.lang === l));","$$('.lang-menu a').forEach(b => {b.classList.toggle('active',b.dataset.lang===l);if(b.dataset.lang===l)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});")
replace("$$('.lang-menu button').forEach(b => b.addEventListener('click', () => { applyLang(b.dataset.lang); langSwitch.classList.remove('open'); }));","$$('.lang-menu a').forEach(b=>b.addEventListener('click',()=>langSwitch.classList.remove('open')));")
replace("$('#langBtn').addEventListener('click', e => { e.stopPropagation(); langSwitch.classList.toggle('open'); });","$('#langBtn').addEventListener('click',e=>{e.stopPropagation();langSwitch.classList.toggle('open');$('#langBtn').setAttribute('aria-expanded',String(langSwitch.classList.contains('open')))});")
replace("document.addEventListener('click', e => { if (!langSwitch.contains(e.target)) langSwitch.classList.remove('open'); });","document.addEventListener('click',e=>{if(!langSwitch.contains(e.target)){langSwitch.classList.remove('open');$('#langBtn').setAttribute('aria-expanded','false')}});")
replace("function openMenu() { mNav.classList.add('open'); ov.classList.add('show'); document.body.style.overflow = 'hidden'; }","function openMenu(){mNav.classList.add('open');ov.classList.add('show');document.body.style.overflow='hidden';$('#menuToggle').setAttribute('aria-expanded','true');$('#menuClose').focus()}")
replace("function closeMenu() { mNav.classList.remove('open'); ov.classList.remove('show'); if (!lb.classList.contains('open')) document.body.style.overflow = ''; }","function closeMenu(){const wasOpen=mNav.classList.contains('open');mNav.classList.remove('open');ov.classList.remove('show');$('#menuToggle').setAttribute('aria-expanded','false');if(!lb.classList.contains('open'))document.body.style.overflow='';if(wasOpen)$('#menuToggle').focus()}")
replace("$$('.mobile-nav a').forEach(a => a.addEventListener('click', closeMenu));","$$('.mobile-nav a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(mNav.classList.contains('open'))closeMenu();langSwitch.classList.remove('open');$('#langBtn').setAttribute('aria-expanded','false')}});window.addEventListener('resize',()=>{if(innerWidth>1024&&mNav.classList.contains('open'))closeMenu()});")
# prevent old-browser IntersectionObserver failures
replace("const navObs = new IntersectionObserver(entries => {","const Observer=window.IntersectionObserver||class{constructor(cb){this.cb=cb}observe(target){this.cb([{target,isIntersecting:true}])}unobserve(){}};\nconst navObs = new Observer(entries => {")
replace("const cObs = new IntersectionObserver(entries => {","const cObs = new Observer(entries => {")
replace("loadGallery(GAL_INITIAL);","bindGallery();updateLoadMore();")
replace("if (typeof AOS !== 'undefined') AOS.init({ duration: 850, once: true, offset: 60, easing: 'ease-out-cubic' });","if(typeof AOS!=='undefined'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('aos-ready');AOS.init({duration:850,once:true,offset:60,easing:'ease-out-cubic'})}")
replace("ok = setInvalid($('#fPhone'), !/^[6-9]\\d{9}$/.test(cleanPhone($('#fPhone').value))) && ok;","ok=setInvalid($('#fPhone'), !/^[+0-9০-৯०-९ ().-]+$/.test($('#fPhone').value.trim())||!/^[6-9]\\d{9}$/.test(cleanPhone($('#fPhone').value)))&&ok;")
replace("const tOk = bookingTimeValid(); $('#timeGroup').classList.toggle('invalid', !tOk);","const tOk = bookingTimeValid(); $('#timeGroup').classList.toggle('invalid', !tOk); $('#timeGroup .err').textContent=(state.date&&state.slot>=0||$('#fExactTime').value)?t('invalidPast'):t('err_time');")
# Ensure all static image errors are handled even if they happened before JS finished loading.
replace("/* Static images */","$$('img').forEach(img=>{if(img.complete && img.getAttribute('src') && !img.naturalWidth) img.closest('.img-wrap')?.classList.add('img-failed')});\n/* Static images */")
replace("const dur = 1800, start = performance.now();","if(matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=num(target)+suf;el.dataset.done='1';cObs.unobserve(el);return}\n    const dur=1800,start=performance.now();")
replace("const id = en.target.id === 'process' ? 'services' : en.target.id;","const id = ['process','puja-guides','festival-calendar'].includes(en.target.id)?'services':en.target.id==='community'?'gallery':en.target.id==='privacy'?'contact':en.target.id;")
replace("if(typeof AOS!=='undefined'&&!matchMedia", "if(typeof AOS!=='undefined'&&!matchMedia") if False else None
# Keep slider animation settings; disable autoplay for reduced motion, preserve navigation.
replace("autoplay: { delay: 6000, disableOnInteraction: false },","autoplay: matchMedia('(prefers-reduced-motion: reduce)').matches?false:{ delay:6000,disableOnInteraction:false,pauseOnMouseEnter:true },")
replace("autoplay: { delay: 2200, disableOnInteraction: false, pauseOnMouseEnter: true },","autoplay: matchMedia('(prefers-reduced-motion: reduce)').matches?false:{ delay:2200,disableOnInteraction:false,pauseOnMouseEnter:true },")
# static footer links retain original booking behavior and are not re-rendered into empty link lists.
(ROOT/'assets/site.js').write_text(js+'\n'+pathlib.Path('site-extra.js').read_text())
# HTML pre-render data, preserve original DOM structure by filling existing placeholders only.
def fragment(markup):return lh.fragment_fromstring(markup,create_parent=False)
def inner(el,markup):
 for child in list(el):el.remove(child)
 el.text=None
 for f in lh.fragments_fromstring(markup):
  if isinstance(f,str):
   if len(el):el[-1].tail=(el[-1].tail or '')+f
   else:el.text=(el.text or '')+f
  else:el.append(f)
def add(parent,markup):
 for f in lh.fragments_fromstring(markup):
  if not isinstance(f,str):parent.append(f)
def before(el,markup):
 for f in lh.fragments_fromstring(markup):
  if not isinstance(f,str):el.addprevious(f)
def after(el,markup):
 for f in reversed(lh.fragments_fromstring(markup)):
  if not isinstance(f,str):el.addnext(f)
def meta(name,content,prop=False):return '<meta '+('property' if prop else 'name')+'="'+e(name)+'" content="'+e(content)+'">'
def make_schema(i):
 u=URLS[i];biz=BASE+'/#business';person=BASE+'/#purohit';site=BASE+'/#website';pg=u+'#webpage';faq=u+'#faq';brands=T['brand_name'][i]
 address={'@type':'PostalAddress','streetAddress':'Sodepur Ghola Purbanchal Block - B, near Purbanchal Block - B Shib Mandir, Panihati','addressLocality':'Kolkata','addressRegion':'West Bengal','postalCode':'700111','addressCountry':'IN'}
 service_nodes=[]; offers=[]
 for n,s in enumerate(S):
  sid=BASE+'/#service-'+SLUGS[n]
  service_nodes.append({'@type':'Service','@id':sid,'name':s[2+i],'serviceType':s[2+i],'description':s[5+i],'provider':{'@id':biz},'areaServed':{'@type':'Place','name':'Sodepur, Panihati, Kolkata, West Bengal'},'url':u+'#puja-'+SLUGS[n]})
  offers.append({'@type':'Offer','itemOffered':{'@id':sid}})
 graph=[
 {'@type':'WebSite','@id':site,'url':BASE+'/','name':'Purohit Sri Sudarsan Bagchi','alternateName':'পুরোহিত শ্রী সুদর্শন বাগচী','inLanguage':LOCALES,'publisher':{'@id':biz}},
 {'@type':'Person','@id':person,'name':brands,'alternateName':['Purohit Sri Sudarsan Bagchi','পুরোহিত শ্রী সুদর্শন বাগচী','पुरोहित श्री सुदर्शन बागची'],'jobTitle':['বাঙালি পুরোহিত','Bengali Purohit','बंगाली पुरोहित'][i],'description':T['about_p1'][i],'telephone':PHONE,'worksFor':{'@id':biz},'url':u+'#about'},
 {'@type':'LocalBusiness','@id':biz,'name':brands,'alternateName':['Purohit Sri Sudarsan Bagchi','পুরোহিত শ্রী সুদর্শন বাগচী','पुरोहित श्री सुदर्शन बागची'],'description':DESC[i],'url':BASE+'/','logo':BASE+'/assets/logo.png','telephone':PHONE,'address':address,'areaServed':[{'@type':'Place','name':n} for n in ['Sodepur','Panihati','Kolkata','North 24 Parganas']],'sameAs':[PROFILE],'hasMap':MAP,'contactPoint':{'@type':'ContactPoint','telephone':PHONE,'contactType':'customer service'},'hasOfferCatalog':{'@id':BASE+'/#puja-catalog'}},
 {'@type':'OfferCatalog','@id':BASE+'/#puja-catalog','name':T['services'] [i] if 'services' in T else T['nav_services'][i],'itemListElement':offers},
 {'@type':'WebPage','@id':pg,'url':u,'name':T['doc_title'][i],'description':DESC[i],'inLanguage':LOCALES[i],'isPartOf':{'@id':site},'about':[{'@id':biz},{'@id':person}],'mainEntity':{'@id':biz},'hasPart':{'@id':faq}},
 {'@type':'FAQPage','@id':faq,'url':u+'#faq','inLanguage':LOCALES[i],'isPartOf':{'@id':pg},'mainEntity':[{'@type':'Question','name':f[i],'acceptedAnswer':{'@type':'Answer','text':f[3+i]}} for f in F]}
 ]+service_nodes
 return {'@context':'https://schema.org','@graph':graph}
def service_card(i,k):
 s=S[k];name=s[2+i]
 return f'<div class="swiper-slide"><article class="svc-card" data-svc="{k}"><div class="svc-media"><div class="svc-img img-wrap"><img src="{e(wm(s[0],700))}" alt="{e(name)}" loading="lazy" decoding="async"><span class="svc-num">{k+1:02}</span></div><span class="svc-ic"><i class="fa-solid {e(s[1])}"></i></span></div><div class="svc-body"><h3 class="svc-name">{e(name)}</h3><p class="svc-desc">{e(s[5+i])}</p><a href="#contact" class="svc-link" data-book-svc="{k}"><span class="svc-btn">{e(T["svc_book"][i])}</span> <i class="fa-solid fa-arrow-right-long"></i></a><a class="svc-link" href="#puja-{SLUGS[k]}"><span>{e(T["details"][i])}</span> <i class="fa-solid fa-list-check"></i></a></div></article></div>'
def gallery_cell(i,k):
 g=G[k];name=S[g[1]][2+i]
 return f'<div class="g-item img-wrap {e(g[2])}" data-idx="{k}"><img src="{e(wm(g[0],800))}" alt="{e(name)}" loading="lazy" decoding="async"><div class="g-cap"><span class="g-cap-t">{e(name)}</span><i class="fa-solid fa-expand"></i></div><button type="button" aria-label="{e(name)}"></button></div>'
def faq_card(i,k):
 f=F[k];return f'<div class="faq-item'+(' open' if not k else '')+f'"><button class="faq-q" aria-expanded="{str(k==0).lower()}"><span class="q-num">{k+1:02}.</span><span class="q-text">{e(f[i])}</span><span class="q-ic"><i class="fa-solid fa-plus"></i></span></button><div class="faq-a"><p>{e(f[3+i])}</p></div></div>'
for i,lang in enumerate(LANGS):
 doc=lh.document_fromstring(SOURCE)
 h=doc.find('head'); body=doc.find('body')
 doc.set('lang',lang);doc.set('data-root','./' if i==0 else '../')
 droot='./' if i==0 else '../'
 def byid(id):return doc.get_element_by_id(id)
 def x(xpath):return doc.xpath(xpath)[0]
 def tr(key):return T[key][i]
 def at(key):return e(tr(key))
 def btn(label,attrs,cls='btn btn-primary',icon=''):
  return '<button type="button" class="'+cls+'" '+attrs+'>'+('<i class="fa-solid '+icon+'"></i> ' if icon else '')+e(tr(label))+'</button>'
 # retain all viewport/theme etc; replace metadata and old schema blocks, CSS and scripts
 for el in list(h):
  if el.tag in ['title','style','script'] or el.tag=='link' or (el.tag=='meta' and (el.get('name') in ['description','keywords'] or el.get('property','').startswith('og:'))):h.remove(el)
 # reorder head for load-critical hero and appropriate locale fonts.
 fontq=['family=Hind+Siliguri:wght@300;400;500;600;700&family=Noto+Serif+Bengali:wght@500;600;700;800&family=Poppins:wght@400;600;700&family=Playfair+Display:wght@600;700&family=Tiro+Devanagari+Hindi','family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:wght@600;700;800&family=Tiro+Devanagari+Hindi','family=Hind:wght@300;400;500;600;700&family=Tiro+Devanagari+Hindi&family=Poppins:wght@400;600;700&family=Playfair+Display:wght@600;700'][i]
 headmarkup='<title>'+e(T['doc_title'][i])+'</title>'+meta('description',DESC[i])+meta('robots','index, follow, max-image-preview:large, max-snippet:-1')
 headmarkup+=f'<link rel="canonical" href="{URLS[i]}">'+''.join(f'<link rel="alternate" hreflang="{l}" href="{u}">' for l,u in zip(LOCALES,URLS))+f'<link rel="alternate" hreflang="x-default" href="{URLS[0]}">'
 for k,v in {'og:type':'website','og:title':T['doc_title'][i],'og:description':DESC[i],'og:url':URLS[i],'og:site_name':'Purohit Sri Sudarsan Bagchi','og:locale':LOCALES[i].replace('-','_'),'og:image':wm(I['hero1'],1200),'og:image:alt':S[12][2+i]}.items():headmarkup+=meta(k,v,True)
 for loc in LOCALES:
  if loc!=LOCALES[i]:headmarkup+=meta('og:locale:alternate',loc.replace('-','_'),True)
 for k,v in {'twitter:card':'summary_large_image','twitter:title':T['doc_title'][i],'twitter:description':DESC[i],'twitter:image':wm(I['hero1'],1200),'twitter:image:alt':S[12][2+i]}.items():headmarkup+=meta(k,v)
 headmarkup+=f'''<link rel="icon" href="{droot}favicon.ico" sizes="any"><link rel="apple-touch-icon" href="{droot}assets/logo.png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://commons.wikimedia.org"><link rel="preload" as="image" href="{e(wm(I['hero1'],1920))}" fetchpriority="high">
 <script>(function(){{document.documentElement.classList.add('js');try{{var t=localStorage.getItem('purohit-theme');if(t!=='dark'&&t!=='light')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}}catch(e){{}}}})();</script>
 <link href="https://fonts.googleapis.com/css2?{e(fontq)}&amp;display=swap" rel="stylesheet">
 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.css"><link rel="stylesheet" href="{droot}assets/site.css">'''
 add(h,headmarkup)
 sc=etree.SubElement(h,'script',type='application/ld+json');sc.text=j(make_schema(i))
 # Remove original JS scripts from body, new shared deferred scripts added at end.
 for el in list(body):
  if el.tag=='script':body.remove(el)
 # Pre-render text + placeholders and language-specific alt text.
 for el in doc.xpath('//*[@data-i18n]'):
  inner(el,tr(el.get('data-i18n')))
 for el in doc.xpath('//*[@data-i18n-ph]'):el.set('placeholder',tr(el.get('data-i18n-ph')))
 # static language links (anchors rather than JS-only buttons)
 menu=x('//*[@class="lang-menu"]')
 menu.attrib.pop('role',None)
 inner(menu,''.join(f'<a data-lang="{l}" href="{droot+("" if k==0 else l+"/")}" hreflang="{LOCALES[k]}" lang="{l}"'+(' class="active" aria-current="page"' if k==i else '')+f'>{["বাংলা","English","हिन्दी"][k]}</a>' for k,l in enumerate(LANGS)))
 byid('langLabel').text=['বাংলা','English','हिन्दी'][i];byid('langBtn').set('aria-expanded','false');byid('menuToggle').set('aria-expanded','false')
 # No misleading portrait; images are remote illustrations. Set normal src for crawlers.
 for el in doc.xpath('//img[@data-img]'):
  k=el.get('data-img');el.set('src',wm(I[k],1920 if k.startswith('hero') else 1000));el.set('decoding','async')
  labels={'hero1':S[12][2+i],'hero2':S[0][2+i],'hero3':S[9][2+i],'hero4':S[7][2+i],'about1':tr('illustrative'),'about2':S[8][2+i],'faq':S[12][2+i]}
  el.set('alt',labels[k]);el.set('loading','eager' if k=='hero1' else 'lazy')
  if k=='hero1':el.set('fetchpriority','high')
 # existing header/section structure stays intact.
 body.insert(0,fragment(f'<a href="#home" class="skip-link">{at("skip")}</a>'))
 byid('preloader').set('aria-hidden','true')
 add(x('//*[@class="about-media"]'),f'<span class="photo-disclosure">{at("illustrative")}</span>')
 # replace unsupported stat claim with exact 19 known services, keep counters, remove % assertion? original 100% shastra-based is user content, keep.
 for el in doc.xpath('//*[contains(concat(" ",normalize-space(@class)," ")," counter ")]'):el.text=el.get('data-target','')+el.get('data-suffix','')
 inner(byid('servicesWrap'),''.join(service_card(i,k) for k in range(len(S))))
 inner(byid('footerServices'),''.join(f'<li><a href="#contact" data-book-svc="{k}"><i class="fa-solid fa-chevron-right"></i> {e(s[2+i])}</a></li>' for k,s in enumerate(S)))
 inner(byid('faqList'),''.join(faq_card(i,k) for k in range(len(F))))
 inner(byid('galleryGrid'),''.join(gallery_cell(i,k) for k in range(8)))
 add(x('//*[@class="hero-nav"]'),f'<button id="heroPause" type="button" aria-label="{at("pause")}" aria-pressed="false"><i class="fa-solid fa-pause"></i></button>')
 add(x('//*[@class="svc-nav"]'),f'<button id="svcPause" type="button" aria-label="{at("pause")}" aria-pressed="false"><i class="fa-solid fa-pause"></i></button>')
 # guide details are crawlable static anchors for each service; put after service section.
 guide_cards=''
 for k,s in enumerate(S):
  guide_cards+=f'''<details class="guide-card" id="puja-{SLUGS[k]}"><summary>{e(s[2+i])}</summary><div class="guide-content"><p>{e(s[5+i])}</p><ul><li>{at("commonItems")}</li><li>{e(CHECK[k][i])}</li></ul><p class="extra-note">{at("checklistNote")}</p><div class="extra-buttons"><a class="btn btn-primary" href="#contact" data-book-svc="{k}">{at("book_now")}</a>{btn("print",f'data-guide-print="{k}" data-js-only','btn btn-ghost','fa-print')}{btn("shareList",f'data-guide-wa="{k}" data-js-only','btn btn-wa','fa-share-nodes')}{btn("share",f'data-guide-share="{k}" data-js-only','btn btn-ghost','fa-link')}</div></div></details>'''
 after(byid('services'),f'''<section class="extra-section alt" id="puja-guides"><div class="container"><div class="sec-head" data-aos="fade-up"><div class="sec-tag">{at("serviceList")}</div><h2 class="sec-title">{at("guidesTitle")}</h2><p class="sec-text">{at("guidesLead")}</p></div><div class="filter-tools"><input type="search" class="extra-input" id="guideSearch" placeholder="{at("searchServices")}" aria-label="{at("searchServices")}"></div><p id="guideEmpty" hidden>{at("none")}</p><div class="guide-grid">{guide_cards}</div></div></section>''')
 # calendar + countdown, use published dates and source link; no claims about actual availability.
 f_list=''.join(f'<div><span>{e(ev[1][i])}</span><time datetime="{ev[0]}">{ev[0][8:]}-{ev[0][5:7]}-{ev[0][:4]}</time>'+ (f'<a href="#contact" data-book-svc="{ev[2]}" aria-label="{at("book_now")} {e(ev[1][i])}"><i class="fa-solid fa-arrow-right"></i></a>' if ev[2] is not None else '')+'</div>' for ev in FEST)
 digits=''.join(f'<div><strong>00</strong><small>{at(k)}</small></div>' for k in ['days','hours','minutes','seconds'])
 after(byid('process'),f'''<section class="extra-section alt" id="festival-calendar"><div class="container"><div class="sec-head" data-aos="fade-up"><div class="sec-tag">{at("panjika")}</div><h2 class="sec-title">{at("calendarTitle")}</h2><p class="sec-text">{at("calendarLead")}</p></div><div class="festival-layout"><div class="countdown-card"><span>{at("nextFest")}</span><h3 id="countdownName">{e(FEST[0][1][i])}</h3><div id="countdownDigits" class="countdown-digits">{digits}</div><div class="extra-buttons"><a class="btn btn-accent" href="#contact">{at("muhurat")}</a></div></div><div class="festival-list">{f_list}</div></div><div class="extra-buttons"><a href="{e(PAN)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-calendar-days"></i> {at("panjika")} · Drik Panchang</a><a href="{e(DAILY)}" class="btn btn-ghost" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-calendar-day"></i> {e(['আজকের তিথি ও নক্ষত্র','Today’s tithi & nakshatra','आज की तिथि और नक्षत्र'][i])}</a></div></div></section>''')
 # gallery filter and disclaimer.
 cat_ids=sorted(set(g[1] for g in G))
 before(byid('galleryGrid'),f'<div class="filter-tools"><select id="galleryFilter" class="extra-input" aria-label="{at("allPhotos")}"><option value="all">{at("allPhotos")}</option>'+''.join(f'<option value="{k}">{e(S[k][2+i])}</option>' for k in cat_ids)+'</select></div>')
 after(byid('galleryGrid'),f'<p id="galleryEmpty" hidden>{at("none")}</p><p class="photo-disclosure">{at("photosNote")}</p>')
 # verified-review link, configurable video section (no dummy proof).
 after(byid('gallery'),f'''<section class="extra-section" id="community"><div class="container"><div class="extra-grid"><article class="extra-card" data-aos="fade-up"><h3><i class="fa-brands fa-google"></i> {at("reviewTitle")}</h3><p>{at("reviewLead")}</p><div class="extra-buttons"><a class="btn btn-primary" href="{e(PROFILE)}" target="_blank" rel="noopener noreferrer">{at("reviewLink")}</a></div><p class="extra-note" style="margin-top:10px">{at("reviewNoFake")}</p></article><article class="extra-card" data-aos="fade-up" id="video-section"><h3><i class="fa-solid fa-video"></i> {at("videoTitle")}</h3><p id="videoEmpty">{at("videoEmpty")}</p><div id="videoGrid"></div><div class="extra-buttons"><a class="btn btn-wa" href="https://wa.me/919804958080" target="_blank" rel="noopener">{at("top_wa")}</a></div></article><article class="extra-card" data-aos="fade-up"><h3><i class="fa-brands fa-whatsapp"></i> {at("qrTitle")}</h3><p>{at("qrLead")}</p><img src="{droot}assets/whatsapp-qr.png" id="qrImage" alt="{at("qrTitle")}" width="115" height="115" loading="lazy"><div class="extra-buttons"><a href="{droot}assets/sudarsan-bagchi.vcf" download class="btn btn-primary"><i class="fa-solid fa-address-card"></i> {at("saveContact")}</a>{btn("share",'id="shareSite" data-js-only','btn btn-ghost','fa-share-nodes')}</div></article></div></div></section>''')
 before(byid('faqList'),f'<div class="filter-tools"><input type="search" id="faqSearch" class="extra-input" placeholder="{at("searchFAQ")}" aria-label="{at("searchFAQ")}"></div><p id="faqEmpty" hidden>{at("none")}</p>')
 # Form labels and native date fallback. The original four stages remain.
 fdate=byid('fDate');fdate.set('type','date');fdate.set('class','f-control');fdate.attrib.pop('style',None);fdate.set('aria-label',tr('f_date'))
 byid('fName').set('maxlength','100');byid('fPhone').set('maxlength','21');byid('fEmail').set('maxlength','150');byid('fAddress').set('maxlength','400');byid('fMessage').set('maxlength','1000')
 # pre-render selectable options for crawlability / graceful fallback
 inner(byid('fService'),f'<option value="">{at("f_select")}</option>'+''.join(f'<option value="{k}">{e(s[2+i])}</option>' for k,s in enumerate(S))+f'<option value="other">{at("f_other")}</option>')
 after(byid('timeGroup'),f'<p class="extra-note">{at("requestOnly")}</p>')
 review=x('//*[@data-step="4"]')
 add(review,f'<label class="form-consent"><input type="checkbox" id="consent"><span>{at("consent")} <a href="#privacy" style="color:var(--hl);text-decoration:underline">{at("privacy")}</a></span></label><p id="consentError" role="alert" hidden>{at("consentError")}</p>{btn("calendarSave", "id=\"calendarSave\" hidden", "btn btn-ghost","fa-calendar-plus")}')
 before(byid('enquiryForm'),f'<noscript><p>{at("fallback")} <a href="tel:+919804958080">98049 58080</a> · <a href="https://wa.me/919804958080">WhatsApp</a></p></noscript>')
 # map directions link, address-based rather than claiming a verified business pin
 add(x('//*[@class="map-wrap"]/..'),f'<div class="extra-buttons"><a class="btn btn-ghost" href="{e(MAP)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-diamond-turn-right"></i> {at("directions")}</a></div>')
 # privacy & booking policy inline, do not invent collection practices.
 x('//main').append(fragment(f'<section class="extra-section privacy-block" id="privacy"><div class="container"><details><summary>{at("privacy")}</summary><p>{at("privacyText")}</p><p>{at("termsText")}</p></details></div></section>'))
 add(x('//*[@class="footer-bottom"]/*[@class="container"]'),f'<a href="#privacy">{at("privacy")}</a><a href="{droot}image-credits.txt">{e(['ছবির উৎস','Image sources','चित्र स्रोत'][i])}</a>')
 # original footer utility controls plus mobile booking bar
 add(body,f'<div class="mobile-booking"><a href="tel:+919804958080" class="btn btn-ghost"><i class="fa-solid fa-phone"></i> {at("ci_phone")}</a><a href="#contact" class="btn btn-primary" data-book="1"><i class="fa-regular fa-calendar-check"></i> {at("book_now")}</a></div><div id="liveStatus" role="status" aria-live="polite"></div>')
 byid('lightbox').set('aria-hidden','true')
 # Use actual language links and runtime state initialized from the HTML locale, theme only in localStorage
 for src in ['https://cdn.jsdelivr.net/npm/swiper@11.2.10/swiper-bundle.min.js','https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js','https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.js']+([f'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/l10n/{lang}.js'] if lang!='en' else [])+[droot+'assets/site.js']:
  etree.SubElement(body,'script',src=src,defer='defer')
 # no-script static content is readable and cards/FAQ exist in server response.
 filename=ROOT/'index.html' if i==0 else ROOT/lang/'index.html'
 filename.write_text('<!DOCTYPE html>\n'+lh.tostring(doc,encoding='unicode',method='html',pretty_print=False))
 print('Built',filename,len(filename.read_bytes()))
# Static SEO support files. No PHP/database is required.
NS='http://www.sitemaps.org/schemas/sitemap/0.9'; X='http://www.w3.org/1999/xhtml'
sitemap=etree.Element('{'+NS+'}urlset',nsmap={None:NS,'xhtml':X})
for u in URLS:
 item=etree.SubElement(sitemap,'{'+NS+'}url');etree.SubElement(item,'{'+NS+'}loc').text=u
 for loc,alt in list(zip(LOCALES,URLS))+[('x-default',URLS[0])]:etree.SubElement(item,'{'+X+'}link',rel='alternate',hreflang=loc,href=alt)
(ROOT/'sitemap.xml').write_bytes(etree.tostring(sitemap,encoding='UTF-8',xml_declaration=True,pretty_print=True))
(ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\n\nSitemap: https://bagchi.org/sitemap.xml\n')
(ROOT/'llms.txt').write_text('# Purohit Sri Sudarsan Bagchi\n\n> Bengali priest in Sodepur, Panihati, Kolkata. 31+ years of experience.\n\nContact: +91 98049 58080. Booking requests via WhatsApp; availability must be confirmed directly.\n\n## Language pages\n- [বাংলা](https://bagchi.org/)\n- [English](https://bagchi.org/en/)\n- [हिन्दी](https://bagchi.org/hi/)\n\n## Services\n'+''.join(f'- [{s[3]}](https://bagchi.org/en/#puja-{SLUGS[k]})\n' for k,s in enumerate(S))+'\n## Contact\n- [Google Business Profile]('+PROFILE+')\n')
(ROOT/'.htaccess').write_text('''# Apache/cPanel configuration for bagchi.org; no rewrite is required to serve the three language folders.
DirectoryIndex index.html
ErrorDocument 404 /404.html
<IfModule mod_rewrite.c>
RewriteEngine On
# Consolidate explicitly requested index.html URLs into their directory URLs.
# THE_REQUEST prevents redirect loops on DirectoryIndex internal resolution.
RewriteCond %{THE_REQUEST} \\s/+((?:en|hi)/)?index\\.html(?:[?\\s]) [NC]
RewriteRule ^((?:en|hi)/)?index\\.html$ /$1 [R=301,L,NE]
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/plain text/css application/javascript application/json application/xml image/svg+xml
</IfModule>
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType text/css "access plus 7 days"
ExpiresByType application/javascript "access plus 7 days"
ExpiresByType image/png "access plus 30 days"
ExpiresByType image/x-icon "access plus 30 days"
</IfModule>
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
''')
(ROOT/'404.html').write_text('''<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404 | Bagchi.org</title><style>body{font-family:system-ui,sans-serif;background:#fcf7f2;color:#7d0f17;margin:0;padding:40px;display:grid;place-items:center;min-height:88vh;text-align:center}main{max-width:580px}h1{font-size:80px;margin:0}a{color:#fff;background:#7d0f17;text-decoration:none;display:inline-block;border-radius:30px;padding:12px 23px;margin:5px}</style></head><body><main><h1>404</h1><h2>পাতাটি খুঁজে পাওয়া যায়নি</h2><p>Page not found · पृष्ठ नहीं मिला</p><a href="/">বাংলা</a><a href="/en/">English</a><a href="/hi/">हिन्दी</a></main></body></html>''')
# human-readable licensing / photo transparency link (unverified provisional images)
(ROOT/'image-credits.txt').write_text('Illustrative remote images, not personal ceremony photographs. Review each file description for author, license and attribution requirements before publishing. External availability may vary.\n\n'+ '\n'.join(sorted(set([v if v.startswith('http') else 'https://commons.wikimedia.org/wiki/File:'+urllib.parse.quote(v,safe='') for v in list(I.values())+[s[0] for s in S]+[g[0] for g in G]])))+'\n')
