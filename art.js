// ===== Пиксельный мир — рисунки: героиня, боссы, предметы, фоны =====
'use strict';

// ---------- ГЕРОИНЯ ----------
const HAIRS = [['#8a5232', '#b8784a', '#5e331c', 'Каштановые'], ['#f2c14e', '#ffe08a', '#c9952a', 'Светлые'], ['#2a1f3e', '#4a3d6a', '#150f22', 'Чёрные'], ['#ff8cc6', '#ffc2e0', '#d9589c', 'Розовые'], ['#e8642c', '#ff9a5c', '#b8441a', 'Рыжие'], ['#9a7ae8', '#c4b0ff', '#6a4ab8', 'Сиреневые']];
const TOPS = [['#ffffff', 'Белая'], ['#ff8cc6', 'Розовая'], ['#5ab8ff', 'Голубая'], ['#ffd23f', 'Жёлтая'], ['#9a7ae8', 'Сиреневая'], ['#4ccf6a', 'Зелёная']];
const SKIRTS = [['#ff8cc6', '#e0559a', 'Розовая'], ['#9a7ae8', '#6a4ab8', 'Сиреневая'], ['#5ab8ff', '#2a88d0', 'Голубая'], ['#ff5c5c', '#c43a3a', 'Красная'], ['#2a1f3e', '#150f22', 'Чёрная'], ['#ffffff', '#d8d0e8', 'Белая']];
const SHOES = [['#ff5c9a', 'Розовые'], ['#ffffff', 'Белые'], ['#2a1f3e', 'Чёрные'], ['#9a7ae8', 'Сиреневые'], ['#e8302c', 'Красные']];

