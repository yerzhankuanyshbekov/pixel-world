// ===== Пиксельный мир — праздничные улицы: у каждого праздника 3 подарка, они заканчиваются =====
'use strict';
// ---------- новые подарки (по 2 на праздник; третий уже был в игре) ----------
Object.assign(GIFT_ART, {
  kozhe: [['..W...W.....', '...W...W....', '..W...W.....', 'KKKKKKKKKKKK', 'KWWWWWWWWWWK', 'KWwWWwWWwWWK', '.KWWWWWWWWK.', '..KBBBBBBK..', '...KKKKKK...', '....KWWK....', '...KKKKKK...'], { K: OUT, W: '#ffffff', w: '#e0c890', B: '#2a88d0' }],
  baursak: [['....KKKK....', '...KYYYYK...', '..KKYyyYKK..', '.KYYKKKKYYK.', '.KYyYKKYyYK.', 'KKKKKKKKKKKK', 'KWWWWWWWWWWK', '.KBWBWBWBWK.', '..KKKKKKKK..'], { K: OUT, Y: '#e8a84a', y: '#c8803a', W: '#ffffff', B: '#2a88d0' }],
  medal: [['.KK....KK.', '.KBK..KBK.', '..KBKKBK..', '...KBBK...', '...KKKK...', '..KYYYYK..', '.KYYWYYYK.', '.KYWYYYYK.', '.KYYYYYYK.', '..KYYYYK..', '...KKKK...'], { K: OUT, B: '#2ab0e0', Y: '#ffd23f', W: '#fff6c2' }],
  baiterek: [['...KKK...', '..KYYYK..', '.KYYWYYK.', '.KYYYYYK.', '..KYYYK..', '.K.KWK.K.', '.KWKWKWK.', '..KWWWK..', '...KWK...', '...KWK...', '...KWK...', '...KWK...', '..KWWWK..', '.KKKKKKK.'], { K: OUT, W: '#ffffff', Y: '#ffd23f' }],
  pumpkin: [['.....KK.....', '....KGGK....', '..KKKKKKKK..', '.KOOOOOOOOK.', 'KOOYYOOYYOOK', 'KOOYYOOYYOOK', 'KOOOOOOOOOOK', 'KOYOYYYYOYOK', 'KOOYYYYYYOOK', '.KOOOOOOOOK.', '..KKKKKKKK..'], { K: OUT, O: '#ff8a2a', G: '#2a9a48', Y: '#ffe066' }],
  ghosttoy: [['...KKKK...', '..KWWWWK..', '.KWWWWWWK.', '.KWKWWKWK.', '.KWKWWKWK.', '.KWWWWWWK.', '.KWPWWPWK.', '.KWWKKWWK.', '.KWWWWWWK.', '.KWKWWKWK.', '..K.KK.K..'], { K: OUT, W: '#ffffff', P: '#ff9eb8' }],
  tulips: [['.R...P...Y.', 'RRR.PPP.YYY', 'RRR.PPP.YYY', '.G...G...G.', '..G..G..G..', '...G.G.G...', '....GGG....', '...KWWWK...', '..KWBBBWK..', '..KWWWWWK..', '...KKKKK...'], { R: '#e8302c', P: '#ff8cc6', Y: '#ffd23f', G: '#2a9a48', W: '#ffffff', B: '#ff4f9a', K: OUT }],
  card8: [['KKKKKKKKKKKK', 'KPPPPPPPPPPK', 'KPPPKKKKPPPK', 'KPPKYYYYKPPK', 'KPPKYKKYKPPK', 'KPPKYYYYKPPK', 'KPPKYKKYKPPK', 'KPPKYYYYKPPK', 'KPPPKKKKPPPK', 'KPRPPPPPPRPK', 'KPPPPPPPPPPK', 'KKKKKKKKKKKK'], { K: OUT, P: '#ffc2e0', Y: '#ffd23f', R: '#e8302c' }],
  robot: [['....KK....', '....KRK...', '..KKKKKK..', '..KSSSSK..', '..KSYSYK..', '..KSSSSK..', '..KSKKSK..', 'KKKKKKKKKK', 'KSKBBBBKSK', 'KSKBRRBKSK', 'KSKBBBBKSK', '..KBBBBK..', '..KSK.KSK.', '..KKK.KKK.'], { K: OUT, S: '#c8c8d8', Y: '#5ab8ff', R: '#e8302c', B: '#5a7ab8' }],
  football: [['...KKKK...', '..KWKKWK..', '.KWWWWWWK.', 'KKWWKKWWKK', 'KWWKKKKWWK', 'KWWKKKKWWK', 'KKWWKKWWKK', '.KWWWWWWK.', '..KWKKWK..', '...KKKK...'], { K: OUT, W: '#ffffff' }],
});
GIFTS.push(['kozhe', 'Чаша наурыз-коже', 'Наурыз'], ['baursak', 'Баурсаки', 'Наурыз'], ['medal', 'Медаль', 'День независимости, 16 декабря'], ['baiterek', 'Фигурка Байтерека', 'День независимости, 16 декабря'],
  ['pumpkin', 'Тыква-фонарик', 'Хэллоуин'], ['ghosttoy', 'Игрушка-привидение', 'Хэллоуин'], ['tulips', 'Букет тюльпанов', '8 марта'], ['card8', 'Открытка к 8 Марта', '8 марта'], ['robot', 'Игрушечный робот', 'День мальчиков'], ['football', 'Футбольный мяч', 'День мальчиков']);

