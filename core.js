// ===== Пиксельный мир — основа: экран, сохранение, звук, управление, кнопки =====
'use strict';
const W = 1280, H = 720, OUT = '#1c1636', FONT = "'Pixelify Sans', sans-serif";
const cv = document.getElementById('c'), ctx = cv.getContext('2d');
ctx.imageSmoothingEnabled = false;

// --- пиксельные спрайты из строк ---
function sprite(rows, pal, px) {
  const w = Math.max(...rows.map(r => r.length)), h = rows.length;
  const c = document.createElement('canvas'); c.width = w * px; c.height = h * px;
  const g = c.getContext('2d');
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (ch === '.' || ch === ' ') return;
    const col = pal[ch]; if (!col) return;
    g.fillStyle = col; g.fillRect(x * px, y * px, px, px);
  }));
  return c;
}
function mirror(c) { const f = document.createElement('canvas'); f.width = c.width; f.height = c.height; const g = f.getContext('2d'); g.translate(c.width, 0); g.scale(-1, 1); g.drawImage(c, 0, 0); return f; }
const pad = (rows, w) => rows.map(r => (r + '.'.repeat(w)).slice(0, w));
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];

// --- сохранение ---
const SAVE_KEY = 'pixel-world-save-v1';
const DEFAULT_SAVE = { levels: 0, age: 8, coins: 0, sound: true, fairy: false, chapterDone: false, worldsUnlocked: false,
  look: { gender: 'girl', born: 'home', style: 'long', hair: 0, top: 0, skirt: 0, shoes: 0, head: 'crown', wings: false,
    lips: -1, shadow: -1, blush: -1, tone: -1, earrings: -1, necklace: -1, bracelet: -1, wand: false, aura: false, butterflies: false, perfume: null },
  owned: ['crown', 'cap'], figures: [], gifts: [], stars: [],
  // новые виды монет (золотые — это прежние save.coins), уход за телом, лаборатории, тайная комната, вступление
  silver: 0, rainbow: 0, magic: 0, care: {}, potions: [], sweets: [], silverGot: [], secretFound: false, secretChest: false, introSeen: false,
  difficulty: 'normal', coinFrac: 0 };
