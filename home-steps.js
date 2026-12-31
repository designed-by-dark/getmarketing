/* Homepage feature steps: tabs, topic radar, carousel.
   Radar keywords and monthly searches are real, sources at DATA below. */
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
  /* tab images load only once their tab is close to being shown */
  function load(i) {
    [].forEach.call(panels[i].querySelectorAll('img[data-src]'), function (m) { m.src = m.getAttribute('data-src'); m.removeAttribute('data-src'); });
  }
  function show(i) {
    cur = i;
    if (i) load(i);
    if (visible) load((i + 1) % panels.length);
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
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; if (visible) load((cur + 1) % panels.length); plan(); }, { threshold: .3 }).observe(root);
  show(0);

  /* DE: Google Ads via DataForSEO, Germany, 18 Oct 2026. EN: same source, United States, 31 Dec 2026. */
  var DATA = document.documentElement.lang === 'de' ? {
    industrie: [['cnc fräsen', 22200], ['iso 9001', 18100], ['pulverbeschichtung', 12100], ['laserschneiden', 3600], ['lohnfertigung', 880]],
    shop: [['siebträgermaschine', 110000], ['kaffeemühle', 33100], ['cold brew', 12100], ['latte art', 6600], ['kaffee abo', 590]],
    saas: [['gantt diagramm', 22200], ['kanban board', 18100], ['okr', 9900], ['zeiterfassung', 8100], ['ressourcenplanung', 1000]],
    kanzlei: [['kleinunternehmerregelung', 14800], ['e-rechnung pflicht', 9900], ['jahresabschluss', 5400], ['gmbh gründen', 3600], ['lohnbuchhaltung', 2400]]
  } : {
    industrie: [['cnc machining', 135000], ['powder coating', 49500], ['iso 9001', 27100], ['laser cutting', 27100], ['contract manufacturing', 6600]],
    shop: [['espresso machine', 368000], ['coffee grinder', 110000], ['cold brew', 60500], ['latte art', 14800], ['coffee subscription', 9900]],
    saas: [['gantt chart', 165000], ['kanban board', 33100], ['okr', 33100], ['time tracking', 8100], ['resource planning', 720]],
    kanzlei: [['tax deductions', 22200], ['bookkeeping services', 18100], ['payroll services', 9900], ['llc formation', 8100], ['small business taxes', 2400]]
  };
  var POS = [[50, 45], [74, 24], [26, 22], [27, 70], [72, 76]];
  var radar = root.querySelector('.rd-b'), pills = [].slice.call(root.querySelectorAll('.rd .rd-ind button'));
  function topics(key) {
    radar.innerHTML = DATA[key].map(function (k, i) {
      return '<span' + (i ? '' : ' class="top"') + ' style="left:' + POS[i][0] + '%;top:' + POS[i][1] + '%">' + k[0] + '<b>' + k[1].toLocaleString(document.documentElement.lang === 'de' ? 'de-DE' : 'en-GB') + '</b></span>';
    }).join('');
    pills.forEach(function (p) { p.setAttribute('aria-pressed', p.getAttribute('data-k') === key); });
  }
  pills.forEach(function (p) { p.addEventListener('click', function () { topics(p.getAttribute('data-k')); }); });
  topics('industrie');

  var posts = [].slice.call(root.querySelectorAll('.cr-f')), names = [].slice.call(root.querySelectorAll('.cr .rd-ind button')), post = 0;
  function pickPost(i) {
    post = i;
    posts.forEach(function (p, k) { p.classList.toggle('on', k === i); p.inert = k !== i; });
    names.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
  }
  names.forEach(function (b, i) { b.addEventListener('click', function () { pickPost(i); }); });
  function slide(s, d) {
    var im = [].slice.call(s.children), mid = s.scrollLeft + s.clientWidth / 2, at = 0;
    var c = im.map(function (x) { return x.offsetLeft - s.offsetLeft + x.offsetWidth / 2; });
    c.forEach(function (x, i) { if (Math.abs(x - mid) < Math.abs(c[at] - mid)) at = i; });
    if (s.scrollLeft < 4) at = 0;
    if (s.scrollLeft > s.scrollWidth - s.clientWidth - 4) at = im.length - 1;
    s.scrollTo({ left: c[(at + d + im.length) % im.length] - s.clientWidth / 2, behavior: still ? 'auto' : 'smooth' });
  }
  posts.forEach(function (p) {
    p.querySelectorAll('.li-m > button').forEach(function (b, i) { b.addEventListener('click', function () { slide(p.querySelector('.cr-s'), i ? 1 : -1); }); });
  });
  pickPost(0);
  setInterval(function () { if (cur === 2 && visible && !hover && !manual) pickPost((post + 1) % posts.length); }, 3000);
})();
