/* Guided click-through demo for /demo/ and /de/demo/, with GetMarketing itself as the example company.
   Search volumes are real: DE = DataForSEO, Germany; EN = Google Ads via DataForSEO, United States; fetched 31 Dec 2026.
   Results view uses the published Lovelaice case study. Everything else shows how the product works. */
(function () {
  'use strict';
  var de = document.documentElement.lang === 'de', t = function (en, d) { return de ? d : en; };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var SIGNUP = 'https://app.getmarketing.team/registrieren', nf = function (n) { return n.toLocaleString(de ? 'de-DE' : 'en-US'); };
  var main = $('.main'), coach = $('.coach');
  var st = { scanned: 0, kw: 0, plan: [0, 0, 0], art: 0, post: 0, posts: [0, 0, 0], shorter: [0, 0, 0], undo: [0, 0, 0] };

  var KW = de ? [['content marketing', 12100, 'Große Nachfrage, aber sehr breit. Wer das sucht, will oft nur lesen. Kommt später dran.'],
    ['marketing agentur', 2900, 'Wer das sucht, will Arbeit abgeben. Dafür entsteht eine eigene Seite mit Preisen und Ablauf.'],
    ['marketingstrategie', 1300, 'Viele suchen hier nur eine Definition. Reicht für einen Abschnitt in einem Ratgeber.'],
    ['ki marketing', 320, 'Kleineres Volumen, dafür genau das Angebot. Hier lohnt sich ein ausführlicher Ratgeber zuerst.'],
    ['linkedin karussell', 140, 'Passt gut als Post, weil das Ergebnis direkt zu sehen ist.'],
    ['marketingplan erstellen', 90, 'Wenige Suchen mit klarer Absicht. Führt direkt zur kostenlosen Analyse.']]
    : [['ai seo', 6600, 'High demand and a close match to the product. Gets a full guide.'],
    ['ai marketing', 4400, 'Broad topic. Becomes the main page that links to every guide.'],
    ['ai marketing tools', 2900, 'People here compare options. A comparison page fits better than a blog post.'],
    ['ai marketing agency', 2400, 'Whoever searches this wants to hand work over. That earns its own page with prices and process.'],
    ['seo automation', 1600, 'Fewer searches with a clear problem behind them. A good first guide.'],
    ['linkedin carousel', 1300, 'Works well as a post, because people see the result right away.']];
  var PRIO = [[t('Get found for AI marketing', 'Bei KI-Marketing gefunden werden'), t('Guides and pages for the searches with buying intent.', 'Ratgeber und Seiten für Suchen mit Kaufabsicht.')],
    [t('Turn visitors into sign-ups', 'Aus Besuchern Anmeldungen machen'), t('Clearer titles, shorter paths and one next step per page.', 'Klarere Titel, kürzere Wege und ein nächster Schritt pro Seite.')],
    [t('Build trust on LinkedIn', 'Auf LinkedIn Vertrauen aufbauen'), t('Two posts a week that match the topics on the website.', 'Zwei Posts pro Woche, passend zu den Themen der Website.')]];
  var G = t('Automate SEO', 'SEO automatisieren');
  var WK = [[t('Guide: ', 'Ratgeber: ') + G, t('Post: Plenty of clicks', 'Post: Viele Klicks')], [t('Page: AI marketing agency', 'Seite: KI-Marketing-Agentur'), t('Post: What does an approval take?', 'Post: Wie lange dauert eine Freigabe?')],
    [t('Guide: AI marketing', 'Ratgeber: Marketing-KI'), t('Post: One topic, three formats', 'Post: Ein Thema, drei Formate')], [t('Update older guides', 'Ältere Ratgeber aktualisieren'), t('Post: What we learned this month', 'Post: Was wir gelernt haben')]];
  var c = de ? 'de' : 'en';
  var POSTS = [
    { n: 'GetMarketing', logo: '/logo.jpg', img: ['band/karussell-' + c + '-1', 'band/karussell-' + c + '-3', 'band/karussell-' + c + '-5'],
      a: de ? ['Deine Website bekommt Klicks, aber kaum jemand meldet sich?', 'Meistens liegt es an einem von drei Punkten. Die Besucher suchen etwas anderes. Preis und Ablauf fehlen. Oder der Kontakt ist zu gut versteckt.', 'Öffne deine wichtigste Seite und prüfe, ob ein Fremder in zehn Sekunden versteht, was du anbietest und was als Nächstes passiert.']
        : ['Your website gets clicks, but hardly anyone gets in touch?', 'It is usually one of three things. Visitors want something else. Price and process are missing. Or your contact details are too hard to find.', 'Open your most important page and check whether a stranger understands within ten seconds what you offer and what happens next.'],
      b: de ? ['Viele Klicks und kaum Anfragen? Prüfe drei Dinge: Passen die Besucher, stehen Preis und Ablauf auf der Seite, und findet man deinen Kontakt sofort?'] : ['Plenty of clicks and few enquiries? Check three things: are these the right visitors, are price and process on the page, and is your contact easy to find?'] },
    { n: 'Lovelaice', logo: '', img: [1, 2, 3, 4, 5, 6].map(function (i) { return 'karussell-lovelaice-' + i; }), en: 1,
      a: ['We tested which AI model makes the best judge. The most expensive one came last on every measure.', 'Our best judge costs $0.009 per verdict. With the same prompt, results ran from 50% to 76%, depending on the model.', 'So test the pair of prompt and model on your own data before you pick.'],
      b: ['The most expensive AI model was our worst judge. The best one costs $0.009 per verdict. Test prompt and model together before you pick.'] },
    { n: 'Mad Money Club', logo: '', img: ['band/post-mad-money-club'],
      a: de ? ['Quitters Day? Not us.', 'Die meisten Vorsätze sind im Januar schon wieder vergessen. Wir bleiben an unseren Finanzen dran, gemeinsam in Berlin.', 'Kommst du dazu?'] : ['Quitters Day? Not us.', 'Most resolutions are forgotten before January ends. We are sticking with our finances, together in Berlin.', 'Are you coming?'],
      b: de ? ['Quitters Day? Not us. Wir bleiben an unseren Finanzen dran, gemeinsam in Berlin. Kommst du dazu?'] : ['Quitters Day? Not us. We are sticking with our finances, together in Berlin. Are you coming?'] }];
  var CH = [[t('Page title', 'Seitentitel'), 'Home | GetMarketing', t('AI marketing team for small companies', 'KI-Marketingteam für kleine Unternehmen')],
    [t('Description on Google', 'Beschreibung bei Google'), t('empty', 'leer'), t('Your marketing gets planned, written and measured. You only approve.', 'Dein Marketing wird geplant, geschrieben und gemessen. Du gibst nur frei.')],
    [t('Broken link', 'Defekter Link'), t('Page not found', 'Seite nicht gefunden'), t('Redirects to the matching guide', 'Leitet zum passenden Ratgeber weiter')]];

  function acts(ok, okText, id, alt) {
    return ok ? '<p class="done" role="status">✓ ' + okText + '</p>' : '<div class="act"><button class="btn" data-a="' + id + '">' + t('Approve', 'Freigeben') + '</button>' + (alt || '') + '</div>';
  }
  var V = {
    start: [t('Website', 'Website'), function () {
      return '<div class="card url" id="d-url"><h2>' + t('Which website is it about?', 'Um welche Website geht es?') + '</h2><p>' + t('In this demo we use our own.', 'In dieser Demo nehmen wir unsere eigene.') + '</p><div class="url-f"><span>getmarketing.team</span><button class="btn" data-a="scan">' + t('Analyse', 'Analysieren') + '</button></div>' +
        (st.scanned ? '<ul class="scan"><li><div><b>' + t('Website read', 'Website gelesen') + '</b><span>' + t('84 pages in English and German', '84 Seiten auf Deutsch und Englisch') + '</span></div></li><li><div><b>' + t('Brand recognised', 'Marke erkannt') + '</b><span>' + t('Colours, font and tone', 'Farben, Schrift und Tonfall') + '<span class="sw"><i style="background:#0D1D15"></i><i style="background:#1B4332"></i><i style="background:#C6F25A"></i><i style="background:#F6F3EC"></i></span></span></div></li><li><div><b>' + t('Search demand checked', 'Nachfrage geprüft') + '</b><span>' + t('What people really type into Google', 'Was Menschen wirklich bei Google eingeben') + '</span></div></li><li><div><b>' + t('Competitors compared', 'Wettbewerber verglichen') + '</b><span>' + t('Topics they leave open', 'Themen, die sie offen lassen') + '</span></div></li></ul>' : '') + '</div>';
    }],
    research: [t('Research', 'Recherche'), function () {
      var m = Math.sqrt(KW[0][1]);
      return '<h2>' + t('What your customers search for', 'Wonach deine Kunden suchen') + '</h2><div class="card kw" id="d-kw">' + KW.map(function (k, i) { return '<button data-a="kw" data-i="' + i + '" aria-pressed="' + (st.kw === i) + '">' + k[0] + '<i style="width:' + Math.round(Math.sqrt(k[1]) / m * 100) + '%"></i><span>' + nf(k[1]) + '</span></button>'; }).join('') +
        '</div><p class="src">' + t('Monthly Google searches in the US. We use real data from DataForSEO.', 'Google-Suchen pro Monat in Deutschland. Wir nutzen echte Daten von DataForSEO.') + '</p><div class="card why" id="d-why" aria-live="polite"><b>' + KW[st.kw][0] + '</b><p>' + KW[st.kw][2] + '</p></div>';
    }],
    plan: [t('Marketing plan', 'Marketingplan'), function () {
      return '<h2>' + t('Your next four weeks', 'Deine nächsten vier Wochen') + '</h2><div class="pr" id="d-pr">' + PRIO.map(function (p, i) { return '<div class="card' + (st.plan[i] ? ' ok' : '') + '"><b>' + p[0] + '</b><p>' + p[1] + '</p>' + (st.plan[i] ? '<span class="pill go" style="align-self:flex-start;margin-top:auto">✓ ' + t('Confirmed', 'Bestätigt') + '</span>' : '<button class="btn alt" data-a="plan" data-i="' + i + '">' + t('Fits', 'Passt') + '</button>') + '</div>'; }).join('') +
        '</div><div class="wk" id="d-wk">' + WK.map(function (w, i) { return '<div class="card"><b>' + t('Week ', 'Woche ') + (i + 1) + '</b><ul>' + w.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>';
    }],
    article: [t('Articles', 'Artikel'), function () {
      return '<h2>' + t('Ready for your approval', 'Bereit für deine Freigabe') + '</h2><div class="art"><div class="card art-i"><img src="/img/product/kachel-ratgeber-' + c + '-anfang.webp" width="800" height="1000" alt="' + t('Guide “Automate SEO” on getmarketing.team', 'Ratgeber „SEO automatisieren“ auf getmarketing.team') + '"></div><div class="card chk" id="d-ok"><b>' + t('Checked before you see it', 'Geprüft, bevor du ihn siehst') + '</b><ul><li>' + t('Facts and sources', 'Fakten und Quellen') + '</li><li>' + t('Sounds like your brand', 'Klingt nach deiner Marke') + '</li><li>' + t('Built for Google and AI answers', 'Gebaut für Google und KI-Antworten') + '</li><li>' + t('Links to matching pages', 'Links zu passenden Seiten') + '</li></ul>' +
        acts(st.art, t('Approved, goes live on Tuesday', 'Freigegeben, geht Dienstag online'), 'art') + '</div></div>';
    }],
    social: ['Social Media', function () {
      var p = POSTS[st.post], i = st.post;
      return '<h2>' + t('Posts with text and visual', 'Posts mit Text und Bild') + '</h2><div class="tabs" id="d-tabs">' + POSTS.map(function (q, k) { return '<button data-a="post" data-i="' + k + '" aria-pressed="' + (k === i) + '">' + q.n + '</button>'; }).join('') + '</div><div class="card post" id="d-post"><div><div class="post-h">' + (p.logo ? '<img src="' + p.logo + '" width="34" height="34" alt="">' : '') + p.n + '</div><div class="post-x' + (st.shorter[i] ? ' new' : '') + '"' + (p.en ? ' lang="en"' : '') + '>' + (st.shorter[i] ? p.b : p.a).map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div>' +
        acts(st.posts[i], t('Approved and scheduled', 'Freigegeben und eingeplant'), 'okpost', st.shorter[i] ? '' : '<button class="btn alt" data-a="short">' + t('“Make it shorter”', '„Mach es kürzer“') + '</button>') + '</div><div class="sl-w"><div class="sl">' + p.img.map(function (x, k) { return '<img src="/img/product/' + x + '.webp" width="400" height="500" alt="' + p.n + ' ' + (k + 1) + '">'; }).join('') + '</div>' + (p.img.length > 1 ? '<div class="sl-n"><button data-a="sl" data-i="-1" aria-label="' + t('Previous slide', 'Vorherige Folie') + '">←</button><button data-a="sl" data-i="1" aria-label="' + t('Next slide', 'Nächste Folie') + '">→</button></div>' : '') + '</div></div>';
    }],
    site: [t('Website fixes', 'Website-Fixes'), function () {
      return '<h2>' + t('Repaired on your website', 'Auf deiner Website repariert') + '</h2><div class="card ch" id="d-ch">' + CH.map(function (x, i) { return '<div class="ch-r' + (st.undo[i] ? ' un' : '') + '"><span>' + x[0] + '</span><div><s>' + x[1] + '</s><b>' + x[2] + '</b></div><button class="btn alt" data-a="undo" data-i="' + i + '">' + (st.undo[i] ? t('Apply again', 'Wieder anwenden') : t('Undo', 'Rückgängig')) + '</button></div>'; }).join('') + '</div>';
    }],
    calendar: [t('Calendar', 'Kalender'), function () {
      var D = t('Mon Tue Wed Thu Fri', 'Mo Di Mi Do Fr').split(' '), L = t('Planned', 'Geplant'), ok = t('✓ Approved', '✓ Freigegeben'), A = t('Guide', 'Ratgeber'), P = 'LinkedIn', W = t('Waits for you', 'Wartet auf dich');
      var cell = { 1: [A, G, st.art ? ok : W, st.art], 3: [P, t('Plenty of clicks', 'Viele Klicks'), st.posts[0] ? ok : W, st.posts[0]], 6: [t('Page', 'Seite'), t('AI marketing agency', 'KI-Marketing-Agentur'), L], 8: [P, t('What does an approval take?', 'Wie lange dauert eine Freigabe?'), L], 11: [A, t('AI marketing', 'Marketing-KI'), L], 13: [P, t('One topic, three formats', 'Ein Thema, drei Formate'), L], 16: ['Update', t('Older guides', 'Ältere Ratgeber'), L], 18: [P, t('What we learned this month', 'Was wir gelernt haben'), L] };
      var h = ''; for (var i = 0; i < 20; i++) { var x = cell[i]; h += x ? '<div class="f' + (x[3] ? ' live' : '') + '"><span class="pill">' + x[0] + '</span><br>' + x[1] + '<small>' + x[2] + '</small></div>' : '<div></div>'; }
      return '<h2>' + t('Your month at a glance', 'Dein Monat auf einen Blick') + '</h2><div class="cal" id="d-cal">' + D.map(function (d) { return '<b>' + d + '</b>'; }).join('') + h + '</div>';
    }],
    results: [t('Results', 'Ergebnisse'), function () {
      return '<h2>' + t('Lovelaice after two months', 'Lovelaice nach zwei Monaten') + '</h2><div class="k" id="d-k"><div class="card"><b>' + t('+105%', '+105&nbsp;%') + '</b>' + t('Non-brand clicks', 'Klicks ohne Markennamen') + '</div><div class="card"><b>' + t('+254%', '+254&nbsp;%') + '</b>' + t('Visibility on Google', 'Sichtbarkeit bei Google') + '</div><div class="card"><b>' + t('+27%', '+27&nbsp;%') + '</b>' + t('Clicks overall', 'Klicks insgesamt') + '</div></div><div class="card rate" id="d-rate"><div><b>' + t('New glossary page', 'Neue Glossarseite') + '</b><span>' + t('On page one for around 20 searches after 16 days', 'Nach 16 Tagen für rund 20 Suchen auf Seite eins') + '</span><span class="pill go">' + t('Working', 'Läuft') + '</span></div><div><b>' + t('Pages that rank but get no clicks', 'Seiten mit Rankings, aber ohne Klicks') + '</b><span>' + t('Getting new titles and openings', 'Bekommen neue Titel und Einstiege') + '</span><span class="pill">' + t('In progress', 'In Arbeit') + '</span></div><div><b>' + t('Mentions in ChatGPT', 'Erwähnungen in ChatGPT') + '</b><span>' + t('Google’s AI overview already names Lovelaice, ChatGPT does not yet', 'Googles KI-Übersicht nennt Lovelaice schon, ChatGPT noch nicht') + '</span><span class="pill wait">' + t('Up next', 'Als Nächstes') + '</span></div></div>';
    }],
    end: [null, function () {
      return '<div class="fin"><h2>' + t('Now with your website', 'Jetzt mit deiner Website') + '</h2><p>' + t('Enter your address and see what people search for in your market. Your marketing plan is free and takes about ten minutes.', 'Trag deine Adresse ein und sieh, wonach in deinem Markt gesucht wird. Dein Marketingplan ist kostenlos und dauert etwa zehn Minuten.') + '</p><a class="cta" href="' + SIGNUP + '">' + t('Analyse my website for free', 'Website kostenlos analysieren') + '</a><button data-a="again">' + t('Start the demo again', 'Demo noch mal starten') + '</button></div>';
    }]
  };
  /* [view, target, title, text, optional task, optional check that the task is done] */
  var T = [
    ['start', '#d-url', t('It starts with your website', 'Es beginnt mit deiner Website'), t('You enter your address and nothing else. GetMarketing reads your pages, your market and your competitors.', 'Du gibst nur deine Adresse ein. GetMarketing liest deine Seiten, deinen Markt und deine Wettbewerber.'), t('Click “Analyse”', 'Klick auf „Analysieren“'), function () { return st.scanned; }],
    ['research', '#d-kw', t('Here you see what people search for', 'Hier siehst du, wonach gesucht wird'), t('The longer the bar, the more people type it into Google. Your topics come from this list.', 'Je länger der Balken, desto mehr Menschen geben es bei Google ein. Aus dieser Liste kommen deine Themen.'), t('Click a search term', 'Klick auf einen Suchbegriff')],
    ['research', '#d-why', t('And here is what we make of it', 'Und hier, was wir daraus machen'), t('A big number alone is no reason to write something. For each term you can read whether it is worth it for you.', 'Eine große Zahl allein ist noch kein Grund, etwas zu schreiben. Zu jedem Begriff liest du, ob er sich für dich lohnt.')],
    ['plan', '#d-pr', t('Your plan has three priorities', 'Dein Plan hat drei Schwerpunkte'), t('You confirm what fits your business. Everything that gets written later serves one of these three.', 'Du bestätigst, was zu deinem Geschäft passt. Alles, was später entsteht, zahlt auf einen davon ein.'), t('Confirm a priority with “Fits”', 'Bestätige einen Schwerpunkt mit „Passt“'), function () { return st.plan.some(Boolean); }],
    ['plan', '#d-wk', t('Four weeks, already filled', 'Vier Wochen, schon gefüllt'), t('Guides, pages and posts are spread over the month. The question of what to post on Monday is answered.', 'Ratgeber, Seiten und Posts sind über den Monat verteilt. Die Frage, was am Montag gepostet wird, ist damit beantwortet.')],
    ['article', '#d-ok', t('A finished article, waiting for you', 'Ein fertiger Artikel, der auf dich wartet'), t('This is a guide from our own website. After your approval it goes live on WordPress, Shopify or TYPO3.', 'Du siehst hier einen Ratgeber von unserer eigenen Website. Nach deiner Freigabe geht er auf WordPress, Shopify oder TYPO3 online.'), t('Click “Approve”', 'Klick auf „Freigeben“'), function () { return st.art; }],
    ['social', '#d-post', t('Posts come with text and visual', 'Posts kommen mit Text und Bild'), t('Something bothers you? Say it in plain words and the post gets rewritten.', 'Dich stört etwas? Sag es in normalen Worten, dann wird der Post neu geschrieben.'), t('Try “Make it shorter”', 'Probier „Mach es kürzer“ aus'), function () { return st.shorter.some(Boolean) || st.posts.some(Boolean); }],
    ['social', '#d-tabs', t('Every brand looks like itself', 'Jede Marke sieht nach sich selbst aus'), t('Colours, fonts and image style come from the website. Compare the three brands.', 'Farben, Schriften und Bildstil kommen von der Website. Vergleiche die drei Marken.'), t('Switch to another brand', 'Wechsle zu einer anderen Marke'), function () { return st.post; }],
    ['site', '#d-ch', t('Errors on your website get fixed', 'Fehler auf deiner Website werden behoben'), t('You see before and after for each change. If you don’t like one, you undo it.', 'Du siehst zu jeder Änderung vorher und nachher. Gefällt dir eine nicht, machst du sie rückgängig.'), t('Undo a change', 'Mach eine Änderung rückgängig'), function () { return st.undo.some(Boolean); }],
    ['calendar', '#d-cal', t('Your calendar fills itself', 'Dein Kalender füllt sich von selbst'), t('What you approved is green. The rest is planned and lands with you for approval in time.', 'Was du freigegeben hast, ist grün. Der Rest ist geplant und landet rechtzeitig bei dir zur Freigabe.')],
    ['results', '#d-k', t('What comes of it', 'Was dabei herauskommt'), t('These are real numbers from our client Lovelaice. Clicks from people who did not know the brand count most.', 'Das sind echte Zahlen unseres Kunden Lovelaice. Am wichtigsten sind Klicks von Menschen, die die Marke noch nicht kannten.')],
    ['results', '#d-rate', t('And it goes round again', 'Und dann geht es von vorn los'), t('What works gets expanded, what doesn’t gets reworked. Next month’s plan starts with this knowledge.', 'Was läuft, wird ausgebaut, was nicht zieht, überarbeitet. Der nächste Monatsplan startet mit diesem Wissen.')],
    ['end', null, t('That’s all there is to it', 'Mehr ist es nicht'), t('You approve, the rest runs. You can click through the menu again at any time.', 'Du gibst frei, der Rest läuft. Über das Menü kannst du dir alles noch mal ansehen.')]];
  var ids = Object.keys(V).filter(function (k) { return V[k][0]; }), cur = 0, shown = '';

  var side = $('.side');
  side.insertAdjacentHTML('beforeend', ids.map(function (k) { return '<button data-v="' + k + '"><span>' + V[k][0] + '</span></button>'; }).join(''));
  function track(name, p) {
    try {
      if (window.amplitude && window.amplitude.track) window.amplitude.track(name, p);
      if (window.gtag) window.gtag('event', name.toLowerCase().replace(/ /g, '_'), p);
    } catch (e) {}
  }
  function counts() {
    var n = { article: st.art ? 0 : 1, social: 3 - st.posts.filter(Boolean).length };
    $$('button', side).forEach(function (b) {
      var k = n[b.dataset.v], e = $('em', b);
      if (e) e.remove();
      if (k) b.insertAdjacentHTML('beforeend', '<em>' + k + '</em>');
    });
  }
  function ring(scroll) {
    var sel = T[cur][1], el = sel && $(sel, main);
    $$('.ring', main).forEach(function (r) { r.classList.remove('ring'); });
    if (!el) return;
    el.classList.add('ring');
    if (!scroll) return;
    var r = el.getBoundingClientRect(), m = main.getBoundingClientRect();
    if (r.top < m.top + 16 || r.bottom > m.bottom - 16) main.scrollTop += r.top - m.top - 24;
  }
  function draw(top) {
    var v = T[cur][0], y = main.scrollTop;
    main.innerHTML = '<div class="v"' + (top ? '' : ' style="animation:none"') + '>' + V[v][1]() + '</div>';
    main.scrollTop = top ? 0 : y;
    counts();
  }
  function say() {
    var s = T[cur], done = s[5] && s[5](), last = cur === T.length - 1;
    coach.innerHTML = '<span class="coach-n">' + (cur + 1) + t(' of ', ' von ') + T.length + '</span><div class="coach-p"><i style="width:' + (cur + 1) / T.length * 100 + '%"></i></div><div aria-live="polite"><h3>' + s[2] + '</h3><p class="coach-t">' + s[3] + '</p>' + (s[4] && !done ? '<p class="coach-do">' + s[4] + '</p>' : '') + '</div><div class="coach-b"><button class="bk" aria-label="' + t('Back', 'Zurück') + '"' + (cur ? '' : ' disabled') + '>←</button>' + (last ? '' : '<button class="nx">' + t('Next', 'Weiter') + '</button>') + '</div>';
  }
  function go(i) {
    var before = shown; cur = Math.max(0, Math.min(T.length - 1, i)); shown = T[cur][0];
    if (before !== shown) draw(true);
    $$('button', side).forEach(function (b) { var on = b.dataset.v === shown; b.classList.toggle('on', on); if (on) { b.setAttribute('aria-current', 'page'); if (innerWidth <= 820) side.scrollLeft = b.offsetLeft - 60; } else b.removeAttribute('aria-current'); });
    say(); ring(true);
    if (before) track(cur === T.length - 1 ? 'Demo Completed' : 'Demo Step Viewed', { step: cur + 1, view: shown, lang: c });
  }
  side.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) go(T.findIndex(function (s) { return s[0] === b.dataset.v; })); });
  coach.addEventListener('click', function (e) { if (e.target.closest('.nx')) go(cur + 1); else if (e.target.closest('.bk')) go(cur - 1); $('.nx', coach) && $('.nx', coach).focus({ preventScroll: true }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); });
  main.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a, i = +b.dataset.i;
    if (a === 'sl') { var s = $('.sl', main), n = s.children.length; s.scrollTo({ left: (Math.round(s.scrollLeft / s.clientWidth) + i + n) % n * s.clientWidth, behavior: 'smooth' }); return; }
    if (a === 'again') { st = { scanned: 0, kw: 0, plan: [0, 0, 0], art: 0, post: 0, posts: [0, 0, 0], shorter: [0, 0, 0], undo: [0, 0, 0] }; go(0); return; }
    if (a === 'scan') st.scanned = 1;
    if (a === 'kw') st.kw = i;
    if (a === 'plan') st.plan[i] = 1;
    if (a === 'art') st.art = 1;
    if (a === 'post') st.post = i;
    if (a === 'short') st.shorter[st.post] = 1;
    if (a === 'okpost') st.posts[st.post] = 1;
    if (a === 'undo') st.undo[i] = !st.undo[i];
    draw(false); say(); ring(false);
    var f = !isNaN(i) && $('[data-a="' + a + '"][data-i="' + i + '"]', main);
    if (f) f.focus({ preventScroll: true });
    if (a === 'kw' && cur === 1) { cur = 2; say(); ring(true); }
    track('Demo Action', { action: a, view: shown, lang: c });
  });
  go(0);
})();
