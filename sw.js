// Straatwijs: offline werken. Verhoog VERSIE bij elke nieuwe editie van de app.
const VERSIE = 'fw-2026-100';
const BESTANDEN = ['./', './index.html', './manifest.webmanifest', './privacy.html', './voorwaarden.html',
  './fonts/manrope-latin.woff2', './fonts/manrope-latin-ext.woff2',
  './js/drie.js', './js/voertuig.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png',
  // borden
  './img/borden/A1.svg', './img/borden/A2.svg', './img/borden/A3.svg', './img/borden/A4.svg', './img/borden/A5.svg', './img/borden/B1.svg', './img/borden/B2.svg', './img/borden/B3.svg', './img/borden/B4.svg', './img/borden/B5.svg', './img/borden/B6.svg', './img/borden/B7.svg', './img/borden/C1.svg', './img/borden/C10.svg', './img/borden/C11.svg', './img/borden/C12.svg', './img/borden/C13.svg', './img/borden/C14.svg', './img/borden/C15.svg', './img/borden/C16.svg', './img/borden/C17.svg', './img/borden/C18.svg', './img/borden/C19.svg', './img/borden/C2.svg', './img/borden/C20.svg', './img/borden/C21.svg', './img/borden/C22.svg', './img/borden/C22e.svg', './img/borden/C22f.svg', './img/borden/C3.svg', './img/borden/C4.svg', './img/borden/C5.svg', './img/borden/C6.svg', './img/borden/C7.svg', './img/borden/C7a.svg', './img/borden/C7b.svg', './img/borden/C8.svg', './img/borden/C9.svg', './img/borden/D1.svg', './img/borden/D2.svg', './img/borden/D3.svg', './img/borden/D4.svg', './img/borden/D5.svg', './img/borden/D6.svg', './img/borden/D7.svg', './img/borden/E1.svg', './img/borden/E10.svg', './img/borden/E11.svg', './img/borden/E12.svg', './img/borden/E13.svg', './img/borden/E2.svg', './img/borden/E3.svg', './img/borden/E4.svg', './img/borden/E5.svg', './img/borden/E6.svg', './img/borden/E7.svg', './img/borden/E8.svg', './img/borden/E9.svg', './img/borden/F1.svg', './img/borden/F10.svg', './img/borden/F11.svg', './img/borden/F12.svg', './img/borden/F13.svg', './img/borden/F14.svg', './img/borden/F15.svg', './img/borden/F16.svg', './img/borden/F17.svg', './img/borden/F18.svg', './img/borden/F19.svg', './img/borden/F2.svg', './img/borden/F20.svg', './img/borden/F21.svg', './img/borden/F22.svg', './img/borden/F3.svg', './img/borden/F4.svg', './img/borden/F5.svg', './img/borden/F6.svg', './img/borden/F7.svg', './img/borden/F8.svg', './img/borden/F9.svg', './img/borden/G1.svg', './img/borden/G10.svg', './img/borden/G11.svg', './img/borden/G12.svg', './img/borden/G12a.svg', './img/borden/G12b.svg', './img/borden/G13.svg', './img/borden/G14.svg', './img/borden/G2.svg', './img/borden/G3.svg', './img/borden/G4.svg', './img/borden/G5.svg', './img/borden/G6.svg', './img/borden/G7.svg', './img/borden/G8.svg', './img/borden/G9.svg', './img/borden/H1.svg', './img/borden/H2.svg', './img/borden/J1.svg', './img/borden/J10.svg', './img/borden/J11.svg', './img/borden/J12.svg', './img/borden/J13.svg', './img/borden/J14.svg', './img/borden/J15.svg', './img/borden/J16.svg', './img/borden/J17.svg', './img/borden/J18.svg', './img/borden/J19.svg', './img/borden/J2.svg', './img/borden/J20.svg', './img/borden/J21.svg', './img/borden/J22.svg', './img/borden/J23.svg', './img/borden/J24.svg', './img/borden/J25.svg', './img/borden/J26.svg', './img/borden/J27.svg', './img/borden/J28.svg', './img/borden/J29.svg', './img/borden/J3.svg', './img/borden/J30.svg', './img/borden/J31.svg', './img/borden/J32.svg', './img/borden/J33.svg', './img/borden/J34.svg', './img/borden/J35.svg', './img/borden/J36.svg', './img/borden/J37.svg', './img/borden/J38.svg', './img/borden/J39.svg', './img/borden/J4.svg', './img/borden/J5.svg', './img/borden/J6.svg', './img/borden/J7.svg', './img/borden/J8.svg', './img/borden/J9.svg', './img/borden/K1.svg', './img/borden/K10.svg', './img/borden/K11.svg', './img/borden/K12.svg', './img/borden/K13.svg', './img/borden/K14.svg', './img/borden/K2.svg', './img/borden/K3.svg', './img/borden/K4.svg', './img/borden/K5.svg', './img/borden/K6.svg', './img/borden/K7.svg', './img/borden/K8.svg', './img/borden/K9.svg', './img/borden/L1.svg', './img/borden/L10.svg', './img/borden/L11.svg', './img/borden/L12.svg', './img/borden/L13.svg', './img/borden/L14.svg', './img/borden/L15.svg', './img/borden/L16.svg', './img/borden/L17.svg', './img/borden/L18.svg', './img/borden/L19.svg', './img/borden/L2.svg', './img/borden/L20.svg', './img/borden/L21.svg', './img/borden/L3a.svg', './img/borden/L3b.svg', './img/borden/L3c.svg', './img/borden/L4.svg', './img/borden/L5.svg', './img/borden/L6.svg', './img/borden/L7.svg', './img/borden/L8.svg', './img/borden/L9.svg',
  // drugs
  './img/drugs/coke.jpg', './img/drugs/crack.jpg', './img/drugs/fenta.jpg', './img/drugs/hasj.jpg', './img/drugs/hero.jpg', './img/drugs/keta.jpg', './img/drugs/lachgas.jpg', './img/drugs/lsd.jpg', './img/drugs/mdma.jpg', './img/drugs/meth.jpg', './img/drugs/mmc.jpg', './img/drugs/paddo.jpg', './img/drugs/plant.jpg', './img/drugs/speed.jpg', './img/drugs/tank.jpg', './img/drugs/wiet.jpg', './img/drugs/xtc.jpg',
  // wapens
  './img/wapens/alarm.jpg', './img/wapens/auto.jpg', './img/wapens/ballist.jpg', './img/wapens/boks.jpg', './img/wapens/demper.jpg', './img/wapens/dolk.jpg', './img/wapens/geweer.jpg', './img/wapens/granaat.jpg', './img/wapens/kata.jpg', './img/wapens/knuppel.jpg', './img/wapens/kruis.jpg', './img/wapens/lucht.jpg', './img/wapens/nep.jpg', './img/wapens/pepper.jpg', './img/wapens/pijl.jpg', './img/wapens/pistool.jpg', './img/wapens/ploert.jpg', './img/wapens/ster.jpg', './img/wapens/stiletto.jpg', './img/wapens/stok.jpg', './img/wapens/stokw.jpg', './img/wapens/taser.jpg', './img/wapens/valmes.jpg', './img/wapens/vlinder.jpg', './img/wapens/werpmes.jpg', './img/wapens/wurg.jpg', './img/wapens/zakmes.jpg', './img/wapens/zwaard.jpg'];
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
