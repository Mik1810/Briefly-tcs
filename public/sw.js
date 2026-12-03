// Service worker di Briefly.tcs (2026-12-03). Scopo: app installabile e lettura offline delle pagine già aperte,
// senza mai mostrare un briefing vecchio quando c'è rete (anche dopo una ripubblicazione).
// - Pagine: sempre dalla rete; la copia in cache serve solo senza connessione.
// - File con hash nel nome (/_astro/: CSS e font KaTeX): dalla cache, perché il contenuto non cambia mai.
// - Altri file (icone, manifest): dalla rete, cache come riserva.
// Cambiare VERSION svuota le cache delle versioni precedenti all'attivazione.

const VERSION = 'v1';
const PAGES = `briefly-pages-${VERSION}`;
const ASSETS = `briefly-assets-${VERSION}`;
const MAX_PAGES = 60;
const OFFLINE_HTML =
  '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
  '<title>Offline · Briefly.tcs</title><body style="font-family: Georgia, serif; background: #f7f5f0; color: #20201e; max-width: 34rem; margin: 3rem auto; padding: 0 1rem">' +
  '<h1>You are offline</h1><p>This page has not been opened on this device yet, so it is not available offline. ' +
  'Briefings you have already read can still be opened.</p><p><a href="/" style="color: #7a263a">Home</a></p></body></html>';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(PAGES).then((cache) => cache.add('/')).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== PAGES && key !== ASSETS).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

async function trimPages() {
  const cache = await caches.open(PAGES);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_PAGES)).map((key) => cache.delete(key)));
}

async function networkFirst(request, cacheName) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
      if (cacheName === PAGES) await trimPages();
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request, { ignoreSearch: cacheName === PAGES });
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return new Response(OFFLINE_HTML, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    throw error;
  }
}

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) {
    const cache = await caches.open(ASSETS);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, PAGES));
  } else if (url.pathname.startsWith('/_astro/')) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(networkFirst(request, ASSETS));
  }
});
