/* Extracts and executes the actual questionnaire code from index.html with a minimal
   DOM simulator. It tests state transitions, not physical rendering. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..','..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const source=html.slice(html.indexOf('const STEPS = 5;'),html.indexOf('// routing for in-page buttons'));
const data={};let downloaded=false;const nodes=new Map(),events={};
class E{
 constructor(){this.hidden=false;this.style={};this.textContent='';this.value='';this.dataset={};this.checked=false;this.disabled=false;}
 focus(){}addEventListener(name,fn){this[name]=fn;}querySelector(){return null}querySelectorAll(){return []}checkValidity(){return true}append(){}remove(){}click(){downloaded=true;}
}
function $(s){if(!nodes.has(s))nodes.set(s,new E());return nodes.get(s)}
const steps=Array.from({length:5},()=>new E());const radios=['USD','GBP','INR'].map(value=>Object.assign(new E(),{value}));const budgetText=Array.from({length:4},(_,i)=>Object.assign(new E(),{dataset:{b:i}}));
const form={querySelectorAll(s){if(s==='.qz')return steps;if(s==='[data-b]')return budgetText;if(s==='input[name=currency]')return radios;if(s==='input[name=budget]')return Array.from({length:4},()=>new E());return []},querySelector(s){return radios.find(r=>s.includes(r.value))||new E()},addEventListener(n,f){events[n]=f}};
const c={console,Intl,Blob,URL,form,$,data,window:{PORTFOLIO_CONFIG:{defaultCurrency:'INR'}},FormData:class{get(k){return data[k]||''}},lastInput:'key',CONTACT_EMAIL:'',WHATSAPP_NUMBER:'',FORM_LIVE:false,SEND_LABEL:'Prepare enquiry',closeModal(){},setTimeout(fn){fn();},document:{createElement:()=>new E(),body:new E()},location:{href:''}};
vm.createContext(c);vm.runInContext(source,c);
function run(code){return vm.runInContext(code,c)}
function submit(){events.submit({preventDefault(){}})}
assert.equal($('#qzStep').textContent,'1 of 5');assert.equal($('#qzMin').textContent,'₹45,000');
submit();assert.match($('#qzErr').textContent,/Pick/);data.service='WordPress Web Design';submit();assert.equal($('#qzStep').textContent,'2 of 5');
data.currency='INR';data.budget='under';submit();assert.equal($('#mStopT').textContent,'My projects start at ₹45,000');assert.equal($('#mStop').hidden,false);$('#mStopBack').onclick();assert.equal($('#qzStep').textContent,'2 of 5');
data.currency='GBP';run("setCur('GBP')");assert.equal($('#qzMin').textContent,'£400');data.budget='2';submit();assert.equal($('#qzStep').textContent,'3 of 5');
data.timeline='Flexible';submit();assert.equal($('#qzStep').textContent,'4 of 5');$('#mBack').click();assert.equal($('#qzStep').textContent,'3 of 5');submit();
data.client_type='Startup';submit();assert.equal($('#qzStep').textContent,'5 of 5');
Object.assign(data,{company:'',name:'Test Person',email:'test@example.com',phone:'+91 99999 99999',project:'A sufficiently detailed mock project description for testing.'});
submit();assert(downloaded);assert.equal($('#mOkT').textContent,'Enquiry prepared');assert.match($('#mOkP').textContent,/No message has been sent/);
console.log('PASS: original 5-step flow, mandatory choice, INR minimum rejection, back and currency switch, step progression, enquiry brief download without transmission.');

let opened='';c.WHATSAPP_NUMBER='919874239816';c.window.open=(url)=>{opened=url;return {opener:null}};submit();assert.ok(opened.startsWith('https://wa.me/919874239816?text='));assert.match(decodeURIComponent(opened),/WordPress Web Design/);console.log('PASS: simulated WhatsApp enquiry routing; no transmission.');
