/* kaloria.uz — landing page: one scrolling page, ration cards, day menu, mini calculator, order form. */
(function () {
  'use strict';
  var K = window.K;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var IMG = { A: 'm1-breakfast', Y: 'm2-yogurt', C: 'm3-chicken', W: 'm4-bowl', S: 'm5-salmon' };
  var MENU = ['A', 'Y', 'C', 'W', 'S'];
  var TIMES = ['08:00', '11:00', '13:30', '16:30', '19:30'];
  // kcal per meal and daily macros: one shared table (i18n.js) for cards, menu and the calculator result.
  var KC = K.KC, TOT = K.MACROS;
  var TIERS = [1200, 1400, 1600, 1900, 2200, 2500, 2800];
  var RATIONS = ['ozish', 'balans', 'sport'];
  var R_IMG = ['plate-salad', 'm3-chicken', 'm5-salmon'];
  var R_CLS = ['g', 'y', 'o'];
  var SKUS = K.SKUS;
  // d1 = 1-day prepaid trial; the manager offers a week / a month the next day.
  var PLANS = ['d1', 'w1', 'w2', 'w3', 'w4', 'm1'];
  // Old tab links (kaloria.uz/#narxlar) still land on the matching section.
  var HASH = { narxlar: 'rasionlar', rasionlar: 'rasionlar', menyu: 'menyu', yetkazish: 'yetkazish', savollar: 'savollar' };

  // tier = kcal shown in the menu; ration + sku + plan + meals = what the order form sends.
  var S = { tier: 1600, ration: 0, sku: 1200, plan: 0, meals: 5 };

  function minDay() { return RATIONS.reduce(function (a, r) { return Math.min(a, K.CFG.prices[r]); }, Infinity); }

  function renderHero() {
    var D = K.d();
    $('.js-hero-pics').innerHTML = MENU.map(function (c, i) {
      return '<figure class="hpic"><img src="/assets/img/' + IMG[c] + '.webp" alt="' + K.esc(D.dish[c]) + '" width="360" height="360"' + (i > 1 ? ' loading="lazy"' : '') + '>' +
        '<figcaption><b>' + KC[1600][i] + '</b> ' + D.kcal + '</figcaption></figure>';
    }).join('');
    // First day = fixed trial price for any ration; after it the ration's own day price applies.
    var trial = K.fmt(K.CFG.trialPrice), after = K.fmt(minDay());
    $$('.js-trial-price, .js-dock-from').forEach(function (e) { e.textContent = trial; });
    $$('.js-after').forEach(function (e) { e.textContent = D.afterL.replace('{p}', after); });
    $$('.js-after-s').forEach(function (e) { e.textContent = D.afterS.replace('{p}', after); });
    $$('.js-sumw').forEach(function (e) { e.textContent = D.sum; });
  }

  function renderRations() {
    var D = K.d();
    $('.js-rations').innerHTML = RATIONS.map(function (id, i) {
      var r = D.rations[id], price = K.CFG.prices[id], pop = i === 1;
      return '<article class="rcard ' + R_CLS[i] + (pop ? ' pop' : '') + '">' + (pop ? '<span class="rbadge">' + D.popular + '</span>' : '') +
        '<div class="rpic"><img src="/assets/img/' + R_IMG[i] + '.webp" alt="" width="360" height="270" loading="lazy"></div>' +
        '<div class="rbd"><span class="rnm">' + K.esc(r[0]) + '</span><span class="rkc">' + r[1] + ' ' + D.kcal + '</span>' +
        '<span class="rpr"><b>' + K.fmt(price) + '</b> ' + D.sum + D.perDayS + '</span>' +
        '<span class="rtr">' + D.firstDay + ': <b>' + K.fmt(K.CFG.trialPrice) + '</b></span>' +
        '<button type="button" class="btn btn-sm ' + (pop ? 'btn-hot' : 'btn-hot2') + ' btn-block js-pick-r" data-pr="' + i + '">' + D.pick + '</button></div></article>';
    }).join('');
  }

  function renderMenu() {
    var D = K.d(), T = TOT[S.tier];
    $('.js-tiers').innerHTML = TIERS.map(function (k) { return '<button type="button" data-tier="' + k + '" aria-pressed="' + (S.tier === k) + '">' + k + '</button>'; }).join('');
    $('.js-tl').innerHTML = MENU.map(function (c, i) {
      var kc = KC[S.tier][i], share = kc / S.tier;
      return '<li class="tli"><span class="tt"><b>' + TIMES[i] + '</b><small>' + K.esc(D.types[i]) + '</small></span>' +
        '<img src="/assets/img/' + IMG[c] + '.webp" alt="" width="64" height="64" loading="lazy">' +
        '<div class="tb"><span class="tn">' + K.esc(D.dish[c]) + '</span><div class="chips"><span class="kc">' + kc + ' ' + D.kcal + '</span>' +
        '<span>' + D.P1 + ' ' + Math.round(T.p * share) + D.g + '</span><span>' + D.F1 + ' ' + Math.round(T.f * share) + D.g + '</span><span>' + D.C1 + ' ' + Math.round(T.c * share) + D.g + '</span></div></div></li>';
    }).join('');
    $('.js-daytot').innerHTML = '<span>' + D.dayTot + '</span><b>' + K.fmt(S.tier) + ' ' + D.kcal + '</b><span>' + D.P1 + ' ' + T.p + D.g + ' · ' + D.F1 + ' ' + T.f + D.g + ' · ' + D.C1 + ' ' + T.c + D.g + '</span>';
  }

  // Real reviews only: SITE_REVIEWS in the server config. Without them the block stays hidden.
  function renderReviews() {
    var list = (K.CFG.reviews || []).filter(function (r) { return r && r.name && (r.text || r.textRu || r.shot); });
    var sec = $('.js-reviews'); if (!sec) return;
    sec.hidden = !list.length; if (!list.length) return;
    var ru = K.lang === 'ru', star = '<svg width="16" height="16"><use href="#i-star"/></svg>';
    $('.js-revs').innerHTML = list.map(function (r) {
      // A screenshot of the real chat with the customer, shown as it is.
      if (r.shot && !(r.text || r.textRu)) return '<figure class="card rev shot"><img src="' + K.esc(r.shot) + '" alt="" loading="lazy"><figcaption>— ' + K.esc(r.name) + (r.result ? ' <span class="res">' + K.esc(r.result) + '</span>' : '') + '</figcaption></figure>';
      return '<figure class="card rev">' + (r.photo ? '<img src="' + K.esc(r.photo) + '" alt="" width="72" height="72" loading="lazy">' : '') +
        '<div><div class="stars">' + star + star + star + star + star + '</div><blockquote>' + K.esc(ru ? r.textRu || r.text : r.text || r.textRu) + '</blockquote>' +
        '<figcaption>— ' + K.esc(r.name) + (r.result ? ' <span class="res">' + K.esc(r.result) + '</span>' : '') + '</figcaption></div></figure>';
    }).join('');
  }

  // ── order modal ──
  var lastFocus = null;
  function openModal(m) {
    lastFocus = document.activeElement;
    m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('noscroll');
    var f = m.querySelector('input:not(.hp)'); if (f) setTimeout(function () { f.focus(); }, 50);
  }
  function closeModal(m) {
    m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.body.classList.remove('noscroll');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.modal.open').forEach(closeModal); });
  $$('.modal').forEach(function (m) { m.addEventListener('click', function (e) { if (e.target.closest('.js-close')) closeModal(m); }); });

  var orderCtx = { intent: 'test_drive' };
  function syncCtx() {
    var intent = orderCtx.intent === 'manager' ? 'manager' : PLANS[S.plan] === 'd1' ? 'test_drive' : 'subscription';
    orderCtx = { intent: intent, plan: PLANS[S.plan], planRation: RATIONS[S.ration], planSku: S.sku, meals: S.meals };
  }
  // Texts that depend on the request type and the current selection (also re-run on language change).
  function orderTexts() {
    syncCtx();
    var D = K.d(), intent = orderCtx.intent, pt = K.planTotal(orderCtx.planRation, orderCtx.plan, orderCtx.meals);
    $('.js-of-kicker').textContent = D.ofKick[intent];
    $('.js-of-title').textContent = D.ofTitle[intent];
    $('.js-of-submit').textContent = D.ofSend[intent] + ' · ' + K.fmt(pt.total) + ' ' + D.sum;
    var sum = $('.js-of-sum'); sum.textContent = '';
    var row = function (a, b, cls) { var d = document.createElement('div'); d.className = cls || 'r'; var x = document.createElement('span'); x.textContent = a; var y = document.createElement('b'); y.textContent = b; d.appendChild(x); d.appendChild(y); sum.appendChild(d); };
    row(D.ofChoice, D.rations[orderCtx.planRation][0] + ' · ' + orderCtx.planSku + ' ' + D.kcal + ' · ' + D.mOpt[orderCtx.meals]);
    row(D.plans[orderCtx.plan], pt.days + ' ' + D.daysW + (pt.disc ? ' · −' + pt.disc + '%' : ''));
    row(D.ofTotal, K.fmt(pt.total) + ' ' + D.sum, 'r tot');
  }
  function openOrder(intent, opts) {
    opts = opts || {};
    if (opts.ration != null) { S.ration = opts.ration; if (SKUS[RATIONS[S.ration]].indexOf(S.sku) < 0) S.sku = SKUS[RATIONS[S.ration]][0]; }
    if (opts.trial) S.plan = 0;
    orderCtx = { intent: intent };
    orderTexts();
    $('.js-of-fields').style.display = ''; $('.js-of-ok').style.display = 'none'; $('.js-of-err').textContent = '';
    var last = K.lastLead();
    if (last && !$('#ofName').value) { $('#ofName').value = last.name || ''; $('#ofPhone').value = K.phoneFmt(K.phoneDigits(last.phone)); }
    if (opts.phone) $('#ofPhone').value = K.phoneFmt(opts.phone);
    openModal($('.js-order-modal'));
    if (opts.phone) setTimeout(function () { $('#ofName').focus(); }, 60);
    K.track('InitiateCheckout', { content_name: orderCtx.planRation + '_' + orderCtx.plan });
    K.goal('order_open_' + intent);
  }
  $('#ofPhone').addEventListener('input', function (e) { e.target.value = K.phoneFmt(K.phoneDigits(e.target.value)); });
  $('#bandPhone').addEventListener('input', function (e) { e.target.value = K.phoneFmt(K.phoneDigits(e.target.value)); });
  // Final green band: the phone typed there carries into the order form (name is still asked there).
  $('.js-band').addEventListener('submit', function (e) {
    e.preventDefault();
    var d = K.phoneDigits($('#bandPhone').value);
    K.goal('band_submit');
    openOrder('test_drive', { trial: true, phone: d.length ? d : '' });
  });
  // Name + phone only: the administrator calls back and agrees the address, delivery time and payment.
  $('.js-order-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var D = K.d(), f = e.target, name = f.name.value.trim(), digits = K.phoneDigits(f.phone.value), btn = $('.js-of-submit');
    if (name.length < 2 || digits.length !== 9) { $('.js-of-err').textContent = D.errContact; return; }
    btn.disabled = true; $('.js-of-err').textContent = '';
    var a = K.attribution(), last = K.lastLead();
    var choice = { intent: orderCtx.intent, plan: orderCtx.plan, planRation: orderCtx.planRation, planSku: orderCtx.planSku, meals: orderCtx.meals };
    var req = last && last.phone === '+998' + digits
      ? K.post('/api/v1/leads/' + last.id + '/intent', Object.assign({ key: last.key }, choice))
      : K.post('/api/v1/leads', Object.assign({ name: name, phone: digits, lang: K.lang, website: f.website.value, utm: a.utm, ad: a.ad, referrer: a.referrer, landingPath: a.landingPath }, choice));
    req.then(function (r) {
      btn.disabled = false;
      if (!r.ok) { $('.js-of-err').textContent = (r.data && r.data.error) || D.errNet; return; }
      if (r.data && r.data.key) K.saveLead({ id: r.data.id, key: r.data.key, name: name, phone: '+998' + digits });
      $('.js-of-fields').style.display = 'none'; $('.js-of-ok').style.display = '';
      // Shown together with "So‘rovingiz qabul qilindi": the conversion Facebook ads optimise for.
      var leadId = r.data && r.data.key ? r.data.id : last && last.id;
      K.track('Lead', { content_name: orderCtx.intent, content_category: orderCtx.planRation + '_' + orderCtx.plan }, leadId ? 'lead-' + leadId : undefined);
      K.goal('order_submit_' + orderCtx.intent);
    }).catch(function () { btn.disabled = false; $('.js-of-err').textContent = D.errNet; });
  });

  // ── mini calculator: hands its answers to /hisoblash, which continues from height ──
  var C = { g: 0, goal: 0 };
  function calcSync() {
    $$('[data-cg]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.cg === C.g)); });
    $$('[data-cgo]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.cgo === C.goal)); });
    $$('.js-cr').forEach(function (r) {
      var p = Math.round((r.value - r.min) / (r.max - r.min) * 100);
      r.style.background = 'linear-gradient(90deg,var(--green) ' + p + '%,var(--line) 0)';
      $(r.dataset.k === 'age' ? '.js-cv-age' : '.js-cv-w').textContent = r.value;
    });
  }
  $$('.js-cr').forEach(function (r) { r.addEventListener('input', calcSync); });
  $('.js-calc').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    location.href = '/hisoblash?g=' + C.g + '&goal=' + C.goal + '&age=' + f.age.value + '&w=' + f.w.value + (K.lang === 'ru' ? '&lang=ru' : '');
  });

  // ── events ──
  document.addEventListener('click', function (e) {
    var t = e.target.closest('button,a'); if (!t) return;
    if (t.classList.contains('js-quiz')) K.goal('quiz_cta');
    if (t.dataset.cg != null) { C.g = +t.dataset.cg; calcSync(); return; }
    if (t.dataset.cgo != null) { C.goal = +t.dataset.cgo; calcSync(); return; }
    if (t.dataset.tier != null) { S.tier = +t.dataset.tier; renderMenu(); return; }
    if (t.classList.contains('js-pick-r')) { var i = +t.dataset.pr; S.sku = SKUS[RATIONS[i]][0]; openOrder('test_drive', { ration: i, trial: true }); K.goal('ration_pick_' + RATIONS[i]); return; }
    if (t.classList.contains('js-order')) { openOrder('test_drive', t.dataset.trial ? { trial: true, ration: t.dataset.ration != null ? +t.dataset.ration : null } : {}); return; }
    if (t.classList.contains('js-mgr')) { openOrder('manager'); return; }
  });
  function goHash() {
    var id = HASH[(location.hash || '').slice(1)], el = id && document.getElementById(id);
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
  }

  // The sticky bottom bar hides while the hero buttons, the final band or the footer are on screen.
  var dock = $('.js-dock');
  if (dock) {
    var watched = $$('.hero-cta2, .band, .foot'), visible = {};
    if ('IntersectionObserver' in window && watched.length) {
      dock.classList.add('away');
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { visible[watched.indexOf(e.target)] = e.isIntersecting; });
        dock.classList.toggle('away', Object.keys(visible).some(function (k) { return visible[k]; }));
      });
      watched.forEach(function (el) { io.observe(el); });
    }
  }

  function renderAll() {
    renderHero(); renderRations(); renderMenu(); renderReviews();
    if ($('.js-order-modal').classList.contains('open')) orderTexts();
  }
  K.onLang(renderAll);
  K.initLinks();
  K.applyLang();
  calcSync();
  // /?plan=sport&kcal=2500&slot=evening#narxlar (from the quiz result) preselects the ration, its calories,
  // and the 1-week plan, and opens the order form on that choice.
  var qs = new URLSearchParams(location.search), pi = RATIONS.indexOf(qs.get('plan'));
  var qm = +qs.get('meals');
  if (qm === 4 || qm === 3) S.meals = qm;
  if (pi >= 0) {
    var kc = +qs.get('kcal');
    S.ration = pi; S.sku = SKUS[RATIONS[pi]].indexOf(kc) >= 0 ? kc : SKUS[RATIONS[pi]][0]; S.tier = S.sku;
    S.plan = PLANS.indexOf('w1'); renderMenu();
    openOrder('subscription');
  } else {
    S.sku = SKUS[RATIONS[S.ration]][0];
    goHash();
  }
  window.addEventListener('hashchange', goHash);
})();
