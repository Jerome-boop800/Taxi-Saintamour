const CACHE_NAME = 'taxi-saintamour-v3';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './img/hero-courses.jpg',
  './img/hero-courses.webp',
  './img/transport-medicalise.jpg',
  './img/transport-medicalise.webp',
  './img/vehicule-9-places.jpg',
  './img/vehicule-9-places.webp',
  './img/icons/icon-192x192.png',
  './img/icons/icon-512x512.png'
];

// Installation : mise en cache de tous les assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activation : suppression des anciens caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch : réponse depuis le cache, sinon réseau
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
