// Garde tout le jeu sur le téléphone pour jouer sans connexion
const V='cavale-15',F=['./','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cavale-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
