// ===== Пиксельный мир — кирпичная улица: кирпичные дома, дом разработчика, лаборатории зелий и сладостей, тайная комната =====
'use strict';

// ---------- помощники для рисования ----------
function brickWall(P, x, y, w, h, base, dark, mortar) {
  P.rect(x, y, w, h, mortar);
  for (let r = 0; r * 3 < h; r++) for (let bx = x - (r % 2 ? 3 : 0); bx < x + w; bx += 6) {
    const x0 = Math.max(x, bx), x1 = Math.min(x + w, bx + 5), yy = y + r * 3, hh = Math.min(2, y + h - yy);
    if (x1 > x0 && hh > 0) P.rect(x0, yy, x1 - x0, hh, (bx * 7 + r * 13) % 5 === 0 ? dark : base);
  }
}
function brickWin(P, x, y, w, h, glass = '#9ad8f0', frame = '#ffffff') {
  P.rect(x - 1, y - 1, w + 2, h + 2, frame); P.rect(x, y, w, h, glass); P.rect(x + Math.floor(w / 2), y, 1, h, frame); P.rect(x, y + Math.floor(h / 2), w, 1, frame);
  P.px(x + 1, y + 1, '#ffffff'); P.rect(x - 2, y + h + 1, w + 4, 1, '#e8d0b8');
}

// ---------- рисунок новой части улицы (фон города, клетки 320×180 на экран) ----------
function drawBrickStreet(P) {
  // 11. маленький кирпичный домик
  brickWall(P, 1615, 113, 50, 34, '#c8553a', '#a8402a', '#e8d0b8');
  P.tri(1640, 94, 113, 29, '#6a5a7a', '#3a2a4a', '#4a3a5a'); P.rect(1652, 92, 6, 12, '#a8402a'); P.rect(1651, 91, 8, 2, '#5a3a2a');
  brickWin(P, 1620, 120, 9, 8); brickWin(P, 1651, 120, 9, 8); P.rect(1636, 133, 9, 14, '#7a4a22'); P.px(1643, 140, '#ffd23f');
  P.rect(1619, 129, 12, 2, '#8a5226'); P.flowers(1620, 1631, 127, 128, 4, ['#ff5c7a', '#ffe066']);
  // 12. большой кирпичный дом
  brickWall(P, 1690, 95, 92, 52, '#b8603e', '#984a2e', '#ead6c0');
  P.tri(1736, 70, 95, 50, '#8a3a2a', '#5a2418', '#6a2a1e'); P.rect(1700, 74, 7, 14, '#984a2e');
  for (const x of [1697, 1716, 1748, 1767]) { brickWin(P, x, 101, 9, 10); if (x !== 1716 && x !== 1748) brickWin(P, x, 123, 9, 10); }
  P.rect(1726, 124, 20, 23, '#ead6c0'); P.rect(1728, 126, 7, 21, '#6a3a1a'); P.rect(1737, 126, 7, 21, '#6a3a1a'); P.px(1734, 137, '#ffd23f'); P.px(1738, 137, '#ffd23f');
  P.rect(1724, 145, 24, 2, '#b8aea4'); P.ellipse(1736, 119, 5, 3, '#ffd23f');
  // 13. двухэтажный кирпичный дом
  brickWall(P, 1805, 81, 72, 66, '#d07a4a', '#b0603a', '#f0dcc8');
  P.rect(1805, 113, 72, 2, '#f0dcc8'); P.tri(1841, 60, 81, 40, '#3a8aaa', '#1a5a7a', '#2a6a8a');
  for (const x of [1812, 1836, 1860]) brickWin(P, x, 88, 9, 11);
  P.rect(1832, 101, 18, 2, '#ffffff'); for (let x = 1832; x < 1850; x += 3) P.rect(x, 101, 1, 5, '#ffffff');
  brickWin(P, 1812, 121, 9, 11); brickWin(P, 1860, 121, 9, 11); P.rect(1836, 126, 10, 21, '#5a3a8a'); P.px(1844, 136, '#ffd23f');
  // 14. дом разработчика: тёмный, с неоновыми краями, большим монитором и пиксельным сердцем
  P.rect(1898, 86, 100, 61, '#2a2a4e'); P.rect(1898, 86, 100, 2, '#ff5c9a'); P.rect(1898, 88, 2, 59, '#5ab8ff'); P.rect(1996, 88, 2, 59, '#5ab8ff');
  for (const x of [1906, 1926, 1966, 1984]) { P.rect(x, 94, 10, 22, '#1a3a5a'); for (let y = 97; y < 114; y += 3) P.rect(x + 2, y, 2 + ((x + y) % 5), 1, ['#7ad86e', '#ffe066', '#ff8cc6'][(x + y) % 3]); }
  for (const x of [1906, 1984]) { P.rect(x, 122, 10, 16, '#1a3a5a'); P.rect(x + 1, 123, 8, 1, '#5ab8ff'); }
  P.rect(1938, 118, 22, 29, '#5ab8ff'); P.rect(1940, 120, 18, 27, '#bff3ff'); P.rect(1948, 120, 2, 27, '#5ab8ff');
  P.rect(1922, 58, 54, 28, OUT); P.rect(1924, 60, 50, 22, '#3a2a7a'); P.rect(1946, 82, 6, 4, OUT);
  const heart = ['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'];
  heart.forEach((row, yy) => [...row].forEach((c, xx) => { if (c !== '.') P.rect(1935 + xx * 2, 63 + yy * 2, 2, 2, c === 'K' ? OUT : c === 'W' ? '#ffc2e0' : '#ff4f9a'); }));
  for (let i = 0; i < 4; i++) P.rect(1955, 64 + i * 4, 4 + (i * 3) % 9, 2, ['#7ad86e', '#ffe066', '#5ab8ff', '#ff8cc6'][i]);
  P.rect(1990, 70, 1, 16, '#8a8a9a'); P.circle(1990, 69, 2, '#ff5c9a');
  // 15. лаборатория зелий: каменная, с башенкой и колбой на крыше
  brickWall(P, 2020, 96, 86, 51, '#7a6a9a', '#5a4a7a', '#4a3a6a');
  P.rect(2018, 66, 20, 81, '#6a5a8a'); for (let y = 70; y < 147; y += 6) P.rect(2018, y, 20, 1, '#5a4a7a'); P.tri(2028, 46, 66, 13, '#a06aff', '#5a2aa0', '#7a4ad0'); P.circle(2028, 45, 1, '#ffe066');
  for (const x of [2050, 2084]) { P.circle(x, 108, 5, '#ffffff'); P.circle(x, 108, 4, '#7aff9a'); P.px(x - 1, 106, '#ffffff'); }
  P.rect(2058, 120, 16, 27, '#3a2a5a'); P.ellipse(2066, 120, 8, 5, '#3a2a5a'); P.px(2070, 134, '#ffe066');
  P.rect(2072, 78, 4, 6, '#bfe3ff'); P.circle(2074, 89, 7, '#bfe3ff'); P.circle(2074, 90, 6, '#7aff9a'); P.rect(2068, 86, 12, 2, '#bfe3ff'); P.px(2072, 88, '#ffffff');
  for (let i = 0; i < 4; i++) P.px(2071 + (i % 2) * 5, 74 - i * 3, '#c8ffd8');
  // 16. лаборатория сладостей: розовая, с полосками, кексом на крыше и леденцами у входа
  P.rect(2130, 98, 86, 49, '#ffc2e0'); for (let x = 2130; x < 2216; x += 8) P.rect(x, 98, 4, 49, '#ffd6ec');
  for (let x = 2126; x < 2220; x += 6) { P.rect(x, 92, 3, 6, '#ff5c7a'); P.rect(x + 3, 92, 3, 6, '#ffffff'); } P.rect(2126, 97, 94, 1, '#c43a5a');
  P.rect(2160, 76, 26, 16, '#d09040'); for (let x = 2162; x < 2186; x += 4) P.rect(x, 76, 1, 16, '#b07020'); P.ellipse(2173, 75, 15, 6, '#ff8cc6'); P.ellipse(2173, 72, 10, 4, '#ffb0d8'); P.circle(2173, 66, 3, '#e8302c'); P.px(2172, 65, '#ffffff');
  for (const [x, c] of [[2140, '#5ab8ff'], [2196, '#ffe066']]) { P.rect(x, 104, 12, 12, '#ffffff'); P.circle(x + 6, 110, 4, c); P.circle(x + 6, 110, 1, '#ffffff'); }
  P.rect(2164, 120, 18, 27, '#ff8cc6'); P.rect(2166, 122, 14, 25, '#ffffff'); P.rect(2172, 122, 2, 25, '#ff8cc6');
  for (const x of [2154, 2192]) { P.rect(x, 128, 2, 19, '#ffffff'); P.circle(x + 1, 126, 4, x < 2170 ? '#ff5c7a' : '#7ad86e'); P.circle(x + 1, 126, 2, '#ffffff'); }
  // конец улицы: сквер с деревьями, фонарём и скамейкой
  for (const x of [2240, 2290, 2350, 2392]) P.tree(x, 147, 9, ['#2a7a44', '#3a9a58', '#62c870']);
  P.rect(2312, 137, 18, 2, '#a86e3e'); P.rect(2312, 134, 18, 2, '#a86e3e'); P.rect(2313, 139, 1, 8, '#6a4422'); P.rect(2328, 139, 1, 8, '#6a4422');
  P.rect(2268, 110, 2, 37, '#2a2a3a'); P.rect(2265, 106, 8, 5, '#2a2a3a'); P.rect(2266, 107, 6, 3, '#fff3b0');
  P.flowers(2230, 2400, 140, 146, 30, ['#ff8cc6', '#ffffff', '#ffe066']);
}
BUILDINGS.push(
  { id: 'brick_small', name: 'Кирпичный домик', x: 6560, sign: 6560, act: () => go('room', 'brick_small') },
  { id: 'brick_big', name: 'Большой кирпичный дом', x: 6944, sign: 6944, act: () => go('room', 'brick_big') },
  { id: 'brick_two', name: 'Двухэтажный дом', x: 7364, sign: 7364, act: () => go('room', 'brick_two') },
  { id: 'dev', name: 'Дом разработчика', x: 7796, sign: 7796, act: () => go('room', 'dev') },
  { id: 'potion', name: 'Лаборатория зелий', x: 8264, sign: 8264, act: () => go('room', 'potion') },
  { id: 'sweets', name: 'Лаборатория сладостей', x: 8692, sign: 8692, act: () => go('room', 'sweets') },
);
CITY_PEOPLE.push({ x: 8000, range: 120, p: { hair: '#5e331c', shirt: '#7ad86e', long: true }, scale: 6, say: 'В лабораториях можно варить зелья и делать сладости!' });

