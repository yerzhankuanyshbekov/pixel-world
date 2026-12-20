// ===== Пиксельный мир — Новогодний город =====
'use strict';
const NY_W = 3840; // три экрана
const NY_BALLS = ['#e8302c', '#ffffff', '#2a9a48']; // ёлочные шары только красные, белые и зелёные

function drawNewYear(P) {
  P.bands([[30, '#0e1438'], [30, '#16204e'], [40, '#1e2c64'], [80, '#28387a']]);
  P.stars(120, 90, ['#ffffff', '#bfe3ff']); P.circle(820, 26, 13, '#f2f6ff'); P.circle(816, 22, 3, '#d8e0f0');
  for (let x = 0; x < 960; x++) { const y = 34 + Math.sin(x / 40) * 6; P.px(x, y, '#3ad08a'); P.px(x, y + 2, '#2ab0a0'); }
  P.hills(112, 6, 22, '#c8d8f0', '#ffffff'); P.hills(126, 4, 13, '#e8f0fc', '#ffffff');
  for (const x of [20, 70, 160, 640, 700, 900, 940]) { P.pine(x, 147, 30, '#1f5a4e', '#2f7a6a'); P.rect(x - 4, 127, 9, 2, '#ffffff'); P.rect(x - 2, 120, 5, 2, '#ffffff'); }
  // домики со снежными крышами и тёплыми окнами
  for (const [x, w, h, wall] of [[30, 44, 34, '#c8604a'], [90, 40, 30, '#e8d8b8'], [560, 46, 36, '#5a8ac8'], [610, 38, 28, '#c8604a'], [870, 44, 34, '#e8d8b8']]) {
    P.rect(x, 147 - h, w, h, wall); P.tri(x + w / 2, 147 - h - 18, 147 - h, w / 2 + 4, '#ffffff', '#d8e4f4', '#ffffff');
    P.rect(x + 5, 147 - h + 6, 8, 8, '#ffd86a'); P.rect(x + w - 13, 147 - h + 6, 8, 8, '#ffd86a'); P.rect(x + w / 2 - 3, 133, 7, 14, '#6a3a1a');
    for (let i = 0; i < w; i += 4) P.px(x + i, 147 - h - 1, NY_BALLS[(i / 4) % 3]);
  }
  // гирлянды над улицей
  for (let x0 = 0; x0 < 960; x0 += 80) for (let i = 0; i <= 80; i++) { const y = 70 + Math.sin(i / 80 * Math.PI) * 14; P.px(x0 + i, y, '#3a3a5a'); if (i % 8 === 4) { P.px(x0 + i, y + 1, NY_BALLS[(i / 8 + x0) % 3 | 0]); P.px(x0 + i, y + 2, NY_BALLS[(i / 8 + x0) % 3 | 0]); } }
  for (let x = 40; x < 960; x += 80) { P.rect(x, 70, 2, 77, '#2a2a3a'); P.rect(x - 3, 66, 8, 5, '#ffd86a'); P.circle(x + 1, 84, 4, '#2a9a48'); P.px(x + 1, 80, '#e8302c'); }
  // каток
  P.rect(220, 140, 140, 7, '#bfe3ff'); P.rect(220, 140, 140, 1, '#ffffff'); for (let i = 0; i < 12; i++) P.rect(228 + i * 11, 142 + (i % 3), 6, 1, '#ffffff');
  for (let x = 218; x < 364; x += 6) P.rect(x, 136, 2, 4, '#ffffff'); P.rect(218, 136, 146, 1, '#e8302c');
  // большая ёлка
  const tx = 480;
  P.rect(tx - 4, 128, 9, 19, '#6a3a1a');
  for (let i = 0; i < 5; i++) { const top = 34 + i * 18, base = top + 30, half = 16 + i * 8; P.tri(tx, top, base, half, '#2f8a4f', '#1f6a3e', '#2a7a46'); for (let x = tx - half; x <= tx + half; x += 2) P.px(x, base, '#ffffff'); }
  // звезда на ёлке
  P.rect(tx - 1, 20, 3, 14, '#ffd23f'); P.rect(tx - 7, 26, 15, 3, '#ffd23f'); P.rect(tx - 4, 23, 9, 9, '#ffd23f'); P.px(tx, 27, '#fff6c2');
  for (const [dx, dy, c] of [[-6, 48, 0], [7, 55, 1], [-12, 66, 2], [10, 72, 0], [-2, 80, 1], [-18, 88, 0], [16, 92, 2], [-8, 100, 1], [6, 106, 0], [-24, 112, 2], [22, 116, 1], [-4, 120, 0], [-30, 124, 1], [28, 125, 0]]) { P.circle(tx + dx, dy, 2, NY_BALLS[c]); P.px(tx + dx - 1, dy - 1, '#ffffff'); }
  // подарки под ёлкой
  for (const [x, c] of [[tx - 34, '#e8302c'], [tx - 20, '#2a9a48'], [tx + 18, '#ffffff'], [tx + 30, '#e8302c']]) { P.rect(x, 139, 10, 8, c); P.rect(x + 4, 139, 2, 8, '#ffd23f'); P.rect(x, 142, 10, 2, '#ffd23f'); }
  // ярмарка и новогодний магазин
  for (const [x, w] of [[700, 46], [756, 60], [826, 46]]) { P.rect(x, 118, w, 29, '#a86e3e'); for (let i = 0; i < w; i += 6) P.rect(x + i, 112, 6, 7, (i / 6) % 2 ? '#ffffff' : '#e8302c'); P.rect(x + 4, 126, w - 8, 10, '#ffe9c4'); }
  P.rect(762, 96, 48, 14, '#2a9a48'); P.rect(762, 96, 48, 2, '#ffffff');
  // снеговики
  for (const x of [190, 400, 940]) { P.circle(x, 140, 7, '#ffffff'); P.circle(x, 129, 5, '#ffffff'); P.circle(x, 121, 4, '#ffffff'); P.px(x - 1, 120, OUT); P.px(x + 1, 120, OUT); P.rect(x + 1, 122, 3, 1, '#ff9f43'); P.rect(x - 4, 116, 9, 2, '#2a1f3e'); P.rect(x - 2, 112, 5, 4, '#2a1f3e'); P.rect(x - 4, 125, 9, 2, '#e8302c'); }
  P.ground('#ffffff', '#eef4fc', '#c8d8f0', '#b0c4e0');
  for (let i = 0; i < 80; i++) P.px((i * 47) % 960, 152 + (i * 13) % 26, '#ffffff');
}

