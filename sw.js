/* Mieter-Kompass: läuft auch ohne Internet. Speichert nur die App-Dateien, keine Eingaben. */
const V='mieter-8cfe1967b1-a',D=['./','index.html','manifest.json','icon-192.png','icon-512.png','kompass-start.js','kompass-farben.js','icon-maskable-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mieter-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){ /* Seite: zuerst Internet, damit neue Fassungen sofort ankommen */
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(V).then(c=>c.put('index.html',k))}return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
