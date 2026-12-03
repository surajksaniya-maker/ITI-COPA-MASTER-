
const CACHE_PREFIX = "iti-copa-master-";
const CACHE_NAME = `${CACHE_PREFIX}v1.2.0`;

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./iti_copa_master_icon_192.png",
  "./iti_copa_master_icon_512.png"
];

const STATIC_EXT = /\.(css|js|mjs|json|png|jpg|jpeg|webp|svg|ico|woff2?)$/i;

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    await Promise.allSettled(APP_FILES.map(async file => {
      const url = new URL(file, self.registration.scope);
      const response = await fetch(url, { cache: "reload" });
      if (response.ok) await cache.put(url.href, response);
    }));

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map(key => caches.delete(key)));

    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;
  if (request.headers.has("authorization")) return;

  if (/\/(api|auth|firebase|token)(\/|$)/i.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);

        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(
            new URL("./index.html", self.registration.scope).href,
            response.clone()
          );
        }

        return response;
      } catch {
        return (await caches.match(request)) ||
          (await caches.match(
            new URL("./index.html", self.registration.scope).href
          )) || Response.error();
      }
    })());

    return;
  }

  if (!STATIC_EXT.test(url.pathname)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);

    const update = fetch(request).then(async response => {
      if (response.ok && response.type === "basic") {
        const control = response.headers.get("Cache-Control") || "";

        if (!/no-store/i.test(control)) {
          await cache.put(request, response.clone());
        }
      }
      return response;
    });

    if (cached) {
      event.waitUntil(update.then(() => undefined).catch(() => undefined));
      return cached;
    }

    try {
      return await update;
    } catch {
      return Response.error();
    }
  })());
});
