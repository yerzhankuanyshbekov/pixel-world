// ===== Пиксельный мир — 10 уровней Мира монстров =====
'use strict';
const FLOOR = 590;
const PAD = { left: [20, 573, 74, 74], right: [160, 573, 77, 74], up: [90, 508, 77, 72], jump: [1146, 605, 111, 109], laser: [1026, 605, 108, 109], pause: [1186, 13, 79, 81] };
const imgMenu = document.getElementById('imgMenu'), imgLevel = document.getElementById('imgLevel');

// ---------- ФОНЫ УРОВНЕЙ ----------
const BG = {
  jungle: P => { P.bands([[30, '#1e1846'], [30, '#2a2160'], [40, '#3a2a70'], [80, '#46337e']]); P.stars(40, 70); P.circle(60, 26, 12, '#f2eefc');
    P.peaks(140, [[260, 40, 60]], '#3a2050', '#4a2a62'); P.rect(254, 38, 12, 4, '#ff7a2a'); for (let y = 42; y < 90; y++) P.px(258 + Math.sin(y / 3) * 2, y, '#ff9a3a');
    P.peaks(140, [[40, 70, 50], [140, 76, 56], [200, 82, 40]], '#2e2460', '#3a2e72');
    for (const x of [20, 70, 120, 175, 230, 300]) { P.rect(x, 100, 3, 47, '#5a3a2a'); for (let i = 0; i < 5; i++) P.tri(x + 1 + (i - 2) * 6, 92 + Math.abs(i - 2) * 3, 100 + Math.abs(i - 2) * 3, 5, '#2f8a4f', '#1f6a3e', '#2f8a4f'); }
    P.ground('#6ad67a', '#3f9a5a', '#3a2a4a', '#2a1e38'); for (let x = 0; x < 320; x += 9) P.tri(x, 138, 147, 4, '#2f8a4f', '#1f6a3e', '#3f9a5a');
    P.rect(150, 150, 16, 3, '#f2e6d6'); P.rect(152, 148, 3, 7, '#f2e6d6'); P.rect(162, 148, 3, 7, '#f2e6d6'); },
  swamp: P => { P.bands([[30, '#1a2a3a'], [30, '#203a40'], [40, '#2a4a48'], [80, '#345a50']]); P.stars(25, 60); P.circle(270, 30, 14, '#e8f8d8');
    for (const [x, h] of [[30, 70], [100, 60], [210, 75], [290, 65]]) { P.rect(x, 147 - h, 4, h, '#2a2a3a'); P.rect(x - 8, 147 - h + 10, 8, 2, '#2a2a3a'); P.rect(x + 4, 147 - h + 20, 9, 2, '#2a2a3a'); }
    P.hills(120, 4, 9, '#2a4a3a', '#3a6a4a'); P.rect(0, 140, 320, 7, '#4a7a6a'); for (let x = 0; x < 320; x += 4) P.px(x, 141 + (x % 3), '#7ab09a');
    P.ground('#7ad67a', '#4a8a4a', '#3a3a2a', '#2a2a1a'); for (const x of [40, 130, 250]) { P.rect(x, 140, 2, 7, '#e8e0ff'); P.ellipse(x + 1, 139, 4, 2, '#46f0d6'); } },
  ice: P => { P.bands([[25, '#0e1a3a'], [25, '#16264e'], [40, '#203466'], [90, '#2a427a']]); P.stars(50, 70, ['#ffffff', '#bfe3ff']);
    for (let x = 0; x < 320; x++) { const y = 30 + Math.sin(x / 20) * 8; P.px(x, y, '#4cf0a0'); P.px(x, y + 1, '#3ad08a'); P.px(x, y + 3, '#2ab0a0'); }
    P.peaks(147, [[40, 50, 60], [150, 40, 70], [260, 55, 60]], '#c8d8f0', '#ffffff'); P.peaks(147, [[90, 80, 50], [210, 85, 55], [310, 90, 40]], '#8ab0e0', '#a8c8f0');
    for (const x of [15, 60, 110, 200, 240, 300]) { P.pine(x, 147, 34, '#1f5a4e', '#2f7a6a'); P.rect(x - 4, 125, 9, 2, '#ffffff'); P.rect(x - 2, 117, 5, 2, '#ffffff'); }
    P.ground('#ffffff', '#e8f4ff', '#a8c0e0', '#8aa8d0'); },
  volcano: P => { P.bands([[30, '#2a0e2a'], [30, '#3a1230'], [40, '#4e1a34'], [80, '#5e2236']]); P.stars(20, 50, ['#ffb08a', '#ff7a5a']);
    P.peaks(147, [[60, 40, 80], [250, 30, 90]], '#2a1020', '#3a1a2a'); for (const x of [60, 250]) for (let y = 40; y < 147; y++) P.px(x + Math.sin(y / 4) * 3, y, y % 3 ? '#ff7a2a' : '#ffd23f');
    for (let i = 0; i < 30; i++) P.px((i * 47) % 320, 20 + (i * 13) % 60, '#ff9a3a');
    P.ground('#ff7a2a', '#5a2a2a', '#2a1418', '#ff5a2a'); for (let x = 0; x < 320; x += 14) P.rect(x, 155 + (x % 5), 6, 1, '#ff9a3a'); },
  ship: P => { P.bands([[30, '#0e1030'], [30, '#161a44'], [40, '#20285a'], [80, '#2a3470']]); P.stars(60, 80); P.circle(240, 30, 16, '#f2f6ff'); P.circle(236, 26, 3, '#d8e0f0');
    P.rect(0, 120, 320, 60, '#1a3a6a'); for (let x = 0; x < 320; x += 6) P.rect(x, 121 + (x % 4), 4, 1, '#4a7ab0');
    P.rect(150, 20, 4, 127, '#5a3a2a'); P.rect(120, 30, 64, 34, '#e8e0d0'); P.rect(120, 30, 64, 2, '#c8c0b0'); P.rect(128, 70, 48, 26, '#e8e0d0'); P.rect(152, 14, 14, 8, '#2a1f3e');
    P.rect(0, 140, 320, 7, '#6a4a2a'); for (let x = 0; x < 320; x += 10) P.rect(x, 140, 1, 7, '#4a2a1a');
    P.ground('#c98a4a', '#9a6332', '#6a4422', '#5a3a1a'); for (let x = 0; x < 320; x += 16) P.rect(x, 147, 1, 33, '#5a3a1a'); },
  factory: P => { P.bands([[40, '#1a1830'], [40, '#22203c'], [100, '#2a2848']]);
    for (const x of [20, 90, 180, 260]) { P.rect(x, 0, 12, 147, '#3a3858'); P.rect(x + 2, 0, 2, 147, '#4a4870'); }
    P.rect(0, 60, 320, 6, '#4a4870'); P.rect(0, 62, 320, 1, '#6a6898');
    for (const [x, y, r] of [[60, 40, 14], [140, 90, 18], [230, 50, 12], [300, 100, 16]]) { P.circle(x, y, r, '#5a5880'); P.circle(x, y, r - 4, '#3a3858'); P.circle(x, y, 3, '#6a6898'); for (let a = 0; a < 6.28; a += 0.785) P.rect(x + Math.cos(a) * r - 2, y + Math.sin(a) * r - 2, 4, 4, '#5a5880'); }
    for (let i = 0; i < 8; i++) P.rect(10 + i * 40, 20 + (i % 3) * 30, 3, 3, i % 2 ? '#46f0d6' : '#ff3b6b');
    P.ground('#9aa6c8', '#5a5880', '#2a2848', '#3a3858'); for (let x = 0; x < 320; x += 8) P.rect(x, 148, 4, 3, '#3a3858'); },
  sea: P => { P.bands([[30, '#2a1a5a'], [30, '#3a2a7a'], [40, '#5a3a8a'], [80, '#7a4a9a']]); P.circle(70, 40, 18, '#ffb0c8'); P.stars(25, 50);
    P.rect(0, 110, 320, 70, '#2a4a8a'); for (let y = 112; y < 180; y += 5) for (let x = (y % 10); x < 320; x += 12) P.rect(x, y, 5, 1, '#5a8ac8');
    for (const x of [30, 90, 150, 210]) { P.rect(x, 147, 4, 33, '#5a3a2a'); }
    P.rect(0, 147, 240, 2, '#c98a4a'); P.rect(0, 149, 240, 4, '#9a6332'); for (let x = 0; x < 240; x += 10) P.rect(x, 147, 1, 6, '#6a4422'); P.rect(0, 153, 240, 1, OUT); },
  pumpkin: P => { P.bands([[30, '#2a1438'], [30, '#3a1a48'], [40, '#5a2a5a'], [80, '#7a3a5a']]); P.circle(160, 36, 20, '#ffcf6a'); P.circle(160, 36, 16, '#ffe9a0'); P.stars(30, 60);
    for (const [x, h] of [[20, 80], [80, 70], [240, 85], [300, 75]]) { P.rect(x, 147 - h, 5, h, '#2a1a2a'); for (let i = 0; i < 4; i++) P.rect(x + (i % 2 ? 4 : -10), 147 - h + 8 + i * 10, 11, 2, '#2a1a2a'); }
    P.hills(132, 3, 10, '#2a1a3a', '#3a2a4a'); P.ground('#6a8a3a', '#4a5a2a', '#2a2418', '#3a3020');
    for (const x of [40, 110, 190, 270]) { P.ellipse(x, 143, 6, 4, '#ff9f43'); P.rect(x - 1, 137, 2, 3, '#4ccf6a'); P.rect(x - 3, 142, 2, 2, '#ffe066'); P.rect(x + 2, 142, 2, 2, '#ffe066'); } },
  throne: P => { P.rect(0, 0, 320, 180, '#2a2048'); for (let y = 0; y < 147; y += 8) for (let x = (y % 16 ? 0 : 8); x < 320; x += 16) P.rect(x, y, 15, 7, '#332858');
    for (const x of [40, 140, 240]) { P.rect(x, 20, 30, 60, '#4a3d78'); P.rect(x + 3, 23, 24, 54, '#8a7ad0'); P.circle(x + 15, 40, 8, '#f2eefc'); P.rect(x + 14, 23, 2, 54, '#4a3d78'); P.rect(x + 3, 50, 24, 2, '#4a3d78'); }
    for (const x of [20, 110, 210, 300]) { P.rect(x, 0, 10, 147, '#1e1838'); P.rect(x + 2, 0, 2, 147, '#3a2e62'); }
    for (const x of [80, 180, 280]) { P.rect(x, 10, 14, 40, '#6a3fa0'); P.tri(x + 7, 46, 54, 7, '#6a3fa0', '#6a3fa0'); P.rect(x + 4, 20, 6, 6, '#f2eefc'); }
    for (let x = 0; x < 320; x += 8) P.rect(x, 147, 8, 33, (x / 8) % 2 ? '#3a2e62' : '#4a3d78'); P.rect(0, 147, 320, 1, '#b98cff'); },
};

