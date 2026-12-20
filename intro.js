// ===== Пиксельный мир — вступление: утро → игровая приставка → заставка на телевизоре → портал → игровой мир =====
'use strict';
// обычная комната героя (ещё не игровой мир)
function drawIntroRoom(P) {
  P.rect(0, 0, 320, 147, '#dfe4ff'); for (let x = 0; x < 320; x += 16) P.rect(x, 0, 8, 147, '#d4daf8'); P.rect(0, 0, 320, 6, '#b8c0f0'); P.rect(0, 140, 320, 7, '#ffffff');
  P.rect(38, 28, 54, 49, '#ffffff'); P.rect(40, 30, 50, 45, '#ffd6a0'); P.rect(40, 30, 50, 15, '#ffb8c8'); P.rect(64, 30, 2, 45, '#ffffff'); P.rect(40, 52, 50, 2, '#ffffff');
  P.rect(32, 26, 8, 54, '#9a7ae8'); P.rect(90, 26, 8, 54, '#9a7ae8'); P.rect(30, 24, 70, 3, '#6a4ab8');
  P.rect(0, 147, 320, 33, '#c98e5a'); P.rect(0, 147, 320, 1, '#e0a870'); for (let x = 0; x < 320; x += 24) P.rect(x, 148, 1, 32, '#a8703e'); for (let y = 155; y < 180; y += 8) P.rect(0, y, 320, 1, '#b87e4a');
  // кровать
  P.rect(8, 100, 6, 47, '#6a4422'); P.rect(10, 116, 80, 16, '#8a5226'); P.rect(12, 112, 76, 8, '#ffffff'); P.rect(14, 108, 16, 8, '#ffffff'); P.rect(12, 132, 3, 15, '#6a4422'); P.rect(85, 132, 3, 15, '#6a4422');
  // тумбочка с будильником
  P.rect(94, 124, 18, 23, '#a86e3e'); P.rect(96, 130, 14, 6, '#c98e5a'); P.circle(103, 118, 5, '#ff5c5c'); P.circle(103, 118, 3, '#ffffff'); P.px(103, 117, OUT); P.px(104, 118, OUT);
  // полка с игрушками и плакат
  P.rect(130, 50, 46, 3, '#8a5226'); P.rect(134, 40, 8, 10, '#ff8cc6'); P.rect(148, 42, 10, 8, '#5ab8ff'); P.rect(164, 38, 8, 12, '#ffe066');
  P.rect(128, 70, 40, 30, '#ffffff'); P.rect(130, 72, 36, 26, '#c8f0d0'); P.circle(148, 84, 7, '#ffd23f');
  // тумба, телевизор и игровая приставка
  P.rect(194, 126, 82, 21, '#6a4422'); P.rect(198, 130, 34, 14, '#8a5226'); P.rect(238, 130, 34, 14, '#8a5226');
  P.rect(196, 78, 78, 46, OUT); P.rect(200, 82, 70, 40, '#2a2a3a'); P.rect(232, 124, 6, 3, OUT);
  P.rect(204, 133, 26, 5, '#f0f0f8'); P.rect(204, 133, 26, 1, '#ffffff'); P.rect(204, 138, 26, 1, '#9aa6c8');
  P.ellipse(150, 164, 60, 8, '#9a7ae8'); P.ellipse(150, 164, 50, 6, '#c4b0ff');
}
const PAD_ROWS = ['.KKKKKKKKKK.', 'KGGGGGGGGGGK', 'KGKGGGGGRGGK', 'KKKKGGGGGBGK', 'KGKGGGGYGGGK', 'KGGKKKKKKGGK', '.KK......KK.'];
const INTRO_PAD = sprite(PAD_ROWS, { K: OUT, G: '#e8e8f0', R: '#ff5c5c', B: '#5ab8ff', Y: '#7ad86e' }, 4);
const TV = { x: 800, y: 328, w: 280, h: 160, cx: 940, cy: 408 };
const INTRO_STEPS = [4.5, 9, 12.5, 15.5, 18.5]; // начало этапов 2–6
let IN = null;
function introPerson() {
  const p = { hair: HAIRS[save.look.hair] ? HAIRS[save.look.hair][0] : HAIRS[0][0], shirt: isBoy() ? '#9ad0ff' : '#ffc2e0', pants: isBoy() ? '#6aa0e0' : '#ff9ec8', long: !isBoy() && save.look.style !== 'short', shoes: '#ffffff' };
  return personSprite(p, 8);
}
function introDone() { save.introSeen = true; persist(); go('menu'); }
SCENES.intro = {
  enter() {
    if (!bgCache.introRoom) bgCache.introRoom = makeBg(drawIntroRoom);
    if (!bgCache.city) bgCache.city = makeBg(drawCity, CITY_BGW);
    IN = { t: 0, sfx: {}, parts: [] };
  },
  update(dt) {
    IN.t += dt; const t = IN.t;
    const once = (k, at, f) => { if (t >= at && !IN.sfx[k]) { IN.sfx[k] = true; f(); } };
    once('alarm', 1.2, () => [1200, 0, 1200, 0, 1200].forEach((f, i) => f && beep(f, f, 0.08, 'square', 0.05, i * 0.12)));
    once('on', 7.8, () => beep(440, 880, 0.2, 'sine', 0.06));
    once('title', 9, () => SFX.star());
    once('portal', 12.5, () => SFX.magic());
    once('jump', 15.5, () => SFX.jump());
    once('land', 19.6, () => SFX.win());
    if (t > 18.5 && t < 20 && Math.random() < 0.6) IN.parts.push({ x: 820 + rnd(-60, 60), y: rnd(100, 500), vy: rnd(40, 120), t: 1.2, c: pick(['#ffd23f', '#ff8cc6', '#bff3ff', '#ffffff']) });
    for (const p of IN.parts) { p.y += p.vy * dt; p.t -= dt; } IN.parts = IN.parts.filter(p => p.t > 0);
    if (t > 18.5) music(dt, 'menu');
  },
  draw() {
    const t = IN.t, step = t < 4.5 ? 1 : t < 9 ? 2 : t < 12.5 ? 3 : t < 15.5 ? 4 : t < 18.5 ? 5 : 6;
    if (step < 6) {
      // камера приближается к телевизору на 5-м этапе
      const z = step === 5 ? 1 + Math.pow(clamp((t - 15.5) / 3, 0, 1), 2) * 3 : 1;
      ctx.save(); ctx.translate(TV.cx, TV.cy); ctx.scale(z, z); ctx.translate(-TV.cx, -TV.cy);
      ctx.drawImage(bgCache.introRoom, 0, 0, W, H);
      // солнце встаёт в окне
      ctx.save(); ctx.beginPath(); ctx.rect(160, 120, 200, 180); ctx.clip(); const sy = 300 - clamp(t / 4, 0, 1) * 120; ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.arc(300, sy, 30, 0, 6.29); ctx.fill(); ctx.restore();
      // экран телевизора
      if (t >= 8.2) drawTvScreen(t, step);
      // человек
      const im = introPerson();
      if (t < 3) {
        ctx.save(); ctx.translate(210, 448); ctx.rotate(-Math.PI / 2); ctx.drawImage(im.r, -im.r.width / 2, -im.r.height / 2); ctx.restore();
        ctx.fillStyle = OUT; ctx.fillRect(176, 440, 182, 48); ctx.fillStyle = '#7ad0ff'; ctx.fillRect(180, 444, 174, 40); ctx.fillStyle = '#bfe3ff'; for (let x = 186; x < 350; x += 24) ctx.fillRect(x, 444, 10, 40);
        if (t > 1.2 && t < 2.8) { rr(330, 330, 200, 50, 12, '#ffffff', null, 3); text('Дзинь-дзинь!', 430, 355, 24, '#e8302c', 'center'); }
      } else if (step < 5 || t < 16.6) {
        const walkT = clamp((t - 4.8) / 2.2, 0, 1), x = step === 1 ? 420 : 420 + walkT * 330 + (step === 5 ? (t - 15.5) * 120 : 0);
        const bob = (step === 2 && walkT > 0 && walkT < 1) || step === 5 ? Math.abs(Math.sin(t * 9)) * 6 : 0;
        const fade = step === 5 ? clamp(1 - (t - 15.5) / 1.1, 0, 1) : 1;
        ctx.globalAlpha = fade; ctx.drawImage(im.r, Math.round(x - im.r.width / 2), FLOOR - im.r.height - bob);
        if (t >= 7) ctx.drawImage(INTRO_PAD, Math.round(x + 18), FLOOR - 92 - bob);
        ctx.globalAlpha = 1;
      }
      if (t >= 7.8) { ctx.fillStyle = '#5ab8ff'; ctx.fillRect(904, 536, 8, 4); }
      // утро: комната светлеет
      if (t < 2.5) { ctx.fillStyle = `rgba(20, 14, 50, ${(0.7 * (1 - t / 2.5)).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
      ctx.restore();
      // плавный белый свет при переходе через экран (без мигания)
      if (step === 5) { const a = clamp((t - 17) / 1.5, 0, 1); ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
    } else {
      // 6. игровой мир: герой появляется на улице Пиксельного мира
      ctx.drawImage(bgCache.city, 0, 0, 320, 180, 0, 0, W, H);
      const k = clamp((t - 18.5) / 1.1, 0, 1), y = -40 + (FLOOR + 40) * (1 - (1 - k) * (1 - k));
      for (const p of IN.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
      drawGirl(820, y, 1, k < 1 ? 'jump' : 'idle', false, save.look, save.fairy, false);
      const a = clamp(1 - (t - 18.5) / 1, 0, 1); if (a > 0) { ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
      if (t > 19.8) { plaque('Пиксельный мир', (isBoy() ? 'Ты попал' : 'Ты попала') + ' внутрь игры!'); button('Играть!', 520, 300, 240, 70, introDone, 'pink', 30); }
    }
    const caps = ['Утро. Пора просыпаться!', 'Беру джойстик и включаю игровую приставку', 'На экране — заставка «Пиксельный мир»!', 'Экран светится и становится волшебным порталом!', 'Шаг — и прямо сквозь экран!', ''];
    const cap = caps[step - 1];
    if (cap) { ctx.font = `700 26px ${FONT}`; const w = ctx.measureText(cap).width + 60; rr(640 - w / 2, 632, w, 60, 14, 'rgba(36, 40, 92, 0.92)', '#a9b4f0', 3); text(cap, 640, 662, 26, '#ffffff', 'center'); }
    if (step < 6 || t <= 19.8) button('Пропустить ►', 1030, 18, 230, 54, introDone, 'purple', 22);
  },
  key(code) { if (code === 'Escape') introDone(); if ((code === 'Enter' || code === 'Space') && IN.t > 19.8) introDone(); },
};
// что показывает телевизор: включение → заставка → растущий портал
function drawTvScreen(t, step) {
  const rb = ['#ff5a6a', '#ffa14a', '#ffe066', '#6ad66a', '#5ab8ff', '#7a7aff', '#c07aff'];
  if (t < 9) { // включился: цветные полосы
    for (let i = 0; i < 7; i++) { ctx.fillStyle = rb[i]; ctx.fillRect(TV.x + i * 40, TV.y, 40, TV.h); }
    return;
  }
  const grow = step === 4 ? clamp((t - 12.5) / 3, 0, 1) : step === 5 ? 1 : 0;
  const s = 1 + grow * 0.6, w = TV.w * s, h = TV.h * s, x = TV.cx - w / 2, y = TV.cy - h / 2;
  if (grow > 0) { ctx.fillStyle = `rgba(255, 246, 194, ${(0.35 * grow).toFixed(3)})`; ctx.fillRect(x - 30, y - 30, w + 60, h + 60); }
  if (step === 3) {
    ctx.fillStyle = '#3a2a7a'; ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + (i * 53) % (w - 8), y + (i * 29) % (h - 8), 4, 4); }
    text('Пиксельный', TV.cx, TV.y + 50, 30, '#ffd23f', 'center', 700, OUT); text('мир', TV.cx, TV.y + 88, 30, '#ff8cc6', 'center', 700, OUT);
    if (Math.floor(t * 2) % 2) text('НАЖМИ СТАРТ', TV.cx, TV.y + 134, 16, '#ffffff', 'center');
    return;
  }
  // портал: кольца радуги медленно сменяют друг друга
  for (let k = 0; k < 9; k++) { const f = 1 - k / 9; ctx.fillStyle = rb[(k + Math.floor(t * 3)) % 7]; ctx.fillRect(Math.round(TV.cx - w * f / 2), Math.round(TV.cy - h * f / 2), Math.round(w * f), Math.round(h * f)); }
  ctx.fillStyle = '#ffffff'; ctx.fillRect(TV.cx - 12, TV.cy - 12, 24, 24);
}