// --- красота: косметика, тональный крем, украшения, духи ---
const BEAUTY = {
  lips: ['#ff5c9a', '#e8302c', '#ffb0c8', '#b8386e', '#ff8a5a'],
  shadow: ['#c890ff', '#5ab8ff', '#ff8cc6', '#7ad86e', '#ffd23f'],
  blush: ['#ff9eb8', '#ffb08a', '#ff6f8f'],
  tone: [['Натуральный', '#ffdcc6', '#f2b89e'], ['Светлый', '#ffeadf', '#f6c9b2'], ['Персиковый', '#ffd2b4', '#eba98a'], ['Золотистый', '#f2c29a', '#d69c74'], ['Шоколадный', '#c98e64', '#a66c46']],
  earrings: ['#ffd23f', '#ffffff', '#ff5c9a', '#5ab8ff'],
  necklace: ['#ffd23f', '#fff6e8', '#ff5c9a', '#b98cff'],
  bracelet: ['#ffd23f', '#c9c5e6', '#7ad86e', '#ff8cc6'],
};
const PERFUMES = [['rose', 'Розовый сад', 15, '#ff8cc6', 'flower'], ['vanilla', 'Ванильное облачко', 15, '#ffe9a0', 'cloud'], ['sea', 'Морской бриз', 20, '#5ab8ff', 'bubble'], ['berry', 'Клубничка', 20, '#ff4f6a', 'heart'], ['night', 'Волшебная ночь', 25, '#b98cff', 'star']];
const WAND = ['..K..', '.KYK.', 'KYWYK', '.KYK.', '..K..', '..G..', '..G..', '..G..', '..G..'];
const SCENT = { flower: ['.X.', 'XoX', '.X.'], heart: ['X.X', 'XXX', '.X.'], bubble: ['.X.', 'X.X', '.X.'], star: ['.X.', 'XXX', '.X.'], cloud: ['.XX.', 'XXXX'] };
function scentShape(type, x, y, c, s) { (SCENT[type] || SCENT.star).forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; ctx.fillStyle = ch === 'o' ? '#ffffff' : c; ctx.fillRect(Math.round(x + i * s), Math.round(y + j * s), s, s); })); }
const HEADS = {
  crown: ['.........Y..YY..Y.........', '.........YY.YY.YY.........', '.........YYYRRYYY.........', '.......KKyyyyyyyyKK.......'],
  none: ['..........................', '..........................', '..........................', '.......KKHHHHHHHHKK.......'],
  bow: ['..........................', '.............KKK..KKK.....', '.............KRRKKRRK.....', '.......KKHHHHKRRKKRRKK....'],
  ears: ['..........................', '......KK..........KK......', '.....KHPK........KPHK.....', '......KKHHHHHHHHHHKK......'],
  wreath: ['..........................', '..........................', '.......F.L.F.L.F.L.F......', '.......KFLWLFLWLFLWKK.....'],
  candy: ['..........................', '........C..C..C..C........', '.......CoC.CoC.CoC........', '.......KKyyyyyyyyKK.......'],
  cap: ['..........................', '..........................', '..........KKKKKK..........', '........KKUUUUUUKK........'],
};
const FACE = [
  '.....KKdHHHHHHHHHHdKK.....', '....KdHHHhhHHHHHHHHHdK....', '...KdHHhhHHHHHHHHHHHHdK...', '..KdHHhHHHHHHHHHHHHHHHdK..',
  '..KHHHHHHHHHHHHHHHHHHHHK..', '.KHHHHHHHHHHHHHHHHHHHHHHK.', '.KHHHHdHHHHdHHHHdHHHHHHHK.', '.KHHHdSSHHdSSSHHdSSHdHHHK.',
  '.KHHdSSSSSSSSSSSSSSSSdHHK.', '.KHHSSSKKKSSSSSSKKKSSSHHK.', '.KHHSSSwEESSSSSSwEESSSHHK.', '.KHHSSSEeESSSSSSEeESSSHHK.',
  '.KHHSPPEEESSSSSSEEEPPSHHK.', '.KHHSSSSSSSSKKSSSSSSSSHHK.',
];
// мальчик: короткие волосы сверху, лицо открыто по бокам, футболка и брюки
const FACE_BOY = FACE.map((r, i) => i >= 8 ? '..KS' + r.slice(4, 22).replace(/d/g, 'S') + 'SK..' : r);
const PANTS = ['.....KBBBBBBBBBBBBBBK.....', '.....KBBBBBBBBBBBBBBK.....', '.....KBBBBBBbbBBBBBBK.....', '......KBBBBBKKBBBBBK......', '.......KBBBK..KBBBK.......'];
const BODY_LONG = [
  '.KHHdSSSSSSSSSSSSSSSSdHHK.', '.KHHHdsSSSSSSSSSSSSsdHHHK.', '.KHHHHddSSSSSSSSSSddHHHHK.', '.KHHHHHKKsSSSSSSsKKHHHHHK.',
  '.KHHHHKTTTsSSSSsTTTKHHHHK.', '.KHHHKTTTTTTRRTTTTTTKHHHK.', '..KHHKTTTTTRRRRTTTTTKHHK..', '..KHHKTTTTTTTTTTTTTTKHHK..',
  '..KHKSTTTTTTTTTTTTTTSKHK..', '...KKSKTTTTTTTTTTTTKSKK...',
];
const BODY_SHORT = [
  '.KHHdSSSSSSSSSSSSSSSSdHHK.', '..KKKdsSSSSSSSSSSSSsdKKK..', '.....KddSSSSSSSSSSddK.....', '......KKKsSSSSSSsKKK......',
  '......KTTTsSSSSsTTTK......', '.....KTTTTTTRRTTTTTTK.....', '.....KTTTTTRRRRTTTTTK.....', '.....KTTTTTTTTTTTTTTK.....',
  '....KSTTTTTTTTTTTTTTSK....', '....KSKTTTTTTTTTTTTKSK....',
];
const BODY_BOY = ['..KSSSSSSSSSSSSSSSSSSSSK..', '...KKsSSSSSSSSSSSSSSsKK...', '.....KKsSSSSSSSSSSsKK.....', ...BODY_SHORT.slice(3).map(r => r.replace(/R/g, 'T'))];
const SKIRT = ['.....KBBBBBBBBBBBBBBK.....', '....KBBbBBBbBBBbBBBbBK....', '...KBBbBBBbBBBBbBBBbBBK...', '...KbbbbbbbbbbbbbbbbbbK...', '....KKKKKKKKKKKKKKKKKK....'];
const LEGS = {
  idle: ['........KSSK..KSSK........', '........KSSK..KSSK........', '........KWWK..KWWK........', '.......KOOOK..KOOOK.......', '.......KKKKK..KKKKK.......'],
  walkA: ['.......KSSK....KSSK.......', '......KSSK......KSSK......', '......KWWK......KWWK......', '.....KOOOK......KOOOK.....', '.....KKKKK......KKKKK.....'],
  walkB: ['.........KSSKKSSK.........', '.........KSSKKSSK.........', '.........KWWKKWWK.........', '........KOOOKKOOOK........', '........KKKKKKKKKK........'],
  jump: ['........KSSK..KSSK........', '.......KWWK....KWWK.......', '......KOOOK....KOOOK......', '......KKKKK....KKKKK......', '..........................'],
};
const BLASTER = ['...KKKKKKK.', 'KSSKGGGGQQK', 'KSSKGGGGGKK', '.KKKKKKKK..'];
const WINGS = ['..KK..........KK..', '.KAAK........KAAK.', 'KAAAAK......KAAAAK', 'KAaAAAK....KAAAaAK', 'KAAaAAK....KAaAAAK', '.KAAAAAK..KAAAAAK.', '..KAAAK....KAAAK..', '...KAAK....KAAK...', '....KK......KK....'];
const GPX = 5, GW = 32;
// готовые картинки героя: храним не больше 48 последних (каждая ~240 КБ), самые старые удаляются — память не растёт при частой смене нарядов
const girlCache = new Map(), GIRL_CACHE_MAX = 48;
function lookPal(look) {
  const h = HAIRS[look.hair] || HAIRS[0], sk = SKIRTS[look.skirt] || SKIRTS[0];
  return { K: OUT, Y: '#ffd23f', y: '#e9a21f', R: '#ff5c9a', H: h[0], h: h[1], d: h[2], S: '#ffdcc6', s: '#f2b89e', E: '#3a2a6a', e: '#7d6be0', w: '#ffffff', W: '#ffffff', P: '#ff9eb8',
    T: (TOPS[look.top] || TOPS[0])[0], B: sk[0], b: sk[1], O: (SHOES[look.shoes] || SHOES[0])[0], F: '#ff8cc6', L: '#4ccf6a', C: '#ff9f43', o: '#ffd23f', G: '#ff8cc6', Q: '#ffffff', A: '#bff3ff', a: '#ffc2e0', U: '#5ab8ff', u: '#2a88d0',
    ...(BEAUTY.tone[look.tone] ? { S: BEAUTY.tone[look.tone][1], s: BEAUTY.tone[look.tone][2] } : {}), ...(look.blush >= 0 ? { P: BEAUTY.blush[look.blush] } : {}),
    M: BEAUTY.lips[look.lips] || OUT, Z: BEAUTY.shadow[look.shadow] || '#ffdcc6', J: BEAUTY.earrings[look.earrings] || '#ffd23f', N: BEAUTY.necklace[look.necklace] || '#ffd23f', n: look.necklace === 0 ? '#ff5c9a' : '#ffffff', V: BEAUTY.bracelet[look.bracelet] || '#ffd23f' };
}
function girlRows(look, legs, gun) {
  const head = HEADS[look.head] || HEADS.none;
  const boy = look.gender === 'boy';
  let rows = boy ? pad([...head, ...FACE_BOY, ...BODY_BOY, ...PANTS, ...LEGS[legs].map((r, i) => i < 2 ? r.replace(/S/g, 'B') : r)], GW)
    : pad([...head, ...FACE, ...(look.style === 'short' ? BODY_SHORT : BODY_LONG), ...SKIRT, ...LEGS[legs]], GW);
  const put = (y, xs, ch) => { const a = [...rows[y]]; for (const x of xs) a[x] = ch; rows[y] = a.join(''); };
  if (look.head === 'cap') { for (const y of [4, 5, 6]) rows[y] = rows[y].replace(/[Hhd]/g, y < 6 ? 'U' : 'u'); put(5, [12, 13], 'W'); put(6, [22, 23, 24], 'u'); put(6, [25], 'K'); put(7, [24, 25], 'K'); }
  if (look.shadow >= 0) put(12, [7, 8, 9, 16, 17, 18], 'Z');
  if (look.lips >= 0) put(17, [12, 13], 'M');
  if (look.earrings >= 0) { put(17, [4, 21], 'J'); put(18, [4, 21], 'J'); }
  if (look.necklace >= 0) { put(21, [9, 10, 11, 12, 13, 14, 15, 16], 'N'); put(22, [12, 13], 'n'); }
  if (look.bracelet >= 0) put(26, [5, 20], 'V');
  if (gun) rows = rows.map((r, y) => { const b = BLASTER[y - 25]; if (!b) return r; const a = [...r]; [...b].forEach((ch, i) => { if (ch !== '.') a[19 + i] = ch; }); return a.join(''); });
  return rows;
}
// кадры героини: r — смотрит вправо, l — влево
function girl(look, legs = 'idle', gun = false, fairy = false) {
  const key = JSON.stringify(look) + legs + gun + fairy;
  if (girlCache.has(key)) { const f = girlCache.get(key); girlCache.delete(key); girlCache.set(key, f); return f; }
  const c = document.createElement('canvas'); c.width = GW * GPX; c.height = 38 * GPX; const g = c.getContext('2d');
  const pal = lookPal(look);
  g.drawImage(sprite(girlRows(look, legs, gun), pal, GPX), 0, 0);
  if (look.wand && !gun) g.drawImage(sprite(WAND, { K: OUT, Y: '#ffd23f', W: '#ffffff', G: '#ff8cc6' }, GPX), 19 * GPX, 18 * GPX);
  const f = { r: c, l: mirror(c) }; girlCache.set(key, f);
  while (girlCache.size > GIRL_CACHE_MAX) girlCache.delete(girlCache.keys().next().value);
  return f;
}
// большие крылья торчат по бокам: у феи голубые, у лесного духа — зелёные листья
const WING_HALF = ['....KKK.....', '..KKAAAK....', '.KAAAAAAK...', 'KAAaAAAAAK..', 'KAAAaAAAAAK.', 'KAAAAaAAAAK.', '.KAAAAaAAAK.', '..KAAAAAAAK.', '...KKAAAAAK.', '..KAAAAAAK..', '.KAAaAAAK...', '.KAAAaAK....', '..KAAAK.....', '...KKK......'];
const WINGS_BIG = WING_HALF.map(r => r + '.'.repeat(12) + [...r].reverse().join(''));
const wingImg = {};
function drawWings(cx, top, look, fairy, s = 1) {
  if (!(fairy || look.wings)) return;
  const spirit = fairy && isSpirit(look), k = spirit ? 'g' : 'b';
  if (!wingImg[k]) wingImg[k] = sprite(WINGS_BIG, spirit ? { K: OUT, A: '#7ad86e', a: '#2a9a48' } : { K: OUT, A: '#bff3ff', a: '#ffc2e0' }, GPX);
  const im = wingImg[k], flap = 1 + Math.sin(T * 5) * 0.04;
  ctx.drawImage(im, Math.round(cx - im.width * s * flap / 2), Math.round(top + 13 * GPX * s), Math.round(im.width * s * flap), Math.round(im.height * s));
}
function drawGirl(x, feetY, face, legs, gun, look, fairy, blink) {
  if (blink) return;
  drawWings(x, feetY - 190, look, fairy);
  const rb = ['#ff5a6a', '#ffa14a', '#ffe066', '#6ad66a', '#5ab8ff', '#c07aff'];
  if (look.aura) for (let k = 0; k < 10; k++) { const a = T * 1.4 + k * 0.628, s = (Math.floor(T * 6) + k) % 3 ? 3 : 5; ctx.fillStyle = rb[k % 6]; ctx.fillRect(Math.round(x + Math.cos(a) * 72 - s), Math.round(feetY - 95 + Math.sin(a) * 100 - 1), s * 2, 3); ctx.fillRect(Math.round(x + Math.cos(a) * 72 - 1), Math.round(feetY - 95 + Math.sin(a) * 100 - s), 3, s * 2); }
  if (fairy && isSpirit(look)) for (let k = 0; k < 7; k++) { const u = (T * 0.25 + k / 7) % 1, lx = Math.round(x + Math.sin(k * 2.1 + T * 1.5) * 66), ly = Math.round(feetY - 210 + u * 210); ctx.globalAlpha = 1 - u * 0.7; ctx.fillStyle = k % 2 ? '#7ad86e' : '#2a9a48'; ctx.fillRect(lx, ly, 8, 5); ctx.fillRect(lx + 2, ly - 2, 4, 9); ctx.fillStyle = '#c8f0a0'; ctx.fillRect(lx + 3, ly + 1, 2, 3); } ctx.globalAlpha = 1;
  const f = girl(look, legs, gun, fairy);
  ctx.drawImage(face > 0 ? f.r : f.l, Math.round(x - (face > 0 ? 12.5 : 18.5) * GPX), Math.round(feetY - 190));
  const pf = look.perfume && PERFUMES.find(p => p[0] === look.perfume);
  if (pf) for (let k = 0; k < 5; k++) { const u = (T * 0.45 + k / 5) % 1; ctx.globalAlpha = 1 - u; scentShape(pf[4], x - face * 34 + Math.sin(k * 1.9 + T * 2) * 26, feetY - 110 - u * 110, pf[3], 3); } ctx.globalAlpha = 1;
  if (look.butterflies) for (let k = 0; k < 2; k++) { const a = T * 1.6 + k * 3.14, s = npcSprite('butterfly', 3); ctx.drawImage(Math.sin(a) > 0 ? s.l : s.r, Math.round(x + Math.cos(a) * 86 - 10), Math.round(feetY - 160 + Math.sin(T * 4 + k) * 22)); }
}