// ---------- УРОВНИ ----------
const LEVELS = [
  { n: 1, image: true, title: 'Огромный демон-кот', goal: 'Победи огромного демона-кота!', tip: 'Запрыгни на табличку — оттуда легко попасть!',
    platforms: [{ x1: 342, x2: 472, y: 414 }, { x1: 150, x2: 300, y: 505 }], star: [225, 330],
    coins: [[405, 360], [225, 452], [520, 500], [640, 430], [760, 380], [880, 470], [990, 520], [700, 540]],
    bosses: [{ id: 'demonImg', name: 'Демон-кот', hp: 40, every: 2.3, attacks: ['shoot', 'shoot', 'wave'], proj: 'fire' }] },
  { n: 2, bg: 'jungle', car: true, title: 'Динозавр', goal: 'На машине победи динозавра!', tip: 'Перепрыгивай динозавра, когда он бежит на тебя!',
    platforms: [], star: [600, 340], coins: [[250, 520], [350, 520], [450, 420], [550, 420], [650, 520], [750, 520], [450, 330]],
    bosses: [{ id: 'dino', name: 'Динозавр', scale: 6, hp: 40, every: 2.4, attacks: ['charge', 'rain', 'wave'], proj: 'rock' }] },
  { n: 3, bg: 'swamp', title: 'Король слизней', goal: 'Победи короля слизней!', tip: 'Маленьких слизней тоже можно сбить лазером.',
    platforms: [{ x1: 300, x2: 440, y: 450 }, { x1: 560, x2: 700, y: 380 }], star: [630, 300], coins: [[370, 400], [630, 330], [200, 540], [480, 540], [800, 540], [900, 420]],
    bosses: [{ id: 'slime', name: 'Король слизней', scale: 6, hp: 45, every: 2.2, attacks: ['hop', 'shoot', 'minions'], proj: 'slimeBall', minion: 'miniSlime' }] },
  { n: 4, bg: 'ice', title: 'Снежный йети', goal: 'Победи снежного йети!', tip: 'Следи за красными знаками — оттуда упадут сосульки.',
    platforms: [{ x1: 280, x2: 420, y: 460 }, { x1: 520, x2: 640, y: 400 }, { x1: 120, x2: 230, y: 360 }], star: [175, 290], coins: [[350, 410], [580, 350], [175, 310], [760, 540], [880, 540], [460, 540]],
    bosses: [{ id: 'yeti', name: 'Йети', scale: 6, hp: 50, every: 2.1, attacks: ['lob', 'rain', 'wave'], proj: 'snow', rain: 'icicle' }] },
  { n: 5, bg: 'volcano', title: 'Огненный дракон', goal: 'Победи огненного дракона!', tip: 'Дракон летает — прыгай, чтобы попасть!',
    platforms: [{ x1: 260, x2: 380, y: 470 }, { x1: 480, x2: 600, y: 400 }, { x1: 700, x2: 820, y: 460 }], star: [540, 320], coins: [[320, 420], [540, 350], [760, 410], [200, 540], [640, 540], [900, 540]],
    bosses: [{ id: 'dragon', name: 'Дракон', scale: 6, hp: 55, every: 2.0, move: 'float', attacks: ['spread', 'rain', 'shoot'], proj: 'fireRed', rain: 'fireRed' }] },
  { n: 6, bg: 'ship', title: 'Призрак-капитан', goal: 'Победи призрака-капитана!', tip: 'Маленькие привидения летят к тебе — сбивай их!',
    platforms: [{ x1: 240, x2: 360, y: 470 }, { x1: 470, x2: 590, y: 400 }], star: [530, 310], coins: [[300, 420], [530, 350], [180, 540], [700, 540], [820, 540], [640, 460]],
    bosses: [{ id: 'ghost', name: 'Призрак-капитан', scale: 6, hp: 55, every: 2.0, move: 'float', attacks: ['shoot', 'minions', 'spread'], proj: 'fire', minion: 'miniGhost' }] },
  { n: 7, bg: 'factory', title: 'Железный робот', goal: 'Победи железного робота!', tip: 'Дроны прилетают с двух сторон — будь внимательна!',
    platforms: [{ x1: 200, x2: 330, y: 460 }, { x1: 430, x2: 560, y: 390 }, { x1: 660, x2: 790, y: 460 }], star: [495, 300], coins: [[265, 410], [495, 340], [725, 410], [140, 540], [600, 540], [880, 540]],
    bosses: [{ id: 'robot', name: 'Робот', scale: 6, hp: 60, every: 1.9, attacks: ['shoot', 'wave', 'minions', 'spread'], proj: 'energy', minion: 'drone' }] },
  { n: 8, bg: 'sea', maxX: 930, title: 'Кракен', goal: 'Победи морского кракена!', tip: 'Щупальца бьют по причалу — прыгай над волной!',
    platforms: [{ x1: 220, x2: 340, y: 460 }, { x1: 440, x2: 560, y: 390 }], star: [500, 300], coins: [[280, 410], [500, 340], [160, 540], [640, 540], [760, 540], [380, 540]],
    bosses: [{ id: 'kraken', name: 'Кракен', scale: 6, hp: 60, every: 1.9, sea: true, attacks: ['spread', 'wave', 'rain'], proj: 'ink', rain: 'ink' }] },
  { n: 9, bg: 'pumpkin', title: 'Тыквенная ведьма', goal: 'Победи тыквенную ведьму!', tip: 'Летучие мыши боятся лазера!',
    platforms: [{ x1: 240, x2: 360, y: 450 }, { x1: 470, x2: 590, y: 380 }, { x1: 700, x2: 820, y: 450 }], star: [530, 290], coins: [[300, 400], [530, 330], [760, 400], [160, 540], [640, 540], [900, 540]],
    bosses: [{ id: 'witch', name: 'Тыквенная ведьма', scale: 6, hp: 65, every: 1.8, move: 'float', attacks: ['minions', 'shoot', 'rain'], proj: 'seed', rain: 'pumpkinS', minion: 'bat' }] },
  { n: 10, bg: 'throne', final: true, title: 'Все боссы вместе!', goal: 'Финальная битва: победи всех боссов!', tip: 'Боссы приходят по трое. Держись!',
    platforms: [{ x1: 220, x2: 360, y: 450 }, { x1: 470, x2: 610, y: 380 }], star: [540, 290], coins: [[290, 400], [540, 330], [160, 540], [700, 540], [420, 540], [880, 540]],
    queue: ['demon', 'dino', 'slime', 'yeti', 'dragon', 'ghost', 'robot', 'kraken', 'witch'] },
];
const FINAL_SPEC = {
  demon: { name: 'Демон-кот', attacks: ['shoot', 'wave'], proj: 'fire' }, dino: { name: 'Динозавр', attacks: ['shoot', 'wave'], proj: 'rock' },
  slime: { name: 'Король слизней', attacks: ['shoot', 'minions'], proj: 'slimeBall', minion: 'miniSlime' }, yeti: { name: 'Йети', attacks: ['lob', 'shoot'], proj: 'snow' },
  dragon: { name: 'Дракон', attacks: ['spread'], proj: 'fireRed', move: 'float' }, ghost: { name: 'Призрак', attacks: ['shoot', 'minions'], proj: 'fire', minion: 'miniGhost', move: 'float' },
  robot: { name: 'Робот', attacks: ['shoot', 'wave'], proj: 'energy' }, kraken: { name: 'Кракен', attacks: ['spread'], proj: 'ink' }, witch: { name: 'Ведьма', attacks: ['shoot', 'minions'], proj: 'seed', minion: 'bat', move: 'float' },
};

