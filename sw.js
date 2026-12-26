/* MoneyMap PUBLIC service worker — offline shell only.
   HTML is network-first so updates always win when online;
   the cache is only an offline fallback. Cross-origin requests
   (Google Drive / OAuth / fonts) are never intercepted or cached. */
const CACHE = 'fintrack-public-shell-v31';
const SHELL = ['./index.html', './manifest.json?v=3', './icon.svg?v=2',
  './icon-192.png?v=1', './icon-512.png?v=1', './icon-maskable-192.png?v=1',
  './icon-maskable-512.png?v=1', './apple-touch-icon.png?v=1'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // Drive/API/OAuth/fonts: untouched

  const isHTML = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  // Manifest/icons network-first too: cache-first kept serving the old logo
  // after rebrands (2026-12-26 bug). Cache is only the offline fallback.
  const isBrand = /\/(manifest\.json|icon\.svg|og-image\.svg|icon(-maskable)?-(192|512)\.png|apple-touch-icon\.png)$/.test(url.pathname);
  if (isHTML || isBrand) {
    // Network-first: a fresh version always wins when online.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(isBrand ? req : './index.html', copy));
          return res;
        })
        .catch(() => caches.match(isBrand ? req : './index.html', { ignoreSearch: true }))
    );
    return;
  }

  // Static shell assets (manifest, icons): cache-first, refresh in background.
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
