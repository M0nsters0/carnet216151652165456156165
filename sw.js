// Service worker : garde la page en cache pour pouvoir l'ouvrir sans réseau.
const C='carnet-v1',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res});
 const timeout=new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),4000));
 e.respondWith(Promise.race([net,timeout]).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||net)));
});