// ---------- ИГРА НА УРОВНЕ ----------
let L = null; // текущий уровень
const bgCache = {};
function levelBg(cfg) {
  if (cfg.image) {
    if (!bgCache.img) { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(imgLevel, 0, 0, W, H); g.drawImage(imgLevel, 492, 398, 60, 198, 552, 398, 60, 198); g.drawImage(imgLevel, 671, 398, 60, 198, 611, 398, 60, 198); bgCache.img = c; }
    return bgCache.img;
  }
  if (!bgCache[cfg.n]) {
    bgCache[cfg.n] = makeBg(P => {
      BG[cfg.bg](P);
      const tops = { jungle: ['#8ae07a', '#5a3a2a'], swamp: ['#7ad67a', '#5a4a2a'], ice: ['#ffffff', '#8ab0e0'], volcano: ['#ff9a3a', '#3a1a2a'], ship: ['#e0a866', '#8a5a2a'], factory: ['#c8d0e8', '#5a5880'], sea: ['#e0a866', '#8a5a2a'], pumpkin: ['#8aa84a', '#4a3020'], throne: ['#c4b0ff', '#4a3d78'] }[cfg.bg];
      for (const p of cfg.platforms) P.platform(p.x1 / 4, p.x2 / 4, p.y / 4, tops[0], tops[1]);
    });
  }
  return bgCache[cfg.n];
}
function makeBoss(spec, id, scale, slot) {
  const img = id === 'demonImg' ? null : bossSprite(id, scale);
  const w = img ? img.width : 175, h = img ? img.height : 198;
  let x = img ? 1250 - w : 1105, y = img ? FLOOR - h : 250;
  if (spec.sea) { y = FLOOR - h + 10; x = 1200 - w; }
  if (spec.move === 'float') { y = 300 - h / 2; x = 1170 - w; }
  if (slot !== undefined) { x = [1000, 820, 1080][slot] - (img ? w / 2 : 0); if (spec.move === 'float') y = [200, 260, 330][slot]; }
  return { id, spec, img, w, h, x, y, homeX: x, homeY: y, hp: diff().boss, max: diff().boss, inv: 0, next: 2.2 + (slot || 0) * 0.7, ai: 0, warn: 0, pending: null, flash: 0, shake: 0, mode: 'idle', vx: 0, vy: 0, t: Math.random() * 6, dead: false };
}
function startLevel(n) {
  const cfg = LEVELS[n - 1];
  L = { cfg, n, state: 'intro', P: { x: 300, y: FLOOR, vx: 0, vy: 0, face: 1, ground: true, hp: diff().hero, max: diff().hero, inv: 0, cool: 0, shootT: 0, walk: 0, kb: 0 },
    bosses: [], lasers: [], shots: [], drops: [], waves: [], minions: [], parts: [], texts: [], pickups: [], collected: 0, starGot: false, endT: 0, queue: [] };
  L.pickups = cfg.coins.map(([x, y]) => ({ x, y, kind: 'coin' }));
  if (!save.stars.includes(n)) L.pickups.push({ x: cfg.star[0], y: cfg.star[1], kind: 'star' });
  if (cfg.final) { L.queue = cfg.queue.slice(); for (let i = 0; i < 3; i++) spawnFinal(i); }
  else for (const s of cfg.bosses) L.bosses.push(makeBoss(s, s.id, s.scale || 5));
  go('level');
}
function spawnFinal(slot) {
  const id = L.queue.shift(); if (!id) return;
  const spec = { ...FINAL_SPEC[id], hp: diff().boss, every: 3.2 };
  const b = makeBoss(spec, id, 4, slot); b.slot = slot; b.spawnT = 0.8; L.bosses.push(b);
  burst(b.x + b.w / 2, b.y + b.h / 2, ['#b98cff', '#ffffff'], 16);
}
const bossBox = b => b.id === 'demonImg' ? [1122, 268, 152, 172] : [b.x + b.w * 0.12, b.y + b.h * 0.1, b.w * 0.76, b.h * 0.82];
const mouth = b => b.id === 'demonImg' ? [1150, 342] : [b.x + b.w * 0.18, b.y + b.h * 0.38];
function burst(x, y, cols, n) { if (!L) return; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 120 + Math.random() * 260; L.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 120, t: 0.4 + Math.random() * 0.4, c: cols[i % cols.length], s: 4 + (i % 3) * 2 }); } }
function floatText(x, y, s, c) { L.texts.push({ x, y, s, t: 0.9, c }); }

