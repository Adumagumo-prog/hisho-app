// オフライン対応：通信できる時は最新版を使い、できない時は保存した版を使う
self.addEventListener("install", e => { e.waitUntil(caches.open("hisho").then(c => c.addAll(["./","icon.png"]))); self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache:"no-cache" }).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open("hisho").then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch:true })));
});
