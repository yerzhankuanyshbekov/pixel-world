// ===== Пиксельный мир — внутри зданий города: мой дом, парк, больница, храм, река =====
'use strict';
let ROOM_BACK = null; // куда вернуться из гардероба, если зашли в него из дома
let ROOM_AT = null; // где встать при входе в комнату (лестницы, тайный ход)
const TEDDY = sprite(['.KK......KK.', 'KBBK....KBBK', 'KBBKKKKKKBBK', '.KBBBBBBBBK.', '.KBKBBBBKBK.', '.KBBBbbBBBK.', '.KBBbKKbBBK.', '..KBBbbBBK..', '.KKBBBBBBKK.', 'KBBKBBBBKBBK', 'KBBKBBBBKBBK', '.KKBBBBBBKK.', '..KBBKKBBK..', '..KKK..KKK..'], { K: OUT, B: '#c98e5a', b: '#ffe0c0' }, 4);
const DUCK_ROWS = ['.....KKK..', '....KYYYK.', '....KYKYOO', '.....KYYK.', 'K..KKYYYK.', 'KYKYYYYYYK', 'KYYYYYYYYK', '.KKKKKKKK.'];
const DUCK = (() => { const s = sprite(DUCK_ROWS, { K: OUT, Y: '#ffe066', O: '#ff9f43' }, 4); return { r: s, l: mirror(s) }; })();
const FISH_ROWS = ['...KKKKK.....', '.KKFFFFFKK.KK', 'KFWKFFFFFFKFK', 'KFFFFFFFFFFFK', 'KFFfFFfFFFKFK', '.KKfffffKK.KK', '...KKKKK.....'];
const FISH = [['Карасик', '#ff9f43', '#ffd23f'], ['Окунь', '#7ad86e', '#2a9a48'], ['Форель', '#ff8cc6', '#c890ff'], ['Синяя рыбка', '#5ab8ff', '#bfe3ff'], ['Золотая рыбка', '#ffd23f', '#fff6c2']];
const fishImg = {};
function fishSprite(i, px) { const k = i + '_' + px; if (!fishImg[k]) fishImg[k] = sprite(FISH_ROWS, { K: OUT, F: FISH[i][1], f: FISH[i][2], W: '#ffffff' }, px); return fishImg[k]; }