const ATTACKS = {
  shoot(b) { const [mx, my] = mouth(b), P = L.P, a = Math.atan2(P.y - 95 - my, P.x - mx); L.shots.push({ x: mx, y: my, vx: Math.cos(a) * 290, vy: Math.sin(a) * 290, img: ART[b.spec.proj] || ART.fire }); SFX.fire(); },
  spread(b) { const [mx, my] = mouth(b), P = L.P, a = Math.atan2(P.y - 95 - my, P.x - mx); for (const d of [-0.22, 0, 0.22]) L.shots.push({ x: mx, y: my, vx: Math.cos(a + d) * 260, vy: Math.sin(a + d) * 260, img: ART[b.spec.proj] || ART.fire }); SFX.fire(); },
  lob(b) { const [mx, my] = mouth(b), P = L.P, t = 1.25, g = 700; L.shots.push({ x: mx, y: my, vx: (P.x - mx) / t, vy: (FLOOR - 40 - my - 0.5 * g * t * t) / t, g, img: ART[b.spec.proj] }); SFX.fire(); },
  rain(b) { const n = L.cfg.final ? 2 : 4; for (let i = 0; i < n; i++) L.drops.push({ x: rnd(80, 1000), warn: 0.8 + i * 0.15, img: ART[b.spec.rain || b.spec.proj] || ART.rock }); },
  wave(b) { const bx = b.id === 'demonImg' ? 1095 : b.x + b.w * 0.2; L.waves.push({ x: Math.min(bx, 1180) }); b.shake = 0.35; SFX.roar(); },
  charge(b) { b.mode = 'charge'; b.vx = -560; SFX.roar(); },
  hop(b) { b.mode = 'hop'; b.vy = -820; b.tx = rnd(640, 1250 - b.w); b.vx = (b.tx - b.x) / 1.4; SFX.jump(); },
  minions(b) { const type = b.spec.minion || 'bat'; for (let i = 0; i < 2; i++) { const fly = type !== 'miniSlime'; L.minions.push({ type, x: b.x + b.w * 0.3, y: fly ? b.y + 40 + i * 60 : FLOOR - 28, vx: -120 - i * 40, vy: 0, fly, t: Math.random() * 6 }); } },
};
function hurt() {
  const P = L.P; if (P.inv > 0 || L.state !== 'play') return;
  P.hp--; P.inv = 1.6; SFX.hurt(); burst(P.x, P.y - 100, ['#ff4f9a', '#ffffff'], 12);
  if (P.hp <= 0) { L.state = 'lose'; SFX.lose(); }
}
function hitsPlayer(x, y, r) { const P = L.P; if (P.inv > 0) return false; const hw = L.cfg.car ? 70 : 38, top = L.cfg.car ? 140 : 175; return x > P.x - hw - r && x < P.x + hw + r && y > P.y - top - r && y < P.y + r; }
function overlapPlayer(box) { const P = L.P, hw = L.cfg.car ? 70 : 34, top = L.cfg.car ? 130 : 170; return P.x + hw > box[0] && P.x - hw < box[0] + box[2] && P.y > box[1] && P.y - top < box[1] + box[3]; }

