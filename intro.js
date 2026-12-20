// ===== Пиксельный мир — вступление: 6 крупных «киношных» кадров =====
// 1) спит, будильник 07:00 → 2) нажимает кнопку игровой приставки → 3) из-за спины: заставка «Пиксельный мир» на телевизоре
// → 4) экран светится и рассыпается пикселями → 5) бежит в пиксельный портал → 6) оказывается в Пиксельном мире
'use strict';
const INTRO_T = [0, 3.6, 7.2, 10.6, 13.6, 17]; // начало каждого кадра
const INTRO_END = 18.4;                       // после этого — кнопка «Играть!»
const INTRO_CAPS = ['Утро. Пора просыпаться!', 'Включаю игровую приставку', 'На экране — «Пиксельный мир»!', 'Экран светится — это волшебный портал!', 'Прыжок — прямо в игру!', ''];
let IN = null;

// цвета героя: волосы из гардероба, кофта розовая (у мальчика голубая)
function introCols() {
  const h = HAIRS[save.look.hair] || HAIRS[0], boy = isBoy();
  return { H: h[0], Hl: h[1], Hd: h[2], long: !boy && save.look.style !== 'short', boy,
    S: '#ffdcc6', Sd: '#f2b8a0', C: boy ? '#6aa0e0' : '#ff8cc6', Cd: boy ? '#3a70b0' : '#e0559a', Cl: boy ? '#9ad0ff' : '#ffb0d8', Pn: boy ? '#4a5a9a' : '#f0c0d8' };
}
function pxHeart(P, x, y, c) { ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...'].forEach((r, yy) => [...r].forEach((ch, xx) => { if (ch === 'X') P.px(x + xx, y + yy, c); })); }
function thickLine(P, x1, y1, x2, y2, r, c) { const n = Math.ceil(Math.hypot(x2 - x1, y2 - y1)); for (let i = 0; i <= n; i++) P.circle(x1 + (x2 - x1) * i / n, y1 + (y2 - y1) * i / n, r, c); }

// ---------- кадр 1: спит под одеялом с сердечками ----------
function introBed(P, k) {
  P.rect(0, 0, 320, 180, '#4a3a7a'); for (let x = 0; x < 320; x += 20) P.rect(x, 0, 10, 110, '#54448a');
  P.rect(6, 24, 250, 80, '#9a6a92'); P.rect(6, 24, 250, 4, '#c890b0'); for (let x = 20; x < 250; x += 30) P.rect(x, 32, 2, 70, '#8a5a82');
  P.ellipse(136, 80, 84, 32, '#c8b8f0'); P.ellipse(132, 76, 78, 27, '#efe6ff');
  P.ellipse(116, 70, 46, 32, k.Hd); P.ellipse(114, 68, 42, 29, k.H);
  if (k.long) { P.ellipse(66, 88, 30, 13, k.H); P.ellipse(80, 99, 24, 10, k.H); P.rect(52, 86, 30, 2, k.Hl); }
  P.ellipse(140, 84, 25, 23, k.S); P.ellipse(152, 92, 12, 10, k.S);
  P.ellipse(128, 66, 32, 15, k.H); P.ellipse(152, 64, 18, 10, k.H); P.ellipse(110, 74, 10, 16, k.H); P.rect(110, 58, 18, 2, k.Hl); P.rect(140, 57, 8, 2, k.Hl);
  P.ellipse(126, 93, 6, 3, '#ff9eb8'); P.ellipse(158, 93, 6, 3, '#ff9eb8'); P.rect(141, 99, 5, 1, '#c4607a');
  P.ellipse(176, 108, 10, 8, k.S); P.ellipse(190, 116, 14, 10, k.Cl);
  P.rect(0, 112, 256, 68, '#ff8cc6'); P.ellipse(128, 114, 136, 12, '#ff8cc6'); P.rect(0, 150, 256, 30, '#f474b4');
  for (let i = 0; i < 6; i++) P.rect(20 + i * 40, 120 + (i % 2) * 6, 2, 60, '#e866a8');
  for (const [x, y] of [[18, 128], [62, 146], [104, 124], [150, 150], [196, 130], [228, 158], [40, 166], [126, 168], [210, 106]]) pxHeart(P, x, y, '#ffc2e0');
  P.rect(250, 98, 70, 82, '#6a3a2a'); P.rect(246, 94, 74, 6, '#8a5a3a'); P.rect(256, 110, 60, 30, '#7a4a32'); P.rect(256, 146, 60, 30, '#7a4a32'); P.rect(282, 124, 8, 3, '#c89a6a'); P.rect(282, 160, 8, 3, '#c89a6a');
  P.rect(254, 64, 46, 30, '#1a1a2e'); P.rect(252, 62, 50, 2, '#3a3a5a'); P.rect(258, 69, 38, 20, '#0a1030');
  P.circle(310, 78, 8, '#ffffff'); P.tri(304, 66, 72, 3, '#ffffff', '#ffffff'); P.tri(316, 66, 72, 3, '#ffffff', '#ffffff'); P.ellipse(310, 90, 9, 5, '#ffffff'); P.px(307, 78, OUT); P.px(313, 78, OUT); P.px(310, 80, '#ff8cc6'); P.px(305, 81, '#ffc2e0'); P.px(315, 81, '#ffc2e0');
}
// ---------- кадр 2: нажимает кнопку игровой приставки ----------
function introConsole(P, k) {
  P.rect(0, 0, 320, 180, '#5a4a96'); for (let x = 0; x < 320; x += 20) P.rect(x, 0, 10, 180, '#6252a0');
  P.rect(8, 16, 86, 106, '#ffffff'); P.rect(12, 20, 78, 30, '#ff9ec8'); P.rect(12, 50, 78, 26, '#ffc8a0'); P.rect(12, 76, 78, 42, '#8a7ad8');
  for (const [x, w, h] of [[14, 12, 30], [28, 10, 40], [40, 14, 24], [56, 12, 36], [70, 18, 28]]) { P.rect(x, 118 - h, w, h, '#4a3a8a'); for (let y = 118 - h + 3; y < 116; y += 6) P.px(x + 3, y, '#ffe066'); }
  P.circle(70, 52, 6, '#fff0b0'); P.rect(50, 20, 2, 98, '#ffffff'); P.rect(12, 66, 78, 2, '#ffffff');
  P.rect(0, 10, 16, 126, '#ff8cc6'); P.rect(86, 10, 18, 126, '#ff8cc6'); for (const x of [5, 10, 92, 98]) P.rect(x, 12, 1, 122, '#e0559a'); P.rect(0, 8, 110, 3, '#c890b0');
  P.rect(196, 42, 110, 4, '#8a5a3a'); P.rect(206, 30, 16, 12, '#ffffff'); P.ellipse(214, 24, 10, 8, '#3a9a58'); P.ellipse(208, 20, 6, 5, '#62c870'); P.ellipse(221, 19, 6, 5, '#62c870');
  P.rect(150, 52, 32, 40, '#ffd6ec'); P.rect(150, 52, 32, 2, '#ffffff'); P.ellipse(166, 76, 8, 7, '#ffffff'); P.rect(161, 58, 3, 12, '#ffffff'); P.rect(168, 58, 3, 12, '#ffffff'); P.px(163, 75, OUT); P.px(169, 75, OUT); P.px(166, 78, '#ff8cc6');
  P.rect(280, 58, 40, 84, '#1a1a2e'); P.rect(284, 62, 36, 76, '#0a0a1a'); P.rect(286, 64, 2, 30, '#2a2a4a');
  P.rect(196, 140, 124, 40, '#3a2a5a'); P.rect(192, 136, 128, 5, '#5a4a7a');
  P.rect(234, 80, 24, 56, '#f4f4fa'); P.rect(244, 80, 4, 56, '#2a2a3a'); P.rect(254, 82, 4, 52, '#d8d8e8'); P.rect(230, 134, 32, 3, '#c8c8d8');
  // девочка в профиль
  P.ellipse(104, 104, 40, 44, k.Hd); P.ellipse(102, 100, 37, 41, k.H); if (k.long) { P.ellipse(90, 142, 28, 24, k.H); P.rect(70, 130, 20, 2, k.Hl); }
  P.ellipse(124, 108, 24, 26, k.S); P.ellipse(146, 114, 6, 8, k.S);
  P.ellipse(116, 84, 32, 15, k.H); P.ellipse(134, 86, 14, 10, k.H); P.rect(96, 76, 22, 2, k.Hl); P.rect(122, 74, 8, 2, k.Hl);
  P.rect(128, 98, 12, 2, OUT); P.ellipse(134, 107, 5, 7, '#2a1a4a'); P.rect(132, 102, 3, 3, '#ffffff'); P.px(135, 111, '#8a6ad8');
  P.ellipse(140, 119, 5, 3, '#ff9eb8'); P.rect(146, 124, 3, 1, '#c4607a'); P.rect(112, 130, 14, 10, k.Sd);
  P.ellipse(110, 172, 54, 34, k.Cd); P.ellipse(108, 168, 50, 31, k.C); P.ellipse(124, 152, 4, 3, '#ffffff'); P.ellipse(132, 152, 4, 3, '#ffffff'); P.rect(127, 151, 2, 3, '#ffffff');
  thickLine(P, 138, 150, 220, 128, 8, k.Cd); thickLine(P, 138, 148, 220, 126, 7, k.C); P.ellipse(222, 126, 5, 7, '#ffffff');
  P.ellipse(230, 126, 6, 5, k.S); P.rect(234, 123, 6, 3, k.S);
}
// ---------- кадр 3: из-за спины, заставка на телевизоре ----------
function introTv(P, k) {
  P.rect(0, 0, 320, 180, '#3a2e6a'); for (let x = 0; x < 320; x += 20) P.rect(x, 0, 10, 180, '#40346f');
  P.rect(0, 20, 56, 100, '#ffffff'); P.rect(0, 24, 52, 30, '#ff9ec8'); P.rect(0, 54, 52, 62, '#8a7ad8'); P.rect(0, 14, 66, 3, '#c890b0'); P.rect(50, 14, 14, 112, '#ff8cc6'); P.rect(56, 16, 1, 108, '#e0559a');
  P.rect(250, 6, 70, 3, '#8a5a3a'); P.rect(290, -4, 12, 10, '#ffffff'); P.ellipse(296, -6, 9, 6, '#3a9a58');
  P.rect(78, 20, 224, 128, '#14142a'); P.rect(84, 26, 212, 116, '#6ab0ff'); P.rect(84, 66, 212, 30, '#9ad8ff'); P.cloud(118, 50, 7); P.cloud(268, 44, 6);
  P.ellipse(130, 138, 70, 22, '#6ad67a'); P.ellipse(256, 140, 70, 20, '#5cc864'); P.rect(84, 132, 212, 10, '#4ab05a');
  for (const [x, h] of [[158, 46], [212, 46]]) { P.rect(x, 130 - h, 12, h, '#ffb0d8'); P.tri(x + 6, 130 - h - 16, 130 - h, 8, '#d890ff', '#a050e0', '#c070f0'); }
  P.rect(170, 98, 42, 32, '#ffc2e0'); P.tri(191, 78, 98, 24, '#d890ff', '#a050e0', '#c070f0'); P.rect(184, 112, 14, 18, '#7a3fd0'); P.ellipse(191, 112, 7, 5, '#7a3fd0');
  for (const x of [176, 202]) P.rect(x, 104, 5, 6, '#ffffff'); P.flowers(90, 290, 134, 140, 26, ['#ffffff', '#ff8cc6', '#ffe066']);
  P.rect(172, 148, 36, 8, '#14142a'); P.rect(140, 154, 100, 4, '#14142a'); P.rect(40, 158, 280, 22, '#4a3a6a'); P.rect(40, 158, 280, 2, '#6a5a8a');
  // героиня со спины
  P.ellipse(60, 184, 70, 24, k.Cd); P.ellipse(60, 182, 66, 22, k.C);
  P.ellipse(64, 148, 42, 40, k.Hd); P.ellipse(62, 146, 39, 37, k.H); if (k.long) { P.rect(26, 150, 74, 30, k.H); P.rect(24, 150, 2, 30, k.Hd); }
  P.rect(40, 126, 28, 2, k.Hl); P.rect(34, 136, 8, 2, k.Hl); P.rect(78, 130, 10, 2, k.Hl); if (k.long) { P.rect(50, 160, 2, 18, k.Hd); P.rect(72, 158, 2, 20, k.Hd); }
}
// ---------- кадр 5: героиня со спины бежит в портал (прозрачный слой) ----------
function introRunner(P, k) {
  thickLine(P, 116, 150, 122, 180, 8, k.Pn); thickLine(P, 102, 150, 84, 168, 8, k.Pn); P.ellipse(80, 172, 12, 8, '#ff6aa8'); P.ellipse(78, 174, 9, 5, '#d04a88');
  thickLine(P, 90, 120, 62, 140, 6, k.Cd); P.ellipse(58, 142, 6, 5, k.S);
  P.ellipse(110, 128, 30, 30, k.Cd); P.ellipse(108, 126, 28, 28, k.C);
  thickLine(P, 132, 116, 184, 98, 6, k.Cd); thickLine(P, 132, 114, 184, 96, 5, k.C); P.ellipse(192, 94, 7, 6, k.S); P.rect(196, 88, 2, 6, k.S); P.rect(199, 90, 2, 6, k.S);
  P.ellipse(110, 82, 34, 32, k.Hd); P.ellipse(108, 80, 31, 29, k.H);
  if (k.long) { P.ellipse(76, 94, 32, 14, k.H); P.ellipse(66, 106, 28, 10, k.H); P.ellipse(84, 112, 20, 9, k.Hd); P.rect(52, 94, 26, 2, k.Hl); }
  P.rect(92, 64, 26, 2, k.Hl); P.rect(86, 74, 8, 2, k.Hl); P.rect(124, 70, 8, 2, k.Hl);
}
// ---------- кадр 6: Пиксельный мир ----------
function introWorld(P, k) {
  P.bands([[50, '#5aa8ff'], [40, '#7ac0ff'], [90, '#a8dcff']]); P.cloud(40, 30, 8); P.cloud(250, 22, 9); P.cloud(170, 46, 6);
  P.ellipse(80, 44, 26, 6, '#7ad86e'); for (let i = 0; i < 6; i++) P.rect(62 + i * 3, 48 + i * 3, 36 - i * 6, 3, i % 2 ? '#8a5a3a' : '#a87a5a');
  P.rect(74, 30, 12, 12, '#ffffff'); P.tri(80, 22, 30, 7, '#ff8cc6', '#c43a7a'); P.tree(94, 42, 4, ['#2a7a44', '#3a9a58', '#62c870']);
  P.hills(112, 6, 22, '#7cc99c', '#8ad8a8'); P.hills(132, 4, 14, '#5cc864', '#7ad86e');
  for (const [x, h] of [[176, 62], [248, 62], [196, 76], [228, 76]]) { P.rect(x, 140 - h, 14, h, '#ffc2e0'); P.rect(x, 140 - h, 3, h, '#ffd6ec'); P.tri(x + 7, 140 - h - 18, 140 - h, 9, '#d890ff', '#a050e0', '#c070f0'); P.rect(x + 6, 140 - h - 26, 1, 8, '#ffffff'); P.rect(x + 7, 140 - h - 26, 5, 3, '#ff5c9a'); }
  P.rect(186, 96, 76, 44, '#ffd6ec'); P.tri(224, 70, 96, 30, '#d890ff', '#a050e0', '#c070f0'); P.rect(214, 114, 20, 26, '#7a3fd0'); P.ellipse(224, 114, 10, 7, '#7a3fd0');
  for (const x of [194, 248]) P.rect(x, 104, 6, 8, '#ffffff');
  P.ground('#7ad86e', '#5cc864', '#4a9a4a', '#3a8a3a'); P.rect(0, 138, 320, 10, '#5cc864');
  P.ellipse(30, 150, 60, 10, '#3a8ad6'); P.ellipse(30, 149, 54, 7, '#5ab8ff'); for (let x = -20; x < 80; x += 12) P.rect(x, 149, 5, 1, '#bfe3ff');
  P.ellipse(200, 160, 50, 10, '#f0d890'); P.ellipse(220, 146, 14, 6, '#f0d890');
  for (const x of [8, 124, 152, 300]) P.tree(x, 146, 9, ['#2a7a44', '#3a9a58', '#62c870']);
  P.flowers(0, 320, 150, 176, 50, ['#ff8cc6', '#ffffff', '#ffe066', '#c890ff']);
  P.rect(270, 140, 3, 34, '#6a4422'); P.rect(250, 124, 66, 26, '#8a5226'); P.rect(252, 126, 62, 22, '#c98e5a');
  P.ellipse(66, 190, 50, 22, k.Cd); P.ellipse(66, 188, 46, 20, k.C);
  P.ellipse(70, 160, 30, 28, k.Hd); P.ellipse(68, 158, 28, 26, k.H); if (k.long) P.rect(42, 160, 52, 20, k.H); P.rect(52, 142, 20, 2, k.Hl);
}

const INTRO_FX = ['#ffffff', '#bff3ff', '#ff8cf0', '#a06aff', '#5ab8ff'];
function introLayers() {
  const k = introCols(), key = [save.look.hair, save.look.style, k.boy].join('_');
  if (!IN.layers || IN.key !== key) IN.layers = { bed: makeBg(P => introBed(P, k)), con: makeBg(P => introConsole(P, k)), tv: makeBg(P => introTv(P, k)), run: makeBg(P => introRunner(P, k)), world: makeBg(P => introWorld(P, k)) };
  IN.key = key; return IN.layers;
}
// рисуем один кадр (i — номер, lt — время внутри кадра)
function introShot(i, lt) {
  const L = introLayers(), dur = (INTRO_T[i + 1] || INTRO_END + 4) - INTRO_T[i];
  const kb = (z, cx, cy, f) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); f(); ctx.restore(); };
  if (i === 0) kb(1 + 0.05 * lt / dur, 640, 330, () => {
    ctx.drawImage(L.bed, 0, 0, W, H);
    const awake = lt > 2.3;
    for (const ex of [520, 608]) { ctx.fillStyle = '#2a1a4a'; if (awake) { ctx.fillRect(ex - 10, 320, 20, 24); ctx.fillStyle = '#ffffff'; ctx.fillRect(ex - 6, 324, 8, 8); } else { ctx.fillRect(ex - 12, 340, 24, 4); ctx.fillRect(ex - 16, 336, 4, 4); ctx.fillRect(ex + 12, 336, 4, 4); } }
    const ring = lt > 1 && lt < 2.6, sh = ring ? Math.sin(lt * 40) * 3 : 0;
    text('07:00', 1110 + sh, 316, 40, ring && Math.floor(lt * 4) % 2 ? '#bff3ff' : '#6ab8ff', 'center', 700);
    if (ring) { rr(880, 170, 210, 52, 12, '#ffffff', null, 3); text('Дзинь-дзинь!', 985, 196, 24, '#e8302c', 'center'); }
    if (!awake) for (let z = 0; z < 3; z++) text('z', 700 + z * 34, 250 - z * 34 - (lt * 16 % 16), 26 + z * 6, '#ffffff', 'center', 700, OUT);
  });
  if (i === 1) kb(1 + 0.05 * lt / dur, 800, 420, () => {
    ctx.drawImage(L.con, 0, 0, W, H);
    if (lt > 1.4) { ctx.fillStyle = '#5ab8ff'; ctx.fillRect(976, 332, 8, 200); ctx.save(); ctx.globalAlpha *= 0.35; ctx.fillRect(968, 324, 24, 216); ctx.restore(); for (let j = 0; j < 4; j++) { const a = -1.2 + j * 0.5; ctx.fillStyle = '#bff3ff'; ctx.fillRect(1000 + Math.cos(a) * 60, 300 + Math.sin(a) * 60, 10, 6); } ctx.fillStyle = 'rgba(90, 184, 255, 0.35)'; ctx.fillRect(1136, 248, 144, 304); }
  });
  if (i === 2 || i === 3) {
    const z = i === 2 ? 1 + 0.04 * lt / dur : 1.04 + Math.pow(clamp(lt / dur, 0, 1), 1.6) * 1.6;
    kb(z, 760, 336, () => {
      ctx.drawImage(L.tv, 0, 0, W, H);
      ctx.fillStyle = '#ffd23f'; const cx = 760; ctx.fillRect(cx - 40, 140, 80, 16); for (let j = 0; j < 3; j++) ctx.fillRect(cx - 40 + j * 32, 120, 16, 20); ctx.fillStyle = '#ff5c9a'; ctx.fillRect(cx - 6, 144, 12, 8);
      text('Пиксельный', cx, 196, 54, '#ffffff', 'center', 700, '#7a3fd0'); text('мир', cx, 254, 54, '#ffffff', 'center', 700, '#7a3fd0');
      if (i === 3) { const g = clamp(lt / 2, 0, 1); ctx.fillStyle = `rgba(255, 255, 255, ${(g * 0.6).toFixed(3)})`; ctx.fillRect(336, 104, 848, 464); }
    });
    if (i === 3) for (let j = 0; j < 46; j++) { const a = j * 2.39, sp = 0.4 + (j % 7) * 0.12, d = ((lt * sp + (j % 5) * 0.2) % 1.2) * 900, s = 10 + (j % 4) * 8; ctx.fillStyle = INTRO_FX[j % 5]; ctx.fillRect(640 + Math.cos(a) * d - s / 2, 360 + Math.sin(a) * d * 0.7 - s / 2, s, s); }
  }
  if (i === 4) {
    const cols = ['#2a1a7a', '#3a2a9a', '#4a3ab8', '#6a4ad8', '#8a6aff', '#a8a0ff', '#c8e8ff', '#ffffff'];
    for (let j = 0; j < 8; j++) { const f = 1 - j / 8 + ((lt * 0.3) % (1 / 8)), w = 1500 * f, h = 900 * f; ctx.fillStyle = cols[j]; ctx.fillRect(Math.round(720 - w / 2), Math.round(330 - h / 2), Math.round(w), Math.round(h)); }
    for (let j = 0; j < 70; j++) { const a = j * 2.39, d = ((lt * (0.5 + (j % 5) * 0.15) + (j % 9) * 0.11) % 1) ** 2 * 900, s = 6 + d / 30; ctx.fillStyle = INTRO_FX[j % 5]; ctx.fillRect(720 + Math.cos(a) * d - s / 2, 330 + Math.sin(a) * d * 0.65 - s / 2, s, s); }
    const k = clamp(lt / dur, 0, 1), sc = 1 - k * 0.55, bob = Math.abs(Math.sin(lt * 9)) * 10, x = k * 330, y = k * 60;
    ctx.save(); ctx.globalAlpha *= clamp(1.6 - k * 1.6, 0, 1); ctx.translate(x + 440 * (1 - sc), y - bob + 300 * (1 - sc)); ctx.scale(sc, sc); ctx.drawImage(L.run, 0, 0, W, H); ctx.restore();
    if (lt > dur - 1.2) { ctx.fillStyle = `rgba(255,255,255,${clamp((lt - dur + 1.2) / 1.2, 0, 1).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
  }
  if (i === 5) {
    kb(1.06 - 0.06 * clamp(lt / 3, 0, 1), 640, 400, () => { ctx.drawImage(L.world, 0, 0, W, H); text('Пиксельный мир', 1132, 548, 22, '#ffffff', 'center', 700, OUT); });
    for (let j = 0; j < 3; j++) ctx.drawImage(ART.heartBig, 24 + j * 44, 24);
    for (const p of IN.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
    if (lt < 1.2) { ctx.fillStyle = `rgba(255,255,255,${(1 - lt / 1.2).toFixed(3)})`; ctx.fillRect(0, 0, W, H); }
  }
}
function introDone() { save.introSeen = true; persist(); go('menu'); }
SCENES.intro = {
  enter() { IN = { t: 0, sfx: {}, parts: [], layers: IN && IN.layers, key: IN && IN.key }; },
  update(dt) {
    IN.t += dt; const t = IN.t;
    const once = (k, at, f) => { if (t >= at && !IN.sfx[k]) { IN.sfx[k] = true; f(); } };
    once('alarm', 1, () => [1200, 0, 1200, 0, 1200, 0, 1200].forEach((f, i) => f && beep(f, f, 0.08, 'square', 0.05, i * 0.12)));
    once('on', 5, () => beep(440, 880, 0.25, 'sine', 0.06));
    once('title', 7.4, () => SFX.star());
    once('portal', 10.8, () => SFX.magic());
    once('jump', 13.8, () => SFX.jump());
    once('land', 17.4, () => SFX.win());
    if (t > 17.2 && t < 19 && Math.random() < 0.5) IN.parts.push({ x: rnd(100, 1180), y: -10, vy: rnd(120, 260), t: 3, c: pick(['#ffd23f', '#ff8cc6', '#bff3ff', '#ffffff']) });
    for (const p of IN.parts) { p.y += p.vy * dt; p.t -= dt; } IN.parts = IN.parts.filter(p => p.t > 0);
    if (t > 17) music(dt, 'castle');
  },
  draw() {
    const t = IN.t; let i = 0; while (i < 5 && t >= INTRO_T[i + 1]) i++;
    const lt = t - INTRO_T[i];
    introShot(i, lt);
    // мягкая смена кадров (без мигания)
    if ((i === 1 || i === 2 || i === 4) && lt < 0.6) { ctx.save(); ctx.globalAlpha = 1 - lt / 0.6; introShot(i - 1, INTRO_T[i] - INTRO_T[i - 1]); ctx.restore(); }
    const cap = INTRO_CAPS[i];
    if (cap) { ctx.font = `700 26px ${FONT}`; const w = ctx.measureText(cap).width + 60; rr(640 - w / 2, 640, w, 58, 14, 'rgba(36, 40, 92, 0.92)', '#a9b4f0', 3); text(cap, 640, 669, 26, '#ffffff', 'center'); }
    if (t > INTRO_END) { plaque('Пиксельный мир', (isBoy() ? 'Ты попал' : 'Ты попала') + ' внутрь игры!'); button('Играть!', 520, 250, 240, 70, introDone, 'pink', 30); }
    else button('Пропустить ►', 1030, 18, 230, 54, introDone, 'purple', 22);
  },
  key(code) { if (code === 'Escape') introDone(); if ((code === 'Enter' || code === 'Space') && IN.t > INTRO_END) introDone(); },
};
