// ===== Пиксельный мир — меню, карта, уровни, гардероб, магазины, коллекция, миры, финал =====
'use strict';
const WORLDS = [
  { id: 'monster', name: 'Мир монстров', sub: '10 уровней · 10 боссов', icon: () => bossSprite('demon', 2) },
  { id: 'meadow', name: 'Мир лугов', sub: 'Уютный городок', icon: () => npcSprite('bunny', 4).l },
  { id: 'castle', name: 'Мир замка', sub: 'Феи и башни', icon: () => npcSprite('fairy', 4).l },
  { id: 'dogs', name: 'Мир собак', sub: 'Парк и площадки', icon: () => npcSprite('dog', 4).l },
  { id: 'cats', name: 'Мир котиков', sub: 'Домики и игрушки', icon: () => npcSprite('cat', 4).l },
  { id: 'angels', name: 'Мир ангелов', sub: 'Река молока', icon: () => npcSprite('angel', 4).l },
  { id: 'demons', name: 'Мир демонов', sub: 'Тёмная река', icon: () => npcSprite('imp', 4).l },
  { id: 'unicorns', name: 'Мир единорогов', sub: 'Радужные сады', icon: () => npcSprite('unicorn', 4).l },
  { id: 'judges', name: 'Мир судей', sub: 'Суды и лес', icon: () => npcSprite('owl', 4).l },
];
const worldsOpen = () => save.worldsUnlocked || save.chapterDone || save.levels >= 10;
function darkBg(img = imgMenu, a = 0.74) { ctx.drawImage(img, 0, 0, W, H); dim(a); }

// ================== ГЛАВНОЕ МЕНЮ ==================
const MENUBTN = { goal: [16, 170, 294, 72], map: [1166, 143, 100, 91], inv: [1166, 241, 100, 89], wardrobe: [1166, 338, 100, 89], shop: [1166, 433, 100, 89], settings: [1166, 525, 100, 89], plus: [1216, 16, 50, 46], dUp: [84, 523, 70, 68], dLeft: [16, 586, 70, 70], dRight: [152, 586, 70, 70], dDown: [84, 649, 70, 68], jump: [1141, 616, 98, 98] };
let menuCol = null, settingsOpen = false, confirmReset = false;
function sampleColor(img, x, y, fb) { try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.drawImage(img, x, y, 1, 1, 0, 0, 1, 1); const d = g.getImageData(0, 0, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; } catch (e) { return fb; } }
SCENES.menu = {
  enter() { settingsOpen = false; confirmReset = false; if (!menuCol) menuCol = { lvl: sampleColor(imgMenu, 262, 41, '#3c3a78'), coinL: sampleColor(imgMenu, 240, 119, '#3c3a78'), coinR: sampleColor(imgMenu, 1205, 40, '#3c3a78'), hp: sampleColor(imgMenu, 193, 74, '#e0559a') }; },
  update(dt) { music(dt, 'menu'); },
  draw() {
    ctx.drawImage(imgMenu, 0, 0, W, H);
    const cover = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
    cover(228, 27, 22, 28, menuCol.lvl); text(String(Math.min(save.levels + 1, 10)), 230, 42, 26, '#ffffff');
    if (diff().hero !== 10) { cover(194, 64, 66, 20, menuCol.hp); text(diff().hero + ' / ' + diff().hero, 227, 74, 18, '#ffffff', 'center'); } // сердечки по выбранной сложности
    cover(160, 104, 60, 30, menuCol.coinL); text(String(save.coins), 166, 119, 26, '#ffffff');
    cover(1112, 20, 98, 40, menuCol.coinR); text(String(save.coins), 1161, 41, 30, '#ffffff', 'center');
    rr(22, 128, 90, 30, 10, '#ff8cc6', '#ffffff', 3); text(save.age + ' лет', 67, 143, 19, '#ffffff', 'center');
    if (save.fairy) { const fw = isSpirit() ? 140 : 70; rr(118, 128, fw, 30, 10, isSpirit() ? '#b8f0a0' : '#bff3ff', '#ffffff', 3); text(formName(), 118 + fw / 2, 143, 18, OUT, 'center'); }
    if (!settingsOpen) {
      const bob = Math.sin(T * 5) * 6;
      rr(318 + bob, 186, 236, 40, 12, '#ffffff', null, 3); text('Нажми, чтобы играть!', 436 + bob, 206, 17, OUT, 'center');
      ctx.fillStyle = OUT; ctx.beginPath(); ctx.moveTo(312 + bob, 206); ctx.lineTo(322 + bob, 198); ctx.lineTo(322 + bob, 214); ctx.fill();
      for (const r of Object.values(MENUBTN)) pressGlow(r, touching(r));
      hotspot(MENUBTN.goal, () => go('levels'));
      hotspot(MENUBTN.map, () => go('map'));
      hotspot(MENUBTN.inv, () => go('collection'));
      hotspot(MENUBTN.wardrobe, () => go('wardrobe'));
      hotspot(MENUBTN.shop, () => go('shop'));
      hotspot(MENUBTN.settings, () => { settingsOpen = true; });
      hotspot(MENUBTN.plus, () => say('Монеты собирай на уровнях и в мирах!'));
    } else {
      dim(0.55); panel(360, 66, 560, 610);
      text('Настройки', 640, 110, 36, '#ffffff', 'center', 700, OUT);
      if (!confirmReset) {
        text('Сложность', 640, 156, 22, '#ffd23f', 'center');
        ['easy', 'normal', 'hard'].forEach((k, i) => button(DIFFS[k].name, 390 + i * 170, 176, 160, 56, () => { if (save.difficulty !== k) { save.difficulty = k; persist(); SFX.magic(); say('Сложность: ' + DIFFS[k].name + '. Меняется со следующего уровня.'); } }, save.difficulty === k ? 'pink' : 'purple', 22));
        wrap(diff().note, 640, 258, 500, 18, '#d8d4ff', 'center', 1.25, 500);
        button(save.sound ? 'Звук: включён' : 'Звук: выключен', 460, 306, 360, 60, () => { save.sound = !save.sound; persist(); }, save.sound ? 'green' : 'grey');
        button('Начать главу заново', 460, 380, 360, 60, () => { confirmReset = true; }, 'cream');
        button('Смотреть вступление', 460, 454, 360, 60, () => { settingsOpen = false; go('intro'); }, 'pink');
        button('Закрыть', 460, 572, 360, 60, () => { settingsOpen = false; }, 'purple');
      } else {
        wrap('Начать заново? Уровни и возраст сбросятся, а монеты, одежда, коллекция и открытые миры останутся.', 640, 280, 400, 21, '#ffffff', 'center', 1.3, 500);
        button('Да, заново', 450, 420, 180, 60, () => { restartChapter(); confirmReset = false; settingsOpen = false; say('Глава начата заново. Тебе снова 8 лет!'); }, 'pink');
        button('Нет', 650, 420, 180, 60, () => { confirmReset = false; }, 'cream');
      }
    }
  },
  key(code) { if (code === 'Enter') go('levels'); if (code === 'Escape') settingsOpen = false; },
};

