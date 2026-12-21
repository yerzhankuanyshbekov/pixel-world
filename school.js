// ===== Пиксельный мир — школа: классы, расписание, учителя, уроки =====
'use strict';
if (!save.school || typeof save.school !== 'object' || !(save.school.grade >= 1 && save.school.grade <= 12)) save.school = { grade: 1, stars: (save.school && save.school.stars) | 0 };

// предметы: имя, учитель, внешность учителя
const SUBJECTS = {
  math: { name: 'Математика', teacher: 'Профессор Цифркин', look: { hair: '#2a1f3e', shirt: '#5ab8ff', long: false } },
  rus: { name: 'Русский язык', teacher: 'Госпожа Буквица', look: { hair: '#2a1f3e', shirt: '#e8302c', long: true, dress: true } },
  kaz: { name: 'Казахский язык', teacher: 'Апай Әліппе', look: { hair: '#8a5232', shirt: '#2ab0a0', long: true, dress: true } },
  eng: { name: 'Английский язык', teacher: 'Мисс Хэллоу', look: { hair: '#4a2a1a', shirt: '#9a7ae8', long: true } },
  digital: { name: 'Цифровая грамотность', teacher: 'Леди Пиксель', look: { hair: '#5e331c', shirt: '#4ccf6a', long: true, dress: true } },
  six: { name: 'Красота', teacher: 'Мадам Стиль', look: { hair: '#ff8cc6', shirt: '#c890ff', long: true, dress: true } }, // как модно одеваться
  nature: { name: 'Природа', teacher: 'Учитель природы', look: { hair: '#e8642c', shirt: '#4caf50', long: true } },
  pe: { name: 'Физкультура', teacher: 'Учитель физкультуры', look: { hair: '#2a1f3e', shirt: '#ff5c5c', pants: '#2a1f3e', long: false } },
  craft: { name: 'Труд', teacher: 'Учитель труда', look: { hair: '#8a5232', shirt: '#ff9f43', long: true, dress: true } },
  magic: { name: 'Волшебный мир', teacher: 'Учительница-фея', look: { hair: '#ff8cc6', shirt: '#bff3ff', long: true, dress: true } },
  music: { name: 'Музыка', teacher: 'Учитель музыки', look: { hair: '#2a1f3e', shirt: '#ff8cc6', long: true } },
  art: { name: 'Рисование', teacher: 'Учитель рисования', look: { hair: '#f2c14e', shirt: '#9a7ae8', long: false } },
  history: { name: 'История', teacher: 'Учитель истории', look: { hair: '#8a8a9a', shirt: '#8a5226', long: false } },
  lit: { name: 'Литература', teacher: 'Учитель литературы', look: { hair: '#5e331c', shirt: '#2a6ad6', long: true, dress: true } },
  chem: { name: 'Химия', teacher: 'Учитель химии', look: { hair: '#2a1f3e', shirt: '#ffffff', long: false } },
  intro: { name: 'Знакомство с магией', teacher: 'Профессор магии', look: { hair: '#ffffff', shirt: '#6a3fa0', long: true } },
};
// 1-й класс — 6 предметов, 2-й — 6, 3-й — 7, дальше каждый год +1
const EXTRA = ['nature', 'pe', 'craft', 'magic', 'music', 'art', 'history', 'lit', 'chem'];
function gradeSubjects(g) {
  if (g === 12) return ['intro', 'math', 'digital', 'eng', 'kaz', 'lit'];
  const base = ['math', 'rus', 'kaz', 'eng', 'digital', 'six'];
  const n = g <= 2 ? 6 : 6 + (g - 2);
  return base.concat(EXTRA.slice(0, n - 6));
}
const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт'];
function schedule(g) {
  const subs = gradeSubjects(g), perDay = g <= 2 ? 4 : g <= 5 ? 5 : 6;
  const general = subs.filter(s => s !== 'magic' && s !== 'intro');
  let k = 0; const days = [];
  for (let d = 0; d < 5; d++) {
    const day = [];
    if (d === 0 && subs.includes('intro')) day.push('intro'); // в институте магия по понедельникам
    if (d === 4 && subs.includes('magic')) day.push('magic'); // волшебный мир — по пятницам с 6 класса
    while (day.length < perDay) { const s = general[k++ % general.length]; if (!day.includes(s) || general.length < perDay) day.push(s); }
    days.push(day);
  }
  return days;
}
const gradeName = g => g === 12 ? 'Институт' : g + ' класс';

