// Cache first: the app opens at once from the saved copy, and a fresh copy is
// downloaded in the background for the next launch. Rates are handled by the page.
const CACHE='app-v4', FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(
 caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const cache=caches.open(CACHE);
 const saved=cache.then(c=>c.match(e.request,{ignoreSearch:true}));
 const fresh=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{
  if(r.ok&&!r.redirected)await (await cache).put(e.request,r.clone());
  return r;
 });
 e.respondWith(saved.then(s=>s||fresh));
 e.waitUntil(fresh.catch(()=>{}));
});
