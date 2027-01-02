// Garde le jeu sur le téléphone. Avec Internet, la dernière version s'ouvre tout de suite ;
// sans Internet (ou si ça répond trop lentement), on prend la copie du téléphone.
const V='cavale-16',F=['./','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cavale-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const page=async()=>{const c=await caches.open(V),old=await c.match('./');
  const net=fetch('./',{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put('./',r.clone());return r});
  if(!old)return net;net.catch(()=>{});
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(d=>setTimeout(()=>d(old),3500))])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(r.mode==='navigate'?page():caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
