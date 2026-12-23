const CACHE_NAME = 'canteen-attendance-v5.0.0';
const CORE_ASSETS = ['./', './index.html', './manifest.json'];
const OPTIONAL_ASSETS = [
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/favicon.svg'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(CORE_ASSETS.map(async (u) => {
        const r = await fetch(new Request(u, { cache: 'reload' }));
        if (r && r.ok) await cache.put(u, r.clone());
      }));
      await Promise.all(OPTIONAL_ASSETS.map(async (u) => {
        try { const r = await fetch(new Request(u, { cache: 'reload' })); if (r && r.ok) await cache.put(u, r.clone()); } catch (e) {}
      }));
    }).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  event.respondWith(
    caches.match(req, { ignoreSearch: req.mode === 'navigate' }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const cp = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, cp));
        }
        return res;
      }).catch(() => req.mode === 'navigate' ? caches.match('./index.html') : undefined);
    })
  );
});
