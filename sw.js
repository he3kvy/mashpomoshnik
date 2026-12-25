const C="mp-v1",F=["./","./index.html","./manifest.webmanifest","./icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("mp-")&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// сначала сеть (чтобы обновления приходили), без сети берём из кэша
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a}).catch(()=>caches.match(r,{ignoreSearch:true})))});
