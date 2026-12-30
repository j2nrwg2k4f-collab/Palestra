// Rete quando c'e, copia salvata quando manca. Tocca solo la cache di Palestra.
const C='palestra-1',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('palestra-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});e.waitUntil(net.catch(()=>{}));
if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})())});
