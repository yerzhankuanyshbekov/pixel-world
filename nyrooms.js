// ===== Пиксельный мир — новогодние домики: Дед Мороз, Снегурочка, пряничный домик, эльфы, снеговик =====
'use strict';
// общая основа уютной зимней комнаты: стены, гирлянда, окно со снегом, пол
function nyBase(P, wall, line, floor, floorLine) {
  P.rect(0, 0, 320, 147, wall); for (let x = 0; x < 320; x += 12) P.rect(x, 0, 1, 147, line); P.rect(0, 0, 320, 6, '#6a3a1a');
  for (let i = 0; i < 320; i++) { const y = 10 + Math.abs(Math.sin(i / 40 * Math.PI)) * 7; P.px(i, y, '#2a6a3a'); if (i % 10 === 5) { P.rect(i, y + 1, 2, 3, NY_BALLS[(i / 10 | 0) % 3]); } }
  P.rect(0, 147, 320, 33, floor); P.rect(0, 147, 320, 1, '#ffffff'); for (let x = 0; x < 320; x += 20) P.rect(x, 148, 1, 32, floorLine); for (let y = 156; y < 180; y += 8) P.rect(0, y, 320, 1, floorLine);
}
function nyWindow(P, x, y, w, h) {
  P.rect(x - 2, y - 2, w + 4, h + 4, '#ffffff'); P.rect(x, y, w, h, '#1e2c64');
  for (let i = 0; i < 14; i++) P.px(x + 2 + (i * 7) % (w - 4), y + 2 + (i * 5) % (h - 4), '#ffffff');
  P.rect(x + w / 2 - 1, y, 2, h, '#ffffff'); P.rect(x, y + h / 2 - 1, w, 2, '#ffffff'); P.rect(x, y + h - 4, w, 4, '#eef4fc');
}
const nyChat = text => () => { say(text); RS.hearts = 1.5; SFX.pet(); };
Object.assign(ROOM_BG, {
  ny_santa: P => {
    nyBase(P, '#b8784a', '#a8683e', '#8a5226', '#6a3a1a'); nyWindow(P, 30, 34, 44, 40);
    P.rect(128, 88, 64, 59, '#9aa6b8'); for (let y = 92; y < 146; y += 8) for (let x = 130 + (y % 16 ? 4 : 0); x < 190; x += 10) P.rect(x, y, 8, 6, '#b8c4d4');
    P.rect(142, 110, 36, 37, '#2a1a1a'); P.rect(124, 84, 72, 6, '#6a3a1a');
    for (const [x, c] of [[134, '#e8302c'], [152, '#ffffff'], [170, '#2a9a48']]) { P.rect(x, 90, 6, 12, c); P.rect(x - 2, 98, 6, 5, c); P.rect(x, 90, 6, 2, '#ffffff'); }
    P.pine(256, 147, 56, '#1f6a3e', '#2f8a4f'); for (const [dx, dy, c] of [[-6, 110, 0], [5, 118, 1], [-10, 128, 2], [9, 134, 0], [-2, 100, 1]]) P.circle(256 + dx, dy, 2, NY_BALLS[c]); P.rect(254, 86, 5, 5, '#ffd23f');
    P.ellipse(214, 136, 14, 11, '#a0302a'); P.rect(210, 122, 8, 6, '#a0302a'); P.rect(209, 126, 10, 2, '#ffd23f'); P.rect(204, 128, 6, 5, '#2a9a48'); P.rect(220, 127, 6, 6, '#ffd23f');
    P.rect(286, 118, 32, 4, '#6a3a1a'); P.rect(288, 122, 2, 25, '#6a3a1a'); P.rect(314, 122, 2, 25, '#6a3a1a'); P.rect(296, 113, 12, 5, '#ffffff'); P.rect(298, 115, 8, 1, '#9aa6c8');
    P.ellipse(160, 164, 60, 9, '#c43a3a'); P.ellipse(160, 164, 50, 7, '#e8302c');
  },
  ny_snegurochka: P => {
    nyBase(P, '#dff2ff', '#c8e4f8', '#bfe3ff', '#9ad0f0'); nyWindow(P, 34, 30, 40, 44); nyWindow(P, 246, 30, 40, 44);
    for (const [cx, cy] of [[110, 40], [150, 70], [200, 36], [128, 100], [214, 96]]) { for (let i = -5; i <= 5; i++) { P.px(cx + i, cy, '#ffffff'); P.px(cx, cy + i, '#ffffff'); P.px(cx + i, cy + i, '#bfe3ff'); P.px(cx + i, cy - i, '#bfe3ff'); } }
    P.rect(159, 0, 2, 22, '#9ad0f0'); P.ellipse(160, 24, 18, 4, '#ffffff'); for (let i = 0; i < 7; i++) P.rect(146 + i * 4, 27, 1, 6 + (i % 3) * 2, '#bfe3ff');
    P.rect(200, 92, 30, 55, '#ffffff'); P.ellipse(215, 92, 15, 10, '#ffffff'); P.ellipse(215, 104, 10, 12, '#bfe3ff'); P.rect(205, 120, 20, 3, '#9ad0f0');
    P.rect(60, 120, 50, 27, '#5ab8ff'); P.rect(58, 116, 54, 6, '#ffffff'); P.rect(60, 122, 50, 2, '#bfe3ff');
    P.ellipse(160, 164, 64, 9, '#9ad0f0'); P.ellipse(160, 164, 54, 7, '#ffffff');
  },
  ny_ginger: P => {
    nyBase(P, '#e8b07a', '#d89a64', '#c98e5a', '#a8703e'); nyWindow(P, 236, 32, 40, 40);
    for (let x = 0; x < 320; x += 8) { P.px(x, 24, '#ffffff'); P.px(x + 4, 26, '#ffffff'); P.px(x + 2, 25, '#ffffff'); P.px(x + 6, 25, '#ffffff'); }
    P.rect(50, 80, 60, 67, '#6a6a7a'); P.rect(54, 84, 52, 22, '#4a4a5a'); P.rect(58, 112, 44, 30, '#2a2a3a'); P.rect(60, 114, 40, 26, '#5a3020'); P.rect(48, 76, 64, 5, '#4a4a5a'); for (const x of [60, 76, 92]) P.circle(x, 95, 3, '#c8c8d8');
    P.rect(150, 120, 110, 5, '#a86e3e'); P.rect(154, 125, 3, 22, '#6a4422'); P.rect(253, 125, 3, 22, '#6a4422'); P.ellipse(180, 116, 12, 5, '#ffffff'); P.ellipse(180, 114, 10, 3, '#ffe9c4'); P.rect(205, 117, 30, 3, '#c8c8d8');
    for (const [x, y] of [[130, 50], [150, 50], [170, 50], [130, 64], [150, 64]]) { P.rect(x, y + 10, 16, 2, '#8a5226'); P.rect(x + 3, y, 9, 10, '#ffffff'); P.rect(x + 3, y + 5, 9, 5, pick(['#ff8cc6', '#ffd23f', '#7ad86e', '#e8302c'])); }
    P.ellipse(160, 164, 60, 9, '#2a9a48'); P.ellipse(160, 164, 50, 7, '#e8302c');
  },
  ny_elves: P => {
    nyBase(P, '#7a4a2a', '#6a3a1a', '#a86e3e', '#8a5226'); nyWindow(P, 20, 32, 40, 40);
    for (const y of [48, 76]) { P.rect(80, y, 200, 4, '#c98e5a'); P.rect(80, y + 4, 200, 1, '#6a3a1a'); }
    for (let i = 0; i < 9; i++) { const x = 86 + i * 22; P.rect(x, 38, 12, 10, NY_BALLS[i % 3]); P.rect(x + 5, 38, 2, 10, '#ffd23f'); P.rect(x + 2, 66, 14, 10, ['#5ab8ff', '#ff8cc6', '#ffd23f'][i % 3]); P.circle(x + 9, 62, 3, ['#c98e5a', '#ffffff', '#7ad86e'][i % 3]); }
    P.rect(60, 124, 220, 6, '#c8c8d8'); P.rect(60, 130, 220, 3, '#4a4a5a'); for (let x = 64; x < 280; x += 10) P.circle(x, 131, 2, '#2a2a3a'); P.rect(64, 133, 3, 14, '#4a4a5a'); P.rect(272, 133, 3, 14, '#4a4a5a');
    P.ellipse(300, 134, 14, 13, '#a0302a'); P.rect(296, 118, 8, 6, '#a0302a'); P.rect(295, 122, 10, 2, '#ffd23f');
  },
  ny_snowman: P => {
    nyBase(P, '#e8f4ff', '#d0e4f8', '#ffffff', '#d8e4f4'); nyWindow(P, 40, 30, 44, 44);
    for (let x = 0; x < 320; x += 6) P.rect(x, 6, 2, 4 + (x * 7) % 9, '#bfe3ff');
    for (const [x, s] of [[190, 1], [220, 0.8], [244, 0.6]]) { P.circle(x, 147 - 9 * s, Math.round(9 * s), '#ffffff'); P.circle(x, 147 - 23 * s, Math.round(7 * s), '#ffffff'); P.circle(x, 147 - 34 * s, Math.round(5 * s), '#ffffff'); P.px(x - 2, 147 - 35 * s, OUT); P.px(x + 2, 147 - 35 * s, OUT); P.rect(x - 5 * s, 147 - 29 * s, 10 * s, 2, '#e8302c'); P.rect(x, 147 - 33 * s, 3, 1, '#ff9f43'); }
    P.rect(270, 112, 36, 35, '#8a5226'); P.rect(268, 108, 40, 5, '#a86e3e'); P.rect(280, 100, 10, 8, '#ffffff'); P.rect(281, 101, 8, 3, '#8a5a3a'); P.rect(290, 102, 3, 4, '#ffffff');
    P.ellipse(110, 164, 70, 9, '#bfe3ff');
  },
});
const NY_ROOM = { w: 1280, music: 'newyear', exit: 'newyear' };
Object.assign(ROOMS, {
  ny_santa: { ...NY_ROOM, name: 'Домик Деда Мороза', hint: 'Напиши письмо Деду Морозу!',
    npcs: [{ p: { hair: '#ffffff', shirt: '#e8302c', pants: '#e8302c', long: false, beard: true }, scale: 8, x: 400, range: 20, say: 'Хо-хо-хо! С Новым годом!' }],
    objs: [
      { x: 400, name: 'Дед Мороз', act: nyChat('Дед Мороз: «Хо-хо-хо! Ты молодец! Пусть Новый год будет волшебным!»') },
      { x: 640, name: 'Камин', act: () => { RS.fire = 3; SFX.magic(); say('Трещат дрова. Как тепло и уютно!'); } },
      { x: 860, name: 'Мешок подарков', act: () => say('В мешке подарки для всех детей. Их раздают в новогоднюю ночь!') },
      { x: 1200, name: 'Письмо Деду Морозу', act: () => { RS.letter = 4; SFX.door(); } },
    ],
    update: dt => { RS.fire = Math.max(0, (RS.fire || 0) - dt); RS.letter = Math.max(0, (RS.letter || 0) - dt); },
    draw: () => {
      const big = RS.fire > 0 ? 1.5 : 1;
      for (let i = 0; i < 7; i++) { const h = (24 + Math.sin(T * 12 + i * 2) * 10) * big; ctx.fillStyle = i % 2 ? '#ff9f43' : '#ffd23f'; ctx.fillRect(584 + i * 16, 586 - h, 12, h); ctx.fillStyle = '#e8302c'; ctx.fillRect(584 + i * 16, 578, 12, 8); }
      if (RS.letter > 0) {
        const u = 4 - RS.letter;
        if (u < 2.4) { rr(1040, 250, 220, 180, 12, '#ffffff', '#ffd23f', 4); text('Дорогой', 1150, 280, 18, OUT, 'center'); text('Дедушка Мороз!', 1150, 304, 18, OUT, 'center'); text('Я хорошо себя', 1150, 340, 16, '#7a3fd0', 'center'); text('вёл(а) весь год!', 1150, 362, 16, '#7a3fd0', 'center'); text('С Новым годом!', 1150, 400, 16, '#e8302c', 'center'); }
        else { const x = 1150 - (u - 2.4) * 500, y = 340 - (u - 2.4) * 260; ctx.fillStyle = OUT; ctx.fillRect(x - 32, y - 22, 64, 44); ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 28, y - 18, 56, 36); ctx.fillStyle = '#e8302c'; ctx.fillRect(x - 6, y - 6, 12, 12); if (RS.letter < 0.1) say('Письмо улетело к Деду Морозу!'); }
      }
    } },
  ny_snegurochka: { ...NY_ROOM, name: 'Домик Снегурочки', hint: 'Сделай волшебные снежинки!',
    npcs: [{ p: { hair: '#f2e0a0', shirt: '#5ab8ff', long: true, dress: true }, scale: 8, x: 520, range: 40, say: 'Здравствуй! Я Снегурочка!' }],
    objs: [
      { x: 200, name: 'Окно', act: () => say('За окном идёт снег и светят звёзды.') },
      { x: 520, name: 'Снегурочка', act: nyChat('Снегурочка: «Давай вместе делать снежинки и украшать ёлку!»') },
      { x: 860, name: 'Волшебные снежинки', act: () => { RS.flakes = 5; SFX.magic(); say('Снежинки закружились!'); } },
    ],
    update: dt => { RS.flakes = Math.max(0, (RS.flakes || 0) - dt); },
    draw: () => {
      if (RS.flakes > 0) for (let i = 0; i < 24; i++) { const u = ((T * 0.3 + i / 24) % 1), x = (i * 157) % 1280 + Math.sin(T + i) * 30, y = u * 620, s = 4 + (i % 3) * 2; ctx.fillStyle = i % 2 ? '#ffffff' : '#bfe3ff'; ctx.fillRect(x - s * 2, y - 1, s * 4, 3); ctx.fillRect(x - 1, y - s * 2, 3, s * 4); ctx.fillRect(x - s, y - s, 3, 3); ctx.fillRect(x + s - 2, y + s - 2, 3, 3); ctx.fillRect(x + s - 2, y - s, 3, 3); ctx.fillRect(x - s, y + s - 2, 3, 3); }
    } },
  ny_ginger: { ...NY_ROOM, name: 'Пряничный домик', hint: 'Испеки новогоднее печенье!',
    npcs: [{ p: { hair: '#8a5232', shirt: '#ffffff', pants: '#e8302c', long: true, dress: true }, scale: 7, x: 820, range: 60, say: 'Пахнет корицей и мёдом!' }],
    objs: [
      { x: 320, name: 'Печка', act: () => { if (RS.bake > 0) { say('Печенье ещё печётся… подожди!'); return; } RS.bake = 3; SFX.click(); say('Ставим печенье в печку!'); } },
      { x: 820, name: 'Стол с глазурью', act: () => { if (!RS.cookies) { say('Сначала испеки печенье в печке!'); return; } RS.iced = true; SFX.magic(); say('Украсили печенье глазурью! Красота!'); } },
    ],
    update: dt => { if (RS.bake > 0) { RS.bake -= dt; if (RS.bake <= 0) { RS.bake = 0; RS.cookies = Math.min(6, (RS.cookies || 0) + 3); RS.iced = false; SFX.win(); say('Печенье готово! Неси его на стол.'); RS.hearts = 1.5; } } },
    draw: () => {
      ctx.fillStyle = RS.bake > 0 ? (Math.floor(T * 6) % 2 ? '#ff9f43' : '#ffd23f') : '#5a3020'; ctx.fillRect(240, 456, 160, 104);
      for (let i = 0; i < (RS.cookies || 0); i++) { const x = 660 + (i % 3) * 64, y = 448 - Math.floor(i / 3) * 4; ctx.fillStyle = OUT; ctx.fillRect(x - 3, y - 3, 46, 26); ctx.fillStyle = '#c98e5a'; ctx.fillRect(x, y, 40, 20); if (RS.iced) { ctx.fillStyle = ['#ffffff', '#ff8cc6', '#7ad86e'][i % 3]; ctx.fillRect(x + 4, y + 4, 32, 4); ctx.fillRect(x + 14, y + 10, 12, 4); } }
    } },
  ny_elves: { ...NY_ROOM, name: 'Мастерская эльфов', hint: 'Помоги эльфам сделать игрушки!',
    npcs: [{ p: { hair: '#e8642c', shirt: '#2a9a48', pants: '#e8302c' }, scale: 5, x: 360, range: 40, say: 'Мы делаем игрушки!' }, { p: { hair: '#f2c14e', shirt: '#2a9a48', pants: '#e8302c', long: true }, scale: 5, x: 980, range: 50, say: 'Тук-тук молоточком!' }],
    objs: [
      { x: 640, name: 'Помочь эльфам', act: () => { RS.belt = (RS.belt || []).concat([{ id: pick(['snowman', 'ornament', 'deer', 'treestar', 'candycane', 'bmw']), x: 260 }]); SFX.click(); } },
      { x: 1180, name: 'Мешок', act: () => say('Сделано игрушек: ' + (RS.made || 0) + '. Они поедут к детям!') },
    ],
    update: dt => { for (const t of RS.belt || []) t.x += 160 * dt; const done = (RS.belt || []).filter(t => t.x > 1140); if (done.length) { RS.made = (RS.made || 0) + done.length; SFX.coin(); if (RS.made % 5 === 0) say('Эльфы: «Спасибо! Ты сделал(а) уже ' + RS.made + ' игрушек!»'); } RS.belt = (RS.belt || []).filter(t => t.x <= 1140); },
    draw: () => { for (const t of RS.belt || []) { const s = giftSprite(t.id, 4); ctx.drawImage(s, t.x - s.width / 2, 496 - s.height); } } },
  ny_snowman: { ...NY_ROOM, name: 'Домик снеговика', hint: 'Слепи своего снеговика!',
    npcs: [],
    objs: [
      { x: 520, name: 'Слепить снеговика', act: () => { RS.sm = ((RS.sm || 0) + 1) % 5; SFX.jump(); if (RS.sm === 4) { SFX.win(); RS.hearts = 1.5; say('Снеговик готов! Нажми ещё раз, чтобы слепить нового.'); } else if (RS.sm === 0) say('Слепим нового снеговика!'); } },
      { x: 1160, name: 'Горячий какао', act: nyChat('Ммм, горячий какао с зефиром!') },
      { x: 860, name: 'Семья снеговиков', act: () => say('Снеговики: «Привет! Нам тут холодно и весело!»') },
    ],
    draw: () => {
      const n = RS.sm || 0, x = 400, b = (cy, r) => { ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x, cy, r + 4, 0, 6.29); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x, cy, r, 0, 6.29); ctx.fill(); };
      if (n >= 1) b(FLOOR - 46, 46); if (n >= 2) b(FLOOR - 120, 34); if (n >= 3) b(FLOOR - 176, 24);
      if (n >= 4) { ctx.fillStyle = OUT; ctx.fillRect(x - 10, FLOOR - 184, 6, 6); ctx.fillRect(x + 6, FLOOR - 184, 6, 6); ctx.fillStyle = '#ff9f43'; ctx.fillRect(x, FLOOR - 174, 20, 6); ctx.fillStyle = '#e8302c'; ctx.fillRect(x - 30, FLOOR - 154, 60, 10); ctx.fillRect(x + 14, FLOOR - 150, 10, 30); ctx.fillStyle = '#2a1f3e'; ctx.fillRect(x - 26, FLOOR - 206, 52, 8); ctx.fillRect(x - 16, FLOOR - 236, 32, 32); ctx.fillStyle = OUT; for (const y of [FLOOR - 110, FLOOR - 90, FLOOR - 60]) ctx.fillRect(x - 3, y, 6, 6); }
    } },
});