// ---------- ПРЕДМЕТЫ И ЗНАЧКИ ----------
const ART = {};
ART.coin = sprite(['..KKKK..', '.KYYYYK.', 'KYYWYYYK', 'KYWYYOYK', 'KYYYYOYK', 'KYYYYOYK', '.KYOOOK.', '..KKKK..'], { K: '#7a4a12', Y: '#ffd23f', W: '#fff6c2', O: '#e09a1a' }, 4);
// новые виды монет: серебряные, радужные и магические (золотые — прежние ART.coin)
const COIN_ROWS = ['..KKKK..', '.KYYYYK.', 'KYYWYYYK', 'KYWYYOYK', 'KYYYYOYK', 'KYYYYOYK', '.KYOOOK.', '..KKKK..'];
ART.coinSilver = sprite(COIN_ROWS, { K: '#4a4a62', Y: '#d8dce8', W: '#ffffff', O: '#9aa0b8' }, 4);
ART.coinRainbow = sprite(['..KKKK..', '.KRRRRK.', 'KOOWOOOK', 'KYWYYYYK', 'KGGGGGGK', 'KBBBBBBK', '.KPPPPK.', '..KKKK..'], { K: OUT, R: '#ff5a6a', O: '#ffa14a', Y: '#ffe066', G: '#6ad66a', B: '#5ab8ff', P: '#c07aff', W: '#ffffff' }, 4);
ART.coinMagic = sprite(['..KKKK..', '.KMMMMK.', 'KMMWMMMK', 'KMWSSMMK', 'KMSSSSMK', 'KMMSSDMK', '.KMDDDK.', '..KKKK..'], { K: '#2a1050', M: '#a06aff', W: '#ffd6ff', S: '#ffe066', D: '#6a3ad0' }, 4);
const COIN_KINDS = [['coins', 'Золотые монеты', () => ART.coin, 'Уровни, миры, город, школа и праздники'], ['silver', 'Серебряные монеты', () => ART.coinSilver, 'Спрятаны в кирпичных домах — по одной в каждом доме за день'], ['rainbow', 'Радужные монеты', () => ART.coinRainbow, 'Лаборатория сладостей: за каждую новую сладость'], ['magic', 'Магические монеты', () => ART.coinMagic, 'Лаборатория зелий и сундук в тайной комнате']];
ART.coinS = sprite(['..KKKK..', '.KYYYYK.', 'KYYWYYYK', 'KYWYYOYK', 'KYYYYOYK', 'KYYYYOYK', '.KYOOOK.', '..KKKK..'], { K: '#7a4a12', Y: '#ffd23f', W: '#fff6c2', O: '#e09a1a' }, 3);
const STAR_ROWS = ['....K....', '...KYK...', 'KKKKYKKKK', 'KYYYYYYYK', '.KYYWYYK.', '..KYYYK..', '.KYYKYYK.', '.KYK.KYK.', '.KK...KK.'];
ART.star = sprite(STAR_ROWS, { K: '#8a5a10', Y: '#ffd23f', W: '#fff6c2' }, 5);
ART.starS = sprite(STAR_ROWS, { K: '#8a5a10', Y: '#ffd23f', W: '#fff6c2' }, 3);
ART.starGrey = sprite(STAR_ROWS, { K: '#3a3460', Y: '#5a5488', W: '#6a6498' }, 5);
ART.secret = sprite(STAR_ROWS, { K: '#6a1a8a', Y: '#ff8cf0', W: '#ffffff' }, 5);
ART.heart = sprite(['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'], { K: OUT, R: '#ff4f9a', W: '#ffc2e0' }, 3);
ART.heartE = sprite(['.KK.KK.', 'KRRKRRK', 'KRRRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'], { K: OUT, R: '#4a3f7a' }, 3);
ART.heartBig = sprite(['.KK.KK.', 'KRRKRRK', 'KRWRRRK', 'KRRRRRK', '.KRRRK.', '..KRK..', '...K...'], { K: OUT, R: '#ff4f9a', W: '#ffc2e0' }, 5);
ART.bolt = sprite(['....KKK', '...KYYK', '..KYYK.', '.KYYKKK', 'KYYYYYK', 'KKKYYK.', '..KYK..', '.KYK...', '.KK....'], { K: OUT, Y: '#46f0d6' }, 6);
ART.lock = sprite(['..KKKK..', '.K....K.', '.K....K.', 'KKKKKKKK', 'KYYYYYYK', 'KYYKKYYK', 'KYYKKYYK', 'KYYYYYYK', 'KKKKKKKK'], { K: OUT, Y: '#ffd23f' }, 5);
const orb = (c1, c2, c3, px = 4) => sprite(['...KKKK...', '..KAAAAK..', '.KAABBAAK.', 'KAABCCBAAK', 'KABCCCCBAK', 'KABCCCCBAK', 'KAABCCBAAK', '.KAABBAAK.', '..KAAAAK..', '...KKKK...'], { K: OUT, A: c1, B: c2, C: c3 }, px);
ART.fire = orb('#c42a8a', '#ff7ad0', '#ffe0f6');
ART.fireRed = orb('#d0401a', '#ff9a3a', '#fff0a0');
ART.slimeBall = orb('#2a9a48', '#5ad65a', '#c8ffc0');
ART.snow = orb('#8ab0e0', '#e8f4ff', '#ffffff');
ART.ink = orb('#4a1a7a', '#8a4ad0', '#c49aff');
ART.energy = orb('#1a8a9a', '#46f0d6', '#e0fffa');
ART.seed = orb('#b8441a', '#ff9f43', '#ffe0a0', 3);
ART.rock = sprite(['..KKKK..', '.KGGGGK.', 'KGgGGGGK', 'KGGGGgGK', 'KGGgGGGK', '.KGGGGK.', '..KKKK..'], { K: OUT, G: '#8a7a9a', g: '#5a4e6a' }, 5);
ART.icicle = sprite(['KKKKKK', 'KWBBWK', '.KBBK.', '.KBBK.', '..KK..', '..KK..'], { K: '#3a5a9a', W: '#ffffff', B: '#bfe3ff' }, 5);
ART.pumpkinS = sprite(['...KK...', '.KKGGKK.', 'KOOoOOOK', 'KOOOOoOK', 'KOoOOOOK', '.KKKKKK.'], { K: OUT, G: '#4ccf6a', O: '#ff9f43', o: '#ffc27a' }, 5);
ART.bat = [sprite(['K..........K', 'KK........KK', 'KAK.KKKK.KAK', 'KAAKBBBBKAAK', '.KAKBRBRKAK.', '..KKBBBBKK..', '....KKKK....'], { K: OUT, A: '#6a4ad0', B: '#3a2a6a', R: '#ff3b6b' }, 4),
  sprite(['............', '....KKKK....', 'KKKKBBBBKKKK', 'KAAKBRBRKAAK', '.KAKBBBBKAK.', '..KK.KK.KK..', '............'], { K: OUT, A: '#6a4ad0', B: '#3a2a6a', R: '#ff3b6b' }, 4)];
