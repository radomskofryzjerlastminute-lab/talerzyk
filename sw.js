// Service worker aplikacji „Talerzyk”: działanie offline. Zapytania do AI zawsze idą prosto do sieci.
// Po każdej zmianie plików podbij numer wersji, żeby telefony pobrały nową wersję.
const VERSION = 'talerzyk-v2.9.1';
const PREFIX = 'talerzyk-';
const SHELL = ['./', './index.html', './app.html', './ikony.js', './produkty.js', './skladniki.js', './pamiec.js', './asystent.js', './minutek-stoi.webp', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon.svg', './qr.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION)
    .then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.protocol.startsWith('http')) return;
  // czcionki Google: z sieci, kopia na offline
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open(VERSION).then(c => fetch(e.request).then(r => { c.put(e.request, r.clone()); return r; }).catch(() => c.match(e.request))));
    return;
  }
  if (url.origin !== self.location.origin) return;
  // numer wersji – zawsze prosto z serwera
  if (url.pathname.endsWith('/version.json')) return;
  // film na stronie startowej – zwykłe pobieranie (przewijanie), bez zapisu w pamięci
  if (url.pathname.endsWith('.mp4')) return;
  // najpierw sieć (świeża wersja), offline – z pamięci podręcznej
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match(e.request.mode === 'navigate' && url.pathname.endsWith('/') ? './index.html' : './app.html')))
  );
});

// kliknięcie w przypomnienie o wodzie otwiera aplikację
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./app.html');
  }));
});
