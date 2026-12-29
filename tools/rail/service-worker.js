'use strict';
const PREFIX='/tools/rail/';
const CACHE='bagchi-rail-static-v1.4.1';
const CORE=['','assets/style.css','assets/engine.js','assets/extended.js','assets/actions.js','assets/app.js','assets/bagchi-logo-white.png','assets/bagchi-favicon.png','assets/icon-192.png','assets/icon-512.png','manifest.webmanifest','offline.html'].map(p=>PREFIX+p);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bagchi-rail-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(PREFIX)||u.search)return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match(PREFIX+'offline.html'))));return;
  }
  if(u.pathname.startsWith(PREFIX+'assets/')||u.pathname.startsWith(PREFIX+'data/')||u.pathname===PREFIX+'manifest.webmanifest'){
    e.respondWith(caches.match(e.request).then(v=>v||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})));
  }
});
