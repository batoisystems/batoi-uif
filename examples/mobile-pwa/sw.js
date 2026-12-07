/* global Request */
const scope = new URL(self.registration.scope);
const prefix = `uif-public-demo:${encodeURIComponent(scope.href)}:`;
const cacheName = `${prefix}v1`;
const offline = new URL('offline.html', scope);
const pages = new Set([scope.href, new URL('index.html', scope).href, offline.href]);

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.add(new Request(offline, { credentials: 'omit' })))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.mode !== 'navigate' || !pages.has(request.url)) return;
  event.respondWith(fetch(request).catch(async (error) => {
    const fallback = await caches.match(offline, { cacheName });
    if (fallback) return fallback;
    throw error;
  }));
});
