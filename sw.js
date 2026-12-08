const CACHE_NAME = "legacy-voxhelp-v52";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./app.js",
    "./manifest.json",
    "./icon-192.png",
    "./icon-512.png"
];

self.addEventListener("install", function(event) {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.addAll(
                    FILES_TO_CACHE.map(function(url) {
                        return new Request(url, {
                            cache: "reload"
                        });
                    })
                );
            })
            .then(function() {
                return self.skipWaiting();
            })
    );

});

self.addEventListener("activate", function(event) {

    event.waitUntil(self.clients.claim());

});

self.addEventListener("fetch", function(event) {

    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches.open(CACHE_NAME)
            .then(function(cache) {
                return cache.match(event.request);
            })
            .then(function(cachedResponse) {
                return cachedResponse || fetch(event.request);
            })
    );

});