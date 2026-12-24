// Hält die App für unterwegs bereit: erst das Netz, sonst die letzte Fassung.
const C='opamoto-1',KERN=['./','app.bin','manifest.webmanifest','icon-192.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(KERN)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('opamoto-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C),k=u.origin+u.pathname.replace(/index\.html$/,''),alt=await c.match(k);
  const netz=fetch(r).then(a=>{if(a.ok)c.put(k,a.clone());return a});if(!alt)return netz;
  return Promise.race([netz.catch(()=>alt),new Promise(z=>setTimeout(()=>z(alt),6000))])})())});
