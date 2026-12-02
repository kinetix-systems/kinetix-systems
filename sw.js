// Kinetix.ops Enterprise PWA Service Worker v6.0 (Network-First & Asset Cache)
const CACHE_NAME = 'kinetix-ops-pwa-cache-v6.0';
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './sistemas/kinetix-cloud-guard.js',
  './sistemas/kinetix-report-engine.js',
  './sistemas/kinetix-pos-inventario.html',
  './sistemas/kinetix-clinica-citas.html',
  './sistemas/kinetix-crm-automatizacion.html',
  './sistemas/gastro-erp/index.html',
  './sistemas/logistics-erp/index.html',
  './sistemas/salon-erp/index.html',
  'https://cdn.tailwindcss.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map((url) => cache.add(url).catch(() => null))
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
          const respClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, respClone).catch(() => null);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request);
      })
  );
});