// ---------- рисунки комнат (клетка фона = 4 пикселя игры, пол на высоте 147) ----------
const ROOM_BG = {
  home: P => {
    // комната
    P.rect(0, 0, 320, 147, '#ffe0ec'); for (let x = 0; x < 320; x += 16) P.rect(x, 0, 8, 147, '#ffd2e4'); P.rect(0, 0, 320, 8, '#ffb8d4'); P.rect(0, 140, 320, 7, '#ffffff');
    P.rect(28, 28, 44, 38, '#ffffff'); P.rect(31, 31, 38, 32, '#9ad8f0'); P.rect(49, 31, 2, 32, '#ffffff'); P.rect(31, 46, 38, 2, '#ffffff'); P.cloud(42, 40, 4); P.rect(22, 24, 8, 46, '#ff8cc6'); P.rect(70, 24, 8, 46, '#ff8cc6'); P.rect(20, 22, 60, 3, '#c43a7a');
    P.rect(0, 147, 320, 33, '#c98e5a'); P.rect(0, 147, 320, 1, '#e0a870'); for (let x = 0; x < 320; x += 24) P.rect(x, 148, 1, 32, '#a8703e'); for (let y = 155; y < 180; y += 8) P.rect(0, y, 320, 1, '#b87e4a');
    P.ellipse(200, 162, 52, 8, '#c890ff'); P.ellipse(200, 162, 44, 6, '#d8b0ff');
    P.rect(12, 104, 6, 43, '#6a4422'); P.rect(14, 118, 60, 18, '#8a5226'); P.rect(16, 116, 56, 8, '#ffffff'); P.rect(30, 116, 42, 12, '#ff8cc6'); P.rect(30, 116, 42, 2, '#ffc2e0'); P.rect(18, 112, 12, 7, '#bfe3ff'); P.rect(16, 136, 3, 11, '#6a4422'); P.rect(69, 136, 3, 11, '#6a4422');
    P.rect(90, 78, 36, 69, '#8a5226'); P.rect(92, 80, 15, 65, '#c98e5a'); P.rect(109, 80, 15, 65, '#c98e5a'); P.px(105, 112, '#ffd23f'); P.px(110, 112, '#ffd23f'); P.rect(88, 76, 40, 3, '#6a4422');
    P.ellipse(150, 96, 11, 14, OUT); P.ellipse(150, 96, 10, 13, '#ffd23f'); P.ellipse(150, 96, 8, 11, '#dff2ff'); P.rect(134, 112, 32, 4, '#ff8cc6'); P.rect(136, 116, 2, 31, '#c43a7a'); P.rect(162, 116, 2, 31, '#c43a7a');
    P.rect(140, 107, 4, 5, '#ff5c9a'); P.rect(146, 108, 3, 4, '#ffd23f'); P.rect(152, 106, 4, 6, '#c890ff');
    P.rect(182, 128, 36, 19, '#6a4422'); P.rect(184, 132, 14, 12, '#8a5226'); P.rect(202, 132, 14, 12, '#8a5226'); P.rect(180, 96, 40, 30, OUT); P.rect(183, 99, 34, 24, '#2a2a3a'); P.rect(198, 126, 4, 2, OUT);
    P.rect(232, 112, 44, 35, '#ffffff'); P.rect(230, 110, 48, 3, '#c8c8d8'); for (const x of [236, 254]) P.rect(x, 117, 14, 26, '#f0f0f8'); P.circle(244, 106, 3, '#ff5c5c'); P.circle(250, 107, 3, '#ffd23f'); P.circle(256, 106, 3, '#7ad86e');
    P.rect(282, 72, 24, 75, '#e8f0f8'); P.rect(282, 72, 24, 1, '#ffffff'); P.rect(282, 102, 24, 1, '#9aa6c8'); P.rect(302, 82, 1, 12, '#9aa6c8'); P.rect(302, 108, 1, 14, '#9aa6c8'); P.rect(286, 76, 6, 4, '#ff8cc6');
    P.rect(314, 0, 6, 147, '#ffb8d4');
    // двор с бассейном
    P.rect(320, 0, 320, 60, '#64aaf6'); P.rect(320, 60, 320, 50, '#7dbcf8'); P.rect(320, 110, 320, 37, '#93cbf9'); P.circle(600, 26, 10, '#ffe066'); P.cloud(380, 30, 7); P.cloud(520, 22, 6);
    P.tree(345, 147, 9, ['#2a7a44', '#3a9a58', '#62c870']); P.tree(625, 147, 8, ['#2a7a44', '#3a9a58', '#62c870']);
    for (let x = 322; x < 640; x += 6) P.rect(x, 122, 4, 25, '#ffffff'); P.rect(320, 127, 320, 2, '#ffffff');
    P.rect(320, 147, 320, 33, '#5cc864'); P.rect(320, 147, 320, 2, '#7ad86e'); P.flowers(330, 395, 152, 176, 12, ['#ff8cc6', '#ffffff', '#ffe066']); P.flowers(565, 635, 152, 176, 12, ['#ff8cc6', '#ffffff', '#ffe066']);
    P.rect(398, 145, 164, 26, '#ffffff'); P.rect(402, 147, 156, 22, '#3ab0e8'); for (let y = 150; y < 168; y += 5) for (let x = 406 + (y % 10); x < 556; x += 14) P.rect(x, y, 6, 1, '#8ad8ff'); P.rect(550, 132, 1, 15, '#c8c8d8'); P.rect(555, 132, 1, 15, '#c8c8d8'); for (let y = 135; y < 147; y += 4) P.rect(550, y, 6, 1, '#c8c8d8');
    P.rect(572, 138, 34, 3, '#ff8cc6'); P.rect(574, 141, 2, 6, '#ffffff'); P.rect(602, 141, 2, 6, '#ffffff'); P.rect(600, 130, 6, 9, '#ff8cc6');
  },
  hospital: P => {
    P.rect(0, 0, 320, 100, '#e8fbf6'); P.rect(0, 100, 320, 47, '#bfeee2'); P.rect(0, 98, 320, 2, '#2ab0a0');
    P.rect(0, 147, 320, 33, '#eef2f6'); for (let y = 148; y < 180; y += 8) for (let x = 0; x < 320; x += 16) P.rect(x + (y % 16 ? 0 : 8), y, 8, 8, '#cfd8e2'); P.rect(0, 147, 320, 1, '#ffffff');
    for (const x of [96, 226]) { P.rect(x, 26, 42, 40, '#ffffff'); P.rect(x + 2, 28, 38, 36, '#9ad8f0'); P.rect(x + 20, 28, 2, 36, '#ffffff'); P.cloud(x + 12, 40, 3); }
    P.rect(150, 14, 22, 7, '#ff5c5c'); P.rect(157, 7, 8, 21, '#ff5c5c');
    P.rect(28, 112, 52, 35, '#ffffff'); P.rect(26, 110, 56, 3, '#2ab0a0'); P.rect(58, 96, 16, 12, OUT); P.rect(60, 98, 12, 8, '#5ab8ff'); P.rect(64, 108, 4, 2, OUT); P.rect(34, 120, 40, 2, '#bfeee2');
    P.rect(12, 120, 8, 27, '#c98e5a'); P.blob(16, 112, 8, '#2a7a44', '#3a9a58', '#62c870');
    P.rect(112, 74, 22, 30, '#ffffff'); for (let i = 0; i < 5; i++) P.rect(116 + i, 78 + i * 5, 14 - i * 2, 2, OUT);
    for (const bx of [192, 238, 282]) { P.rect(bx - 2, 108, 3, 39, '#9aa6c8'); P.rect(bx, 120, 36, 6, '#ffffff'); P.rect(bx + 9, 118, 27, 8, '#5ab8ff'); P.rect(bx + 9, 118, 27, 1, '#bfe3ff'); P.rect(bx + 1, 116, 8, 5, '#ffffff'); P.rect(bx, 126, 36, 3, '#9aa6c8'); P.rect(bx + 1, 129, 2, 18, '#9aa6c8'); P.rect(bx + 33, 129, 2, 18, '#9aa6c8'); }
  },
  temple: P => {
    P.rect(0, 0, 320, 147, '#f6efe0'); P.rect(0, 110, 320, 37, '#efe4cc'); P.rect(0, 14, 320, 4, '#ffd23f'); for (let x = 0; x < 320; x += 8) { P.rect(x + 2, 15, 3, 2, '#3a7ad6'); }
    P.rect(0, 108, 320, 2, '#ffd23f'); for (let x = 0; x < 320; x += 12) P.rect(x + 4, 120, 4, 4, '#3ab0b8');
    const arch = (cx, top, w, h, deep) => { P.rect(cx - w / 2 - 2, top, w + 4, h + 2, '#ffd23f'); P.ellipse(cx, top, w / 2 + 2, w / 2 + 2, '#ffd23f'); P.rect(cx - w / 2, top, w, h, deep); P.ellipse(cx, top, w / 2, w / 2, deep);
      for (let y = top - w / 2 + 4; y < top + h - 2; y += 6) for (let x = cx - w / 2 + 3; x < cx + w / 2 - 2; x += 6) { P.px(x, y, '#ffd23f'); P.px(x + 3, y + 3, '#8ad8ff'); } };
    for (const cx of [34, 104, 216, 286]) arch(cx, 46, 26, 54, '#3a7ad6');
    arch(160, 40, 44, 104, '#2a5ab0'); P.rect(146, 112, 28, 32, '#3ab0b8'); for (let y = 116; y < 142; y += 6) for (let x = 149; x < 172; x += 6) P.rect(x, y, 3, 3, '#ffd23f');
    for (const x of [68, 252]) { P.rect(x - 6, 22, 12, 125, '#ffffff'); P.rect(x - 2, 22, 2, 125, '#efe4cc'); P.rect(x - 8, 22, 16, 4, '#ffd23f'); P.rect(x - 8, 141, 16, 6, '#ffd23f'); }
    P.rect(159, 0, 2, 20, '#c8a060'); P.ellipse(160, 26, 28, 5, '#ffd23f'); P.ellipse(160, 26, 24, 3, '#fff0a0'); for (let i = 0; i < 9; i++) P.rect(136 + i * 6, 30, 2, 3, '#fff6c2');
    P.rect(0, 147, 320, 33, '#b8384a'); P.rect(0, 148, 320, 2, '#ffd23f'); P.rect(0, 176, 320, 2, '#ffd23f'); for (let x = 0; x < 320; x += 20) { P.rect(x + 3, 153, 14, 20, '#c84a5a'); P.rect(x + 8, 159, 4, 8, '#ffd23f'); P.px(x + 10, 156, '#3ab0b8'); P.px(x + 10, 170, '#3ab0b8'); }
  },
  park: P => {
    P.bands([[40, '#4f97f2'], [40, '#64aaf6'], [100, '#7dbcf8']]); P.circle(280, 22, 11, '#ffe066'); P.cloud(60, 26, 8); P.cloud(190, 34, 7);
    P.hills(112, 4, 14, '#7cc99c', '#8ad8a8'); for (const x of [14, 110, 206, 306]) P.tree(x, 136, 10, ['#2a7a44', '#3a9a58', '#62c870']);
    P.ground('#7ad86e', '#5cc864', '#d9c8a0', '#c8b890'); P.flowers(0, 320, 150, 158, 40, ['#ff8cc6', '#ffffff', '#ffe066', '#c890ff']);
    P.rect(42, 92, 3, 55, '#c43a3a'); P.rect(86, 92, 3, 55, '#c43a3a'); P.rect(40, 90, 51, 4, '#e8642c');
    P.ellipse(160, 141, 32, 7, '#9aa6c8'); P.ellipse(160, 140, 28, 5, '#5ab8ff'); P.rect(158, 108, 4, 32, '#c8c8d8'); P.ellipse(160, 108, 11, 3, '#c8c8d8'); P.ellipse(160, 107, 9, 2, '#5ab8ff');
    for (const x of [108, 194]) { P.rect(x, 134, 22, 2, '#a86e3e'); P.rect(x, 130, 22, 2, '#a86e3e'); P.rect(x + 1, 136, 2, 11, '#6a4422'); P.rect(x + 19, 136, 2, 11, '#6a4422'); }
    P.rect(236, 118, 38, 24, '#ffffff'); P.rect(236, 118, 38, 2, '#ff8cc6'); for (let x = 234; x < 276; x += 8) { P.rect(x, 98, 4, 8, '#ff8cc6'); P.rect(x + 4, 98, 4, 8, '#ffffff'); } P.rect(238, 106, 2, 12, '#c8c8d8'); P.rect(270, 106, 2, 12, '#c8c8d8');
    P.circle(244, 144, 3, OUT); P.circle(266, 144, 3, OUT); for (const [x, c] of [[246, '#ff8cc6'], [255, '#ffe9c4'], [264, '#7ad86e']]) { P.circle(x, 124, 3, c); P.tri(x, 127, 134, 2, '#e0a050', '#c08030', '#d09040'); }
  },
  river: P => {
    P.bands([[40, '#64aaf6'], [30, '#7dbcf8'], [110, '#93cbf9']]); P.circle(60, 24, 10, '#ffe066'); P.cloud(200, 24, 8); P.cloud(290, 34, 6);
    P.hills(78, 5, 18, '#5cb878', '#7ad88e'); for (let x = 6; x < 320; x += 22) P.tree(x, 92, 6, ['#2a7a44', '#3a9a58', '#62c870']);
    P.rect(0, 92, 320, 55, '#3a8ad6'); P.rect(0, 92, 320, 2, '#8ac8ff'); for (let y = 98; y < 146; y += 5) for (let x = (y * 7) % 18; x < 320; x += 18) P.rect(x, y, 7, 1, '#6aaeee');
    P.rect(0, 145, 320, 3, '#d9c8a0'); P.rect(0, 147, 320, 33, '#c9b89a'); P.rect(0, 147, 320, 2, '#e0d2b0'); for (let y = 152; y < 180; y += 6) for (let x = (y * 5) % 14; x < 320; x += 14) P.px(x, y, '#b8a888');
    for (const x of [10, 22, 296, 308]) for (let i = 0; i < 4; i++) { P.rect(x + i * 2, 128 - i * 3, 1, 19 + i * 3, '#4a8a3a'); P.rect(x + i * 2, 126 - i * 3, 2, 5, '#8a5a2a'); }
    P.rect(70, 112, 30, 5, '#b8743a'); P.rect(72, 117, 26, 3, '#8a5226'); P.rect(84, 98, 1, 14, '#8a5226'); P.tri(86, 98, 110, 8, '#ffffff', '#e8e8f0', '#ffffff');
  },
};
const ROOMS = {
  home: { name: 'Мой дом', w: 2560, music: 'meadow', hint: 'Ходи по дому и нажимай на вещи!', pool: [1620, 2220],
    npcs: [{ sid: 'cat', x: 700, range: 110, say: 'Мур! Я твой котик!' }],
    objs: [
      { x: 180, name: 'Кровать', act: () => { RS.sleep = 3; SFX.click(); } },
      { x: 428, name: 'Шкаф', act: () => { ROOM_BACK = 'home'; go('wardrobe'); } },
      { x: 600, name: 'Туалетный столик', act: () => go('beauty', 'home') },
      { x: 800, name: 'Телевизор', act: () => { RS.tv = !RS.tv; SFX.click(); } },
      { x: 1040, name: 'Кухня', act: () => { say(pick(['Ням! Вкусное яблоко!', 'Ням! Йогурт с клубникой!', 'Ням! Печенье с молоком!', 'Ням! Банан!'])); RS.hearts = 1.5; SFX.pet(); } },
      { x: 1920, name: 'Бассейн', act: () => say('Иди прямо в воду — и плавай! Прыжок, чтобы выпрыгнуть.') },
      { x: 2420, name: 'Мяч', act: () => { RS.ballV = -900; SFX.jump(); } },
    ] },
  hospital: { name: 'Больница', w: 1280, music: 'angels', hint: 'Вылечи игрушечных мишек и покажись доктору!',
    npcs: [{ p: { hair: '#2a1f3e', shirt: '#ffffff', pants: '#5ab8ff', long: true }, scale: 7, x: 380, range: 30, say: 'Здравствуй! Доктор ждёт тебя!' }, { p: { hair: '#8a5232', shirt: '#ffffff', pants: '#2ab0a0', long: false }, scale: 8, x: 560, range: 0, doctor: true, say: 'Я доктор. Подходи!' }],
    objs: [
      { x: 220, name: 'Регистратура', act: () => say('Добро пожаловать в больницу! Тут лечат и людей, и игрушки.') },
      { x: 560, name: 'Доктор', act: () => doctorCheck() },
      { x: 840, name: 'Мишка', bear: 0, act: o => healBear(o) },
      { x: 1024, name: 'Мишка', bear: 1, act: o => healBear(o) },
      { x: 1200, name: 'Мишка', bear: 2, act: o => healBear(o) },
    ] },
  temple: { name: 'Храм', w: 1280, music: 'angels', hint: 'Здесь тихо и красиво',
    npcs: [],
    objs: [
      { x: 300, name: 'Окна с узорами', act: () => say('Какие красивые узоры: синие, золотые и бирюзовые!') },
      { x: 640, name: 'Люстра', act: () => { RS.lamp = !RS.lamp; SFX.magic(); } },
      { x: 960, name: 'Тихое место', act: () => { RS.calm = 6; say('Здесь тихо и спокойно. Можно отдохнуть и подумать о хорошем.'); } },
    ] },
  park: { name: 'Городской парк', w: 1280, music: 'meadow', hint: 'Качели, фонтан желаний и мороженое!',
    npcs: [{ sid: 'dog', x: 760, range: 120, say: 'Гав! Погладь меня!' }, { p: { hair: '#f2c14e', shirt: '#ff8cc6', long: true, dress: true }, scale: 6, x: 1150, range: 60, say: 'Привет! Покачаемся на качелях?' }],
    objs: [
      { x: 260, name: 'Качели', act: () => { RS.swing = 5; SFX.jump(); } },
      { x: 640, name: 'Фонтан желаний', act: () => { if (save.coins < 1) { say('Нужна 1 монетка, чтобы загадать желание.'); return; } save.coins--; persist(); RS.wish = 2.5; SFX.magic(); say('Монетка в фонтане! Желание загадано!'); } },
      { x: 1020, name: 'Мороженое', act: () => { if (save.coins < 2) { say('Мороженое стоит 2 монетки. Собери монетки на уровнях!'); return; } save.coins -= 2; persist(); RS.ice = pick(['#ff8cc6', '#ffe9c4', '#7ad86e', '#8a5a3a']); RS.iceT = 4; SFX.buy(); say(pick(['Клубничное! Ням!', 'Ванильное! Ням!', 'Фисташковое! Ням!', 'Шоколадное! Ням!'])); } },
    ] },
  river: { name: 'Река', w: 1280, music: 'meadow', hint: 'Подойди к воде и полови рыбку!',
    npcs: [],
    objs: [
      { x: 340, name: 'Лодочка', act: () => say('Лодочка качается на волнах. Буль-буль!') },
      { x: 700, name: 'Рыбалка', act: () => fishAction() },
    ] },
};
let RS = null;
function doctorCheck() {
  if (RS.check > 0) return; RS.check = 2.6; SFX.click();
}
function healBear(o) {
  if (RS.healed[o.bear]) { say('Этот мишка уже здоров!'); return; }
  RS.healed[o.bear] = true; RS.bearHearts[o.bear] = 1.6; SFX.pet();
  if (RS.healed.every(Boolean)) { const g = addCoins(3); persist(); SFX.win(); say('Все мишки здоровы! Спасибо, доктор!' + (g ? ' +' + g + ' ' + coinWord(g) : '')); }
  else say('Мишке наложили повязку. Ему уже лучше!');
}
function fishAction() {
  const F = RS.fish;
  if (!F.phase) { F.phase = 'wait'; F.t = rnd(1.5, 4); SFX.jump(); say('Закинули удочку… ждём, пока клюнет!'); }
  else if (F.phase === 'wait') say('Тише-тише… ещё не клюёт!');
  else if (F.phase === 'bite') { F.phase = 'caught'; F.kind = Math.random() < 0.1 ? 4 : Math.floor(Math.random() * 4); SFX.star(); }
}

