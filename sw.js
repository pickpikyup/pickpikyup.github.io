/* ===========================================================
 * sw.js — offline support for the blog
 * ===========================================================
 * Pages, CSS and JS: network first, so a new version shows up on the first visit
 * after it is published; the cached copy is only used when the network is down.
 * Images and fonts: served from cache at once and refreshed in the background.
 * Bump VERSION to drop every old cache.
 * ========================================================== */

const VERSION = 'v2';
const PRECACHE = 'precache-' + VERSION;
const RUNTIME = 'runtime-' + VERSION;
const OFFLINE_URL = '/offline.html';
const MAX_RUNTIME_ENTRIES = 200;

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(PRECACHE)
      .then(cache => cache.add(OFFLINE_URL))
      .catch(() => { /* offline page is optional */ })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key !== PRECACHE && key !== RUNTIME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

const isNavigation = req => req.mode === 'navigate';
const isCode = url => /\.(css|js|json|xml|html)$/.test(url.pathname) || url.pathname.endsWith('/');

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_RUNTIME_ENTRIES; i++) await cache.delete(keys[i]);
}

async function networkFirst(req) {
  const cache = await caches.open(RUNTIME);
  try {
    const resp = await fetch(req);
    if (resp.ok) { cache.put(req, resp.clone()); trim(cache); }
    return resp;
  } catch (err) {
    const cached = await cache.match(req);
    if (cached) return cached;
    if (isNavigation(req)) return caches.match(OFFLINE_URL);
    throw err;
  }
}

// cached copy right away, refreshed in the background (so a replaced image shows on the next visit)
async function staleWhileRevalidate(event, req) {
  const cache = await caches.open(RUNTIME);
  const cached = await cache.match(req);
  const update = fetch(req).then(resp => {
    if (resp.ok) { cache.put(req, resp.clone()); trim(cache); }
    return resp;
  });
  if (cached) { event.waitUntil(update.catch(() => {})); return cached; }
  return update;
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // leave CDNs and analytics to the browser
  event.respondWith(isNavigation(req) || isCode(url) ? networkFirst(req) : staleWhileRevalidate(event, req));
});
