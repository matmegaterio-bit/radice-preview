/* Radice 2.0 · Service Worker offline-first (C4)
   Precache dei soli asset locali esistenti; degradazione silenziosa offline per Google Fonts.
   Registrato da index.html solo su http: / https: (mai su file://). */
"use strict";

var CACHE_NAME = "radice2-v3";
var PRECACHE_URLS = [
  "./",
  "./index.html",
  "./fonti.js",
  "./scenari.js",
  "./moduli.js",
  "./assistente.js",
  "./manifest.webmanifest",
  "./icon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./dem-entracque.png",
  "./dem-cambiano.png",
  "./dem-diano.png",
  "./dem-overview.png"
];

self.addEventListener("install", function (ev) {
  ev.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE_URLS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function (ev) {
  ev.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) {
          return caches.delete(k);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function (ev) {
  var req = ev.request;
  if (req.method !== "GET") return;

  var url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  /* Font Google: cache-first, e offline degrada senza errori bloccanti */
  if (url.origin === "https://fonts.googleapis.com" || url.origin === "https://fonts.gstatic.com") {
    ev.respondWith(
      caches.match(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        }).catch(function () {
          if (url.origin === "https://fonts.googleapis.com") {
            return new Response("", { status: 200, headers: { "Content-Type": "text/css; charset=utf-8" } });
          }
          return new Response("", { status: 504 });
        });
      })
    );
    return;
  }

  /* Asset locali (same-origin): cache-first con aggiornamento in background */
  if (url.origin === self.location.origin) {
    ev.respondWith(
      caches.match(req).then(function (cached) {
        var netFetch = fetch(req).then(function (res) {
          if (res && res.ok && res.type === "basic") {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        });

        if (cached) {
          netFetch.catch(function () {});
          return cached;
        }

        return netFetch.catch(function () {
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        });
      })
    );
  }
});
