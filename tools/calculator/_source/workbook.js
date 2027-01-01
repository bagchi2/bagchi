/*
 * Original programmatic workbook generation. The examples are computed by the
 * same functions as the UI. Common explanatory sections use a shared structure.
 * These are editorial drafts, not independently commissioned articles.
 */
const {fmt}=require('../assets/tools.js');
function workbook(t,ex,html){const {p,h,esc,runDefault,resultString}=html;
 const baseline=t.fields.map(f=>f.value);
 const fieldSummary=t.fields.map(f=>f.label).join(', ');
 const special={
 'scientific-calculator':['sqrt(81)+3^2','sin(pi/2)+cos(0)','(2+3)*4','2^3^2','ln(e)','abs(-15)','log(1000)','-3^2','(10-2)/4','exp(1)','17%5','(1+2)^3'],
 'basic-calculator':['2+3*4','(2+3)*4','85-12','17/4','3^5','20%6','-10+30','(99+1)/4','2^3^2','105/7','3.5*2.5','10-3-2'],
 'binary-calculator':['1001','1110','1111','10000','101010','110010','1','101','100000','100','110','10101'],
 'hex-calculator':['A','B2','FF','1A','100','C0','ABCD','5F','FA','2B','BAD','D1'],
 'big-number-calculator':['9007199254740993','999999999999999999999','123456789012345678901','10000000000000000000','567890123456789012345','-55555555555555555','0','1','32456789098765434567','11223344556677889900','987654321098765432','123123123123123123'],
 'molecular-weight-calculator':['H2O','CO2','NaCl','NH3','CH4','C6H12O6','CaCl2','MgO','KCl','HCl','O2','N2','C2H6O','NaOH','Fe2O3','SO2'],
 'ip-subnet-calculator':['10.0.0.1','172.16.10.20','192.168.0.100','192.168.2.5','10.12.30.40','172.30.0.15','192.0.2.1','198.51.100.4','203.0.113.16','100.64.0.2','192.168.100.8','10.250.20.2'],
 'base64-encode-decode':['Hello','Calculator','Example 123','Café','বাংলা','2027','A & B','a+b=c','JSON text','Line one','Hello world','Unicode ✓'],
 'url-encode-decode':['hello world','search=example','Café','a+b','100%','বাংলা','plan A/B','a & b','hash#tag','2027:01','question?','name@example.com']
 };
 const numList=['2,3,5','10,20,30,40','5,5,7,9','-3,0,3','1.5,2.5,3.5','4,4,4,4','8,10,12','2,3,6,9,12','100,95,90','1,2,2,4,8','12,14,16,18','0.1,0.2,0.3'];
 let examples=[],used=new Set;
 function add(values,why){if(JSON.stringify(values)===JSON.stringify(baseline)||used.has(JSON.stringify(values)))return;const r=runDefault(t,values);if(r){used.add(JSON.stringify(values));examples.push({values,why,r})}}
 // First use individual meaningful changes, then create unique paired scenarios.
 for(let i=0;i<t.fields.length;i++){
   const f=t.fields[i],v=f.value;
   if(f.type==='number'){for(const multiplier of [.5,.75,.9,1.1,1.25,1.5,2,3,.25,1.75,2.5,4,5,.6,.8,1.2,1.4,1.6,1.8,2.2]){let a=[...baseline],x=v?Number((v*multiplier).toPrecision(7)):multiplier*10;if(f.step===1)x=Math.round(x);if(x>=f.min&&x<=f.max&&x!==v){a[i]=x;add(a,'Change '+f.label.toLowerCase()+' only.')}}}
   else if(f.type==='select'){for(let opt of f.options){let a=[...baseline];a[i]=opt;add(a,'Choose '+opt+' as the alternative setting.')}}
   else if(f.type==='date'){for(let offset of [7,14,30,60,90,120,180,240,365,400,500,700,1000,-7,-30,-60,-90]){let a=[...baseline],d=new Date(v+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+offset);a[i]=d.toISOString().slice(0,10);add(a,'Compare a different calendar reference date.')}}
   else if(f.type==='time'){for(let hour of [0,1,2,3,5,6,7,8,9,10,12,14,16,18,20,22,23]){let a=[...baseline];a[i]=String(hour).padStart(2,'0')+':30';add(a,'Use a different clock time.')}}
   else if(f.type==='text'){const options=special[t.slug]||(f.label.toLowerCase().includes('comma')||f.label.toLowerCase().includes('returns')||f.label.toLowerCase().includes('differentials')?numList:null);if(options)for(let val of options){let a=[...baseline];a[i]=val;add(a,'Substitute another demonstration entry.')}}
 }
 if(t.slug==='love-calculator')for(const [a,b] of [['Ari','Kai'],['Lee','Rae'],['Robin','Taylor'],['Jamie','Alex'],['Sam','Morgan'],['River','Sky'],['Noor','Jai'],['Riya','Dev'],['Casey','Drew'],['Jordan','Quinn'],['Emery','Reese'],['Parker','Blair']])add([a,b],'Try a different pair of fictional names; this hash has no relationship meaning.');
 if(t.slug==='irr-calculator')for(const x of ['-1000,300,400,500','-10000,2500,2500,2500,2500','-5000,1500,1800,2500','-2000,1000,1000','-10000,4000,4000,4000','-12000,5000,5000,5000','-20000,7000,9000,8000','-1000,0,0,1500','-8000,2000,3000,4000','-500,200,200,200','-3000,1200,1200,1300','-10000,0,0,18000'])add([x],'Model a conventional fictional cash-flow stream.');
 if(t.slug==='grade-calculator'||t.slug==='gpa-calculator')for(let j=0;j<14;j++){const gpa=t.slug==='gpa-calculator';const a=gpa?[+(2+j*.12).toFixed(2),3.5,3,4]:[60+j*2,90,75];const b=gpa?[3,3,4,2+j%3]:[30+j,40,30];add([a.join(','),b.join(',')],'Compare one fictional weighted assessment record.')}
 if(t.slug==='password-generator'){examples=examples.map(x=>({...x,r:x.r.filter(y=>y[0]!=='Generated password')}))}
 // Interleave variations by input across the workbook, rather than showing
 // twenty values of the same field if a tool accepts more than one input.
 const grouped=new Map;for(const x of examples){const k=x.why;const a=grouped.get(k)||[];a.push(x);grouped.set(k,a)}
 examples=[];while([...grouped.values()].some(a=>a.length)){for(const a of grouped.values())if(a.length)examples.push(a.shift())}
 let s=h(2,'Practice workbook and interpretation')+p('The following workbook is an extension of the '+t.name+' example. It is designed to help you understand the calculation instead of treating the result as an unexplained number. Work through the examples in order or choose the inputs that are most relevant to your problem. Each exercise is a fictional numerical illustration. It is not a recommendation, medical assessment, product quotation, or financial forecast.')+p('For every scenario, the declared inputs are '+fieldSummary+'. The method remains '+t.formula+'. The comparisons are made with the original sample values, not with a previous scenario, so it is easier to isolate the effect of a single assumption. If the tool intentionally produces randomness, individual outputs are not expected to repeat.');
 const caution=t.cat==='Health'?'These examples are solely descriptive mathematical illustrations, not measurements of real people, dietary intake goals, diagnoses, weight or exercise targets. Do not adjust a personal health decision to match any example.':t.cat==='Finance'?'These are mathematical scenarios rather than financial proposals. Actual contracts, taxes, charges and rates may produce different figures.':t.cat==='Math'?'Observe the domain of the mathematical expression, use consistent notation and avoid rounding intermediate values unnecessarily.':'Use these as numerical demonstrations; they do not replace actual measurements, applicable safety codes or professional assessment.';
 const intros=[
  (i,x)=>'Set the input values to the following demonstration values: '+t.fields.map((f,j)=>f.label+' = '+x.values[j]).join('; ')+'.',
  (i,x)=>'For this calculation exercise, use '+t.fields.map((f,j)=>f.label+' ('+x.values[j]+')').join(', ')+'.',
  (i,x)=>'Prepare a new example using '+t.fields.map((f,j)=>f.label+': '+x.values[j]).join('; ')+'.',
  (i,x)=>'Enter these quantities before running the formula: '+t.fields.map((f,j)=>f.label+' = '+x.values[j]).join(', ')+'.'
 ];
 const endings=[
 'Compare with the first example and note which input changed. If you reproduce the result manually, keep the original precision until the last step. This allows a straightforward check of the computed value without relying on a rounded display.',
 'The point of this exercise is to distinguish the output of a defined mathematical model from a general prediction. The formula and the values are the only basis for the demonstrated answer. A different model may answer a different question.',
 'Review the units and direction of the change. If you are checking the calculation in another program, make sure that the inputs and conventions are identical. A mismatch in an assumption can produce a perfectly valid answer to the wrong question.',
 'Before moving on, identify the primary displayed value and the supporting results. The supporting figures are helpful for confirming intermediate relationships. A difference from the baseline does not by itself establish a preferred choice.',
 'The example is deliberately independent of the other exercises. Reset the form first, enter the values shown and calculate again. The same model applies throughout the workbook, which makes the comparison meaningful.',
 'Treat the answer as a result of the stated inputs. Decimal values are presented with a limited number of places for readability. If you need a value for a subsequent calculation, use an appropriate level of precision and check the assumptions again.'
 ];
 // Password and random outputs are not stable values; examples show only parameters and method.
 const random=t.slug==='password-generator'||t.slug==='random-number-generator'||t.slug==='dice-roller';
 for(const [i,x] of examples.slice(0,15).entries()){
  const results=random?(t.slug==='password-generator'?resultString(x.r):'A fresh random sample within the specified boundaries; a repeat run can legitimately return different values.'):resultString(x.r);
  s+=h(3,'Exercise '+(i+1)+' — '+x.why.replace(/\.$/,''))+p(intros[i%intros.length](i,x)+' '+x.why+' After applying the stated method, the result is '+results+'.')+p(endings[i%endings.length]+' '+caution);
 }
 // Tool-specific audit prompts expand the guide without pretending to add new facts.
 s+=h(2,'Check a calculation independently')+p('Start with the actual question the '+t.name+' is intended to answer: '+t.desc+' Record the input set, the stated formula and the output label in a notebook or spreadsheet. Verify that the original quantities are expressed in the units shown in the form. A good audit trail records where a value came from and when it was measured, rather than only recording the final answer.')+p('When a result is surprising, do not immediately assume the calculation is wrong. First review the inputs in their displayed order: '+fieldSummary+'. Then check whether the tool is applying the same conventions as your reference. '+(t.note||'The tool uses only the stated mathematical relationship.')+' Finally test the example values supplied on the page. This separates a problem specific to your inputs from a possible issue in the underlying implementation.')+h(3,'Audit the domain and units')+p('The form has input limits and checks for unsupported combinations. These are implementation boundaries, not necessarily the full mathematical or scientific domain of the underlying subject. In particular, very large numbers may exceed the precision available to normal floating point arithmetic, and lists of values must be entered in the expected format. Read the field labels before using a value copied from another calculation.')+h(3,'Record and reproduce the answer')+p('You can save the resulting labels and values with the CSV export, or print the page to create a record of the inputs and outputs. For reproducibility, also record the formula: '+t.formula+'. Keep a note of any rate, date, measurement or external assumption that you supplied. Local calculations do not automatically update when a source changes, so a saved result cannot establish whether an external rate is still current.')+h(3,'Understand what is not included')+p(caution+' '+(t.note||'The calculator does not obtain additional contextual information beyond the inputs shown.')+' The workbook therefore cannot replace the original source, an applicable rule, or an independent professional review when a decision depends on facts outside the formula. The value of this calculator is that it makes the numerical transformation explicit and easy to repeat.')+h(3,'When to use a new calculation')+p('If any input changes, use a fresh calculation instead of modifying a previously exported answer by guesswork. A result may be nonlinear in its inputs, which means that doubling one value does not necessarily double the answer. The worked cases above demonstrate examples of recomputing rather than assuming a fixed proportional change. Reviewing the formula is the simplest way to establish whether proportionality is actually valid.');
 return s
}
module.exports=workbook;