// ================== ВЫБОР УРОВНЯ ==================
const NODES = [[180, 580], [400, 580], [620, 580], [840, 580], [1060, 580], [1060, 360], [840, 360], [620, 360], [400, 360], [180, 360]];
const NODE_BOSS = ['demon', 'dino', 'slime', 'yeti', 'dragon', 'ghost', 'robot', 'kraken', 'witch', null];
SCENES.levels = {
  update(dt) { music(dt, 'monster'); },
  draw() {
    darkBg(imgLevel, 0.72);
    plaque('Мир монстров', 'Пройдено: ' + save.levels + ' из 10 · тебе ' + save.age + ' лет');
    backButton(() => go('menu')); coinBadge();
    ctx.strokeStyle = '#c9b0ff'; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); NODES.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
    NODES.forEach(([x, y], i) => {
      const n = i + 1, done = n <= save.levels, open = n <= save.levels + 1, cur = n === save.levels + 1;
      const r = 48 + (cur ? Math.sin(T * 5) * 3 : 0);
      ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, y, r + 6, 0, 6.28); ctx.fill();
      ctx.fillStyle = done ? '#ffd23f' : open ? '#ff8cc6' : '#4a4470'; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.28); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.stroke();
      if (NODE_BOSS[i]) { const s = bossSprite(NODE_BOSS[i], 2); ctx.globalAlpha = open ? 1 : 0.4; ctx.drawImage(s, x - s.width / 2, y - s.height / 2 - 4); ctx.globalAlpha = 1; }
      else { ctx.drawImage(ART.star, x - 22, y - 26); }
      rr(x - 22, y + 30, 44, 30, 8, '#ffffff', null, 2); text(String(n), x, y + 45, 22, OUT, 'center');
      if (!open) ctx.drawImage(ART.lock, x - 20, y - 22);
      if (done) ctx.drawImage(ART.starS, x + 26, y - 56);
      if (save.stars.includes(n)) { ctx.drawImage(ART.secret, x - 52, y - 62, 27, 27); }
      if (open) hotspot([x - 55, y - 55, 110, 120], () => startLevel(n));
    });
    text('Розовая звезда — секретная. Найди её на каждом уровне!', 640, 690, 19, '#ffe9c4', 'center', 500, OUT);
  },
  key(code) { if (code === 'Escape') go('menu'); if (code === 'Enter') startLevel(Math.min(save.levels + 1, 10)); },
};

// ================== КАРТА МИРОВ ==================
SCENES.map = {
  update(dt) { music(dt, 'menu'); },
  draw() {
    darkBg(); plaque('Карта миров', worldsOpen() ? 'Все миры открыты — путешествуй!' : 'Пройди 10 уровней Мира монстров, чтобы открыть все миры');
    backButton(() => go('menu')); coinBadge();
    WORLDS.forEach((w, i) => {
      const x = 64 + (i % 3) * 392, y = 134 + Math.floor(i / 3) * 158, open = i === 0 || worldsOpen();
      rr(x, y, 368, 146, 16, open ? 'rgba(74, 47, 138, 0.96)' : 'rgba(30, 28, 62, 0.92)', open ? '#ffd23f' : '#6a6498', 4);
      rr(x + 16, y + 16, 118, 118, 12, open ? '#ffe9c4' : '#2a2445', '#ffffff', 3);
      const ic = w.icon(); const sc = Math.min(100 / ic.width, 100 / ic.height, 1.6);
      ctx.globalAlpha = open ? 1 : 0.35; ctx.drawImage(ic, x + 75 - ic.width * sc / 2, y + 75 - ic.height * sc / 2, ic.width * sc, ic.height * sc); ctx.globalAlpha = 1;
      text(w.name, x + 150, y + 46, 25, '#ffffff'); text(w.sub, x + 150, y + 80, 19, '#d8d4ff', 'left', 500);
      if (open) { rr(x + 150, y + 100, 130, 36, 10, '#4ccf6a', '#ffffff', 3); text(i === 0 ? 'Играть' : 'Войти', x + 215, y + 118, 20, '#ffffff', 'center'); }
      else { ctx.drawImage(ART.lock, x + 150, y + 96); text('Закрыто', x + 200, y + 118, 20, '#ffd23f'); }
      hotspot([x, y, 368, 146], () => { if (i === 0) go('levels'); else if (open) go('world', w.id); else say('Сначала пройди все 10 уровней Мира монстров!'); });
    });
    button('Город и школа', 64, 616, 368, 70, () => go('city'), 'pink', 26);
    button('Праздники', 456, 616, 368, 70, () => go('holidays'), 'green', 26);
    button('Волшебные маркеры', 848, 616, 368, 70, () => go('studio'), 'purple', 26);
  },
  key(code) { if (code === 'Escape') go('menu'); },
};

