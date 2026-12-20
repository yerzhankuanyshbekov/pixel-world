// Пиксельный мир — работа без интернета.
// Меняй VERSION при каждом обновлении игры, чтобы планшет скачал новую версию.
const VERSION = 'pixel-world-v13';
const FILES = ['./', './index.html', './core.js?v=12', './art.js?v=12', './levels.js?v=12', './screens.js?v=12', './city.js?v=12', './school.js?v=12', './newyear.js?v=12', './markers.js?v=12', './beauty.js?v=12', './rooms.js?v=12', './nyrooms.js?v=12', './holidays.js?v=12', './main.js?v=12', './menu.jpg', './level1.jpg', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // шрифт с Google: берём из кэша, в фоне обновляем
  if (url.hostname.endsWith('googleapis.com') || url.hostname.endsWith('gstatic.com')) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // свои файлы: сначала кэш (быстро и без интернета)
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
