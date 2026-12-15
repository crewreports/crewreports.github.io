/* Transport Report - service worker (tool folder)
   Strategy: network-first, cache fallback.
   - Online  -> always serves the latest file, so your edits reach crew immediately.
   - Offline -> serves the last copy that was loaded, so the form still works
                with no signal (in a car on the M1, in a crew room with bad wifi).
   You do NOT need to touch this file when you change wording in index.html. */

const PREFIX = 'transport-report-';
const CACHE = PREFIX + 'v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  '../icon-192.png',
  '../icon-512.png',
  '../icon-maskable-512.png',
  '../apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(req)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      })
      .catch(() =>
        caches.match(req).then(hit => hit || caches.match('./index.html'))
      )
  );
});
