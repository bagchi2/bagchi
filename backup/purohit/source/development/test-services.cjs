const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const origin='http://127.0.0.1:8765';
 const ctx=await browser.newContext({viewport:{width:1440,height:900}});
 // External assets are deliberately blocked here: local functionality and offline fallback are tested.
 await ctx.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort());
 const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));
 for(const route of ['/services/bengali-wedding/','/en/services/bengali-wedding/','/hi/services/bengali-wedding/']){
   await p.goto(origin+route);await p.waitForFunction(()=>!!document.querySelector('#serviceShare'));
   assert.equal(await p.locator('h1').count(),1);
   assert.equal(await p.locator('html').getAttribute('lang'),route.startsWith('/en/')?'en':route.startsWith('/hi/')?'hi':'bn');
   let overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);assert.equal(overflow,false,route+' desktop overflow');
   await p.locator('#themeToggle').click();assert.equal(await p.locator('#themeToggle').getAttribute('aria-pressed'),String(await p.locator('html').getAttribute('data-theme')==='dark'));await p.locator('#themeToggle').click();
   const d=p.locator('.service-faqs details').nth(1);await d.locator('summary').click();assert.equal(await d.getAttribute('open'),'');
 }
 await p.goto(origin+'/en/services/bengali-wedding/');
 await p.screenshot({path:'/tmp/purohit-service-desktop.png',fullPage:false});
 await p.locator('#langBtn').click();await p.locator('a[data-lang=hi]').click();assert.match(p.url(),/\/hi\/services\/bengali-wedding\/$/);
 await p.locator('.service-hero a.btn-primary').click();await p.waitForFunction(()=>document.querySelector('#fService').value==='0');assert.equal(await p.locator('input[name=etype][value=booking]').isChecked(),true);
 assert.equal(await p.locator('#fService').inputValue(),'0');assert.match(p.url(),/\/hi\/\?service=bengali-wedding#contact/);
 assert.equal(await p.locator('#footerServices a').first().getAttribute('href'),'/hi/services/bengali-wedding/');
 assert.equal(await p.locator('.svc-card').first().locator('a[href="/hi/services/bengali-wedding/"]').count(),2);
 for(const width of [320,375,768,1024]){
   await p.setViewportSize({width,height:844});await p.goto(origin+'/hi/services/shraddha-shanti/');
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'overflow at '+width);
   if(width===375){await p.screenshot({path:'/tmp/purohit-service-mobile.png'});await p.locator('#menuToggle').click();assert.equal(await p.locator('#menuToggle').getAttribute('aria-expanded'),'true');await p.locator('.service-mobile-langs a[lang=en]').click();assert.match(p.url(),/\/en\/services\/shraddha-shanti\/$/);}
 }
 assert.deepEqual(errs,[]);
 await browser.close();console.log('PASS: responsive browser checks, local theme, FAQ, language switches, mobile navigation, preselected booking, preserved homepage card and footer links; no uncaught JS exceptions.');
})().catch(e=>{console.error(e);process.exit(1)});
