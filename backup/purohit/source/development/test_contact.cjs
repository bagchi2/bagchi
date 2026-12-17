const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),raw=fs.readFileSync(path.join(root,'source/assets/contact-page.js'),'utf8');
for (const lang of ['bn','en','hi']){
 const page=fs.readFileSync(path.join(root,lang==='bn'?'contact/index.html':lang+'/contact/index.html'),'utf8');
 const nodes=new Map(),formIds=new Set([...page.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
 const mk=(v='')=>{const cl=new Set();return {value:v,textContent:'',checked:false,hidden:false,dataset:{},style:{},events:{},classList:{add:k=>cl.add(k),remove:k=>cl.delete(k),contains:k=>cl.has(k),toggle:(k,v)=>v===undefined?(cl.has(k)?cl.delete(k):cl.add(k)):(v?cl.add(k):cl.delete(k))},addEventListener(k,fn){(this.events[k]??=[]).push(fn)},setAttribute(){},getAttribute(){return lang},closest(){return this},querySelector(){return mk()},focus(){},scrollIntoView(){}}};
 for(const id of formIds)nodes.set('#'+id,mk());
 const booking=mk('booking'),general=mk('general'),radios=[booking,general];
 const doc={documentElement:mk(),body:mk(),querySelector(s){if(s==='input[name="etype"][value="booking"]')return booking;if(s==='#toTop circle'||s==='#timeGroup .err')return mk();if(s==='#privacy details')return mk();if(s==='.f-step.active .invalid')return null;if(s==='#shareSite')return null;if(s.startsWith('#')&&!nodes.has(s))throw Error('Missing DOM element '+s);return nodes.get(s)||mk()},querySelectorAll(s){if(s==='input[name="etype"]')return radios;return []},addEventListener(){}};
 let dest='';const loc={search:'',hash:'',href:'https://bagchi.org/contact/',assign:s=>dest=s};
 const ctx={document:doc,window:{addEventListener(){},scrollTo(){},location:loc},location:loc,localStorage:{getItem(){},setItem(){}},navigator:{},matchMedia:()=>({matches:false}),setTimeout(){},clearTimeout(){},URLSearchParams,URL,Date,Intl,console,Blob};
 const instrumented=raw.replace(/\}\)\(\);\s*$/,'globalThis.test={state,validate,goStep,collect,cleanPhone,todayIST,bookingTimeValid};})();');
 vm.createContext(ctx);vm.runInContext(instrumented,ctx);const t=ctx.test;
 assert(t);assert.equal(t.state.step,1);
 assert.equal(t.cleanPhone('০৯৮০৪৯৫৮০৮০'),'9804958080');
 t.state.type='booking';assert(t.validate(1));
 nodes.get('#fName').value='Test Name';nodes.get('#fPhone').value='9804958080';nodes.get('#fAddress').value='Test address';assert(t.validate(2));
 nodes.get('#fService').value='0';t.state.date='2099-01-01';nodes.get('#fExactTime').value='14:30';assert(t.validate(3));t.goStep(4);nodes.get('#consent').checked=true;
 const submit=nodes.get('#enquiryForm').events.submit[0];submit({preventDefault(){}});assert(dest.startsWith('https://wa.me/919804958080?text='));assert(decodeURIComponent(dest).includes('Test Name'));assert(!decodeURIComponent(dest).includes('undefined'));
 t.state.type='general';nodes.get('#fMessage').value='General enquiry';assert(t.validate(3));nodes.get('#consent').checked=true;submit({preventDefault(){}});assert(decodeURIComponent(dest).includes('General enquiry'));
 console.log(lang,'PASS booking and general enquiry WhatsApp URL + calendar validation; DOM ID checks');
}
