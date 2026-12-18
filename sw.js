const C="trivia-v16";
const A=["./","index.html","css/styles.css","js/app.js","js/content.js","js/bluff.js","img/imposter.webp","img/truth.webp","img/never.webp","img/wyr.webp","img/charades.webp","img/heads.webp","img/wrong.webp","img/likely.webp","img/bomb.webp","img/murder.webp","img/fake.webp","js/art.js","js/home.js","js/trivia2.js","js/games3.js","js/couples.js","js/spicy.js","js/boot.js","manifest.webmanifest","icons/icon.svg","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match("index.html"))))});
