'use strict';
const language=document.documentElement.lang;
const idx={en:0,hi:1,bn:2}[language]??0;
const tr=a=>Array.isArray(a)?a[idx]:a;
const words={
days:['days','दिन','দিন'],day:['day','दिन','দিন'],outbound:['Outbound','जाना','যাওয়া'],return:['Return','वापसी','ফেরা'],refund:['Refund','रिफंड','রিফান্ড'],loss:['Amount lost','कटौती','কাটা টাকা'],movement:['Movement','बदलाव','পরিবর্তন'],remaining:['Remaining','शेष','বাকি'],validPnr:['Valid 10-digit format; not a status check.','10 अंक का सही प्रारूप; स्थिति जांच नहीं।','সঠিক ১০ সংখ্যার ফরম্যাট; স্ট্যাটাস পরীক্ষা নয়।'],invalidPnr:['Invalid: enter exactly 10 digits.','अमान्य: ठीक 10 अंक डालें।','ভুল: ঠিক ১০টি সংখ্যা দিন।'],perBag:['Per bag','प्रति बैग','প্রতি ব্যাগ'],excess:['Excess','अतिरिक्त','অতিরিক্ত'],hour:['h','घं','ঘণ্টা'],minute:['min','मि','মিনিট'],elapsed:['Time passed','समय बीत चुका','সময় পেরিয়েছে'],open:['Within reservation date window (check availability separately).','आरक्षण तारीख अवधि में (उपलब्धता अलग जांचें)।','বুকিংয়ের তারিখ সীমার মধ্যে (আসন আলাদা যাচাই করুন)।'],closed:['Outside reservation date window.','आरक्षण अवधि से बाहर।','বুকিংয়ের তারিখ সীমার বাইরে।'],invalid:['Check the entered values.','दिए गए मान जांचें।','দেওয়া মানগুলি পরীক্ষা করুন।'],notFound:['No matching record in this historical dataset.','इस पुराने डेटासेट में रिकॉर्ड नहीं मिला।','এই পুরনো ডেটাসেটে রেকর্ড নেই।'],unknown:['Not recorded','दर्ज नहीं','রেকর্ড নেই'],station:['Station','स्टेशन','স্টেশন'],name:['Name','नाम','নাম'],code:['Code','कोड','কোড'],state:['State','राज्य','রাজ্য'],zone:['Zone','जोन','জোন'],train:['Train','ट्रेन','ট্রেন'],arr:['Arrival','आगमन','আগমন'],dep:['Departure','प्रस्थान','প্রস্থান'],from:['From','से','থেকে'],to:['To','तक','পর্যন্ত'],address:['Address','पता','ঠিকানা'],coords:['Coordinates','निर्देशांक','স্থানাঙ্ক'],map:['Open map','नक्शा खोलें','ম্যাপ খুলুন'],same:['Same bay','एक ही बे','একই বে'],different:['Different bays','अलग बे','আলাদা বে'],LB:['Lower berth','लोअर बर्थ','লোয়ার বার্থ'],MB:['Middle berth','मिडिल बर्थ','মিডল বার্থ'],UB:['Upper berth','अपर बर्थ','আপার বার্থ'],SL:['Side lower','साइड लोअर','সাইড লোয়ার'],SU:['Side upper','साइड अपर','সাইড আপার'],seat:['Berth','बर्थ','বার্থ'],type:['Type','प्रकार','ধরন'],bay:['Bay','बे','বে'],yes:['Buffer sufficient','बफर पर्याप्त','সময় যথেষ্ট'],no:['Buffer insufficient','बफर अपर्याप्त','সময় যথেষ্ট নয়'],gap:['Transfer gap','बदलने का अंतर','ট্রেন বদলের ব্যবধান'],download:['Download calendar (.ics)','कैलेंडर डाउनलोड (.ics)','ক্যালেন্ডার ডাউনলোড (.ics)'],calendar:['Reminder ready','रिमाइंडर तैयार','রিমাইন্ডার তৈরি'],rows:['Matching records','मिलते रिकॉर्ड','মিল পাওয়া রেকর্ড'],limit:['Showing up to 100 records; refine the search.','100 तक रिकॉर्ड; खोज को सीमित करें।','সর্বোচ্চ ১০০ রেকর্ড; সার্চ ছোট করুন।'],origin:['Origin date','प्रारंभ तारीख','উৎস তারিখ'],years:['years','वर्ष','বছর'],noStop:['Station is not recorded on this route.','इस मार्ग पर स्टेशन दर्ज नहीं।','এই রুটে স্টেশনটি রেকর্ড নেই।'],notUnique:['Multiple matching stops; select a different station or check official route.','कई मिलते स्टॉप; आधिकारिक मार्ग जांचें।','একাধিক মিল; অন্য স্টেশন বা সরকারি রুট যাচাই করুন।'],partial:['Some source fields are missing.','कुछ स्रोत मान अनुपलब्ध हैं।','কিছু তথ্য উৎসে নেই।'],distance:['Distance','दूरी','দূরত্ব'],duration:['Duration','अवधि','সময়কাল'],speed:['Average speed','औसत गति','গড় গতি'],straight:['Straight-line distance (km)','सीधी दूरी (किमी)','সরলরেখার দূরত্ব (কিমি)']
};
const L=k=>tr(words[k]||[k,k,k]);
const num=n=>Number.isFinite(n)?new Intl.NumberFormat(language==='en'?'en-IN':language==='hi'?'hi-IN':'bn-IN',{maximumFractionDigits:2}).format(n):(()=>{throw Error(L('invalid'))})();
const money=n=>'₹'+num(n);
const ISO=d=>d.toISOString().slice(0,10);
const date=(n,d)=>{const x=new Date(d+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+n);return ISO(x)};
const days=(a,b)=>Math.round((new Date(b+'T00:00:00Z')-new Date(a+'T00:00:00Z'))/86400000);
const parseStamp=s=>new Date(s+'Z');
const stamp=x=>{if(!Number.isFinite(+x))throw Error(L('invalid'));return x.toISOString().slice(0,16).replace('T',' ')};
const minus=(d,c,m)=>new Date(+parseStamp(d+'T'+c)-m*60000);
const duration=m=>{if(!Number.isFinite(m))throw Error(L('invalid'));return (m<0?'−':'')+num(Math.floor(Math.round(Math.abs(m))/60))+' '+L('hour')+' '+num(Math.round(Math.abs(m))%60)+' '+L('minute')};
const diff=(a,b)=>(parseStamp(b)-parseStamp(a))/60000;
const until=d=>{let m=(+d-Date.now()-19800000)/60000;return m<0?L('elapsed')+' · '+duration(-m):duration(m)};
const countdown=(d,c)=>until(minus(d,c,0));
const weekday=d=>new Date(d+'T00:00:00Z').toLocaleDateString(language,{weekday:'long',timeZone:'UTC'})+' · '+d;
const windowCheck=(c,d,n)=>days(c,d)>=0&&days(c,d)<=n?L('open'):L('closed');
const tatTime=a=>a==='AC'?'10:00':'11:00';
const tatFee=(b,c)=>{const [lo,hi]=({'2S':[10,15],SL:[100,200],CC:[125,225],'3A':[300,400],'2A':[400,500],EC:[400,500]})[c];return Math.min(hi,Math.max(lo,b*(c==='2S'?0.1:0.3)))};
const pair=(...a)=>a.reduce((o,x,i)=>i%2?o:(o.push([x,a[i+1]]),o),[]);
const cap=c=>+c.match(/\d+$/)[0];
const pattern=c=>c.startsWith('2A')?['LB','UB','LB','UB','SL','SU']:['LB','MB','UB','LB','MB','UB','SL','SU'];
function checkSeat(c,s){if(s>cap(c)||s<1||!Number.isInteger(s))throw Error(L('invalid'))}
function berth(c,s){checkSeat(c,s);const a=pattern(c);return L(a[(s-1)%a.length])+' · '+L('bay')+' '+num(Math.ceil(s/a.length))}
function berthList(c,b){const a=pattern(c);let out=[];for(let s=1;s<=cap(c);s++)if(a[(s-1)%a.length]===b)out.push(s);return out.length?out.join(', '):L('notFound')}
function berthMap(c){return {headers:[L('seat'),L('type'),L('bay')],rows:Array.from({length:cap(c)},(_,i)=>[i+1,L(pattern(c)[i%pattern(c).length]),Math.floor(i/pattern(c).length)+1])}}
function sameBay(c,a,b){checkSeat(c,a);checkSeat(c,b);return Math.ceil(a/pattern(c).length)===Math.ceil(b/pattern(c).length)?L('same'):L('different')}
function neighbors(c,s){checkSeat(c,s);let a=pattern(c).length, first=Math.floor((s-1)/a)*a+1;return Array.from({length:Math.min(a,cap(c)-first+1)},(_,i)=>first+i).filter(x=>x!==s).join(', ')}
function occupancy(v){if(v.occupied>v.capacity)throw Error(L('invalid'));return num(v.occupied/v.capacity*100)+'%'}
function connection(v){let m=diff(v.start,v.end);return pair(L('gap'),duration(m),L('remaining'),duration(m-v.buffer),L('type'),m>=v.buffer?L('yes'):L('no'))}
function age(b,d){if(b>d)throw Error(L('invalid'));let a=+d.slice(0,4)-+b.slice(0,4)-(d.slice(5)<b.slice(5)?1:0);return num(a)+' '+L('years')}
const allow=c=>({'1A':70,'2A':50,FC:50,'3A':40,CC:40,SL:40,'2S':35})[c];
const time12=c=>{let [h,m]=c.split(':').map(Number);return (h%12||12)+':'+String(m).padStart(2,'0')+(h>=12?' PM':' AM')};
function calendar(d,c){let start=d.replaceAll('-','')+'T'+c.replace(':','')+'00';let utc=new Date(+parseStamp(d+'T'+c)-19800000).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');let body=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Bagchi//Booking reminder//EN','BEGIN:VEVENT','UID:'+Date.now()+'@bagchi.net','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),'DTSTART:'+utc,'SUMMARY:Bagchi booking reminder','END:VEVENT','END:VCALENDAR',''].join('\r\n');return {text:L('calendar')+' · '+d+' '+c+' IST',file:body,name:'bagchi-rail-booking.ics'}}
function redact(s){return s.replace(/\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/g,'[EMAIL]').replace(/\b\d[\d -]{8,}\d\b/g,'[NUMBER]').replace(/(^|\n)((?:passenger\s*)?name|address|mobile|phone|email|pnr)\s*[:=][^\n]*/gi,'$1$2: [REDACTED]')}
const datasetCache={};
async function data(f){if(!datasetCache[f])datasetCache[f]=fetch('/tools/rail/data/'+f).then(r=>{if(!r.ok)throw Error(L('notFound'));return r.json()}).catch(e=>{delete datasetCache[f];throw e});return datasetCache[f]}
const clean=s=>s.trim().toUpperCase();
const norm=s=>String(s??'').toLowerCase();
const missing=x=>x===null||x===undefined||x===''?L('unknown'):x;
const table=(headers,rows)=>({headers,rows});
async function getTrain(n){const t=(await data('trains.json'))[clean(n)];if(!t)throw Error(L('notFound'));return t}
async function getRoute(n){n=clean(n);if(!/^\d{5}$/.test(n))throw Error(L('invalid'));const r=(await data('routes/'+n.slice(0,2)+'.json'))[n];if(!r?.length)throw Error(L('notFound'));return r}
async function getBoard(s){s=clean(s);if(!/^[A-Z0-9-]{1,12}$/.test(s))throw Error(L('invalid'));const r=(await data('boards/'+s.slice(0,2)+'.json'))[s];if(!r?.length)throw Error(L('notFound'));return r}
const snapshot='Community timetable • 30 Aug–30 Sep 2026 (expired; verify current service)';
const dd=r=>r[5]??r[0];
const boardDay=r=>r[4]??r[1];
const dayTime=(d,t)=>t?'Day '+d+' · '+t:L('unknown');
const daysText=t=>t?.[12]?.days?.length?t[12].days.join(', '):'Not recorded';
const sourceRow=t=>t?.[12]?.source??snapshot;
function stopRow(r){return [r[1],r[4],dayTime(r[0],r[2]),dayTime(dd(r),r[3])]}
function stopAt(r,s){let a=r.filter(x=>x[1]===clean(s));if(!a.length)throw Error(L('noStop'));if(a.length!==1)throw Error(L('notUnique'));return a[0]}
async function routeBooking(v,tat){let r=stopAt(await getRoute(v.train),v.station);if(!r[3]||!Number.isInteger(dd(r))||dd(r)<1)throw Error(L('partial'));let o=date(1-dd(r),v.boarding);return pair(L('origin'),o,L('day'),dd(r),'Conditional booking date',date(tat?-1:-v.arp,o)+' · '+(tat?tatTime(v.ac):'08:00')+' IST','Schedule reference',snapshot)}
async function chartData(v,kind){let r=await getRoute(v.train);if(kind==='origin'){let t=await getTrain(v.train);let time=t[3]?.slice(0,5);if(!time||!/^\d\d:\d\d$/.test(time))throw Error(L('partial'));return pair('Conditional chart estimate',stamp(minus(v.origin,time,v.lead*60)), 'Schedule reference',snapshot)}
let s=stopAt(r,v.station);if(!Number.isInteger(dd(s))||dd(s)<1||!s[3])throw Error(L('partial'));if(kind==='originDate')return pair('Origin date',date(1-dd(s),v.boarding),'Schedule reference',snapshot);return pair('Conditional chart estimate',stamp(minus(v.boarding,s[3],v.lead*60)),'Schedule reference',snapshot)}
async function trainInfo(n,k){let t=await getTrain(n);switch(k){
case 'name':return pair(L('train'),n,L('name'),t[0],L('from'),t[1],L('to'),t[2],'Recorded operating days',daysText(t),'Schedule reference',snapshot);
case 'departure':return pair(L('train'),t[0],L('from'),missing(t[1]),L('dep'),missing(t[3]),'Schedule reference',snapshot);
case 'classes':return pair('Recorded classes',t[11]?.length?t[11].join(', '):'Not recorded in verified class sources','Class reference',t[12]?.classSource??'No class information in timetable feed','Note','Confirm current classes in IRCTC; archived observations are not current.');
case 'return':return pair('Possible reciprocal train(s)',Array.isArray(t[10])?t[10].join(', '):L('unknown'),'Method','Same published train name and reversed terminals. Not an official return pairing.','Schedule reference',snapshot);
case 'distance':if(+t[5]>0)return pair('Source-reported route distance',num(+t[5])+' km','Schedule reference',snapshot);break;
case 'duration':if(Number.isFinite(+t[6])&&Number.isFinite(+t[7])&&t[6]!=null&&t[7]!=null)return pair('Scheduled duration',duration(+t[6]*60+ +t[7]),'Schedule reference',snapshot);break;
case 'speed':if(+t[5]>0&&(+t[6]*60+ +t[7])>0)return pair('Scheduled average speed',num(+t[5]/(+t[6]+ +t[7]/60))+' km/h','Schedule reference',snapshot);break;}return L('unknown')}
async function stationSearch(q,k){let s=await data('stations.json'),i={name:0,state:1,zone:2}[k];return table([L('code'),L('name'),L('state'),L('zone'),'Source'],Object.entries(s).filter(([c,t])=>norm(t[i]).includes(norm(q))||(k==='name'&&norm(c).includes(norm(q)))).map(([c,t])=>[c,t[0],missing(t[1]),missing(t[2]),missing(t[5])]))}
async function stationInfo(c){let s=(await data('stations.json'))[clean(c)];if(!s)throw Error(L('notFound'));return pair(L('code'),clean(c),L('name'),s[0],L('state'),missing(s[1]),L('zone'),missing(s[2]),'Recorded locality',missing(s[3]),L('coords'),s[4]?s[4][1]+', '+s[4][0]:L('unknown'),'Source',missing(s[5]),'Match confidence',missing(s[6]))}
async function trainSearch(q){let t=await data('trains.json'),s=await data('stations.json');return table([L('train'),L('name'),L('from'),L('to'),'Recorded operating days'],Object.entries(t).filter(([n,r])=>[n,r[0],r[1],r[2],s[r[1]]?.[0],s[r[2]]?.[0]].some(v=>norm(v).includes(norm(q)))).map(([n,r])=>[n,r[0],missing(r[1]),missing(r[2]),daysText(r)]))}
async function filterTrain(q,i){let t=await data('trains.json');let needle=norm(q.trim());if(i===8&&needle==='rajdhani')needle='raj';return table([L('train'),L('name'),'Type (name-derived)','Origin station zone'],Object.entries(t).filter(([n,r])=>norm(r[i])===needle).map(([n,r])=>[n,r[0],missing(r[8]),missing(r[9])]))}
async function routeTable(n,mode){let r=await getRoute(n),t=await getTrain(n);if(mode==='count')return pair('Recorded schedule rows',num(r.length),'Schedule reference',snapshot);if(mode==='stops')return table(['Arrival / departure day',L('code'),L('station')],r.map(x=>[x[0]===dd(x)?x[0]:x[0]+' / '+dd(x),x[1],x[4]]));return table([L('code'),L('station'),L('arr'),L('dep')],r.map(stopRow))}
async function board(s,mode){let b=await getBoard(s),t=await data('trains.json');if(mode!=='all'){let i=mode==='arrival'?2:3;b=b.filter(r=>r[i]).sort((a,b)=>a[i].localeCompare(b[i]));return table([L('train'),L('name'),mode==='arrival'?L('arr'):L('dep'),'Recorded operating days'],b.map(r=>[r[0],missing(t[r[0]]?.[0]),dayTime(i===2?r[1]:boardDay(r),r[i]),daysText(t[r[0]])]))}return table([L('train'),L('name'),L('arr'),L('dep'),'Recorded operating days'],b.map(r=>[r[0],missing(t[r[0]]?.[0]),dayTime(r[1],r[2]),dayTime(boardDay(r),r[3]),daysText(t[r[0]])]))}
const absTime=(day,time)=>{if(!time||!Number.isInteger(day))return NaN;let [h,m]=time.split(':').map(Number);return (day-1)*1440+h*60+m};
async function between(a,b){if(clean(a)===clean(b))throw Error(L('invalid'));let x=await getBoard(a),y=await getBoard(b),t=await data('trains.json'),map=new Map();for(let r of y){if(!map.has(r[0]))map.set(r[0],[]);map.get(r[0]).push(r)}let out=[];for(let r of x){let dep=absTime(boardDay(r),r[3]);if(!Number.isFinite(dep))continue;let dest=(map.get(r[0])||[]).find(z=>absTime(z[1],z[2])>dep);if(dest)out.push([r[0],missing(t[r[0]]?.[0]),dayTime(boardDay(r),r[3]),dayTime(dest[1],dest[2]),daysText(t[r[0]])])}return table([L('train'),L('name'),L('dep'),L('arr'),'Recorded operating days'],out)}
async function segmentDuration(v){let r=await getRoute(v.train),a=stopAt(r,v.station),b=stopAt(r,v.to),m=absTime(b[0],b[2])-absTime(dd(a),a[3]);if(!Number.isFinite(m)||m<=0)throw Error(L('invalid'));return pair('Scheduled segment duration',duration(m),'Schedule reference',snapshot)}
async function fareData(v){let r=await getTrain(v.train);if(!(r[5]>0))throw Error(L('partial'));return pair('Source-reported route distance',r[5]+' km','Fare per km (manual quote)',money(v.fare/r[5])+' / km','Schedule reference',snapshot)}
async function nearby(c){let s=await data('stations.json'),base=s[clean(c)],p=base?.[4];if(!p)throw Error(L('partial'));const rad=Math.PI/180;let seen=new Set([base[7]??clean(c)]);let rows=Object.entries(s).filter(([n,r])=>r[4]?.length===2).filter(([n,r])=>{let key=r[7]??n;if(seen.has(key))return false;seen.add(key);return true}).map(([n,r])=>{let q=r[4],a=Math.sin((q[1]-p[1])*rad/2)**2+Math.cos(p[1]*rad)*Math.cos(q[1]*rad)*Math.sin((q[0]-p[0])*rad/2)**2;return [n,r[0],6371*2*Math.asin(Math.min(1,Math.sqrt(a))),missing(r[6])]}).sort((a,b)=>a[2]-b[2]).slice(0,20).map(r=>[r[0],r[1],num(r[2]),r[3]]);return table([L('code'),L('name'),L('straight'),'Match confidence'],rows)}