ART.miniSlime = sprite(['...KKKK...', '..KSSSSK..', '.KSsSSSSK.', 'KSSKSSKSSK', 'KSSKSSKSSK', 'KSSSSSSSSK', '.KKKKKKKK.'], { K: OUT, S: '#5ad65a', s: '#c8ffc0' }, 4);
ART.miniGhost = sprite(['..KKKKK..', '.KGGGGGK.', 'KGKGGGKGK', 'KGGGGGGGK', 'KGGKKKGGK', 'KGGGGGGGK', 'KGKGKGKGK', '.K.K.K.K.'], { K: OUT, G: '#e8f0ff' }, 4);
ART.drone = sprite(['KKK....KKK', '.K......K.', '.KKKKKKKK.', 'KMMMMMMMMK', 'KMCCMMCCMK', 'KMMMMMMMMK', '.KKKKKKKK.'], { K: OUT, M: '#9aa6c8', C: '#46f0d6' }, 4);
ART.warn = sprite(['...KK...', '..KRRK..', '..KRRK..', '.KRWWRK.', '.KRWWRK.', 'KRRRRRRK', 'KRRWWRRK', 'KKKKKKKK'], { K: OUT, R: '#ff3b6b', W: '#ffffff' }, 3);

// машина для уровня 2
ART.car = sprite([
  '...................KKK..................', '..................KWWK..................', '.................KWWWK..................',
  '..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....', '.KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPKK...', 'KPPWPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPK..',
  'KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYK..', 'KPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPPYYK..', 'KpppKKKKKppppppppppppppppKKKKKppppppK..',
  'KppKGGGGGKppppppppppppppKGGGGGKpppK.....', '.KKKGGWGGKKKKKKKKKKKKKKKKGGWGGKKKK......', '...KGGGGGK..............KGGGGGK.........', '....KKKKK................KKKKK..........',
], { K: OUT, P: '#ff8cc6', p: '#e0559a', W: '#ffffff', Y: '#ffe066', G: '#4a4466' }, 4);
ART.carL = mirror(ART.car);

