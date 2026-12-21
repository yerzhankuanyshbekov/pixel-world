// ===== Пиксельный мир — главный цикл =====
'use strict';
let last = performance.now();
let crashed = false;
function frame(now) {
  requestAnimationFrame(frame); // следующий кадр планируется сразу: ошибка не остановит игру
  tick(now);
}
// один кадр игры: обновить, нарисовать, обработать нажатия
function tick(now) {
  const dt = Math.min(0.033, (now - last) / 1000); last = now; T += dt;
  buttons = [];
  try {
    if (crashed) drawCrash(); else { scene.update(dt); scene.draw(); }
    if (toast) { toast.t -= dt; ctx.font = `700 22px ${FONT}`; const w = Math.min(1000, ctx.measureText(toast.text).width + 60); rr(640 - w / 2, 560, w, 54, 14, '#ffffff', null, 3); text(toast.text, 640, 587, 22, OUT, 'center'); if (toast.t <= 0) toast = null; }
    // за один кадр срабатывает не больше одной кнопки (защита от двойного касания)
    outer: for (const p of clicks) for (let i = buttons.length - 1; i >= 0; i--) if (inRect(p, buttons[i].r)) { SFX.click(); buttons[i].act(); break outer; }
  } catch (e) { console.error(e); crashed = true; toast = null; }
  clicks = [];
}
// экран «Ой!» вместо зависшей картинки
function drawCrash() {
  ctx.fillStyle = OUT; ctx.fillRect(0, 0, W, H);
  panel(340, 200, 600, 320);
  text('Ой! Что-то сломалось', 640, 270, 36, '#ffd23f', 'center', 700, OUT);
  text('Не страшно — твой прогресс сохранён.', 640, 330, 22, '#ffffff', 'center');
  button('В меню', 490, 400, 300, 64, () => { crashed = false; pointers.clear(); try { go('menu'); } catch (e) { console.error(e); crashed = true; } }, 'purple', 28);
}
function boot() {
  document.getElementById('wait').remove();
  go(save.introSeen ? 'menu' : 'intro'); // вступление — при первом запуске новой игры
  requestAnimationFrame(frame);
}
const loaded = img => img.complete && img.naturalWidth ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
Promise.all([loaded(imgMenu), loaded(imgLevel), document.fonts ? document.fonts.load("700 24px 'Pixelify Sans'").catch(() => {}) : 0]).then(boot);
window.__pw = { go, startLevel, get save() { return save; }, get L() { return L; },
  // для проверочной страницы tests/ (только на компьютере): доступ к сценам и их состоянию
  get scene() { return sceneName; }, get crashed() { return crashed; }, set crashed(v) { crashed = v; }, get buttons() { return buttons; },
  get IN() { return IN; }, get CS() { return CS; }, get RS() { return RS; }, get BS() { return BS; }, get MG() { return MG; },
  SCENES, ROOMS, BUILDINGS, DIFFS, girlCache, setColTab: i => { colTab = i; }, setSettings: v => { settingsOpen = v; } };
