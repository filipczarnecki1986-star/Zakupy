// Najpierw sieć, a bez internetu ostatnia zapisana kopia strony.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('lista').then(c=>c.addAll(['./','config.js','firebase.js','icon.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();e.waitUntil(caches.open('lista').then(c=>c.put(r,k)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