// ================== ГАРДЕРОБ ==================
const HEAD_ITEMS = [['none', 'Ничего', 0], ['crown', 'Корона', 0], ['bow', 'Бантик', 10], ['ears', 'Ушки', 25], ['wreath', 'Венок', 30], ['candy', 'Ободок с конфетами', 25], ['cap', 'Кепка', 0]];
SCENES.wardrobe = {
  update(dt) { music(dt, 'castle'); },
  draw() {
    darkBg(); plaque('Гардероб', isBoy() ? 'Создай своего героя' : 'Создай свою героиню'); backButton(() => { if (ROOM_BACK) { const r = ROOM_BACK; ROOM_BACK = null; go('room', r); } else go('menu'); }); coinBadge();
    button('Туалетный столик', 180, 18, 250, 54, () => go('beauty', 'wardrobe'), 'pink', 22);
    panel(40, 140, 380, 540);
    rr(80, 170, 300, 400, 150, '#cfeaff', '#ffd23f', 8);
    drawWings(230, 540 - 190 * 1.5, save.look, save.fairy, 1.5);
    const f = girl(save.look, 'idle', false, save.fairy).r; ctx.drawImage(f, 230 - 12.5 * GPX * 1.5 - 4, 540 - 190 * 1.5, f.width * 1.5, f.height * 1.5);
    rr(110, 600, 240, 44, 12, '#ff8cc6', '#ffffff', 3); text('Возраст: ' + save.age + ' лет' + (save.fairy ? ' · ' + formName() : ''), 230, 622, 21, '#ffffff', 'center');
    panel(450, 140, 790, 540);
    const L0 = save.look; let y = 168;
    const row = (label, items, cur, set) => {
      text(label, 474, y + 22, 22, '#ffffff'); let x = 650;
      items.forEach((it, i) => {
        const sel = cur === i; const w = it.w || 46;
        if (x + w > 1222) { x = 650; y += 52; }
        if (it.color) { rr(x, y, w, 46, 10, it.color, sel ? '#ff8cc6' : '#ffffff', sel ? 6 : 3); }
        else { rr(x, y, w, 46, 10, sel ? '#ff8cc6' : it.locked ? '#4a4470' : '#ffe9c4', sel ? '#ffffff' : '#f0a43a', 3); text(it.label, x + w / 2 - (it.locked ? 10 : 0), y + 23, 18, sel ? '#ffffff' : it.locked ? '#c9c5e6' : OUT, 'center'); if (it.locked) { ctx.drawImage(ART.coinS, x + w - 30, y + 11); } }
        hotspot([x, y, w, 46], () => set(i, it)); x += w + 10;
      });
      y += 56;
    };
    row('Герой', [{ label: 'Девочка', w: 130 }, { label: 'Мальчик', w: 130 }], isBoy() ? 1 : 0, i => { const boy = !!i; if (boy === isBoy()) return; L0.gender = boy ? 'boy' : 'girl'; if (boy && L0.head === 'crown') L0.head = 'cap'; if (boy && L0.skirt === 0) L0.skirt = 2; if (!boy && L0.head === 'cap') L0.head = 'crown'; persist(); SFX.magic(); say(boy ? 'Теперь ты играешь за мальчика!' : 'Теперь ты играешь за девочку!'); });
    { const jb = L0.born === 'judges'; button(jb ? 'Родина: Мир судей' : 'Родина: обычный мир', 932, 168, 290, 46, () => { L0.born = jb ? 'home' : 'judges'; persist(); SFX.magic(); say(L0.born === 'judges' ? (isBoy() ? 'Родился' : 'Родилась') + ' в Мире судей — в 18 лет всё наоборот: ' + (isBoy() ? 'мальчик станет феей!' : 'девочка станет лесным духом!') : 'Обычный мир: ' + (isBoy() ? 'в 18 лет мальчик станет лесным духом.' : 'в 18 лет девочка станет феей.')); }, jb ? 'purple' : 'cream', 18); }
    if (!isBoy()) row('Причёска', [{ label: 'Длинная', w: 120 }, { label: 'Короткая', w: 120 }], L0.style === 'short' ? 1 : 0, i => { L0.style = i ? 'short' : 'long'; persist(); SFX.click(); });
    row('Цвет волос', HAIRS.map(h => ({ color: h[0] })), L0.hair, i => { L0.hair = i; persist(); SFX.click(); });
    row(isBoy() ? 'Футболка' : 'Кофточка', TOPS.map(t => ({ color: t[0] })), L0.top, i => { L0.top = i; persist(); SFX.click(); });
    row(isBoy() ? 'Брюки' : 'Юбка', SKIRTS.map(t => ({ color: t[0] })), L0.skirt, i => { L0.skirt = i; persist(); SFX.click(); });
    row('Обувь', SHOES.map(t => ({ color: t[0] })), L0.shoes, i => { L0.shoes = i; persist(); SFX.click(); });
    row('На голове', HEAD_ITEMS.map(([id, label]) => ({ id, label, w: id === 'candy' ? 214 : 104, locked: !save.owned.includes(id) && id !== 'none' })), HEAD_ITEMS.findIndex(h => h[0] === L0.head), (i, it) => {
      if (it.locked) { say(it.label + ' продаётся в магазине Wildberries!'); return; } L0.head = it.id; persist(); SFX.click(); });
    const hasWings = save.owned.includes('wings') || save.fairy;
    row('Крылышки', [{ label: 'Нет', w: 100 }, { label: 'Есть', w: 100, locked: !hasWings }], L0.wings ? 1 : 0, (i, it) => { if (it.locked) { say('Крылышки феи продаются в Wildberries!'); return; } L0.wings = !!i; persist(); SFX.click(); });
  },
  key(code) { if (code === 'Escape') { if (ROOM_BACK) { const r = ROOM_BACK; ROOM_BACK = null; go('room', r); } else go('menu'); } },
};