// ---------- вопросы для уроков ----------
const Q = {
  rus: [['Ма_ина', 'ш', ['ш', 'щ', 'с']], ['М_шка', 'ы', ['ы', 'и', 'у']], ['Ж_раф', 'и', ['и', 'ы', 'е']], ['Ч_шка', 'а', ['а', 'я', 'о']], ['Щ_ка', 'у', ['у', 'ю', 'а']], ['Со_нце', 'л', ['л', 'н', 'м']], ['Мол_ко', 'о', ['о', 'а', 'е']], ['Ябл_ко', 'о', ['о', 'а', 'у']], ['Кн_га', 'и', ['и', 'ы', 'е']], ['Р_ба', 'ы', ['ы', 'и', 'а']]].map(([w, a, o]) => ['Какая буква пропущена: «' + w + '»?', a, o]),
  kaz: [['Сәлем', 'Привет'], ['Мысық', 'Кошка'], ['Ит', 'Собака'], ['Алма', 'Яблоко'], ['Су', 'Вода'], ['Күн', 'Солнце'], ['Ана', 'Мама'], ['Әке', 'Папа'], ['Мектеп', 'Школа'], ['Кітап', 'Книга']],
  eng: [['cat', 'кошка'], ['dog', 'собака'], ['apple', 'яблоко'], ['sun', 'солнце'], ['red', 'красный'], ['one', 'один'], ['book', 'книга'], ['house', 'дом'], ['star', 'звезда'], ['school', 'школа']],
  digital: [['Что нельзя говорить незнакомцам в интернете?', 'Свой пароль', ['Свой пароль', 'Любимый цвет', 'Как зовут кота']], ['Чем нажимают кнопки на экране компьютера?', 'Мышкой', ['Мышкой', 'Ложкой', 'Карандашом']], ['Где хранятся фото на компьютере?', 'В папке', ['В папке', 'В холодильнике', 'В рюкзаке']], ['Что делать, если в игре тебя обижают?', 'Сказать взрослым', ['Сказать взрослым', 'Обидеть в ответ', 'Молчать']], ['Какая клавиша стирает букву?', 'Backspace', ['Backspace', 'Пробел', 'Shift']], ['Что такое Wi‑Fi?', 'Интернет без провода', ['Интернет без провода', 'Вид пиццы', 'Имя кошки']]],
  nature: [['Какое волшебное растение светится ночью?', 'Лунный цветок', ['Лунный цветок', 'Картошка', 'Морковка']], ['Что нужно растению, чтобы расти?', 'Вода и солнце', ['Вода и солнце', 'Конфеты', 'Темнота']], ['Кто живёт в Мире единорогов?', 'Единороги', ['Единороги', 'Акулы', 'Роботы']], ['Какое животное говорит «мяу»?', 'Кошка', ['Кошка', 'Собака', 'Корова']], ['Какого цвета волшебный лист у дерева-радуги?', 'Всех цветов', ['Всех цветов', 'Только серый', 'Прозрачный']]],
  craft: [['Чем режут бумагу?', 'Ножницами', ['Ножницами', 'Ложкой', 'Расчёской']], ['Чем склеить поделку?', 'Клеем', ['Клеем', 'Водой', 'Песком']], ['Что умеет волшебная бумажная птичка?', 'Летать!', ['Летать!', 'Лаять', 'Варить суп']], ['Из чего складывают оригами?', 'Из бумаги', ['Из бумаги', 'Из камня', 'Из воды']]],
  magic: [['Кем становится девочка в 18 лет в Мире судей?', 'Феей', ['Феей', 'Драконом', 'Роботом']], ['Что умеют волшебные маркеры?', 'Оживлять рисунки', ['Оживлять рисунки', 'Петь песни', 'Готовить кашу']], ['Где течёт молочная река?', 'В Мире ангелов', ['В Мире ангелов', 'В Мире демонов', 'В городе']], ['Кем становится мальчик в 18 лет в Мире судей?', 'Лесным духом', ['Лесным духом', 'Котиком', 'Феей']]],
  intro: [['Какое первое правило магии?', 'Не вредить другим', ['Не вредить другим', 'Колдовать ночью', 'Прятать палочку']], ['Что нужно волшебнику больше всего?', 'Доброе сердце', ['Доброе сердце', 'Большая шляпа', 'Много конфет']], ['Где учат магию по понедельникам?', 'В институте', ['В институте', 'В бассейне', 'В магазине']]],
  music: [['Сколько нот в музыке?', 'Семь', ['Семь', 'Две', 'Сто']], ['На чём играют, нажимая клавиши?', 'На пианино', ['На пианино', 'На барабане', 'На флейте']], ['Казахский народный инструмент — это…', 'Домбра', ['Домбра', 'Гитара', 'Скрипка']]],
  art: [['Синий + жёлтый = …', 'Зелёный', ['Зелёный', 'Красный', 'Чёрный']], ['Красный + белый = …', 'Розовый', ['Розовый', 'Синий', 'Серый']], ['Чем рисуют пиксельные картинки?', 'Квадратиками', ['Квадратиками', 'Кружочками', 'Пальцем по воде']]],
  history: [['Когда День независимости Казахстана?', '16 декабря', ['16 декабря', '1 января', '8 марта']], ['Какой праздник отмечают весной в Казахстане?', 'Наурыз', ['Наурыз', 'Хэллоуин', 'Новый год']], ['Столица Казахстана — …', 'Астана', ['Астана', 'Париж', 'Лондон']]],
  lit: [['Кто написал сказку «Колобок»?', 'Народ', ['Народ', 'Робот', 'Кошка']], ['Как начинаются многие сказки?', 'Жили-были…', ['Жили-были…', 'Внимание, старт!', 'Привет, мир!']], ['Что есть у каждой книги?', 'Название', ['Название', 'Колёса', 'Хвост']]],
  six: [['Что надеть на пляж?', 'Купальник и панама', ['Купальник и панама', 'Шуба и валенки', 'Пижама']], ['Что надеть зимой на прогулку?', 'Тёплая куртка', ['Тёплая куртка', 'Купальник', 'Сандалии']],
    ['Что надеть в дождь?', 'Плащ и сапоги', ['Плащ и сапоги', 'Бальное платье', 'Тапочки']], ['Что надеть на праздник?', 'Нарядный наряд', ['Нарядный наряд', 'Старая пижама', 'Лыжный костюм']],
    ['Какие цвета тёплые?', 'Красный и жёлтый', ['Красный и жёлтый', 'Синий и голубой', 'Серый и чёрный']], ['Какие цвета холодные?', 'Синий и голубой', ['Синий и голубой', 'Оранжевый', 'Красный']],
    ['Сколько цветов лучше в одном наряде?', '2–3 цвета', ['2–3 цвета', '10 цветов', 'Ни одного']], ['Какой цвет подходит почти ко всему?', 'Белый', ['Белый', 'Только зелёный', 'Никакой']],
    ['Что надеть на физкультуру?', 'Спортивную форму', ['Спортивную форму', 'Вечернее платье', 'Шубу']], ['Зачем нужны солнечные очки?', 'Беречь глаза', ['Беречь глаза', 'Чтобы спать', 'Для супа']],
    ['Что сделает образ наряднее?', 'Аксессуар', ['Аксессуар', 'Грязное пятно', 'Дырка']], ['Что надеть в школу?', 'Школьную форму', ['Школьную форму', 'Купальник', 'Костюм пирата']],
    ['Какая обувь удобна для бега?', 'Кроссовки', ['Кроссовки', 'Валенки', 'Ласты']], ['Что важнее всего в моде?', 'Чтобы нравилось тебе', ['Чтобы нравилось тебе', 'Чтобы было колюче', 'Чтобы было мокро']]],
  chem: [['Из чего состоит вода?', 'Из капелек', ['Из капелек', 'Из песка', 'Из ваты']], ['Что будет со льдом в тепле?', 'Растает', ['Растает', 'Вырастет', 'Запоёт']], ['Что пузырится в волшебной колбе?', 'Зелье', ['Зелье', 'Камень', 'Тетрадь']]],
};
function makeQuestion(sub, g) {
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);
  if (sub === 'math') {
    const max = 5 + g * 5, plus = Math.random() < 0.5 || g === 1;
    let a = Math.floor(rnd(1, max)), b = Math.floor(rnd(1, max)); if (!plus && b > a) [a, b] = [b, a];
    const ans = plus ? a + b : a - b; const opts = new Set([ans]); while (opts.size < 3) opts.add(Math.max(0, ans + Math.floor(rnd(-4, 5))));
    return { q: `Сколько будет ${a} ${plus ? '+' : '−'} ${b}?`, a: String(ans), o: shuffle([...opts].map(String)) };
  }
  if (sub === 'kaz' || sub === 'eng') {
    const list = Q[sub], [w, tr] = pick(list), rev = sub === 'eng' && Math.random() < 0.5;
    const others = shuffle(list.filter(x => x[0] !== w)).slice(0, 2);
    if (rev) return { q: `Как по-английски «${tr}»?`, a: w, o: shuffle([w, ...others.map(x => x[0])]) };
    return { q: `Что значит «${w}»?`, a: tr, o: shuffle([tr, ...others.map(x => x[1])]) };
  }
  const [q, a, o] = pick(Q[sub] || Q.nature); return { q, a, o: shuffle(o) };
}

