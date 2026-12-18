/* kaloria.uz — calorie quiz. The full result is open; name + phone are asked only to order or get the menu. */
(function () {
  'use strict';
  var K = window.K;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  // Uzbek texts for the quiz (Russian ones live in i18n.js → K.RU).
  var UZ = {
    back: 'Orqaga', next: 'Davom etish', labelDef: 'Kaloriya yorlig‘i', intro: '6 ta savol, 30 soniya. Ilova yuklash shart emas.',
    s0k: '1 / 6 savol', s0: 'Jinsingiz', s1k: '2 / 6 savol', s1: 'Maqsadingiz qanday?', s2k: '3 / 6 savol', s2: 'Yosh, bo‘y va vazn',
    stk: '4 / 6 savol', st: 'Vazningiz va maqsadingiz', stKeep: 'Vazningiz holati',
    bmiL: 'Tana massasi indeksi (TMI)', bmiCats: ['Ozg‘in', 'Normal', 'Ortiqcha vazn', 'Semizlik'],
    hw: 'Bo‘yingiz ({h} sm) uchun sog‘lom vazn: <b>{a}–{b} kg</b>.',
    wGain: 'TMI {b} — bu ortiqcha vazn. Massa olish (kaloriyani oshirish) vazningizni yanada oshiradi. Sog‘lig‘ingiz uchun ozish yoki vaznni saqlash tavsiya qilinadi. Sport bilan shug‘ullanib mushak oshirayotgan bo‘lsangiz, davom etishingiz mumkin.',
    wObese: 'TMI {b} — bu semizlik darajasi. Bunday holatda massa olish sog‘liq uchun xavfli, shuning uchun bu maqsadni taklif qilmaymiz. Ozish yoki vaznni saqlashni tanlang.',
    wLose: 'Vazningiz sog‘lom oraliqning pastki chegarasida yoki undan past (TMI {b}). Ozish sog‘liq uchun xavfli — vaznni saqlash yoki massa olishni tanlang.',
    toLose: 'Ozishni tanlash', toKeep: 'Vaznni saqlash', toGain: 'Massa olish',
    tgtL: 'Maqsad vazningiz', tgtLose: '{d} kg ozish', tgtGain: '{d} kg qo‘shish',
    s3k: '5 / 6 savol', s3: 'Kuningiz qanchalik faol?', s4k: '6 / 6 savol', s4: 'Sizda qandli diabet, buyrak kasalligi yoki og‘ir oziq-ovqat allergiyasi bormi?',
    s4p: 'Taomlarimiz sog‘lom insonlar uchun. Javobingizga qarab sizga eng xavfsiz yo‘lni taklif qilamiz.',
    near: 'Sizning me’yoringiz {k} kkal — eng yaqin tayyor rasion {sku} kkal (farqi {d} kkal). Menejer kerak bo‘lsa porsiyani moslab beradi.',
    exact: 'Me’yoringiz rasionga to‘liq mos keladi.', result: 'Natija', q: 'Savol',
    kcalOk: 'Kaloriya bo‘yicha rasion sizga mos keladi.',
    protLow: 'Oqsil: sizga kuniga ~{p} g kerak, rasionda {rp} g — farqni «+Oqsil» qo‘shimchasi to‘ldiradi.',
    nearBig: 'Me’yoringiz {k} kkal, eng yaqin tayyor rasion esa {sku} kkal (farqi {d} kkal). Menejer porsiyani qo‘shimchalar bilan (masalan, +Oqsil) moslab beradi.',
    s5k: 'Natija tayyor', s5: 'Kunlik me’yoringiz hisoblandi', gateHint: 'Oqsil, yog‘, uglevod, sizga mos menyu va narxni ko‘rish uchun ma’lumot qoldiring.', gateBtn: 'Menyu va narxni ko‘rish',
    name: 'Ismingiz', phone: 'Telefon raqamingiz', consent: 'Tugmani bosib, ma’lumotlarim qayta ishlanishiga rozilik beraman.', privacy: 'Maxfiylik siyosati',
    s6: 'Sizga mos rasion tayyor', match: 'Sizga mos rasion', from: 'Narx', payTest: '1 kunlik sinov — buyurtma', subs: 'Uzoqroq obuna narxlari (1 hafta – 1 oy) →', mgr: 'Menejer bog‘lansin',
    riskNote: 'Siz sog‘lig‘ingiz bo‘yicha cheklov borligini belgiladingiz. Onlayn buyurtma o‘rniga menejer siz bilan bog‘lanadi va shifokoringiz tavsiyasini inobatga olgan holda maslahat beradi.',
    disc: 'Taomlar sog‘lom insonlar uchun mo‘ljallangan va tibbiy davo (qandli diabet, buyrak kasalliklari, og‘ir allergiya) o‘rnini bosmaydi.',
    contactH: 'Davom etamizmi?', contactHint: 'Ism va telefon faqat buyurtma berish yoki menyuni yuborish uchun kerak — natijani ko‘rish uchun shart emas.',
    sendMenu: 'Menejer qo‘ng‘iroq qilsin', sendMenuSub: 'menyu va narxlarni tushuntiradi',
    slHint: 'Raqamni bosib yozing yoki surgichni suring.', needVals: 'Yosh, bo‘y va vazningizni kiriting',
    macroL: 'Kunlik me’yoringiz', startL: 'Birinchi yetkazish kuni', addrHint: 'Buyurtma uchun tuman va manzil kerak — faqat Toshkent shahri ichida yetkazamiz.', addrHintOpt: 'Tuman va manzil ixtiyoriy — menejer qo‘ng‘iroqda aniqlashtiradi. Faqat Toshkent shahri ichida yetkazamiz.',
    okMenu: 'Menejer tez orada telefon orqali bog‘lanib, sizga mos menyu va narxlarni tushuntirib beradi.',
    district: 'Tuman', districtPick: 'Tanlang', address: 'Manzil', optional: '(ixtiyoriy)', addressPh: 'Ko‘cha, uy, mo‘ljal',
    noteL: 'Allergiya yoki izoh', notePh: 'Masalan: yong‘oqqa allergiya, domofon 45', thumbHint: 'Taomni bosing — nomi chiqadi',
    slotLabel: 'Yetkazish vaqti', slotM: 'Ertalab', slotE: 'Kechqurun',
    kMaint: 'Vaznni saqlash uchun', kMaintSub: 'Hozirgi vazningizni ushlab turadigan kaloriya — shuncha yesangiz vazn o‘zgarmaydi.',
    kLose: 'Ozish uchun', kGain: 'Massa olish uchun', kKeep: 'Vaznni saqlash uchun kunlik me’yor',
    paceLose: 'Kuniga {d} kkal kam — haftasiga taxminan {w} kg ozasiz.', paceGain: 'Kuniga {d} kkal ko‘p — haftasiga taxminan {w} kg qo‘shasiz.',
    eta: '{a} → {b} kg: taxminan {n} hafta (~{m} oy).', noPace: 'Me’yoringiz xavfsiz minimumda, shuning uchun vazn sekin o‘zgaradi — menejer qo‘shimcha maslahat beradi.',
    kcalDay: 'kkal / kun', empty: 'Javoblaringiz shu yerda yig‘iladi', okH: 'So‘rovingiz qabul qilindi!', okQ: 'Menejer tez orada qo‘ng‘iroq qilib, buyurtmani tasdiqlaydi hamda to‘lov va yetkazish tafsilotlarini kelishib oladi.', home: 'Bosh sahifaga'
  };
  // Neutral placeholder: the quiz is for men and women alike.
  var NAME_PH = { uz: 'Ismingiz', ru: 'Ваше имя' };
  var DISTRICTS = [['bektemir', 'Bektemir'], ['chilonzor', 'Chilonzor'], ['mirobod', 'Mirobod'], ['mirzo_ulugbek', 'Mirzo Ulug‘bek'], ['olmazor', 'Olmazor'], ['sergeli', 'Sergeli'],
    ['shayxontohur', 'Shayxontohur'], ['uchtepa', 'Uchtepa'], ['yakkasaroy', 'Yakkasaroy'], ['yangihayot', 'Yangihayot'], ['yashnobod', 'Yashnobod'], ['yunusobod', 'Yunusobod']];
  var DISH = ['A', 'Y', 'C', 'W', 'S'], THUMB = ['m1-breakfast', 'm2-yogurt', 'm3-chicken', 'm4-bowl', 'm5-salmon'];
  var RUX = {
    near: 'Ваша норма {k} ккал — ближайший готовый рацион {sku} ккал (разница {d} ккал). При необходимости менеджер подберёт порции.',
    contactH: 'Продолжим?', contactHint: 'Имя и телефон нужны только чтобы оформить заказ или получить меню — результат виден и без них.',
    sendMenu: 'Пусть менеджер позвонит', sendMenuSub: 'расскажет о меню и ценах', subs: 'Цены на подписку (неделя – месяц) →',
    slHint: 'Нажмите на число и введите или двигайте ползунок.', needVals: 'Укажите возраст, рост и вес',
    macroL: 'Ваша норма в день', startL: 'Первый день доставки', addrHint: 'Для заказа нужны район и адрес — доставляем только по городу Ташкенту.', addrHintOpt: 'Район и адрес — по желанию, менеджер уточнит по телефону. Доставляем только по Ташкенту.',
    okMenu: 'Менеджер скоро позвонит и расскажет о подходящем меню и ценах.',
    noteL: 'Аллергия или комментарий', notePh: 'Например: аллергия на орехи, домофон 45', thumbHint: 'Нажмите на блюдо — появится название',
    nearBig: 'Ваша норма {k} ккал, а ближайший готовый рацион — {sku} ккал (разница {d} ккал). Менеджер подгонит порции добавками (например, +Белок).',
    stk: 'Вопрос 4 / 6', st: 'Ваш вес и цель', stKeep: 'Состояние вашего веса',
    bmiL: 'Индекс массы тела (ИМТ)', bmiCats: ['Дефицит веса', 'Норма', 'Избыточный вес', 'Ожирение'],
    hw: 'Здоровый вес для вашего роста ({h} см): <b>{a}–{b} кг</b>.',
    wGain: 'ИМТ {b} — это избыточный вес. Набор массы (больше калорий) ещё увеличит вес. Для здоровья рекомендуем похудеть или держать вес. Если вы тренируетесь и набираете мышцы, можно продолжить.',
    wObese: 'ИМТ {b} — это ожирение. Набор массы в таком состоянии опасен для здоровья, поэтому эту цель мы не предлагаем. Выберите похудение или поддержание веса.',
    wLose: 'Ваш вес у нижней границы здорового диапазона или ниже (ИМТ {b}). Худеть опасно для здоровья — выберите поддержание веса или набор массы.',
    toLose: 'Выбрать похудение', toKeep: 'Держать вес', toGain: 'Набрать массу',
    tgtL: 'Желаемый вес', tgtLose: 'сбросить {d} кг', tgtGain: 'набрать {d} кг',
    kMaint: 'Чтобы держать вес', kMaintSub: 'Столько калорий сохраняет ваш нынешний вес — при такой норме вес не меняется.',
    kLose: 'Чтобы похудеть', kGain: 'Чтобы набрать массу', kKeep: 'Дневная норма, чтобы держать вес',
    paceLose: 'На {d} ккал в день меньше — примерно {w} кг в неделю.', paceGain: 'На {d} ккал в день больше — примерно +{w} кг в неделю.',
    eta: '{a} → {b} кг: примерно {n} нед. (~{m} мес.).', noPace: 'Ваша норма на безопасном минимуме, поэтому вес будет меняться медленно — менеджер подскажет, как быть.',
    exact: 'Ваша норма полностью совпадает с рационом.', kcalOk: 'По калориям рацион вам подходит.',
    protLow: 'Белок: вам нужно ~{p} г в день, в рационе {rp} г — разницу восполнит добавка «+Белок».', okQ: 'Менеджер скоро позвонит, подтвердит заказ и обсудит оплату и доставку.', result: 'Результат', q: 'Вопрос'
  };
  function tr(k) { return K.lang === 'ru' ? (RUX[k] != null ? RUX[k] : K.RU[k] != null ? K.RU[k] : UZ[k]) : UZ[k]; }

  var ACT = [1.2, 1.375, 1.55, 1.725];
  var GOALS = ['ozish', 'saqlash', 'oshirish'];
  var LIM = { age: [16, 80], height: [140, 210], weight: [40, 180] };
  // Age, height and weight start empty: the visitor must enter their own (no silent defaults).
  var DEF = { age: 30, height: 165, weight: 70 };
  // Steps: 0 gender, 1 goal, 2 body, 3 BMI + target weight, 4 activity, 5 health, 6 result.
  var T_STEP = 3, ACT_STEP = 4, RISK_STEP = 5, RES = 6;
  var S = { step: 0, gender: null, goal: null, age: null, height: null, weight: null, target: null, start: null, act: null, risk: null, name: '', phone: '', district: '', address: '', note: '', slot: 'morning', meals: 5, lead: null, result: null, sending: false, err: '', done: null };

  // Same formula as @workspace/nutrition (calculateNutrition); the server recomputes it.
  function calc() {
    var w = S.weight, h = S.height, a = S.age, male = S.gender === 1;
    var bmr = male ? 10 * w + 6.25 * h - 5 * a + 5 : 10 * w + 6.25 * h - 5 * a - 161;
    var tdee = bmr * (S.act == null ? 1.375 : ACT[S.act]);
    // ±0.5 kg a week, but never more than 20 % of the day's expenditure.
    var delta = Math.min((0.5 * 7700) / 7, tdee * 0.2);
    var c = S.goal === 0 ? tdee - delta : S.goal === 2 ? tdee + delta : tdee;
    // Never below the resting expenditure (BMR) nor 1200 kcal (women) / 1500 kcal (men).
    c = Math.max(c, Math.min(Math.max(bmr, male ? 1500 : 1200), tdee)); c = Math.round(c / 10) * 10;
    // Protein: per kg of the weight at BMI 25 when heavier, at most 30 % of the calories (= proteinTarget).
    var refW = Math.min(w, 25 * Math.pow(h / 100, 2));
    var p = Math.round(Math.min(refW * (S.goal === 0 ? 2.0 : 1.8), c * 0.3 / 4)), f = Math.round((c * 0.25) / 9);
    // Maintenance (TDEE to 10 kcal), the real weekly pace and the weeks to the target weight.
    var maint = Math.round(tdee / 10) * 10, wk = S.goal === 1 ? 0 : Math.round(Math.abs(c - maint) * 7 / 7700 * 100) / 100;
    var tw = target(), diff = tw == null ? 0 : Math.abs(tw - w);
    return { bmr: Math.round(bmr), tdee: Math.round(tdee), calories: c, protein: p, fat: f, carbs: Math.max(Math.round((c - p * 4 - f * 9) / 4), 0),
      maintenance: maint, weeklyKg: wk, weeksToGoal: diff > 0 && wk >= 0.05 ? Math.ceil(diff / wk) : null, bmi: bmiOf() };
  }
  // BMI (WHO): under 18.5 underweight, 18.5–24.9 normal, 25–29.9 overweight, 30+ obese. Same as @workspace/nutrition.
  function bmiOf() { return Math.round(S.weight / Math.pow(S.height / 100, 2) * 10) / 10; }
  function bmiCat(b) { return b < 18.5 ? 0 : b < 25 ? 1 : b < 30 ? 2 : 3; }
  function healthy() { var m2 = Math.pow(S.height / 100, 2); return { min: Math.ceil(18.5 * m2), max: Math.floor(24.9 * m2) }; }
  /** Target weight limits: healthy minimum … today − 1 when losing, today + 1 … +30 when gaining; null if none fit. */
  function tLim() {
    if (!bodySet() || S.goal == null || S.goal === 1) return null;
    var hw = healthy();
    var r = S.goal === 0 ? [Math.max(40, hw.min), S.weight - 1] : [S.weight + 1, Math.min(180, S.weight + 30)];
    return r[1] >= r[0] ? r : null;
  }
  function tDef() {
    var l = tLim(), hw = healthy(); if (!l) return null;
    // Overweight → the top of the healthy range (at most 20 kg away); normal → 3 kg; gaining → 5 kg.
    var v = S.goal === 0 ? (S.weight > hw.max ? Math.max(hw.max, S.weight - 20) : S.weight - 3) : S.weight + 5;
    return Math.max(l[0], Math.min(l[1], Math.round(v)));
  }
  /** The target weight in effect (kept inside the limits when weight or goal change), null when keeping weight. */
  function target() { var l = tLim(); if (!l) return null; return S.target == null ? tDef() : Math.max(l[0], Math.min(l[1], S.target)); }
  /** gain_overweight (warn) | gain_obese / lose_low (not offered) | null */
  function mismatch() {
    if (!bodySet() || S.goal == null) return null;
    var b = bmiOf();
    if (S.goal === 2) return b >= 30 ? 'gain_obese' : b >= 25 ? 'gain_overweight' : null;
    if (S.goal === 0 && !tLim()) return 'lose_low';
    return null;
  }
  function lim(k) { return k === 'target' ? tLim() : LIM[k]; }
  function def(k) { return k === 'target' ? tDef() : DEF[k]; }
  /** 28.7 → "28,7" (both languages use a decimal comma). */
  function fmt1(x) { return String(x).replace('.', ','); }
  // One menu, seven portion sizes: the SKU nearest to the visitor's own calories. The goal only sets the
  // direction: losing weight → at least 10 % under TDEE, gaining → at least 10 % over it.
  // Same rule as the server (matchRationForGoal); the ration is the price tier the SKU belongs to.
  var ALL = [1200, 1400, 1600, 1900, 2200, 2500, 2800];
  function match(k, tdee) {
    if (tdee == null) tdee = calc().tdee;
    var pool = S.goal === 0 ? ALL.filter(function (x) { return x <= tdee * 0.9; }) : S.goal === 2 ? ALL.filter(function (x) { return x >= tdee * 1.1; }) : ALL;
    if (!pool.length) pool = [S.goal === 2 ? 2800 : 1200];
    var sku = pool.reduce(function (b, x) { return Math.abs(x - k) < Math.abs(b - k) ? x : b; });
    return { ration: sku <= 1400 ? 'ozish' : sku <= 1900 ? 'balans' : 'sport', sku: sku };
  }
  function bodySet() { return S.age != null && S.height != null && S.weight != null; }
  function ready() { return S.gender != null && S.goal != null && S.step > T_STEP && S.act != null; }
  function canNext() {
    if (S.step === 0) return S.gender != null;
    if (S.step === 1) return S.goal != null;
    if (S.step === 2) return bodySet();
    // A goal the body does not allow (gaining while obese, losing while underweight) is not offered.
    if (S.step === T_STEP) { var m = mismatch(); return m !== 'gain_obese' && m !== 'lose_low'; }
    if (S.step === ACT_STEP) return S.act != null;
    if (S.step === RISK_STEP) return S.risk != null;
    return true;
  }

  var TICK = '<span class="tick" aria-hidden="true"><svg width="14" height="14"><use href="#i-check"/></svg></span>';
  function opt(group, i, on, inner, cls) { return '<button type="button" class="opt' + (cls ? ' ' + cls : '') + '" data-' + group + '="' + i + '" aria-pressed="' + on + '">' + inner + TICK + '</button>'; }
  function head(k, h, small) { return '<span class="kick">' + tr(k) + '</span><h1 class="qh' + (small ? ' s' : '') + '">' + tr(h) + '</h1>'; }

  function stepHtml() {
    var D = K.d(), r;
    switch (S.step) {
      case 0:
        return head('s0k', 's0') + '<div class="opts two">' + D.genders.map(function (g, i) {
          var icon = i === 0
            ? '<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="16" fill="none" stroke="currentColor" stroke-width="4"/><path d="M32 40 V60 M23 51 H41" fill="none" stroke="#FF5B2E" stroke-width="4" stroke-linecap="round"/></svg>'
            : '<svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true"><circle cx="26" cy="38" r="16" fill="none" stroke="currentColor" stroke-width="4"/><path d="M37.5 26.5 L56 8 M44 8 H56 V20" fill="none" stroke="#FF5B2E" stroke-width="4" stroke-linecap="round"/></svg>';
          return opt('gender', i, S.gender === i, icon + '<span class="lbl-big">' + g + '</span>', 'tall');
        }).join('') + '</div><p style="margin:4px 0 0;font-size:14px;color:var(--muted2)">' + tr('intro') + '</p>';
      case 1:
        return head('s1k', 's1') + '<div class="opts g3">' + D.goals.map(function (g, i) {
          return opt('goal', i, S.goal === i, '<span class="sign">' + g[0] + '</span><span class="tx"><b>' + g[1] + '</b><span class="od">' + g[2] + '</span></span>');
        }).join('') + '</div>';
      case 2:
        return head('s2k', 's2') + '<p class="sl-hint">' + tr('slHint') + '</p><div class="sls">' + ['age', 'height', 'weight'].map(function (k, i) {
          return slider(k, D.sl[i], D.units[i], S[k] == null);
        }).join('') + '</div>';
      case T_STEP:
        return targetHtml(D);
      case ACT_STEP:
        return head('s3k', 's3') + '<div class="opts g2">' + D.acts.map(function (a, i) {
          var bars = [0, 1, 2, 3].map(function (j) { return '<i class="' + (j <= i ? 'on' : '') + '" style="height:' + (8 + j * 7) + 'px"></i>'; }).join('');
          return opt('act', i, S.act === i, '<span class="actb" aria-hidden="true">' + bars + '</span><span class="tx"><b>' + a[0] + '</b><span class="od">' + a[1] + '</span></span>');
        }).join('') + '</div>';
      case RISK_STEP:
        return head('s4k', 's4', true) + '<p class="lead-p" style="font-size:15px">' + tr('s4p') + '</p><div class="opts g2">' + D.health.map(function (h, i) {
          return opt('risk', i, S.risk === i, '<span class="tx"><b>' + h[0] + '</b><span class="od">' + h[1] + '</span></span>');
        }).join('') + '</div>';
      case RES:
        r = S.result || calc();
        var m = S.result ? { ration: S.result.ration, sku: S.result.sku } : match(r.calories);
        var price = K.CFG.prices[m.ration], rn = D.rations[m.ration][0];
        var T = { p: r.protein, f: r.fat, c: r.carbs };
        var bars = [[D.P, T.p, '#1E6B3A'], [D.F, T.f, '#FF6A3D'], [D.C, T.c, '#8FA898']].map(function (b) {
          return '<div class="brow" style="grid-template-columns:96px minmax(0,1fr) 60px;font-size:14px"><b style="font-weight:600">' + b[0] + '</b><span class="bar" style="height:10px"><i style="width:' + Math.min(100, Math.round(b[1] / 300 * 100)) + '%;background:' + b[2] + '"></i></span><span class="m" style="text-align:right;font-weight:600">' + b[1] + ' ' + D.g + '</span></div>';
        }).join('');
        var risk = S.risk === 1
          ? '<div class="risk"><svg width="24" height="24"><use href="#i-warn"/></svg><span>' + tr('riskNote') + '</span></div>'
          : '<span style="font-size:12px;line-height:1.5;color:var(--muted2)">' + tr('disc') + '</span>';
        var thumbs = THUMB.map(function (f, i) {
          var nm = D.types[i] + ' · ' + D.dish[DISH[i]];
          return '<button type="button" class="th" data-th="' + i + '" aria-pressed="false" aria-label="' + K.esc(nm) + '" title="' + K.esc(nm) + '"><img src="/assets/img/' + f + '.webp" alt="" width="64" height="64"></button>';
        }).join('');
        return '<div class="result"><div style="display:flex;flex-direction:column;gap:14px">' +
          '<span class="kick">' + D.kick + (S.name ? ' · ' + K.esc(S.name) : '') + '</span><h1 class="qh s">' + tr('s6') + '</h1>' +
          kcalHtml(r, D) +
          '<span class="mt">' + tr('macroL') + '</span><div class="bars" style="gap:12px">' + bars + '</div>' + risk +
          // The recommendation sits under the numbers; the contact form has the right column to itself.
          '<div class="rec"><span class="mt">' + tr('match') + '</span><div class="row"><span class="nm">' + rn + '</span><span class="m" style="font-weight:600">' + m.sku + ' ' + D.kcal + '</span></div>' +
          '<span class="near">' + matchNote(r, m, rn) + '</span>' +
          '<div class="thumbs">' + thumbs + '</div><span class="th-cap js-th-cap" aria-live="polite">' + tr('thumbHint') + '</span>' +
          '<div class="row" style="border-top:1px solid var(--line);padding-top:12px"><span style="font-size:14px">' + tr('from') + '</span><span><span class="d js-q-price" style="font-size:24px;font-weight:800">' + K.fmt(K.mealPrice(price, S.meals)) + '</span><span class="m" style="font-size:12px"> ' + D.sumDay + '</span></span></div>' +
          '</div></div><div style="display:flex;flex-direction:column;gap:16px;min-width:0">' + contactHtml(m) + '</div></div>';
    }
    return '';
  }

  /**
   * How well the ration fits: calories first, then protein (the ration's protein is fixed per calorie
   * option, so a "fits fully" message must not hide a protein gap).
   */
  function matchNote(r, m, rn) {
    var dk = Math.abs(r.calories - m.sku), rp = (K.MACROS[m.sku] || {}).p, gap = rp ? r.protein - rp : 0;
    var kcal = dk <= 20 ? (gap > 15 ? tr('kcalOk') : tr('exact'))
      : (dk > 300 ? tr('nearBig') : tr('near')).replace('{k}', K.fmt(r.calories)).replace('{sku}', m.sku).replace('{d}', K.fmt(dk)).replace('{r}', rn);
    return kcal + (gap > 15 ? ' ' + tr('protLow').replace('{p}', r.protein).replace('{rp}', rp) : '');
  }

  /** One age / height / weight / target slider: typeable number, −/+ and a range. */
  function slider(k, label, unit, unset) {
    var l = lim(k), lo = l[0], hi = l[1], v = S[k] == null ? def(k) : S[k], pct = hi > lo ? Math.round((v - lo) / (hi - lo) * 100) : 100;
    return '<div class="sl' + (unset ? ' unset' : '') + '"><div class="sl-top"><label for="q-' + k + '">' + label + '</label><span class="val"><input class="numv js-v-' + k + '" type="number" inputmode="numeric" min="' + lo + '" max="' + hi + '" value="' + (unset ? '' : v) + '" placeholder="' + def(k) + '" data-num="' + k + '" aria-label="' + label + ', ' + unit + '"><span class="m" style="font-size:13px"> ' + unit + '</span></span></div>' +
      '<div class="sl-row"><button type="button" class="pm" data-dec="' + k + '" aria-label="−"><svg width="16" height="16"><use href="#i-minus"/></svg></button>' +
      '<input id="q-' + k + '" class="rng" type="range" min="' + lo + '" max="' + hi + '" value="' + v + '" data-range="' + k + '" style="background:linear-gradient(90deg,' + (unset ? '#D9DFD4' : '#2F8A50') + ' ' + pct + '%,#E6EAE2 0)">' +
      '<button type="button" class="pm" data-inc="' + k + '" aria-label="+"><svg width="16" height="16"><use href="#i-plus"/></svg></button></div></div>';
  }
  /** Step 4: BMI on the WHO scale, the healthy weight for the height, a goal check and the target weight. */
  function targetHtml(D) {
    var b = bmiOf(), c = bmiCat(b), hw = healthy(), mm = mismatch(), cats = tr('bmiCats');
    // Scale from BMI 15 to 40: 15–18.5 | 18.5–25 | 25–30 | 30–40.
    var pin = Math.max(1, Math.min(99, (b - 15) / 25 * 100));
    var out = head('stk', S.goal === 1 ? 'stKeep' : 'st') +
      '<div class="bmi"><div class="bmi-top"><span class="mt">' + tr('bmiL') + '</span><span class="bmi-v"><b class="d">' + fmt1(b) + '</b><span class="bmi-cat c' + c + '">' + cats[c] + '</span></span></div>' +
      '<div class="bmi-bar" aria-hidden="true"><i class="c0" style="width:14%"></i><i class="c1" style="width:26%"></i><i class="c2" style="width:20%"></i><i class="c3" style="width:40%"></i><span class="bmi-pin" style="left:' + pin + '%"></span></div>' +
      '<div class="bmi-leg"><span>' + cats[0] + '<small>&lt; 18,5</small></span><span>' + cats[1] + '<small>18,5–24,9</small></span><span>' + cats[2] + '<small>25–29,9</small></span><span>' + cats[3] + '<small>30+</small></span></div>' +
      '<p class="bmi-hw">' + tr('hw').replace('{h}', S.height).replace('{a}', hw.min).replace('{b}', hw.max) + '</p></div>';
    if (mm) {
      var w = mm === 'gain_overweight' ? 'wGain' : mm === 'gain_obese' ? 'wObese' : 'wLose';
      var opts = mm === 'lose_low' ? [[1, 'toKeep'], [2, 'toGain']] : [[0, 'toLose'], [1, 'toKeep']];
      out += '<div class="risk goal-warn" role="alert"><svg width="24" height="24"><use href="#i-warn"/></svg><div><span>' + tr(w).replace('{b}', fmt1(b)) + '</span>' +
        '<div class="gw-btns">' + opts.map(function (o) { return '<button type="button" class="btn btn-line btn-sm" data-setgoal="' + o[0] + '">' + tr(o[1]) + '</button>'; }).join('') + '</div></div></div>';
    }
    var l = tLim();
    if (l && mm !== 'gain_obese') {
      S.target = target();
      var d = Math.abs(S.target - S.weight);
      out += '<div class="sls">' + slider('target', tr('tgtL'), D.units[2], false) + '</div>' +
        '<p class="tgt-d js-tgt-d">' + tr(S.goal === 0 ? 'tgtLose' : 'tgtGain').replace('{d}', d) + '</p>';
    }
    return out;
  }
  /** Result: what keeps today's weight and what reaches the goal, with the pace and the time it takes. */
  function kcalHtml(r, D) {
    if (S.goal === 1) {
      return '<span class="mt">' + tr('kKeep') + '</span><div class="big-k" style="border-bottom:0;padding:0"><b>' + K.fmt(r.calories) + '</b><span class="m" style="font-size:14px">' + tr('kcalDay') + '</span></div>' +
        '<span class="kp-sub">' + tr('kMaintSub') + '</span>';
    }
    var lose = S.goal === 0, tw = target(), d = Math.abs(r.calories - r.maintenance);
    var pace = r.weeklyKg >= 0.05 ? tr(lose ? 'paceLose' : 'paceGain').replace('{d}', K.fmt(d)).replace('{w}', fmt1(r.weeklyKg)) : tr('noPace');
    var eta = r.weeksToGoal && tw != null ? ' ' + tr('eta').replace('{a}', S.weight).replace('{b}', tw).replace('{n}', r.weeksToGoal).replace('{m}', Math.max(1, Math.round(r.weeksToGoal / 4.35))) : '';
    return '<div class="kpair">' +
      '<div class="kp"><span class="mt">' + tr('kMaint') + '</span><b class="d">' + K.fmt(r.maintenance) + '</b><span class="m">' + tr('kcalDay') + '</span><span class="kp-sub">' + tr('kMaintSub') + '</span></div>' +
      '<div class="kp hot"><span class="mt">' + tr(lose ? 'kLose' : 'kGain') + '</span><b class="d">' + K.fmt(r.calories) + '</b><span class="m">' + tr('kcalDay') + '</span><span class="kp-sub">' + pace + eta + '</span></div>' +
      '</div>';
  }

  // Optional contact card under the result: name + phone only when the visitor wants to order or get the menu.
  function contactHtml(m) {
    var D = K.d(), ration = m.ration;
    // Test box: delivery point check → online payment (assets/checkout.js renders into this box).
    if (S.done === 'test_drive' && S.ck) return '<div class="rec js-q-ck"></div>';
    if (S.done) {
      return '<div class="rec ok-box" role="status"><span class="ok-ic"><svg width="24" height="24"><use href="#i-check"/></svg></span><b class="d" style="font-size:20px">' + tr('okH') + '</b>' +
        '<span style="font-size:14px;line-height:1.5;color:var(--muted)">' + tr(S.done === 'manager' ? 'okMenu' : 'okQ') + '</span><a class="btn btn-line btn-block" href="/">' + tr('home') + '</a></div>';
    }
    var testTotal = K.planTotal(ration, 'd1', S.meals).total, dis = S.sending ? ' disabled' : '';
    var days = K.startDays(7); if (!S.start || days.indexOf(S.start) < 0) S.start = days[0];
    var btns = S.risk === 1
      ? '<button type="submit" class="btn btn-hot btn-block" data-intent="manager"' + dis + '>' + tr('mgr') + '</button>'
      : '<button type="submit" class="btn btn-hot btn-block" data-intent="test_drive" style="justify-content:space-between"' + dis + '><span>' + tr('payTest') + '</span><span class="m js-q-test" style="font-size:12px">' + K.fmt(testTotal) + ' ' + D.sum + '</span></button>' +
        '<button type="submit" class="btn btn-line btn-block" data-intent="manager"' + dis + '><span class="bl"><span>' + tr('sendMenu') + '</span><small>' + tr('sendMenuSub') + '</small></span></button>' +
        // Longer subscriptions: a quiet link to the price calculator (ration, kcal, time and meals carried over).
        '<a class="subs-link js-subs" href="' + subsHref(m) + '" data-ration="' + ration + '" data-sku="' + m.sku + '">' + tr('subs') + '</a>';
    return '<form class="rec js-contact" novalidate style="gap:12px"><b class="d" style="font-size:20px">' + tr('contactH') + '</b>' +
      '<span style="font-size:13px;line-height:1.45;color:var(--muted)">' + tr('contactHint') + '</span>' +
      '<div class="fld"><label for="gName">' + tr('name') + '</label><input id="gName" class="inp" name="name" autocomplete="given-name" maxlength="60" value="' + K.esc(S.name) + '" placeholder="' + NAME_PH[K.lang] + '"></div>' +
      '<div class="fld"><label for="gPhone">' + tr('phone') + '</label><div class="pfx"><span>+998</span><input id="gPhone" name="phone" inputmode="tel" autocomplete="tel-national" placeholder="90 123 45 67" value="' + K.phoneFmt(S.phone) + '"></div></div>' +
      '<fieldset class="slots"><legend>' + tr('slotLabel') + '</legend>' +
        '<label class="slot"><input type="radio" name="deliverySlot" value="morning"' + (S.slot !== 'evening' ? ' checked' : '') + '><span><b>' + tr('slotM') + '</b><small>08:00–10:00</small></span></label>' +
        '<label class="slot"><input type="radio" name="deliverySlot" value="evening"' + (S.slot === 'evening' ? ' checked' : '') + '><span><b>' + tr('slotE') + '</b><small>18:00–22:30</small></span></label></fieldset>' +
      // 5 meals is the standard; 4 drops the 16:30 snack, 3 drops both snacks.
      '<fieldset class="q-meals"><legend>' + D.mRow + '</legend>' + [5, 4, 3].map(function (n) {
        return '<label class="slot"><input type="radio" name="meals" value="' + n + '"' + (S.meals === n ? ' checked' : '') + '><span><b>' + D.mOpt[n] + '</b><small>' + D.mSub[n] + '</small></span></label>';
      }).join('') + '</fieldset>' +
      '<p class="m-note js-qm-note"' + (S.meals === 5 ? ' hidden' : '') + '>' + K.esc(K.mealNote(S.meals)) + '</p>' +
      '<p class="fld-hint">' + tr(K.online() ? 'addrHint' : 'addrHintOpt') + '</p>' +
      '<div class="fld"><label for="gDistrict">' + tr('district') + '</label><select id="gDistrict" class="inp" name="district"><option value="">' + tr('districtPick') + '</option>' +
        DISTRICTS.map(function (d) { return '<option value="' + d[0] + '"' + (S.district === d[0] ? ' selected' : '') + '>' + d[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="gStart">' + tr('startL') + '</label><select id="gStart" class="inp" name="startDate">' +
        days.map(function (d, i) { return '<option value="' + d + '"' + (S.start === d ? ' selected' : '') + '>' + K.esc(K.dayLabel(d)) + (i === 0 ? ' — ' + D.nearest : '') + '</option>'; }).join('') + '</select></div>' +
      '<div class="fld"><label for="gAddress">' + tr('address') + '</label><input id="gAddress" class="inp" name="address" autocomplete="street-address" maxlength="200" value="' + K.esc(S.address) + '" placeholder="' + tr('addressPh') + '"></div>' +
      '<div class="fld"><label for="gNote">' + tr('noteL') + ' <span class="opt-l">' + tr('optional') + '</span></label><textarea id="gNote" class="inp" name="note" maxlength="500" rows="2" placeholder="' + tr('notePh') + '">' + K.esc(S.note) + '</textarea></div>' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<span class="err js-err" role="alert">' + K.esc(S.err) + '</span>' + btns +
      '<span class="consent">' + tr('consent') + ' <a href="/privacy">' + tr('privacy') + '</a></span></form>';
  }

  function subsHref(m) { return '/?plan=' + m.ration + '&kcal=' + m.sku + '&slot=' + (S.slot === 'evening' ? 'evening' : 'morning') + (S.meals !== 5 ? '&meals=' + S.meals : '') + '#narxlar'; }

  function actionsHtml() {
    if (S.step < RES) {
      return '<button type="button" class="btn btn-ink btn-block wide js-next"' + (canNext() ? '' : ' disabled') + '><span>' + tr('next') + '</span><svg width="18" height="18"><use href="#i-arrow"/></svg></button>';
    }
    return '';
  }

  function renderLabel() {
    var D = K.d(), rd = ready() && bodySet(), r = rd ? calc() : null, unlocked = S.step >= RES && rd, T = unlocked ? { p: r.protein, f: r.fat, c: r.carbs } : null;
    // Target weight in the label: today's weight when keeping it.
    var tw = !bodySet() || S.step < T_STEP ? null : S.goal === 1 ? S.weight : target();
    var rows = [
      S.gender == null ? null : D.genders[S.gender],
      S.goal == null ? null : D.goals[S.goal][1],
      S.age != null ? S.age + ' ' + D.units[0] : null,
      S.height != null ? S.height + ' ' + D.units[1] : null,
      S.weight != null ? S.weight + ' ' + D.units[2] : null,
      bodySet() && S.step >= T_STEP ? fmt1(bmiOf()) + ' · ' + tr('bmiCats')[bmiCat(bmiOf())] : null,
      tw != null ? tw + ' ' + D.units[2] : null,
      S.act == null ? null : D.acts[S.act][0]
    ];
    $('.js-lrows').innerHTML = rows.map(function (v, i) { return '<div class="lrow"><span>' + D.rows[i] + '</span><span class="v' + (v ? '' : ' e') + '">' + (v ? K.esc(v) : '—') + '</span></div>'; }).join('');
    $('.js-l-title').textContent = unlocked && S.name ? S.name : tr('labelDef');
    $('.js-bmr').textContent = rd ? K.fmt(r.bmr) : '—';
    $('.js-tdee').textContent = rd ? K.fmt(r.tdee) : '—';
    $('.js-l-k').textContent = rd ? K.fmt(r.calories) : '—';
    var bju = $('.js-l-bju');
    bju.innerHTML = '<span>' + D.P1 + ' ' + (unlocked ? T.p : '··') + D.g + '</span><span>' + D.F1 + ' ' + (unlocked ? T.f : '··') + D.g + '</span><span>' + D.C1 + ' ' + (unlocked ? T.c : '··') + D.g + '</span>';
    bju.classList.toggle('blur', !unlocked);
    var strip = rows.filter(Boolean);
    $('.js-strip').textContent = strip.length ? strip.join(' · ') : tr('empty');
    $('.js-strip-k').textContent = rd ? K.fmt(r.calories) : '—';
    document.querySelectorAll('.js-kcal').forEach(function (e) { e.textContent = D.kcal; });
  }

  function render(focus) {
    $('.js-step').innerHTML = '<div class="qstep">' + stepHtml() + '</div>';
    var ckBox = $('.js-q-ck'); if (ckBox && S.ck) S.ck.render(ckBox);
    $('.js-actions').innerHTML = actionsHtml();
    document.querySelectorAll('.js-prog i').forEach(function (el, i) { el.classList.toggle('on', i <= Math.min(S.step, RES - 1)); });
    $('.js-steplbl').textContent = S.step < RES ? tr('q') + ' ' + (S.step + 1) + ' / ' + RES : tr('result');
    var canBack = S.step > 0 && !S.done;
    document.querySelector('.qz-foot').style.display = S.step >= RES ? 'none' : '';
    document.querySelector('.qz-main').style.paddingBottom = S.step >= RES ? '40px' : '';
    $('.js-back').style.display = canBack ? '' : 'none';
    $('.js-home').style.display = canBack ? 'none' : '';
    $('.js-back2').style.visibility = canBack ? 'visible' : 'hidden';
    renderLabel();
    if (focus) { var h = $('.qh'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } window.scrollTo(0, 0); }
  }

  var seen = {};
  function go(step) {
    S.step = step; S.err = ''; render(true);
    if (!seen[step]) {
      seen[step] = 1;
      K.goal('quiz_step_' + (step + 1));
      if (step === RES) { K.goal('quiz_result'); K.track('ViewContent', { content_name: 'quiz_result' }); }
    }
  }
  K.goal('quiz_step_1');

  // One request: a new lead with the quiz answers and the chosen intent, or an intent update for a known lead.
  function submitContact(intent) {
    var D = K.d(), nameEl = $('#gName'), phoneEl = $('#gPhone');
    S.name = (nameEl ? nameEl.value : S.name).trim().slice(0, 60);
    S.phone = K.phoneDigits(phoneEl ? phoneEl.value : S.phone);
    // Read the chosen delivery time before re-rendering (render() rebuilds the form from state).
    var slotEl = document.querySelector('.js-contact input[name=deliverySlot]:checked');
    if (slotEl) S.slot = slotEl.value;
    if (S.name.length < 2 || S.phone.length !== 9) { S.err = D.errContact; var e = $('.js-err'); if (e) e.textContent = S.err; if (nameEl && S.name.length < 2) nameEl.focus(); else if (phoneEl) phoneEl.focus(); return; }
    if (K.online() && intent !== 'manager' && (!S.district || S.address.trim().length < 3)) {
      S.err = D.errAddr; var e2 = $('.js-err'); if (e2) e2.textContent = S.err; var f2 = S.district ? $('#gAddress') : $('#gDistrict'); if (f2) f2.focus(); return;
    }
    if (S.sending) return;
    S.sending = true; S.err = ''; render(false);
    var mm = S.result ? { ration: S.result.ration, sku: S.result.sku } : match(calc().calories), ration = mm.ration;
    var plan = intent === 'test_drive' ? 'd1' : undefined, start = intent === 'manager' ? undefined : S.start;
    var a = K.attribution(), hp = document.querySelector('.js-contact input[name=website]');
    var req = S.lead
      ? K.post('/api/v1/leads/' + S.lead.id + '/intent', { key: S.lead.key, intent: intent, plan: plan, planRation: ration, planSku: mm.sku, meals: S.meals, startDate: start, deliverySlot: S.slot, district: S.district, address: S.address, note: S.note })
      : K.post('/api/v1/leads', {
          name: S.name, phone: S.phone, lang: K.lang, intent: intent, plan: plan, planRation: ration, planSku: mm.sku, meals: S.meals, startDate: start, deliverySlot: S.slot,
          district: S.district, address: S.address.trim().slice(0, 200), note: S.note.trim().slice(0, 500), website: hp ? hp.value : '',
          quiz: { gender: S.gender === 1 ? 'erkak' : 'ayol', goal: GOALS[S.goal], age: S.age, height: S.height, weight: S.weight, targetWeight: target(), activity: ACT[S.act], healthRisk: S.risk === 1 },
          utm: a.utm, ad: a.ad, referrer: a.referrer, landingPath: a.landingPath
        });
    req.then(function (r) {
      S.sending = false;
      if (!r.ok) { S.err = (r.data && r.data.error) || D.errNet; render(false); return; }
      if (!S.lead && r.data.key) {
        S.lead = { id: r.data.id, key: r.data.key };
        if (r.data.result) S.result = r.data.result;
        K.saveLead({ id: r.data.id, key: r.data.key, name: S.name, phone: '+998' + S.phone });
        K.track('Lead', { content_name: 'quiz_' + intent }, 'lead-' + r.data.id);
        K.goal('quiz_lead');
      }
      S.done = intent;
      if (intent === 'test_drive' && S.lead && K.online()) {
        var Dk = K.d(), pt = K.planTotal(ration, 'd1', S.meals);
        S.ck = K.checkout.create({
          leadId: S.lead.id, key: S.lead.key,
          summary: [[tr('match'), Dk.rations[ration][0] + ' · ' + mm.sku + ' ' + Dk.kcal + ' · ' + Dk.mOpt[S.meals]], [Dk.plans.d1, pt.days + ' ' + Dk.daysW], [Dk.start, K.dayLabel(S.start)]],
          total: K.fmt(pt.total) + ' ' + Dk.sum,
          onDone: function () { K.goal('checkout_paid'); }
        });
      }
      K.track(intent === 'test_drive' ? 'InitiateCheckout' : 'Contact', { content_name: intent });
      K.goal('quiz_intent_' + intent);
      render(false);
    }).catch(function () { S.sending = false; S.err = D.errNet; render(false); });
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    var ds = t.dataset;
    if (ds.gender != null) { S.gender = +ds.gender; render(false); return; }
    if (ds.goal != null) { S.goal = +ds.goal; S.target = null; render(false); return; }
    if (ds.setgoal != null) { S.goal = +ds.setgoal; S.target = null; render(false); return; }
    if (ds.act != null) { S.act = +ds.act; render(false); return; }
    if (ds.risk != null) { S.risk = +ds.risk; render(false); return; }
    if (ds.th != null) {
      var D = K.d(), i = +ds.th;
      document.querySelectorAll('.th').forEach(function (b) { b.setAttribute('aria-pressed', String(b === t)); });
      var cap = $('.js-th-cap'); if (cap) { cap.textContent = D.types[i] + ' · ' + D.dish[DISH[i]]; cap.classList.add('on'); }
      return;
    }
    if (ds.dec || ds.inc) { if (pmSkipClick) { pmSkipClick = false; return; } stepBody(ds.dec || ds.inc, ds.dec ? -1 : 1); return; }
    if (t.classList.contains('js-next') && canNext()) { go(S.step + 1); return; }
    if (t.classList.contains('js-back') || t.classList.contains('js-back2')) { if (S.step > 0) go(S.step - 1); return; }
  });
  document.addEventListener('submit', function (e) {
    if (!e.target.classList.contains('js-contact')) return;
    e.preventDefault();
    var btn = e.submitter && e.submitter.dataset ? e.submitter.dataset.intent : null;
    submitContact(btn || (S.risk === 1 ? 'manager' : 'test_drive'));
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.range) {
      var k = t.dataset.range; S[k] = +t.value; var bx = t.closest('.sl'); if (bx) bx.classList.remove('unset');
      var nb = $('.js-next'); if (nb) nb.disabled = !canNext();
      syncRange(k);
      var v = $('.js-v-' + k); if (v) v.value = S[k];
      renderLabel();
    }
    // Typed age / height / weight: applied while inside the limits, clamped when the field is left.
    if (t.dataset && t.dataset.num) {
      var nk = t.dataset.num, nv = parseInt(t.value, 10);
      if (lim(nk) && nv >= lim(nk)[0] && nv <= lim(nk)[1]) { S[nk] = nv; syncRange(nk); renderLabel(); var bx2 = t.closest('.sl'); if (bx2) bx2.classList.remove('unset'); var nb2 = $('.js-next'); if (nb2) nb2.disabled = !canNext(); }
    }
    if (t.id === 'gPhone') { S.phone = K.phoneDigits(t.value); t.value = K.phoneFmt(S.phone); }
    if (t.id === 'gName') S.name = t.value;
    if (t.id === 'gAddress') S.address = t.value;
    if (t.id === 'gNote') S.note = t.value;
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.num) {
      var k = t.dataset.num, v = parseInt(t.value, 10);
      S[k] = isNaN(v) || !lim(k) ? S[k] : Math.max(lim(k)[0], Math.min(lim(k)[1], v));
      t.value = S[k] == null ? '' : S[k]; if (S[k] != null) syncRange(k); renderLabel();
      var nb3 = $('.js-next'); if (nb3) nb3.disabled = !canNext();
    }
    if (t.id === 'gDistrict') S.district = t.value;
    if (t.id === 'gStart') S.start = t.value;
    if (t.name === 'meals' && t.closest('.js-contact')) {
      S.meals = +t.value;
      var mm2 = S.result ? { ration: S.result.ration, sku: S.result.sku } : match(calc().calories), D2 = K.d();
      var pe = $('.js-q-price'); if (pe) pe.textContent = K.fmt(K.mealPrice(K.CFG.prices[mm2.ration], S.meals));
      var te = $('.js-q-test'); if (te) te.textContent = K.fmt(K.planTotal(mm2.ration, 'd1', S.meals).total) + ' ' + D2.sum;
      var ne = $('.js-qm-note'); if (ne) { ne.textContent = K.mealNote(S.meals); ne.hidden = S.meals === 5; }
      var a2 = $('.js-subs'); if (a2) a2.href = subsHref({ ration: a2.dataset.ration, sku: a2.dataset.sku });
    }
    if (t.name === 'deliverySlot' && t.closest('.js-contact')) {
      S.slot = t.value;
      var a = $('.js-subs'); if (a) a.href = subsHref({ ration: a.dataset.ration, sku: a.dataset.sku });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.num) e.target.blur(); });
  /** Changes age / height / weight without re-rendering the step (so a held button keeps working). */
  function stepBody(k, d) {
    S[k] = S[k] == null ? def(k) : Math.max(lim(k)[0], Math.min(lim(k)[1], S[k] + d));
    var inp = $('.js-v-' + k); if (inp) inp.value = S[k];
    var box = inp && inp.closest('.sl'); if (box) box.classList.remove('unset');
    syncRange(k); renderLabel();
    var nx = $('.js-next'); if (nx) nx.disabled = !canNext();
  }
  var pmTimer = null, pmSkipClick = false;
  function pmStop() { clearTimeout(pmTimer); pmTimer = null; }
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.pm'); if (!b) return;
    var k = b.dataset.dec || b.dataset.inc, d = b.dataset.dec ? -1 : 1, n = 0;
    pmSkipClick = true; stepBody(k, d);
    var tick = function () { n++; stepBody(k, n > 15 ? d * 5 : d); pmTimer = setTimeout(tick, n > 6 ? 60 : 120); };
    pmStop(); pmTimer = setTimeout(tick, 400);
    b.addEventListener('pointerleave', pmStop, { once: true });
  });
  // Stop on release, cancel, or the window losing focus (not on another field blurring when the button is pressed).
  ['pointerup', 'pointercancel'].forEach(function (ev) { document.addEventListener(ev, pmStop, true); });
  window.addEventListener('blur', pmStop);
  function syncRange(k) {
    var rng = $('#q-' + k), l = lim(k);
    if (!rng || !l) return;
    var lo = l[0], hi = l[1];
    rng.value = S[k];
    rng.style.background = 'linear-gradient(90deg,#2F8A50 ' + (hi > lo ? Math.round((S[k] - lo) / (hi - lo) * 100) : 100) + '%,#E6EAE2 0)';
    if (k === 'target') { var td = $('.js-tgt-d'); if (td) td.textContent = tr(S.goal === 0 ? 'tgtLose' : 'tgtGain').replace('{d}', Math.abs(S.target - S.weight)); }
  }

  // /hisoblash?g=0&goal=0&age=28&w=70 — answers from the home page mini calculator: continue from height.
  (function () {
    var q = new URLSearchParams(location.search), g = q.get('g'), gl = q.get('goal');
    if ((g !== '0' && g !== '1') || ['0', '1', '2'].indexOf(gl) < 0) return;
    var num = function (k, v) { v = parseInt(v, 10); return isNaN(v) ? null : Math.max(LIM[k][0], Math.min(LIM[k][1], v)); };
    S.gender = +g; S.goal = +gl; S.age = num('age', q.get('age')); S.weight = num('weight', q.get('w'));
    S.step = 2; seen[0] = seen[1] = 1;
    K.goal('quiz_from_home');
  })();
  K.onLang(function () { render(false); });
  K.applyLang();
})();
