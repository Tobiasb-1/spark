/* Spark service worker: keeps the whole app on the phone so it works offline. */
'use strict';
var VERSION = 'spark-0.9.0';
var FILES = ['./', 'index.html', 'app.css', 'core.js', 'gen.js', 'app.js', 'content/m0.js', 'content/m1.js', 'content/m2.js', 'content/m3.js', 'content/m4.js', 'content/m5.js', 'content/m6.js', 'content/m7.js', 'content/m8.js', 'content/m9.js', 'content/m10.js', 'content/m11.js', 'content/m12.js', 'content/m13.js', 'content/m13b.js', 'content/extras.js', 'content/sources.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(function (hit) {
    return hit || fetch(req).catch(function () { return caches.match('index.html'); });
  }));
});