// праздники: название, как подписаны подарки в инвентаре, 3 подарка улицы
const HOLIDAYS = [
  { id: 'newyear', name: 'Новый год', label: 'Новый год', icon: 'snowman', col: '#2a9a48' },
  { id: 'nauryz', name: 'Наурыз', label: 'Наурыз', gifts: ['airan', 'kozhe', 'baursak'], icon: 'kozhe', col: '#4ccf6a' },
  { id: 'indep', name: '16 декабря', label: 'День независимости, 16 декабря', gifts: ['flag', 'medal', 'baiterek'], icon: 'flag', col: '#2ab0e0' },
  { id: 'halloween', name: 'Хэллоуин', label: 'Хэллоуин', gifts: ['candyband', 'pumpkin', 'ghosttoy'], icon: 'pumpkin', col: '#ff8a2a' },
  { id: 'march8', name: '8 Марта', label: '8 марта', gifts: ['dress', 'tulips', 'card8'], icon: 'tulips', col: '#ff8cc6' },
  { id: 'boysday', name: 'День мальчиков', label: 'День мальчиков', gifts: ['bmw', 'robot', 'football'], icon: 'robot', col: '#5a7ab8' },
];
const HOL_BOX_X = [520, 1420, 2320];
const holFound = (hid, i) => Array.isArray(save.holBoxes) && save.holBoxes.includes(hid + '_' + i);
const holCount = hid => [0, 1, 2].filter(i => holFound(hid, i)).length;

