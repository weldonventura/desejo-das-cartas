// sw.js — Service Worker para cache offline
const CACHE_NAME = 'desejo-das-cartas-cache-v5'; // Versão incrementada para forçar atualização
const ASSETS = [
  '.',
  'index.html',
  'style.css',
  'script.js',
  'manifest.json'
];

self.addEventListener('install', (evt) => {
  self.skipWaiting();
  evt.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('SW: Caching assets');
      return cache.addAll(ASSETS).catch(err => {
        console.warn('SW: Falha ao cachear alguns assets:', err);
      });
    })
  );
});

self.addEventListener('activate', (evt) => {
  evt.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => {
        if (k !== CACHE_NAME) {
          console.log('SW: Deletando cache antigo:', k);
          return caches.delete(k);
        }
      })
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (evt) => {
  if (evt.request.method !== 'GET') return;
  evt.respondWith(
    caches.match(evt.request).then(cachedRes => {
      if (cachedRes) return cachedRes;
      return fetch(evt.request).then(fetchRes => {
        return caches.open(CACHE_NAME).then(cache => {
          try { cache.put(evt.request.url, fetchRes.clone()); } catch (e) { /* ignore */ }
          return fetchRes;
        });
      }).catch(() => {
        if (evt.request.mode === 'navigate') {
          return caches.match('index.html');
        }
      });
    })
  );
});