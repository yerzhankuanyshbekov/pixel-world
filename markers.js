// ===== Пиксельный мир — Волшебные маркеры: рисуем и оживляем рисунки =====
'use strict';
const MK_N = 24, MK_C = 21, MK_X = 372, MK_Y = 138, MK_RECT = [MK_X, MK_Y, MK_N * MK_C, MK_N * MK_C], MK_MAX = 12;
const MK_COLORS = ['#e8302c', '#ff8a2a', '#ffd23f', '#7ad86e', '#2a9a48', '#5ab8ff', '#1a5ad6', '#7a3fd0', '#c890ff', '#ff8cc6', '#ff4f9a', '#ffd6b0', '#8a5a3a', '#8a86a8', '#ffffff', '#1c1636'];
const MK_RB = ['#ff5a6a', '#ffa14a', '#ffe066', '#6ad66a', '#5ab8ff', '#7a7aff', '#c07aff'];
const MK_NAMES = ['Искорка', 'Пиксик', 'Бусинка', 'Мармеладка', 'Звёздочка', 'Пушинка', 'Радужка', 'Кнопочка', 'Ириска', 'Лучик', 'Снежинка', 'Ягодка', 'Пончик', 'Сияша', 'Капелька'];
const MK_KINDS = [['walk', 'Зверёк', 'бегает и прыгает'], ['fly', 'Летун', 'летает рядом'], ['thing', 'Волшебная вещь', 'парит и сверкает']];
const MK_SAY = ['Я ожил!', 'Гуляем!', 'Я твой рисунок!', 'Ура!', 'Привет!'];
if (!Array.isArray(save.drawings)) save.drawings = [];
save.drawings = save.drawings.filter(d => d && typeof d.g === 'string' && d.g.length === MK_N * MK_N).slice(0, MK_MAX);
if (save.buddy === undefined) save.buddy = null;