const NY_SPOTS = [
  { id: 'ny_ginger', name: 'Пряничный домик', x: 208, ly: 330, act: () => go('room', 'ny_ginger') },
  { id: 'ny_elves', name: 'Мастерская эльфов', x: 440, ly: 330, act: () => go('room', 'ny_elves') },
  { id: 'ny_santa', name: 'Домик Деда Мороза', x: 2332, ly: 330, act: () => go('room', 'ny_santa') },
  { id: 'ny_snegurochka', name: 'Домик Снегурочки', x: 2516, ly: 270, act: () => go('room', 'ny_snegurochka') },
  { id: 'ny_snowman', name: 'Домик снеговика', x: 3568, ly: 330, act: () => go('room', 'ny_snowman') },
  { id: 'rink', name: 'Каток', x: 1160, act: () => say('Каток! На льду можно скользить. Попробуй разогнаться!') },
  { id: 'tree', name: 'Главная ёлка', x: 1920, act: () => lightTree() },
  { id: 'fair', name: 'Ярмарка', x: 2920, act: () => say('Новогодняя ярмарка: горячий чай, пряники и игрушки!') },
  { id: 'shop', name: 'Новогодний магазин', x: 3140, act: () => go('nyshop') },
];
const NY_PEOPLE = [
  { x: 600, range: 100, p: { hair: '#e8302c', shirt: '#ffffff', pants: '#2a6ad6' }, scale: 6, say: 'С Новым годом!' },
  { x: 1300, range: 80, p: { hair: '#2a9a48', shirt: '#e8302c', long: true, dress: true }, scale: 6, say: 'Я катаюсь на коньках!' },
  { x: 2400, range: 120, p: { hair: '#ffffff', shirt: '#e8302c', pants: '#e8302c', long: false, beard: true }, scale: 8, say: 'Хо-хо-хо! Загадай желание!' },
  { x: 3500, range: 90, p: { hair: '#e8302c', shirt: '#2a9a48', long: true }, scale: 6, say: 'Смотри, какой снеговик!' },
];
let NY = null;
SCENES.newyear = {
  enter(arg) {
    if (!bgCache.newyear) bgCache.newyear = makeBg(drawNewYear, 960);
    const today = new Date().toDateString(); if (save.nyDay !== today || !Array.isArray(save.nyGot)) { save.nyDay = today; save.nyGot = []; persist(); }
    const from = NY_SPOTS.find(s => s.id === arg);
    NY = { P: { x: from ? from.x : 200, y: FLOOR, vy: 0, vx: 0, face: 1, ground: true, walk: 0, slide: 0 }, cam: 0, lit: NY && NY.lit, parts: [], snow: Array.from({ length: 90 }, () => ({ x: rnd(0, W), y: rnd(0, H), v: rnd(40, 110), s: Math.random() < 0.3 ? 6 : 4 })),
      boxes: [760, 2760, 3760].map((x, i) => ({ x, i, got: save.nyGot.includes(i), col: NY_BALLS[i % 3] })), // 3 подарка в день
      people: NY_PEOPLE.map(p => ({ ...p, home: p.x, t: Math.random() * 6, bubble: 0, hearts: 0 })).concat([{ sid: 'cat', x: 2100, home: 2100, range: 60, t: 1, bubble: 0, hearts: 0, say: 'Мяу! С праздником!' }]),
      near: null, reveal: null };
  },
  update(dt) {
    const P = NY.P; music(dt, 'newyear');
    for (const s of NY.snow) { s.y += s.v * dt; s.x += Math.sin(T + s.y / 50) * 20 * dt; if (s.y > H) { s.y = -10; s.x = rnd(0, W); } }
    for (const p of NY.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.t -= dt; } NY.parts = NY.parts.filter(p => p.t > 0);
    if (NY.reveal) { NY.reveal.t += dt; return; }
    const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
    const jump = keys.ArrowUp || keys.KeyW || touching(PAD.up) || touching(PAD.jump);
    const dir = (right ? 1 : 0) - (left ? 1 : 0); if (dir) P.face = dir;
    const onIce = P.x > 880 && P.x < 1440 && P.ground;
    if (onIce) { P.slide += dir * 900 * dt; P.slide *= Math.pow(0.6, dt); P.slide = clamp(P.slide, -520, 520); P.vx = P.slide / 360; }
    else { P.slide = dir * 360; P.vx = dir; }
    P.x = clamp(P.x + P.slide * dt, 40, NY_W - 40); if (dir && !onIce) P.walk += dt * 9;
    if (jump && P.ground) { P.vy = -950; P.ground = false; SFX.jump(); }
    P.vy += 2300 * dt; P.y += P.vy * dt; if (P.y >= FLOOR) { P.y = FLOOR; P.vy = 0; P.ground = true; }
    NY.cam = clamp(Math.round((P.x - 640) / 4) * 4, 0, NY_W - W);
    for (const n of NY.people) { n.t += dt; n.x = n.home + Math.sin(n.t * 0.5) * (n.range || 70); n.face = Math.cos(n.t * 0.5) > 0 ? 1 : -1; n.bubble -= dt; n.hearts -= dt; }
    for (const b of NY.boxes) if (!b.got && Math.abs(b.x - P.x) < 60) openNyBox(b);
    NY.near = NY_SPOTS.find(s => Math.abs(s.x - P.x) < 110) || null;
  },
  draw() {
    const P = NY.P, cam = NY.cam;
    ctx.drawImage(bgCache.newyear, cam / 4, 0, 320, 180, 0, 0, W, H);
    ctx.save(); ctx.translate(-cam, 0);
    // огоньки на ёлке мигают, если ёлку зажгли
    if (NY.lit) for (let i = 0; i < 30; i++) { const a = i * 2.4, r = 20 + (i % 10) * 9, x = 1920 + Math.cos(a) * r * 0.9, y = 190 + (i % 10) * 36 + Math.sin(a) * 6; if ((Math.floor(T * 4) + i) % 3) { ctx.fillStyle = NY_BALLS[i % 3] === '#ffffff' ? '#fff6c2' : NY_BALLS[i % 3]; ctx.fillRect(x, y, 8, 8); } }
    for (const s of NY_SPOTS) { ctx.font = `700 22px ${FONT}`; const tw = ctx.measureText(s.name).width + 32; const on = NY.near === s; rr(s.x - tw / 2, (s.ly || 300), tw, 40, 10, on ? '#e8302c' : '#ffffff', on ? '#ffffff' : '#2a9a48', 3); text(s.name, s.x, (s.ly || 300) + 20, 22, on ? '#ffffff' : OUT, 'center'); }
    for (const b of NY.boxes) if (!b.got) giftBox(b.x - 24, FLOOR - 56 + Math.sin(T * 3 + b.x) * 4, 48, b.col === '#ffffff' ? '#2a9a48' : b.col);
    for (const n of NY.people) {
      if (Math.abs(n.x - cam - 640) > 760) continue;
      const sp = n.sid ? npcSprite(n.sid, 6) : personSprite(n.p, n.scale), im = n.face > 0 ? sp.r : sp.l, y = FLOOR - im.height;
      ctx.drawImage(im, Math.round(n.x - im.width / 2), y);
      if (n.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, n.x - 30 + i * 22, y - 30 - (1.5 - n.hearts) * 40 - i * 6);
      if (n.bubble > 0) { ctx.font = `700 20px ${FONT}`; const tw = ctx.measureText(n.say).width + 30; rr(n.x - tw / 2, y - 62, tw, 44, 12, '#ffffff', null, 3); text(n.say, n.x, y - 40, 20, OUT, 'center'); }
      hotspot([n.x - im.width / 2 - cam, y, im.width, im.height], () => { n.hearts = 1.5; n.bubble = 2.5; SFX.pet(); });
    }
    const legs = !P.ground ? 'jump' : Math.abs(P.slide) > 30 && !(P.x > 880 && P.x < 1440) ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    drawGirl(P.x, P.y, P.face, legs, false, save.look, save.fairy, false);
    drawBuddy(P);
    for (const p of NY.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 7, 7); }
    ctx.restore();
    ctx.fillStyle = '#ffffff'; for (const s of NY.snow) ctx.fillRect(Math.round(s.x), Math.round(s.y), s.s, s.s);
    backButton(() => go('holidays')); coinBadge();
    plaque('Новогодний город', NY.near ? 'Нажми «Войти»: ' + NY.near.name : (NY.boxes.every(b => b.got) ? 'Подарки на сегодня найдены! Новые будут завтра' : 'Найди 3 подарка на улице!'));
    rr(1080, 84, 180, 44, 12, 'rgba(36,40,92,0.92)', '#a9b4f0', 3); text('Подарки: ' + NY.boxes.filter(b => b.got).length + ' / 3', 1170, 106, 20, '#ffffff', 'center');
    controls(true);
    const Lb = PAD.laser; rr(Lb[0], Lb[1], Lb[2], Lb[3], 16, NY.near ? 'rgba(42, 154, 72, 0.95)' : 'rgba(232, 48, 44, 0.9)', '#ffffff', 4);
    if (NY.near) text('Войти', Lb[0] + Lb[2] / 2, Lb[1] + Lb[3] / 2, 24, '#ffffff', 'center', 700, 'rgba(0,0,0,0.25)'); else ctx.drawImage(ART.heartBig, Lb[0] + 36, Lb[1] + 36);
    hotspot(Lb, () => nyAction());
    for (const k of ['left', 'right', 'up', 'jump', 'laser']) pressGlow(PAD[k], touching(PAD[k]));
    if (NY.reveal) {
      buttons = []; dim(0.6); panel(430, 170, 420, 380);
      const r = NY.reveal;
      if (r.t < 1.2) { const sh = Math.sin(r.t * 40) * 6 * (r.t > 0.5 ? 1 : 0.3); giftBox(580 + sh, 280, 120, r.col); text('Открываем подарок…', 640, 470, 24, '#ffffff', 'center'); }
      else { if (r.id) ctx.drawImage(giftSprite(r.id, 9), 640 - giftSprite(r.id, 9).width / 2, 250); else { ctx.drawImage(ART.coin, 600, 300, 80, 80); } text(r.name, 640, 450, 26, '#ffd23f', 'center', 700, OUT); button('Ура!', 540, 480, 200, 56, () => { NY.reveal = null; }, 'green'); }
    }
  },
  key(code) { if (code === 'Escape') { if (NY.reveal) NY.reveal = null; else go('holidays'); } if (code === 'Space' || code === 'Enter') { if (NY.reveal && NY.reveal.t > 1.2) NY.reveal = null; else if (!NY.reveal) nyAction(); } },
};
const NY_GIFTS = ['snowman', 'ornament', 'deer', 'treestar', 'candycane'];
function openNyBox(b) {
  b.got = true; save.nyGot.push(b.i); persist(); SFX.buy();
  const left = NY_GIFTS.filter(id => !save.gifts.includes(id));
  if (left.length && Math.random() < 0.6) { const id = pick(left); save.gifts.push(id); persist(); NY.reveal = { t: 0, id, name: GIFTS.find(g => g[0] === id)[1] + '!', col: b.col === '#ffffff' ? '#2a9a48' : b.col }; }
  else { save.coins += 3; persist(); NY.reveal = { t: 0, id: null, name: '+3 монеты!', col: b.col === '#ffffff' ? '#2a9a48' : b.col }; }
}
function lightTree() {
  if (!NY.lit) { NY.lit = true; SFX.magic(); for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, s = 150 + Math.random() * 300; NY.parts.push({ x: 1920, y: 200, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 1.5, c: pick(NY_BALLS.concat(['#ffd23f'])) }); } say('Ёлочка, гори! Огоньки зажглись!'); }
  else say('С Новым годом! Ёлка уже горит.');
}
function nyAction() {
  if (NY.near) { SFX.door(); NY.near.act(); return; }
  let best = null, d = 1e9; for (const n of NY.people) { const dd = Math.abs(n.x - NY.P.x); if (dd < d) { d = dd; best = n; } }
  if (best && d < 200) { best.hearts = 1.5; best.bubble = 2.5; SFX.pet(); } else say('Подойди к домику, ёлке, катку или магазину!');
}

