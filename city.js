// ===== Пиксельный мир — город и мини-игры (аквапарк, волейбол, перемена) =====
'use strict';
const CITY_W = 9600; // ширина города в пикселях (7,5 экрана; последние 2,5 — новая кирпичная улица)
const CITY_BGW = CITY_W / 4;

// ---------- люди ----------
const PERSON = ['....KKKKKK....', '...KHHHHHHK...', '..KHHHHHHHHK..', '..KHSSSSSSHK..', '..KSSESSESSK..', '..KSSSSSSSSK..', '..KSSSKKSSSK..', '...KSSSSSSK...', '....KKSSKK....', '...KCCCCCCK...', '..KCCCCCCCCK..', '.KSKCCCCCCKSK.', '.KSKCCCCCCKSK.', '.KSKCCCCCCKSK.', '.KKKCCCCCCKKK.', '...KPPPPPPK...', '...KPPKKPPK...', '...KPPKKPPK...', '...KPPKKPPK...', '...KSSKKSSK...', '..KOOOKKOOOK..', '..KKKKKKKKKK..'];
function personRows(long, dress, beard) {
  let r = PERSON.map(s => [...s]);
  if (long) for (let y = 3; y <= 10; y++) { r[y][1] = 'K'; r[y][2] = 'H'; r[y][11] = 'H'; r[y][12] = 'K'; }
  if (dress) for (let y = 15; y <= 18; y++) r[y] = [...'..KCCCCCCCCK..'];
  if (beard) { for (let y = 5; y <= 8; y++) r[y] = r[y].map(c => c === 'S' ? 'W' : c); r[9][6] = 'W'; r[9][7] = 'W'; r[10][6] = 'W'; r[10][7] = 'W'; }
  return r.map(a => a.join(''));
}
const peopleImg = new Map();
function personSprite(p, scale) {
  const k = JSON.stringify(p) + scale;
  if (!peopleImg.has(k)) { const s = sprite(personRows(p.long, p.dress, p.beard), { W: '#ffffff', K: OUT, H: p.hair, S: p.skin || '#ffdcc6', E: '#3a2a6a', C: p.shirt, P: p.pants || '#3a3a6a', O: p.shoes || '#2a1f3e' }, scale); peopleImg.set(k, { r: s, l: mirror(s) }); }
  return peopleImg.get(k);
}
const CAR_ROWS = ['...................KKK..................', '..................KWWK..................', '.................KWWWK..................', '..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....', '.KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPKK...', 'KPPWPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPK..', 'KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYK..', 'KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYK..', 'KpppKKKKKppppppppppppppppKKKKKppppppK..', 'KppKGGGGGKppppppppppppppKGGGGGKpppK.....', '.KKKGGWGGKKKKKKKKKKKKKKKKGGWGGKKKK......', '...KGGGGGK..............KGGGGGK.........', '....KKKKK................KKKKK..........'];
const CARS = [['#5ab8ff', '#2a88d0'], ['#ffd23f', '#e09a1a'], ['#4ccf6a', '#2a9a48'], ['#ff5c5c', '#c43a3a']].map(([a, b]) => { const s = sprite(CAR_ROWS, { K: OUT, P: a, p: b, W: '#ffffff', Y: '#ffe066', G: '#4a4466' }, 4); return { r: s, l: mirror(s) }; });

