/* Extra features: all visible content was pre-rendered by the static build. */
const extraRoot = document.documentElement.dataset.root || './';
const extraReduced = matchMedia('(prefers-reduced-motion: reduce)');
const lazyVideoConfig = []; // Add verified YouTube VIDEO IDs, with localized titles: {id:'...',title:['বাংলা','English','हिन्दी']}.
function announce(message){const el=$('#liveStatus'); el.textContent=message; el.classList.add('visible'); clearTimeout(announce.timer);announce.timer=setTimeout(()=>el.classList.remove('visible'),3000)}
function copyOrShare(url,title){if(navigator.share){navigator.share({title,url}).catch(e=>{if(e.name!=='AbortError')copyLink(url)});}else copyLink(url)}
function copyLink(url){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(url).then(()=>announce(t('copied'))).catch(()=>prompt(t('copyFallback'),url))}else prompt(t('copyFallback'),url)}
function urlShare(hash){return new URL(hash, location.href.split('#')[0]).href}
$('#shareSite').addEventListener('click',()=>copyOrShare(location.href.split('#')[0],document.title));
function setFilter(input,items,noResult){const query=input.value.trim().toLocaleLowerCase(); let count=0;items.forEach(el=>{const match=el.textContent.toLocaleLowerCase().includes(query);el.hidden=!match;if(match)count++});noResult.hidden=count>0}
$('#guideSearch').addEventListener('input',e=>setFilter(e.target,$$('.guide-card'),$('#guideEmpty')));
$('#faqSearch').addEventListener('input',e=>setFilter(e.target,$$('.faq-item'),$('#faqEmpty')));
function shareGuide(i){const card=$('#puja-'+SLUGS[i]);copyOrShare(urlShare('#'+card.id),SERVICES[i][2+LI[lang]])}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-guide-share]');if(b)shareGuide(+b.dataset.guideShare);
 const p=e.target.closest('[data-guide-print]');if(p){const card=$('#puja-'+SLUGS[+p.dataset.guidePrint]);card.open=true;document.body.classList.add('print-guide');card.classList.add('print-target');window.print();card.classList.remove('print-target');document.body.classList.remove('print-guide')}
 const w=e.target.closest('[data-guide-wa]');if(w){const i=+w.dataset.guideWa, msg=[SERVICES[i][2+LI[lang]],t('commonItems'),CHECKLIST[i][LI[lang]],t('checklistNote'),urlShare('#puja-'+SLUGS[i])].join('\n');window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')}
});
function openGuideFromHash(){const id=location.hash.slice(1);if(id.startsWith('puja-')){const c=document.getElementById(id);if(c){c.open=true;c.hidden=false}}}
window.addEventListener('hashchange',openGuideFromHash);openGuideFromHash();
/* Gallery filter: retain original masonry layout and load-more behavior. */
const galFilter=$('#galleryFilter');
galFilter.addEventListener('change',()=>{galleryFilterValue=galFilter.value;galShown=0;galleryVisible=[];galGrid.innerHTML='';loadGallery(GAL_INITIAL)});
/* Upcoming festivals (calendar dates, never live availability). */
function tickCountdown(){
 const now=Date.now(),event=FESTIVALS.find(f=>new Date(f[0]+'T23:59:59+05:30').getTime()>=now);
 if(!event){$('#countdownName').textContent=t('calendarExpired');$('#countdownDigits').hidden=true;return}
 $('#countdownName').textContent=event[1][LI[lang]];
 const d=Math.max(0,Math.floor((new Date(event[0]+'T00:00:00+05:30').getTime()-now)/1000));
 const vals=[Math.floor(d/86400),Math.floor(d/3600)%24,Math.floor(d/60)%60,d%60];
 $$('#countdownDigits strong').forEach((x,i)=>x.textContent=num(String(vals[i]).padStart(2,'0')));
}
tickCountdown();setInterval(tickCountdown,1000);
function dlFile(filename,text,type){const blob=new Blob([text],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function icsEscape(v){return String(v).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,')}
$('#calendarSave').addEventListener('click',()=>{
 if(state.type!=='booking'||!state.date||!$('#fExactTime').value){announce(t('calendarNeed'));return}
 const start=new Date(state.date+'T'+$('#fExactTime').value+':00+05:30');if(!Number.isFinite(start.getTime())||start.getTime()<=Date.now()){announce(t('invalidPast'));return}
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bagchi.org//Puja Booking//EN','BEGIN:VEVENT','UID:'+Date.now()+'@bagchi.org','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(start),'SUMMARY:'+icsEscape(t('calendarLabel')+' — '+serviceName()),'DESCRIPTION:'+icsEscape(t('requestOnly')),'STATUS:TENTATIVE','END:VEVENT','END:VCALENDAR'].join('\r\n')+'\r\n';
 dlFile('puja-request.ics',text,'text/calendar;charset=utf-8');
});
/* Verified actual video IDs can be configured without loading any player initially. */
if(lazyVideoConfig.length){
 $('#videoEmpty').hidden=true;
 for(const v of lazyVideoConfig){
 if(!/^[\w-]{11}$/.test(v.id))continue;
 const card=document.createElement('div');card.className='extra-card';const name=document.createElement('h3');name.textContent=v.title[LI[lang]];card.append(name);
 const button=document.createElement('button');button.type='button';button.className='btn btn-primary';button.textContent='▶ '+v.title[LI[lang]];
 button.addEventListener('click',()=>{const iframe=document.createElement('iframe');iframe.src='https://www.youtube-nocookie.com/embed/'+v.id;iframe.title=v.title[LI[lang]];iframe.loading='lazy';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';button.replaceWith(iframe)});
 card.append(button);$('#videoGrid').append(card);
 }
}
const themeButton=$('#themeToggle');function syncThemeAria(){themeButton.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='dark'))}themeButton.addEventListener('click',syncThemeAria);syncThemeAria();
/* Pause both carousels for users who prefer not to have an automatic moving interface. */
function installPause(selector,btnSel){const button=$(btnSel),swiper=$(selector)?.swiper;if(!button||!swiper?.autoplay){if(button)button.hidden=true;return}
 let paused=extraReduced.matches;if(paused)swiper.autoplay.stop();function sync(){button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',t(paused?'resume':'pause'));button.innerHTML='<i class="fa-solid fa-'+(paused?'play':'pause')+'"></i>'}
 button.addEventListener('click',()=>{paused=!paused;paused?swiper.autoplay.stop():swiper.autoplay.start();sync()});sync();
}
installPause('.hero-swiper','#heroPause');installPause('.services-swiper','#svcPause');
/* Optional analytics: set a real GA4 measurement ID, only after updating your privacy notice and consent requirements. */
const GA4_ID=''; 
if(/^G-[A-Z0-9]+$/.test(GA4_ID)){
 const ga=document.createElement('script');ga.async=true;ga.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA4_ID);document.head.append(ga);
 window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}gtag('js',new Date());gtag('config',GA4_ID,{anonymize_ip:true});
}
/* Keep an expanded FAQ readable after viewport changes and open privacy terms from deep links. */
function refreshOpenFAQs(){for(const el of $$('.faq-item.open')){const a=$('.faq-a',el);a.style.maxHeight=a.scrollHeight+'px'}}
window.addEventListener('resize',refreshOpenFAQs,{passive:true});
document.fonts?.ready.then(refreshOpenFAQs);
document.addEventListener('click',e=>{if(e.target.closest('a[href="#privacy"]'))$('#privacy details').open=true});
$('#consent').addEventListener('change',()=>{$('#consentError').hidden=true});
