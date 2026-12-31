/* Homepage feature steps: tabs, topic radar, carousel.
   Radar keywords and monthly searches are real: Google Ads via DataForSEO, Germany, fetched 18 Oct 2026. */
(function () {
  var root = document.querySelector('.st');
  if (!root) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, HOLD = 9000;
  var tabs = [].slice.call(root.querySelectorAll('.st-tabs button')), panels = [].slice.call(root.querySelectorAll('.st-p'));
  var cur = 0, timer = null, visible = false, hover = false, manual = still;
  root.classList.add('js');

  function bar(on) {
    tabs.forEach(function (t, i) {
      var b = t.querySelector('i'); b.style.transition = 'none'; b.style.transform = 'scaleX(0)';
      if (on && i === cur) { b.offsetWidth; b.style.transition = 'transform ' + HOLD + 'ms linear'; b.style.transform = 'scaleX(1)'; }
    });
  }
  function plan() {
    clearTimeout(timer);
    var go = visible && !hover && !manual;
    bar(go);
    if (go) timer = setTimeout(function () { show((cur + 1) % tabs.length); }, HOLD);
  }
  function show(i) {
    cur = i;
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach(function (p, j) { p.classList.toggle('on', j === i); p.inert = j !== i; });
    plan();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { manual = true; show(i); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); manual = true; show((i + d + tabs.length) % tabs.length); tabs[cur].focus(); }
    });
  });
  var box = root.querySelector('.st-panels');
  box.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; plan(); } });
  box.addEventListener('pointerleave', function () { if (hover) { hover = false; plan(); } });
  box.addEventListener('click', function () { manual = true; plan(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; plan(); }, { threshold: .3 }).observe(root);
  show(0);

  var DATA = {
    industrie: [['cnc fräsen', 22200], ['iso 9001', 18100], ['pulverbeschichtung', 12100], ['laserschneiden', 3600], ['lohnfertigung', 880]],
    shop: [['siebträgermaschine', 110000], ['kaffeemühle', 33100], ['cold brew', 12100], ['latte art', 6600], ['kaffee abo', 590]],
    saas: [['gantt diagramm', 22200], ['kanban board', 18100], ['okr', 9900], ['zeiterfassung', 8100], ['ressourcenplanung', 1000]],
    kanzlei: [['kleinunternehmerregelung', 14800], ['e-rechnung pflicht', 9900], ['jahresabschluss', 5400], ['gmbh gründen', 3600], ['lohnbuchhaltung', 2400]]
  };
  var POS = [[50, 45], [74, 24], [26, 22], [27, 70], [72, 76]];
  var radar = root.querySelector('.rd-b'), pills = [].slice.call(root.querySelectorAll('.rd-ind button'));
  function topics(key) {
    radar.innerHTML = DATA[key].map(function (k, i) {
      return '<span' + (i ? '' : ' class="top"') + ' style="left:' + POS[i][0] + '%;top:' + POS[i][1] + '%">' + k[0] + '<b>' + k[1].toLocaleString(document.documentElement.lang === 'de' ? 'de-DE' : 'en-GB') + '</b></span>';
    }).join('');
    pills.forEach(function (p) { p.setAttribute('aria-pressed', p.getAttribute('data-k') === key); });
  }
  pills.forEach(function (p) { p.addEventListener('click', function () { topics(p.getAttribute('data-k')); }); });
  topics('industrie');

  var strip = root.querySelector('.cr-s'), count = root.querySelector('.cr-n span'), n = strip.children.length;
  function at() { return Math.round(strip.scrollLeft / strip.clientWidth); }
  strip.addEventListener('scroll', function () { count.textContent = (at() + 1) + ' / ' + n; }, { passive: true });
  root.querySelectorAll('.cr-n button').forEach(function (b, i) {
    b.addEventListener('click', function () { strip.scrollTo({ left: ((at() + (i ? 1 : n - 1)) % n) * strip.clientWidth, behavior: still ? 'auto' : 'smooth' }); });
  });
  setInterval(function () { if (cur === 2 && visible && !hover && !manual) strip.scrollTo({ left: ((at() + 1) % n) * strip.clientWidth, behavior: 'smooth' }); }, 2000);
})();
