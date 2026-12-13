/* ITI MASTER - service worker (offline + faster repeat opens)
   Increment VERSION whenever the app shell changes so devices discard old cached files. */
const VERSION = "v19";
const SHELL = "iti-master-shell-" + VERSION;
const LIB = "iti-master-lib-" + VERSION;
const SHELL_FILES = ["./", "./index.html", "./manifest.json?v=19", "./iti-copa-icon.svg", "./iti_copa_master_icon_192.png", "./iti_copa_master_icon_512.png"];
self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(SHELL)
      .then(c => Promise.allSettled(SHELL_FILES.map(f => c.add(f))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== LIB).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Never intercept Firebase database / login calls: they must always be live.
  if (/firestore\.googleapis\.com|identitytoolkit|securetoken/.test(url.hostname + url.pathname)) return;
  // Firebase SDK files: keep a copy so the app can open offline.
  if (url.hostname === "www.gstatic.com") {
    e.respondWith(
      caches.open(LIB).then(async cache => {
        const hit = await cache.match(req);
        const net = fetch(req).then(r => { if (r.ok) cache.put(req, r.clone()); return r; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }
  if (url.origin !== location.origin) return;
  // App page: network first (updates show immediately), cache only as offline fallback.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(r => { const copy = r.clone(); caches.open(SHELL).then(c => c.put("./index.html", copy)); return r; })
        .catch(() => caches.match("./index.html").then(r => r || caches.match("./")))
    );
    return;
  }
  // Other own files (icons, manifest): network first, cache fallback.
  e.respondWith(
    fetch(req)
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(SHELL).then(c => c.put(req, copy)); } return r; })
      .catch(() => caches.match(req))
  );
});