function updateLevel(dt) {
  const P = L.P, cfg = L.cfg;
  const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
  const jump = keys.ArrowUp || keys.KeyW || keys.KeyZ || touching(PAD.up) || touching(PAD.jump);
  const shoot = keys.Space || keys.KeyX || keys.KeyJ || touching(PAD.laser);
  // героиня
  P.vx = (right ? 1 : 0) - (left ? 1 : 0); if (P.vx) P.face = P.vx;
  P.x += (P.vx * (cfg.car ? 360 : 330) + P.kb) * dt; P.kb *= 0.9; P.x = clamp(P.x, 50, cfg.maxX || (cfg.car ? 1100 : 1090));
  if (P.vx && P.ground) { P.walk += dt * 9; if (Math.floor(P.walk) !== Math.floor(P.walk - dt * 9) && !cfg.car) SFX.step(); }
  if (jump && P.ground) { P.vy = -1020; P.ground = false; SFX.jump(); }
  const prevY = P.y; P.vy += 2300 * dt; P.y += P.vy * dt; P.ground = false;
  if (P.y >= FLOOR) { P.y = FLOOR; P.vy = 0; P.ground = true; }
  if (P.vy >= 0 && !cfg.car) for (const pl of cfg.platforms) if (P.x > pl.x1 && P.x < pl.x2 && prevY <= pl.y && P.y >= pl.y) { P.y = pl.y; P.vy = 0; P.ground = true; }
  P.cool -= dt; P.inv -= dt; P.shootT -= dt;
  if (shoot && P.cool <= 0) {
    P.cool = 0.22; P.shootT = 0.25;
    const ox = cfg.car ? P.x + P.face * 76 : (P.face > 0 ? P.x + 87.5 : P.x - 87.5), oy = cfg.car ? P.y - 34 : P.y - 57;
    L.lasers.push({ x: ox, y: oy, d: P.face }); SFX.laser();
  }
  // лазеры
  for (const Lz of L.lasers) {
    Lz.x += Lz.d * 1400 * dt; const tip = { x: Lz.x + Lz.d * 30, y: Lz.y };
    for (const b of L.bosses) if (!b.dead && !b.spawnT && !(b.inv > 0) && inRect(tip, bossBox(b))) {
      Lz.dead = true; b.hp--; b.inv = 0.7; b.flash = 0.25; b.shake = Math.max(b.shake, 0.12); SFX.hit(); burst(tip.x, tip.y, ['#46f0d6', '#ffffff', '#ffd23f'], 8); floatText(tip.x, tip.y - 20, '-1');
      if (b.hp <= 0) killBoss(b); break;
    }
    if (Lz.dead) continue;
    for (const m of L.minions) if (!m.dead && Math.abs(m.x - tip.x) < 30 && Math.abs(m.y - tip.y) < 30) { m.dead = Lz.dead = true; burst(m.x, m.y, ['#ffffff', '#ffd23f'], 8); if (Math.random() < 0.6) L.pickups.push({ x: m.x, y: Math.min(m.y, FLOOR - 40), kind: 'coin', fall: true }); break; }
    for (const s of L.shots) if (!s.dead && Math.abs(s.x - tip.x) < 30 && Math.abs(s.y - tip.y) < 26) { s.dead = Lz.dead = true; burst(s.x, s.y, ['#ffffff', '#ff7ad0'], 6); }
    if (Lz.x < -80 || Lz.x > W + 80) Lz.dead = true;
  }
  L.lasers = L.lasers.filter(l => !l.dead);
  // боссы
  for (const b of L.bosses) {
    if (b.dead) { b.deadT += dt; continue; }
    if (b.spawnT) { b.spawnT = Math.max(0, b.spawnT - dt); continue; }
    b.t += dt; b.flash -= dt; b.shake -= dt; b.inv -= dt;
    const angry = b.hp <= b.max / 2, spec = b.spec;
    if (spec.move === 'float' && b.mode === 'idle') { b.x = b.homeX + Math.sin(b.t * 0.7) * 90; b.y = b.homeY + Math.sin(b.t * 1.3) * 90; }
    if (b.mode === 'charge') {
      b.x += b.vx * dt; if (b.vx < 0 && b.x < 60) b.vx = 320; if (b.vx > 0 && b.x >= b.homeX) { b.x = b.homeX; b.mode = 'idle'; }
    }
    if (b.mode === 'hop') { b.vy += 1400 * dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.y >= b.homeY) { b.y = b.homeY; b.mode = 'idle'; b.homeX = b.x; L.waves.push({ x: b.x + b.w * 0.2 }); b.shake = 0.3; SFX.roar(); } }
    if (b.pending) { b.warn -= dt; if (b.warn <= 0) { ATTACKS[b.pending](b); b.pending = null; } }
    else if (b.mode === 'idle') { b.next -= dt; if (b.next <= 0) { b.pending = spec.attacks[b.ai++ % spec.attacks.length]; b.warn = 0.5; b.next = spec.every * (angry ? 0.75 : 1) / diff().speed; } }
    if (b.id !== 'demonImg' && overlapPlayer(bossBox(b))) { hurt(); P.kb = -700; }
  }
  // выстрелы, капли, волны, миньоны
  for (const s of L.shots) { s.vy += (s.g || 0) * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.x < -60 || s.x > W + 60 || s.y > FLOOR + 20 || s.y < -80) s.dead = true; if (hitsPlayer(s.x, s.y, 20)) { s.dead = true; hurt(); } }
  L.shots = L.shots.filter(s => !s.dead);
  for (const d of L.drops) { if (d.warn > 0) { d.warn -= dt; if (d.warn <= 0) { d.y = -40; d.vy = 200; } continue; } d.vy += 900 * dt; d.y += d.vy * dt; if (hitsPlayer(d.x, d.y, 18)) { d.dead = true; hurt(); } if (d.y > FLOOR - 10) { d.dead = true; burst(d.x, FLOOR - 10, ['#ffffff', '#c4b0ff'], 6); } }
  L.drops = L.drops.filter(d => !d.dead);
  for (const v of L.waves) { v.x -= 380 * dt; if (v.x < -60) v.dead = true; if (Math.abs(v.x - P.x) < (cfg.car ? 70 : 40) && P.y > FLOOR - 45) hurt(); }
  L.waves = L.waves.filter(v => !v.dead);
  for (const m of L.minions) {
    m.t += dt;
    if (m.fly) { const a = Math.atan2(P.y - 100 - m.y, P.x - m.x); m.x += Math.cos(a) * 140 * diff().speed * dt; m.y += Math.sin(a) * 140 * diff().speed * dt + Math.sin(m.t * 6) * 40 * dt; }
    else { m.x += Math.sign(P.x - m.x) * 110 * diff().speed * dt; }
    if (hitsPlayer(m.x, m.y, 20)) { m.dead = true; hurt(); burst(m.x, m.y, ['#ffffff'], 6); }
  }
  L.minions = L.minions.filter(m => !m.dead);
  // монеты и звёзды
  for (const c of L.pickups) {
    if (c.fall && c.y < FLOOR - 30) c.y += 300 * dt;
    if (!c.got && Math.abs(c.x - P.x) < (cfg.car ? 80 : 50) && c.y > P.y - 190 && c.y < P.y + 10) {
      c.got = true;
      if (c.kind === 'star') { L.starGot = true; SFX.star(); burst(c.x, c.y, ['#ff8cf0', '#ffffff', '#ffd23f'], 18); floatText(c.x, c.y - 30, 'Секретная звезда!', '#ff8cf0'); }
      else { L.collected++; SFX.coin(); burst(c.x, c.y, ['#ffd23f', '#fff6c2'], 8); floatText(c.x, c.y - 20, '+1', '#ffd23f'); }
    }
  }
  // финальный уровень: следующие боссы
  if (cfg.final) for (const b of L.bosses) if (b.dead && !b.replaced && b.deadT > 0.6) { b.replaced = true; spawnFinal(b.slot); }
  // победа
  if (L.bosses.every(b => b.dead) && (!cfg.final || L.queue.length === 0)) { L.endT += dt; if (L.endT > 1.6 && L.state === 'play') winLevel(); }
}
function killBoss(b) {
  b.dead = true; b.deadT = 0; SFX.win();
  for (let i = 0; i < 5; i++) burst(b.x + rnd(0, b.w), b.y + rnd(0, b.h), ['#b85cff', '#ff7ad0', '#ffd23f', '#ffffff'], 14);
  if (!L.cfg.final || L.bosses.filter(x => !x.dead).length === 0) { L.shots = []; L.drops = []; L.waves = []; L.minions = []; }
}
function winLevel() {
  L.state = 'win'; SFX.win();
  L.reward = 10 + L.n * 2;
  L.coinGot = addCoins(L.collected + L.reward);
  if (L.starGot && !save.stars.includes(L.n)) save.stars.push(L.n);
  L.firstWin = L.n > save.levels;
  save.levels = Math.max(save.levels, L.n); save.age = 8 + save.levels;
  if (save.levels >= 10) save.worldsUnlocked = true;
  persist();
}

