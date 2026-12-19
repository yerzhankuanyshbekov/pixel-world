// ===== Пиксельный мир — главный цикл =====
'use strict';
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1000); last = now; T += dt;
  buttons = [];
  scene.update(dt);
  scene.draw();
  if (toast) { toast.t -= dt; ctx.font = `700 22px ${FONT}`; const w = Math.min(1000, ctx.measureText(toast.text).width + 60); rr(640 - w / 2, 560, w, 54, 14, '#ffffff', null, 3); text(toast.text, 640, 587, 22, OUT, 'center'); if (toast.t <= 0) toast = null; }
  for (const p of clicks) for (let i = buttons.length - 1; i >= 0; i--) if (inRect(p, buttons[i].r)) { SFX.click(); buttons[i].act(); break; }
  clicks = [];
  requestAnimationFrame(frame);
}
function boot() {
  document.getElementById('wait').remove();
  go('menu');
  requestAnimationFrame(frame);
}
const loaded = img => img.complete && img.naturalWidth ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; });
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});
Promise.all([loaded(imgMenu), loaded(imgLevel), document.fonts ? document.fonts.load("700 24px 'Pixelify Sans'").catch(() => {}) : 0]).then(boot);
window.__pw = { go, startLevel, get save() { return save; }, get L() { return L; } };
