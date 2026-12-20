const CACHE='english-4-adventure-v1';
const CORE=['./','./index.html','./hub.css','./hub.js','./compat.js','./mobile.css','./island.html','./island.css','./island.js','./quest.html','./quest.css','./quest.js','./audio-index.js','./manifest.webmanifest','./icon.png','./icon512.png','./assets/owl.svg','./assets/hero.png','./assets/island-font-1.woff','./assets/island-font-2.woff'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('english-4-adventure-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname)||r.headers.has('range'))return;
 if(r.mode==='navigate'){event.respondWith(fetch(r).then(response=>{if(response.ok){const clone=response.clone();caches.open(CACHE).then(c=>c.put(r,clone)).catch(()=>{})}return response}).catch(async()=>await caches.match(r,{ignoreSearch:true})||await caches.match('./index.html')));return}
 event.respondWith(caches.match(r).then(cached=>cached||fetch(r).then(response=>{if(response.ok){const clone=response.clone();caches.open(CACHE).then(c=>c.put(r,clone)).catch(()=>{})}return response})));
});
