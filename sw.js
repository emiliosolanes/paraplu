// Paraplu: keeps the app shell available offline. Weather data always goes to the network.
const CACHE = 'paraplu-v5';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png', 'fonts/comicneue-400.woff2', 'fonts/comicneue-700.woff2', 'fonts/bangers.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
