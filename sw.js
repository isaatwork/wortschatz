// Offline support: network first (so updates arrive), cached copy when offline.
const CACHE = 'wortschatz-v4';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png',
  'grammar.js', 'grammar.css', 'grammar/lessons-a2.js', 'grammar/lessons-2.js', 'grammar/lessons-3.js', 'grammar/lessons-4.js',
  'course/a1.txt', 'course/a2.txt', 'course/b1.txt', 'course/b2.txt', 'course/c1.txt'];

self.addEventListener('install', e => {
  // cache each file on its own so one missing file doesn't break the install
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
