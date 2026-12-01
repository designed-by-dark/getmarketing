/* Shared on every page: scroll reveal and the lead form.
   Lead form: set LEAD_ENDPOINT to a webhook URL (e.g. n8n) to submit in the background;
   while it is empty, the form opens a prefilled email to darya@getmarketing.team instead. */
/* Click-to-load YouTube player: <div class="player" data-yt="ID" data-title="..."><button class="player-btn">…</button></div>.
   Nothing is requested from YouTube until the visitor clicks play. */
(function () {
  document.querySelectorAll('.player[data-yt]').forEach(function (p) {
    var b = p.querySelector('.player-btn'); if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.getAttribute('data-yt')) + '?autoplay=1&rel=0';
      f.title = p.getAttribute('data-title') || 'YouTube video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      p.replaceChild(f, b);
      try { if (window.gtag) window.gtag('event', 'video_play', { video_id: p.getAttribute('data-yt'), page: location.pathname }); } catch (e) {}
    });
  });
})();

(function () {
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  var LEAD_ENDPOINT = '';
  var form = document.getElementById('lead-form'); if (!form) return;
  var T = JSON.parse(form.getAttribute('data-t'));
  var status = form.querySelector('.lf-status'), btn = form.querySelector('.lf-submit');
  document.querySelectorAll('[data-interest]').forEach(function (a) {
    a.addEventListener('click', function () { var s = form.querySelector('select[name=interest]'); if (s) s.value = a.getAttribute('data-interest'); });
  });
  function say(msg, cls) { status.textContent = msg; status.className = 'lf-status ' + (cls || ''); }
  function track() { try { if (window.gtag) window.gtag('event', 'generate_lead', { form: 'free_analysis', page: location.pathname }); } catch (e) {} }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {}; new FormData(form).forEach(function (v, k) { d[k] = String(v).trim(); });
    if (d.fax) { say(T.ok, 'ok'); form.reset(); return; }
    if (!d.website || !d.name || !d.email) { say(T.missing, 'err'); return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) { say(T.email, 'err'); return; }
    delete d.fax; d.lang = document.documentElement.lang; d.page = location.pathname; d.sent_at = new Date().toISOString();
    function mailFallback() {
      var body = T.mailIntro + '\n\n' + T.lWebsite + ': ' + d.website + '\n' + T.lName + ': ' + d.name + '\n' + T.lEmail + ': ' + d.email + '\n' + T.lPhone + ': ' + (d.phone || '-') + '\n' + T.lInterest + ': ' + d.interest + '\nPage: ' + d.page;
      location.href = 'mailto:darya@getmarketing.team?subject=' + encodeURIComponent(T.subject + ' ' + d.website) + '&body=' + encodeURIComponent(body);
      say(T.mailOpened, 'ok'); track();
    }
    if (!LEAD_ENDPOINT) { mailFallback(); return; }
    btn.disabled = true; say(T.sending);
    fetch(LEAD_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); say(T.ok, 'ok'); form.reset(); track(); })
      .catch(function () { mailFallback(); })
      .then(function () { btn.disabled = false; });
  });
})();

/* Reviews strip: start with the first review (Nicholas) centered, and only start moving once the strip is on screen. */
(function () {
  var vp = document.querySelector('.rv-viewport'), track = vp && vp.querySelector('.rv-track');
  if (!track) return;
  var card = track.querySelector('.rv-card'); if (!card) return;
  var dur = 0;
  /* layout is read only when the strip comes on screen, so loading the page forces no extra reflow */
  function place() {
    if (!dur) dur = parseFloat(getComputedStyle(track).animationDuration) || 60;
    var D = track.scrollWidth / 2 + 10;            /* distance of one loop (translateX(-50% - 10px)) */
    var x = vp.clientWidth / 2 - (card.offsetLeft - track.offsetLeft) - card.offsetWidth / 2; /* shift that centers the card */
    x = ((x % D) + D) % D - D;                       /* bring into the animated range [-D, 0] */
    track.style.animationDelay = (-(-x / D) * dur) + 's';
  }
  track.style.animationPlayState = 'paused';
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { place(); track.style.animationPlayState = ''; o.disconnect(); } });
    }, { threshold: 0.4 }).observe(vp);
  } else { requestAnimationFrame(function () { place(); track.style.animationPlayState = ''; }); }
})();

/* Floating WhatsApp button for support, bottom right on every page that loads site.js. */
(function () {
  if (document.querySelector('.wa-float')) return;
  var de = (document.documentElement.lang || '').slice(0, 2) === 'de';
  var label = de ? 'Fragen? Schreib uns auf WhatsApp' : 'Questions? Chat with us on WhatsApp';
  var a = document.createElement('a');
  a.className = 'wa-float';
  a.href = 'https://wa.me/491603030242';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', label);
  a.title = label;
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  var css = document.createElement('style');
  css.textContent =
    '.wa-float{position:fixed;right:20px;bottom:20px;z-index:900;width:44px;height:44px;border-radius:50%;' +
    'background:#25D366;color:#fff;display:grid;place-items:center;box-shadow:0 10px 28px -8px rgba(0,0,0,.35);' +
    'transition:transform .15s,box-shadow .15s}' +
    '.wa-float:hover{transform:translateY(-2px);box-shadow:0 14px 32px -8px rgba(0,0,0,.4)}' +
    '.wa-float svg{width:24px;height:24px}' +
    '@media (max-width:520px){.wa-float{right:14px;bottom:14px;width:42px;height:42px}}' +
    '@media print{.wa-float{display:none}}';
  document.head.appendChild(css);
  a.addEventListener('click', function () {
    try { if (window.gtag) window.gtag('event', 'whatsapp_click', { page: location.pathname }); } catch (e) {}
  });
  document.body.appendChild(a);
})();