// ---------- РИСОВАНИЕ УРОВНЯ ----------
function pixEllipse(cx, cy, rx, ry, rot) { for (let y = -ry; y <= ry; y += 4) { const w = rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2)); const wob = Math.sin(y / 14 + rot) * 4; ctx.fillRect(Math.round((cx - w + wob) / 4) * 4, Math.round((cy + y) / 4) * 4, Math.round(w * 2 / 4) * 4, 4); } }
function drawPortal(cx, cy, k) { ['#2a1450', '#6a2ad0', '#b85cff', '#e0a0ff', '#ffffff'].forEach((c, i) => { ctx.fillStyle = c; pixEllipse(cx, cy, (92 - i * 17) * k, (104 - i * 19) * k, T * (i % 2 ? -2 : 2)); }); }
function drawBoss(b) {
  if (b.id === 'demonImg') {
    if (b.dead) { drawPortal(1192, 352, Math.min(1, b.deadT / 0.8)); return; }
    if (b.shake > 0 || b.flash > 0) {
      const dx = b.shake > 0 ? rnd(-4, 4) : 0, dy = b.shake > 0 ? rnd(-3, 3) : 0;
      ctx.drawImage(imgLevel, b.x, b.y, b.w, b.h, b.x + dx, b.y + dy, b.w, b.h);
      if (b.flash > 0) { ctx.save(); ctx.globalAlpha = 0.45; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(imgLevel, b.x, b.y, b.w, b.h, b.x + dx, b.y + dy, b.w, b.h); ctx.restore(); }
    }
  } else {
    if (b.dead) { if (b.deadT < 0.5) { ctx.globalAlpha = 1 - b.deadT * 2; ctx.drawImage(b.img, b.x, b.y); ctx.globalAlpha = 1; } return; }
    const dx = b.shake > 0 ? rnd(-4, 4) : 0, bob = b.spec.move === 'float' || b.mode !== 'idle' ? 0 : Math.sin(b.t * 3) * 3;
    if (b.spawnT) ctx.globalAlpha = 1 - b.spawnT / 0.8;
    const img = b.mode === 'charge' && b.vx > 0 ? (b.imgR || (b.imgR = mirror(b.img))) : b.img;
    ctx.drawImage(img, Math.round(b.x + dx), Math.round(b.y + bob));
    if (b.flash > 0) { ctx.save(); ctx.globalAlpha = 0.5; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(img, Math.round(b.x + dx), Math.round(b.y + bob)); ctx.restore(); }
    ctx.globalAlpha = 1;
  }
  if (b.warn > 0 && b.pending) {
    const [mx, my] = mouth(b);
    if (b.pending === 'charge' || b.pending === 'wave' || b.pending === 'hop' || b.pending === 'rain' || b.pending === 'minions') ctx.drawImage(ART.warn, b.x + b.w / 2 - 12, b.y - 34);
    else { const r = 10 + (0.5 - b.warn) * 40; ctx.fillStyle = 'rgba(255, 122, 208, 0.55)'; ctx.beginPath(); ctx.arc(mx, my, r, 0, 6.28); ctx.fill(); }
  }
}
function drawLevelScene() {
  const cfg = L.cfg, P = L.P;
  ctx.drawImage(levelBg(cfg), 0, 0, W, H);
  for (const p of L.pickups) if (!p.got) {
    if (p.kind === 'star') { ctx.drawImage(ART.secret, p.x - 22, p.y - 22 + Math.sin(T * 4) * 6); if (Math.random() < 0.2) L.parts.push({ x: p.x + rnd(-20, 20), y: p.y + rnd(-20, 20), vx: 0, vy: -40, t: 0.5, c: '#ff8cf0', s: 4 }); }
    else { const sx = Math.abs(Math.cos(T * 3 + p.x)); ctx.drawImage(ART.coin, p.x - 16 * sx, p.y - 16 + Math.sin(T * 3 + p.x) * 5, 32 * sx + 1, 32); }
  }
  for (const b of L.bosses) drawBoss(b);
  for (const d of L.drops) { if (d.warn > 0) { ctx.drawImage(ART.warn, d.x - 12, FLOOR - 30); } else ctx.drawImage(d.img, d.x - d.img.width / 2, d.y - d.img.height / 2); }
  for (const v of L.waves) { for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#e0a0ff' : '#b85cff'; ctx.fillRect(v.x - 20 + i * 4, FLOOR - 44 + Math.abs(i - 2.5) * 6, 8, 44 - Math.abs(i - 2.5) * 6); } ctx.fillStyle = '#ffffff'; ctx.fillRect(v.x - 4, FLOOR - 30, 4, 26); }
  for (const m of L.minions) { const a = ART[m.type]; const img = Array.isArray(a) ? a[Math.floor(m.t * 8) % 2] : a; ctx.drawImage(img, m.x - img.width / 2, m.y - img.height / 2); }
  // героиня
  const groundY = cfg.car ? FLOOR : groundUnder();
  ctx.fillStyle = 'rgba(20, 14, 40, 0.35)'; ctx.beginPath(); ctx.ellipse(P.x, groundY - 2, cfg.car ? 80 : 44, 9, 0, 0, 6.28); ctx.fill();
  const blink = P.inv > 0 && Math.floor(T * 14) % 2;
  if (cfg.car) {
    if (!blink) { const f = girl(save.look, 'idle', false, save.fairy); const img = P.face > 0 ? f.r : f.l; const gx = P.x - (P.face > 0 ? 12.5 : 18.5) * GPX - P.face * 20; ctx.drawImage(img, 0, 0, img.width, 27 * GPX, Math.round(gx), Math.round(P.y - 154), img.width, 27 * GPX); ctx.drawImage(P.face > 0 ? ART.car : ART.carL, Math.round(P.x - 80), Math.round(P.y - 52)); }
  } else {
    const legs = !P.ground ? 'jump' : P.vx ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    drawGirl(P.x, P.y, P.face, legs, P.shootT > 0, save.look, save.fairy, blink);
  }
  for (const Lz of L.lasers) { const x = Lz.d > 0 ? Lz.x : Lz.x - 70; ctx.fillStyle = 'rgba(70, 240, 214, 0.45)'; ctx.fillRect(x, Lz.y - 7, 70, 14); ctx.fillStyle = '#46f0d6'; ctx.fillRect(x, Lz.y - 4, 70, 8); ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 6, Lz.y - 1, 58, 3); }
  for (const s of L.shots) ctx.drawImage(s.img, s.x - s.img.width / 2, s.y - s.img.height / 2);
  for (const p of L.parts) { ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s); }
  for (const s of L.texts) text(s.s, s.x, s.y, 26, s.c || '#ffffff', 'center', 700, OUT);
}
function groundUnder() { const P = L.P; let g = FLOOR; for (const pl of L.cfg.platforms) if (P.x > pl.x1 && P.x < pl.x2 && P.y <= pl.y) g = Math.min(g, pl.y); return g; }
function stepParticles(dt) { for (const p of L.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; p.t -= dt; } L.parts = L.parts.filter(p => p.t > 0); for (const s of L.texts) { s.y -= 50 * dt; s.t -= dt; } L.texts = L.texts.filter(s => s.t > 0); }