// ================== МАГАЗИНЫ: WILDBERRIES И OZON ==================
const SHOP = {
  wb: { name: 'Wildberries', color: '#a020a8', light: '#ff5ccf', items: [
    { id: 'bow', name: 'Бантик', price: 10, kind: 'wear', draw: (x, y) => girlHead('bow', x, y) },
    { id: 'ears', name: 'Кошачьи ушки', price: 25, kind: 'wear', draw: (x, y) => girlHead('ears', x, y) },
    { id: 'wreath', name: 'Венок из цветов', price: 30, kind: 'wear', draw: (x, y) => girlHead('wreath', x, y) },
    { id: 'candy', name: 'Ободок с конфетами', price: 25, kind: 'wear', gift: 'candyband', draw: (x, y) => ctx.drawImage(giftSprite('candyband', 6), x, y + 20) },
    { id: 'wings', name: 'Крылышки феи', price: 60, kind: 'wear', draw: (x, y) => ctx.drawImage(sprite(WINGS, { K: OUT, A: '#bff3ff', a: '#ffc2e0' }, 4), x, y + 10) },
    { id: 'dress', name: 'Праздничное платье', price: 30, kind: 'gift', draw: (x, y) => ctx.drawImage(giftSprite('dress', 6), x + 4, y) },
  ] },
  ozon: { name: 'Ozon', color: '#1a5ad6', light: '#5ab8ff', items: [
    { id: 'pop', name: 'Коробочка Pop', price: 15, kind: 'pop', draw: (x, y) => giftBox(x + 6, y, 64, '#ff5c9a') },
    { id: 'snowman', name: 'Фигурка снеговика', price: 20, kind: 'gift', draw: (x, y) => ctx.drawImage(giftSprite('snowman', 6), x + 4, y) },
    { id: 'airan', name: 'Фигурка айрана', price: 20, kind: 'gift', draw: (x, y) => ctx.drawImage(giftSprite('airan', 6), x + 4, y + 4) },
    { id: 'flag', name: 'Флаг Казахстана', price: 15, kind: 'gift', draw: (x, y) => ctx.drawImage(giftSprite('flag', 6), x + 4, y + 4) },
    { id: 'bmw', name: 'Игрушечная BMW', price: 40, kind: 'gift', draw: (x, y) => ctx.drawImage(giftSprite('bmw', 5), x, y + 16) },
  ] },
};
function girlHead(head, x, y) { const f = girl({ ...save.look, head }, 'idle', false, false).r; ctx.drawImage(f, 0, 0, 26 * GPX, 22 * GPX, x, y, 78, 66); }
let shopTab = 'wb', reveal = null;
function owns(it) { return it.kind === 'wear' ? save.owned.includes(it.id) : it.kind === 'gift' ? save.gifts.includes(it.id) : false; }
function buy(it) {
  if (owns(it)) { say('Это у тебя уже есть!'); return; }
  if (save.coins < it.price) { say('Не хватает монет. Собирай их на уровнях!'); return; }
  if (it.kind === 'pop') {
    const left = POP_LIST.filter(([id]) => !save.figures.includes(id));
    if (!left.length) { say('У тебя уже вся коллекция Pop!'); return; }
    const [id, name] = pick(left); save.coins -= it.price; save.figures.push(id); persist(); SFX.buy();
    reveal = { t: 0, draw: (x, y) => ctx.drawImage(popFigure(id, 8), x - 56, y - 64), name: 'Фигурка «' + name + '»!', col: '#ff5c9a' }; return;
  }
  save.coins -= it.price;
  if (it.kind === 'wear') { save.owned.push(it.id); if (it.gift && !save.gifts.includes(it.gift)) save.gifts.push(it.gift); }
  else save.gifts.push(it.id);
  persist(); SFX.buy();
  reveal = { t: 0, draw: (x, y) => it.draw(x - 40, y - 40), name: it.name + '!', col: SHOP[shopTab].light };
}
SCENES.shop = {
  enter() { reveal = null; },
  update(dt) { music(dt, 'meadow'); if (reveal) reveal.t += dt; },
  draw() {
    darkBg(); plaque('Магазины', 'Трать монеты на подарки и наряды'); backButton(() => go('menu')); coinBadge();
    ['wb', 'ozon'].forEach((k, i) => { const s = SHOP[k], x = 360 + i * 290; rr(x, 140, 270, 60, 14, shopTab === k ? s.color : 'rgba(36,40,92,0.9)', shopTab === k ? '#ffffff' : s.light, 4); text(s.name, x + 135, 170, 28, '#ffffff', 'center'); hotspot([x, 140, 270, 60], () => { shopTab = k; SFX.click(); }); });
    const s = SHOP[shopTab];
    s.items.forEach((it, i) => {
      const x = 70 + (i % 3) * 386, y = 222 + Math.floor(i / 3) * 230;
      rr(x, y, 366, 210, 16, 'rgba(36, 40, 92, 0.95)', s.light, 4);
      rr(x + 16, y + 16, 110, 110, 12, '#ffe9c4', '#ffffff', 3); it.draw(x + 32, y + 30);
      wrap(it.name, x + 142, y + 40, 210, 22, '#ffffff', 'left', 1.2);
      ctx.drawImage(ART.coinS, x + 142, y + 92); text(String(it.price), x + 176, y + 104, 24, '#ffd23f');
      if (owns(it)) { rr(x + 142, y + 140, 200, 50, 12, '#4a4470', '#c9c5e6', 3); text('Уже есть', x + 242, y + 165, 22, '#ffffff', 'center'); }
      else button('Купить', x + 142, y + 140, 200, 50, () => buy(it), save.coins >= it.price ? 'green' : 'grey', 22);
    });
    text('Подарок приходит в упаковке и появляется в инвентаре.', 640, 700, 18, '#ffe9c4', 'center', 500, OUT);
    if (reveal) {
      buttons = [];
      dim(0.6); panel(430, 170, 420, 380);
      if (reveal.t < 1.2) { const sh = Math.sin(reveal.t * 40) * 6 * (reveal.t > 0.5 ? 1 : 0.3); giftBox(580 + sh, 280, 120, reveal.col); text('Открываем подарок…', 640, 470, 24, '#ffffff', 'center'); }
      else { reveal.draw(640, 330); text(reveal.name, 640, 450, 26, '#ffd23f', 'center', 700, OUT); button('Ура!', 540, 480, 200, 56, () => { reveal = null; }, 'pink'); }
    }
  },
  key(code) { if (code === 'Escape') { if (reveal) reveal = null; else go('menu'); } },
};