// --- рисунок хранится строкой: «.» пусто, a–p обычный маркер, A–P волшебный ---
const mkEncode = (g, m) => Array.from(g, (v, i) => v ? String.fromCharCode((m[i] ? 65 : 97) + v - 1) : '.').join('');
function mkDecode(s) {
  const g = new Uint8Array(MK_N * MK_N), m = new Uint8Array(MK_N * MK_N);
  for (let i = 0; i < g.length; i++) { const c = s.charCodeAt(i); if (c >= 97 && c < 97 + 16) g[i] = c - 96; else if (c >= 65 && c < 65 + 16) { g[i] = c - 64; m[i] = 1; } }
  return { g, m };
}
const mkCache = {};
// рисунок → пиксельный спрайт; outline — тёмная обводка, как у героев игры
function mkSprite(s, size, outline = true) {
  const key = s + '|' + size + '|' + outline; if (mkCache[key]) return mkCache[key];
  const { g } = mkDecode(s); let x0 = MK_N, y0 = MK_N, x1 = -1, y1 = -1;
  for (let y = 0; y < MK_N; y++) for (let x = 0; x < MK_N; x++) if (g[y * MK_N + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) return null;
  const at = (x, y) => x >= 0 && y >= 0 && x < MK_N && y < MK_N ? g[y * MK_N + x] : 0;
  const cw = x1 - x0 + 3, ch = y1 - y0 + 3, px = clamp(Math.floor(size / Math.max(cw, ch)), 2, 16);
  const c = document.createElement('canvas'); c.width = cw * px; c.height = ch * px; const k = c.getContext('2d');
  for (let y = y0 - 1; y <= y1 + 1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) {
    const v = at(x, y), X = (x - x0 + 1) * px, Y = (y - y0 + 1) * px;
    if (v) { k.fillStyle = MK_COLORS[v - 1]; k.fillRect(X, Y, px, px); }
    else if (outline && (at(x - 1, y) || at(x + 1, y) || at(x, y - 1) || at(x, y + 1))) { k.fillStyle = OUT; k.fillRect(X, Y, px, px); }
  }
  const l = document.createElement('canvas'); l.width = c.width; l.height = c.height; const lk = l.getContext('2d'); lk.translate(c.width, 0); lk.scale(-1, 1); lk.drawImage(c, 0, 0);
  return (mkCache[key] = { r: c, l });
}
function mkSpark(x, y, s, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x - s), Math.round(y - 2), s * 2, 4); ctx.fillRect(Math.round(x - 2), Math.round(y - s), 4, s * 2); }
// ожившее существо: зверёк прыгает, летун летает, вещь парит; возвращает рамку для нажатия
function mkCreature(d, x, footY, t, face, moving, size) {
  const s = mkSprite(d.g, size, true); if (!s) return null;
  const im = face < 0 ? s.l : s.r, w = im.width, h = im.height; let lift = 0, sx = 1, sy = 1, rot = 0;
  if (d.kind === 'walk') { lift = moving ? Math.abs(Math.sin(t * 9)) * 18 : Math.abs(Math.sin(t * 3)) * 4; sy = 1 + Math.sin(t * (moving ? 18 : 6)) * 0.05; sx = 2 - sy; }
  else if (d.kind === 'fly') { lift = 40 + Math.sin(t * 3) * 16; rot = Math.sin(t * 4) * 0.1; }
  else { lift = 26 + Math.sin(t * 2) * 10; rot = Math.sin(t * 1.5) * 0.07; }
  ctx.fillStyle = 'rgba(20, 14, 40, 0.22)'; ctx.beginPath(); ctx.ellipse(x, footY, w * 0.32 * (1 - lift / 160), 7, 0, 0, 6.29); ctx.fill();
  ctx.save(); ctx.translate(Math.round(x), Math.round(footY - lift)); ctx.rotate(rot); ctx.scale(sx, sy); ctx.drawImage(im, -w / 2, -h); ctx.restore();
  if (d.kind !== 'walk' || mkHasMagic(d.g)) for (let k = 0; k < 3; k++) if ((Math.floor(t * 5) + k) % 3 === 0) mkSpark(x + Math.sin(k * 2.3 + Math.floor(t * 2)) * w * 0.55, footY - lift - h * (0.2 + 0.3 * k), 7, k === 1 ? '#ffe066' : '#ffffff');
  return [x - w / 2, footY - lift - h, w, h];
}
const mkHasMagic = s => /[A-P]/.test(s);

// --- друг-рисунок гуляет за героиней в городе и мирах ---
const BUD = { scene: '', x: 0, t: 0, lastT: 0, face: 1, hearts: 0, bubble: 0, say: '' };
function drawBuddy(P) {
  const d = save.drawings.find(x => x.id === save.buddy); if (!d || !d.kind) return;
  const dt = clamp(T - BUD.lastT, 0, 0.05); BUD.lastT = T;
  let tx = P.x - P.face * 130; if (tx < 40) tx = P.x + 130;
  if (BUD.scene !== sceneName) { BUD.scene = sceneName; BUD.x = tx; BUD.t = 0; }
  const old = BUD.x; BUD.x += (tx - BUD.x) * Math.min(1, dt * 3.5);
  const moving = Math.abs(BUD.x - old) > 0.5; if (moving) BUD.face = BUD.x > old ? 1 : -1;
  BUD.t += dt; BUD.hearts -= dt; BUD.bubble -= dt;
  const foot = d.kind === 'walk' ? FLOOR : d.kind === 'fly' ? P.y - 110 : P.y - 140;
  const box = mkCreature(d, BUD.x, foot, BUD.t, BUD.face, moving, d.kind === 'thing' ? 80 : 110); if (!box) return;
  if (BUD.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, BUD.x - 30 + i * 22, box[1] - 30 - (1.5 - BUD.hearts) * 40 - i * 6);
  if (BUD.bubble > 0) { const s = d.name + ': ' + BUD.say; ctx.font = `700 20px ${FONT}`; const tw = ctx.measureText(s).width + 30; rr(BUD.x - tw / 2, box[1] - 66, tw, 44, 12, '#ffffff', null, 3); text(s, BUD.x, box[1] - 44, 20, OUT, 'center'); }
  const ox = ctx.getTransform().e;
  hotspot([box[0] + ox - 10, box[1] - 10, box[2] + 20, box[3] + 20], () => { BUD.hearts = 1.5; BUD.bubble = 2.5; BUD.say = pick(MK_SAY); SFX.pet(); });
}