function portrait(x, y, s = 104, border = '#9a7ae8') {
  rr(x, y, s, s, 12, '#ffe3f1', border, 4);
  const f = girl(save.look, 'idle', false, false).r;
  ctx.save(); ctx.beginPath(); ctx.roundRect(x + 4, y + 4, s - 8, s - 8, 8); ctx.clip();
  ctx.drawImage(f, 0, 0, 26 * GPX, 24 * GPX, x + 6, y + 10, s - 12, (s - 12) * 24 / 26); ctx.restore();
}
function controls(purple = true) {
  const c = purple ? 'rgba(106, 74, 208, 0.9)' : 'rgba(120, 116, 160, 0.9)', b = purple ? '#c9b0ff' : '#c9c5e6';
  const arrow = (r, rot) => { rr(r[0], r[1], r[2], r[3], 12, c, b, 3); ctx.save(); ctx.translate(r[0] + r[2] / 2, r[1] + r[3] / 2); ctx.rotate(rot); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(16, 10); ctx.lineTo(-16, 10); ctx.fill(); ctx.restore(); };
  arrow(PAD.up, 0); arrow(PAD.left, -Math.PI / 2); arrow(PAD.right, Math.PI / 2); arrow([90, 640, 77, 70], Math.PI);
  rr(PAD.jump[0], PAD.jump[1], PAD.jump[2], PAD.jump[3], 16, c, b, 4); ctx.save(); ctx.translate(PAD.jump[0] + 55, PAD.jump[1] + 56); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(28, 2); ctx.lineTo(10, 2); ctx.lineTo(10, 28); ctx.lineTo(-10, 28); ctx.lineTo(-10, 2); ctx.lineTo(-28, 2); ctx.fill(); ctx.restore();
}
function drawHud() {
  const cfg = L.cfg, P = L.P;
  if (!cfg.image) {
    portrait(14, 14);
    plaque('Мир монстров', 'Уровень ' + cfg.n);
    rr(16, 152, 340, 74, 14, 'rgba(36, 40, 92, 0.92)', '#a9b4f0', 3); ctx.drawImage(ART.starS, 30, 175); text('Цель:', 70, 172, 20, '#ffd23f'); wrap(cfg.goal, 70, 198, 270, 19, '#ffffff', 'left', 1.2, 500);
    rr(PAD.pause[0], PAD.pause[1], PAD.pause[2], PAD.pause[3], 14, '#6a4ad0', '#c9b0ff', 4); ctx.fillStyle = '#ffffff'; ctx.fillRect(PAD.pause[0] + 26, PAD.pause[1] + 24, 10, 34); ctx.fillRect(PAD.pause[0] + 44, PAD.pause[1] + 24, 10, 34);
    controls();
  }
  rr(124, 16, 244, 54, 12, '#2b2160', '#8a7ad0', 3);
  { const mx = P.max || 10, step = Math.min(23, 224 / mx); for (let i = 0; i < mx; i++) ctx.drawImage(i < P.hp ? ART.heart : ART.heartE, 134 + i * step, 32); }
  rr(124, 78, 188, 40, 12, '#2b2160', '#8a7ad0', 3);
  ctx.drawImage(ART.coinS, 136, 86); text(String(save.coins + (L.state === 'win' ? 0 : Math.floor(L.collected * diff().coins))), 172, 98, 24);
  text(save.age + ' лет', 296, 98, 19, '#ffd23f', 'right');
  // здоровье боссов
  const alive = L.bosses.filter(b => !b.dead);
  alive.slice(0, 3).forEach((b, i) => {
    const y = 126 + i * 40, x = 470;
    rr(x, y, 340, 34, 10, '#2b2160', '#b98cff', 3); text(b.spec.name, x + 12, y + 17, 15, '#ffffff');
    for (let k = 0; k < b.max; k++) ctx.drawImage(k < b.hp ? ART.heart : ART.heartE, x + 214 + k * 34, y + 9);
  });
  if (cfg.final && L.queue.length) text('Ещё боссов: ' + L.queue.length, 640, 126 + Math.min(3, alive.length) * 40 + 16, 18, '#ffd23f', 'center', 700, OUT);
  // лазер
  const Lb = PAD.laser; rr(Lb[0], Lb[1], Lb[2], Lb[3], 16, 'rgba(106, 74, 208, 0.95)', '#c9b0ff', 4); ctx.drawImage(ART.bolt, Lb[0] + Lb[2] / 2 - 21, Lb[1] + Lb[3] / 2 - 27);
  for (const k of ['left', 'right', 'up', 'jump', 'laser', 'pause']) pressGlow(PAD[k], touching(PAD[k]));
}