// ---------- БОССЫ ----------
const BOSS_ART = {
  demon: [['..RR....................RR.....', '.RRR....................RRR....', '.RRK....................KRR....', '..RK..KK............KK..KR.....', '...KKKVVK..........KVVKKK......', '....KVVVVKKKKKKKKKKVVVVK.......', '...KVVVVVVVVVVVVVVVVVVVVK......', '..KVVVVVVVVVVVVVVVVVVVVVVK.....', '..KVVrrrrVVVVVVVVVVrrrrVVK.....', '..KVrrYYrrVVVVVVVVrrYYrrVK.....', '..KVVrrrrVVVVVVVVVVrrrrVVK.....', '..KVVVVVVVVVVKKVVVVVVVVVVK.....', '...KVVVVWKVVKKKKVVKWVVVVK.....A', '....KVVVVVVVVVVVVVVVVVVK....AAA', '...KVVVVVVVVVVVVVVVVVVVVK.AAAAA', '..KVVVVVVLLLLLLLLVVVVVVVVKAAAAA', '.KVVVVVVLLLLLLLLLLVVVVVVVVKAAAA', '.KVVVVVLLLLLLLLLLLLVVVVVVVKAAA.', 'KVVVVVVLLLLLLLLLLLLVVVVVVVVKA..', 'KVVVVVVVLLLLLLLLLLVVVVVVVVVK...', 'KVVVVVVVVVVVVVVVVVVVVVVVVVVK.KK', 'KVVKKVVVVVVVVVVVVVVVVVKKVVVKKVK', 'KVKWWKVVVVVVVVVVVVVVVKWWKVVVVVK', '.KKKKKKKKKKKKKKKKKKKKKKKKKKKKK.'],
    { K: '#140c24', R: '#e83a5a', V: '#3d2b66', r: '#ff3b3b', Y: '#ffe066', W: '#ffffff', L: '#55408a', A: '#7a2a52' }],
  dino: [['..............KKKKKKKKK...........', '............KKGGGGGGGGGKK.........', '...........KGGGGGGGGGGGGGK........', '..........KGGWWKGGGGGGGGGGK.......', '..........KGGWKKGGGGGGGGGGGK......', '.........KGGGGGGGGGGGGGGGGGK......', '.......KKGGGGGGGGGGGGGGGGGGK......', '.....KKGGGGGGGGGGGGGGGGGGGGKDK....', '....KGGGGGGGGGGGGGGGGGGGGGGKDDK...', '...KGGKKGGGGGGGGGGGGGGGGGGGK.KDK..', '...KGKWKWKWKKKGGGGGGGGGGGGK...K...', '....KK.......KGGGGGGGGGGGK........', '...KWKWKWKWKKGGGGGGGGGGGGK........', '....KKKKKKKKGGGGGGGGGGGGGGKDK.....', '..........KGGGggggggGGGGGGGKDK....', '.........KGGKggggggggGGGGGGGKDK...', '........KGKKKggggggggGGGGGGGGK....', '........KK..KggggggggGGGGGGGGGK...', '............KggggggggGGGGGGGGGGK..', '............KGgggggGGGGGGGGGGGGGK.', '............KGGGGGGGGGGGGGGKKGGGGK', '.............KGGGGGGGGGGGGK..KKGGK', '.............KGGGKKKKKGGGGK....KKK', '.............KGGK....KGGGK........', '............KGGGK...KGGGGK........', '...........KWKWKK..KWKWKKK........', '...........KKKKK...KKKKKK.........'],
    { K: OUT, G: '#4caf50', g: '#b8e07a', D: '#ff9f43', W: '#ffffff' }],
  slime: [['...........Y..YY..Y...........', '...........YYYYYYYY...........', '...........YRYYYYRY...........', '..........KKKKKKKKKK..........', '.......KKKSSSSSSSSSSKKK.......', '.....KKSSSSSSSSSSSSSSSSKK.....', '....KSSSSsSSSSSSSSSSSSSSSK....', '...KSSSsssSSSSSSSSSSSSSSSSK...', '..KSSSSsSSSSSSSSSSSSSSSSSSSK..', '..KSSSSSWWWSSSSSSSSWWWSSSSSK..', '.KSSSSSWWKKSSSSSSSWWKKSSSSSSK.', '.KSSSSSWWKKSSSSSSSWWKKSSSSSSK.', '.KSSSSSSWWSSSSSSSSSWWSSSSSSSK.', 'KSSSSSSSSSSSKKKKSSSSSSSSSSSSSK', 'KSSSSSSSSSSKRRRRKSSSSSSSSSSSSK', 'KSSSSSSSSSSSKKKKSSSSSSSSSSSSSK', 'KSSSSSSSSSSSSSSSSSSSSSSSSSSSSK', 'KDSSSSSSSSSSSSSSSSSSSSSSSSSSDK', '.KDDSSSSSSSSSSSSSSSSSSSSSSDDK.', '..KKDDDDDDDDDDDDDDDDDDDDDDKK..', '....KKKKKKKKKKKKKKKKKKKKKK....'],
    { K: OUT, Y: '#ffd23f', R: '#ff5c9a', S: '#5ad65a', s: '#c8ffc0', D: '#2a9a48', W: '#ffffff' }],
  yeti: [['........KKKKKKKKKKKK........', '......KKWWWWWWWWWWWWKK......', '.....KWWWWWWWWWWWWWWWWK.....', '....KWWWwWWWWWWWWWWwWWWK....', '....KWWKFFFFFFFFFFFFKWWK....', '...KWWKFFKKFFFFFFKKFFKWWK...', '...KWWKFFKBFFFFFFKBFFKWWK...', '...KWWKFFFFFFFFFFFFFFKWWK...', '...KWWKFFFFFKKKKFFFFFKWWK...', '...KWWWKFFFKWKKWKFFFKWWWK...', '..KWWWWWKKKKKKKKKKKKWWWWWK..', '.KWWWWWWWWWWWWWWWWWWWWWWWWK.', 'KWWwWWWWWWWWWWWWWWWWWWWWwWWK', 'KWWwWWWWWWWwwwwwwWWWWWWWwWWK', 'KWWKWWWWWWwwwwwwwwWWWWWWKWWK', 'KFFKWWWWWWwwwwwwwwWWWWWWKFFK', 'KFFKWWWWWWWwwwwwwWWWWWWWKFFK', '.KK.KWWWWWWWWWWWWWWWWWWK.KK.', '....KWWWWWWWWWWWWWWWWWWK....', '....KWWWWWWWKKKKWWWWWWWK....', '....KWWWWWWK....KWWWWWWK....', '...KWWWWWWWK....KWWWWWWWK...', '...KFFFFFFFK....KFFFFFFFK...', '...KKKKKKKKK....KKKKKKKKK...'],
    { K: '#1c2a4a', W: '#f4f8ff', w: '#c8d8f0', F: '#8ab0e0', B: '#3a6ad6' }],
  dragon: [['.....KK.............KK.........', '....KRRK...........KAAK........', '....KRRRK.........KAAAAK.......', '...KKRRRRKK......KAAAAAAK......', '..KRRRRRRRRK....KAAAAAAAAK.....', '.KRWKRRRRRRRK..KAAAAAAAAAK.....', '.KRKKRRRRRRRRKKAAAAAAAAAK......', 'KRRRRRRRRRRRRRRRKAAAAAAK.......', 'KYKYKYRRRRRRRRRRRKAAAAK........', '.KKKKKRRRRRRRRRRRRRKKKK........', '......KRRRRRRRRRRRRRRRK........', '......KRRYYYYYYYRRRRRRRK.......', '.......KRYYYYYYYYRRRRRRRK......', '........KRYYYYYYRRRRRRRRRKK....', '.........KRRRRRRRRRRRRRRRRRKK..', '..........KRRKKKRRRKKRRRRRRRRK.', '..........KRRK..KRRK.KKKKKRRRK.', '.........KWKWK.KWKWK.....KKRK..', '.........KKKK..KKKK.......KK...'],
    { K: OUT, R: '#ff6a3a', Y: '#ffd23f', A: '#b85cff', W: '#ffffff' }],
  ghost: [['.......KKKKKKKKKKKKK.......', '......KHHHHHHHHHHHHHHK.....', '.....KHHHHHWWWWWHHHHHK.....', '....KHHHHHHWKWKWHHHHHHK....', '..KKKKKKKKKKKKKKKKKKKKKKK..', '...KGGGGGGGGGGGGGGGGGGGK...', '..KGGGGGGGGGGGGGGGGGGGGGK..', '..KGGGKKGGGGGGGGGKKGGGGGK..', '..KGGKKKKGGGGGGGKKKKGGGGK..', '..KGGGKKGGGGGGGGGKKGGGGGK..', '..KGGGGGGGGGGGGGGGGGGGGGK..', '..KGGGGGGGGKKKKGGGGGGGGGK..', '..KGGGGGGGKKKKKKGGGGGGGGK..', '..KGGGGGGGGKKKKGGGGGGGGGK..', '.KGGGGGGGGGGGGGGGGGGGGGGGK.', 'KGGgGGGGGGGGGGGGGGGGGGGgGGK', 'KGGgGGGGGGGGGGGGGGGGGGGgGGK', '.KGGGGGGGGGGGGGGGGGGGGGGGK.', '..KGGGGGGGGGGGGGGGGGGGGGK..', '..KGGGKGGGGGKGGGGGKGGGGGK..', '..KGGK.KGGGK.KGGGK.KGGGK...', '...KK...KKK...KKK...KK.....'],
    { K: OUT, H: '#2a1f3e', W: '#ffffff', G: '#e8f0ff', g: '#b8c8f0' }],
  robot: [['.............KK...............', '............KYYK..............', '.............KK...............', '.............KK...............', '.......KKKKKKKKKKKKKKKK.......', '......KMMMMMMMMMMMMMMMMK......', '......KMKKKKKKKKKKKKKKMK......', '......KMKCCCKMMMMKCCCKMK......', '......KMKCWCKMMMMKCWCKMK......', '......KMKCCCKMMMMKCCCKMK......', '......KMKKKKKMMMMKKKKKMK......', '......KMMMMMMMMMMMMMMMMK......', '......KMMKRKRKRKRKRKMMMK......', '......KMMMMMMMMMMMMMMMMK......', '.......KKKKKKKKKKKKKKKK.......', '.........KKKKKKKKKKKK.........', '..KKKKKKMMMMMMMMMMMMMMKKKKKK..', '.KMMMMKMMMMMMMMMMMMMMMMKMMMMK.', '.KMMMMKMMKKKKKKKKKKKMMMKMMMMK.', '.KMMMMKMMKYYCCYYCCYKMMMKMMMMK.', '.KMMMMKMMKKKKKKKKKKKMMMKMMMMK.', '.KCCCKKMMMMMMMMMMMMMMMMKKCCCK.', '.KCWCK.KMMMMMMMMMMMMMMK.KCWCK.', '.KKKKK.KMMMMMMMMMMMMMMK.KKKKK.', '........KMMMMKKKKMMMMK........', '........KMMMMK..KMMMMK........', '.......KMMMMMK..KMMMMMK.......', '.......KKKKKKK..KKKKKKK.......'],
    { K: OUT, M: '#9aa6c8', C: '#46f0d6', W: '#ffffff', Y: '#ffd23f', R: '#ff3b6b' }],
  kraken: [['............KKKKKKKKKK............', '..........KKOOOOOOOOOOKK..........', '.........KOOOOOOOOOOOOOOK.........', '........KOOOoOOOOOOOOoOOOK........', '.......KOOOOOOOOOOOOOOOOOOK.......', '.......KOOWWWOOOOOOOOWWWOOK.......', '.......KOWWKKWOOOOOOWKKWWOK.......', '.......KOWWKKWOOOOOOWKKWWOK.......', '.......KOOWWWOOOOOOOOWWWOOK.......', '.......KOOOOOOOOKKOOOOOOOOK.......', '........KOOOOOOOOOOOOOOOOK........', '.........KOOOOOOOOOOOOOOK.........', '.......KKOOOOOOOOOOOOOOOOKK.......', '.....KKOOKOOKOOOOOOKOOKOOOOKK.....', '...KKOOOK.KOOK.KOOK.KOOK.KOOOKK...', '..KOOoOK..KOoK.KOOK.KoOK..KOoOOK..', '.KOOoOK..KOOoK.KOoK.KoOOK..KOoOOK.', '.KOoOK...KOoK..KOoK..KoOK...KOoOK.', 'KOOoK...KOOoK..KOOK..KoOOK...KoOOK', 'KOoK....KOoK...KOoK...KoOK....KoOK', '.KK.....KKK....KKK....KKK......KK.'],
    { K: OUT, O: '#b85cff', o: '#f0c0ff', W: '#ffffff' }],
  witch: [['..............KK..............', '.............KHHK.............', '............KHHHHK............', '...........KHHHHHHK...........', '..........KHHHPPHHHK..........', '.........KHHHHHHHHHHK.........', '....KKKKKHHHHHHHHHHHHKKKKK....', '...KHHHHHHHHHHHHHHHHHHHHHHK...', '....KKKKKKKKKKKKKKKKKKKKKK....', '.......KKOOOOOGGOOOOOKK.......', '.....KKOOOOOOOOOOOOOOOOKK.....', '....KOOOoOOOOOOOOOOOOoOOOK....', '...KOOOOKKKOOOOOOOKKKOOOOK....', '...KOOOKYYYKOOOOOKYYYKOOOOK...', '...KOOOOKKKOOOOOOOKKKOOOOOK...', '...KOOOOOOOOOKKKOOOOOOOOOOK...', '...KOOOKYKYKYKYKYKYKYKOOOOK...', '....KOOOKKKKKKKKKKKKKKOOOK....', '.....KKOOOOOOOOOOOOOOOOKK.....', '.......KKKKKKKKKKKKKKKK.......', '......KCCCCCCCCCCCCCCCCK......', '.....KCCCCCCCCCCCCCCCCCCK.....', '....KCCCCCCCCCCCCCCCCCCCCK....', '...KCCCCCCCCCCCCCCCCCCCCCCK...', '..KCCCCCCCCCCCCCCCCCCCCCCCCK..', '..KKKKKKKKKKKKKKKKKKKKKKKKKK..'],
    { K: OUT, H: '#4a2f8a', P: '#ff8cc6', O: '#ff9f43', o: '#ffc27a', G: '#4ccf6a', Y: '#ffe066', C: '#6a3fa0' }],
};
const bossImg = new Map();
function bossSprite(id, scale) { const k = id + scale; if (!bossImg.has(k)) { const [r, p] = BOSS_ART[id]; bossImg.set(k, sprite(r, p, scale)); } return bossImg.get(k); }

