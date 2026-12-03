// Unterrichtsbildschirm – Offline-Speicher. Bei Änderungen an den Dateien VERSION erhöhen.
const VERSION = 'unterrichtsbildschirm-v25';
const FILES = ['./', './index.html', './manifest.webmanifest', './qrcode.js', './pdfjs/pdf.min.mjs', './pdfjs/pdf.worker.min.mjs', './lib/pdf-lib.min.js', './lib/html-to-image.js', './sounds/applaus.mp3', './sounds/schade.mp3', './sounds/tusch.mp3', './sounds/richtig.mp3', './sounds/falsch.mp3', './sounds/trommel.mp3', './sounds/spannung.mp3', './sounds/gong.mp3', './fonts/andika-latin-400-normal.woff2', './fonts/andika-latin-700-normal.woff2', './fonts/atkinson-hyperlegible-latin-400-normal.woff2', './fonts/atkinson-hyperlegible-latin-700-normal.woff2', './fonts/caveat-latin-400-normal.woff2', './fonts/caveat-latin-700-normal.woff2', './fonts/courier-prime-latin-400-normal.woff2', './fonts/courier-prime-latin-700-normal.woff2', './fonts/merriweather-latin-400-normal.woff2', './fonts/merriweather-latin-700-normal.woff2', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Erst Netz (immer neueste Version), ohne Internet aus dem Speicher.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