// --- мастерская ---
let ST = null;
function mkSnap() { ST.undo.push({ g: ST.g.slice(), m: ST.m.slice() }); if (ST.undo.length > 30) ST.undo.shift(); }
function mkPaint(cx, cy) {
  let changed = false;
  for (let dy = 0; dy < (ST.big ? 2 : 1); dy++) for (let dx = 0; dx < (ST.big ? 2 : 1); dx++) {
    const x = cx + dx, y = cy + dy; if (x >= MK_N || y >= MK_N) continue; const i = y * MK_N + x;
    const v = ST.tool === 'eraser' ? 0 : ST.color + 1, m = ST.tool === 'eraser' ? 0 : ST.mode === 'magic' ? 1 : 0;
    if (ST.g[i] !== v || ST.m[i] !== m) { ST.g[i] = v; ST.m[i] = m; changed = true; if (m && Math.random() < 0.5) mkBurst(MK_X + x * MK_C + 10, MK_Y + y * MK_C + 10, 2); }
  }
  if (changed && T - ST.snd > 0.07) { ST.snd = T; ST.mode === 'magic' && ST.tool !== 'eraser' ? beep(rnd(900, 1300), rnd(1300, 1700), 0.05, 'sine', 0.03) : beep(rnd(420, 620), rnd(300, 450), 0.04, 'triangle', 0.025); }
}
function mkLine(a, b) { const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let i = 0; i <= n; i++) mkPaint(Math.round(a[0] + (b[0] - a[0]) * i / (n || 1)), Math.round(a[1] + (b[1] - a[1]) * i / (n || 1))); }
function mkFill(cx, cy) {
  const start = cy * MK_N + cx, tg = ST.g[start], tm = ST.m[start], v = ST.color + 1, m = ST.mode === 'magic' ? 1 : 0;
  if (tg === v && tm === m) return; mkSnap();
  const stack = [start], seen = new Uint8Array(MK_N * MK_N);
  while (stack.length) {
    const i = stack.pop(); if (seen[i] || ST.g[i] !== tg) continue; seen[i] = 1; ST.g[i] = v; ST.m[i] = m;
    const x = i % MK_N, y = (i / MK_N) | 0; if (x > 0) stack.push(i - 1); if (x < MK_N - 1) stack.push(i + 1); if (y > 0) stack.push(i - MK_N); if (y < MK_N - 1) stack.push(i + MK_N);
  }
  if (m) mkBurst(MK_X + cx * MK_C, MK_Y + cy * MK_C, 14); SFX.magic();
}
function mkBurst(x, y, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 200; ST.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 80, t: 0.5 + Math.random() * 0.5, c: pick(MK_RB) }); } }
const mkCell = p => [clamp(Math.floor((p.x - MK_X) / MK_C), 0, MK_N - 1), clamp(Math.floor((p.y - MK_Y) / MK_C), 0, MK_N - 1)];
function mkClear() { mkSnap(); ST.g.fill(0); ST.m.fill(0); ST.editIdx = -1; }
// сохранить рисунок в альбом (если его дорисовывали — обновить тот же)
function mkStore(kind, name) {
  const g = mkEncode(ST.g, ST.m), e = save.drawings[ST.editIdx];
  if (e && !e.kind) { e.g = g; if (kind) { e.kind = kind; e.name = name; ST.editIdx = -1; } persist(); return e; }
  if (save.drawings.length >= MK_MAX) { say('Альбом полон! Удали старый рисунок в альбоме.'); return null; }
  const d = { id: Date.now(), g, kind: kind || null, name: name || '' }; save.drawings.push(d); persist();
  if (!kind) ST.editIdx = save.drawings.length - 1; return d;
}
function mkTab(label, x, y, w, on, act, magic) {
  rr(x, y, w, 46, 12, on ? (magic ? '#ff8cc6' : '#ffe9c4') : 'rgba(30, 26, 70, 0.95)', on ? '#ffffff' : '#6a6498', 3);
  text(label, x + w / 2 + (magic ? 12 : 0), y + 23, 20, on ? (magic ? '#ffffff' : OUT) : '#c9c5e6', 'center');
  if (magic) ctx.drawImage(ART.starS, x + 14, y + 12);
  hotspot([x, y, w, 46], act);
}
function mkMarker(x, y, ci, magic) {
  const c = MK_COLORS[ci];
  ctx.fillStyle = OUT; ctx.fillRect(x + 20, y + 4, 24, 52);
  ctx.fillStyle = c; ctx.fillRect(x + 23, y + 7, 18, 13);
  ctx.fillStyle = magic ? '#ffe9a0' : '#f4f0ff'; ctx.fillRect(x + 23, y + 22, 18, 22);
  ctx.fillStyle = c; ctx.fillRect(x + 23, y + 29, 18, 6);
  ctx.fillStyle = OUT; ctx.fillRect(x + 25, y + 46, 14, 10); ctx.fillStyle = c; ctx.fillRect(x + 28, y + 46, 8, 7); ctx.fillRect(x + 30, y + 53, 4, 4);
  if (magic && (Math.floor(T * 4) + ci) % 4 === 0) mkSpark(x + 48, y + 14, 6, '#ffffff');
}