SCENES.level = {
  update(dt) {
    if (L.state === 'play') { updateLevel(dt); if (clicked(PAD.pause)) L.state = 'pause'; music(dt, L.cfg.final ? 'boss' : 'monster'); }
    else if (L.state === 'win') for (const b of L.bosses) if (b.dead) b.deadT += dt;
    stepParticles(dt);
  },
  draw() {
    drawLevelScene(); drawHud();
    const cfg = L.cfg;
    if (L.state === 'intro') {
      dim(0.5); panel(330, 140, 620, 456);
      ctx.drawImage(ART.star, 360, 166); ctx.drawImage(ART.star, 875, 166);
      text('Уровень ' + cfg.n + ': ' + cfg.title, 640, 190, 34, '#ffffff', 'center', 700, OUT);
      text(cfg.goal, 640, 238, 24, '#ffd23f', 'center');
      const lines = [['← →', cfg.car ? 'ехать' : 'бежать'], ['↑', 'прыгать'], ['Пробел', 'стрелять лазером'], ['Esc', 'пауза']];
      lines.forEach(([k, v], i) => { rr(430, 270 + i * 44, 120, 34, 8, '#ffe9c4', '#f0a43a', 3, false); text(k, 490, 287 + i * 44, 20, OUT, 'center'); text(v, 570, 287 + i * 44, 22, '#ffffff'); });
      // строка про звезду идёт сразу под подсказкой, сколько бы строк в подсказке ни было
      const tipLines = wrap('Подсказка: ' + cfg.tip, 640, 452, 540, 19, '#d8d4ff', 'center', 1.25, 500);
      if (!save.stars.includes(cfg.n)) text('На уровне спрятана секретная звезда!', 640, 452 + tipLines * 24 + 2, 18, '#ff8cf0', 'center');
      button('Начать!', 530, 528, 220, 60, () => { L.state = 'play'; });
    }
    if (L.state === 'pause') {
      dim(); panel(440, 180, 400, 350); text('Пауза', 640, 238, 40, '#ffffff', 'center', 700, OUT);
      button('Продолжить', 490, 280, 300, 60, () => { L.state = 'play'; });
      button('К уровням', 490, 356, 300, 60, () => go('levels'), 'cream');
      button('В меню', 490, 432, 300, 60, () => go('menu'), 'cream');
    }
    if (L.state === 'win') {
      dim(0.5); panel(330, 110, 620, 500);
      for (let i = 0; i < 5; i++) ctx.drawImage(ART.star, 450 + i * 76, 130 + Math.sin(T * 4 + i) * 6);
      text('Победа!', 640, 222, 52, '#ffd23f', 'center', 700, OUT);
      text('Уровень ' + cfg.n + ' пройден!', 640, 280, 28, '#ffffff', 'center');
      if (L.firstWin) { rr(450, 306, 380, 46, 12, '#ff8cc6', '#ffffff', 3); text('Тебе теперь ' + save.age + ' лет!', 640, 329, 26, '#ffffff', 'center'); }
      ctx.drawImage(ART.coin, 500, 370); text('+' + L.coinGot + ' ' + coinWord(L.coinGot), 546, 386, 26, '#ffd23f');
      if (L.starGot) { ctx.drawImage(ART.secret, 730, 362); text('звезда!', 782, 386, 22, '#ff8cf0'); }
      const last = cfg.n === 10;
      if (last) text('Мир монстров пройден! Пора открывать миры…', 640, 440, 21, '#d8d4ff', 'center', 500);
      button('К уровням', 370, 500, 250, 64, () => go('levels'), 'cream');
      button(last ? 'Дальше!' : 'Следующий', 660, 500, 250, 64, () => last ? go('finale') : startLevel(cfg.n + 1));
    }
    if (L.state === 'lose') {
      dim(0.6); panel(380, 180, 520, 360);
      text('Ой!', 640, 248, 52, '#ff8cc6', 'center', 700, OUT);
      text(cfg.final ? 'Боссы оказались сильнее.' : 'Этот босс оказался сильнее.', 640, 310, 24, '#ffffff', 'center');
      wrap(cfg.tip, 640, 350, 440, 19, '#d8d4ff', 'center', 1.25, 500);
      button('Ещё раз', 420, 430, 210, 64, () => startLevel(cfg.n));
      button('К уровням', 650, 430, 210, 64, () => go('levels'), 'cream');
    }
  },
  key(code) {
    if (L.state === 'intro' && (code === 'Enter' || code === 'Space')) L.state = 'play';
    else if (L.state === 'play' && (code === 'Escape' || code === 'KeyP')) L.state = 'pause';
    else if (L.state === 'pause' && (code === 'Escape' || code === 'KeyP' || code === 'Enter')) L.state = 'play';
    else if (L.state === 'lose' && code === 'Enter') startLevel(L.n);
  },
};