// ---------- рисунки праздничных улиц (ширина 640 клеток = 2 экрана) ----------
const yurt = (P, x) => { P.rect(x - 22, 122, 44, 25, '#ffffff'); P.ellipse(x, 122, 24, 14, '#ffffff'); P.rect(x - 24, 120, 48, 3, '#c43a3a'); for (let i = -20; i < 20; i += 6) { P.rect(x + i, 128, 3, 3, '#e8302c'); P.rect(x + i + 1, 129, 1, 1, '#ffd23f'); } P.rect(x - 5, 132, 10, 15, '#c43a3a'); P.rect(x - 4, 133, 8, 14, '#e8a84a'); P.rect(x - 2, 107, 4, 3, '#c8a060'); };
const HOL_BG = {
  nauryz: P => {
    P.bands([[40, '#64aaf6'], [40, '#7dbcf8'], [100, '#a0d8ff']]); P.circle(560, 30, 14, '#ffe066'); for (const x of [80, 260, 420]) P.cloud(x, 28, 8);
    P.peaks(112, [[60, 50, 50], [180, 40, 70], [330, 55, 60], [500, 42, 80], [620, 58, 50]], '#9aa6c8', '#ffffff');
    P.hills(118, 4, 20, '#6ad67a', '#8ae08a');
    for (const x of [40, 150, 360, 600]) P.tree(x, 147, 9, ['#e07ab0', '#ff9ed0', '#ffd0e8'], '#6b3f1e');
    for (const x of [90, 250, 470]) yurt(P, x);
    P.rect(316, 138, 60, 4, '#c43a3a'); P.rect(318, 142, 3, 5, '#6a3a1a'); P.rect(371, 142, 3, 5, '#6a3a1a'); for (const [x, c] of [[326, '#ffffff'], [340, '#e8a84a'], [354, '#ffffff'], [366, '#ff8cc6']]) P.ellipse(x, 136, 5, 3, c);
    P.rect(540, 100, 3, 47, '#a86e3e'); P.rect(580, 100, 3, 47, '#a86e3e'); P.rect(536, 98, 50, 3, '#c43a3a');
    P.ground('#7ad86e', '#5cc864', '#c9b89a', '#b8a888'); P.flowers(0, 640, 149, 158, 90, ['#e8302c', '#ffd23f', '#ff8cc6', '#ffffff']);
  },
  indep: P => {
    P.bands([[40, '#0e1a4a'], [40, '#16285e'], [40, '#1e3a7a'], [60, '#2a4a90']]); P.stars(90, 80, ['#ffffff', '#bfe3ff']);
    for (let x = 0; x < 640; x += 14) { const h = 28 + ((x * 7) % 41); P.rect(x, 147 - h, 12, h, '#2a3a6a'); for (let y = 147 - h + 4; y < 143; y += 6) if ((x + y) % 3) P.rect(x + 3, y, 2, 2, '#ffd86a'); }
    const bx = 320; P.rect(bx - 2, 40, 4, 107, '#ffffff'); for (let i = 0; i < 8; i++) { P.rect(bx - 6 - i, 70 + i * 9, 12 + i * 2, 1, '#e8e8f0'); P.px(bx - 7 - i, 69 + i * 9, '#ffffff'); P.px(bx + 6 + i, 69 + i * 9, '#ffffff'); }
    for (let i = 0; i < 9; i++) { P.rect(bx - 12 + i * 3, 46 - (i % 2) * 2, 1, 12, '#ffffff'); } P.circle(bx, 40, 10, '#ffd23f'); P.circle(bx - 3, 37, 3, '#fff6c2');
    for (const x of [90, 200, 440, 560]) { P.rect(x, 80, 2, 67, '#c8c8d8'); P.rect(x + 2, 80, 30, 18, '#2ab0e0'); P.circle(x + 17, 89, 4, '#ffd23f'); P.rect(x + 4, 82, 2, 14, '#ffd23f'); }
    for (let x0 = 0; x0 < 640; x0 += 64) for (let i = 0; i <= 64; i += 4) P.px(x0 + i, 70 + Math.sin(i / 64 * Math.PI) * 8, i % 8 ? '#2ab0e0' : '#ffd23f');
    P.ground('#ffffff', '#eef4fc', '#c8d8f0', '#b0c4e0');
  },
  halloween: P => {
    P.bands([[40, '#1a0a2e'], [40, '#2a1040'], [100, '#3a1a52']]); P.stars(60, 70, ['#ffffff', '#c8a0ff']); P.circle(520, 36, 18, '#fff3b0'); P.circle(514, 31, 4, '#f0e090');
    for (const x of [20, 210, 430, 630]) { P.rect(x - 2, 90, 4, 57, '#2a1a1a'); for (const [dx, dy, l] of [[-1, 100, -14], [1, 96, 12], [-1, 112, -10], [1, 118, 9]]) for (let i = 0; i !== l; i += Math.sign(l)) P.px(x + i, dy - Math.abs(i) / 2, '#2a1a1a'); }
    for (const [x, w, c] of [[70, 56, '#5a3a7a'], [290, 60, '#4a2a6a'], [500, 56, '#5a3a7a']]) { P.rect(x, 105, w, 42, c); P.tri(x + w / 2, 78, 105, w / 2 + 4, '#2a1a3a', '#1a0a2a', '#2a1a3a'); for (const dx of [8, w - 18]) { P.rect(x + dx, 114, 10, 10, '#ffa040'); P.rect(x + dx + 4, 114, 2, 10, '#2a1a3a'); } P.rect(x + w / 2 - 5, 130, 10, 17, '#2a1a1a'); }
    for (let x = 0; x < 640; x += 8) P.rect(x, 136, 2, 11, '#4a3a5a'); P.rect(0, 139, 640, 2, '#4a3a5a');
    P.ground('#4a3a5a', '#3a2a4a', '#2a1a3a', '#4a3a5a');
    for (let i = 0; i < 16; i++) { const x = 30 + i * 40 + (i % 3) * 5; P.ellipse(x, 146, 6, 4, '#ff8a2a'); P.rect(x - 1, 140, 2, 3, '#2a9a48'); if (i % 2) { P.px(x - 2, 145, '#ffe066'); P.px(x + 2, 145, '#ffe066'); } }
  },
  march8: P => {
    P.bands([[40, '#ffc2e0'], [40, '#ffd6ec'], [100, '#ffe8f4']]); for (const x of [60, 220, 380, 560]) P.cloud(x, 26, 8, '#ffffff', '#ffe0f0');
    for (const [x, c] of [[40, '#ff8cc6'], [180, '#c890ff'], [420, '#ffd23f'], [560, '#ff8cc6']]) { P.rect(x, 110, 50, 37, '#ffffff'); for (let i = 0; i < 50; i += 8) { P.rect(x + i, 102, 4, 8, c); P.rect(x + i + 4, 102, 4, 8, '#ffffff'); } for (let i = 0; i < 5; i++) { P.rect(x + 4 + i * 9, 124, 7, 8, '#9aa6c8'); P.circle(x + 7 + i * 9, 120, 3, ['#e8302c', '#ff8cc6', '#ffd23f', '#c890ff', '#ffffff'][i]); } }
    const ring = (cx, cy, r) => { for (let a = 0; a < 6.28; a += 0.2) { const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; P.circle(x, y, 2, ['#e8302c', '#ff8cc6', '#ffd23f'][Math.round(a * 5) % 3]); P.px(x, y, '#ffffff'); } };
    ring(320, 70, 13); ring(320, 104, 17); P.rect(318, 121, 4, 26, '#2a9a48');
    for (let x0 = 0; x0 < 640; x0 += 80) for (let i = 0; i <= 80; i += 10) { const y = 60 + Math.sin(i / 80 * Math.PI) * 10; P.rect(x0 + i - 1, y, 3, 3, '#ff4f9a'); P.px(x0 + i - 2, y, '#ff4f9a'); P.px(x0 + i + 2, y, '#ff4f9a'); }
    P.ground('#7ad86e', '#5cc864', '#f0d8c8', '#e0c8b8'); P.flowers(0, 640, 149, 158, 100, ['#e8302c', '#ff8cc6', '#ffd23f', '#c890ff', '#ffffff']);
  },
  boysday: P => {
    P.bands([[40, '#4f97f2'], [40, '#64aaf6'], [100, '#7dbcf8']]); P.circle(80, 26, 12, '#ffe066'); for (const x of [200, 360, 540]) P.cloud(x, 30, 8);
    P.hills(122, 3, 24, '#7cc99c', '#8ad8a8');
    P.rect(380, 120, 200, 27, '#4ccf6a'); for (let x = 380; x < 580; x += 20) P.rect(x, 120, 10, 27, '#5cd87a'); P.rect(380, 120, 200, 1, '#ffffff'); P.rect(479, 120, 1, 27, '#ffffff');
    for (const gx of [384, 566]) { P.rect(gx, 108, 2, 28, '#ffffff'); P.rect(gx + 10, 108, 2, 28, '#ffffff'); P.rect(gx, 108, 12, 2, '#ffffff'); for (let y = 112; y < 136; y += 4) P.rect(gx + 2, y, 8, 1, '#c8c8d8'); }
    P.rect(120, 70, 30, 77, '#c8c8d8'); P.tri(135, 46, 70, 15, '#e8302c', '#c43a3a', '#e8302c'); P.circle(135, 92, 6, '#5ab8ff'); P.rect(116, 130, 8, 17, '#e8302c'); P.rect(146, 130, 8, 17, '#e8302c'); for (let y = 100; y < 130; y += 6) P.rect(124, y, 22, 1, '#9aa6b8');
    P.rect(220, 104, 40, 43, '#9aa6c8'); P.rect(228, 94, 24, 12, '#9aa6c8'); P.rect(232, 98, 5, 4, '#5ab8ff'); P.rect(243, 98, 5, 4, '#5ab8ff'); P.rect(238, 86, 4, 8, '#c8c8d8'); P.circle(240, 85, 3, '#e8302c'); P.rect(212, 108, 8, 22, '#9aa6c8'); P.rect(260, 108, 8, 22, '#9aa6c8'); P.rect(228, 112, 24, 14, '#5a7ab8');
    for (const x of [30, 300, 620]) { P.rect(x, 90, 2, 57, '#c8c8d8'); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) P.rect(x + 2 + i * 5, 90 + j * 5, 5, 5, (i + j) % 2 ? '#ffffff' : OUT); }
    P.ground('#7ad86e', '#5cc864', '#c9b89a', '#b8a888'); P.flowers(0, 640, 150, 156, 40, ['#ffffff', '#ffe066']);
  },
};
Object.assign(ROOM_BG, Object.fromEntries(Object.entries(HOL_BG).map(([k, f]) => ['hol_' + k, f])));