// ---------- серебряные монеты: по одной в каждом кирпичном доме за день ----------
function findSilver(id, where) {
  const day = new Date().toDateString();
  if (save.silverDay !== day) { save.silverDay = day; save.silverGot = []; }
  if (save.silverGot.includes(id)) { say('Сегодня тут пусто. Загляни завтра!'); return; }
  save.silverGot.push(id); save.silver++; persist(); SFX.coin();
  RS.reveal = { t: 1.2, draw: (x, y) => ctx.drawImage(ART.coinSilver, x - 48, y - 48, 96, 96), name: 'Серебряная монета!', sub: where };
}

// ---------- комнаты: стены, мебель, пол ----------
function roomBrickInside(P, wall, dark, mortar, floor, floorLine, w = 320) {
  brickWall(P, 0, 0, w, 147, wall, dark, mortar); P.rect(0, 0, w, 6, '#6a3a1a'); P.rect(0, 140, w, 7, '#ffffff');
  P.rect(0, 147, w, 33, floor); P.rect(0, 147, w, 1, '#ffffff'); for (let x = 0; x < w; x += 20) P.rect(x, 148, 1, 32, floorLine); for (let y = 156; y < 180; y += 8) P.rect(0, y, w, 1, floorLine);
}
function roomWindow(P, x, y, w, h, sky = '#9ad8f0') { P.rect(x - 2, y - 2, w + 4, h + 4, '#ffffff'); P.rect(x, y, w, h, sky); P.rect(x + w / 2 - 1, y, 2, h, '#ffffff'); P.rect(x, y + h / 2 - 1, w, 2, '#ffffff'); P.cloud(x + w / 3, y + h / 3, 3); }
function shelf(P, x, y, w, h) { P.rect(x, y, w, h, '#8a5226'); for (let yy = y + 3; yy < y + h - 2; yy += 12) { P.rect(x + 2, yy + 9, w - 4, 2, '#6a3a1a'); for (let bx = x + 3; bx < x + w - 4; bx += 4) P.rect(bx, yy + 1 + (bx % 3), 3, 8 - (bx % 3), ['#ff5c7a', '#5ab8ff', '#ffe066', '#7ad86e', '#c890ff'][(bx + yy) % 5]); } }