// ---------- рисунки школы ----------
const SCHOOL_BG = {
  hall: P => { P.rect(0, 0, 320, 180, '#fff8e0'); P.rect(0, 0, 320, 60, '#f6f8e8'); P.rect(0, 58, 320, 3, '#4ccf6a'); P.rect(0, 61, 320, 2, '#ffd23f');
    for (let x = 10; x < 320; x += 60) { P.rect(x, 10, 40, 34, '#9ad8f0'); P.rect(x + 19, 10, 2, 34, '#ffffff'); P.rect(x, 26, 40, 2, '#ffffff'); }
    for (let x = 0; x < 320; x += 14) { P.rect(x, 90, 12, 57, x % 28 ? '#4ccf6a' : '#ffd23f'); P.rect(x + 2, 100, 3, 1, OUT); P.rect(x + 1, 92, 10, 4, '#ffffff'); }
    P.rect(0, 147, 320, 33, '#e8d8b8'); for (let x = 0; x < 320; x += 16) for (let y = 147; y < 180; y += 8) P.rect(x + ((y / 8) % 2) * 8, y, 8, 8, '#f0e4c8'); },
  room: P => { P.rect(0, 0, 320, 180, '#f6f8e8'); P.rect(0, 120, 320, 2, '#4ccf6a');
    P.rect(70, 20, 180, 80, '#8a5226'); P.rect(74, 24, 172, 72, '#2a6a4a'); P.rect(74, 96, 172, 3, '#c8a070');
    for (const x of [10, 270]) { P.rect(x, 24, 40, 50, '#9ad8f0'); P.rect(x + 19, 24, 2, 50, '#ffffff'); P.rect(x, 48, 40, 2, '#ffffff'); }
    P.rect(0, 147, 320, 33, '#d8b888'); for (let x = 0; x < 320; x += 20) P.rect(x, 147, 1, 33, '#c8a878');
    for (const x of [40, 130, 220]) { P.rect(x, 140, 50, 6, '#c98a4a'); P.rect(x + 3, 146, 3, 14, '#8a5a2a'); P.rect(x + 44, 146, 3, 14, '#8a5a2a'); } },
};