// ================== КОЛЛЕКЦИЯ (ИНВЕНТАРЬ) ==================
let colTab = 0, giftHol = 0;
SCENES.collection = {
  update(dt) { music(dt, 'menu'); },
  draw() {
    darkBg(); plaque('Инвентарь', 'Твои вещи и коллекции'); backButton(() => go('menu')); coinBadge();
    ['Одежда', 'Фигурки Pop', 'Подарки', 'Звёзды', 'Рисунки', 'Уход', 'Монеты'].forEach((t, i) => { const x = 64 + i * 165; rr(x, 140, 155, 54, 12, colTab === i ? '#ff8cc6' : 'rgba(36,40,92,0.9)', '#ffffff', 3); text(t, x + 77, 167, 20, '#ffffff', 'center'); hotspot([x, 140, 155, 54], () => { colTab = i; SFX.click(); }); });
    panel(60, 214, 1160, 470);
    const small = colTab === 2 || colTab === 4, cols = small ? 6 : 5, cw = small ? 180 : 204, ch = small ? 196 : 196, gx = small ? 12 : 22;
    const cell = (i, n, drawIt, label, have) => { const x = (small ? 76 : 90) + (i % cols) * (cw + gx), y = (small ? 228 : 236) + Math.floor(i / cols) * (small ? 208 : 220); rr(x, y, cw, ch, 14, have ? '#ffe9c4' : '#2a2445', have ? '#f0a43a' : '#6a6498', 3); if (have) drawIt(x + cw / 2 - 42, y + 20); else text('?', x + cw / 2, y + 80, 64, '#6a6498', 'center'); wrap(have ? label : '???', x + cw / 2, y + 150, cw - 14, 17, have ? OUT : '#8a86a8', 'center', 1.15); };
    if (colTab === 0) { const wear = HEAD_ITEMS.filter(h => h[0] !== 'none').map(([id, label]) => [id, label]).concat([['wings', 'Крылышки феи']]); wear.forEach(([id, label], i) => cell(i, 0, (x, y) => id === 'wings' ? ctx.drawImage(sprite(WINGS, { K: OUT, A: '#bff3ff', a: '#ffc2e0' }, 5), x - 2, y + 20) : id === 'candy' ? ctx.drawImage(giftSprite('candyband', 7), x - 2, y + 30) : girlHead(id, x - 4, y + 10), label, save.owned.includes(id) || (id === 'wings' && save.fairy))); }
    if (colTab === 1) { POP_LIST.forEach(([id, label], i) => cell(i, 0, (x, y) => ctx.drawImage(popFigure(id, 6), x - 4, y), label, save.figures.includes(id))); text('Собрано ' + save.figures.length + ' из ' + POP_LIST.length + '. Коробочки Pop продаются в Ozon.', 640, 660, 19, '#d8d4ff', 'center', 500); }
    if (colTab === 2) {
      HOLIDAYS.forEach((h, i) => { const x = 76 + i * 190, on = giftHol === i; rr(x, 226, 180, 44, 10, on ? h.col : 'rgba(30,26,70,0.95)', on ? '#ffffff' : '#6a6498', 3); text(h.name, x + 90, 248, 18, '#ffffff', 'center'); hotspot([x, 226, 180, 44], () => { giftHol = i; }); });
      const hs = HOLIDAYS[giftHol], list = GIFTS.filter(g => g[2] === hs.label);
      list.forEach(([id, label], i) => { const x = 76 + i * 228, y = 290, have = save.gifts.includes(id); rr(x, y, 212, 250, 14, have ? '#ffe9c4' : '#2a2445', have ? '#f0a43a' : '#6a6498', 3); if (have) { const s = giftSprite(id, 8); ctx.drawImage(s, x + 106 - s.width / 2, y + 90 - s.height / 2); } else text('?', x + 106, y + 90, 64, '#6a6498', 'center'); wrap(have ? label : '???', x + 106, y + 196, 196, 19, have ? OUT : '#8a86a8', 'center', 1.15); });
      text('Собрано ' + list.filter(g => save.gifts.includes(g[0])).length + ' из ' + list.length + '. Ищи подарки на праздничных улицах: Карта → Праздники', 640, 600, 19, '#d8d4ff', 'center', 500);
    }
    if (colTab === 3) { for (let i = 0; i < 10; i++) { const x = 110 + (i % 5) * 220, y = 250 + Math.floor(i / 5) * 200; ctx.drawImage(save.stars.includes(i + 1) ? ART.secret : ART.starGrey, x + 60, y + 20, 90, 90); text('Уровень ' + (i + 1), x + 105, y + 140, 22, '#ffffff', 'center'); } text('Найдено секретных звёзд: ' + save.stars.length + ' из 10', 640, 660, 20, '#ffd23f', 'center'); }
    if (colTab === 4) { save.drawings.forEach((d, i) => cell(i, 0, (x, y) => { const s = mkSprite(d.g, 100, !!d.kind); if (s) ctx.drawImage(s.r, Math.round(x + 42 - s.r.width / 2), Math.round(y + 58 - s.r.height / 2)); }, d.kind ? d.name + ' (ожил)' : 'Рисунок', true)); if (!save.drawings.length) text('Рисунков пока нет. Нарисуй их волшебными маркерами!', 640, 420, 24, '#ffffff', 'center'); button('Открыть альбом', 980, 636, 220, 44, () => go('studio', 'album'), 'purple', 20); }
    if (colTab === 5) { CARE.forEach((c, i) => { const own = save.owned.includes('c_' + c[0]), v = careVar(c); cell(i, 0, (x, y) => { const im = careIcon(c, v, 7); ctx.drawImage(im, Math.round(x + 42 - im.width / 2), Math.round(y + 58 - im.height / 2)); }, c[1] + ' · ' + c[4][v][0], own); }); text('Средства ухода продаются у туалетного столика: дома и в «Спа и красота».', 640, 660, 19, '#d8d4ff', 'center', 500); }
    if (colTab === 6) COIN_KINDS.forEach(([k, name, img, where], i) => { const x = 80 + (i % 2) * 570, y = 232 + Math.floor(i / 2) * 222; rr(x, y, 550, 206, 16, '#ffe9c4', '#f0a43a', 3); ctx.drawImage(img(), x + 24, y + 40, 112, 112); text(name, x + 160, y + 52, 26, OUT); text(String(save[k]), x + 160, y + 102, 42, '#7a3fd0', 'left', 700); wrap(where, x + 160, y + 150, 370, 17, '#5a4a7a', 'left', 1.2, 700); });
  },
  key(code) { if (code === 'Escape') go('menu'); },
};

