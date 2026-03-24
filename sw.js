self.addEventListener('install', e => {
  e.waitUntil(caches.open('foja-anestesica-vercel-v3').then(cache => cache.addAll(['./','./index.html','./manifest.json'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});