// ---------- рисунок города ----------
function drawCity(P) {
  P.bands([[30, '#4f97f2'], [30, '#64aaf6'], [40, '#7dbcf8'], [80, '#93cbf9']]);
  P.circle(60, 22, 11, '#fff3b0'); P.circle(60, 22, 9, '#ffe066');
  for (let i = 0; i < 24; i++) P.cloud(40 + i * 100 + (i % 3) * 20, 18 + (i % 4) * 8, 6 + (i % 3) * 2);
  for (let x = 0; x < CITY_BGW; x += 14) { const h = 30 + ((x * 7) % 37); P.rect(x, 147 - h - 10, 12, h + 10, '#a8c8ec'); for (let y = 147 - h - 6; y < 140; y += 6) P.rect(x + 3, y, 2, 2, '#c8e0f8'); }
  P.hills(128, 2, 30, '#8ad8a8');
  // тротуар, дорога, трава
  P.rect(0, 147, CITY_BGW, 1, '#ffffff'); P.rect(0, 148, CITY_BGW, 5, '#cfc6bc'); for (let x = 0; x < CITY_BGW; x += 8) P.rect(x, 148, 1, 5, '#b8aea4');
  P.rect(0, 153, CITY_BGW, 2, '#8a8a9a'); P.rect(0, 155, CITY_BGW, 16, '#4a4a5a'); for (let x = 0; x < CITY_BGW; x += 16) P.rect(x, 162, 8, 1, '#ffffff');
  P.rect(0, 171, CITY_BGW, 9, '#5cc864'); P.flowers(0, CITY_BGW, 173, 178, 120, ['#ffffff', '#ff8cc6', '#ffe066']);
  for (const cx of [158, 478, 1305]) { for (let x = cx - 8; x < cx + 8; x += 4) P.rect(x, 155, 2, 16, '#ffffff'); P.rect(cx - 13, 120, 2, 33, '#2a2a3a'); P.rect(cx - 15, 112, 6, 14, '#2a2a3a'); P.px(cx - 13, 114, '#ff3b3b'); P.px(cx - 13, 118, '#ffd23f'); P.px(cx - 13, 122, '#4ccf6a'); }
  // 1. дом героини с бассейном
  P.house(20, 147, 60, 44, '#ffe9c4', '#e8642c'); P.rect(36, 112, 8, 8, '#bfe3ff'); P.rect(58, 112, 8, 8, '#bfe3ff');
  for (let x = 86; x < 142; x += 4) P.rect(x, 132, 2, 15, '#ffffff'); P.rect(86, 134, 56, 1, '#ffffff');
  P.rect(92, 141, 44, 6, '#3a8ad6'); P.rect(92, 141, 44, 1, '#bfe3ff'); P.rect(93, 142, 42, 4, '#5ab8ff'); P.rect(130, 136, 1, 6, '#c8c8d8'); P.rect(133, 136, 1, 6, '#c8c8d8');
  P.tree(8, 147, 7, ['#2a7a44', '#3a9a58', '#62c870']);
  // 2. городской парк
  P.rect(170, 128, 160, 19, '#6ad67a'); P.rect(170, 128, 160, 1, '#8ae08a');
  for (const x of [182, 228, 312]) P.tree(x, 147, 10, ['#2a7a44', '#3a9a58', '#62c870']);
  P.ellipse(262, 142, 16, 4, '#9aa6c8'); P.ellipse(262, 141, 13, 3, '#5ab8ff'); P.rect(261, 126, 2, 15, '#bfe3ff'); P.circle(262, 125, 3, '#bfe3ff');
  for (const x of [200, 285]) { P.rect(x, 139, 16, 2, '#a86e3e'); P.rect(x, 136, 16, 2, '#a86e3e'); P.rect(x + 1, 141, 1, 6, '#6a4422'); P.rect(x + 14, 141, 1, 6, '#6a4422'); }
  P.flowers(172, 328, 130, 146, 24, ['#ff5c7a', '#ffe066', '#ffffff', '#c89aff']);
  P.rect(170, 110, 2, 37, '#2a2a3a'); P.rect(328, 110, 2, 37, '#2a2a3a');
  // 3. больница
  P.rect(355, 90, 110, 57, '#ffffff'); P.rect(355, 90, 110, 3, '#c8e8e0'); for (let y = 96; y < 138; y += 11) for (let x = 362; x < 460; x += 12) P.rect(x, y, 7, 7, '#9ad8f0');
  P.rect(402, 76, 16, 6, '#2ab0a0'); P.rect(407, 71, 6, 16, '#2ab0a0'); P.rect(400, 130, 20, 17, '#bfe3ff'); P.rect(409, 130, 1, 17, '#8ab0c8');
  // 4. школа: многоэтажная, зелёно-жёлто-светлая
  P.rect(495, 92, 200, 55, '#f6f8e8'); for (const y of [92, 106, 120, 134]) { P.rect(495, y, 200, 2, '#4ccf6a'); P.rect(495, y + 2, 200, 1, '#ffd23f'); }
  for (let y = 96; y < 146; y += 14) for (let x = 502; x < 690; x += 16) if (!(x > 575 && x < 615 && y > 125)) { P.rect(x, y, 11, 8, '#9ad8f0'); P.rect(x + 5, y, 1, 8, '#ffffff'); }
  P.rect(575, 70, 40, 22, '#f6f8e8'); P.rect(575, 70, 40, 2, '#4ccf6a'); P.circle(595, 80, 6, '#ffffff'); P.circle(595, 80, 5, '#ffd23f'); P.rect(595, 76, 1, 4, OUT); P.rect(595, 80, 3, 1, OUT);
  P.rect(580, 126, 30, 21, '#4ccf6a'); P.rect(585, 130, 20, 17, '#bfe3ff'); P.rect(594, 130, 1, 17, '#2a9a48'); P.rect(576, 123, 38, 3, '#2a9a48');
  P.rect(700, 60, 1, 87, '#8a8a9a'); P.rect(701, 60, 12, 7, '#2ab0e0'); P.circle(707, 63, 1, '#ffd23f');
  // 5. магазины
  P.rect(722, 104, 50, 43, '#a020a8'); P.rect(778, 104, 50, 43, '#1a5ad6');
  for (const x of [722, 778]) { for (let i = 0; i < 50; i += 6) P.rect(x + i, 112, 3, 5, '#ffffff'); P.rect(x + 8, 122, 34, 14, '#bfe3ff'); P.rect(x + 20, 136, 10, 11, '#ffe9c4'); }
  // 6. спа
  P.rect(845, 108, 95, 39, '#e8d8ff'); P.ellipse(892, 108, 48, 12, '#c8b0ff'); P.ellipse(892, 120, 8, 6, '#4ccf6a'); P.rect(891, 114, 2, 12, '#2a9a48'); P.rect(880, 132, 24, 15, '#bfe3ff');
  for (let i = 0; i < 6; i++) P.px(862 + i * 2, 94 - (i % 2) * 2, '#ffffff');
  // 7. большой храм
  P.rect(965, 138, 210, 9, '#e8dcc0'); P.rect(970, 134, 200, 4, '#f0e6d0');
  P.rect(985, 88, 170, 46, '#f6efe0'); P.rect(985, 88, 170, 3, '#ffd23f');
  for (let x = 990; x < 1155; x += 14) { P.rect(x, 94, 6, 40, '#ffffff'); P.rect(x + 4, 94, 2, 40, '#e0d6c0'); }
  P.ellipse(1070, 80, 30, 22, '#3a7ad6'); P.rect(1040, 80, 60, 10, '#f6efe0'); P.rect(1040, 79, 60, 2, '#ffd23f'); P.ellipse(1062, 70, 6, 6, '#6aa0f0');
  P.rect(1069, 48, 2, 12, '#ffd23f'); P.circle(1070, 46, 2, '#ffd23f');
  for (const x of [978, 1162]) { P.rect(x - 6, 60, 12, 87, '#f6efe0'); P.rect(x - 6, 60, 12, 2, '#ffd23f'); P.tri(x, 40, 60, 7, '#6aa0f0', '#2a5ab0', '#3a7ad6'); P.rect(x - 1, 34, 2, 6, '#ffd23f'); }
  P.rect(1058, 112, 24, 22, '#c8a060'); P.ellipse(1070, 112, 12, 8, '#c8a060'); P.rect(1069, 106, 2, 28, '#a88040');
  // 8. река и мост
  P.rect(1200, 147, 90, 33, '#3a8ad6'); for (let y = 150; y < 180; y += 4) for (let x = 1202 + (y % 8); x < 1288; x += 10) P.rect(x, y, 5, 1, '#8ac8ff');
  P.rect(1195, 147, 100, 3, '#b8743a'); for (let x = 1196; x < 1295; x += 6) P.rect(x, 138, 2, 9, '#8a5226'); P.rect(1195, 138, 100, 2, '#b8743a');
  for (let i = 0; i < 100; i++) P.px(1195 + i, 150 + Math.round(Math.sin(i / 100 * Math.PI) * -0) + 6 - Math.round(Math.sin(i / 100 * Math.PI) * 6), '#8a5226');
  // 9. аквапарк
  P.rect(1310, 136, 170, 11, '#bfe3ff'); P.rect(1316, 139, 158, 7, '#3ab0e8'); for (let x = 1320; x < 1470; x += 12) P.rect(x, 141, 6, 1, '#ffffff');
  P.rect(1325, 60, 18, 76, '#ffd23f'); for (let y = 64; y < 134; y += 8) P.rect(1325, y, 18, 2, '#e09a1a'); P.rect(1321, 56, 26, 6, '#ff5c9a');
  const slide = (c, amp, end) => { for (let t = 0; t < 1; t += 0.004) { const x = 1343 + t * (end - 1343), y = 64 + t * 72 + Math.sin(t * Math.PI * 3) * amp; P.rect(x, y, 4, 4, c); P.px(x + 1, y + 1, '#ffffff'); } };
  slide('#ff5c9a', 10, 1420); slide('#4ccf6a', 16, 1460); slide('#9a7ae8', 6, 1390);
  for (const x of [1440, 1470]) { P.rect(x, 116, 2, 20, '#8a5226'); P.ellipse(x + 1, 114, 8, 3, '#ff8cc6'); }
  // 10. волейбольная площадка
  P.rect(1500, 141, 96, 6, '#f0d890'); P.rect(1500, 141, 96, 1, '#ffe9b0'); P.rect(1546, 112, 2, 35, '#ffffff');
  for (let y = 114; y < 128; y += 3) P.rect(1528, y, 38, 1, '#2a2a3a'); for (let x = 1528; x < 1566; x += 3) P.rect(x, 114, 1, 14, '#2a2a3a'); P.rect(1527, 113, 40, 2, '#ffffff');
  P.circle(1572, 136, 3, '#ffffff'); P.rect(1571, 134, 3, 1, '#5ab8ff');
  // 11–16. кирпичная улица: дома, дом разработчика, лаборатории (рисунок — в street.js)
  if (typeof drawBrickStreet === 'function') drawBrickStreet(P);
}

