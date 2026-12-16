const CACHE = 'leg-druk-v6-under-disken';
const FILES = [
  './src/kiosk/under-disken.js',
  './', './index.html', './src/app.js', './src/engine.js', './src/data.js', './src/styles.css',
  './public/favicon.svg', './public/manifest.webmanifest', './public/bon.webp',
  './src/kiosk/kiosk.css', './src/kiosk/ui.js', './src/kiosk/engine.js', './src/kiosk/scenarios.js', './src/kiosk/effects.js', './src/kiosk/mixer.js',
  './public/fonts/lilita-one-latin-400-normal.woff2', './public/fonts/ibm-plex-mono-latin-500-normal.woff2',
  './public/fonts/dm-sans-latin-wght-normal.woff2',
  ...[600,700,800].map(w => `./public/fonts/barlow-condensed-latin-${w}-normal.woff2`)
];
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES))));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('leg-druk-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok) { const copy = response.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match(event.request)));
});

