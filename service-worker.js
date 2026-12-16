importScripts("./version.js");
const CACHE_NAME = "korean-chingu-v" + APP_VERSION;
const scope = self.registration.scope;
const files = new Set(APP_FILES.map(path => new URL(path, scope).href));

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then(cache => cache.addAll([...files].map(url => new Request(url, {cache: "reload"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => /^korean-chingu-v[0-9]+$/.test(key) && key !== CACHE_NAME)
    .map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  const url = new URL(request.url);
  if (url.href.split("?")[0] === scope || request.mode === "navigate" && url.pathname.endsWith("/index.html")) {
    url.href = new URL("index.html", scope).href;
  }
  url.search = "";
  if (!files.has(url.href)) return;
  event.respondWith(caches.open(CACHE_NAME).then(async cache => (await cache.match(url.href)) || fetch(request)));
});