// здания: x — где вход (в пикселях игры)
const BUILDINGS = [
  { id: 'home', name: 'Мой дом', x: 200, sign: 220, act: () => go('room', 'home') },
  { id: 'park', name: 'Городской парк', x: 1000, sign: 1000, act: () => go('room', 'park') },
  { id: 'hospital', name: 'Больница', x: 1640, sign: 1640, act: () => go('room', 'hospital') },
  { id: 'school', name: 'Школа', x: 2380, sign: 2380, act: () => go('school') },
  { id: 'wb', name: 'Wildberries', x: 2990, sign: 2990, act: () => { shopTab = 'wb'; go('shop'); } },
  { id: 'ozon', name: 'Ozon', x: 3212, sign: 3212, act: () => { shopTab = 'ozon'; go('shop'); } },
  { id: 'spa', name: 'Спа и красота', x: 3570, sign: 3570, act: () => go('beauty', 'spa') },
  { id: 'temple', name: 'Храм', x: 4280, sign: 4280, act: () => go('room', 'temple') },
  { id: 'river', name: 'Река', x: 4980, sign: 4980, act: () => go('room', 'river') },
  { id: 'aqua', name: 'Аквапарк', x: 5580, sign: 5580, act: () => go('mini', 'aqua') },
  { id: 'volley', name: 'Волейбол', x: 6190, sign: 6190, act: () => go('mini', 'volley') },
];
const CITY_PEOPLE = [
  { x: 700, range: 120, p: { hair: '#2a1f3e', shirt: '#ff5c5c', long: false }, scale: 8, say: 'Здравствуй! Хорошего дня!' },
  { x: 1150, range: 140, p: { hair: '#8a5232', shirt: '#ffd23f', long: true, dress: true }, scale: 6, say: 'Привет! Пойдём играть в парк!' },
  { x: 1900, range: 100, p: { hair: '#f2c14e', shirt: '#ffffff', pants: '#5ab8ff', long: true }, scale: 8, say: 'Я врач. Мой руки перед едой!' },
  { x: 2650, range: 120, p: { hair: '#2a1f3e', shirt: '#4ccf6a', long: false }, scale: 6, say: 'Скоро звонок на урок!' },
  { x: 3800, range: 150, p: { hair: '#5e331c', shirt: '#9a7ae8', long: true, dress: true }, scale: 8, say: 'В спа так приятно отдыхать!' },
  { x: 5300, range: 120, p: { hair: '#e8642c', shirt: '#5ab8ff', long: false }, scale: 6, say: 'Ура, аквапарк! Горки — супер!' },
  { x: 5950, range: 100, p: { hair: '#2a1f3e', shirt: '#ff8cc6', long: true }, scale: 6, say: 'Сыграем в волейбол?' },
];
let CS = null;
function burstCity(x, y, cols) { if (!CS) return; for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, s = 100 + Math.random() * 200; CS.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 100, t: 0.8, c: cols[i % cols.length] }); } }
SCENES.city = {
  enter(arg) {
    if (!bgCache.city) bgCache.city = makeBg(drawCity, CITY_BGW);
    const bld = BUILDINGS.find(b => b.id === arg), startX = bld ? bld.x : arg === 'shop' ? 3100 : 300;
    CS = { P: { x: startX, y: FLOOR, vy: 0, face: 1, ground: true, walk: 0, vx: 0 }, cam: 0, parts: [],
      people: CITY_PEOPLE.map(p => ({ ...p, home: p.x, t: Math.random() * 6, bubble: 0, hearts: 0 })),
      animals: [{ sid: 'dog', x: 900, home: 900, t: 0 }, { sid: 'dog2', x: 1240, home: 1240, t: 2 }, { sid: 'butterfly', x: 1050, home: 1050, t: 1, fly: true }, { sid: 'cat2', x: 330, home: 330, t: 3 }].map(a => ({ ...a, bubble: 0, hearts: 0 })),
      cars: [0, 1, 2, 3].map(i => ({ x: i * 1700, dir: i % 2 ? -1 : 1, v: 160 + i * 30, c: CARS[i] })), near: null };
  },
  update(dt) {
    const P = CS.P; music(dt, 'meadow');
    const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
    const jump = keys.ArrowUp || keys.KeyW || touching(PAD.up) || touching(PAD.jump);
    P.vx = (right ? 1 : 0) - (left ? 1 : 0); if (P.vx) { P.face = P.vx; P.walk += dt * 9; }
    P.x = clamp(P.x + P.vx * 360 * dt, 40, CITY_W - 40);
    if (jump && P.ground) { P.vy = -950; P.ground = false; SFX.jump(); }
    P.vy += 2300 * dt; P.y += P.vy * dt; if (P.y >= FLOOR) { P.y = FLOOR; P.vy = 0; P.ground = true; }
    CS.cam = clamp(Math.round((P.x - 640) / 4) * 4, 0, CITY_W - W);
    for (const n of CS.people.concat(CS.animals)) { n.t += dt; n.x = n.home + Math.sin(n.t * 0.5) * (n.range || 70); n.face = Math.cos(n.t * 0.5) > 0 ? 1 : -1; n.bubble -= dt; n.hearts -= dt; }
    for (const c of CS.cars) { c.x += c.dir * c.v * dt; if (c.x > CITY_W + 200) c.x = -200; if (c.x < -200) c.x = CITY_W + 200; }
    for (const p of CS.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.t -= dt; } CS.parts = CS.parts.filter(p => p.t > 0);
    CS.near = BUILDINGS.find(b => Math.abs(b.x - P.x) < 90) || null;
  },
  draw() {
    const P = CS.P, cam = CS.cam;
    ctx.drawImage(bgCache.city, cam / 4, 0, 320, 180, 0, 0, W, H);
    ctx.save(); ctx.translate(-cam, 0);
    for (const b of BUILDINGS) if (Math.abs(b.sign - cam - 640) < 800) { ctx.font = `700 22px ${FONT}`; const tw = ctx.measureText(b.name).width + 32; rr(b.sign - tw / 2, 236, tw, 40, 10, CS.near === b ? '#ff8cc6' : '#ffffff', CS.near === b ? '#ffffff' : '#a9b4f0', 3); text(b.name, b.sign, 256, 22, CS.near === b ? '#ffffff' : OUT, 'center'); }
    const npcs = CS.people.map(p => ({ n: p, img: personSprite(p.p, p.scale) })).concat(CS.animals.map(a => ({ n: a, img: npcSprite(a.sid, a.sid === 'butterfly' ? 5 : 6) })));
    for (const { n, img } of npcs) {
      if (Math.abs(n.x - cam - 640) > 760) continue;
      const im = n.face > 0 ? img.r : img.l, y = n.fly ? FLOOR - 260 + Math.sin(n.t * 2) * 20 : FLOOR - im.height;
      ctx.drawImage(im, Math.round(n.x - im.width / 2), Math.round(y));
      if (n.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, n.x - 30 + i * 22, y - 30 - (1.5 - n.hearts) * 40 - i * 6);
      if (n.bubble > 0) { const s = n.say || (n.sid && n.sid.startsWith('dog') ? 'Гав-гав!' : n.sid === 'butterfly' ? 'Порх!' : 'Мур!'); ctx.font = `700 20px ${FONT}`; const tw = ctx.measureText(s).width + 30; rr(n.x - tw / 2, y - 62, tw, 44, 12, '#ffffff', null, 3); text(s, n.x, y - 40, 20, OUT, 'center'); }
      hotspot([n.x - im.width / 2 - cam, y, im.width, im.height], () => { n.hearts = 1.5; n.bubble = 2.5; SFX.pet(); });
    }
    const legs = !P.ground ? 'jump' : P.vx ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    drawGirl(P.x, P.y, P.face, legs, false, save.look, save.fairy, false);
    drawBuddy(P);
    for (const c of CS.cars) { const im = c.dir > 0 ? c.c.r : c.c.l; ctx.drawImage(im, Math.round(c.x - 80), 640); }
    for (const p of CS.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
    ctx.restore();
    backButton(() => go('map')); coinBadge();
    plaque('Город', CS.near ? 'Нажми «Войти», чтобы зайти: ' + CS.near.name : 'Гуляй по улице: ← →');
    controls(true);
    const Lb = PAD.laser; rr(Lb[0], Lb[1], Lb[2], Lb[3], 16, CS.near ? 'rgba(76, 207, 106, 0.95)' : 'rgba(255, 140, 198, 0.95)', '#ffffff', 4);
    if (CS.near) text('Войти', Lb[0] + Lb[2] / 2, Lb[1] + Lb[3] / 2, 24, '#ffffff', 'center', 700, 'rgba(0,0,0,0.25)'); else ctx.drawImage(ART.heartBig, Lb[0] + 36, Lb[1] + 36);
    hotspot(Lb, () => cityAction());
    // мини-карта улицы
    rr(390, 140, 500, 26, 10, 'rgba(36,40,92,0.85)', '#a9b4f0', 2); for (const b of BUILDINGS) { ctx.fillStyle = '#c9c5e6'; ctx.fillRect(395 + b.x / CITY_W * 490, 148, 4, 10); } ctx.fillStyle = '#ff5c9a'; ctx.fillRect(393 + P.x / CITY_W * 490, 144, 8, 18);
    for (const k of ['left', 'right', 'up', 'jump', 'laser']) pressGlow(PAD[k], touching(PAD[k]));
  },
  key(code) { if (code === 'Escape') go('map'); if (code === 'Space' || code === 'Enter') cityAction(); },
};
function cityAction() {
  if (CS.near) { SFX.door(); CS.near.act(); return; }
  let best = null, d = 1e9; for (const n of CS.people.concat(CS.animals)) { const dd = Math.abs(n.x - CS.P.x); if (dd < d) { d = dd; best = n; } }
  if (best && d < 200) { best.hearts = 1.5; best.bubble = 2.5; SFX.pet(); } else say('Подойди к дому или жителю!');
}

// ---------- МИНИ-ИГРЫ ----------
const MINI_BG = {
  volley: P => { P.bands([[40, '#5ab8ff'], [40, '#7ac8ff'], [100, '#a0dcff']]); P.circle(260, 26, 12, '#ffe066'); P.cloud(60, 30, 8); P.rect(0, 110, 320, 37, '#3a8ad6'); for (let y = 114; y < 147; y += 6) for (let x = (y % 12); x < 320; x += 14) P.rect(x, y, 6, 1, '#8ac8ff');
    P.rect(0, 147, 320, 33, '#f0d890'); P.rect(0, 147, 320, 1, '#ffe9b0'); for (let i = 0; i < 60; i++) P.px((i * 53) % 320, 150 + (i * 7) % 28, '#d8c070'); P.rect(159, 117, 2, 30, '#ffffff'); for (let y = 118; y < 132; y += 3) P.rect(150, y, 20, 1, '#2a2a3a'); for (let x = 150; x < 170; x += 3) P.rect(x, 118, 1, 14, '#2a2a3a'); P.rect(149, 117, 22, 2, '#ffffff'); },
  aqua: P => { P.bands([[40, '#5ab8ff'], [40, '#7ac8ff'], [100, '#a0dcff']]); P.cloud(250, 26, 9); P.cloud(120, 40, 7);
    P.rect(30, 40, 24, 107, '#ffd23f'); for (let y = 44; y < 145; y += 8) P.rect(30, y, 24, 2, '#e09a1a'); P.rect(26, 36, 32, 6, '#ff5c9a');
    for (let t = 0; t < 1; t += 0.002) { const x = 54 + t * 200, y = 44 + t * 92 + Math.sin(t * Math.PI * 3) * 14; P.rect(x, y, 6, 6, '#ff5c9a'); P.rect(x + 1, y + 1, 3, 2, '#ffc2e0'); }
    P.rect(180, 136, 140, 11, '#bfe3ff'); P.rect(184, 139, 136, 8, '#3ab0e8'); P.rect(0, 147, 320, 33, '#bfe3ff'); for (let x = 0; x < 320; x += 10) P.rect(x, 147, 1, 33, '#a0cce8'); },
  yard: P => { P.bands([[40, '#5ab8ff'], [40, '#7ac8ff'], [100, '#a0dcff']]); P.rect(60, 60, 200, 87, '#f6f8e8'); for (const y of [60, 80, 100, 120]) { P.rect(60, y, 200, 2, '#4ccf6a'); P.rect(60, y + 2, 200, 1, '#ffd23f'); }
    for (let y = 66; y < 140; y += 20) for (let x = 70; x < 255; x += 22) P.rect(x, y, 14, 10, '#9ad8f0'); P.tree(30, 147, 10, ['#2a7a44', '#3a9a58', '#62c870']); P.tree(290, 147, 10, ['#2a7a44', '#3a9a58', '#62c870']); P.ground('#7ad86e', '#5cc864', '#4a9a4a', '#3a8a3a'); },
};
let MG = null;
SCENES.mini = {
  enter(type) {
    if (!bgCache['m_' + type]) bgCache['m_' + type] = makeBg(MINI_BG[type]);
    MG = { type, state: 'ready', score: 0, t: 0, P: { x: 300, y: FLOOR, vy: 0, face: 1, ground: true, walk: 0, vx: 0 }, ball: null, cat: { x: 980 }, stars: [], ride: 0, rides: MG && MG.type === type ? MG.rides : 0, coins: [], parts: [] };
    if (type === 'aqua') MG.P.x = 170;
  },
  update(dt) {
    const P = MG.P; MG.t += dt; music(dt, 'meadow');
    for (const p of MG.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.t -= dt; } MG.parts = MG.parts.filter(p => p.t > 0);
    if (MG.state !== 'play') return;
    const splash = (x, y, c = ['#bfe3ff', '#ffffff']) => { for (let i = 0; i < 14; i++) { const a = Math.random() * 3.14 + 3.14, s = 150 + Math.random() * 200; MG.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.7, c: c[i % 2] }); } };
    if (MG.type === 'aqua') {
      MG.ride += dt / 3.2; const t = Math.min(1, MG.ride);
      P.x = (54 + t * 200) * 4; P.y = (44 + t * 92 + Math.sin(t * Math.PI * 3) * 14) * 4 + 10;
      for (const c of MG.coins) if (!c.got && Math.hypot(c.x - P.x, c.y - (P.y - 60)) < 80) { c.got = true; MG.score++; SFX.coin(); }
      if (t >= 1) { splash(P.x, FLOOR - 40); SFX.door(); MG.state = 'done'; MG.rides++; save.coins += MG.score; persist(); }
      return;
    }
    const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
    const jump = keys.ArrowUp || keys.KeyW || touching(PAD.up) || touching(PAD.jump);
    P.vx = (right ? 1 : 0) - (left ? 1 : 0); if (P.vx) { P.face = P.vx; P.walk += dt * 9; }
    P.x = clamp(P.x + P.vx * 420 * dt, 60, MG.type === 'volley' ? 590 : 1220);
    if (jump && P.ground) { P.vy = -900; P.ground = false; SFX.jump(); }
    P.vy += 2300 * dt; P.y += P.vy * dt; if (P.y >= FLOOR) { P.y = FLOOR; P.vy = 0; P.ground = true; }
    if (MG.type === 'volley') {
      const b = MG.ball; b.vy += 700 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.vy > 0 && b.x < 640 && Math.abs(b.x - P.x) < 80 && b.y > P.y - 240 && b.y < P.y - 120) { b.vy = -820 - Math.random() * 120; b.vx = 300 + Math.random() * 120; MG.score++; SFX.coin(); splash(b.x, b.y, ['#ffffff', '#ffd23f']); }
      if (b.x > 660) MG.cat.x += clamp(b.x - MG.cat.x, -320 * dt, 320 * dt);
      if (b.vy > 0 && b.x > 660 && b.y > 440 && Math.abs(b.x - MG.cat.x) < 90) { b.vy = -760 - Math.random() * 120; b.vx = -(260 + Math.random() * 120 + MG.score * 6); SFX.jump(); }
      if (Math.abs(b.x - 640) < 22 && b.y > 470) { b.vx = -b.vx * 0.6; b.x += Math.sign(b.vx) * 24; }
      if (b.x < 30 || b.x > 1250) b.vx = -b.vx;
      if (b.y > FLOOR - 22) { if (b.x < 640) { MG.state = 'done'; SFX.lose(); MG.won = Math.min(12, Math.floor(MG.score / 2)); save.coins += MG.won; persist(); } else { MG.score += 3; SFX.star(); b.x = 980; b.y = 300; b.vx = -300; b.vy = -400; } }
    }
    if (MG.type === 'yard') {
      if (Math.random() < dt * 2.2) MG.stars.push({ x: rnd(80, 1200), y: -30, v: rnd(180, 300) });
      for (const s of MG.stars) { s.y += s.v * dt; if (!s.got && Math.abs(s.x - P.x) < 60 && s.y > P.y - 190 && s.y < P.y) { s.got = true; MG.score++; SFX.coin(); } }
      MG.stars = MG.stars.filter(s => !s.got && s.y < H);
      if (MG.t > 15) { MG.state = 'done'; MG.won = Math.ceil(MG.score / 2); save.coins += MG.won; persist(); SFX.win(); }
    }
  },
  draw() {
    const P = MG.P, type = MG.type;
    ctx.drawImage(bgCache['m_' + type], 0, 0, W, H);
    const titles = { volley: ['Волейбол', 'Отбивай мяч головой — прыгай!'], aqua: ['Аквапарк', 'Катайся с водной горки и собирай монетки'], yard: ['Перемена', 'Лови звёздочки в школьном дворе!'] };
    plaque(titles[type][0], titles[type][1]);
    if (type === 'volley') { const c = npcSprite('cat2', 7).l; ctx.drawImage(c, MG.cat.x - c.width / 2, FLOOR - c.height); if (MG.ball) { ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(MG.ball.x, MG.ball.y, 24, 0, 6.28); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(MG.ball.x, MG.ball.y, 20, 0, 6.28); ctx.fill(); ctx.fillStyle = '#5ab8ff'; ctx.fillRect(MG.ball.x - 20, MG.ball.y - 4, 40, 8); ctx.fillStyle = '#ffd23f'; ctx.fillRect(MG.ball.x - 4, MG.ball.y - 20, 8, 40); } }
    if (type === 'aqua') for (const c of MG.coins) if (!c.got) ctx.drawImage(ART.coin, c.x - 16, c.y - 16);
    if (type === 'yard') for (const s of MG.stars) ctx.drawImage(ART.starS, s.x - 13, s.y - 13);
    const legs = type === 'aqua' ? 'jump' : !P.ground ? 'jump' : P.vx ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    if (!(type === 'aqua' && MG.state === 'done')) drawGirl(P.x, P.y, P.face, legs, false, save.look, save.fairy, false);
    for (const p of MG.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 7, 7); }
    backButton(() => go(type === 'yard' ? 'school' : 'city', type === 'yard' ? undefined : type)); coinBadge();
    if (type !== 'aqua') { controls(true); for (const k of ['left', 'right', 'up', 'jump']) pressGlow(PAD[k], touching(PAD[k])); }
    rr(1040, 90, 220, 48, 12, 'rgba(36,40,92,0.92)', '#a9b4f0', 3); text((type === 'volley' ? 'Отбито: ' : 'Собрано: ') + MG.score, 1150, 114, 22, '#ffffff', 'center');
    if (type === 'yard' && MG.state === 'play') text('Осталось: ' + Math.max(0, Math.ceil(15 - MG.t)) + ' сек', 640, 150, 22, '#ffffff', 'center', 700, OUT);
    if (MG.state === 'ready') {
      dim(0.45); panel(390, 220, 500, 300);
      const help = { volley: 'Стой под мячом и прыгай — мяч отскочит к котику. Не дай мячу упасть на твоей стороне!', aqua: MG.rides >= 3 ? 'Ты уже покаталась 3 раза. Приходи ещё!' : 'Садись на горку — поедем вниз и соберём монетки!', yard: 'Бегай по двору и лови падающие звёздочки. У тебя 15 секунд!' }[type];
      wrap(help, 640, 290, 420, 22, '#ffffff', 'center', 1.3, 500);
      if (!(type === 'aqua' && MG.rides >= 3)) button(type === 'aqua' ? 'Поехали!' : 'Начать!', 540, 430, 200, 60, () => startMini());
      else button('В город', 540, 430, 200, 60, () => go('city', 'aqua'), 'cream');
    }
    if (MG.state === 'done') {
      dim(0.45); panel(390, 220, 500, 300);
      const got = type === 'aqua' ? MG.score : MG.won;
      text(type === 'volley' ? 'Мяч упал!' : type === 'aqua' ? 'Плюх! Ура!' : 'Звонок на урок!', 640, 280, 36, '#ffd23f', 'center', 700, OUT);
      ctx.drawImage(ART.coin, 560, 330); text('+' + got + ' монет', 606, 346, 26, '#ffffff');
      button('Ещё раз', 420, 430, 200, 60, () => { const r = MG.rides; SCENES.mini.enter(type); MG.rides = r; }, 'cream');
      button(type === 'yard' ? 'В школу' : 'В город', 660, 430, 200, 60, () => go(type === 'yard' ? 'school' : 'city', type === 'yard' ? undefined : type));
    }
  },
  key(code) { if (code === 'Escape') go(MG.type === 'yard' ? 'school' : 'city'); if ((code === 'Enter' || code === 'Space') && MG.state === 'ready') startMini(); },
};
function startMini() {
  if (MG.type === 'aqua' && MG.rides >= 3) return;
  MG.state = 'play'; MG.t = 0; MG.score = 0;
  if (MG.type === 'volley') MG.ball = { x: MG.P.x, y: 150, vx: 0, vy: 0 };
  if (MG.type === 'aqua') { MG.ride = 0; MG.coins = [0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map(t => ({ x: (54 + t * 200) * 4, y: (44 + t * 92 + Math.sin(t * Math.PI * 3) * 14) * 4 - 50 })); }
  if (MG.type === 'yard') MG.stars = [];
}
