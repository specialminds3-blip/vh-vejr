
const CACHE='vh-vejr-1.1.5';

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./vh-logo.png','./vh-theme.css']))));

self.addEventListener('message',e=>{if(e.data==='ACTIVATE')self.skipWaiting()});

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vh-vejr-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(e.request).then(r=>r||(e.request.mode==='navigate'?c.match('./index.html'):Response.error())))))});

const VH_SHARED=['../vh-faelles/vh-header.css','../vh-faelles/vh-header.js','../vh-faelles/vh-logo.png'];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(VH_SHARED.map(f=>c.add(new Request(new URL(f,self.registration.scope),{cache:'reload'})).catch(()=>{}))))));

self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!VH_SHARED.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r;}return await c.match(e.request)||r;}catch{return await c.match(e.request)||Response.error();}})());});
