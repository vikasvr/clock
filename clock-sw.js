/* Flip Clock offline cache.
 *
 * Bump CACHE whenever index.html, this file, the manifest or an icon changes:
 * the new name makes the old cache get deleted on activate. The clock page is
 * fetched network-first so a redeploy is visible immediately when online;
 * everything else is cache-first and tiny.
 *
 * Paths are relative to this script, so the same files work at a domain root
 * (https://clock.example/) or under a subdirectory (GitHub Pages project URL).
 */
var CACHE = 'flip-clock-v12';
var FILES = [
  './',
  './index.html',
  './clock.webmanifest',
  './clock-icon.svg',
  './clock-icon-192.png',
  './clock-icon-512.png',
  './clock-icon-180.png',
  './sunlit-table.svg',
  './forest-glade.svg',
  './mountain-hut.svg',
  './rainy-cafe.svg',
  './river-pier.svg',
  './starlit-balcony.svg',
  './sakura-dusk.svg',
  './retro-racer.svg'
];

var BASE_PATH = new URL('./', self.location).pathname;
var PAGE_PATHS = [BASE_PATH, new URL('./index.html', self.location).pathname];
if (BASE_PATH !== '/') PAGE_PATHS.push(BASE_PATH.replace(/\/$/, ''));
var FILE_URLS = FILES.map(function (file) {
  return new URL(file, self.location).href;
});

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (key) {
          return key.indexOf('flip-clock-') === 0 && key !== CACHE;
        }).map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

function remember(request, response) {
  if (response && response.ok && response.type === 'basic') {
    var copy = response.clone();
    caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
  }
}

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navigations to the clock: fresh page when online, cached copy otherwise.
  if (PAGE_PATHS.indexOf(url.pathname) >= 0) {
    event.respondWith(
      fetch(request)
        .then(function (response) { remember(request, response); return response; })
        .catch(function () {
          return caches.match(request).then(function (hit) {
            return hit || caches.match(new URL('./', self.location).href);
          });
        })
    );
    return;
  }

  if (FILE_URLS.indexOf(request.url) < 0) return;

  event.respondWith(
    caches.match(request).then(function (hit) {
      if (hit) return hit;
      return fetch(request).then(function (response) {
        remember(request, response);
        return response;
      });
    })
  );
});
