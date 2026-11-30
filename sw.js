/* VEO PWA service worker: network first, offline fallback */
var VERSION = 'veo-pwa-v1';
var CORE = ['./', 'index.html', 'offline.html', 'manifest.webmanifest', 'images/favicon.png'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      return Promise.allSettled(CORE.map(function (u) { return cache.add(u); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf('veo-pwa-') === 0 && k !== VERSION) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.(mp3|mp4|webm|mov)$/i.test(url.pathname)) return;
  if (req.headers.get('range')) return;

  event.respondWith(
    caches.open(VERSION).then(function (cache) {
      return fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(function () {
        return cache.match(req).then(function (hit) {
          if (hit) return hit;
          if (req.mode === 'navigate') {
            return cache.match(req, { ignoreSearch: true }).then(function (h2) {
              return h2 || cache.match('offline.html');
            });
          }
          return cache.match(req, { ignoreSearch: true });
        });
      });
    })
  );
});