const clone = o => JSON.parse(JSON.stringify(o));
// проверка сохранения: неверные поля заменяются значениями по умолчанию, остальное сохраняется
function sanitizeSave(s) {
  const d = clone(DEFAULT_SAVE);
  if (!s || typeof s !== 'object' || Array.isArray(s)) return d;
  const out = { ...s };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  for (const k of Object.keys(d)) {
    const dv = d[k], v = s[k];
    if (Array.isArray(dv)) out[k] = Array.isArray(v) ? v.filter(x => typeof x === 'string' || (typeof x === 'number' && Number.isFinite(x))) : dv;
    else if (isObj(dv)) out[k] = { ...dv, ...(isObj(v) ? v : {}) };
    else if (typeof dv === 'number') out[k] = typeof v === 'number' && Number.isFinite(v) ? v : dv;
    else if (typeof dv === 'boolean') out[k] = typeof v === 'boolean' ? v : dv;
  }
  for (const k of Object.keys(d.look)) {
    const dv = d.look[k], v = out.look[k];
    if (dv === null) { if (v !== null && typeof v !== 'string') out.look[k] = null; }
    else if (typeof v !== typeof dv || (typeof v === 'number' && !Number.isFinite(v))) out.look[k] = dv;
  }
  out.levels = clamp(Math.floor(out.levels), 0, 10); out.age = clamp(Math.floor(out.age), 8, 18);
  for (const k of ['coins', 'silver', 'rainbow', 'magic']) out[k] = Math.max(0, Math.floor(out[k]));
  if (typeof out.silverDay !== 'string') out.silverDay = '';
  if (!['easy', 'normal', 'hard'].includes(out.difficulty)) out.difficulty = 'normal';
  out.coinFrac = clamp(out.coinFrac, 0, 0.99);
  if (out.chapterDone || out.levels >= 10) out.worldsUnlocked = true;
  return out;
}
let save = clone(DEFAULT_SAVE);
try {
  const raw = localStorage.getItem(SAVE_KEY);
  if (raw) {
    try { const parsed = JSON.parse(raw); save = sanitizeSave(parsed); if (!parsed || typeof parsed.introSeen !== 'boolean') save.introSeen = true; } // кто уже играл — вступление не навязываем, его можно посмотреть из настроек
    catch (e) { try { localStorage.setItem(SAVE_KEY + '-backup', raw); } catch (_) {} } // испорченное сохранение не теряется: копия
  }
} catch (e) {}
if (!save.owned.includes('cap')) save.owned.push('cap');
const isBoy = () => save.look.gender === 'boy';
// правило Мира судей: кто родился там, у того превращение наоборот
const isSpirit = (look = save.look) => (look.gender === 'boy') !== (look.born === 'judges');
const formName = () => isSpirit() ? 'лесной дух' : 'фея';
// ---------- сложность: начальный, средний (как было раньше), сложный ----------
// hero — сердечки героя, boss — жизни монстров, speed — как часто атакуют боссы и как быстро бегают их помощники, coins — сколько монет даётся
const DIFFS = {
  easy: { name: 'Начальный', hero: 12, boss: 2, speed: 0.8, coins: 1.5, note: 'Монстры слабее, сердечек 12, монет в полтора раза больше' },
  normal: { name: 'Средний', hero: 10, boss: 3, speed: 1, coins: 1, note: 'Обычная игра: 10 сердечек, монстрам 3 попадания' },
  hard: { name: 'Сложный', hero: 6, boss: 4, speed: 1.25, coins: 0.5, note: 'Монстры сильнее и быстрее, сердечек 6, монет в 2 раза меньше' },
};
const diff = () => DIFFS[save.difficulty] || DIFFS.normal;
// все монеты за игру начисляются здесь: на сложном половина, на начальном — в полтора раза больше (дробные части копятся)
function addCoins(n) { const v = n * diff().coins + (save.coinFrac || 0), got = Math.floor(v + 1e-9); save.coinFrac = clamp(v - got, 0, 0.99); save.coins += got; return got; }
const coinWord = n => { const a = n % 100, b = n % 10; return a > 10 && a < 20 ? 'монет' : b === 1 ? 'монета' : b >= 2 && b <= 4 ? 'монеты' : 'монет'; };
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }
function restartChapter() { save.levels = 0; save.age = 8; save.fairy = false; save.chapterDone = false; save.look.wings = save.owned.includes('wings') && save.look.wings; persist(); }

