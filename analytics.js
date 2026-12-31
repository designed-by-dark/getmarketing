/*
 * GetMarketing — consent-gated web analytics
 * Loads Google Tag Manager, Google Analytics 4 + Amplitude (EU data residency)
 * only AFTER the visitor grants consent. Included on every page via:
 *   <script defer src="/analytics.js"></script>
 *
 * Funnel events emitted here (acquisition part of the funnel):
 *   - "Landing Page Viewed"  (on every page load, once consented)
 *   - "Signup Started"       (on click of any app.getmarketing.team CTA; GA4: analysis_start)
 *   - "Enterprise Enquiry Submitted" (enquiry form, sent from site.js; GA4: generate_lead)
 * Signup Completed / Onboarding * / Dashboard * live in the app
 * (app.getmarketing.team) and must be instrumented there, reusing the same
 * Amplitude project so the shared deviceId connects anonymous and known users.
 */
(function () {
  'use strict';

  // ---- Configuration -------------------------------------------------------
  // Amplitude → Settings → Projects → "default" → API Key (client-side, public):
  var AMPLITUDE_API_KEY = '76d34022534107357a0a7cef0d6030a9';
  var GA_MEASUREMENT_ID = 'G-T7EBFEM00R';
  var GTM_CONTAINER_ID  = 'GTM-P249JD36'; // same container as the blog
  var COOKIE_DOMAIN     = '.getmarketing.team'; // share identity across www + app subdomains
  var CONSENT_KEY       = 'gm_analytics_consent'; // localStorage: 'granted' | 'denied'
  var AMPLITUDE_SDK     = 'https://cdn.jsdelivr.net/npm/@amplitude/analytics-browser@2/lib/scripts/amplitude-min.umd.js';
  var LEADFEEDER_ID     = 'YEgkB8lJ5W14ep3Z'; // Leadfeeder / Dealfront website-visitor tracker

  // ---- Consent storage (defensive: private mode / blocked storage) ---------
  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
  }

  // ---- Google Analytics 4 (loaded only after consent) ----------------------
  function loadGA() {
    if (!GA_MEASUREMENT_ID || window.__gmGaLoaded) return;
    window.__gmGaLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  }

  // ---- Google Tag Manager (loaded only after consent) ----------------------
  // Same snippet as Google's install guide, injected from here so it reaches
  // every page that loads analytics.js. Skipped if the container is already
  // on the page (e.g. hard-coded by another template), so it never loads twice.
  function gtmAlreadyPresent() {
    if (window.google_tag_manager && window.google_tag_manager[GTM_CONTAINER_ID]) return true;
    return !!document.querySelector('script[src*="googletagmanager.com/gtm.js?id=' + GTM_CONTAINER_ID + '"]');
  }

  function loadGTM() {
    if (!GTM_CONTAINER_ID || window.__gmGtmLoaded || gtmAlreadyPresent()) return;
    window.__gmGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var first = document.getElementsByTagName('script')[0];
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_CONTAINER_ID;
    first.parentNode.insertBefore(s, first);
  }

  // ---- Amplitude (EU data residency, loaded only after consent) ------------
  function loadAmplitude() {
    if (window.__gmAmpLoaded) return;
    window.__gmAmpLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = AMPLITUDE_SDK;
    s.onload = initAmplitude;
    document.head.appendChild(s);
  }

  function initAmplitude() {
    if (!window.amplitude || typeof window.amplitude.init !== 'function') return;
    if (!AMPLITUDE_API_KEY || AMPLITUDE_API_KEY.indexOf('REPLACE_WITH') === 0) {
      console.warn('[analytics] Amplitude API key is not set — skipping Amplitude init.');
      return;
    }
    window.amplitude.init(AMPLITUDE_API_KEY, {
      serverZone: 'EU',                          // REQUIRED for EU data residency (Frankfurt)
      identityStorage: 'cookie',                 // cookie (not localStorage) so deviceId can be shared…
      cookieOptions: { domain: COOKIE_DOMAIN },  // …across getmarketing.team and app.getmarketing.team
      autocapture: {
        attribution: true,        // referral / UTM context
        sessions: true,
        pageViews: false,         // we emit our own "Landing Page Viewed"
        formInteractions: false,
        fileDownloads: false,
        elementInteractions: false
      }
    });
    trackLandingPageView();
  }

  // ---- Leadfeeder / Dealfront (loaded only after consent) ------------------
  function loadLeadfeeder() {
    if (!LEADFEEDER_ID || window.__gmLfLoaded) return;
    window.__gmLfLoaded = true;
    window.ldfdr = window.ldfdr || function () {
      (ldfdr._q = ldfdr._q || []).push([].slice.call(arguments));
    };
    var first = document.getElementsByTagName('script')[0];
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://sc.lfeeder.com/lftracker_v1_' + LEADFEEDER_ID + '.js';
    first.parentNode.insertBefore(s, first);
  }

  // ---- Funnel events -------------------------------------------------------
  function trackLandingPageView() {
    if (!window.amplitude) return;
    window.amplitude.track('Landing Page Viewed', {
      page_path: location.pathname,
      page_title: document.title,
      referrer: document.referrer || undefined
    });
  }

  function wireSignupLinks() {
    if (window.__gmLinksWired) return; // the banner can be reopened, count each click once
    window.__gmLinksWired = true;
    var links = document.querySelectorAll('a[href*="app.getmarketing.team"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function (ev) {
        var el = ev.currentTarget;
        if (window.gtag) {
          window.gtag('event', 'analysis_start', {
            cta_text: (el.textContent || '').trim().slice(0, 80),
            page: location.pathname
          });
        }
        if (!window.amplitude) return;
        window.amplitude.track('Signup Started', {
          cta_text: (el.textContent || '').trim().slice(0, 80),
          cta_href: el.getAttribute('href'),
          page_path: location.pathname
        });
        // Flush before the browser navigates away to the app.
        if (typeof window.amplitude.flush === 'function') window.amplitude.flush();
      });
    }
  }

  function wireAskAiLinks() {
    var links = document.querySelectorAll('a[href*="chatgpt.com"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        if (!window.amplitude) return;
        window.amplitude.track('Ask AI Clicked', { ai: 'chatgpt', page_path: location.pathname });
      });
    }
  }

  // Only the live site counts. Local previews (localhost, 127.0.0.1) and the
  // raw server address must not send data, or tests end up in the reports.
  function isLiveHost() {
    var host = (location.hostname || '').toLowerCase();
    return host === 'getmarketing.team' || /\.getmarketing\.team$/.test(host);
  }

  // ---- This visit (only after consent) -------------------------------------
  // Kept in sessionStorage, so it ends with the browser tab. Sent along with an
  // Enterprise enquiry (site.js), and source/medium/campaign are added to links to
  // the app (tagAppLink), to show how the visitor found us.
  var VISIT_KEY = 'gm_visit';
  // Set when the visitor accepts the banner that mentions this. Older consents do not cover it.
  // '1' = the banner named enquiries only, '2' = enquiries and sign-ups in the app.
  var VISIT_CONSENT_KEY = 'gm_visit_consent';

  function visitAllowed() {
    try { return getConsent() === 'granted' && /^[12]$/.test(localStorage.getItem(VISIT_CONSENT_KEY) || ''); } catch (e) { return false; }
  }

  function signupSourceAllowed() {
    try { return getConsent() === 'granted' && localStorage.getItem(VISIT_CONSENT_KEY) === '2'; } catch (e) { return false; }
  }

  function readVisit() {
    try { return JSON.parse(sessionStorage.getItem(VISIT_KEY)); } catch (e) { return null; }
  }

  function recordVisit() {
    if (!visitAllowed()) return;
    var v = readVisit();
    if (!v || !Array.isArray(v.pages)) {
      var ref = '', q = new URLSearchParams(location.search), utm = [];
      try {
        var r = new URL(document.referrer);
        if (!/(^|\.)getmarketing\.team$/.test(r.hostname)) ref = r.hostname + (r.pathname === '/' ? '' : r.pathname);
      } catch (e) {}
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'ref'].forEach(function (k) {
        if (q.get(k)) utm.push(k.replace('utm_', '') + '=' + q.get(k).slice(0, 80));
      });
      if (q.get('gclid')) utm.push('Google Ads');
      if (q.get('fbclid')) utm.push('Facebook/Instagram');
      if (q.get('li_fat_id')) utm.push('LinkedIn Ads');
      if (q.get('msclkid')) utm.push('Microsoft Ads');
      var link = {};
      ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) {
        var value = (q.get(k) || '').trim();
        if (value && !/@|%40/.test(value)) link[k] = value.slice(0, 80); // never pass on an e-mail address
      });
      v = { ref: ref.slice(0, 200), campaign: utm.join(', ').slice(0, 480), utm: link, start: Date.now(), pages: [] };
    }
    if (v.pages[v.pages.length - 1] !== location.pathname) v.pages.push(location.pathname);
    if (v.pages.length > 20) v.pages.splice(1, 1); // keep the entry page and the latest ones
    try { sessionStorage.setItem(VISIT_KEY, JSON.stringify(v)); } catch (e) {}
  }

  // Flat text fields for the enquiry email, or null without consent.
  window.gmVisit = function () {
    var v = visitAllowed() ? readVisit() : null;
    if (!v || !Array.isArray(v.pages)) return null;
    return {
      source: v.ref || '',
      campaign: v.campaign || '',
      landing: v.pages[0] || '',
      pages: v.pages.join(' > ').slice(0, 1500),
      minutes: String(Math.max(1, Math.round((Date.now() - v.start) / 60000))),
      device: (window.matchMedia('(max-width: 760px)').matches ? 'Handy' : 'Desktop/Tablet') + ', ' + (navigator.language || '')
    };
  };

  // ---- Source of a sign-up: links to the app (only after consent) -----------
  // The utm values of this visit, else the host of the website the visitor came from.
  function signupSource() {
    var v = signupSourceAllowed() ? readVisit() : null;
    if (!v) return null;
    var out = {}, utm = v.utm || {}, host = (v.ref || '').split('/')[0];
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (k) { if (utm[k]) out[k] = utm[k]; });
    if (!out.utm_source && host) out.utm_source = host;
    return out;
  }

  function tagAppLink(ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!el || el.protocol !== 'https:' || el.hostname !== 'app.getmarketing.team') return;
    var source = signupSource();
    if (!source || !Object.keys(source).length) return;
    var before = el.getAttribute('href'), url = new URL(el.href);
    if (/[?&]utm_/.test(url.search)) return; // the link names its own source
    Object.keys(source).forEach(function (k) { url.searchParams.set(k, source[k]); });
    el.setAttribute('href', url.href);
    // Only this click carries the source: consent may be withdrawn before the next one.
    setTimeout(function () { el.setAttribute('href', before); }, 0);
  }
  // On document, so links added later by a script (demo.js) are covered too.
  document.addEventListener('click', tagAppLink);
  document.addEventListener('auxclick', tagAppLink); // middle click: new tab

  function enableAnalytics() {
    if (!isLiveHost()) return;
    recordVisit();
    loadGTM();
    loadGA();
    loadAmplitude();   // trackLandingPageView() runs after Amplitude finishes init
    loadLeadfeeder();
    wireSignupLinks();
    wireAskAiLinks();
  }

  // ---- Consent banner ------------------------------------------------------
  function showBanner() {
    if (document.getElementById('gm-consent')) return;

    var style = document.createElement('style');
    style.textContent =
      '#gm-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;' +
      'max-width:560px;margin:0 auto;background:#1B4332;color:#fff;border-radius:14px;' +
      'box-shadow:0 12px 40px rgba(0,0,0,.28);padding:20px 22px;box-sizing:border-box;' +
      'font-family:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;}' +
      '#gm-consent p{margin:0 0 14px;font-size:14px;line-height:1.55;color:#E7F3EC;}' +
      '#gm-consent a{color:#fff;text-decoration:underline;}' +
      '#gm-consent .gm-row{display:flex;gap:10px;flex-wrap:wrap;}' +
      '#gm-consent button{flex:1 1 140px;cursor:pointer;border:0;border-radius:9px;' +
      'padding:11px 16px;font-size:14px;font-weight:600;font-family:inherit;}' +
      '#gm-consent .gm-accept{background:#52B788;color:#0A0A0A;}' +
      '#gm-consent .gm-accept:hover{background:#63c79a;}' +
      '#gm-consent .gm-decline{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.45);}' +
      '#gm-consent .gm-decline:hover{border-color:#fff;}';
    document.head.appendChild(style);

    var isDe = (document.documentElement.lang || 'en').toLowerCase().indexOf('de') === 0;
    var privacyHref = isDe ? '/de/datenschutz/' : '/privacy/';

    var wrap = document.createElement('div');
    wrap.id = 'gm-consent';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-label', isDe ? 'Cookie-Einwilligung' : 'Cookie consent');
    wrap.innerHTML =
      '<p>' +
      (isDe
        ? 'Wir nutzen Analyse- und Tracking-Tools (Google Tag Manager, Google Analytics, Amplitude, Leadfeeder), um unsere Website zu verbessern – nur mit Ihrer Einwilligung. Wenn Sie uns eine Anfrage senden, sehen wir dann auch, wie Sie zu uns gefunden und welche Seiten Sie besucht haben. Wenn Sie sich registrieren, sehen wir, wie Sie zu uns gefunden haben. Mehr in unserer <a href="' + privacyHref + '">Datenschutzerklärung</a>.'
        : 'We use analytics and tracking tools (Google Tag Manager, Google Analytics, Amplitude, Leadfeeder) to improve our website – only with your consent. If you send us an enquiry, we then also see how you found us and which pages you visited. If you sign up, we see how you found us. See our <a href="' + privacyHref + '">privacy policy</a>.') +
      '</p><div class="gm-row">' +
      '<button class="gm-accept" type="button">' + (isDe ? 'Akzeptieren' : 'Accept') + '</button>' +
      '<button class="gm-decline" type="button">' + (isDe ? 'Ablehnen' : 'Decline') + '</button>' +
      '</div>';
    document.body.appendChild(wrap);

    wrap.querySelector('.gm-accept').addEventListener('click', function () {
      setConsent('granted');
      try { localStorage.setItem(VISIT_CONSENT_KEY, '2'); } catch (e) {}
      wrap.parentNode && wrap.parentNode.removeChild(wrap);
      enableAnalytics();
    });
    wrap.querySelector('.gm-decline').addEventListener('click', function () {
      setConsent('denied');
      try { sessionStorage.removeItem(VISIT_KEY); localStorage.removeItem(VISIT_CONSENT_KEY); } catch (e) {}
      wrap.parentNode && wrap.parentNode.removeChild(wrap);
    });
  }

  // ---- Boot ----------------------------------------------------------------
  function boot() {
    var consent = getConsent();
    if (consent === 'granted') enableAnalytics();
    else if (consent === 'denied') { /* visitor declined — no tracking */ }
    else showBanner();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  // Let a footer link re-open the consent banner: onclick="gmOpenConsent();return false"
  window.gmOpenConsent = showBanner;
})();