// ---------- экран «Школа» ----------
let schoolDay = 0;
SCENES.school = {
  enter() { if (!bgCache.hall) bgCache.hall = makeBg(SCHOOL_BG.hall); },
  update(dt) { music(dt, 'meadow'); },
  draw() {
    ctx.drawImage(bgCache.hall, 0, 0, W, H); dim(0.25);
    const g = save.school.grade, sch = schedule(g);
    plaque('Школа', 'Расписание · ' + gradeName(g) + ' · предметов: ' + gradeSubjects(g).length);
    button('← Город', 20, 18, 150, 54, () => go('city', 'school'), 'purple', 24); coinBadge();
    for (let i = 1; i <= 12; i++) { const x = 40 + (i - 1) * 101, sel = i === g; rr(x, 132, 93, 44, 10, sel ? '#ff8cc6' : '#ffe9c4', sel ? '#ffffff' : '#f0a43a', 3); text(i === 12 ? 'Институт' : i + ' кл', x + 46, 154, i === 12 ? 16 : 20, sel ? '#ffffff' : OUT, 'center'); hotspot([x, 132, 93, 44], () => { save.school.grade = i; persist(); SFX.click(); }); }
    panel(30, 196, 790, 500);
    DAYS.forEach((d, i) => { const x = 50 + i * 154; rr(x, 210, 144, 40, 10, i === schoolDay ? '#ff8cc6' : '#4a3d78', '#ffffff', 2); text(d + (i === 4 && g >= 6 && g < 12 ? ' ✦' : ''), x + 72, 230, 20, '#ffffff', 'center'); hotspot([x, 210, 144, 40], () => { schoolDay = i; SFX.click(); });
      sch[i].forEach((s, j) => { const y = 260 + j * 70; const sp = s === 'magic' || s === 'intro'; rr(x, y, 144, 62, 10, sp ? '#bff3ff' : i === schoolDay ? '#ffe9c4' : '#f6f0ff', sp ? '#b98cff' : '#c9c5e6', 2); wrap(SUBJECTS[s].name, x + 72, y + (SUBJECTS[s].name.length > 12 ? 20 : 31), 134, 16, OUT, 'center', 1.15); hotspot([x, y, 144, 62], () => startLesson(s)); }); });
    panel(840, 196, 410, 500);
    text('Сегодня: ' + ['понедельник', 'вторник', 'среда', 'четверг', 'пятница'][schoolDay], 1045, 232, 24, '#ffd23f', 'center');
    sch[schoolDay].forEach((s, j) => { const y = 260 + j * 58; text((j + 1) + '. ' + SUBJECTS[s].name, 862, y + 14, 18, '#ffffff'); text(SUBJECTS[s].teacher, 880, y + 36, 15, '#d8d4ff', 'left', 500); button('На урок', 1120, y + 2, 112, 44, () => startLesson(s), 'green', 18); });
    button('Перемена!', 880, 616, 330, 56, () => go('mini', 'yard'), 'pink', 24);
    ctx.drawImage(ART.starS, 870, 592 - 24); text('Звёзд за уроки: ' + save.school.stars, 905, 580, 18, '#ffffff');
  },
  key(code) { if (code === 'Escape') go('city', 'school'); },
};