// ---------- МИЛЫЕ ЖИТЕЛИ МИРОВ ----------
const NPC_ART = {
  cat: [['..K.......K....', '.KWK.....KWK...', '.KPWKKKKKWPK...', 'KWWWWWWWWWWWK..', 'KWWEWWWWWEWWK..', 'KWWEWWWWWEWWK..', 'KWPWWWNWWWWPK..', '.KWWWWWWWWWK...', '..KKBBKBBKK....', '.KWWKBBBKWWK...', '.KWWWWWWWWWK.KK', 'KWWWWWWWWWWWKWK', 'KWWWWWWWWWWWKWK', 'KWWKWWWWKWWWWK.', '.KKKKKKKKKKKK..'], { K: OUT, W: '#ffffff', P: '#ffb3cf', E: '#3a6ad6', N: '#ff7aa8', B: '#ff5c9a' }],
  cat2: [['..K.......K....', '.KOK.....KOK...', '.KPOKKKKKOPK...', 'KOOOOOOOOOOOK..', 'KOOEOOOOOEOOK..', 'KOOEOOOOOEOOK..', 'KOPOOONOOOOPK..', '.KOOOOOOOOOK...', '..KKKKKKKKK....', '.KOOKOOOKOOK...', '.KOOOOOOOOOK.KK', 'KOOOOOOOOOOOKOK', 'KOOoOOOOOoOOKOK', 'KOOKOOOOKOOOOK.', '.KKKKKKKKKKKK..'], { K: OUT, O: '#ff9f43', o: '#ffc27a', P: '#ffb3cf', E: '#4ccf6a', N: '#ff7aa8' }],
  dog: [['.BB......BB....', 'BBBK....KBBB...', 'BBKkkkkkkKBB...', 'BKkkkkkkkkKB...', '.KkKkkkkKkK....', '.KkkkKKkkkK....', '.KkkkKKkkkK..K.', '..KkkPPkkK..KkK', '.KkkkkkkkkKKkK.', 'KkkkkkkkkkkkkK.', 'KkkkkkkkkkkkK..', 'KkkKkkkkKkkkK..', 'KkkKkkkkKkkK...', '.KK.KKKK.KK....'], { B: '#7a4a22', K: OUT, k: '#e3b27a', P: '#ff7aa8' }],
  dog2: [['KK........KK...', 'KDK......KDK...', 'KDDKKKKKKDDK...', 'KDWWWWWWWWDK...', '.KWKWWWWKWK....', '.KWWWKKWWWK....', '.KWWWKKWWWK..K.', '..KWWPPWWK..KWK', '.KWWWWWWWWKKWK.', 'KWWDWWWWWWWWWK.', 'KWWWWWWDWWWWK..', 'KWWKWWWWKWWWK..', 'KWWKWWWWKWWK...', '.KK.KKKK.KK....'], { D: '#2a1f3e', K: OUT, W: '#ffffff', P: '#ff7aa8' }],
  unicorn: [['.........Y......', '........YP......', '.......YB.......', '......KKKKK.....', '.....KWWWWWK....', '....KWWKWWWWKR..', '....KWWWWWWWKRO.', '...KWWWWWWWKROY.', '...KPWWWWWWKOYG.', '....KKKKWWWWKGB.', '.......KWWWWWWK.', '..KKKKKWWWWWWWK.', '.KWWWWWWWWWWWWK.', 'KRWWWWWWWWWWWK..', 'KOKWWKKKKWWKWK..', '.K.KWK...KWK.K..', '...KKK...KKK....'], { Y: '#ffd23f', P: '#ff7aa8', B: '#5ab8ff', K: OUT, W: '#ffffff', R: '#ff8cc6', O: '#ff9f43', G: '#4ccf6a' }],
  angel: [['....YYYYYY....', '...Y......Y...', '....YYYYYY....', '.....KKKK.....', 'WW..KSSSSK..WW', 'WWWKSKSSKSKWWW', 'WWWWKSSSSKWWWW', '.WWWKKSSKKWWW.', '..WKWWWWWWKW..', '...KWWWWWWK...', '...KWWWWWWK...', '..KWWWWWWWWK..', '..KWWWWWWWWK..', '..KKKKKKKKKK..', '....KS..SK....'], { Y: '#ffd23f', K: OUT, S: '#ffdcc6', W: '#ffffff' }],
  imp: [['R..........R', 'RR........RR', '.RRKKKKKKRR.', '..KDDDDDDK..', '.KDDDDDDDDK.', '.KDYYDDYYDK.', '.KDDDDDDDDK.', '.KDDKWWKDDK.', '..KDDDDDDK..', '..KDDDDDDK.K', '.KDDDDDDDDKK', '.KDDKDDKDDK.', '.KKK.KK.KKK.'], { R: '#ff3b5c', K: OUT, D: '#7a1f3d', Y: '#ffd23f', W: '#ffffff' }],
  fairy: [['.....KKKK.....', '....KYYYYK....', 'AA.KYSSSSYK.AA', 'AAAKYSKSKYKAAA', 'AAAAKSSSSKAAAA', '.AAAKKSSKKAAA.', '..AKPPPPPPKA..', '...KPPPPPPK...', '..KPPPPPPPPK..', '..KKKKKKKKKK..', '....KS..SK....'], { K: OUT, Y: '#ffd23f', S: '#ffdcc6', A: '#bff3ff', P: '#ff8cc6' }],
  owl: [['.K........K.', '.KK......KK.', '.KBBKKKKBBK.', 'KBWWBBBBWWBK', 'KWWKWBBWKWWK', 'KBWWBYYBWWBK', 'KBBBBYYBBBBK', 'KJJJJJJJJJJK', 'KJJJJWWJJJJK', 'KJJJJWWJJJJK', 'KJJJJJJJJJJK', '.KKYYKKYYKK.'], { K: OUT, B: '#8a5232', W: '#ffffff', Y: '#ffd23f', J: '#2a1f3e' }],
  bunny: [['..KK..KK..', '.KWK..KWK.', '.KPK..KPK.', '.KWK..KWK.', '.KWWKKWWK.', 'KWWWWWWWWK', 'KWKWWWWKWK', 'KWWWPPWWWK', '.KWWWWWWK.', 'KWWWWWWWWK', 'KWWWWWWWWK', '.KKKKKKKK.'], { K: OUT, W: '#ffffff', P: '#ffb3cf' }],
  butterfly: [['KK...KK', 'KAAKAAK', 'KAAKAAK', '.KAKAK.', 'KBBKBBK', 'KBBKBBK', '.KK.KK.'], { K: OUT, A: '#ff8cc6', B: '#9a7ae8' }],
  worm: [['....KKKK....', '..KKFFFFKK..', '.KFFfFFfFFK.', 'KFFKFFFFKFFK', 'KFFFFPPFFFFK', 'KFfFFFFFFfFK', '.KFFFFFFFFK.', '..KKKKKKKK..'], { K: OUT, F: '#c4b0ff', f: '#ffffff', P: '#ff7aa8' }],
};
const npcImg = new Map();
function npcSprite(id, scale = 4) { const k = id + scale; if (!npcImg.has(k)) { const [r, p] = NPC_ART[id]; const s = sprite(r, p, scale); npcImg.set(k, { r: mirror(s), l: s }); } return npcImg.get(k); }