Object.assign(ROOM_BG, {
  brick_small: P => {
    roomBrickInside(P, '#c8553a', '#a8402a', '#e8d0b8', '#b8743a', '#8a5226');
    roomWindow(P, 34, 40, 40, 36);
    P.rect(120, 92, 60, 55, '#8a8a9a'); P.rect(116, 88, 68, 6, '#6a6a7a'); P.rect(132, 112, 36, 35, '#2a1a1a'); P.rect(126, 120, 4, 27, '#6a6a7a'); P.rect(170, 120, 4, 27, '#6a6a7a');
    P.rect(130, 82, 8, 6, '#ffe066'); P.rect(160, 80, 6, 8, '#ff8cc6');
    P.rect(212, 124, 36, 3, '#8a5226'); P.rect(216, 127, 3, 20, '#6a3a1a'); P.rect(242, 127, 3, 20, '#6a3a1a'); P.rect(222, 114, 10, 10, '#ffffff'); P.rect(232, 117, 3, 4, '#ffffff'); P.rect(238, 118, 7, 6, '#c43a3a');
    P.rect(268, 104, 38, 43, '#a86e3e'); for (const y of [110, 124, 138]) { P.rect(270, y, 34, 10, '#c98e5a'); P.px(287, y + 5, '#ffd23f'); }
    P.circle(58, 140, 5, '#ff8cc6'); P.circle(70, 141, 4, '#5ab8ff'); P.rect(48, 125, 3, 22, '#6a3a1a'); P.rect(48, 125, 22, 3, '#6a3a1a');
    P.ellipse(160, 164, 50, 8, '#c84a5a'); P.ellipse(160, 164, 42, 6, '#e86a7a');
  },
  brick_big: P => {
    roomBrickInside(P, '#b8603e', '#984a2e', '#ead6c0', '#c98e5a', '#a8703e', 480);
    roomWindow(P, 120, 34, 44, 40); roomWindow(P, 330, 34, 44, 40);
    P.rect(30, 100, 60, 34, OUT); P.rect(32, 102, 56, 24, '#2a2a3a'); for (let x = 33; x < 87; x += 4) P.rect(x, 116, 3, 10, '#ffffff'); for (let x = 35; x < 86; x += 8) P.rect(x, 116, 2, 6, OUT); P.rect(34, 134, 4, 13, OUT); P.rect(82, 134, 4, 13, OUT); P.rect(40, 92, 40, 8, '#2a2a3a');
    P.rect(180, 118, 80, 18, '#5a7ad0'); P.rect(176, 108, 88, 12, '#4a6ac0'); P.rect(176, 108, 8, 32, '#4a6ac0'); P.rect(256, 108, 8, 32, '#4a6ac0'); P.rect(190, 112, 14, 10, '#ffe066'); P.rect(236, 112, 14, 10, '#ff8cc6');
    P.rect(290, 96, 50, 32, '#ffffff'); P.rect(292, 98, 46, 28, '#5ab8ff'); P.rect(292, 120, 46, 6, '#d9c8a0'); P.rect(300, 110, 2, 10, '#3a9a58'); P.rect(330, 108, 2, 12, '#3a9a58'); P.rect(296, 128, 38, 19, '#8a5226');
    shelf(P, 400, 70, 50, 77);
    P.ellipse(220, 164, 70, 9, '#7a5ab8'); P.ellipse(220, 164, 60, 7, '#9a7ad8');
  },
  brick_two: P => {
    roomBrickInside(P, '#d07a4a', '#b0603a', '#f0dcc8', '#e0c8a0', '#c0a880');
    P.rect(20, 100, 40, 47, '#ffffff'); P.rect(20, 100, 40, 4, '#c8c8d8'); for (const x of [26, 44]) P.circle(x + 4, 102, 3, '#2a2a3a'); P.rect(24, 112, 32, 20, '#e8e8f0'); P.rect(26, 114, 28, 16, '#2a2a3a');
    P.rect(70, 92, 28, 55, '#ffffff'); P.rect(70, 114, 28, 1, '#c8c8d8'); P.rect(92, 100, 2, 8, '#c8c8d8'); P.rect(92, 120, 2, 10, '#c8c8d8'); P.rect(76, 98, 6, 4, '#ff8cc6');
    roomWindow(P, 130, 40, 44, 36);
    P.rect(130, 124, 50, 3, '#8a5226'); P.rect(134, 127, 3, 20, '#6a3a1a'); P.rect(173, 127, 3, 20, '#6a3a1a'); P.ellipse(155, 122, 8, 2, '#ffffff'); P.rect(150, 118, 10, 4, '#ffd23f');
    for (let i = 0; i < 10; i++) { P.rect(246 + i * 7, 140 - i * 13, 9, 3, '#8a5226'); P.rect(246 + i * 7, 143 - i * 13, 9, 1, '#6a3a1a'); } P.rect(246, 20, 2, 127, '#6a3a1a');
    P.rect(240, 0, 80, 8, '#f0dcc8');
  },
  brick_two_up: P => {
    roomBrickInside(P, '#d07a4a', '#b0603a', '#f0dcc8', '#a8703e', '#8a5226');
    P.rect(20, 110, 56, 20, '#8a5226'); P.rect(22, 106, 52, 10, '#ffffff'); P.rect(40, 106, 34, 14, '#5ab8ff'); P.rect(40, 106, 34, 2, '#9ad0ff'); P.rect(22, 102, 14, 8, '#ffffff'); P.rect(22, 130, 3, 17, '#6a3a1a'); P.rect(71, 130, 3, 17, '#6a3a1a');
    P.rect(70, 124, 16, 4, '#ffd23f');
    shelf(P, 140, 64, 40, 83);
    roomWindow(P, 210, 34, 40, 40, '#2a3a7a'); P.px(220, 44, '#ffffff'); P.px(236, 52, '#ffffff'); P.circle(240, 42, 3, '#fff3b0');
    P.rect(222, 102, 3, 45, '#4a4a5a'); P.rect(212, 96, 22, 7, '#6a6a8a'); P.rect(230, 97, 6, 5, '#9ad8f0');
    for (let i = 0; i < 6; i++) P.rect(270 + i * 6, 147 - i * 8, 8, 3, '#8a5226'); P.rect(266, 147, 50, 1, '#6a3a1a');
    P.ellipse(110, 164, 40, 7, '#5ab8ff'); P.ellipse(110, 164, 32, 5, '#9ad0ff');
  },
  secret: P => {
    P.rect(0, 0, 320, 147, '#1e1238'); for (let i = 0; i < 90; i++) P.rect((i * 37) % 320, (i * 23) % 140, 6, 4, i % 3 ? '#2a1a4a' : '#24163e');
    P.stars(40, 120, ['#c8a8ff', '#ffffff']);
    for (const [x, h, c] of [[30, 30, '#7aff9a'], [60, 22, '#5ab8ff'], [250, 34, '#ff8cf0'], [290, 24, '#7aff9a']]) { P.tri(x, 147 - h, 147, 6, '#ffffff', c, c); P.tri(x + 8, 147 - h * 0.6, 147, 4, c, c, '#ffffff'); }
    P.rect(120, 40, 60, 40, '#e8d8a8'); P.rect(122, 42, 56, 36, '#f6ecc8'); for (let i = 0; i < 6; i++) P.rect(128 + i * 8, 50 + (i % 2) * 8, 5, 2, '#a8784a'); P.rect(162, 60, 2, 8, '#e8302c'); P.rect(159, 63, 8, 2, '#e8302c');
    P.rect(196, 60, 26, 44, '#ffd23f'); P.rect(198, 62, 22, 40, '#bfe3ff'); P.rect(201, 66, 4, 12, '#ffffff');
    P.rect(0, 147, 320, 33, '#2a1a4a'); P.rect(0, 147, 320, 1, '#a06aff'); for (let y = 152; y < 180; y += 6) for (let x = (y * 3) % 12; x < 320; x += 12) P.px(x, y, '#4a2a7a');
    for (const x of [96, 150, 236]) { P.rect(x, 138, 2, 9, '#c8c8d8'); P.ellipse(x + 1, 137, 5, 3, '#ff8cf0'); P.px(x - 2, 136, '#ffffff'); }
  },
  dev: P => {
    P.rect(0, 0, 480, 147, '#2a2a4e'); for (let x = 0; x < 480; x += 16) P.rect(x, 0, 1, 147, '#32325a'); P.rect(0, 0, 480, 4, '#ff5c9a'); P.rect(0, 4, 480, 2, '#5ab8ff');
    P.rect(0, 147, 480, 33, '#3a3a6a'); P.rect(0, 147, 480, 1, '#ffffff'); for (let y = 150; y < 180; y += 6) for (let x = (y % 12); x < 480; x += 12) P.rect(x, y, 6, 1, '#4a4a7a');
    P.rect(130, 20, 120, 70, OUT); P.rect(134, 24, 112, 62, '#3a2a7a'); P.rect(186, 90, 8, 10, OUT); P.rect(170, 98, 40, 3, OUT);
    for (const x of [30, 300, 390]) { P.rect(x, 114, 60, 4, '#ffffff'); P.rect(x + 4, 118, 3, 29, '#c8c8d8'); P.rect(x + 53, 118, 3, 29, '#c8c8d8'); P.rect(x + 14, 92, 32, 22, OUT); P.rect(x + 16, 94, 28, 18, '#1a3a5a'); for (let y = 96; y < 110; y += 3) P.rect(x + 18, y, 4 + ((x + y) % 14), 1, ['#7ad86e', '#ffe066', '#ff8cc6', '#5ab8ff'][(x + y) % 4]); P.rect(x + 28, 112, 4, 2, OUT); P.rect(x + 16, 112, 22, 2, '#8a8a9a'); }
    for (const x of [44, 314, 404]) { P.rect(x, 124, 30, 4, '#ff5c9a'); P.rect(x + 2, 110, 26, 14, '#ff5c9a'); P.rect(x + 13, 128, 3, 19, '#8a8a9a'); }
    P.rect(270, 30, 2, 70, '#8a8a9a'); P.rect(260, 40, 30, 50, '#ffffff'); P.rect(262, 42, 26, 46, '#fff6c2'); for (let i = 0; i < 6; i++) P.rect(264 + (i % 2) * 12, 46 + Math.floor(i / 2) * 14, 10, 10, ['#ff8cc6', '#7ad86e', '#5ab8ff', '#ffe066', '#c890ff', '#ffa14a'][i]);
    P.rect(20, 40, 70, 4, '#8a5226'); P.rect(20, 66, 70, 4, '#8a5226'); for (const [x, c] of [[26, '#ffd23f'], [44, '#c8c8d8'], [62, '#ff8cc6'], [78, '#a06aff']]) { P.rect(x, 30, 8, 10, c); P.rect(x + 2, 26, 4, 4, c); } for (const [x, c] of [[28, '#5ab8ff'], [48, '#7ad86e'], [68, '#ffe066']]) P.rect(x, 56, 10, 10, c);
    P.ellipse(360, 168, 18, 7, '#ff8cc6'); P.ellipse(360, 164, 14, 6, '#ffb0d8');
    P.ellipse(240, 166, 70, 8, '#5ab8ff'); P.ellipse(240, 166, 60, 6, '#8ad0ff');
  },
  potion: P => {
    brickWall(P, 0, 0, 320, 147, '#5a4a7a', '#4a3a6a', '#3a2a5a'); P.rect(0, 0, 320, 6, '#2a1a4a');
    P.rect(0, 147, 320, 33, '#3a2a5a'); P.rect(0, 147, 320, 1, '#a06aff'); for (let y = 152; y < 180; y += 8) for (let x = (y % 16); x < 320; x += 16) P.rect(x, y, 8, 4, '#4a3a6a');
    P.rect(20, 116, 180, 4, '#a86e3e'); P.rect(24, 120, 4, 27, '#6a4422'); P.rect(192, 120, 4, 27, '#6a4422'); P.rect(110, 120, 4, 27, '#6a4422');
    for (let i = 0; i < 5; i++) { P.rect(24 + i * 36, 40, 30, 3, '#a86e3e'); for (let k = 0; k < 3; k++) { const c = ['#7aff9a', '#ff8cf0', '#5ab8ff', '#ffe066', '#ff8a5a'][(i + k) % 5]; P.rect(27 + i * 36 + k * 9, 32, 6, 8, c); P.rect(28 + i * 36 + k * 9, 29, 4, 3, '#bfe3ff'); } }
    P.rect(220, 40, 60, 50, '#e8d8a8'); P.rect(222, 42, 56, 46, '#f6ecc8'); for (let i = 0; i < 5; i++) P.rect(226, 48 + i * 8, 30 + (i * 7) % 20, 2, '#7a5a3a');
    P.rect(232, 136, 56, 11, '#4a4a5a'); P.ellipse(260, 126, 30, 14, OUT); P.ellipse(260, 126, 27, 12, '#3a3a4a'); P.ellipse(260, 118, 25, 4, '#2a2a3a');
    for (let x = 240; x < 282; x += 6) P.rect(x, 140, 4, 7, ['#ff8a2a', '#ffe066'][x % 2]);
    P.rect(300, 60, 3, 87, '#6a4422'); P.circle(301, 58, 4, '#7aff9a');
  },
  sweets: P => {
    P.rect(0, 0, 320, 147, '#ffe0ec'); for (let x = 0; x < 320; x += 20) P.rect(x, 0, 10, 147, '#ffd2e4'); P.rect(0, 0, 320, 8, '#ff8cc6'); for (let x = 0; x < 320; x += 8) P.rect(x, 8, 4, 4, '#ffffff');
    P.rect(0, 147, 320, 33, '#ffffff'); for (let y = 147; y < 180; y += 8) for (let x = (y % 16); x < 320; x += 16) P.rect(x, y, 8, 8, '#ff8cc6'); P.rect(0, 147, 320, 1, '#c43a7a');
    P.rect(20, 116, 180, 5, '#ffffff'); P.rect(20, 121, 180, 26, '#ffc2e0'); for (let x = 24; x < 200; x += 12) P.rect(x, 124, 8, 20, '#ffd6ec');
    for (let i = 0; i < 4; i++) { P.rect(24 + i * 46, 40, 40, 3, '#ffffff'); P.circle(34 + i * 46, 34, 5, ['#8a5a3a', '#ff5c7a', '#e09a1a', '#7ad8b0'][i]); P.circle(48 + i * 46, 35, 4, ['#ff8cc6', '#ffe066', '#c890ff', '#5ab8ff'][i]); }
    P.rect(226, 70, 70, 77, '#c8c8d8'); P.rect(230, 74, 62, 40, '#4a4a5a'); P.rect(236, 80, 50, 28, '#ff9a5a'); P.rect(236, 80, 50, 2, '#ffe066'); for (const y of [122, 132]) P.circle(250 + (y % 3) * 20, y, 3, '#ff5c9a'); P.rect(226, 66, 70, 4, '#ff8cc6');
    P.rect(110, 54, 60, 34, '#ffffff'); P.rect(112, 56, 56, 30, '#fff0f6'); P.circle(126, 70, 7, '#d09040'); P.circle(126, 70, 3, '#fff0f6'); P.rect(140, 64, 6, 14, '#ff8cc6'); P.rect(150, 66, 12, 10, '#8a5a3a');
  },
});

