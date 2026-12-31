const CACHE_NAME = "tibyara-offline-v19";
const BASE = self.registration.scope;
const PAGES = [
  "", "index.html", "theme.css", "premium.css", "premium-motion.js", "assets/soft-green-glow.css", "assets/Gemini_Generated_Image_a7f14274f51b3d89.jpeg", "ai.html", "offline.html", "account.html", "admin.html", "admin-section.html", "articles.html",
  "audio.html", "books.html", "collection.html", "dua.html",
  "khalid-reading.html", "lectures.html", "login.html", "nasheed.html",
  "quran.html", "signup.html", "tools.html", "video.html", "favicon.svg", "account-nav.js", "auth.css", "auth.js", "admin.js", "admin-section.js",
  "assets/collection.js", "assets/icons/quran.svg", "assets/icons/nasheed.svg", "assets/icons/books.svg",
  "assets/icons/dua.svg", "assets/icons/lectures.svg", "assets/icons/tools.svg", "assets/icons/collection.svg", "assets/icons/articles.svg"
].map(path => BASE + path);
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(PAGES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("tibyara-") && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) cache.put(request, response.clone());
        return response;
      } catch {
        return (await cache.match(request)) || (await cache.match(BASE + "index.html")) || (await cache.match(BASE + "offline.html"));
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, {ignoreSearch:true});
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch { return Response.error(); }
  })());
});