// ---------- ФИГУРКИ, ПОДАРКИ, ВЕЩИ ----------
// фигурки в стиле Pop: большая голова, маленькое тело
function popFigure(id, px = 5) {
  const P = { cat: ['#ffffff', '#ff8cc6', 'ears'], dog: ['#e3b27a', '#5ab8ff', 'flop'], unicorn: ['#ffffff', '#c4b0ff', 'horn'], dino: ['#4caf50', '#ff9f43', 'spikes'], ghost: ['#e8f0ff', '#e8f0ff', 'none'], robot: ['#9aa6c8', '#46f0d6', 'antenna'], fairy: ['#ffdcc6', '#ff8cc6', 'wings'], angel: ['#ffdcc6', '#ffffff', 'halo'], demon: ['#ff5c7a', '#3d2b66', 'horns'] }[id];
  const rows = [
    '..............', '..............', '...KKKKKKKK...', '..KHHHHHHHHK..', '.KHHHHHHHHHHK.', '.KHHKKHHKKHHK.', '.KHHKWHHKWHHK.', '.KHHHHHHHHHHK.', '.KHHHHPPHHHHK.', '..KHHHHHHHHK..', '...KKKKKKKK...', '....KBBBBK....', '...KBBBBBBK...', '...KBBBBBBK...', '....KKKKKK....', '...KMMMMMMK...', '...KKKKKKKK...'];
  const r = rows.map(s => [...s]);
  const set = (x, y, c) => { r[y][x] = c; };
  if (P[2] === 'ears') { set(3, 1, 'K'); set(10, 1, 'K'); set(3, 2, 'H'); set(10, 2, 'H'); set(2, 2, 'K'); set(11, 2, 'K'); }
  if (P[2] === 'flop') { set(1, 4, 'D'); set(1, 5, 'D'); set(1, 6, 'D'); set(12, 4, 'D'); set(12, 5, 'D'); set(12, 6, 'D'); }
  if (P[2] === 'horn') { set(7, 0, 'Y'); set(6, 1, 'Y'); set(7, 1, 'P'); }
  if (P[2] === 'spikes') { set(4, 1, 'D'); set(7, 1, 'D'); set(10, 1, 'D'); }
  if (P[2] === 'antenna') { set(7, 0, 'Y'); set(7, 1, 'K'); }
  if (P[2] === 'wings') { set(1, 11, 'A'); set(2, 11, 'A'); set(1, 12, 'A'); set(11, 11, 'A'); set(12, 11, 'A'); set(12, 12, 'A'); }
  if (P[2] === 'halo') { for (let x = 4; x <= 9; x++) set(x, 0, 'Y'); }
  if (P[2] === 'horns') { set(3, 1, 'R'); set(10, 1, 'R'); set(3, 2, 'R'); set(10, 2, 'R'); }
  return sprite(r.map(a => a.join('')), { K: OUT, H: P[0], B: P[1], W: '#ffffff', P: '#ff9eb8', D: '#8a5232', Y: '#ffd23f', A: '#bff3ff', R: '#e83a5a', M: '#ffd23f' }, px);
}
const POP_LIST = [['cat', 'Котик'], ['dog', 'Пёсик'], ['unicorn', 'Единорог'], ['dino', 'Динозаврик'], ['ghost', 'Призрачок'], ['robot', 'Робот'], ['fairy', 'Фея'], ['angel', 'Ангел'], ['demon', 'Демонёнок']];
const GIFT_ART = {
  snowman: [['....KKKK....', '...KHHHHK...', '..KKKKKKKK..', '...KWWWWK...', '..KWKWWKWK..', '..KWWWOOWK..', '...KWWWWK...', '..KRRRRRRK..', '.KWWWKWWWWK.', '.KWWWKWWWWK.', '.KWWWWWWWWK.', '..KKKKKKKK..'], { K: OUT, H: '#2a1f3e', W: '#ffffff', O: '#ff9f43', R: '#e8302c' }],
  airan: [['..KKKKKKKK..', '.KWWWWWWWWK.', '.KKKKKKKKKK.', '.KWWWWWWWWK.', '.KBBBBBBBBK.', '.KBWWBBWWBK.', '.KBBBBBBBBK.', '.KWWWWWWWWK.', '.KWWWWWWWWK.', '..KWWWWWWK..', '..KKKKKKKK..'], { K: OUT, W: '#ffffff', B: '#2a88d0' }],
  flag: [['K...........', 'KBBBBBBBBBBB', 'KBBBBYYBBBBB', 'KYBBYYYYBBBB', 'KYBBYYYYBBBB', 'KYBBBYYBBBBB', 'KBBBYBBYBBBB', 'KBBBBBBBBBBB', 'K...........', 'K...........', 'K...........'], { K: '#5a3a1a', B: '#2ab0e0', Y: '#ffd23f' }],
  candyband: [['............', '.C..C..C..C.', 'CoC.CoC.CoC.', '.C..C..C..C.', 'KKKKKKKKKKKK', 'KPPPPPPPPPPK', 'KKKKKKKKKKKK'], { K: OUT, C: '#ff9f43', o: '#ffd23f', P: '#2a1f3e' }],
  dress: [['...KK..KK...', '...KPKKPK...', '....KPPK....', '...KPPPPK...', '...KPWWPK...', '..KPPPPPPK..', '..KPPPPPPK..', '.KPPWPPWPPK.', '.KPPPPPPPPK.', 'KPPPPPPPPPPK', 'KKKKKKKKKKKK'], { K: OUT, P: '#ff8cc6', W: '#ffffff' }],
  ornament: [['....KK....', '...KYYK...', '..KKKKKK..', '.KRRRRRRK.', 'KRRWRRRRRK', 'KRWRRRRRRK', 'KRRRRRRRRK', 'KRRRRRRRRK', '.KRRRRRRK.', '..KKKKKK..'], { K: OUT, Y: '#ffd23f', R: '#e8302c', W: '#ffffff' }],
  deer: [['.K.K..K.K.', '..KK..KK..', '...KBBK...', '..KBBBBK..', '..KBKBKB..', '..KBBBBK..', '...KRRK...', '..KBBBBK..', '.KBBBBBBK.', '.KBBBBBBKK', '.KBK..KBK.', '.KK....KK.'], { K: OUT, B: '#a86e3e', R: '#e8302c' }],
  treestar: [['....K....', '...KYK...', 'KKKKYKKKK', 'KYYYYYYYK', '.KYYWYYK.', '..KYYYK..', '.KYYKYYK.', '.KYK.KYK.', '.KK...KK.'], { K: '#8a5a10', Y: '#ffd23f', W: '#fff6c2' }],
  candycane: [['..KKKK..', '.KRWRWK.', 'KWK..KRK', 'KRK..KWK', '.K...KRK', '.....KWK', '.....KRK', '.....KWK', '.....KRK', '.....KKK'], { K: OUT, R: '#e8302c', W: '#ffffff' }],
  bmw: [['....KKKKK.....', '...KWBBBWK....', '..KBBBBBBBKKK.', '.KBBBBBBBBBBBK', 'KBWBBBBBBBBBYK', 'KBBBBBBBBBBBBK', 'KKGGKKKKKGGKK.', '..KGGK...KGGK.', '...KK.....KK..'], { K: OUT, B: '#2a6ad6', W: '#bfe3ff', Y: '#ffe066', G: '#4a4466' }],
};
const GIFTS = [['snowman', 'Снеговик', 'Новый год'], ['ornament', 'Ёлочный шар', 'Новый год'], ['deer', 'Олень', 'Новый год'], ['treestar', 'Звезда на ёлку', 'Новый год'], ['candycane', 'Леденец', 'Новый год'], ['airan', 'Стаканчик айрана', 'Наурыз'], ['flag', 'Флаг Казахстана', 'День независимости, 16 декабря'], ['candyband', 'Ободок с конфетами', 'Хэллоуин'], ['dress', 'Праздничное платье', '8 марта'], ['bmw', 'Игрушечная BMW', 'День мальчиков']];
const giftImg = new Map();
function giftSprite(id, px = 5) { const k = id + px; if (!giftImg.has(k)) { const [r, p] = GIFT_ART[id]; giftImg.set(k, sprite(r, p, px)); } return giftImg.get(k); }
// подарок в праздничной упаковке
function giftBox(x, y, s, col) { rr(x, y + s * 0.3, s, s * 0.7, 6, col, '#ffffff', 3); ctx.fillStyle = '#ffd23f'; ctx.fillRect(x + s / 2 - 5, y + s * 0.3, 10, s * 0.7); rr(x - 4, y + s * 0.18, s + 8, s * 0.2, 4, col, '#ffffff', 3); ctx.fillStyle = '#ffd23f'; ctx.fillRect(x + s / 2 - 5, y + s * 0.18, 10, s * 0.2); ctx.beginPath(); ctx.ellipse(x + s / 2 - 12, y + s * 0.12, 12, 8, -0.4, 0, 6.28); ctx.ellipse(x + s / 2 + 12, y + s * 0.12, 12, 8, 0.4, 0, 6.28); ctx.fill(); }