// ---------- рецепты лабораторий ----------
const POTION_ING = [['Синяя роса', '#5ab8ff'], ['Лепестки розы', '#ff8cc6'], ['Звёздная пыль', '#ffe066'], ['Лесной лист', '#7ad86e']];
const POTIONS = { '0-1': ['Зелье нежности', '#c890ff', 'Вокруг летают сердечки!'], '0-2': ['Зелье полёта', '#9ad8ff', 'Прыг — выше облаков!'], '0-3': ['Зелье свежести', '#5ad8c8', 'Пахнет лесом после дождя!'], '1-2': ['Зелье сияния', '#ffd23f', 'Ты сияешь, как звёздочка!'], '1-3': ['Зелье цветов', '#ff8a9a', 'Вокруг распустились цветы!'], '2-3': ['Зелье волшебного леса', '#a8e060', 'Лесные феи машут тебе!'] };
const SWEET_ING = [['Шоколад', '#8a5a3a'], ['Клубника', '#ff5c7a'], ['Карамель', '#e09a1a'], ['Мята', '#7ad8b0']];
const SWEETS = { '0-1': ['Клубника в шоколаде', 'Ням! Сочная клубничка в шоколаде!'], '0-2': ['Шоколадная ириска', 'Тянется и тает во рту!'], '0-3': ['Мятный шоколад', 'Свежо и сладко!'], '1-2': ['Клубничный леденец', 'Леденец блестит, как стекло!'], '1-3': ['Клубнично-мятный зефир', 'Мягкий-мягкий зефир!'], '2-3': ['Мятная карамель', 'Холодок и сладость!'] };
const POT_BOTTLE = ['...KK...', '..KWWK..', '...KK...', '..KLLK..', '.KLLLLK.', 'KLLWLLLK', 'KLWLLLLK', 'KLLLLLLK', 'KLLLLLLK', '.KLLLLK.', '..KKKK..'];
const SWEET_ROWS = ['....KK....', '...KCCK...', '..KAAAAK..', '.KAAWAAAK.', 'KAAAAAAAAK', 'KKKKKKKKKK', '.KBbBbBbK.', '.KBbBbBbK.', '..KBbBbK..', '..KKKKKK..'];
const labImg = {};
const potionImg = (col, px) => labImg['p' + col + px] || (labImg['p' + col + px] = sprite(POT_BOTTLE, { K: OUT, W: '#ffffff', L: col }, px));
const sweetImg = (a, b, px) => labImg['s' + a + b + px] || (labImg['s' + a + b + px] = sprite(SWEET_ROWS, { K: OUT, W: '#ffffff', C: '#e8302c', A: a, B: b, b: '#ffffff' }, px));
const labKey = (a, b) => Math.min(a, b) + '-' + Math.max(a, b);
function labAdd(i, list) {
  const pot = RS.id === 'sweets' ? 'печь' : 'котёл';
  if (RS.mix.length >= 2) { say('Уже выбрано два. Нажми на ' + pot + '!'); return; }
  RS.mix.push(i); SFX.pet(); say('Добавлено: ' + list[i][0] + (RS.mix.length === 1 ? '. Теперь второй!' : '. Теперь нажми на ' + pot + '!'));
  for (let k = 0; k < 10; k++) RS.parts.push({ x: RS.P.x + rnd(-30, 30), y: 420, vx: rnd(-80, 80), vy: rnd(-300, -100), t: 0.7, c: list[i][1] });
}
function brewPotion() {
  if (RS.mix.length < 2) { say(RS.mix.length ? 'Добавь ещё один ингредиент со стола!' : 'Сначала положи в котёл два ингредиента со стола!'); return; }
  const [a, b] = RS.mix; RS.mix = [];
  if (a === b) { SFX.lose(); say('Буль… Ничего не вышло. Нужны два разных ингредиента!'); return; }
  const k = labKey(a, b), [name, col, fx] = POTIONS[k], isNew = !save.potions.includes(k);
  if (isNew) { save.potions.push(k); save.magic++; persist(); }
  SFX.magic(); RS.brew = 2;
  RS.reveal = { t: 1.2, draw: (x, y) => { const im = potionImg(col, 10); ctx.drawImage(im, x - im.width / 2, y - im.height / 2); }, name: name + '!', sub: isNew ? 'Новый рецепт! +1 магическая монета' : fx };
}
function bakeSweet() {
  if (RS.mix.length < 2) { say(RS.mix.length ? 'Добавь ещё один вкус со стола!' : 'Сначала выбери два вкуса на столе!'); return; }
  const [a, b] = RS.mix; RS.mix = [];
  if (a === b) { SFX.lose(); say('Получилось слишком просто. Возьми два разных вкуса!'); return; }
  const k = labKey(a, b), [name, fx] = SWEETS[k], isNew = !save.sweets.includes(k), ca = SWEET_ING[Math.min(a, b)][1], cb = SWEET_ING[Math.max(a, b)][1];
  if (isNew) { save.sweets.push(k); save.rainbow++; persist(); }
  SFX.win(); RS.brew = 2;
  RS.reveal = { t: 1.2, draw: (x, y) => { const im = sweetImg(cb, ca, 10); ctx.drawImage(im, x - im.width / 2, y - im.height / 2); }, name: name + '!', sub: isNew ? 'Новая сладость! +1 радужная монета' : fx };
}
function drawLabMix(list, cx) {
  // что лежит в котле/печи сейчас
  RS.mix.forEach((i, k) => { rr(cx - 70 + k * 80, 300, 60, 44, 10, list[i][1], '#ffffff', 3); text(String(k + 1), cx - 40 + k * 80, 322, 22, '#ffffff', 'center', 700, OUT); });
  for (let i = 0; i < 4; i++) { const x = [200, 400, 600, 800][i]; rr(x - 30, 412, 60, 32, 8, list[i][1], '#ffffff', 3); }
}
const DEV_IDEAS = ['Идея: добавить новый праздник!', 'Идея: новый мир с динозаврами!', 'Идея: питомец, который растёт!', 'Идея: волшебная библиотека!', 'Идея: космическая станция!'];
const ROBOT = sprite(['..K..K..', '..KKKK..', '.KMMMMK.', 'KMWMMWMK', 'KMMMMMMK', 'KMRRRRMK', '.KKKKKK.', 'KBBBBBBK', 'KBYBBGBK', 'KBBBBBBK', '.KK..KK.', '.KK..KK.'], { K: OUT, M: '#c8d0e8', W: '#5ab8ff', R: '#ff5c9a', B: '#9aa6c8', Y: '#ffe066', G: '#7ad86e' }, 7);