// ---------- новогодний магазин ----------
const NY_SHOP = [
  { id: 'snowman', name: 'Снеговик', price: 20 }, { id: 'ornament', name: 'Ёлочный шар', price: 10 }, { id: 'deer', name: 'Олень', price: 25 },
  { id: 'treestar', name: 'Звезда на ёлку', price: 15 }, { id: 'candycane', name: 'Леденец', price: 10 },
];
const NY_PREMIUM = [{ name: 'Золотые санки' }, { name: 'Костюм Снегурочки' }, { name: 'Волшебный салют' }];
let nyReveal = null;
SCENES.nyshop = {
  enter() { nyReveal = null; if (!bgCache.newyear) bgCache.newyear = makeBg(drawNewYear, 960); },
  update(dt) { music(dt, 'newyear'); if (nyReveal) nyReveal.t += dt; },
  draw() {
    ctx.drawImage(bgCache.newyear, 700, 0, 320, 180, 0, 0, W, H); dim(0.55);
    plaque('Новогодний магазин', 'Подарки в праздничной упаковке'); button('← Улица', 20, 18, 150, 54, () => go('newyear'), 'purple', 24); coinBadge();
    NY_SHOP.forEach((it, i) => {
      const x = 40 + i * 244, y = 140;
      rr(x, y, 228, 300, 16, 'rgba(36, 40, 92, 0.95)', '#e8302c', 4);
      rr(x + 54, y + 18, 120, 120, 12, '#ffe9c4', '#ffffff', 3); const s = giftSprite(it.id, 7); ctx.drawImage(s, x + 114 - s.width / 2, y + 78 - s.height / 2);
      text(it.name, x + 114, y + 166, 22, '#ffffff', 'center'); ctx.drawImage(ART.coinS, x + 80, y + 192); text(String(it.price), x + 118, y + 204, 24, '#ffd23f');
      if (save.gifts.includes(it.id)) { rr(x + 24, y + 234, 180, 50, 12, '#4a4470', '#c9c5e6', 3); text('Уже есть', x + 114, y + 259, 22, '#ffffff', 'center'); }
      else button('Купить', x + 24, y + 234, 180, 50, () => {
        if (save.coins < it.price) { say('Не хватает монет. Собери подарки на улице или пройди уровень!'); return; }
        save.coins -= it.price; save.gifts.push(it.id); persist(); SFX.buy(); nyReveal = { t: 0, id: it.id, name: it.name + '!' };
      }, save.coins >= it.price ? 'green' : 'grey', 22);
    });
    panel(40, 462, 1200, 224, 'rgba(60, 30, 40, 0.95)');
    text('Особые подарки — будут позже', 640, 494, 26, '#ffd23f', 'center');
    wrap('Эти вещи можно будет купить за настоящие деньги после запуска игры — только вместе с родителями и по желанию. Без них играть так же интересно!', 640, 530, 1100, 18, '#ffe9c4', 'center', 1.3, 500);
    NY_PREMIUM.forEach((p, i) => { const x = 140 + i * 350; rr(x, 594, 300, 70, 14, '#4a4470', '#ffd23f', 3); ctx.drawImage(ART.lock, x + 16, y0(594)); text(p.name, x + 170, 618, 21, '#ffffff', 'center'); text('скоро', x + 170, 646, 17, '#ffd23f', 'center', 500); });
    if (nyReveal) {
      buttons = []; dim(0.6); panel(430, 170, 420, 380);
      if (nyReveal.t < 1.2) { const sh = Math.sin(nyReveal.t * 40) * 6 * (nyReveal.t > 0.5 ? 1 : 0.3); giftBox(580 + sh, 280, 120, '#e8302c'); text('Открываем подарок…', 640, 470, 24, '#ffffff', 'center'); }
      else { const s = giftSprite(nyReveal.id, 9); ctx.drawImage(s, 640 - s.width / 2, 250); text(nyReveal.name, 640, 450, 26, '#ffd23f', 'center', 700, OUT); button('Ура!', 540, 480, 200, 56, () => { nyReveal = null; }, 'green'); }
    }
  },
  key(code) { if (code === 'Escape') { if (nyReveal) nyReveal = null; else go('newyear'); } },
};
const y0 = y => y + 12;
