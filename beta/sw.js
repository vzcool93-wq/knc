// Офлайн-кэш приложения «Маршрут». Данные клиентов сюда не попадают — они в памяти телефона.
const CACHE = "route-v1";
const FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("route-") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Сначала сеть (чтобы обновления приходили), без сети — из кэша
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin || !e.request.url.includes("/beta/")) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