Object.assign(ROOMS, {
  brick_small: { name: 'Кирпичный домик', w: 1280, music: 'meadow', hint: 'Уютный домик бабушки',
    npcs: [{ p: { hair: '#d8d8e0', shirt: '#9a7ae8', long: true, dress: true }, scale: 7, x: 820, range: 40, say: 'Здравствуй! Хочешь чаю с вареньем?' }],
    objs: [
      { x: 240, name: 'Клубочки', act: () => { RS.hearts = 1.5; SFX.pet(); say('Клубочки для вязания: розовый и голубой.'); } },
      { x: 600, name: 'Камин', act: () => { RS.fire = !RS.fire; SFX.door(); say(RS.fire ? 'Камин горит — тепло и уютно!' : 'Камин погас.'); } },
      { x: 920, name: 'Чай с вареньем', act: () => { RS.hearts = 1.5; SFX.pet(); say(pick(['Вкусный чай с малиновым вареньем!', 'Бабушкины пирожки — ням!', 'Чай с лимоном и мёдом!'])); } },
      { x: 1150, name: 'Комод', act: () => findSilver('brick_small', 'Нашлась в бабушкином комоде') },
    ],
    draw() { if (RS.fire) for (let i = 0; i < 8; i++) { ctx.fillStyle = ['#ff8a2a', '#ffe066', '#ff5c3a'][i % 3]; ctx.fillRect(540 + i * 14, 560 - Math.abs(Math.sin(T * 8 + i)) * 40 - (i % 3) * 8, 12, 16); } } },
  brick_big: { name: 'Большой кирпичный дом', w: 1920, music: 'meadow', hint: 'Большой дом для большой семьи',
    npcs: [{ sid: 'dog2', x: 1000, range: 140, say: 'Гав! Я живу в большом доме!' }, { p: { hair: '#2a1f3e', shirt: '#ffd23f', long: false }, scale: 6, x: 1400, range: 60, say: 'Привет! Хочешь послушать пианино?' }],
    objs: [
      { x: 240, name: 'Пианино', act: () => { [523, 659, 784, 1047].forEach((f, i) => beep(f, f, 0.25, 'triangle', 0.08, i * 0.18)); RS.notes = 2; say('До-ми-соль-до! Красивая музыка!'); } },
      { x: 880, name: 'Диван', act: () => { RS.hearts = 1.5; SFX.pet(); say('Мягкий диван с подушками. Можно отдохнуть!'); } },
      { x: 1260, name: 'Аквариум', act: () => { SFX.pet(); say('Рыбки плавают и пускают пузырьки!'); RS.bubbles = 3; } },
      { x: 1700, name: 'Копилка-свинка', act: () => findSilver('brick_big', 'Выпала из копилки-свинки') },
    ],
    draw() {
      if (RS.notes > 0) for (let i = 0; i < 4; i++) text('♪', 200 + i * 30, 330 - (2 - RS.notes) * 80 - i * 14, 30, ['#ff8cc6', '#ffe066', '#5ab8ff', '#7ad86e'][i], 'center', 700, OUT);
      for (let i = 0; i < 3; i++) { const x = 1200 + i * 40 + Math.sin(T * 1.5 + i * 2) * 30, im = fishSprite(i, 3); ctx.drawImage(im, x, 430 + i * 22); }
      rr(1668, 520, 64, 46, 20, '#ff9eb8', '#ffffff', 3); ctx.fillStyle = OUT; ctx.fillRect(1690, 524, 20, 4); ctx.fillRect(1716, 536, 5, 5); ctx.fillStyle = '#ff7aa0'; ctx.fillRect(1726, 540, 12, 12); ctx.fillRect(1678, 566, 8, 18); ctx.fillRect(1712, 566, 8, 18);
      if (RS.bubbles > 0) for (let i = 0; i < 6; i++) { ctx.fillStyle = '#ffffff'; ctx.fillRect(1200 + i * 20, 500 - ((T * 80 + i * 30) % 110), 6, 6); }
    },
    update(dt) { RS.notes = Math.max(0, (RS.notes || 0) - dt); RS.bubbles = Math.max(0, (RS.bubbles || 0) - dt); } },
  brick_two: { name: 'Двухэтажный дом: первый этаж', w: 1280, music: 'meadow', hint: 'Кухня внизу, а по лестнице — наверх!',
    npcs: [{ sid: 'cat2', x: 400, range: 80, say: 'Мур! Наверху так интересно!' }],
    objs: [
      { x: 160, name: 'Плита', act: () => { RS.hearts = 1.5; SFX.pet(); say(pick(['Блинчики с мёдом! Ням!', 'Оладушки со сметаной!', 'Омлет с помидорами!'])); } },
      { x: 600, name: 'Обеденный стол', act: () => say('На столе ваза с лимонами и чашка какао.') },
      { x: 1080, name: 'Лестница наверх', act: () => { SFX.door(); ROOM_AT = 1120; go('room', 'brick_two_up'); } },
    ] },
  brick_two_up: { name: 'Двухэтажный дом: второй этаж', w: 1280, music: 'meadow', back: 'brick_two', backAt: 1080,
    hint: () => save.secretFound ? 'За книжной полкой — тайный ход!' : 'Спальня и книжная полка… какая-то она странная',
    npcs: [],
    objs: [
      { x: 200, name: 'Шкатулка под кроватью', act: () => findSilver('brick_two', 'Лежала в шкатулке под кроватью') },
      { x: 640, get name() { return save.secretFound ? 'Тайный ход' : 'Книжная полка'; }, act: () => {
        if (save.secretFound) { SFX.door(); go('room', 'secret'); return; }
        RS.shelf = (RS.shelf || 0) + 1; SFX.click();
        if (RS.shelf === 1) say('Одна книга торчит из полки…');
        else if (RS.shelf === 2) say('Книга не вынимается. Может, потянуть ещё раз?');
        else { save.secretFound = true; persist(); SFX.unlock(); RS.open = 1.5; say('Полка отъехала в сторону! Это тайный ход!'); } } },
      { x: 900, name: 'Телескоп', act: () => { SFX.magic(); say('В телескоп видно луну и звёзды!'); } },
      { x: 1140, name: 'Лестница вниз', act: () => { SFX.door(); ROOM_AT = 1080; go('room', 'brick_two'); } },
    ],
    draw() {
      if (!save.secretFound) return;
      ctx.fillStyle = OUT; ctx.fillRect(556, 252, 168, 340); ctx.fillStyle = '#1e1238'; ctx.fillRect(564, 260, 152, 332);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = ['#a06aff', '#ff8cf0', '#7aff9a'][i % 3]; ctx.fillRect(580 + (i * 37) % 120, 290 + ((i * 53 + T * 40) % 280), 6, 6); }
      ctx.fillStyle = '#8a5226'; ctx.fillRect(728, 256, 40, 336);
    } },
  secret: { name: 'Тайная комната', w: 1280, music: 'castle', back: 'brick_two_up', backAt: 640, hint: () => (isBoy() ? 'Ты нашёл' : 'Ты нашла') + ' тайную комнату!',
    npcs: [],
    objs: [
      { x: 200, name: 'Светящиеся кристаллы', act: () => { RS.glow = 3; SFX.magic(); say('Кристаллы засветились всеми цветами!'); } },
      { x: 600, name: 'Старая карта', act: () => say('На карте весь город… а крестик — прямо здесь!') },
      { x: 840, name: 'Волшебное зеркало', act: () => { SFX.pet(); RS.hearts = 1.5; say(pick(['Зеркало шепчет: «Ты самая смелая!»', 'Зеркало шепчет: «У тебя доброе сердце!»', 'Зеркало шепчет: «Ты умеешь находить тайны!»'])); } },
      { x: 1080, name: 'Сундук с сокровищами', act: () => {
        if (save.secretChest) { say('Сундук пуст, но здесь всё равно волшебно!'); return; }
        save.secretChest = true; save.magic += 5; save.silver += 3; persist(); SFX.unlock();
        RS.reveal = { t: 1.2, draw: (x, y) => { ctx.drawImage(ART.coinMagic, x - 110, y - 40, 80, 80); ctx.drawImage(ART.coinSilver, x + 30, y - 40, 80, 80); }, name: 'Сокровища!', sub: '+5 магических и +3 серебряные монеты' }; } },
    ],
    draw() {
      const chest = (x, y, open) => { rr(x - 60, y, 120, 70, 8, '#a86e3e', '#ffd23f', 4); ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 8, y + 10, 16, 20); if (!open) rr(x - 64, y - 30, 128, 36, 10, '#c98e5a', '#ffd23f', 4); else { rr(x - 64, y - 60, 128, 30, 10, '#c98e5a', '#ffd23f', 4); for (let i = 0; i < 5; i++) { ctx.fillStyle = ['#ffd23f', '#a06aff', '#d8dce8'][i % 3]; ctx.fillRect(x - 40 + i * 18, y - 12 - Math.abs(Math.sin(T * 3 + i)) * 10, 12, 12); } } };
      chest(1080, 520, save.secretChest);
      if (RS.glow > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, RS.glow) * 0.5; for (const [x, c] of [[120, '#7aff9a'], [240, '#5ab8ff'], [1000, '#ff8cf0'], [1160, '#7aff9a']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, 520, 90, 0, 6.29); ctx.fill(); } ctx.restore(); }
      for (let i = 0; i < 10; i++) { ctx.fillStyle = '#fff6c2'; ctx.fillRect((i * 131 + T * 20) % 1280, 120 + ((i * 71) % 300) + Math.sin(T * 2 + i) * 10, 4, 4); }
    },
    update(dt) { RS.glow = Math.max(0, (RS.glow || 0) - dt); } },
  dev: { name: 'Дом разработчика', w: 1920, music: 'menu', hint: 'Здесь создаётся «Пиксельный мир». Разработчик — это ты!',
    npcs: [],
    objs: [
      { x: 300, name: 'Полка наград', act: () => say('Награды: ' + save.levels + ' уровней, ' + save.stars.length + ' секретных звёзд, ' + save.gifts.length + ' подарков!') },
      { x: 720, name: 'Большой экран', act: () => { RS.code = 3; SFX.magic(); say('На экране — заставка «Пиксельного мира»!'); } },
      { x: 1080, name: 'Доска идей', act: () => { SFX.click(); say(pick(DEV_IDEAS)); } },
      { x: 1300, name: 'Компьютер', act: () => { RS.code = 3; SFX.click(); say(pick(['Пишем код: героиня прыгает выше!', 'Рисуем новые пиксели!', 'Ищем ошибки — и чиним их!'])); } },
      { x: 1460, name: 'Пуфик', act: () => { RS.hearts = 1.5; SFX.pet(); say('Мягкий пуфик — отдохнуть и придумать новое!'); } },
      { x: 1850, name: 'Робот-помощник', act: () => { SFX.pet(); say(save.secretFound ? 'Бип! Тайная комната найдена! Молодец!' : 'Бип! Говорят, в двухэтажном доме за книжной полкой есть тайная комната!'); } },
    ],
    draw() {
      ctx.fillStyle = '#3a2a7a'; ctx.fillRect(536, 96, 448, 248);
      text('Пиксельный мир', 760, 170, 46, '#ffd23f', 'center', 700, OUT);
      for (let i = 0; i < 12; i++) { ctx.fillStyle = ['#ff8cc6', '#5ab8ff', '#7ad86e', '#ffe066'][i % 4]; ctx.fillRect(560 + i * 36, 230 + Math.sin(T * 3 + i) * 10, 16, 16); }
      if (RS.code > 0) text('Загрузка новой версии…', 760, 300, 22, '#ffffff', 'center');
      else text('Сделано с любовью', 760, 300, 22, '#ffffff', 'center');
      const by = FLOOR - ROBOT.height - Math.abs(Math.sin(T * 3)) * 8; ctx.drawImage(ROBOT, 1850 - ROBOT.width / 2, by);
    },
    update(dt) { RS.code = Math.max(0, (RS.code || 0) - dt); } },
  potion: { name: 'Лаборатория зелий', w: 1280, music: 'castle', hint: () => 'Смешай два ингредиента в котле · рецептов ' + save.potions.length + ' из 6 · магических монет ' + save.magic,
    npcs: [{ sid: 'cat', x: 1200, range: 20, say: 'Мур! Я кот-алхимик. Смешивай разное!' }],
    objs: POTION_ING.map((g, i) => ({ x: [200, 400, 600, 800][i], name: g[0], act: () => labAdd(i, POTION_ING) })).concat([{ x: 1040, name: 'Котёл', act: () => brewPotion() }]),
    draw() {
      drawLabMix(POTION_ING, 1040);
      const col = RS.mix.length ? POTION_ING[RS.mix[RS.mix.length - 1]][1] : '#7a7a9a';
      for (let i = 0; i < 6; i++) { ctx.fillStyle = col; ctx.fillRect(960 + i * 28, 470 - Math.abs(Math.sin(T * 4 + i)) * (RS.brew > 0 ? 60 : 16), 14, 14); }
    },
    update(dt) { if (!RS.mix) RS.mix = []; RS.brew = Math.max(0, (RS.brew || 0) - dt); } },
  sweets: { name: 'Лаборатория сладостей', w: 1280, music: 'unicorns', hint: () => 'Выбери два вкуса и нажми на печь · сладостей ' + save.sweets.length + ' из 6 · радужных монет ' + save.rainbow,
    npcs: [{ p: { hair: '#ffffff', shirt: '#ffffff', pants: '#ff8cc6', long: false }, scale: 7, x: 1200, range: 20, say: 'Я кондитер! Смешай два разных вкуса!' }],
    objs: SWEET_ING.map((g, i) => ({ x: [200, 400, 600, 800][i], name: g[0], act: () => labAdd(i, SWEET_ING) })).concat([{ x: 1040, name: 'Волшебная печь', act: () => bakeSweet() }]),
    draw() {
      drawLabMix(SWEET_ING, 1040);
      if (RS.brew > 0) for (let i = 0; i < 8; i++) { ctx.fillStyle = ['#ff8cc6', '#ffe066', '#ffffff'][i % 3]; ctx.fillRect(940 + i * 26, 270 - (2 - RS.brew) * 80 - (i % 3) * 12, 10, 10); }
    },
    update(dt) { if (!RS.mix) RS.mix = []; RS.brew = Math.max(0, (RS.brew || 0) - dt); } },
});