// подарки на улице: подходишь — коробка открывается; найденные больше не появляются
function holBoxes(h) {
  return {
    update: () => {
      if (RS.reveal) return;
      HOL_BOX_X.forEach((x, i) => {
        if (holFound(h.id, i) || Math.abs(RS.P.x - x) > 60) return;
        if (!Array.isArray(save.holBoxes)) save.holBoxes = [];
        save.holBoxes.push(h.id + '_' + i); const id = h.gifts[i], had = save.gifts.includes(id); if (!had) save.gifts.push(id); persist(); SFX.buy();
        const last = holCount(h.id) === 3;
        RS.reveal = { t: 0, id, col: h.col, name: GIFTS.find(g => g[0] === id)[1] + '!', sub: last ? 'Это последний подарок праздника!' : had ? 'Такой подарок у тебя уже был' : 'Подарок лежит в инвентаре' };
      });
    },
    draw: () => HOL_BOX_X.forEach((x, i) => { if (!holFound(h.id, i)) giftBox(x - 26, FLOOR - 60 + Math.sin(T * 3 + i) * 4, 52, h.col); }),
  };
}
const holHint = h => () => holCount(h.id) === 3 ? 'Все 3 подарка найдены! Подарки закончились' : 'Найди подарки на улице: ' + holCount(h.id) + ' из 3';
const HOL_ROOMS = {
  nauryz: { npcs: [{ p: { hair: '#2a1f3e', shirt: '#e8302c', long: true, dress: true }, scale: 7, x: 820, range: 80, say: 'Наурыз құтты болсын!' }, { p: { hair: '#2a1f3e', shirt: '#2a88d0', long: false }, scale: 7, x: 1900, range: 60, say: 'С праздником весны!' }],
    objs: [{ x: 360, name: 'Юрта', act: () => say('В юрте тепло и красиво. Заходи, гостем будешь!') }, { x: 1380, name: 'Дастархан', act: () => { say('Наурыз-коже из семи продуктов — на счастье!'); RS.hearts = 1.5; SFX.pet(); } }, { x: 2240, name: 'Алтыбакан', act: () => say('Алтыбакан — праздничные качели. Ух!') }] },
  indep: { npcs: [{ p: { hair: '#2a1f3e', shirt: '#2ab0e0', long: false }, scale: 7, x: 900, range: 80, say: 'С Днём независимости!' }, { p: { hair: '#8a5232', shirt: '#ffd23f', long: true, dress: true }, scale: 6, x: 2000, range: 60, say: 'Смотри, какой салют!' }],
    objs: [{ x: 1280, name: 'Байтерек', act: () => say('Байтерек — высокая башня с золотым шаром на верхушке!') }, { x: 1800, name: 'Салют', act: () => { RS.fwT = 4; SFX.magic(); } }, { x: 360, name: 'Флаг', act: () => say('Голубой флаг с золотым солнцем и степным орлом.') }],
    draw: () => { const n = RS.fwT > 0 ? 6 : 2; for (let k = 0; k < n; k++) { const ph = (T * 0.5 + k / n) % 1, cx = 200 + ((k * 977) % 2160), cy = 140 + (k % 3) * 50; if (ph < 0.15) { ctx.fillStyle = '#ffffff'; ctx.fillRect(cx - 2, 520 - (520 - cy) * ph / 0.15, 4, 10); } else { const r = (ph - 0.15) * 160; ctx.globalAlpha = 1 - ph; for (let i = 0; i < 12; i++) { ctx.fillStyle = ['#2ab0e0', '#ffd23f', '#ffffff'][(i + k) % 3]; ctx.fillRect(cx + Math.cos(i * 0.52) * r, cy + Math.sin(i * 0.52) * r + ph * 30, 7, 7); } ctx.globalAlpha = 1; } } },
    update: dt => { RS.fwT = Math.max(0, (RS.fwT || 0) - dt); } },
  halloween: { npcs: [{ p: { hair: '#2a1f3e', shirt: '#7a3fd0', long: true, dress: true }, scale: 6, x: 900, range: 80, say: 'Сладость или гадость?' }, { p: { hair: '#e8642c', shirt: '#2a9a48', long: false }, scale: 6, x: 1950, range: 60, say: 'Я в костюме тыковки!' }],
    objs: [{ x: 380, name: 'Домик', act: () => { say('Тук-тук! Тебе дали конфетку!'); RS.hearts = 1.5; SFX.pet(); } }, { x: 1260, name: 'Тыквы', act: () => { RS.lit = !RS.lit; SFX.magic(); say(RS.lit ? 'Тыквы засветились!' : 'Тыквы погасли.'); } }, { x: 2140, name: 'Домик', act: () => { say('Тук-тук! Тебе дали шоколадку!'); RS.hearts = 1.5; SFX.pet(); } }],
    draw: () => { for (let k = 0; k < 4; k++) { const x = 300 + k * 600 + Math.sin(T * 0.8 + k) * 160, y = 160 + Math.sin(T * 2 + k * 2) * 40, im = ART.bat[Math.floor(T * 6 + k) % 2]; if (im) ctx.drawImage(im, x, y); } if (RS.lit) for (let i = 0; i < 16; i++) { const x = (30 + i * 40 + (i % 3) * 5) * 4; ctx.fillStyle = `rgba(255, 224, 102, ${0.35 + Math.sin(T * 6 + i) * 0.15})`; ctx.beginPath(); ctx.arc(x, 582, 30, 0, 6.29); ctx.fill(); } } },
  march8: { npcs: [{ p: { hair: '#8a5232', shirt: '#ff8cc6', long: true, dress: true }, scale: 7, x: 860, range: 80, say: 'С 8 Марта! С праздником весны!' }, { p: { hair: '#f2c14e', shirt: '#c890ff', long: true, dress: true }, scale: 6, x: 2000, range: 60, say: 'Какие красивые тюльпаны!' }],
    objs: [{ x: 260, name: 'Цветы для мамы', act: () => { say('Букет для мамы! Мама очень рада!'); RS.hearts = 1.5; SFX.pet(); } }, { x: 1280, name: 'Цветочная восьмёрка', act: () => say('Большая восьмёрка из цветов — в честь 8 Марта!') }, { x: 1800, name: 'Шарики', act: () => { RS.ballT = 4; SFX.jump(); } }],
    draw: () => { for (let k = 0; k < 6; k++) { const up = RS.ballT > 0 ? (4 - RS.ballT) * 120 : 0, x = 1720 + k * 30, y = 330 + Math.sin(T * 2 + k) * 8 - up; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y + 34); ctx.lineTo(1800, 560 - (up ? 0 : 0)); ctx.stroke(); ctx.fillStyle = OUT; ctx.beginPath(); ctx.ellipse(x, y, 20, 26, 0, 0, 6.29); ctx.fill(); ctx.fillStyle = ['#e8302c', '#ff8cc6', '#ffd23f', '#c890ff', '#5ab8ff', '#ff4f9a'][k]; ctx.beginPath(); ctx.ellipse(x, y, 16, 22, 0, 0, 6.29); ctx.fill(); } },
    update: dt => { if (RS.ballT > 0) { RS.ballT -= dt; if (RS.ballT <= 0) { RS.ballT = 0; say('Шарики улетели в небо! Вот новые!'); } } } },
  boysday: { npcs: [{ p: { hair: '#2a1f3e', shirt: '#5a7ab8', long: false }, scale: 7, x: 820, range: 80, say: 'С Днём мальчиков!' }, { p: { hair: '#e8642c', shirt: '#e8302c', long: false }, scale: 6, x: 2140, range: 60, say: 'Давай играть в футбол!' }],
    objs: [{ x: 540, name: 'Ракета', act: () => say('Ракета на площадке! 3… 2… 1… Пуск!') }, { x: 960, name: 'Робот', act: () => { say('Робот: «Бип-бип! Привет, друг!»'); RS.hearts = 1.5; SFX.pet(); } }, { x: 1680, name: 'Футбол', act: () => { if (RS.kick > 0) return; RS.kick = 1.6; SFX.jump(); } }],
    draw: () => { const k = RS.kick > 0 ? 1.6 - RS.kick : 0, bx = 1700 + k * 360, by = FLOOR - 24 - Math.sin(Math.min(1, k / 1.4) * Math.PI) * 120; ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(bx, by, 22, 0, 6.29); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(bx, by, 18, 0, 6.29); ctx.fill(); ctx.fillStyle = OUT; ctx.fillRect(bx - 6, by - 6, 12, 12); },
    update: dt => { if (RS.kick > 0) { RS.kick -= dt; if (RS.kick <= 0) { RS.kick = 0; SFX.win(); say('Гоооол!'); } } } },
};
for (const h of HOLIDAYS.slice(1)) {
  const extra = HOL_ROOMS[h.id], boxes = holBoxes(h);
  ROOMS['hol_' + h.id] = { name: h.name, w: 2560, music: h.id === 'halloween' ? 'castle' : h.id === 'indep' ? 'newyear' : 'meadow', exit: 'holidays', hint: holHint(h), npcs: extra.npcs, objs: extra.objs,
    update: dt => { boxes.update(); if (extra.update) extra.update(dt); }, draw: () => { if (extra.draw) extra.draw(); boxes.draw(); } };
}

