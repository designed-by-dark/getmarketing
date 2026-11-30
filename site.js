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
  var dur = parseFloat(getComputedStyle(track).animationDuration) || 60;
  function place() {
    var D = track.scrollWidth / 2 + 10;            /* distance of one loop (translateX(-50% - 10px)) */
    var x = vp.clientWidth / 2 - (card.offsetLeft - track.offsetLeft) - card.offsetWidth / 2; /* shift that centers the card */
    x = ((x % D) + D) % D - D;                       /* bring into the animated range [-D, 0] */
    track.style.animationDelay = (-(-x / D) * dur) + 's';
  }
  place();
  track.style.animationPlayState = 'paused';
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es, o) {
      es.forEach(function (e) { if (e.isIntersecting) { place(); track.style.animationPlayState = ''; o.disconnect(); } });
    }, { threshold: 0.4 }).observe(vp);
  } else { track.style.animationPlayState = ''; }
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
  a.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43Zm8.03-17.46A11.27 11.27 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.28l5.68-1.49a11.33 11.33 0 0 0 5.77 1.47h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02Z"/></svg>';
  var css = document.createElement('style');
  css.textContent =
    '.wa-float{position:fixed;right:20px;bottom:20px;z-index:900;width:56px;height:56px;border-radius:50%;' +
    'background:#25D366;color:#fff;display:grid;place-items:center;box-shadow:0 10px 28px -8px rgba(0,0,0,.35);' +
    'transition:transform .15s,box-shadow .15s}' +
    '.wa-float:hover{transform:translateY(-2px);box-shadow:0 14px 32px -8px rgba(0,0,0,.4)}' +
    '.wa-float svg{width:30px;height:30px}' +
    '@media (max-width:520px){.wa-float{right:14px;bottom:14px;width:52px;height:52px}}' +
    '@media print{.wa-float{display:none}}';
  document.head.appendChild(css);
  a.addEventListener('click', function () {
    try { if (window.gtag) window.gtag('event', 'whatsapp_click', { page: location.pathname }); } catch (e) {}
  });
  document.body.appendChild(a);
})();
