var CACHE_NAME = 'samane-hub-rel-35329-shell';
var SHELL_ASSETS = [
  './',
  './index.html',
  './hub-version.json',
  './assets/portal.css',
  './assets/portal.js',
  './assets/student-importer.js',
  './assets/msg-center.js',
  './assets/security-shield.js',
  './assets/cloud-bridge.js',
  './assets/icon.svg',
  './manifest.json'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(SHELL_ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE_NAME) return caches.delete(k);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  var url = new URL(req.url);
  if (req.method !== 'GET') return;
  var isTrustedFont = (
    url.hostname === 'fonts.googleapis.com' ||
    url.hostname === 'fonts.gstatic.com' ||
    (url.hostname === 'cdn.jsdelivr.net' && url.pathname.toLowerCase().indexOf('font') !== -1)
  );
  if (isTrustedFont) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            var cloneF = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, cloneF); });
          }
          return res;
        }).catch(function () { return cached; });
      })
    );
    return;
  }
  if (url.origin !== self.location.origin || url.pathname.indexOf('config.js') !== -1 || url.pathname.indexOf('/api/') !== -1 || url.pathname.indexOf('vault-api') !== -1) {
    return;
  }
  event.respondWith(
    fetch(req, { cache: 'no-store' }).then(function (res) {
      if (res && res.status === 200) {
        var clone = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(req, clone);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(req);
    })
  );
});

self.addEventListener('message', function (event) {
  var data = event && event.data;
  if (data && data.type === 'SM_FORCE_PURGE_CACHE') {
    event.waitUntil(
      caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      }).then(function () {
        if (self.skipWaiting) return self.skipWaiting();
      })
    );
  }
});