// ================== МИРЫ ДЛЯ ПУТЕШЕСТВИЙ ==================
const WORLD_BG = {
  meadow: P => { P.bands([[40, '#4f97f2'], [40, '#64aaf6'], [100, '#7dbcf8']]); P.circle(280, 24, 12, '#ffe066'); P.cloud(50, 26, 8); P.cloud(170, 34, 7);
    P.hills(110, 5, 14, '#7cc99c', '#8ad8a8'); P.hills(128, 3, 9, '#5cc864', '#7ad86e');
    P.house(20, 147, 34, 26, '#ffe9c4', '#ff6f91'); P.rect(58, 141, 16, 6, '#5ab8ff'); P.rect(58, 141, 16, 1, '#bfe3ff');
    P.house(100, 147, 40, 34, '#c890ff', '#7a3fd0'); P.house(160, 147, 40, 34, '#5ab8ff', '#1a5ad6');
    P.house(240, 147, 30, 24, '#ffd6a0', '#4ccf6a'); P.rect(274, 141, 16, 6, '#5ab8ff'); P.tree(300, 147, 8, ['#2a7a44', '#3a9a58', '#62c870']);
    P.ground('#7ad86e', '#5cc864', '#c9b89a', '#b8a888'); for (let x = 0; x < 320; x += 12) P.rect(x, 162, 6, 1, '#ffffff'); P.flowers(0, 320, 150, 156, 30, ['#ff8cc6', '#ffffff', '#ffe066']); },
  castle: P => { P.bands([[40, '#ff9ed0'], [40, '#ffb8dc'], [100, '#ffd0e8']]); P.cloud(40, 30, 8, '#ffffff', '#ffe0f0'); P.cloud(260, 24, 9, '#ffffff', '#ffe0f0');
    for (const [x, w, t] of [[110, 20, 50], [140, 40, 30], [190, 20, 50]]) { P.rect(x, t, w, 147 - t, '#f4eaff'); P.rect(x, t, 3, 147 - t, '#dccaf7'); P.tri(x + w / 2, t - 26, t, w / 2 + 3, '#a68af0', '#5a3cc4', '#7f5ce0'); }
    P.circle(160, 100, 8, '#ff7ab6'); P.rect(152, 110, 16, 37, '#ffd34f'); P.rect(155, 113, 10, 34, '#e3c8ff');
    for (const x of [30, 70, 250, 290]) P.tree(x, 147, 9, ['#2a7a44', '#3a9a58', '#62c870']);
    P.ground('#7ad86e', '#5cc864', '#8a7ab8', '#6f619c'); P.flowers(0, 320, 150, 158, 40, ['#ff8cc6', '#ffffff', '#c89aff']); },
  dogs: P => { P.bands([[40, '#5ab8ff'], [40, '#7ac8ff'], [100, '#a0dcff']]); P.circle(50, 26, 10, '#ffe066'); P.cloud(200, 28, 8);
    P.hills(122, 4, 12, '#6ad66a', '#8ae08a'); P.rect(0, 136, 320, 2, '#c98a4a'); for (let x = 0; x < 320; x += 10) P.rect(x, 130, 2, 17, '#c98a4a');
    for (const x of [30, 140, 250]) { P.rect(x, 127, 30, 20, '#e8642c'); P.tri(x + 15, 112, 127, 18, '#c43a3a', '#c43a3a'); P.ellipse(x + 15, 140, 7, 7, '#2a1f3e'); }
    P.rect(200, 110, 4, 37, '#ffd23f'); P.rect(200, 110, 30, 4, '#ffd23f'); for (let i = 0; i < 30; i++) P.rect(204 + i, 114 + i, 3, 2, '#ff5c9a');
    P.ground('#7ad86e', '#5cc864', '#8a6a4a', '#6a4a2a'); P.flowers(0, 320, 150, 156, 20, ['#ffffff', '#ffe066']); },
  cats: P => { P.bands([[60, '#ffd6e8'], [60, '#ffe4ef'], [60, '#fff0f6']]); for (let x = 0; x < 320; x += 20) for (let y = 10; y < 120; y += 20) P.rect(x + (y % 40 ? 10 : 0), y, 2, 2, '#ffb0d0');
    P.rect(0, 120, 320, 27, '#ffe9c4'); P.rect(0, 120, 320, 2, '#e0a866');
    for (const x of [30, 200]) { P.rect(x, 100, 40, 47, '#c890ff'); P.tri(x + 20, 84, 100, 24, '#7a3fd0', '#7a3fd0'); P.ellipse(x + 20, 132, 9, 12, '#4a2a6a'); }
    for (const x of [120, 280]) { P.rect(x, 90, 6, 57, '#d9b48a'); for (let y = 92; y < 145; y += 4) P.rect(x, y, 6, 1, '#a8845a'); P.rect(x - 8, 88, 22, 5, '#ff8cc6'); }
    for (const [x, c] of [[90, '#ff5c9a'], [160, '#5ab8ff'], [250, '#ffd23f']]) { P.circle(x, 142, 4, c); P.rect(x + 3, 144, 8, 1, c); }
    P.ground('#ff8cc6', '#ffb0d0', '#c890a8', '#b8809a'); },
  angels: P => { P.bands([[60, '#fff8e0'], [60, '#fffaf0'], [60, '#ffffff']]); P.circle(160, 30, 20, '#fff0a0'); P.circle(160, 30, 15, '#ffffff');
    for (const [x, y, s] of [[40, 40, 10], [280, 50, 11], [100, 80, 8], [220, 90, 9]]) P.cloud(x, y, s, '#ffffff', '#fff0c8');
    for (const x of [30, 90, 230, 290]) { P.rect(x, 80, 10, 67, '#ffe9a0'); P.rect(x + 2, 80, 2, 67, '#fff6d0'); P.rect(x - 3, 76, 16, 5, '#ffd23f'); P.rect(x - 3, 145, 16, 3, '#ffd23f'); }
    P.rect(0, 147, 320, 33, '#ffffff'); P.rect(0, 147, 320, 1, '#ffd23f'); P.rect(0, 160, 320, 10, '#fffdf4'); for (let x = 0; x < 320; x += 8) P.rect(x, 164, 4, 1, '#f0e8d0'); P.flowers(0, 320, 150, 158, 20, ['#ffd23f', '#ffc2e0']); },
  demons: P => { P.bands([[40, '#2a0a1a'], [40, '#3a1024'], [100, '#4a1630']]); P.stars(20, 60, ['#ff7a9a', '#ffb0c0']); P.circle(260, 30, 14, '#ff5c7a');
    for (const [x, w, h] of [[20, 40, 60], [80, 30, 80], [200, 46, 70], [270, 36, 55]]) { P.rect(x, 147 - h, w, h, '#2a1020'); P.tri(x + w / 2, 147 - h - 16, 147 - h, w / 2, '#1a0814', '#1a0814'); for (let y = 147 - h + 6; y < 140; y += 12) P.rect(x + 6, y, 4, 5, '#ff7a2a'); }
    for (const x of [140, 170, 310]) { P.rect(x, 120, 2, 27, '#5a1a6a'); P.circle(x + 1, 118, 4, '#c040ff'); P.circle(x + 1, 118, 2, '#ffb0ff'); }
    P.ground('#6a1a3a', '#4a1030', '#1a0610', '#2a0a18'); P.rect(0, 162, 320, 8, '#2a0a3a'); for (let x = 0; x < 320; x += 9) P.rect(x, 165, 4, 1, '#6a2a8a'); },
  unicorns: P => { P.bands([[40, '#c8b0ff'], [40, '#ffc2e0'], [100, '#ffe0f0']]); const rb = ['#ff5a6a', '#ffa14a', '#ffe066', '#6ad66a', '#5ab8ff', '#7a7aff', '#c07aff'];
    for (let y = 0; y < 147; y++) for (let x = 0; x < 320; x++) { const d = Math.hypot(x - 160, y - 150); const k = Math.floor((110 - d) / 3); if (k >= 0 && k < 7) P.px(x, y, rb[k]); }
    P.cloud(40, 30, 9, '#ffffff', '#ffe0f0'); P.cloud(280, 36, 9, '#ffffff', '#ffe0f0');
    for (const [x, c] of [[20, '#ff8cc6'], [250, '#c890ff']]) { P.rect(x, 110, 40, 37, c); P.tri(x + 20, 92, 110, 24, '#ffffff', '#ffe0f0'); P.ellipse(x + 20, 134, 6, 10, '#ffffff'); }
    P.ground('#ffb0d8', '#ff8cc6', '#c8a0e8', '#b090d8'); P.flowers(0, 320, 149, 158, 40, ['#ffffff', '#ffe066', '#5ab8ff']); },
  judges: P => { P.bands([[40, '#3a5a8a'], [40, '#4a6a9a'], [100, '#5a7aaa']]); P.stars(20, 50);
    for (const x of [10, 40, 270, 300]) P.pine(x, 147, 60, '#1f5a3e', '#2f7a4e');
    P.rect(90, 60, 140, 87, '#e8e0d0'); P.tri(160, 30, 60, 78, '#c8c0b0', '#a8a090', '#d8d0c0'); for (let x = 100; x < 225; x += 20) { P.rect(x, 66, 8, 81, '#ffffff'); P.rect(x + 6, 66, 2, 81, '#d8d0c0'); }
    P.rect(150, 40, 20, 2, '#ffd23f'); P.rect(159, 34, 2, 16, '#ffd23f'); P.rect(148, 42, 6, 4, '#ffd23f'); P.rect(166, 42, 6, 4, '#ffd23f');
    P.ground('#6ad67a', '#3f9a5a', '#7a6a5a', '#5a4a3a'); P.rect(130, 147, 60, 33, '#c9b89a'); P.flowers(0, 120, 150, 158, 14, ['#ffffff', '#c890ff']); },
};
const WORLD_NPC = {
  meadow: [['bunny', 260, 'Привет! Добро пожаловать в городок!'], ['cat2', 900, 'Мур! Тут магазины Wildberries и Ozon!'], ['butterfly', 1100, 'Порх-порх!']],
  castle: [['fairy', 300, 'Я фея этого замка!'], ['fairy', 950, 'В замке много волшебных комнат!'], ['worm', 1100, 'Я пушистый червячок!']],
  dogs: [['dog', 280, 'Гав! Поиграем?'], ['dog2', 700, 'Гав-гав! Я далматинец!'], ['dog', 1050, 'Брось мне мячик!']],
  cats: [['cat', 280, 'Мяу! Погладь меня!'], ['cat2', 650, 'Мур-мур!'], ['cat', 1050, 'Мяу! Я люблю клубочки!']],
  angels: [['angel', 300, 'Здравствуй! Тут течёт молочная река.'], ['angel', 900, 'Ангелы носят белое!'], ['butterfly', 1100, 'Порх!']],
  demons: [['imp', 320, 'Хи-хи! Я добрый демонёнок!'], ['imp', 900, 'Смотри, какая тёмная река!']],
  unicorns: [['unicorn', 320, 'Иго-го! Радуга — моя!'], ['unicorn', 950, 'Иго-го! У меня розовый хвостик!']],
  judges: [['owl', 320, 'Угу! Кто родился в Мире судей — у того всё наоборот!'], ['fairy', 950, 'В 18 лет девочки — феи, а мальчики — лесные духи!'], ['bunny', 1100, 'Лесной дух где-то рядом…']],
};
let WS = null;
SCENES.world = {
  enter(id) {
    const w = WORLDS.find(x => x.id === id);
    if (!bgCache['w_' + id]) bgCache['w_' + id] = makeBg(WORLD_BG[id]);
    WS = { id, w, P: { x: 120, y: FLOOR, vy: 0, face: 1, ground: true, walk: 0 }, npcs: WORLD_NPC[id].map(([sid, x, say]) => ({ sid, x, home: x, say, face: -1, t: Math.random() * 6, hearts: 0, bubble: 0 })),
      coins: [200, 380, 520, 680, 820, 980, 1120].map((x, i) => ({ x, y: i % 2 ? 470 : 540 })), got: 0 };
  },
  update(dt) {
    const P = WS.P; music(dt, WS.id);
    const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
    const jump = keys.ArrowUp || keys.KeyW || touching(PAD.up) || touching(PAD.jump);
    const vx = (right ? 1 : 0) - (left ? 1 : 0); if (vx) P.face = vx; P.x = clamp(P.x + vx * 320 * dt, 50, 1230); if (vx) P.walk += dt * 9;
    if (jump && P.ground) { P.vy = -950; P.ground = false; SFX.jump(); }
    P.vy += 2300 * dt; P.y += P.vy * dt; if (P.y >= FLOOR) { P.y = FLOOR; P.vy = 0; P.ground = true; }
    P.vx = vx;
    for (const n of WS.npcs) { n.t += dt; n.x = n.home + Math.sin(n.t * 0.6) * 60; n.face = Math.cos(n.t * 0.6) > 0 ? 1 : -1; n.bubble -= dt; n.hearts -= dt; }
    for (const c of WS.coins) if (!c.got && Math.abs(c.x - P.x) < 50 && c.y > P.y - 190 && c.y < P.y + 10) { c.got = true; WS.got++; addCoins(1); persist(); SFX.coin(); }
  },
  draw() {
    const P = WS.P;
    ctx.drawImage(bgCache['w_' + WS.id], 0, 0, W, H);
    if (WS.id === 'meadow') { rr(398, 410, 164, 40, 8, '#a020a8', '#ffffff', 3); text('Wildberries', 480, 430, 20, '#ffffff', 'center'); rr(638, 410, 164, 40, 8, '#1a5ad6', '#ffffff', 3); text('Ozon', 720, 430, 22, '#ffffff', 'center'); hotspot([398, 400, 404, 190], () => go('shop')); }
    if (WS.id === 'judges') { rr(510, 110, 260, 40, 8, '#ffe9c4', '#c9b89a', 3); text('Суд Мира судей', 640, 130, 20, OUT, 'center'); }
    if (WS.id === 'angels') text('Молочная река', 640, 668, 18, '#c8b070', 'center', 700);
    if (WS.id === 'demons') text('Тёмная река', 640, 668, 18, '#c040ff', 'center', 700);
    for (const c of WS.coins) if (!c.got) ctx.drawImage(ART.coin, c.x - 16, c.y - 16 + Math.sin(T * 3 + c.x) * 5);
    for (const n of WS.npcs) {
      const s = npcSprite(n.sid, n.sid === 'butterfly' ? 5 : 7), img = n.face > 0 ? s.r : s.l, fly = n.sid === 'butterfly' || n.sid === 'fairy' || n.sid === 'angel';
      const y = fly ? FLOOR - img.height - 120 + Math.sin(n.t * 2) * 20 : FLOOR - img.height;
      ctx.drawImage(img, n.x - img.width / 2, y);
      if (n.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, n.x - 30 + i * 22, y - 30 - (1.5 - n.hearts) * 40 - i * 6);
      if (n.bubble > 0) { ctx.font = `700 20px ${FONT}`; const tw = ctx.measureText(n.say).width + 30; rr(n.x - tw / 2, y - 76, tw, 44, 12, '#ffffff', null, 3); text(n.say, n.x, y - 54, 20, OUT, 'center'); }
      hotspot([n.x - img.width / 2 - 10, y - 10, img.width + 20, img.height + 20], () => petNpc(n));
    }
    const legs = !P.ground ? 'jump' : P.vx ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    drawGirl(P.x, P.y, P.face, legs, false, save.look, save.fairy, false);
    drawBuddy(P);
    backButton(() => go('map')); coinBadge();
    plaque(WS.w.name, 'Подойди к жителю и нажми на него или на пробел');
    controls(true);
    const Lb = PAD.laser; rr(Lb[0], Lb[1], Lb[2], Lb[3], 16, 'rgba(255, 140, 198, 0.95)', '#ffffff', 4); ctx.drawImage(ART.heartBig, Lb[0] + 36, Lb[1] + 36); hotspot(Lb, () => petNearest());
    for (const k of ['left', 'right', 'up', 'jump', 'laser']) pressGlow(PAD[k], touching(PAD[k]));
  },
  key(code) { if (code === 'Escape') go('map'); if (code === 'Space' || code === 'Enter') petNearest(); },
};
function petNpc(n) { n.hearts = 1.5; n.bubble = 2.5; SFX.pet(); }
function petNearest() {
  let best = null, d = 1e9; for (const n of WS.npcs) { const dd = Math.abs(n.x - WS.P.x); if (dd < d) { d = dd; best = n; } }
  if (best && d < 220) petNpc(best); else if (WS.id === 'meadow' && WS.P.x > 380 && WS.P.x < 820) go('shop'); else say('Подойди поближе к жителю!');
}

