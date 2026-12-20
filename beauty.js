// ===== Пиксельный мир — Туалетный столик: духи, косметика, тональный крем, украшения, волшебные вещи =====
'use strict';
const BEAUTY_ITEMS = {
  lips: ['Набор помад', 15], shadow: ['Палетка теней', 15], blush: ['Румяна', 10], tone: ['Тональный крем', 12],
  earrings: ['Серёжки', 20], necklace: ['Ожерелье', 25], bracelet: ['Браслет', 15],
  wand: ['Волшебная палочка', 40], aura: ['Радужное сияние', 50], butterflies: ['Бабочки-спутницы', 45],
};
const BEAUTY_TABS = ['Духи', 'Косметика', 'Тональный крем', 'Украшения', 'Волшебные вещи', 'Уход'];
// ---------- уход за телом: у каждого средства своя упаковка и три оформления на выбор ----------
// [id, название, цена, вид упаковки, [[оформление, цвет], ...], что происходит после нанесения]
const CARE = [
  ['lipbalm', 'Бальзам для губ', 8, 'stick', [['Клубника', '#ff5c7a'], ['Ваниль', '#ffe9c4'], ['Мята', '#7ad8b0']], 'Губки мягкие и блестят!'],
  ['face', 'Крем для лица', 12, 'jar', [['Роза', '#ffb0d0'], ['Огурчик', '#a8e08a'], ['Ромашка', '#fff0a0']], 'Кожа сияет и дышит!'],
  ['hands', 'Крем для рук', 10, 'tube', [['Лаванда', '#c8a8ff'], ['Кокос', '#ffffff'], ['Персик', '#ffb88a']], 'Ручки мягкие-мягкие!'],
  ['lotion', 'Лосьон для тела', 15, 'pump', [['Молоко и мёд', '#ffe6a0'], ['Морской бриз', '#8ad0ff'], ['Арбуз', '#ff8a9a']], 'Лосьон впитался — кожа гладкая!'],
  ['foam', 'Пена для ванны', 12, 'round', [['Жвачка', '#ff8cc6'], ['Черника', '#8a8aff'], ['Лимон', '#ffe066']], 'Пенная ванна! Буль-буль!'],
  ['sun', 'Солнцезащитный крем', 14, 'sun', [['Апельсин', '#ffa14a'], ['Ананас', '#ffd23f'], ['Голубой', '#5ab8ff']], 'Теперь солнышко не страшно!'],
];
const CARE_ART = {
  stick: ['..KKK..', '..KLK..', '..KLK..', '.KKKKK.', '.KCCCK.', '.KCWCK.', '.KCCCK.', '.KCCCK.', '.KCCCK.', '.KKKKK.'],
  jar: ['.KKKKKKKK.', 'KCCCCCCCCK', 'KKKKKKKKKK', 'KWLLLLLLLK', 'KWLLHHLLLK', 'KLLHLLHLLK', 'KLLLHHLLLK', 'KLLLLLLLLK', '.KKKKKKKK.'],
  tube: ['..KKK...', '..KCK...', '.KKKKK..', 'KLLLLLK.', 'KLWLLLK.', 'KLWHHLK.', 'KLLHHLK.', 'KLLLLLK.', 'KLLLLLK.', '.KLLLK..', '.KKKKK..'],
  pump: ['.KKKK...', '.KCCCK..', '...KCK..', '...KCK..', '..KKKKK.', '.KLLLLLK', '.KLWLLLK', '.KLWHLLK', '.KLLHLLK', '.KLLLLLK', '.KLLLLLK', '..KKKKK.'],
  round: ['.W...W..', 'W.W.W.W.', '.W.KK.W.', '...KCK..', '..KKKKK.', '.KLLLLLK', 'KLWLLLLLK', 'KLWLHLLLK', 'KLLLLLLLK', '.KLLLLLK.', '..KKKKK..'],
  sun: ['..KKK...', '..KCK...', '.KKKKK..', 'KLLLLLK.', 'KLSSSLK.', 'KSSSSSK.', 'KLSSSLK.', 'KLLLLLK.', 'KLWLLLK.', '.KLLLK..', '.KKKKK..'],
};
function careIcon(c, v, px) { const k = 'c_' + c[0] + v + '_' + px; if (!bImg[k]) bImg[k] = sprite(CARE_ART[c[3]], { K: OUT, L: c[4][v][1], C: '#ffd23f', W: '#ffffff', H: '#ff8cc6', S: '#ffd23f' }, px); return bImg[k]; }
const careVar = c => { const v = save.care && save.care[c[0]]; return Number.isInteger(v) && v >= 0 && v < c[4].length ? v : 0; };
const B_ART = {
  lips: [['..KK..', '.KMMK.', '.KMMK.', 'KKKKKK', 'KGGGGK', 'KGWGGK', 'KGGGGK', 'KGGGGK', 'KKKKKK'], { K: OUT, M: '#ff5c9a', G: '#ffd23f', W: '#fff6c2' }],
  shadow: [['KKKKKKKKKK', 'KAAKBBKCCK', 'KAAKBBKCCK', 'KKKKKKKKKK', 'KDDKEEKFFK', 'KDDKEEKFFK', 'KKKKKKKKKK'], { K: OUT, A: '#c890ff', B: '#5ab8ff', C: '#ff8cc6', D: '#7ad86e', E: '#ffd23f', F: '#ff8a5a' }],
  blush: [['..KKKK..', '.KPPPPK.', 'KPPWPPPK', 'KPPPPPPK', 'KKKKKKKK', 'KGGGGGGK', '.KKKKKK.'], { K: OUT, P: '#ff9eb8', W: '#ffd6e4', G: '#ffd23f' }],
  tone: [['..KKK..', '..KWK..', '.KKKKK.', 'KSSSSSK', 'KSWSSSK', 'KSSSSSK', 'KSSSSSK', 'KSSSSSK', '.KKKKK.'], { K: OUT, S: '#f2c29a', W: '#fff6e8' }],
  earrings: [['.K...K.', 'KJK.KJK', '.K...K.', 'KJK.KJK', 'KJK.KJK', '.K...K.'], { K: OUT, J: '#ffd23f' }],
  necklace: [['K.......K', 'KN.....NK', '.KN...NK.', '..KNNNK..', '...KnK...', '....K....'], { K: OUT, N: '#ffd23f', n: '#ff5c9a' }],
  bracelet: [['.KKKKK.', 'KVVVVVK', 'KV...VK', 'KV...VK', 'KVVnVVK', '.KKKKK.'], { K: OUT, V: '#ffd23f', n: '#5ab8ff' }],
  wand: [WAND, { K: OUT, Y: '#ffd23f', W: '#ffffff', G: '#ff8cc6' }],
  aura: [['...R...', '..ROR..', '.RYYYR.', 'ROYWYOR', '.RYYYR.', '..ROR..', '...R...'], { R: '#c07aff', O: '#ff8cc6', Y: '#ffe066', W: '#ffffff' }],
};
const BOTTLE = ['..KKKK..', '..KCCK..', '...KK...', '.KKKKKK.', 'KLLLLLLK', 'KLWLLLLK', 'KLWLLLLK', 'KLLLLLLK', 'KDDDDDDK', '.KKKKKK.'];
const bImg = {};
function bIcon(id, px) { const k = id + px; if (!bImg[k]) { const [r, p] = B_ART[id]; bImg[k] = sprite(r, p, px); } return bImg[k]; }
function bottleIcon(pf, px) { const k = 'p_' + pf[0] + px; if (!bImg[k]) bImg[k] = sprite(BOTTLE, { K: OUT, C: '#ffd23f', L: pf[3], W: '#ffffff', D: pf[3] }, px); return bImg[k]; }
const bOwned = id => save.owned.includes(id);
let BS = null;
const bBack = () => BS.from === 'spa' ? go('city', 'spa') : BS.from === 'home' ? go('room', 'home') : go(BS.from);
function bBuy(id, price, then) {
  if (bOwned(id)) return then();
  if (save.coins < price) { say('Не хватает монет. Собирай их на уровнях и в мирах!'); return; }
  save.coins -= price; save.owned.push(id); SFX.buy(); then(); bShine();
}
function bShine() { for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 240; BS.parts.push({ x: 240, y: 300, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60, t: 0.6 + Math.random() * 0.5, c: pick(['#ff8cc6', '#ffe066', '#ffffff', '#c890ff', '#5ab8ff']) }); } }
function bSet(field, v) { save.look[field] = v; persist(); SFX.magic(); bShine(); }

