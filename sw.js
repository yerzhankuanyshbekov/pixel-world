// Пиксельный мир — работа без интернета.
// Меняй VERSION при каждом обновлении игры, чтобы планшет скачал новую версию.
const VERSION = 'pixel-world-v18';
const FILES = ['./', './index.html', './core.js?v=17', './art.js?v=17', './levels.js?v=17', './screens.js?v=17', './city.js?v=17', './school.js?v=17', './newyear.js?v=17', './markers.js?v=17', './beauty.js?v=17', './rooms.js?v=17', './nyrooms.js?v=17', './holidays.js?v=17', './street.js?v=17', './intro.js?v=17', './local.js?v=17', './main.js?v=17', './fonts/pixelify-cyrillic.woff2', './fonts/pixelify-latin-ext.woff2', './fonts/pixelify-latin.woff2', './menu.jpg', './level1.jpg', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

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