// ================== ФИНАЛ ПЕРВОЙ ГЛАВЫ ==================
let FIN = null;
SCENES.finale = {
  enter() { FIN = { t: 0, phase: 0, x: 80, parts: [] }; save.chapterDone = true; save.worldsUnlocked = true; save.levels = 10; save.age = 18; persist(); SFX.win(); if (!bgCache.w_judges) bgCache.w_judges = makeBg(WORLD_BG.judges); },
  update(dt) {
    FIN.t += dt; music(dt, 'finale');
    const ph = FIN.t < 3.5 ? 0 : FIN.t < 9 ? 1 : FIN.t < 14 ? 2 : FIN.t < 18.5 ? 3 : 4;
    if (ph !== FIN.phase) { FIN.phase = ph; if (ph === 1) SFX.unlock(); if (ph === 3) SFX.magic(); if (ph === 4) { save.fairy = true; persist(); SFX.win(); } }
    if (ph === 2) FIN.x = Math.min(640, FIN.x + 160 * dt);
    if (Math.random() < 0.5) FIN.parts.push({ x: rnd(0, W), y: H + 10, vy: -rnd(80, 200), c: pick(['#ffd23f', '#ff8cc6', '#bff3ff', '#ffffff']), t: 4 });
    for (const p of FIN.parts) { p.y += p.vy * dt; p.t -= dt; } FIN.parts = FIN.parts.filter(p => p.t > 0);
  },
  draw() {
    const ph = FIN.phase, t = FIN.t;
    if (ph <= 1) darkBg(imgLevel, 0.72); else ctx.drawImage(bgCache.w_judges, 0, 0, W, H);
    for (const p of FIN.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
    if (ph === 0) { text('Все 10 уровней пройдены!', 640, 300, 52, '#ffd23f', 'center', 700, OUT); text((isBoy() ? 'Ты победил' : 'Ты победила') + ' всех боссов Мира монстров!', 640, 370, 28, '#ffffff', 'center', 700, OUT); }
    if (ph === 1) {
      text('Открываются все миры!', 640, 120, 46, '#ffffff', 'center', 700, OUT);
      WORLDS.forEach((w, i) => { const appear = (t - 3.5) - i * 0.5; if (appear < 0) return; const a = i / 9 * 6.28 - 1.57, x = 640 + Math.cos(a) * 280, y = 410 + Math.sin(a) * 210, k = Math.min(1, appear * 3);
        rr(x - 60 * k, y - 60 * k, 120 * k, 120 * k, 14, '#ffe9c4', '#ffd23f', 4); if (k >= 1) { const ic = w.icon(), sc = Math.min(90 / ic.width, 90 / ic.height, 1.6); ctx.drawImage(ic, x - ic.width * sc / 2, y - ic.height * sc / 2, ic.width * sc, ic.height * sc); text(w.name, x, y + 78, 18, '#ffffff', 'center', 700, OUT); } });
    }
    if (ph >= 2) {
      plaque('Мир судей', 'Тебе исполнилось 18 лет');
      const legs = ph === 2 && FIN.x < 640 ? (Math.floor(t * 9) % 2 ? 'walkA' : 'walkB') : 'idle';
      if (ph === 3) { for (let i = 0; i < 24; i++) { const a = t * 4 + i * 0.26, r = 120 - (t - 14) * 20; ctx.fillStyle = i % 2 ? '#bff3ff' : '#ffd23f'; ctx.fillRect(640 + Math.cos(a) * r, 500 + Math.sin(a) * r * 0.5 - (i * 8), 8, 8); } { const glow = Math.sin(Math.PI * clamp((t - 14) / 4.5, 0, 1)) * 0.55; ctx.fillStyle = `rgba(255,255,255,${glow.toFixed(3)})`; ctx.fillRect(0, 0, W, H); } }
      drawGirl(FIN.x, FLOOR, 1, legs, false, save.look, ph >= 4, false);
      if (ph === 3) text('Превращение…', 640, 220, 40, '#ffffff', 'center', 700, OUT);
    }
    if (ph >= 4) {
      text((isBoy() ? 'Ты стал ' : 'Ты стала ') + (isSpirit() ? 'лесным духом!' : 'феей!'), 640, 210, 44, isSpirit() ? '#b8f0a0' : '#bff3ff', 'center', 700, OUT);
      if (save.look.born === 'judges') text((isBoy() ? 'Ты родился' : 'Ты родилась') + ' в Мире судей — поэтому всё наоборот!', 640, 374, 20, '#ffffff', 'center', 700, OUT);
      panel(330, 250, 620, 150, 'rgba(122, 63, 208, 0.95)');
      text('Вторая глава скоро выйдет!', 640, 325, 42, '#ffd23f', 'center', 700, OUT);
      button('Путешествовать', 340, 620, 290, 64, () => go('map'));
      button('Начать заново', 650, 620, 290, 64, () => { restartChapter(); go('levels'); }, 'cream');
    } else hotspot([0, 0, W, H], () => { FIN.t = [3.5, 9, 14, 18.5][FIN.phase]; });
  },
  key(code) { if (FIN.phase < 4 && (code === 'Space' || code === 'Enter')) FIN.t = [3.5, 9, 14, 18.5][FIN.phase]; },
};
