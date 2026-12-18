/* kaloria.uz — shared helpers: language, texts, UTM, API, formatting. */
(function () {
  'use strict';

  // Russian texts for [data-i18n] elements. Uzbek is the HTML itself, captured on load.
  var RU = {
    // landing v2 (one page)
    navHow: 'Как это работает', orderNow: 'Заказать', heroH: '5 диетических блюд каждый день — до вашей двери',
    heroSub: 'Калории посчитаны до грамма. Доставляем каждый день по Ташкенту.',
    trialL: 'Пробный день', firstOrder: 'Первый заказ', tgWrite: 'Написать в Telegram',
    t1: '5 приёмов пищи', t2: 'Привозим утром и вечером', t3: 'На каждом контейнере ккал / белки / жиры / углеводы',
    rationsQ: 'Какой рацион вам подходит?', rationsSub2: 'Блюда одни и те же — размер порции зависит от вашей нормы калорий.',
    notSure: 'Не знаете, какой подходит? Рассчитайте свою норму', howH: 'Как это работает?',
    h1t: 'Выберите рацион', h1p: 'По калорийности: лёгкий, средний или сытный. Не знаете — посчитаем за 30 секунд.',
    h2t: 'Оставьте номер — менеджер позвонит', h2p: 'Подтвердим адрес и дату начала. Заказ на завтра — до 18:00.',
    h3t: 'Утром или вечером еда у вашей двери', h3p: '08:00–10:00 или 18:00–22:30 — в термосумке, с этикеткой на каждом контейнере.',
    fact1: 'До 18:00 можно поставить завтрашний день на паузу — день переносится в конец подписки',
    fact2: 'Кухня-партнёр готовит свежее каждый день', revH: 'Отзывы клиентов',
    calcH: 'Рассчитайте свою норму калорий за 30 секунд', calcP: 'Приложение скачивать не нужно. Вместе с результатом покажем подходящий рацион.',
    cGender: 'Пол', cF: 'Женщина', cM: 'Мужчина', cGoal: 'Цель', cLose: 'Похудеть', cKeep: 'Держать вес', cGain: 'Набрать',
    cAge: 'Возраст', cW: 'Вес', calcBtn: 'Рассчитать',
    fq1: 'Доставляете в воскресенье?', fa1: 'Нет, воскресенье — выходной. С понедельника по субботу доставляем утром 08:00–10:00 или вечером 18:00–22:30. Поэтому 1 неделя = 6 дней доставки.',
    fq2: 'Можно поставить день на паузу?', fq3: 'Как оплатить?',
    bandH: 'Начните завтра с утра', bandP: 'Оставьте номер — наш администратор сам вам позвонит.', bandBtn: 'Оставить заявку', anyRation: 'Любой рацион', firstDay: 'Первый день', ofHint: 'Наш администратор позвонит и сам уточнит адрес и время доставки.',
    fromW: '', perDayL: 'пробный день', pickH: 'Изменить рацион, калории и срок',
    nav0: 'Рационы', nav1: 'Меню', nav2: 'Цены', nav3: 'Пауза', nav4: 'Вопросы',
    tab0: 'Рационы', tab1: 'Меню', tab2: 'Цены', tab3: 'Доставка', tab4: 'Вопросы',
    subShort: '5 приёмов пищи, взвешенных до грамма, — каждый день в удобное вам время.',
    f1s: 'приёмов пищи', f2s: 'до этого можно поставить день на паузу', f3s: 'Воскресенье — выходной',
    heroTag2: 'На каждом контейнере ккал, белки, жиры, углеводы', heroTag: 'Рацион «Средний» · 1 день',
    sunLine: 'Воскресенье — выходной, доставки нет.', trustH2: 'Качество', footWarn: 'Блюда для здоровых людей, не заменяют лечебное питание.',
    ctaShort: 'Рассчитать', ctaCalc: 'Рассчитать мои калории', sec30: '30 секунд', ctaTest: 'Пробный день',
    eyebrow: 'По всему Ташкенту · Пн–Сб, утром или вечером',
    h1a: 'Еда готова.', h1b: 'Калории', h1c: 'посчитаны.',
    sub: '5 приёмов пищи, взвешенных до грамма, — на каждом контейнере этикетка с ккал, белками, жирами и углеводами. Вы просто едите, считаем мы.',
    f1: 'приёмов пищи каждый день', f2: 'до этого — бесплатная пауза', f3b: 'Вс', f3: 'воскресенье — выходной',
    boxTitle: 'Бокс на сегодня', boxSub: 'Выберите калорийность', total: 'Итого за день',
    k1: '01 — Рационы', rationsH: 'Три рациона по калорийности', rationsSub: 'Рацион — набор блюд на день; блюда одни и те же, отличается размер порций. Калькулятор подберёт ближайший к вашей норме.',
    k2: '02 — Меню', menuH: 'Меню на один день', menuSub: 'Каждый день новые блюда. В воскресенье отдыхаем.',
    k3: '03 — Распорядок', dayH: 'В 18:00 заказ фиксируется — на следующий день он у вашей двери в выбранное время',
    st1h: 'Заказ фиксируется', st1p: 'До этого времени можно пропустить завтрашний день (пауза) или сменить адрес.',
    st2t: 'Каждый день', st2h: 'Кухня готовит свежее', st2p: 'Перед доставкой кухня-партнёр взвешивает каждую порцию и клеит этикетку.',
    st3h: 'В выбранное время', st3p: 'Утром 08:00–10:00 или вечером 18:00–22:30 — курьер привозит бокс на день в термосумке.',
    slotLabel: 'Время доставки', slotM: 'Утром', slotE: 'Вечером',
    sun1: 'Воскресенье', sun2: 'выходной',
    k4: '04 — Цены', priceH: 'Выберите срок — цена посчитается сразу', rLabel: 'Рацион', dLabel: 'Срок',
    sundayNote: 'В воскресенье доставки нет, поэтому 1 неделя = 6 дней доставки. Пропущенные (на паузе) дни переносятся в конец подписки.',
    rcTitle: 'Расчёт', rcRation: 'Рацион', rcTerm: 'Срок', rcDays: 'Дней доставки', rcPrice: 'Цена за день', rcDisc: 'Скидка', rcTotal: 'Итого',
    order: 'Оставить заказ', orderHow: 'Оставьте имя и номер — менеджер позвонит и подтвердит рацион, адрес и дату начала. Есть вопросы — «Связаться с менеджером».', mgr: 'Связаться с менеджером', testNote: 'Пробный день оплачивается заранее. На следующий день менеджер позвонит и предложит оформить неделю или месяц.', kLabel: 'Калорийность', mLabel: 'Приёмов пищи в день',
    rcThanks: '*** Спасибо! Приятного аппетита ***',
    k5: '05 — Пауза', freezeH: 'Планы изменились? Пропустите день (пауза).',
    r1: 'Пауза бесплатна и без условий — сколько угодно дней.',
    r2: 'Завтрашний день можно поставить на паузу до 18:00. После 18:00 заказ на завтра фиксируется.',
    r3: 'Пропущенный день не пропадает — он переносится в конец подписки.',
    r4: 'Пропущенный день нужно использовать в течение 1 месяца. Через месяц он сгорает.',
    calHint: 'Пример календаря — нажмите на день', tryTime: 'Попробуйте, время:',
    lgFrz: 'Заморожен', lgLock: 'Зафиксирован', lgSun: 'Выходной', lgToday: 'Сегодня', frozenN: 'Замороженные дни', burnFirst: 'Использовать до',
    kitchenTag: 'Временное фото', k6: '06 — Доверие', trustH: 'Кто готовит еду и кто её проверяет?',
    tr1h: 'Профессиональная кухня-партнёр', tr1p: 'Блюда каждый день свежими готовят опытные повара.',
    tr2h: 'Меню составляет диетолог', tr4h: 'Реальные боксы и отзывы клиентов', tr4p: 'В нашем Instagram',
    tr3h: 'Этикетка на каждом контейнере', tr3p: 'Дата приготовления, срок хранения, ккал, белки, жиры и углеводы.',
    warnT: 'ВНИМАНИЕ', warn: 'Блюда предназначены для здоровых людей и не заменяют лечебное питание (сахарный диабет, болезни почек, тяжёлая аллергия). В таких случаях сначала проконсультируйтесь с врачом.',
    k7: '07 — Вопросы', faqH: 'Частые вопросы', faqAsk: 'Спросить в Telegram',
    q1: 'Когда и как доставляется еда?', a1: 'С понедельника по субботу в две смены: утром 08:00–10:00 или вечером 18:00–22:30 — удобное время вы выбираете при заказе. Бокс приезжает в термосумке. Воскресенье — выходной.',
    q2: 'Как пропустить день (пауза)?', a2: 'Напишите или позвоните менеджеру — для завтрашнего дня до 18:00. Пауза бесплатна, день переносится в конец подписки и должен быть использован в течение 1 месяца — потом сгорает.',
    q3: 'Можно сменить адрес?', a3: 'Да. Адрес завтрашней доставки можно сменить до 18:00.',
    q4: 'Какой рацион мне подходит?', a4: 'Пройдите калькулятор: по полу, возрасту, росту, весу и активности посчитаем вашу норму калорий и покажем подходящий рацион.',
    heroAlt: 'Диетический боул с тофу, яйцом и свежими овощами',
    q5: 'Как оплатить?', a5: 'После заявки менеджер позвонит, подтвердит заказ и пришлёт ссылку на оплату через Payme, Click или Uzum.', q6: 'Куда доставляете и сколько стоит доставка?',
    finalH: 'Узнайте свою норму калорий за 30 секунд', finalP: 'Приложение скачивать не нужно. Вместе с результатом покажем подходящий рацион и цену.',
    footTag: 'Доставка диетического питания с точно рассчитанной калорийностью по Ташкенту.', offer: 'Публичная оферта', privacy: 'Политика конфиденциальности',
    name: 'Ваше имя', phone: 'Номер телефона', consent: 'Нажимая кнопку, я соглашаюсь на обработку моих данных.', send: 'Оставить заказ',
    district: 'Район', districtPick: 'Выберите', onlyTashkent: 'Доставляем только по городу Ташкенту.', startL: 'Первый день доставки', districtOther: 'Другой / область', address: 'Адрес', optional: '(необязательно)', addressPh: 'Улица, дом, ориентир',
    otherNote: 'Пока доставляем только по Ташкенту. Если вы в области — менеджер уточнит возможность.', noteL: 'Аллергия или комментарий', notePh: 'Например: аллергия на орехи, домофон 45',
    okH: 'Заявка принята!', okP: 'Что будет дальше:', ok1: 'Менеджер позвонит и подтвердит рацион, адрес и дату начала.', ok2: 'Оплату и детали доставки обсудите по телефону.', ok3: 'После оплаты первый бокс привезём в согласованный день в выбранное время.', close: 'Закрыть',
    shDate: 'Замораживаемый день', terms: 'Условия заморозки', shAdded: 'Добавится к подписке', plus1: '+1 день', shBurn: 'Использовать до', shAgree: 'Я ознакомлен(а) с условиями', shOk: 'Заморозить',
    // quiz page
    back: 'Назад', next: 'Далее', yourLabel: 'ВАША ЭТИКЕТКА', labelDef: 'Этикетка калорий', labelSub: 'Заполняется по мере ответов', daily: 'Норма в день',
    formula: 'Расчёт по международной формуле Миффлина–Сан Жеора, которой пользуются диетологи. Результат не является медицинским диагнозом.', bmrL: 'Расход в покое (BMR)', tdeeL: 'Расход за день с активностью (TDEE)',
    intro: '6 вопросов, 30 секунд. Скачивать приложение не нужно.',
    s0k: 'Вопрос 1 / 6', s0: 'Ваш пол', s1k: 'Вопрос 2 / 6', s1: 'Какая у вас цель?', s2k: 'Вопрос 3 / 6', s2: 'Возраст, рост и вес',
    s3k: 'Вопрос 5 / 6', s3: 'Насколько активен ваш день?', s4k: 'Вопрос 6 / 6', s4: 'Есть ли у вас сахарный диабет, болезни почек или тяжёлая пищевая аллергия?',
    s4p: 'Наша еда для здоровых людей. По вашему ответу предложим самый безопасный вариант.',
    s5k: 'Результат готов', s5: 'Ваша дневная норма рассчитана', gateHint: 'Оставьте контакты, чтобы увидеть белки, жиры, углеводы, подходящее меню и цену.', gateBtn: 'Показать меню и цену',
    s6: 'Подходящий рацион готов', match: 'Ваш рацион', from: 'Цена', payTest: 'Пробный день — заказать', subs: 'Подписка от 1 недели до 1 месяца',
    riskNote: 'Вы отметили ограничения по здоровью. Вместо онлайн-заказа с вами свяжется менеджер и проконсультирует с учётом рекомендаций врача.',
    disc: 'Блюда предназначены для здоровых людей и не заменяют лечебное питание (сахарный диабет, болезни почек, тяжёлая аллергия).',
    kcalDay: 'ккал / день', home: 'На главную', empty: 'Здесь соберутся ваши ответы',
    offerTitle: 'Публичная оферта'
  };

  var DATA = {
    uz: {
      kcal: 'kkal', g: 'g', sum: 'so‘m', P: 'Oqsil', F: 'Yog‘', C: 'Uglevod', P1: 'O', F1: 'Y', C1: 'U',
      types: ['Nonushta', 'Tamaddi', 'Tushlik', 'Tamaddi', 'Kechki ovqat'],
      dish: { A: 'Avokado-tost va tuxum', Y: 'Yunon yogurti, qulupnay', C: 'Grilda tovuq, sabzavotlar', W: 'Tofu va guruch bouli', S: 'Losos, kinoa, yashil loviya', L: 'Mol go‘shtli iliq salat', V: 'No‘xat va avokado bouli' },
      tick: 'ERTANGI MENYU', meals5: '5 MAHAL',
      rations: { ozish: ['Yengil', '1200–1400', 'Kunlik me’yori 1500 kkal gacha bo‘lganlar uchun — ko‘pincha ozayotgan ayollar'], balans: ['O‘rta', '1600–1900', 'Me’yori 1500–2000 kkal: vaznini saqlayotgan ayollar, ozayotgan erkaklar'], sport: ['To‘yimli', '2200–2800', 'Me’yori 2000 kkal dan yuqori: erkaklar, faol va sport bilan shug‘ullanuvchilar'] },
      dayTot: 'Jami bir kunda', rationMeta: '5 mahal · 1 kunlik qiymat', kcalWord: 'Kaloriya', choose: 'Menga mosini hisoblash', firstDay: 'Birinchi kun', afterL: 'keyin {p} so‘mdan / kun', afterS: 'birinchi kun · keyin {p} so‘mdan', popular: 'Eng ko‘p tanlanadi', pick: 'Tanlash', perDayS: ' / kun',
      dows: ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'], off: 'dam',
      plans: { d1: '1 kun', d3: '3 kun', w1: '1 hafta', w2: '2 hafta', w3: '3 hafta', w4: '4 hafta', m1: '1 oy' }, testTag: 'Sinov', daysW: 'kun', perDay: 'kun',
      months: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'],
      wdays: ['yakshanba', 'dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba'],
      start: 'Boshlanish', startL: 'Birinchi yetkazish kuni', perMeal: 'mahal', tomorrow: 'ertaga', nearest: 'eng yaqin',
      errAddr: 'Tuman va manzilni kiriting — yetkazish uchun kerak.',
      deliveryDefault: 'Faqat Toshkent shahri ichida — barcha 12 tumanga. Toshkent viloyatiga hozircha yetkazmaymiz. Buyurtma berishda yetkazish nuqtasini xaritada belgilaysiz.',
      monthsN: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
      until: 'gacha',
      ofKick: { test_drive: '1 kunlik sinov', subscription: 'Obuna', manager: 'Menejer' },
      ofTitle: { test_drive: '1 kunlik sinovni buyurtma qilish', subscription: 'Obunani rasmiylashtirish', manager: 'Menejer qo‘ng‘iroq qiladi' },
      ofSend: { test_drive: 'Buyurtma qoldirish', subscription: 'Buyurtma qoldirish', manager: 'So‘rov yuborish' },
      ofChoice: 'Tanlovingiz', ofTotal: 'Jami',
      mOpt: { 5: '5 mahal', 4: '4 mahal', 3: '3 mahal' }, mSub: { 5: 'standart', 4: '16:30 tamaddisiz', 3: 'tamaddisiz' },
      mWhat: { 4: '16:30 dagi tamaddi (perekus) bo‘lmaydi', 3: 'ikkala tamaddi — 11:00 va 16:30 (perekus) bo‘lmaydi' },
      mNote: '{n} mahal: {what}. Kunlik narx 5 mahal narxidan −{p}% arzon.', mRow: 'Mahal soni',
      errContact: 'Ism va telefon raqamini to‘g‘ri kiriting', errNet: 'Internet bilan bog‘lanib bo‘lmadi. Qaytadan urinib ko‘ring.',
      genders: ['Ayol', 'Erkak'],
      goals: [['−', 'Ozish', 'Ortiqcha vazndan xalos bo‘lish'], ['=', 'Vaznni saqlash', 'To‘g‘ri va tartibli ovqatlanish'], ['+', 'Massa olish', 'Mashg‘ulot va mushak uchun']],
      sl: ['Yosh', 'Bo‘y', 'Vazn'], units: ['yosh', 'sm', 'kg'],
      acts: [['Kam harakat', 'Ofis ishi, deyarli sport yo‘q'], ['Yengil faol', 'Haftada 1–3 marta mashg‘ulot'], ['O‘rtacha faol', 'Haftada 3–5 marta mashg‘ulot'], ['Juda faol', 'Har kuni sport yoki jismoniy ish']],
      health: [['Yo‘q', 'Sog‘lig‘im bo‘yicha cheklov yo‘q'], ['Ha, bor', 'Menejer siz bilan alohida gaplashadi']],
      rows: ['Jins', 'Maqsad', 'Yosh', 'Bo‘y', 'Vazn', 'TMI', 'Maqsad vazn', 'Faollik'], kick: 'Natija', sumDay: 'so‘m / kun'
    },
    ru: {
      kcal: 'ккал', g: 'г', sum: 'сум', P: 'Белки', F: 'Жиры', C: 'Углеводы', P1: 'Б', F1: 'Ж', C1: 'У',
      types: ['Завтрак', 'Перекус', 'Обед', 'Перекус', 'Ужин'],
      dish: { A: 'Тост с авокадо и яйцом', Y: 'Греческий йогурт с клубникой', C: 'Курица гриль с овощами', W: 'Боул с тофу и рисом', S: 'Лосось, киноа, стручковая фасоль', L: 'Тёплый салат с говядиной', V: 'Боул с нутом и авокадо' },
      tick: 'МЕНЮ НА ЗАВТРА', meals5: '5 ПРИЁМОВ',
      rations: { ozish: ['Лёгкий', '1200–1400', 'Для нормы до 1500 ккал в день — чаще всего женщины, которые худеют'], balans: ['Средний', '1600–1900', 'Норма 1500–2000 ккал: женщины, держащие вес, и мужчины, которые худеют'], sport: ['Сытный', '2200–2800', 'Норма выше 2000 ккал: мужчины, активные и занимающиеся спортом'] },
      dayTot: 'Итого за день', rationMeta: '5 приёмов · значения за день', kcalWord: 'Калории', choose: 'Рассчитать подходящий', firstDay: 'Первый день', afterL: 'далее от {p} сум / день', afterS: 'первый день · далее от {p} сум', popular: 'Чаще всего выбирают', pick: 'Выбрать', perDayS: ' / день',
      dows: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'], off: 'вых',
      plans: { d1: '1 день', d3: '3 дня', w1: '1 неделя', w2: '2 недели', w3: '3 недели', w4: '4 недели', m1: '1 месяц' }, testTag: 'Тест', daysW: 'дн.', perDay: 'день',
      months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
      wdays: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
      start: 'Начало', startL: 'Первый день доставки', perMeal: 'приём пищи', tomorrow: 'завтра', nearest: 'ближайший',
      errAddr: 'Укажите район и адрес — они нужны для доставки.',
      deliveryDefault: 'Только в пределах города Ташкента — во все 12 районов. В Ташкентскую область пока не доставляем. При заказе вы отмечаете точку доставки на карте.',
      monthsN: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      until: '',
      ofKick: { test_drive: 'Пробный день', subscription: 'Подписка', manager: 'Менеджер' },
      ofTitle: { test_drive: 'Заказать пробный день', subscription: 'Оформить подписку', manager: 'Менеджер перезвонит' },
      ofSend: { test_drive: 'Оставить заказ', subscription: 'Оставить заказ', manager: 'Отправить запрос' },
      ofChoice: 'Ваш выбор', ofTotal: 'Итого',
      mOpt: { 5: '5 приёмов', 4: '4 приёма', 3: '3 приёма' }, mSub: { 5: 'стандарт', 4: 'без перекуса 16:30', 3: 'без перекусов' },
      mWhat: { 4: 'без перекуса в 16:30', 3: 'без обоих перекусов (11:00 и 16:30)' },
      mNote: '{n} приёма: {what}. Цена за день на {p}% ниже 5-разовой.', mRow: 'Приёмов пищи',
      errContact: 'Введите имя и номер телефона правильно', errNet: 'Нет связи с интернетом. Попробуйте ещё раз.',
      genders: ['Женщина', 'Мужчина'],
      goals: [['−', 'Похудеть', 'Избавиться от лишнего веса'], ['=', 'Держать вес', 'Правильный режим питания'], ['+', 'Набрать массу', 'Для тренировок и мышц']],
      sl: ['Возраст', 'Рост', 'Вес'], units: ['лет', 'см', 'кг'],
      acts: [['Минимум движения', 'Офис, почти без спорта'], ['Лёгкая активность', '1–3 тренировки в неделю'], ['Средняя активность', '3–5 тренировок в неделю'], ['Высокая активность', 'Спорт каждый день или физический труд']],
      health: [['Нет', 'Ограничений по здоровью нет'], ['Да, есть', 'Менеджер свяжется с вами отдельно']],
      rows: ['Пол', 'Цель', 'Возраст', 'Рост', 'Вес', 'ИМТ', 'Желаемый вес', 'Активность'], kick: 'Результат', sumDay: 'сум / день'
    }
  };

  var CFG = window.KALORIA || {};
  CFG.prices = CFG.prices || { ozish: 159000, balans: 179000, sport: 209000 };
  CFG.trialPrice = +CFG.trialPrice || 120000;
  CFG.discounts = CFG.discounts || { d1: 0, d3: 0, w1: 0, w2: 3, w3: 5, w4: 7, m1: 10 };
  CFG.planDays = CFG.planDays || { d1: 1, d3: 3, w1: 6, w2: 12, w3: 18, w4: 24, m1: 26 };
  // 4 / 3 meals: percent off the 5-meal day price (−10% / −20%; set in the CRM).
  CFG.mealDiscounts = CFG.mealDiscounts || { 4: 10, 3: 20 };
  function mealPrice(base, meals) {
    var pct = (+meals === 4 || +meals === 3) ? (+CFG.mealDiscounts[meals] || 0) : 0;
    return pct ? Math.round(base * (1 - pct / 100) / 1000) * 1000 : base;
  }
  // One source for kcal per meal and the daily macros of every calorie option: ration cards, the menu
  // and the calculator result all read these (sample menu until the kitchen's real one is in).
  var KC = {
    1200: [280, 120, 380, 110, 310], 1400: [320, 140, 440, 130, 370], 1600: [360, 170, 500, 160, 410],
    1900: [430, 200, 590, 190, 490], 2200: [480, 250, 680, 240, 550], 2500: [550, 280, 770, 270, 630],
    2800: [615, 315, 860, 300, 710]
  };
  var MACROS = {
    1200: { p: 90, f: 40, c: 120 }, 1400: { p: 100, f: 47, c: 146 }, 1600: { p: 110, f: 53, c: 172 },
    1900: { p: 130, f: 63, c: 205 }, 2200: { p: 150, f: 70, c: 245 }, 2500: { p: 170, f: 80, c: 280 },
    2800: { p: 190, f: 90, c: 310 }
  };
  // First delivery days a customer can pick: tomorrow before 18:00 (Tashkent), else the day after; no Sundays.
  function startDays(n) {
    var t = new Date(Date.now() + 5 * 3600e3), d = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + (t.getUTCHours() >= 18 ? 2 : 1))), out = [];
    while (out.length < n) { if (d.getUTCDay() !== 0) out.push(d.toISOString().slice(0, 10)); d.setUTCDate(d.getUTCDate() + 1); }
    return out;
  }
  /** "2026-11-30" → "30-noyabr, dushanba" / "30 ноября, понедельник" */
  function dayLabel(iso) {
    var D = DATA[lang], d = new Date(iso + 'T00:00:00Z');
    return (lang === 'uz' ? d.getUTCDate() + '-' + D.months[d.getUTCMonth()] : d.getUTCDate() + ' ' + D.months[d.getUTCMonth()]) + ', ' + D.wdays[d.getUTCDay()];
  }
  // Calorie options per ration — the same list the quiz recommends from and the CRM sells.
  var SKUS = { ozish: [1200, 1400], balans: [1600, 1900], sport: [2200, 2500, 2800] };
  CFG.telegram = CFG.telegram || '';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; }

  // ── language ──
  var listeners = [];
  var lang = (function () {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ru' || q === 'uz') return q;
    var s = store('k_lang');
    if (s === 'ru' || s === 'uz') return s;
    return 'uz';
  })();
  var nodes = null, phNodes = [], altNodes = [], titleUz = '', titleRu = '';
  function capture() {
    nodes = Array.prototype.map.call(document.querySelectorAll('[data-i18n]'), function (el) { return { el: el, key: el.getAttribute('data-i18n'), uz: el.innerHTML }; });
    phNodes = Array.prototype.map.call(document.querySelectorAll('[data-i18n-ph]'), function (el) { return { el: el, key: el.getAttribute('data-i18n-ph'), uz: el.getAttribute('placeholder') }; });
    altNodes = Array.prototype.map.call(document.querySelectorAll('[data-i18n-alt]'), function (el) { return { el: el, key: el.getAttribute('data-i18n-alt'), uz: el.getAttribute('alt') }; });
    // Tab title: Uzbek is the page's <title>, Russian comes from <meta name="title-ru">.
    titleUz = document.title;
    var tr = document.querySelector('meta[name="title-ru"]');
    titleRu = tr ? tr.getAttribute('content') : '';
  }
  function applyLang() {
    if (!nodes) capture();
    document.documentElement.lang = lang;
    nodes.forEach(function (n) { var v = lang === 'ru' ? RU[n.key] : n.uz; if (v != null && n.el.innerHTML !== v) n.el.innerHTML = v; });
    phNodes.forEach(function (n) { var v = lang === 'ru' ? RU[n.key] : n.uz; if (v != null) n.el.setAttribute('placeholder', v); });
    altNodes.forEach(function (n) { var v = lang === 'ru' ? RU[n.key] : n.uz; if (v != null) n.el.setAttribute('alt', v); });
    document.title = lang === 'ru' && titleRu ? titleRu : titleUz;
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    listeners.forEach(function (fn) { fn(lang); });
  }
  function setLang(l) { lang = l; store('k_lang', l); applyLang(); }

  // ── UTM / attribution (kept 30 days; a new ad link or new UTM tags replace the old ones) ──
  // ?k=<code> is an ad link made in the Telegram bot (/link <code>): it marks the visitor for the ad report.
  function adCodeOf(v) {
    var s = String(v || '').trim().toLowerCase().replace(/[\s.]+/g, '-').replace(/[^a-z0-9_-]/g, '').replace(/-+/g, '-').replace(/^[-_]+|[-_]+$/g, '');
    return /^[a-z0-9][a-z0-9_-]{1,39}$/.test(s) ? s : '';
  }
  (function () {
    var p = new URLSearchParams(location.search);
    var utm = {}, ad = adCodeOf(p.get('k'));
    ['source', 'medium', 'campaign', 'content', 'term'].forEach(function (k) { var v = p.get('utm_' + k); if (v) utm[k] = v.slice(0, 200); });
    if (!utm.source && p.get('fbclid')) utm.source = 'facebook';
    if (!utm.source && p.get('ttclid')) utm.source = 'tiktok';
    if (ad) { if (!utm.source || utm.source === 'facebook') utm.source = 'reklama'; if (!utm.campaign) utm.campaign = ad; }
    var prev = null;
    try { prev = JSON.parse(store('k_attr') || 'null'); } catch (e) { prev = null; }
    var fresh = prev && prev.t > Date.now() - 30 * 864e5, tagged = Object.keys(utm).length > 0;
    if (tagged || !fresh) {
      store('k_attr', JSON.stringify({
        utm: tagged ? utm : (fresh ? prev.utm : {}),
        // Other UTM tags without ?k= are a different campaign, so the old ad no longer gets the credit.
        ad: ad || (!tagged && fresh ? prev.ad || '' : ''),
        referrer: document.referrer ? document.referrer.slice(0, 300) : (fresh ? prev.referrer : ''), landingPath: (location.pathname + location.search).slice(0, 300), t: Date.now()
      }));
    }
  })();
  function attribution() {
    try { var a = JSON.parse(store('k_attr') || 'null'); if (a) return { utm: a.utm || {}, ad: a.ad || '', referrer: a.referrer || '', landingPath: a.landingPath || '' }; } catch (e) {}
    return { utm: {}, ad: '', referrer: '', landingPath: location.pathname };
  }

  // ── Own visit counter (for the /reklama report in the Telegram bot) ──
  // An anonymous random id per browser, so one person is counted once; each event once per page view.
  function visitorId() {
    var v = store('k_vid');
    if (v && /^[a-z0-9]{8,40}$/.test(v)) return v;
    var a = new Uint8Array(12);
    try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); }
    v = Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
    store('k_vid', v);
    return v;
  }
  var evSeen = {};
  function ev(name) {
    name = String(name || '').toLowerCase();
    if (!/^[a-z0-9_]{2,48}$/.test(name) || evSeen[name]) return;
    evSeen[name] = 1;
    try {
      var body = JSON.stringify({ v: visitorId(), k: attribution().ad, e: name, p: location.pathname });
      if (navigator.sendBeacon && navigator.sendBeacon('/api/v1/ev', new Blob([body], { type: 'application/json' }))) return;
      fetch('/api/v1/ev', { method: 'POST', headers: { 'content-type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
    } catch (e) {}
  }
  ev('visit');

  // Standard ad events (Meta / TikTok) plus a Yandex Metrika goal with the same name.
  var STD = { Lead: 1, InitiateCheckout: 1, ViewContent: 1, Contact: 1 };
  // eventId (e.g. "lead-123"): the same request sent twice is counted once by Meta.
  function track(ev, params, eventId) {
    try { if (window.fbq) window.fbq(STD[ev] ? 'track' : 'trackCustom', ev, params || {}, eventId ? { eventID: eventId } : undefined); } catch (e) {}
    try { if (window.ttq) window.ttq.track(ev === 'Lead' ? 'SubmitForm' : ev, params || {}); } catch (e) {}
    goal(ev, params);
  }
  // Metrika-only goal (quiz steps etc. — too noisy for ad pixels).
  function goal(name, params) {
    try { if (window.ym && window.KALORIA_YM) window.ym(window.KALORIA_YM, 'reachGoal', name, params || {}); } catch (e) {}
    ev(name);
  }

  function post(url, body) {
    return fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, data: j }; }); });
  }

  /** "4 mahal: Perekus 16:30 bo‘lmaydi. … −10% …" (empty for 5 meals). */
  function mealNote(meals) {
    var D = DATA[lang]; meals = +meals;
    if (meals !== 4 && meals !== 3) return '';
    return D.mNote.replace('{n}', meals).replace('{what}', D.mWhat[meals]).replace('{p}', +CFG.mealDiscounts[meals] || 0);
  }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function phoneDigits(v) { var d = String(v || '').replace(/\D/g, ''); if (d.length > 9 && d.indexOf('998') === 0) d = d.slice(3); return d.slice(0, 9); }
  function phoneFmt(d) { return [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' '); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fdate(d) { var D = DATA[lang]; return lang === 'uz' ? d.getDate() + '-' + D.months[d.getMonth()] : d.getDate() + ' ' + D.months[d.getMonth()]; }
  function planTotal(ration, plan, meals) {
    // The 1-day trial has one fixed price for any ration (SITE_TRIAL_PRICE on the server).
    var days = CFG.planDays[plan], price = plan === 'd1' ? CFG.trialPrice : mealPrice(CFG.prices[ration], meals || 5), disc = CFG.discounts[plan] || 0;
    var gross = days * price; var total = Math.round(gross * (1 - disc / 100) / 1000) * 1000;
    return { days: days, price: price, disc: disc, gross: gross, total: total, meals: +meals || 5, mealPct: (+meals === 4 || +meals === 3) ? (+CFG.mealDiscounts[meals] || 0) : 0 };
  }

  // Keep the last lead (id + key) so a later plan choice updates the same CRM row.
  // Online payment on the website only when the server has a live (or test-demo) provider; otherwise
  // every form just leaves the request and the manager calls back.
  function online() { var p = CFG.payments; return !!(p && (p.mode === 'live' || p.mode === 'demo') && p.providers && p.providers.length); }
  function saveLead(l) { store('k_lead', JSON.stringify({ id: l.id, key: l.key, name: l.name, phone: l.phone, t: Date.now() })); }
  function lastLead() { try { var l = JSON.parse(store('k_lead') || 'null'); return l && l.t > Date.now() - 14 * 864e5 ? l : null; } catch (e) { return null; } }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b) setLang(b.getAttribute('data-lang'));
  });

  // Business details from env vars; any block without data stays hidden (no placeholders on the live site).
  function initLinks() {
    document.querySelectorAll('.js-tg').forEach(function (a) {
      if (CFG.telegram) a.href = CFG.telegram; else a.style.display = 'none';
    });
    if (CFG.phone) document.querySelectorAll('.js-phone').forEach(function (a) { a.href = 'tel:' + CFG.phone; a.textContent = CFG.phone; a.style.display = ''; });
    var co = CFG.company || {};
    // The footer shows the city we serve; the full legal address stays in the offer (oferta).
    var coText = [co.name, co.inn ? (lang === 'ru' ? 'ИНН ' : 'STIR ') + co.inn : '', co.name || co.inn ? (lang === 'ru' ? 'г. Ташкент' : 'Toshkent sh.') : ''].filter(Boolean).join(' · ');
    document.querySelectorAll('.js-company').forEach(function (e) { e.textContent = coText; e.style.display = coText ? '' : 'none'; });
    var T = CFG.text || {};
    var pick = function (o) { return o ? (lang === 'ru' ? o.ru || o.uz : o.uz) || '' : ''; };
    var show = function (sel, txt, rowSel) {
      document.querySelectorAll(sel).forEach(function (e) { e.textContent = txt; });
      if (rowSel) document.querySelectorAll(rowSel).forEach(function (e) { e.style.display = txt ? '' : 'none'; });
    };
    var deliv = pick(T.delivery) || DATA[lang].deliveryDefault;
    show('.js-delivery', deliv, '.js-delivery-row');
    show('.js-delivery2', deliv, '.js-faq-deliv');
    if (CFG.phone) document.querySelectorAll('.js-phone-ic').forEach(function (a) { a.href = 'tel:' + CFG.phone; a.hidden = false; });
    show('.js-kitchen', pick(T.kitchen));
    show('.js-dietitian', pick(T.dietitian), '.js-diet-row');
    var hasDiet = !!pick(T.dietitian);
    document.querySelectorAll('.js-n3').forEach(function (e) { e.textContent = hasDiet ? '03' : '02'; });
    document.querySelectorAll('.js-n4').forEach(function (e) { e.textContent = hasDiet ? '04' : '03'; });
    // The Instagram link is only created when a real URL is configured (no dead href="#").
    document.querySelectorAll('.js-insta-row').forEach(function (row) {
      var slot = row.querySelector('.js-insta-slot');
      if (!CFG.instagram) { row.remove(); return; }
      if (slot && !slot.firstChild) {
        var a = document.createElement('a');
        a.href = CFG.instagram; a.target = '_blank'; a.rel = 'noopener';
        slot.appendChild(a);
      }
      if (slot && slot.firstChild) slot.firstChild.textContent = lang === 'ru' ? RU.tr4p : 'Instagram sahifamizda';
    });
  }
  listeners.push(function () { initLinks(); });

  window.K = {
    RU: RU, DATA: DATA, CFG: CFG, SKUS: SKUS,
    get lang() { return lang; }, d: function () { return DATA[lang]; }, t: function (key) { return lang === 'ru' ? RU[key] : null; },
    onLang: function (fn) { listeners.push(fn); }, applyLang: applyLang, setLang: setLang,
    attribution: attribution, track: track, goal: goal, post: post, fmt: fmt, esc: esc, fdate: fdate, planTotal: planTotal, mealPrice: mealPrice, mealNote: mealNote,
    KC: KC, MACROS: MACROS, startDays: startDays, dayLabel: dayLabel,
    phoneDigits: phoneDigits, phoneFmt: phoneFmt, saveLead: saveLead, lastLead: lastLead, initLinks: initLinks, online: online
  };
})();
