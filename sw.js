// Network first, cached copy when offline. Rates are kept by the page itself.
const CACHE='app-v3', FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>{
 if(new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
  return r;
 }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
