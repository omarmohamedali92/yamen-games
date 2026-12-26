const V='yamen-e5bc2a31',F=['./','pics.js','voice.js','three.js','g1/core.js','g1/kitr.js','g1/run.js','g1/run.webp','g1/snd.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yamen-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(n.status===200&&/\/(a1|v1)\//.test(e.request.url)){const c=n.clone();e.waitUntil(caches.open('yamen3d-1').then(k=>k.put(e.request,c)))}return n})))});
