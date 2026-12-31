const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..','..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const expected=['graphic-designer','video-editor','wordpress-web-designer'];
const home=read('index.html');
const routes=JSON.parse(home.match(/const ROUTES = (\[[^\n]+?\]);/)[1]);
assert.deepEqual(routes,expected.map(s=>s+'.html'));
assert.equal((home.match(/<li class="unit" /g)||[]).length,3);
assert.equal((home.match(/name="service" value="(?:Graphic Design|Video Editing|WordPress Web Design)"/g)||[]).length,3);
assert.ok(home.includes('assets/portraits/soumadeep-bw.webp')&&home.includes('assets/portraits/soumadeep-color.webp'));
for (const [file,start,end,n] of [
 ['wordpress-web-designer.html','const PROJECTS =','const cards =',3],
 ['video-editor.html','const PROJECTS =','const cards =',3],
 ['graphic-designer.html','const WORLDS =','const reduced =',2]
]){
 const code=read(file),container={firstElementChild:null,innerHTML:''};
 const ctx=vm.createContext({window:{},document:{getElementById:()=>container}});
 vm.runInContext(read('content.js'),ctx);vm.runInContext(read('assets/js/live.js'),ctx);
 vm.runInContext(code.slice(code.indexOf(start),code.indexOf(end,code.indexOf(start))),ctx);
 assert.ok(container.innerHTML.length>1000,file);
 assert.ok(!/undefined|NaN|\.mp4"/.test(container.innerHTML),file);
 assert.equal((container.innerHTML.match(file.startsWith('graphic')?/<section class="world"/g:/<article class="card/g)||[]).length,n,file);
 for (const match of container.innerHTML.matchAll(/(?:src|poster)="(assets\/[^"]+)"/g))assert.ok(fs.existsSync(path.join(root,match[1])),match[1]);
 assert.deepEqual(JSON.parse(code.match(/const SLUGS = (\[[^\n]+?\]);/)[1]),expected);
}
console.log('PASS: three-service routing, all three data-driven service renderers, service form options and portrait asset references.');