SCENES.studio = {
  enter(arg) {
    if (!ST) ST = { g: new Uint8Array(MK_N * MK_N), m: new Uint8Array(MK_N * MK_N), mode: 'magic', color: 10, tool: 'pen', big: false, undo: [], parts: [], last: new Map(), wasDown: false, snd: 0, editIdx: -1, sel: -1 };
    ST.phase = arg === 'album' ? 'album' : 'draw'; ST.sel = -1; ST.confirmDel = false; ST.confirmClear = false; ST.last.clear();
  },
  update(dt) {
    music(dt, 'castle');
    for (const p of ST.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.t -= dt; } ST.parts = ST.parts.filter(p => p.t > 0).slice(-160);
    if (ST.phase === 'anim') { ST.t += dt; if (ST.t > 1.2 && ST.t < 2.4 && Math.random() < 0.6) mkBurst(640 + rnd(-200, 200), 380 + rnd(-200, 200), 3); if (ST.t >= 2.7) { ST.phase = 'alive'; ST.t = 0; ST.hearts = 0; SFX.win(); } }
    else if (ST.phase === 'alive' || ST.phase === 'choose') { ST.t += dt; ST.hearts -= dt; }
    if (ST.phase !== 'draw') { ST.last.clear(); ST.wasDown = false; return; }
    const down = [...pointers.entries()].filter(([, p]) => inRect(p, MK_RECT));
    if (ST.tool === 'fill') { for (const p of clicks) if (inRect(p, MK_RECT)) { const [x, y] = mkCell(p); mkFill(x, y); } return; }
    if (down.length && !ST.wasDown) mkSnap();
    ST.wasDown = down.length > 0;
    for (const [id, p] of down) { const c = mkCell(p), prev = ST.last.get(id); if (prev) mkLine(prev, c); else mkPaint(c[0], c[1]); ST.last.set(id, c); }
    for (const id of [...ST.last.keys()]) if (!down.some(([k]) => k === id)) ST.last.delete(id);
    if (!down.length) for (const p of clicks) if (inRect(p, MK_RECT)) { mkSnap(); const c = mkCell(p); mkPaint(c[0], c[1]); }
  },
  draw() {
    darkBg(imgMenu, 0.8);
    if (ST.phase === 'album') return mkAlbum();
    if (ST.phase === 'anim') return mkAnim();
    if (ST.phase === 'alive') return mkAlive();
    plaque('Волшебные маркеры', ST.mode === 'magic' ? 'Рисуй волшебным маркером — и рисунок оживёт!' : 'Обычные маркеры просто рисуют');
    backButton(() => go('map')); coinBadge();
    // слева: маркеры и инструменты
    panel(30, 136, 320, 556);
    mkTab('Обычные маркеры', 46, 152, 288, ST.mode === 'normal', () => { ST.mode = 'normal'; if (ST.tool === 'eraser') ST.tool = 'pen'; });
    mkTab('Волшебные маркеры', 46, 206, 288, ST.mode === 'magic', () => { ST.mode = 'magic'; if (ST.tool === 'eraser') ST.tool = 'pen'; SFX.magic(); }, true);
    MK_COLORS.forEach((c, i) => {
      const x = 46 + (i % 4) * 73, y = 264 + Math.floor(i / 4) * 70, on = ST.color === i && ST.tool !== 'eraser';
      rr(x, y, 66, 62, 10, on ? '#ffffff' : 'rgba(60, 56, 120, 0.9)', on ? '#ff4f9a' : '#8a86c0', on ? 5 : 2);
      mkMarker(x + 1, y + 1, i, ST.mode === 'magic');
      hotspot([x, y, 66, 62], () => { ST.color = i; if (ST.tool === 'eraser') ST.tool = 'pen'; });
    });
    [['pen', 'Маркер'], ['eraser', 'Ластик'], ['fill', 'Заливка']].forEach(([id, label], i) => button(label, 46 + i * 98, 552, 90, 48, () => { ST.tool = id; }, ST.tool === id ? 'pink' : 'purple', 18));
    button(ST.big ? 'Толсто' : 'Тонко', 46, 614, 90, 48, () => { ST.big = !ST.big; }, 'cream', 18);
    button('Отменить', 144, 614, 90, 48, () => { const u = ST.undo.pop(); if (u) { ST.g = u.g; ST.m = u.m; } else say('Отменять нечего'); }, 'cream', 15);
    button(ST.confirmClear ? 'Точно?' : 'Очистить', 242, 614, 90, 48, () => { if (ST.confirmClear) { mkClear(); ST.confirmClear = false; } else { ST.confirmClear = true; say('Нажми ещё раз, чтобы очистить лист'); } }, ST.confirmClear ? 'pink' : 'cream', 15);
    // лист
    rr(MK_X - 10, MK_Y - 10, MK_N * MK_C + 20, MK_N * MK_C + 20, 14, '#ffffff', '#ffd23f', 5);
    ctx.fillStyle = '#eceaf8'; for (let i = 1; i < MK_N; i++) { ctx.fillRect(MK_X + i * MK_C, MK_Y, 1, MK_N * MK_C); ctx.fillRect(MK_X, MK_Y + i * MK_C, MK_N * MK_C, 1); }
    let cnt = 0, mc = 0;
    for (let i = 0; i < MK_N * MK_N; i++) {
      const v = ST.g[i]; if (!v) continue; cnt++; const x = MK_X + (i % MK_N) * MK_C, y = MK_Y + ((i / MK_N) | 0) * MK_C;
      ctx.fillStyle = MK_COLORS[v - 1]; ctx.fillRect(x, y, MK_C, MK_C);
      if (ST.m[i]) { mc++; if ((i * 13 + Math.floor(T * 5)) % 9 === 0) mkSpark(x + 10, y + 10, 6, v === 15 ? '#ffe066' : '#ffffff'); }
    }
    for (const p of ST.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
    // справа: что делать с рисунком
    panel(900, 136, 350, 556);
    text('Что дальше?', 1075, 168, 26, '#ffd23f', 'center');
    button('Оживить!', 924, 196, 302, 78, () => {
      if (cnt < 4) { say('Сначала нарисуй что-нибудь!'); return; }
      if (!mc) { say('Оживают только рисунки волшебным маркером!'); return; }
      const e = save.drawings[ST.editIdx]; if (!(e && !e.kind) && save.drawings.length >= MK_MAX) { say('Альбом полон! Удали старый рисунок в альбоме.'); return; }
      ST.phase = 'choose'; ST.kind = 'walk'; ST.name = pick(MK_NAMES); ST.t = 0; ST.str = mkEncode(ST.g, ST.m);
    }, mc && cnt >= 4 ? 'pink' : 'grey', 34);
    text(mc ? 'Волшебных точек: ' + mc : 'Нужен волшебный маркер', 1075, 292, 19, mc ? '#ffe066' : '#c9c5e6', 'center');
    button('Сохранить в альбом', 924, 318, 302, 58, () => { if (!cnt) { say('Лист пустой — нарисуй что-нибудь!'); return; } if (mkStore(null)) { SFX.buy(); say('Рисунок сохранён в альбом!'); } }, 'green', 22);
    button('Альбом (' + save.drawings.length + ' из ' + MK_MAX + ')', 924, 390, 302, 58, () => { ST.phase = 'album'; ST.sel = -1; ST.confirmDel = false; }, 'purple', 22);
    rr(924, 466, 302, 204, 14, 'rgba(30, 26, 70, 0.95)', '#6a6498', 3);
    const bud = save.drawings.find(x => x.id === save.buddy);
    text('С тобой гуляет:', 1075, 492, 20, '#d8d4ff', 'center');
    if (bud) { mkCreature(bud, 1075, 630, T, 1, bud.kind === 'walk', 100); text(bud.name, 1075, 652, 20, '#ffffff', 'center'); }
    else wrap('Пока никто. Оживи рисунок — и он будет ходить с тобой!', 1075, 540, 260, 19, '#ffffff', 'center');
    if (ST.phase === 'choose') mkChoose();
  },
  key(code) {
    if (code !== 'Escape') return;
    if (ST.phase === 'choose') ST.phase = 'draw'; else if (ST.phase === 'album') ST.phase = 'draw'; else if (ST.phase === 'draw') go('map');
  },
};

// выбор: кем станет рисунок
function mkChoose() {
  buttons = []; dim(0.7); panel(170, 112, 940, 540);
  text('Кем станет твой рисунок?', 640, 156, 32, '#ffd23f', 'center', 700, OUT);
  MK_KINDS.forEach(([id, name, sub], i) => {
    const x = 204 + i * 296, y = 190, on = ST.kind === id;
    rr(x, y, 276, 262, 16, on ? '#ffd6ec' : '#ffe9c4', on ? '#ff4f9a' : '#f0a43a', on ? 6 : 3);
    mkCreature({ g: ST.str, kind: id }, x + 138, y + 186, ST.t + i, 1, id === 'walk', 130);
    text(name, x + 138, y + 212, 24, OUT, 'center'); text(sub, x + 138, y + 240, 18, '#7a3fd0', 'center');
    hotspot([x, y, 276, 262], () => { ST.kind = id; });
  });
  text('Имя: ' + ST.name, 520, 496, 30, '#ffffff', 'center');
  button('Другое имя', 740, 470, 240, 52, () => { let n; do n = pick(MK_NAMES); while (n === ST.name); ST.name = n; }, 'cream', 22);
  button('Отмена', 300, 562, 300, 66, () => { ST.phase = 'draw'; }, 'grey', 26);
  button('Оживить!', 680, 562, 300, 66, () => {
    const d = mkStore(ST.kind, ST.name); if (!d) { ST.phase = 'draw'; return; }
    ST.made = d; ST.phase = 'anim'; ST.t = 0; SFX.magic();
  }, 'pink', 30);
}
// анимация превращения рисунка в настоящий игровой объект
function mkAnim() {
  buttons = []; const t = ST.t, cx = 640, cy = 390;
  ctx.fillStyle = '#140c30'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) if ((i * 7 + Math.floor(T * 6)) % 5) { ctx.fillStyle = MK_RB[i % 7]; ctx.fillRect((i * 373 + i * i * 31) % W, (i * 211 + i * i * 17) % H, 4, 4); }
  const flat = mkSprite(ST.made.g, 420, false), real = mkSprite(ST.made.g, 420, true);
  if (t < 1.2) {
    const sh = Math.sin(t * 50) * t * 5;
    rr(cx - 240 + sh, cy - 240, 480, 480, 16, '#ffffff', '#ffd23f', 5);
    ctx.drawImage(flat.r, Math.round(cx - flat.r.width / 2 + sh), Math.round(cy - flat.r.height / 2));
    for (let k = 0; k < 28; k++) { const a = t * 5 + k * 0.224, r = 330 - t * 120; mkSpark(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 8, MK_RB[k % 7]); }
    text('Волшебство начинается…', 640, 70, 34, '#ffd23f', 'center', 700, OUT);
  } else {
    const u = Math.min(1, (t - 1.2) / 1.2);
    if (u < 1) { ctx.globalAlpha = 1 - u; rr(cx - 240, cy - 240, 480, 480, 16, '#ffffff', '#ffd23f', 5); ctx.globalAlpha = 1; }
    ctx.lineWidth = 18; ctx.strokeStyle = MK_RB[Math.floor(T * 12) % 7]; ctx.beginPath(); ctx.arc(cx, cy, 40 + u * 520, 0, 6.29); ctx.stroke();
    ctx.lineWidth = 10; ctx.strokeStyle = MK_RB[(Math.floor(T * 12) + 3) % 7]; ctx.beginPath(); ctx.arc(cx, cy, 20 + u * 360, 0, 6.29); ctx.stroke();
    const im = u > 0.5 ? real.r : flat.r, sx = Math.cos(u * Math.PI * 4);
    ctx.save(); ctx.translate(cx, cy - u * 50); ctx.scale(sx || 0.01, 1); ctx.drawImage(im, -im.width / 2, -im.height / 2); ctx.restore();
    text('Рисунок оживает!', 640, 70, 34, '#ffd23f', 'center', 700, OUT);
  }
  for (const p of ST.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 7, 7); }
  if (t > 2.3) { ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, (t - 2.3) / 0.4)})`; ctx.fillRect(0, 0, W, H); }
}
// рисунок ожил: гуляет по сцене, его можно погладить
function mkAlive() {
  buttons = []; const d = ST.made, t = ST.t;
  panel(150, 110, 980, 580);
  ctx.fillStyle = '#bfe3ff'; ctx.fillRect(172, 132, 936, 400); ctx.fillStyle = '#7ad86e'; ctx.fillRect(172, 532, 936, 50); ctx.fillStyle = '#5cc864'; ctx.fillRect(172, 532, 936, 8);
  for (let i = 0; i < 18; i++) { ctx.fillStyle = MK_RB[i % 7]; ctx.fillRect(200 + i * 50, 548 + (i % 2) * 14, 8, 8); }
  for (let i = 0; i < 9; i++) { const x = 240 + i * 100, y = 300 + Math.sin(T * 2 + i) * 120; if ((i + Math.floor(T * 3)) % 3) mkSpark(x, y, 7, '#ffffff'); }
  const x = d.kind === 'thing' ? 640 : 640 + Math.sin(t * 0.8) * 300, face = d.kind === 'thing' ? 1 : Math.cos(t * 0.8) >= 0 ? 1 : -1;
  const foot = d.kind === 'walk' ? 532 : d.kind === 'fly' ? 490 : 500;
  const box = mkCreature(d, x, foot, t, face, d.kind !== 'thing', 180);
  text('Рисунок ожил!', 640, 170, 44, '#ff4f9a', 'center', 700, '#ffffff');
  text(d.name + ' — ' + MK_KINDS.find(k => k[0] === d.kind)[1].toLowerCase(), 640, 218, 26, OUT, 'center');
  if (box) {
    if (ST.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heartBig, x - 50 + i * 34, box[1] - 40 - (1.5 - ST.hearts) * 40 - i * 8);
    hotspot(box, () => { ST.hearts = 1.5; SFX.pet(); });
  }
  text('Нажми на него — он обрадуется!', 640, 506, 20, '#2b2160', 'center');
  const walking = save.buddy === d.id;
  button(walking ? 'Уже гуляет с тобой!' : 'Взять с собой гулять', 190, 604, 440, 66, () => { save.buddy = d.id; persist(); SFX.pet(); say(d.name + ' теперь ходит с тобой в городе и мирах!'); }, walking ? 'grey' : 'pink', 26);
  button('Готово', 650, 604, 440, 66, () => { mkClear(); ST.undo = []; ST.phase = 'draw'; }, 'green', 28);
  if (t < 0.5) { ctx.fillStyle = `rgba(255, 255, 255, ${1 - t / 0.5})`; ctx.fillRect(0, 0, W, H); }
}
// альбом: все рисунки, можно взять друга гулять, дорисовать или удалить
function mkAlbum() {
  plaque('Альбом рисунков', 'Ожившие рисунки отмечены звездой');
  backButton(() => { ST.phase = 'draw'; }); coinBadge();
  panel(40, 136, 1200, 560);
  if (!save.drawings.length) text('Пока пусто. Нарисуй что-нибудь!', 640, 380, 30, '#ffffff', 'center');
  save.drawings.forEach((d, i) => {
    const x = 62 + (i % 6) * 194, y = 154 + Math.floor(i / 6) * 206, on = ST.sel === i;
    rr(x, y, 180, 190, 14, on ? '#ffd6ec' : '#ffe9c4', on ? '#ff4f9a' : '#f0a43a', on ? 6 : 3);
    const s = mkSprite(d.g, 112, !!d.kind);
    if (s) { const bob = d.kind ? Math.sin(T * 3 + i) * 4 : 0; ctx.drawImage(s.r, Math.round(x + 90 - s.r.width / 2), Math.round(y + 78 - s.r.height / 2 + bob)); }
    text(d.kind ? d.name : 'Рисунок', x + 90, y + 166, 20, OUT, 'center');
    if (d.kind) ctx.drawImage(ART.starS, x + 10, y + 10);
    if (save.buddy === d.id) ctx.drawImage(ART.heart, x + 150, y + 12);
    hotspot([x, y, 180, 190], () => { ST.sel = i; ST.confirmDel = false; });
  });
  const d = save.drawings[ST.sel];
  if (!d) { text(save.drawings.length ? 'Нажми на рисунок' : '', 640, 640, 24, '#d8d4ff', 'center'); return; }
  if (d.kind) button(save.buddy === d.id ? 'Оставить дома' : 'Гулять со мной', 62, 610, 400, 66, () => { save.buddy = save.buddy === d.id ? null : d.id; persist(); SFX.pet(); }, 'pink', 26);
  else button('Дорисовать и оживить', 62, 610, 400, 66, () => {
    mkSnap(); const { g, m } = mkDecode(d.g); ST.g = g; ST.m = m; ST.editIdx = ST.sel; ST.phase = 'draw'; ST.mode = 'magic'; say('Порисуй волшебным маркером и нажми «Оживить!»');
  }, 'green', 24);
  button(ST.confirmDel ? 'Точно удалить?' : 'Удалить', 818, 610, 400, 66, () => {
    if (!ST.confirmDel) { ST.confirmDel = true; return; }
    if (save.buddy === d.id) save.buddy = null;
    save.drawings.splice(ST.sel, 1); if (ST.editIdx === ST.sel) ST.editIdx = -1; else if (ST.editIdx > ST.sel) ST.editIdx--;
    ST.sel = -1; ST.confirmDel = false; persist();
  }, ST.confirmDel ? 'pink' : 'grey', 24);
}
