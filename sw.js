// Al modificar cualquier archivo, subir el número de versión para que los celulares se actualicen.
const CACHE='anotador-v1';
const FILES=['./','index.html','manifest.webmanifest','icono-192.png','icono-512.png','k2d-400.woff2','k2d-500.woff2','k2d-600.woff2','k2d-700.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('anotador-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