// --- звук ---
let ac = null, musicT = 0, musicStep = 0;
function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); }
function beep(f1, f2, dur, type = 'square', vol = 0.08, delay = 0) {
  if (!ac || !save.sound) return;
  const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
}
const SFX = {
  laser: () => beep(1400, 500, 0.09, 'square', 0.05),
  jump: () => beep(380, 760, 0.12, 'square', 0.05),
  coin: () => { beep(988, 988, 0.06, 'square', 0.06); beep(1319, 1319, 0.14, 'square', 0.06, 0.06); },
  star: () => [784, 988, 1175, 1568].forEach((f, i) => beep(f, f, 0.12, 'square', 0.06, i * 0.07)),
  hit: () => beep(300, 120, 0.12, 'sawtooth', 0.06),
  hurt: () => beep(260, 90, 0.3, 'sawtooth', 0.09),
  fire: () => beep(180, 90, 0.2, 'triangle', 0.08),
  roar: () => beep(120, 50, 0.5, 'sawtooth', 0.08),
  click: () => beep(660, 880, 0.06, 'square', 0.05),
  door: () => { beep(200, 400, 0.15, 'triangle', 0.07); beep(400, 600, 0.12, 'triangle', 0.06, 0.12); },
  step: () => beep(140, 100, 0.03, 'triangle', 0.03),
  pet: () => [660, 880, 1046].forEach((f, i) => beep(f, f, 0.1, 'sine', 0.07, i * 0.08)),
  buy: () => [523, 784, 1046].forEach((f, i) => beep(f, f, 0.12, 'square', 0.06, i * 0.08)),
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => beep(f, f, 0.22, 'square', 0.07, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => beep(f, f * 0.98, 0.25, 'triangle', 0.08, i * 0.18)),
  unlock: () => [392, 523, 659, 784, 1047, 1319, 1568].forEach((f, i) => beep(f, f, 0.18, 'square', 0.06, i * 0.1)),
  magic: () => { for (let i = 0; i < 12; i++) beep(800 + i * 120, 1200 + i * 120, 0.12, 'sine', 0.05, i * 0.09); },
};
// у каждого мира своя мелодия
const TUNES = {
  menu: [523, 659, 784, 659, 587, 698, 880, 698], monster: [220, 262, 330, 262, 196, 247, 294, 247],
  boss: [196, 233, 294, 233, 175, 220, 262, 220], meadow: [523, 587, 659, 784, 659, 587, 523, 440],
  castle: [440, 554, 659, 880, 659, 554, 494, 587], dogs: [392, 494, 587, 494, 440, 523, 659, 523],
  cats: [659, 784, 880, 784, 659, 587, 523, 587], angels: [784, 988, 1175, 988, 880, 1046, 1318, 1046],
  demons: [147, 175, 220, 175, 131, 165, 196, 165], unicorns: [698, 880, 1046, 1318, 1046, 880, 784, 880],
  judges: [349, 440, 523, 440, 392, 494, 587, 494], newyear: [659, 784, 880, 784, 659, 587, 523, 587], finale: [523, 659, 784, 1046, 784, 1046, 1318, 1568],
};
function music(dt, name) {
  if (!ac || !save.sound || !TUNES[name]) return;
  musicT -= dt; if (musicT > 0) return;
  musicT = name === 'menu' || name === 'angels' ? 0.28 : 0.22;
  const n = TUNES[name][musicStep++ % 8];
  beep(n, n, 0.18, 'triangle', 0.035); if (musicStep % 4 === 1) beep(n / 2, n / 2, 0.3, 'sine', 0.04);
}