SCENES.room = {
  enter(id) {
    const def = ROOMS[id];
    if (!bgCache['room_' + id]) bgCache['room_' + id] = makeBg(ROOM_BG[id], def.w / 4);
    const at = ROOM_AT; ROOM_AT = null;
    RS = { id, def, P: { x: at != null ? at : id === 'home' ? 1180 : 100, y: FLOOR, vy: 0, face: id === 'home' ? -1 : 1, ground: true, walk: 0, vx: 0 }, cam: 0, near: null, parts: [],
      npcs: def.npcs.map(n => ({ ...n, home: n.x, t: Math.random() * 6, face: -1, bubble: 0, hearts: 0 })),
      tv: false, sleep: 0, hearts: 0, ballY: 0, ballV: 0, check: 0, healed: [false, false, false], bearHearts: [0, 0, 0], lamp: true, calm: 0, swing: 0, wish: 0, iceT: 0, fish: { phase: null, t: 0 } };
  },
  update(dt) {
    const P = RS.P, def = RS.def; music(dt, def.music);
    for (const k of ['sleep', 'hearts', 'calm', 'swing', 'wish', 'iceT']) RS[k] = Math.max(0, RS[k] - dt);
    RS.bearHearts = RS.bearHearts.map(h => h - dt);
    if (RS.check > 0) { RS.check -= dt; if (RS.check <= 0) { RS.check = 0; SFX.win(); if (!RS.checked) { RS.checked = true; const g = addCoins(1); persist(); say('Доктор: «Ты совершенно здоров! Держи витаминку»' + (g ? ' +1 монетка' : '')); } else say('Доктор: «Ты здоров! Приходи ещё»'); } }
    // рыбалка
    const F = RS.fish;
    if (F.phase === 'wait') { F.t -= dt; if (F.t <= 0) { F.phase = 'bite'; F.t = 1.3; SFX.coin(); say('Клюёт! Жми скорее!'); } }
    else if (F.phase === 'bite') { F.t -= dt; if (F.t <= 0) { F.phase = null; say('Рыбка уплыла. Попробуй ещё раз!'); } }
    if (F.phase && F.phase !== 'caught' && Math.abs(P.x - 700) > 160) F.phase = null;
    // мяч во дворе
    RS.ballV += 2000 * dt; RS.ballY = Math.min(0, RS.ballY + RS.ballV * dt); if (RS.ballY === 0) RS.ballV = RS.ballV > 300 ? -RS.ballV * 0.5 : 0;
    for (const p of RS.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.t -= dt; } RS.parts = RS.parts.filter(p => p.t > 0);
    for (const n of RS.npcs) { n.t += dt; n.x = n.home + Math.sin(n.t * 0.5) * (n.range || 0); n.face = Math.cos(n.t * 0.5) > 0 ? 1 : -1; n.bubble -= dt; n.hearts -= dt; }
    if (RS.reveal) RS.reveal.t += dt;
    const busy = RS.sleep > 0 || RS.swing > 0 || F.phase === 'caught' || !!RS.reveal;
    const left = keys.ArrowLeft || keys.KeyA || touching(PAD.left), right = keys.ArrowRight || keys.KeyD || touching(PAD.right);
    const jump = keys.ArrowUp || keys.KeyW || touching(PAD.up) || touching(PAD.jump);
    const swim = def.pool && P.x > def.pool[0] && P.x < def.pool[1];
    P.vx = busy ? 0 : (right ? 1 : 0) - (left ? 1 : 0); if (P.vx) { P.face = P.vx; P.walk += dt * (swim ? 5 : 9); }
    P.x = clamp(P.x + P.vx * (swim ? 200 : 340) * dt, 40, def.w - 40);
    const floor = swim ? FLOOR + 66 : FLOOR;
    if (jump && P.ground && !busy) { P.vy = swim ? -700 : -950; P.ground = false; SFX.jump(); }
    P.vy += 2300 * dt; P.y += P.vy * dt; if (P.y >= floor) { if (!P.ground && swim && P.vy > 300) for (let i = 0; i < 14; i++) RS.parts.push({ x: P.x + rnd(-40, 40), y: FLOOR, vx: rnd(-150, 150), vy: rnd(-420, -150), t: 0.7, c: pick(['#ffffff', '#8ad8ff']) }); P.y = floor; P.vy = 0; P.ground = true; }
    if (swim && P.vx && Math.random() < 0.3) RS.parts.push({ x: P.x - P.face * 30, y: FLOOR, vx: rnd(-60, 60), vy: rnd(-160, -60), t: 0.5, c: '#ffffff' });
    RS.swim = swim;
    RS.cam = clamp(Math.round((P.x - 640) / 4) * 4, 0, def.w - W);
    RS.near = def.objs.find(o => Math.abs(o.x - P.x) < 100) || null;
    if (def.update) def.update(dt);
  },
  draw() {
    const P = RS.P, def = RS.def, cam = RS.cam, id = RS.id;
    ctx.drawImage(bgCache['room_' + id], cam / 4, 0, 320, 180, 0, 0, W, H);
    ctx.save(); ctx.translate(-cam, 0);
    // живые вещи в комнатах
    if (id === 'home') {
      if (RS.tv) { ctx.fillStyle = '#2a2a3a'; ctx.fillRect(732, 396, 136, 96); const cols = ['#ff5a6a', '#ffa14a', '#ffe066', '#6ad66a', '#5ab8ff', '#c07aff']; for (let i = 0; i < 6; i++) { ctx.fillStyle = cols[(i + Math.floor(T * 4)) % 6]; ctx.fillRect(732, 396 + i * 10, 136, 10); } const c = npcSprite('cat', 3).r; ctx.drawImage(c, 760 + Math.sin(T * 2) * 40, 470 - c.height - Math.abs(Math.sin(T * 6)) * 14); }
      const bx = 2420, by = FLOOR - 36 + RS.ballY; ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(bx, by, 32, 0, 6.29); ctx.fill(); ['#ff5c5c', '#ffffff', '#5ab8ff', '#ffd23f'].forEach((c, i) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(bx, by); ctx.arc(bx, by, 28, i * 1.57 + T * 0.5 * (RS.ballV ? 4 : 0), (i + 1) * 1.57 + T * 0.5 * (RS.ballV ? 4 : 0)); ctx.fill(); });
    }
    if (id === 'hospital') [840, 1024, 1200].forEach((x, i) => {
      const ok = RS.healed[i], y = 472 - TEDDY.height + (ok ? Math.abs(Math.sin(T * 4 + i)) * -8 : 0);
      ctx.drawImage(TEDDY, x - TEDDY.width / 2, y);
      if (ok) { ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 18, y + 4, 12, 4); ctx.fillRect(x - 14, y, 4, 12); }
      else { ctx.fillStyle = '#ffffff'; ctx.fillRect(x + 4, y + 26, 18, 3); ctx.fillStyle = '#ff3b3b'; ctx.fillRect(x + 18, y + 26, 4, 3); if (Math.floor(T * 2 + i) % 2) text('Ай!', x, y - 16, 18, '#2a88d0', 'center', 700); }
      if (RS.bearHearts[i] > 0) for (let k = 0; k < 3; k++) ctx.drawImage(ART.heart, x - 30 + k * 22, y - 30 - (1.6 - RS.bearHearts[i]) * 40 - k * 6);
      hotspot([x - TEDDY.width / 2 - cam, y, TEDDY.width, TEDDY.height], () => healBear(def.objs[2 + i]));
    });
    if (id === 'temple') {
      if (RS.lamp) for (let i = 0; i < 9; i++) if ((i + Math.floor(T * 3)) % 3) { ctx.fillStyle = 'rgba(255, 246, 194, 0.9)'; ctx.fillRect(544 + i * 24, 120, 8, 12); }
      if (RS.calm > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, RS.calm) * 0.35; ctx.fillStyle = '#fff6c2'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(560 + i * 40, 160); ctx.lineTo(300 + i * 160, 600); ctx.lineTo(380 + i * 160, 600); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    }
    if (id === 'park') {
      for (let i = 0; i < 8; i++) { const u = (T * 1.2 + i / 8) % 1; ctx.fillStyle = '#bfe3ff'; ctx.fillRect(640 + Math.cos(i * 0.8) * u * 60, 432 - Math.sin(u * Math.PI) * 50 + u * 90, 6, 6); }
      if (RS.wish > 0) for (let i = 0; i < 10; i++) { const a = T * 3 + i * 0.63; ctx.fillStyle = ['#ffd23f', '#ff8cc6', '#ffffff'][i % 3]; ctx.fillRect(640 + Math.cos(a) * 90, 470 + Math.sin(a) * 40 - (2.5 - RS.wish) * 60, 8, 8); }
    }
    if (id === 'river') {
      const d = DUCK; for (let k = 0; k < 2; k++) { const x = 300 + k * 520 + Math.sin(T * 0.4 + k * 2) * 120, dir = Math.cos(T * 0.4 + k * 2) > 0 ? 1 : -1, im = dir > 0 ? d.r : d.l, y = 470 + k * 40 + Math.sin(T * 3 + k) * 3; ctx.drawImage(im, x - im.width / 2, y); hotspot([x - im.width / 2 - cam, y, im.width, im.height], () => { say('Кря-кря!'); SFX.pet(); }); }
    }
    if (def.draw) def.draw(cam);
    // жители и животные
    for (const n of RS.npcs) {
      const s = n.sid ? npcSprite(n.sid, 6) : personSprite(n.p, n.scale), im = n.face > 0 ? s.r : s.l, y = FLOOR - im.height;
      ctx.drawImage(im, Math.round(n.x - im.width / 2), y);
      if (n.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, n.x - 30 + i * 22, y - 30 - (1.5 - n.hearts) * 40 - i * 6);
      const bub = n.doctor && RS.check > 0 ? (RS.check > 1.3 ? 'Дыши глубже…' : 'Всё отлично!') : n.bubble > 0 ? n.say : null;
      if (bub) { ctx.font = `700 20px ${FONT}`; const tw = ctx.measureText(bub).width + 30; rr(n.x - tw / 2, y - 62, tw, 44, 12, '#ffffff', null, 3); text(bub, n.x, y - 40, 20, OUT, 'center'); }
      hotspot([n.x - im.width / 2 - cam, y, im.width, im.height], () => { n.hearts = 1.5; n.bubble = 2.5; SFX.pet(); });
    }
    // герой
    const legs = !P.ground ? 'jump' : P.vx ? (Math.floor(P.walk) % 2 ? 'walkA' : 'walkB') : 'idle';
    if (RS.sleep > 0) { /* спит в кровати */ }
    else if (RS.swing > 0) {
      const sx = 260, a = Math.sin(T * 3) * 0.55; ctx.save(); ctx.translate(sx, 372); ctx.rotate(a); ctx.fillStyle = '#6a4422'; ctx.fillRect(-46, 0, 4, 200); ctx.fillRect(42, 0, 4, 200); ctx.fillRect(-52, 196, 104, 10); drawGirl(0, 206, 1, 'jump', false, save.look, save.fairy, false); ctx.restore();
    } else {
      if (id === 'park') { ctx.save(); ctx.translate(260, 372); ctx.rotate(Math.sin(T * 1.5) * 0.08); ctx.fillStyle = '#6a4422'; ctx.fillRect(-46, 0, 4, 200); ctx.fillRect(42, 0, 4, 200); ctx.fillRect(-52, 196, 104, 10); ctx.restore(); }
      drawGirl(P.x, P.y, P.face, RS.swim ? (P.vx ? legs : 'idle') : legs, false, save.look, save.fairy, false);
      drawBuddy(P);
      if (RS.hearts > 0) for (let i = 0; i < 3; i++) ctx.drawImage(ART.heart, P.x - 30 + i * 22, P.y - 220 - (1.5 - RS.hearts) * 40 - i * 6);
      if (RS.iceT > 0) { const hx = P.x + P.face * 46, hy = P.y - 96; ctx.fillStyle = '#d09040'; ctx.beginPath(); ctx.moveTo(hx - 10, hy); ctx.lineTo(hx + 10, hy); ctx.lineTo(hx, hy + 28); ctx.fill(); ctx.fillStyle = RS.ice; ctx.beginPath(); ctx.arc(hx, hy - 4, 12, 0, 6.29); ctx.fill(); }
    }
    if (id === 'home' && RS.swim) { ctx.fillStyle = 'rgba(58, 176, 232, 0.78)'; ctx.fillRect(def.pool[0] - 12, FLOOR - 2, def.pool[1] - def.pool[0] + 24, 84); ctx.fillStyle = '#8ad8ff'; for (let x = def.pool[0]; x < def.pool[1]; x += 40) ctx.fillRect(x + Math.sin(T * 3 + x) * 8, FLOOR - 2, 22, 4); }
    if (id === 'river') {
      const F = RS.fish, hx = P.x + P.face * 40, hy = P.y - 110;
      if (F.phase && F.phase !== 'caught') { const fx = P.x + P.face * 250, fy = 470 + (F.phase === 'bite' ? 10 + Math.sin(T * 30) * 8 : Math.sin(T * 3) * 4); ctx.strokeStyle = '#6a4422'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(hx, hy + 40); ctx.lineTo(hx + P.face * 70, hy - 50); ctx.stroke(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hx + P.face * 70, hy - 50); ctx.lineTo(fx, fy); ctx.stroke(); ctx.fillStyle = OUT; ctx.fillRect(fx - 7, fy - 9, 14, 18); ctx.fillStyle = '#ff3b3b'; ctx.fillRect(fx - 5, fy - 7, 10, 7); ctx.fillStyle = '#ffffff'; ctx.fillRect(fx - 5, fy, 10, 7); }
    }
    for (const p of RS.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 7, 7); }
    ctx.restore();
    // сон: темно, луна и «Zzz»
    if (RS.sleep > 0) { const k = RS.sleep > 2.5 ? (3 - RS.sleep) * 2 : RS.sleep > 0.5 ? 1 : RS.sleep * 2; ctx.fillStyle = `rgba(16, 10, 40, ${0.88 * k})`; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = k; ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.arc(1000, 160, 50, 0, 6.29); ctx.fill(); for (let i = 0; i < 3; i++) text('Z', 220 - cam + i * 40, 380 - i * 40 - (T * 20 % 20), 30 + i * 8, '#ffffff', 'center'); ctx.globalAlpha = 1; if (RS.sleep < 0.6) text('Доброе утро!', 640, 300, 44, '#ffd23f', 'center', 700, OUT); }
    if (RS.calm > 0) { ctx.fillStyle = `rgba(255, 240, 200, ${Math.min(1, RS.calm) * 0.12})`; ctx.fillRect(0, 0, W, H); }
    // открываем найденный подарок
    if (RS.reveal) {
      const r = RS.reveal; buttons = []; dim(0.6); panel(430, 170, 420, 380);
      if (r.t < 1.2) { const sh = Math.sin(r.t * 40) * 6 * (r.t > 0.5 ? 1 : 0.3); giftBox(580 + sh, 280, 120, r.col); text('Открываем подарок…', 640, 470, 24, '#ffffff', 'center'); }
      else { if (r.draw) r.draw(640, 330); else { const s = giftSprite(r.id, 9); ctx.drawImage(s, 640 - s.width / 2, 330 - s.height / 2); } text(r.name, 640, 440, 26, '#ffd23f', 'center', 700, OUT); if (r.sub) text(r.sub, 640, 470, 18, '#ffffff', 'center'); button('Ура!', 540, 486, 200, 54, () => { RS.reveal = null; }, 'green'); }
      return;
    }
    // пойманная рыбка
    if (RS.fish.phase === 'caught') {
      buttons = []; dim(0.55); panel(390, 170, 500, 380);
      const k = RS.fish.kind, im = fishSprite(k, 12); ctx.drawImage(im, 640 - im.width / 2, 250 + Math.sin(T * 6) * 6);
      text(FISH[k][0] + '!', 640, 380, 36, '#ffd23f', 'center', 700, OUT);
      text(k === 4 ? 'Золотая рыбка исполняет желания!' : 'Какая красивая рыбка!', 640, 425, 22, '#ffffff', 'center');
      button('Отпустить в речку', 470, 462, 340, 64, () => { const bonus = addCoins(k === 4 ? 5 : 1); persist(); RS.fish.phase = null; SFX.pet(); say('Плыви, рыбка! Спасибо тебе' + (bonus ? ': +' + bonus + ' ' + coinWord(bonus) : '!')); for (let i = 0; i < 16; i++) RS.parts.push({ x: P.x + P.face * 250, y: 470, vx: rnd(-200, 200), vy: rnd(-400, -100), t: 0.8, c: pick(['#ffffff', '#8ad8ff']) }); }, 'pink', 26);
      return;
    }
    backButton(() => roomExit()); coinBadge();
    plaque(def.name, RS.near ? 'Нажми зелёную кнопку: ' + RS.near.name : RS.swim ? 'Ты плаваешь! Прыжок — выпрыгнуть' : typeof def.hint === 'function' ? def.hint() : def.hint);
    controls(true);
    const Lb = PAD.laser; rr(Lb[0], Lb[1], Lb[2], Lb[3], 16, RS.near ? 'rgba(76, 207, 106, 0.95)' : 'rgba(255, 140, 198, 0.95)', '#ffffff', 4);
    if (RS.near) text('Нажать', Lb[0] + Lb[2] / 2, Lb[1] + Lb[3] / 2, 22, '#ffffff', 'center', 700, 'rgba(0,0,0,0.25)'); else ctx.drawImage(ART.heartBig, Lb[0] + 36, Lb[1] + 36);
    hotspot(Lb, () => roomAction());
    if (def.w > W) { rr(490, 140, 300, 22, 8, 'rgba(36,40,92,0.85)', '#a9b4f0', 2); ctx.fillStyle = '#ff5c9a'; ctx.fillRect(494 + P.x / def.w * 284, 143, 8, 16); }
    for (const k of ['left', 'right', 'up', 'jump', 'laser']) pressGlow(PAD[k], touching(PAD[k]));
  },
  key(code) {
    if (code === 'Escape') { if (RS.reveal) RS.reveal = null; else if (RS.fish.phase === 'caught') RS.fish.phase = null; else roomExit(); }
    if (code === 'Space' || code === 'Enter') { if (RS.reveal) { if (RS.reveal.t > 1.2) RS.reveal = null; } else roomAction(); }
  },
};
function roomExit() { const d = RS.def; if (d.back) { ROOM_AT = d.backAt != null ? d.backAt : null; go('room', d.back); } else if (d.exit) go(d.exit, RS.id); else go('city', RS.id); }
function roomAction() {
  if (RS.near) { RS.near.act(RS.near); return; }
  let best = null, d = 1e9; for (const n of RS.npcs) { const dd = Math.abs(n.x - RS.P.x); if (dd < d) { d = dd; best = n; } }
  if (best && d < 200) { best.hearts = 1.5; best.bubble = 2.5; SFX.pet(); } else say('Подойди поближе к вещам и нажимай!');
}
