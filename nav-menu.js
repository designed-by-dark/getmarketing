/* Hamburger menu for the site header (all pages, EN + DE).
   Below 900px the nav links are hidden; this adds a toggle that opens them as a dropdown. */
(function () {
  var nav = document.querySelector('nav');
  var inner = nav && nav.querySelector('.nav-inner');
  var links = nav && nav.querySelector('.nav-links');
  if (!inner || !links) return;

  var de = (document.documentElement.lang || '').indexOf('de') === 0;
  var label = { open: de ? 'Menü öffnen' : 'Open menu', close: de ? 'Menü schließen' : 'Close menu' };

  /* Mega menu for the use-case pages (markup is static in every page, see _tools/nav_usecases.py) */
  var mcss = document.createElement('style');
  mcss.textContent =
    '.nav-dd{position:relative}' +
    '.nav-dd-t::after{content:"";display:inline-block;width:6px;height:6px;margin-left:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-3px) rotate(45deg);opacity:.7}' +
    '.nav-mega{position:absolute;top:100%;left:50%;transform:translateX(-50%);padding-top:16px;display:none;z-index:70}' +
    '@media (min-width:901px){.nav-dd:hover .nav-mega,.nav-dd:focus-within .nav-mega{display:block}}' +
    '.nav-acc{display:none}' +
    '.nav-mega-in{width:580px;display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#fff;border-radius:16px;padding:10px;box-shadow:0 24px 48px -20px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.04)}' +
    'nav .nav-links .nav-mega a{display:block;padding:12px 14px;border-radius:11px;color:#111312;text-decoration:none;white-space:normal}' +
    'nav .nav-links .nav-mega a:hover,nav .nav-links .nav-mega a:focus-visible{background:#EEF6F0;color:#111312}' +
    'nav .nav-links .nav-mega b{display:block;font-size:15px;font-weight:650;letter-spacing:-.01em;color:#111312}' +
    'nav .nav-links .nav-mega span{display:block;margin-top:3px;font-size:13px;line-height:1.4;font-weight:400;color:#5F635F}' +
    'nav .nav-links .nav-mega a.nav-mega-all{grid-column:1/-1;font-size:13.5px;font-weight:600;color:#1B4332;padding:10px 14px;border-top:1px solid #EEEEEA;border-radius:0 0 11px 11px}' +
    '.nav-dd-wide .nav-mega{left:0;transform:translateX(-30%)}' +
    '.nav-dd-end .nav-mega{left:auto;right:-20px;transform:none}' +
    '.nav-mega-in.nav-mega-cols{width:860px;grid-template-columns:repeat(4,1fr);gap:4px 10px;padding:14px}' +
    '.nav-mega-in.nav-mega-1{width:300px;grid-template-columns:1fr}' +
    '.nav-col{display:flex;flex-direction:column;gap:2px;min-width:0}' +
    '.nav-col small{display:block;padding:6px 12px 6px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5F635F}' +
    'nav .nav-links .nav-mega .nav-col a{padding:8px 12px;font-size:14.5px;font-weight:500;line-height:1.35}' +
    /* Phones and tablets: every group is an accordion, closed by default */
    '@media (max-width:900px){' +
      'nav.menu-open .nav-links .nav-dd-t{display:none}' +
      '.nav-acc{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:54px;padding:0 14px;border:0;background:none;border-radius:12px;font:inherit;font-size:17px;font-weight:600;letter-spacing:-.01em;color:#111312;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
      '.nav-acc::after{content:"";flex-shrink:0;width:8px;height:8px;margin:-4px 4px 0 12px;border-right:2px solid #1B4332;border-bottom:2px solid #1B4332;transform:rotate(45deg);transition:transform .2s ease}' +
      '.nav-dd.is-open .nav-acc::after{transform:translateY(4px) rotate(225deg)}' +
      '.nav-dd.is-open .nav-acc{color:#1B4332}' +
      '.nav-dd .nav-mega,.nav-dd-wide .nav-mega,.nav-dd-end .nav-mega{position:static;transform:none;padding:0;display:none}' +
      '.nav-dd.is-open .nav-mega{display:block;animation:navAcc .2s ease}' +
      '.nav-mega-in,.nav-mega-in.nav-mega-cols,.nav-mega-in.nav-mega-1{width:auto;grid-template-columns:minmax(0,1fr);gap:0;margin:0 0 10px;padding:6px;background:#F3F7F3;border-radius:12px;box-shadow:none}' +
      'nav.menu-open .nav-links .nav-mega a{padding:11px 12px;font-size:16px;border-radius:9px}' +
      'nav.menu-open .nav-links .nav-mega a:active{background:#E1EDE4}' +
      'nav .nav-links .nav-mega b{font-size:16px;font-weight:600}' +
      'nav .nav-links .nav-mega span{font-size:13.5px}' +
      'nav.menu-open .nav-links .nav-mega .nav-col a{padding:11px 12px;font-size:16px}' +
      '.nav-col{gap:0}' +
      '.nav-col small{padding:12px 12px 4px;font-size:12px;color:#4F6B5A}' +
      '.nav-col+.nav-col{margin-top:6px;border-top:1px solid #DDE7DF}' +
      'nav.menu-open .nav-links .nav-mega a.nav-mega-all{margin-top:6px;padding:13px 12px;border-top:1px solid #DDE7DF;border-radius:0 0 9px 9px;font-size:15px}' +
    '}' +
    '@keyframes navAcc{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.nav-dd.is-open .nav-mega{animation:none}.nav-acc::after{transition:none}}';
  document.head.appendChild(mcss);

  var css = document.createElement('style');
  css.textContent =
    '.nav-burger{display:none;flex-shrink:0;width:40px;height:40px;margin-right:-8px;border:0;background:none;border-radius:10px;cursor:pointer;color:#111312;position:relative}' +
    '.nav-burger:hover,.nav-burger:focus-visible{background:#F2F2EF}' +
    '.nav-burger span{position:absolute;left:11px;right:11px;height:2px;border-radius:2px;background:currentColor;transition:transform .2s ease,opacity .2s ease}' +
    '.nav-burger span:nth-child(1){top:14px}.nav-burger span:nth-child(2){top:19px}.nav-burger span:nth-child(3){top:24px}' +
    'nav.menu-open .nav-burger span:nth-child(1){transform:translateY(5px) rotate(45deg)}' +
    'nav.menu-open .nav-burger span:nth-child(2){opacity:0}' +
    'nav.menu-open .nav-burger span:nth-child(3){transform:translateY(-5px) rotate(-45deg)}' +
    '@media (max-width:900px){' +
      '.nav-burger{display:block}' +
      /* the menu scrolls inside itself; --nav-top is set in size() */
      'html nav.menu-open .nav-links{display:flex!important;position:absolute;top:calc(100% + 8px);left:12px;right:12px;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;' +
        'box-sizing:border-box;margin:0;padding:8px;background:#fff;border:0;border-radius:16px;box-shadow:0 24px 48px -16px rgba(13,29,21,.35);' +
        'max-height:calc(100vh - var(--nav-top,74px) - 12px);max-height:calc(100dvh - var(--nav-top,74px) - 12px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}' +
      'nav.menu-open .nav-links li{flex-shrink:0}' +
      'nav.menu-open .nav-links li+li{border-top:1px solid #EEF1EC}' +
      'nav.menu-open .nav-links>li>a{display:flex;align-items:center;min-height:54px;padding:0 14px;font-size:17px;font-weight:600;letter-spacing:-.01em;color:#111312}' +
      '.nav-shade{position:fixed;inset:0;z-index:59;background:rgba(13,29,21,.38);touch-action:none}' +
      'html.nav-open .wa-float,html.nav-open #gm-consent{display:none!important}' +
    '}' +
    '@media (min-width:901px){.nav-shade{display:none}}' +
    '@media (max-width:900px){.nav-inner>.nav-lang{margin-left:auto}}';
  document.head.appendChild(css);

  if (!links.id) links.id = 'nav-links';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-burger';
  btn.setAttribute('aria-controls', links.id);
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-label', label.open);
  btn.innerHTML = '<span></span><span></span><span></span>';
  inner.appendChild(btn);

  var shade = document.createElement('div');
  shade.className = 'nav-shade';
  shade.setAttribute('aria-hidden', 'true');

  /* Accordions: on small screens a button replaces the group link. The overview page stays
     reachable through the "All ..." link inside the group. One group is open at a time. */
  var groups = [].slice.call(links.querySelectorAll('.nav-dd'));
  function fold(dd, open) {
    dd.classList.toggle('is-open', open);
    dd.querySelector('.nav-acc').setAttribute('aria-expanded', String(open));
  }
  groups.forEach(function (dd, i) {
    var title = dd.querySelector('.nav-dd-t');
    var mega = dd.querySelector('.nav-mega');
    mega.id = mega.id || 'nav-group-' + i;
    var acc = document.createElement('button');
    acc.type = 'button';
    acc.className = 'nav-acc';
    acc.textContent = title.textContent;
    acc.setAttribute('aria-expanded', 'false');
    acc.setAttribute('aria-controls', mega.id);
    acc.addEventListener('click', function () {
      var open = !dd.classList.contains('is-open');
      groups.forEach(function (other) { fold(other, other === dd && open); });
      if (!open) return;
      /* keep the tapped title in view when a long group above it has just closed */
      var top = acc.getBoundingClientRect().top - links.getBoundingClientRect().top;
      if (top < 0) links.scrollTop += top - 8;
    });
    title.insertAdjacentElement('afterend', acc);
  });

  function size() { links.style.setProperty('--nav-top', Math.round(inner.getBoundingClientRect().bottom + 8) + 'px'); }
  function set(open) {
    if (open === nav.classList.contains('menu-open')) return;
    nav.classList.toggle('menu-open', open);
    document.documentElement.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? label.close : label.open);
    if (open) { size(); links.scrollTop = 0; document.body.appendChild(shade); }
    else { groups.forEach(function (dd) { fold(dd, false); }); shade.remove(); }
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('menu-open')); });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('menu-open')) { set(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) set(false); else if (nav.classList.contains('menu-open')) size(); });
})();