// ---------- ФОНЫ (рисуются кодом, 320×180, потом ×4) ----------
function makeBg(draw, WID = 320) {
  const c = document.createElement('canvas'); c.width = WID; c.height = 180; const g = c.getContext('2d');
  const P = {
    px: (x, y, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), 1, 1); },
    rect: (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
    circle: (cx, cy, r, col) => { g.fillStyle = col; for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y + r * 0.6)); g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); } },
    ellipse: (cx, cy, rx, ry, col) => { g.fillStyle = col; for (let y = -ry; y <= ry; y++) { const w = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y / ry) ** 2))); g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); } },
    tri: (cx, top, base, half, light, dark, mid) => { for (let y = top; y <= base; y++) { const t = (y - top) / Math.max(1, base - top), hw = Math.round(t * half); for (let x = cx - hw; x <= cx + hw; x++) { g.fillStyle = x < cx - hw / 3 ? light : x > cx + hw / 3 ? dark : (mid || light); g.fillRect(x, y, 1, 1); } } },
    bands: list => { let y = 0; list.forEach(([h, col], i) => { g.fillStyle = col; g.fillRect(0, y, WID, h); if (i) for (let x = 0; x < WID; x += 2) { g.fillStyle = list[i - 1][1]; g.fillRect(x + (y % 2), y, 1, 1); } y += h; }); },
    stars: (n, maxY, cols = ['#ffffff', '#b8a8ff']) => { for (let i = 0; i < n; i++) { const x = (i * 37 + 11) % WID, y = (i * 23 + 5) % maxY; g.fillStyle = cols[i % cols.length]; g.fillRect(x, y, 1, 1); if (i % 7 === 0) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } },
    cloud: (cx, cy, s, light = '#ffffff', shade = '#d9e8fb') => { for (const [dx, dy, r] of [[0, 0, 1], [-1.1, 0.25, 0.75], [1.1, 0.3, 0.7], [-0.5, -0.45, 0.7], [0.55, -0.4, 0.65]]) P.circle(cx + dx * s, cy + dy * s, r * s, light); P.rect(cx - 1.6 * s, cy + 0.45 * s, 3.2 * s, 0.4 * s, shade); },
    blob: (cx, cy, r, dark, mid, light) => { P.circle(cx, cy, r, dark); P.circle(cx - r * 0.15, cy - r * 0.15, Math.max(1, r * 0.82), mid); for (let i = 0; i < r; i++) P.circle(cx - r * 0.3 + Math.cos(i * 2.4) * r * 0.4, cy - r * 0.35 + Math.sin(i * 2.4) * r * 0.25, Math.max(1, r * 0.18), light); },
    tree: (x, base, r, cols, trunk = '#6b3f1e') => { P.rect(x - 2, base - r * 1.6, 4, r * 1.6, trunk); P.blob(x, base - r * 2, r, ...cols); P.blob(x - r * 0.7, base - r * 1.6, r * 0.7, ...cols); P.blob(x + r * 0.7, base - r * 1.55, r * 0.7, ...cols); },
    pine: (x, base, h, col, col2) => { for (let i = 0; i < 3; i++) P.tri(x, base - h + i * h * 0.25, base - h * 0.3 + i * h * 0.25, h * (0.22 + i * 0.08), col2, col, col); P.rect(x - 1, base - h * 0.15, 3, h * 0.15, '#4a2a12'); },
    hills: (y0, amp, f, col, top) => { for (let x = 0; x < WID; x++) { const h = Math.round(y0 + amp * Math.sin(x / f) + amp * 0.5 * Math.sin(x / (f * 0.37) + 1)); g.fillStyle = col; g.fillRect(x, h, 1, 180 - h); if (top) { g.fillStyle = top; g.fillRect(x, h, 1, 1); } } },
    peaks: (base, list, col, col2) => { for (const [px, py, hw] of list) for (let y = py; y < base; y++) { const w = (y - py) / (base - py) * hw; g.fillStyle = col; g.fillRect(Math.round(px - w), y, Math.round(w * 2) + 1, 1); if (col2) { g.fillStyle = col2; g.fillRect(Math.round(px - w), y, Math.round(w * 0.6), 1); } } },
    ground: (top, mid, dark, speck) => { P.rect(0, 147, WID, 1, top); P.rect(0, 148, WID, 3, mid); P.rect(0, 151, WID, 29, dark); for (let y = 151; y < 180; y++) for (let x = 0; x < WID; x++) if ((x * 7 + y * 13) % 19 === 0) P.px(x, y, speck); },
    flowers: (x1, x2, y1, y2, n, cols) => { for (let i = 0; i < n; i++) { const x = x1 + ((i * 53) % (x2 - x1)), y = y1 + ((i * 29) % Math.max(1, y2 - y1)), c = cols[i % cols.length]; P.px(x, y, c); P.px(x - 1, y, c); P.px(x + 1, y, c); P.px(x, y - 1, c); P.px(x, y + 1, c); P.px(x, y, '#ffe066'); } },
    platform: (x1, x2, y, top, side, edge) => { P.rect(x1, y, x2 - x1, 1, edge || top); P.rect(x1, y + 1, x2 - x1, 2, top); P.rect(x1 + 1, y + 3, x2 - x1 - 2, 4, side); for (let x = x1 + 4; x < x2 - 2; x += 8) P.rect(x, y + 3, 1, 4, edge || OUT); P.rect(x1, y + 7, x2 - x1, 1, OUT); },
    house: (x, base, w, h, wall, roof, door = '#8a5226') => { P.rect(x, base - h, w, h, wall); P.tri(x + w / 2, base - h - w * 0.45, base - h, w / 2 + 2, roof, roof, roof); P.rect(x + w / 2 - 2, base - 7, 4, 7, door); P.rect(x + 3, base - h + 4, 4, 4, '#bfe3ff'); P.rect(x + w - 7, base - h + 4, 4, 4, '#bfe3ff'); },
    sign: (x, base, w, col, txtCol) => { P.rect(x + w / 2 - 1, base - 18, 2, 18, '#6b3f1e'); P.rect(x, base - 30, w, 12, col); P.rect(x, base - 30, w, 1, '#ffffff'); },
    g,
  };
  draw(P);
  return c;
}
