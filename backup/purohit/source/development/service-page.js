(() => {
const $=(s)=>document.querySelector(s), $$=(s)=>document.querySelectorAll(s);
const root=document.documentElement,theme=$('#themeToggle'),nav=$('#mobileNav'),overlay=$('#overlay'),menu=$('#menuToggle'),close=$('#menuClose'),lang=$('#langSwitch'),langBtn=$('#langBtn');
function themeIcon(){const dark=root.dataset.theme==='dark';theme.innerHTML='<i class="fa-solid fa-'+(dark?'sun':'moon')+'" aria-hidden="true"></i>';theme.setAttribute('aria-pressed',String(dark))}
themeIcon(); theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('purohit-theme',root.dataset.theme)}catch{}themeIcon()});
function closeLang(){lang.classList.remove('open');langBtn.setAttribute('aria-expanded','false')}
langBtn.addEventListener('click',e=>{e.stopPropagation();lang.classList.toggle('open');langBtn.setAttribute('aria-expanded',String(lang.classList.contains('open')))});
document.addEventListener('click',e=>{if(!lang.contains(e.target))closeLang()});
function toggleMenu(open,returnFocus=true){const wasOpen=nav.classList.contains('open');nav.classList.toggle('open',open);overlay.classList.toggle('show',open);menu.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':'';if(open){closeLang();close.focus()}else if(wasOpen&&returnFocus)menu.focus()}
menu.addEventListener('click',()=>toggleMenu(true));close.addEventListener('click',()=>toggleMenu(false));overlay.addEventListener('click',()=>toggleMenu(false));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggleMenu(false,false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){toggleMenu(false);closeLang()}if(e.key==='Tab'&&nav.classList.contains('open')){const f=[...nav.querySelectorAll('button,a[href]')],first=f[0],last=f.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
window.addEventListener('resize',()=>{if(innerWidth>1024&&nav.classList.contains('open'))toggleMenu(false,false)});
const top=$('#toTop'),header=$('#header'),ring=top.querySelector('circle');
function scrollUI(){const y=scrollY,max=root.scrollHeight-innerHeight;header.classList.toggle('scrolled',y>40);top.classList.toggle('show',y>500);ring.style.strokeDashoffset=157-(157*(max>0?y/max:0))}
window.addEventListener('scroll',scrollUI,{passive:true});scrollUI();
top.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
$$('img').forEach(img=>{const fail=()=>img.closest('.img-wrap')?.classList.add('img-failed');img.addEventListener('error',fail);if(img.complete&&!img.naturalWidth)fail()});
const share=$('#serviceShare'),status=$('#serviceShareStatus');
share?.addEventListener('click',async()=>{const url=document.querySelector('link[rel=canonical]').href;try{if(navigator.share){await navigator.share({title:document.title,url});return}await navigator.clipboard.writeText(url);status.textContent=share.dataset.copied}catch(e){if(e.name!=='AbortError')window.prompt(share.dataset.fallback,url)}});
$('#servicePrint')?.addEventListener('click',()=>window.print());
if($('#year'))$('#year').textContent=new Date().getFullYear();
})();