// --- управление ---
const keys = {};
let pointers = new Map(), clicks = [];
addEventListener('keydown', e => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key) || e.code === 'Space') e.preventDefault();
  audio();
  if (!keys[e.code]) { keys[e.code] = true; if (scene && scene.key) scene.key(e.code); if (e.code === 'KeyM') { save.sound = !save.sound; persist(); say(save.sound ? 'Звук включён' : 'Звук выключен'); } }
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; pointers.clear(); });
function toGame(e) { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height }; }
cv.addEventListener('pointerdown', e => { audio(); cv.focus(); const p = toGame(e); pointers.set(e.pointerId, p); clicks.push(p); try { cv.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
cv.addEventListener('pointermove', e => { if (pointers.has(e.pointerId)) pointers.set(e.pointerId, toGame(e)); });
const lift = e => pointers.delete(e.pointerId);
cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
const inRect = (p, r) => p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3];
const touching = r => [...pointers.values()].some(p => inRect(p, r));
const clicked = r => clicks.some(p => inRect(p, r));

// --- сцены ---
let scene = null, sceneName = '', buttons = [], toast = null, T = 0;
const SCENES = {};
function go(name, arg) { sceneName = name; scene = SCENES[name]; pointers.clear(); if (scene.enter) scene.enter(arg); }

// --- рисование интерфейса в стиле картинок ---
function rr(x, y, w, h, r, fill, stroke, lw = 3, outline = true) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (outline) { ctx.lineWidth = lw + 6; ctx.strokeStyle = OUT; ctx.stroke(); }
  ctx.fillStyle = fill; ctx.fill(); if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
}
function text(s, x, y, size, color = '#ffffff', align = 'left', weight = 700, shadow = null) {
  ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (shadow) { ctx.fillStyle = shadow; ctx.fillText(s, x + 3, y + 3); }
  ctx.fillStyle = color; ctx.fillText(s, x, y);
}
function wrap(s, x, y, maxW, size, color = '#ffffff', align = 'left', lineH = 1.3, weight = 700) {
  ctx.font = `${weight} ${size}px ${FONT}`; const words = s.split(' '); let line = '', lines = [];
  for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t; }
  if (line) lines.push(line);
  lines.forEach((l, i) => text(l, x, y + i * size * lineH, size, color, align, weight));
  return lines.length;
}
const STYLES = { green: ['#2a9a48', '#ffffff', '#ffffff'], cream: ['#ffe9c4', '#f0a43a', OUT], pink: ['#e0559a', '#ffffff', '#ffffff'], purple: ['#6a4ad0', '#c9b0ff', '#ffffff'], grey: ['#8a86a8', '#c9c5e6', '#ffffff'] };
function button(label, x, y, w, h, act, kind = 'green', size = 26) {
  const hov = touching([x, y, w, h]);
  const st = STYLES[kind];
  rr(x, y + (hov ? 3 : 0), w, h, 14, st[0], st[1], 4);
  text(label, x + w / 2, y + h / 2 + (hov ? 3 : 0), size, st[2], 'center', 700, kind === 'cream' ? null : 'rgba(0,0,0,0.25)');
  buttons.push({ r: [x, y, w, h], act });
}
function hotspot(r, act) { buttons.push({ r, act }); }
function dim(a = 0.55) { ctx.fillStyle = `rgba(20, 14, 40, ${a})`; ctx.fillRect(0, 0, W, H); }
function panel(x, y, w, h, fill = 'rgba(36, 40, 92, 0.96)') { rr(x, y, w, h, 18, fill, '#a9b4f0', 4); }
function pressGlow(r, on) { if (on) { ctx.fillStyle = 'rgba(255, 255, 255, 0.28)'; ctx.beginPath(); ctx.roundRect(r[0], r[1], r[2], r[3], 14); ctx.fill(); } }
function say(s) { toast = { text: s, t: 2.8 }; }
function plaque(title, sub) {
  ctx.font = `700 34px ${FONT}`; const w = Math.max(360, ctx.measureText(title).width + 80);
  rr(640 - w / 2, 14, w, 70, 16, '#ff8cc6', '#ffffff', 5);
  text(title, 640, 50, 34, '#ffffff', 'center', 700, '#7a3fd0');
  if (sub) { ctx.font = `700 22px ${FONT}`; const sw = ctx.measureText(sub).width + 44; rr(640 - sw / 2, 78, sw, 40, 12, 'rgba(36, 40, 92, 0.96)', '#a9b4f0', 3); text(sub, 640, 98, 22, '#ffffff', 'center'); }
}
function backButton(act) { button('← Назад', 20, 18, 150, 54, act, 'purple', 24); }
function coinBadge(x = 1080, y = 18) {
  rr(x, y, 180, 54, 14, 'rgba(36, 40, 92, 0.96)', '#a9b4f0', 3);
  ctx.drawImage(ART.coin, x + 12, y + 11); text(String(save.coins), x + 100, y + 28, 28, '#ffffff', 'center');
  // маленькие монетки справа: есть ли серебряные, радужные и магические
  [['silver', ART.coinSilver], ['rainbow', ART.coinRainbow], ['magic', ART.coinMagic]].forEach(([k, im], i) => { if (save[k] > 0) ctx.drawImage(im, x + 150, y + 4 + i * 16, 16, 16); });
  hotspot([x, y, 180, 54], () => say('Золотые ' + save.coins + ' · Серебряные ' + save.silver + ' · Радужные ' + save.rainbow + ' · Магические ' + save.magic));
}