SCENES.beauty = {
  enter(from) { BS = { from: from || 'wardrobe', tab: BS ? BS.tab : 0, parts: [] }; },
  update(dt) { music(dt, 'unicorns'); for (const p of BS.parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.t -= dt; } BS.parts = BS.parts.filter(p => p.t > 0); },
  draw() {
    darkBg(imgMenu, 0.8);
    plaque('Туалетный столик', 'Духи, косметика, уход и украшения');
    backButton(() => bBack()); coinBadge();
    // слева: зеркало, столик и героиня
    panel(24, 136, 420, 566);
    ctx.save(); ctx.beginPath(); ctx.ellipse(234, 278, 150, 128, 0, 0, 6.29); ctx.lineWidth = 22; ctx.strokeStyle = OUT; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#ffd23f'; ctx.stroke();
    ctx.fillStyle = '#dff2ff'; ctx.fill(); ctx.clip();
    const f = girl(save.look, 'idle', false, save.fairy).r; ctx.drawImage(f, 0, 0, 26 * GPX, 26 * GPX, 234 - 12.5 * GPX * 2.2, 150, 26 * GPX * 2.2, 26 * GPX * 2.2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)'; ctx.fillRect(120, 160, 16, 60); ctx.fillRect(144, 150, 8, 40);
    ctx.restore();
    for (const x of [96, 372]) { ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 4, 150, 8, 8); }
    // столик с купленными баночками
    rr(52, 418, 364, 34, 10, '#ff8cc6', '#ffffff', 3); ctx.fillStyle = OUT; ctx.fillRect(76, 452, 12, 30); ctx.fillRect(380, 452, 12, 30);
    const onTable = PERFUMES.filter(p => bOwned('p_' + p[0])).map(p => bottleIcon(p, 3)).concat(['lips', 'shadow', 'blush', 'tone'].filter(id => bOwned('b_' + id)).map(id => bIcon(id, 3))).concat(CARE.filter(c => bOwned('c_' + c[0])).map(c => careIcon(c, careVar(c), 3)));
    onTable.slice(0, 9).forEach((im, i) => ctx.drawImage(im, 66 + i * 38, 420 - im.height));
    drawGirl(234, 688, 1, 'idle', false, save.look, save.fairy, false);
    for (const p of BS.parts) { ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }
    // справа: вкладки
    let tx = 460;
    BEAUTY_TABS.forEach((t, i) => { ctx.font = `700 19px ${FONT}`; const w = ctx.measureText(t).width + 20; const on = BS.tab === i; rr(tx, 136, w, 50, 12, on ? '#ff8cc6' : 'rgba(36,40,92,0.92)', '#ffffff', 3); text(t, tx + w / 2, 161, 19, '#ffffff', 'center'); hotspot([tx, 136, w, 50], () => { BS.tab = i; }); tx += w + 6; });
    panel(460, 198, 796, 504);
    [bPerfume, bCosmetics, bTone, bJewelry, bMagic, bCare][BS.tab]();
  },
  key(code) { if (code === 'Escape') bBack(); },
};
// ряд товара: картинка, название и либо кнопка «Купить», либо цвета на выбор
function bRow(y, id, label, colors, field) {
  rr(478, y, 760, 150, 14, 'rgba(30, 26, 70, 0.95)', '#6a6498', 3);
  rr(496, y + 22, 106, 106, 12, '#ffe9c4', '#ffffff', 3); const ic = bIcon(id, 7); ctx.drawImage(ic, 549 - ic.width / 2, y + 75 - ic.height / 2);
  text(label, 626, y + 36, 24, '#ffffff');
  const [name, price] = BEAUTY_ITEMS[id];
  if (!bOwned('b_' + id)) {
    button('Купить', 626, y + 66, 200, 58, () => bBuy('b_' + id, price, () => bSet(field, 0)), save.coins >= price ? 'green' : 'grey', 24);
    ctx.drawImage(ART.coinS, 846, y + 84); text(String(price), 880, y + 96, 24, '#ffd23f');
    return;
  }
  const cur = save.look[field];
  rr(626, y + 66, 84, 58, 12, cur < 0 ? '#ff8cc6' : '#ffe9c4', cur < 0 ? '#ffffff' : '#f0a43a', cur < 0 ? 5 : 3); text('Нет', 668, y + 95, 20, cur < 0 ? '#ffffff' : OUT, 'center');
  hotspot([626, y + 66, 84, 58], () => { save.look[field] = -1; persist(); });
  colors.forEach((c, i) => { const x = 724 + i * 72, on = cur === i; rr(x, y + 66, 60, 58, 12, c, on ? '#ff4f9a' : '#ffffff', on ? 7 : 3); if (on) ctx.drawImage(ART.starS, x + 17, y + 82); hotspot([x, y + 66, 60, 58], () => bSet(field, i)); });
}
// карточка: духи и волшебные вещи
function bCard(x, y, icon, name, price, owned, active, act) {
  rr(x, y, 240, 228, 16, active ? '#ffd6ec' : '#ffe9c4', active ? '#ff4f9a' : '#f0a43a', active ? 6 : 3);
  icon(x + 120, y + 70);
  wrap(name, x + 120, y + 136, 220, 21, OUT, 'center', 1.15);
  if (!owned) { button('', x + 30, y + 166, 180, 48, act, save.coins >= price ? 'green' : 'grey'); ctx.drawImage(ART.coinS, x + 70, y + 178); text('Купить ' + price, x + 136, y + 190, 20, '#ffffff', 'center'); }
  else button(active ? 'Выбрано' : 'Выбрать', x + 30, y + 166, 180, 48, act, active ? 'pink' : 'purple', 22);
}
function bPerfume() {
  text('Выбери аромат — за героиней полетят цветочки, сердечки или звёздочки!', 856, 222, 18, '#ffe9c4', 'center');
  PERFUMES.forEach((pf, i) => {
    const x = 482 + (i % 3) * 256, y = 240 + Math.floor(i / 3) * 236, id = 'p_' + pf[0], on = save.look.perfume === pf[0];
    bCard(x, y, (cx, cy) => { const im = bottleIcon(pf, 6); ctx.drawImage(im, cx - im.width / 2, cy - im.height / 2); for (let k = 0; k < 3; k++) { const u = (T * 0.6 + k / 3) % 1; ctx.globalAlpha = 1 - u; scentShape(pf[4], cx + 34 + k * 8, cy - 30 - u * 40, pf[3], 4); } ctx.globalAlpha = 1; },
      pf[1], pf[2], bOwned(id), on, () => bBuy(id, pf[2], () => { if (on) { save.look.perfume = null; persist(); } else bSet('perfume', pf[0]); }));
  });
}
function bCosmetics() { bRow(214, 'lips', 'Помада', BEAUTY.lips, 'lips'); bRow(374, 'shadow', 'Тени для глаз', BEAUTY.shadow, 'shadow'); bRow(534, 'blush', 'Румяна', BEAUTY.blush, 'blush'); }
function bJewelry() { bRow(214, 'earrings', 'Серёжки', BEAUTY.earrings, 'earrings'); bRow(374, 'necklace', 'Ожерелье', BEAUTY.necklace, 'necklace'); bRow(534, 'bracelet', 'Браслет', BEAUTY.bracelet, 'bracelet'); }
function bTone() {
  rr(478, 214, 760, 150, 14, 'rgba(30, 26, 70, 0.95)', '#6a6498', 3);
  rr(496, 236, 106, 106, 12, '#ffe9c4', '#ffffff', 3); const ic = bIcon('tone', 8); ctx.drawImage(ic, 549 - ic.width / 2, 289 - ic.height / 2);
  text('Тональный крем', 626, 250, 24, '#ffffff'); wrap('Делает кожу ровной и сияющей. Выбери свой оттенок!', 626, 290, 580, 19, '#d8d4ff');
  if (!bOwned('b_tone')) { const p = BEAUTY_ITEMS.tone[1]; button('Купить', 626, 316, 200, 40, () => bBuy('b_tone', p, () => bSet('tone', 0)), save.coins >= p ? 'green' : 'grey', 22); ctx.drawImage(ART.coinS, 846, 324); text(String(p), 880, 336, 24, '#ffd23f'); return; }
  BEAUTY.tone.forEach(([name, c, d], i) => {
    const x = 478 + i * 154, y = 390, on = save.look.tone === i || (save.look.tone < 0 && i === 0);
    rr(x, y, 144, 200, 14, on ? '#ffd6ec' : '#ffe9c4', on ? '#ff4f9a' : '#f0a43a', on ? 6 : 3);
    ctx.fillStyle = OUT; ctx.beginPath(); ctx.arc(x + 72, y + 76, 50, 0, 6.29); ctx.fill(); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + 72, y + 76, 44, 0, 6.29); ctx.fill(); ctx.fillStyle = d; ctx.fillRect(x + 50, y + 96, 44, 10);
    wrap(name, x + 72, y + 156, 136, 19, OUT, 'center');
    hotspot([x, y, 144, 200], () => bSet('tone', i));
  });
}
function bMagic() {
  text('Волшебные вещи видно в городе, в мирах и на уровнях!', 856, 222, 18, '#ffe9c4', 'center');
  ['wand', 'aura', 'butterflies'].forEach((id, i) => {
    const [name, price] = BEAUTY_ITEMS[id], x = 482 + i * 256, y = 240, on = !!save.look[id];
    bCard(x, y, (cx, cy) => { if (id === 'butterflies') { const s = npcSprite('butterfly', 7); ctx.drawImage(s.l, cx - 30 - s.l.width / 2, cy - 20 + Math.sin(T * 4) * 8); ctx.drawImage(s.r, cx + 30 - s.r.width / 2, cy - 10 + Math.sin(T * 4 + 2) * 8); } else { const im = bIcon(id, id === 'wand' ? 9 : 10); ctx.drawImage(im, cx - im.width / 2, cy - im.height / 2 + Math.sin(T * 3) * 4); } },
      name, price, bOwned('b_' + id), on, () => bBuy('b_' + id, price, () => { if (on) { save.look[id] = false; persist(); } else bSet(id, true); }));
  });
  rr(482, 490, 752, 190, 16, 'rgba(30, 26, 70, 0.95)', '#6a6498', 3);
  wrap('Палочка появляется в руке у героини. Сияние кружится вокруг неё радугой, а бабочки летают рядом. Можно надеть всё сразу!', 858, 540, 700, 22, '#ffffff', 'center', 1.35);
}
// вкладка «Уход»: бальзамы, кремы, лосьоны; купленное можно нанести и сменить оформление упаковки
function bCare() {
  text('Средства ухода: выбери упаковку и нанеси — кожа скажет спасибо!', 856, 222, 18, '#ffe9c4', 'center');
  CARE.forEach((c, i) => {
    const x = 482 + (i % 3) * 256, y = 240 + Math.floor(i / 3) * 236, id = 'c_' + c[0], own = bOwned(id), v = careVar(c);
    rr(x, y, 240, 228, 16, '#ffe9c4', '#f0a43a', 3);
    const im = careIcon(c, v, 6); ctx.drawImage(im, x + 120 - im.width / 2, y + 56 - im.height / 2 + Math.sin(T * 2 + i) * 2);
    if (own) c[4].forEach(([vn, col], k) => { const bx = x + 60 + k * 44, on = k === v; rr(bx, y + 92, 32, 24, 7, col, on ? '#ff4f9a' : '#ffffff', on ? 5 : 2); hotspot([bx - 4, y + 86, 40, 36], () => { save.care = { ...save.care, [c[0]]: k }; persist(); SFX.click(); say(c[1] + ': «' + vn + '»'); }); });
    wrap(own ? c[1] + ' · ' + c[4][v][0] : c[1], x + 120, y + 138, 224, 19, OUT, 'center', 1.15);
    if (!own) { button('', x + 30, y + 174, 180, 44, () => bBuy(id, c[2], () => { save.care = { ...save.care, [c[0]]: 0 }; persist(); say('Новое средство на столике: ' + c[1] + '!'); }), save.coins >= c[2] ? 'green' : 'grey'); ctx.drawImage(ART.coinS, x + 66, y + 184); text('Купить ' + c[2], x + 136, y + 196, 20, '#ffffff', 'center'); }
    else button('Нанести', x + 30, y + 174, 180, 44, () => { SFX.magic(); bShine(); say(c[5]); }, 'pink', 22);
  });
}