// ---------- экран «Праздники» ----------
SCENES.holidays = {
  update(dt) { music(dt, 'menu'); },
  draw() {
    darkBg(); plaque('Праздники', 'У каждого праздника своя улица и свои подарки'); backButton(() => go('map')); coinBadge();
    HOLIDAYS.forEach((h, i) => {
      const x = 64 + (i % 3) * 392, y = 140 + Math.floor(i / 3) * 270, ny = h.id === 'newyear';
      const got = ny ? NY_GIFTS.filter(id => save.gifts.includes(id)).length : holCount(h.id), all = ny ? 5 : 3;
      rr(x, y, 368, 250, 18, 'rgba(36, 40, 92, 0.96)', h.col, 5);
      rr(x + 20, y + 20, 130, 130, 14, '#ffe9c4', '#ffffff', 3); const s = giftSprite(h.icon, 8); ctx.drawImage(s, x + 85 - s.width / 2, y + 85 - s.height / 2);
      text(h.name, x + 168, y + 50, 26, '#ffffff'); text(ny ? 'Ёлка, каток, домики' : 'Праздничная улица', x + 168, y + 84, 18, '#d8d4ff', 'left', 500);
      for (let k = 0; k < all; k++) { const gx = x + 168 + k * 36, gy = y + 106; if (k < got) giftBox(gx, gy, 28, h.col); else { rr(gx, gy + 8, 28, 22, 6, 'rgba(255,255,255,0.12)', '#6a6498', 2); } }
      text(got === all ? (ny ? 'Все подарки собраны!' : 'Подарки закончились') : 'Подарки: ' + got + ' из ' + all, x + 168, y + 160, 18, got === all ? '#ffd23f' : '#ffffff');
      button(got === all ? 'В гости' : 'Искать подарки', x + 20, y + 180, 328, 52, () => ny ? go('newyear') : go('room', 'hol_' + h.id), got === all ? 'purple' : 'green', 22);
    });
  },
  key(code) { if (code === 'Escape') go('map'); },
};
