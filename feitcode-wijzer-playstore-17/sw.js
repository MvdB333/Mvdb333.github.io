// Feitcode Wijzer: offline werken. Verhoog VERSIE bij elke nieuwe editie van de app.
const VERSIE = 'fw-2026-22';
const BESTANDEN = ['./', './index.html', './manifest.webmanifest', './privacy.html', './voorwaarden.html',
  './fonts/manrope-latin.woff2', './fonts/manrope-latin-ext.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSIE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Andere sites (zoals de RDW bij kenteken opzoeken): nooit uit de cache, altijd live
  if (url.origin !== self.location.origin) return;
  // Pagina: eerst netwerk (nieuwste versie), anders uit de cache
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(VERSIE).then(c => c.put('./index.html', k)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Overige bestanden en lettertypes: eerst cache, anders netwerk (en bewaren)
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(VERSIE).then(c => c.put(e.request, k)); }
    return r;
  }).catch(() => hit)));
});
