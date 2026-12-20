// Пиксельный мир — работа без интернета.
// Меняй VERSION при каждом обновлении игры, чтобы планшет скачал новую версию.
const VERSION = 'pixel-world-v17';
const FILES = ['./', './index.html', './core.js?v=16', './art.js?v=16', './levels.js?v=16', './screens.js?v=16', './city.js?v=16', './school.js?v=16', './newyear.js?v=16', './markers.js?v=16', './beauty.js?v=16', './rooms.js?v=16', './nyrooms.js?v=16', './holidays.js?v=16', './street.js?v=16', './intro.js?v=16', './main.js?v=16', './menu.jpg', './level1.jpg', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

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
  const save = r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; };
  // сама страница: сначала сеть, чтобы обновление было видно сразу; без интернета — из кэша
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) {
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./'))));
    return;
  }
  // файлы игры: точное совпадение с номером версии из кэша, иначе сеть; без интернета — любая сохранённая копия
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(save).catch(() => caches.match(req, { ignoreSearch: true }))));
});
