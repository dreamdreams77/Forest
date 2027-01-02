/* Keeps a copy of the game on the device, so it opens at once and plays with no signal.
   Every file here is answered from the copy first, then checked against the site in the background.
   A new version is therefore picked up by itself and shows the next time the game is opened.
   Nothing in this file needs changing when index.html does. */
const PREFIX = "roaring-pines-", CACHE = PREFIX + "1";
const PAGE = "./";
const FILES = [PAGE, "manifest.json", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
const full = f => new URL(f, self.registration.scope).href;

self.addEventListener("install", ev => {
  ev.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(full(f), { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

/* other projects can share this address, so only this game's old copies are cleared */
self.addEventListener("activate", ev => {
  ev.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* the stored name for a request, or "" when it is not one of the game's files. Challenge links
   and the self test are the same page with something after the question mark. */
function keyFor(req) {
  if (req.method !== "GET") return "";
  const u = new URL(req.url), at = u.origin + u.pathname;
  if (at === full(PAGE) || at === full("index.html")) return full(PAGE);
  return FILES.some(f => full(f) === at) ? at : "";
}

async function refresh(key) {
  const res = await fetch(key, { cache: "no-cache" });
  if (res.ok && !res.redirected) await (await caches.open(CACHE)).put(key, res.clone());
  return res;
}

self.addEventListener("fetch", ev => {
  const key = keyFor(ev.request);
  if (!key) return;
  const fresh = refresh(key);
  ev.waitUntil(fresh.catch(() => { /* no signal: the copy is enough */ }));
  ev.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
