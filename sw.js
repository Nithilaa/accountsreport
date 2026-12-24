self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  e.respondWith(
    fetch(e.request.url,{cache:'no-store'}).then(r=>{
      const c=r.clone();caches.open('app').then(x=>x.put('./offline-page',c));return r;
    }).catch(()=>caches.match('./offline-page'))
  );
});
