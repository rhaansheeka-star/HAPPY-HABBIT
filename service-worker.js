const CACHE_NAME = "happy-habit-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./icon.svg",
  "./logo.svg",
  "./manifest.webmanifest",
];
const SHELL_PATHS = new Set(
  APP_SHELL.map((path) => new URL(path, self.location).pathname),
);

async function cacheResponse(request, response) {
  if (!response.ok) return;
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response);
  } catch (error) {
    console.error("Happy Habit could not update its offline cache.", error);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("happy-habit-") && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName)),
      ),
    ),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          await cacheResponse("./index.html", response.clone());
          return response;
        })
        .catch(async () => {
          const cachedPage = await caches.match(request);
          return cachedPage || caches.match("./index.html");
        }),
    );
    return;
  }

  if (!SHELL_PATHS.has(url.pathname)) return;

  const networkPromise = fetch(request)
    .then(async (response) => {
      await cacheResponse(request, response.clone());
      return response;
    })
    .catch(() => null);
  event.waitUntil(networkPromise.then(() => undefined));

  event.respondWith(
    (async () => {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) return cachedResponse;
      return (await networkPromise) || Response.error();
    })(),
  );
});
