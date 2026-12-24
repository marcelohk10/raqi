const CACHE_NAME = "raqi-jogos-v1";
const GAME_FILES = [
  "./",
  "./index.html",
  "./piratinha-hacker.html",
  "./ilhas-do-glitch.html",
  "./hacker-dos-ceus.html",
  "./game-navigation.css",
  "./vendor/three.min.js",
  "./vendor/tailwind.js",
  "./assets/raqi-oficial.png",
  "./manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(GAME_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    Promise.all([
      caches.keys().then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )),
      self.clients.claim()
    ])
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  if (new URL(event.request.url).origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