// ---------- урок ----------
let LS = null;
function lessonQuestion() { let q; for (let i = 0; i < 20; i++) { q = makeQuestion(LS.sub, save.school.grade); if (!LS.asked.includes(q.q)) break; } LS.asked.push(q.q); return q; }
function startLesson(sub) { LS = { sub, n: 0, total: 3, q: null, wrong: false, done: false, jumps: 0, t: 0, msg: '', asked: [] }; if (sub !== 'pe') LS.q = lessonQuestion(); go('lesson'); }
SCENES.lesson = {
  enter() { if (!bgCache.room) bgCache.room = makeBg(SCHOOL_BG.room); },
  update(dt) { LS.t += dt; music(dt, 'castle'); },
  draw() {
    const S = SUBJECTS[LS.sub];
    ctx.drawImage(bgCache.room, 0, 0, W, H);
    const tch = personSprite(S.look, 8).r; ctx.drawImage(tch, 120, FLOOR - tch.height - 40);
    rr(60, 600, 290, 46, 12, '#ffffff', '#4ccf6a', 3); text(S.teacher, 205, 623, S.teacher.length > 18 ? 17 : 20, OUT, 'center');
    plaque(S.name, gradeName(save.school.grade) + ' · вопрос ' + Math.min(LS.n + 1, LS.total) + ' из ' + LS.total);
    button('← Школа', 20, 18, 150, 54, () => go('school'), 'purple', 24); coinBadge();
    const board = (s, size = 30) => wrap(s, 640, 150, 640, size, '#ffffff', 'center', 1.3, 700);
    drawGirl(1100, FLOOR + 10, -1, 'idle', false, save.look, save.fairy, false);
    if (LS.done) {
      board(LS.sub === 'six' ? 'Урок окончен! Ты настоящий стилист!' : 'Урок окончен! Молодец!', 36);
      for (let i = 0; i < 3; i++) ctx.drawImage(ART.star, 560 + i * 60, 230 + Math.sin(T * 4 + i) * 6);
      text('+' + LS.coinGot + ' ' + coinWord(LS.coinGot) + ' · +1 звезда в дневник', 640, 330, 24, '#ffd23f', 'center', 700, OUT);
      button('На перемену', 420, 420, 210, 60, () => go('mini', 'yard'), 'pink'); button('В школу', 650, 420, 210, 60, () => go('school'));
      return;
    }
    if (LS.sub === 'pe') {
      board('Магическая зарядка! Прыгни 5 раз — с каждым прыжком появятся искорки.', 26);
      text('Прыжков: ' + LS.jumps + ' из 5', 640, 300, 30, '#ffd23f', 'center', 700, OUT);
      for (let i = 0; i < LS.jumps * 4; i++) { ctx.fillStyle = i % 2 ? '#bff3ff' : '#ffd23f'; ctx.fillRect(1100 + Math.cos(T * 3 + i) * 90, 400 + Math.sin(T * 3 + i) * 90, 8, 8); }
      button('Прыжок!', 540, 420, 200, 64, () => { LS.jumps++; SFX.jump(); if (LS.jumps >= 5) { SFX.magic(); finishLesson(); } }, 'pink'); return;
    }
    board(LS.q.q);
    LS.q.o.forEach((o, i) => button(o, 330 + i * 214, 420, 200, 64, () => {
      if (o === LS.q.a) { SFX.star(); LS.n++; LS.msg = pick(['Молодец!', 'Правильно!', 'Отлично!', 'Умница!']); if (LS.n >= LS.total) finishLesson(); else LS.q = lessonQuestion(); }
      else { SFX.hit(); LS.msg = 'Попробуй ещё раз!'; }
    }, 'cream', answerFont(o)));
    if (LS.msg) { rr(190, 470, 200, 44, 12, '#ffffff', null, 3); text(LS.msg, 290, 492, 20, OUT, 'center'); }
    for (let i = 0; i < LS.total; i++) ctx.drawImage(i < LS.n ? ART.starS : ART.heartE, 600 + i * 34, 530);
  },
  key(code) { if (code === 'Escape') go('school'); },
};
// PW-011: размер шрифта ответа подбирается так, чтобы текст помещался в кнопку 200 px с полями
function answerFont(o) { for (const z of [24, 20, 18, 16]) { ctx.font = `700 ${z}px ${FONT}`; if (ctx.measureText(o).width <= 184) return z; } return 14; }
function finishLesson() { LS.done = true; LS.coinGot = addCoins(3); save.school.stars++; persist(); SFX.win(); }
