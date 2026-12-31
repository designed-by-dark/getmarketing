/* Guided click-through demo for /demo/ and /de/demo/, with GetMarketing itself as the example company.
   Screens, labels and colours follow the real app. Search volumes are real: DE = DataForSEO, Germany; EN = Google Ads via
   DataForSEO, United States; fetched 31 Dec 2026. Website findings come from our own SEO check. Results: published Lovelaice case study. */
(function () {
  'use strict';
  var de = document.documentElement.lang === 'de', t = function (en, d) { return de ? d : en; };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var SIGNUP = 'https://app.getmarketing.team/registrieren', nf = function (n) { return n.toLocaleString(de ? 'de-DE' : 'en-US'); };
  var app = $('.app'), main = $('.main'), coach = $('.coach'), side = $('.side');
  function fresh() { return { kw: 0, plan: 0, art: 0, edit: 0, no: 0, post: 0, posts: [0, 0, 0], open: [0, 0, 0], fix: 0, fact: 0 }; }
  var st = fresh();
  var P = {
    overview: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    calendar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 2v3M3 9h18M8 2v3M17 13h-6M13 17H7M7 13h.01M17 17h.01"/>',
    plan: '<path d="M8 2v3M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
    results: '<path d="M16 7h6v6"/><path d="m22 7-8.500 8.500-5-5L2 17"/>',
    about: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.500 14.500 0 0 0 0 20 14.500 14.500 0 0 0 0-20M2 12h20"/>',
    updown: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.500 5.500L8 12"/>', tick: '<path d="M20 6 9 17l-5-5"/>',
    pen: '<path d="M13 21h8M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.320a2 2 0 0 0 .83-.497z"/>',
    guide: '<path d="M12 5v16M20 19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4a5 5 0 0 0-4 2 5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
    post: '<path d="M22 17a2 2 0 0 1-2 2H6.800a2 2 0 0 0-1.400.6l-2.200 2.200A.7.7 0 0 1 2 21.300V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8"/>',
    page: '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
    fix: '<path d="m21 21-4.340-4.340"/><circle cx="11" cy="11" r="8"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }

  var KW = de ? [['content marketing', 12100, 'Große Nachfrage, aber sehr breit. Wer das sucht, will oft nur lesen. Kommt später dran.', 'Später'],
    ['marketing agentur', 2900, 'Wer das sucht, will Arbeit abgeben. Dafür entsteht eine eigene Seite mit Preisen und Ablauf.', 'Neue Seite in Woche 2'],
    ['marketingstrategie', 1300, 'Viele suchen hier nur eine Definition. Das reicht für einen Abschnitt in einem Ratgeber.', 'Später'],
    ['ki marketing', 320, 'Kleineres Volumen, dafür genau das Angebot. Hier lohnt sich ein ausführlicher Ratgeber.', 'Ratgeber in Woche 3'],
    ['linkedin karussell', 140, 'Passt gut als Post, weil das Ergebnis direkt zu sehen ist.', 'Post in Woche 3'],
    ['seo automation', 110, 'Wenige Suchen, aber wer das eingibt, sucht genau so ein Werkzeug. Deshalb kommt dieser Ratgeber zuerst.', 'Ratgeber in Woche 1']]
    : [['ai seo', 6600, 'High demand and a close match to the product. Gets a full guide.', 'Guide in week 4'],
    ['ai marketing', 4400, 'Broad topic. Becomes the main page that links to every guide.', 'Guide in week 3'],
    ['ai marketing tools', 2900, 'People here compare options. A comparison page fits better than a blog post.', 'Later'],
    ['ai marketing agency', 2400, 'Whoever searches this wants to hand work over. That earns its own page with prices and process.', 'New page in week 2'],
    ['seo automation', 1600, 'Fewer searches with a clear problem behind them. That is why this guide comes first.', 'Guide in week 1'],
    ['linkedin carousel', 1300, 'Works well as a post, because people see the result right away.', 'Post in week 3']];
  var GK = 'seo automation', GN = de ? 110 : 1600;
  var GUIDE = t('Guide on ', 'Ratgeber zu '), Q = function (x) { return t('“', '„') + x + t('”', '“'); }, M = '<mark>' + GK + '</mark>';
  var TX = de ? ['Bei der SEO-Automatisierung erledigt Software eine wiederkehrende Aufgabe nach Zeitplan oder Auslöser und liefert ein festgelegtes Ergebnis.', 'Drei Stufen', 'Auf der ersten Stufe beobachtet die Software und meldet sich bei Auffälligkeiten. Auf der zweiten bereitet sie Arbeit vor und wartet auf deine Freigabe. Auf der dritten setzt sie die Änderung selbst um.', 'Was du sicher automatisieren kannst', 'Gut geeignet sind Aufgaben, die oft anfallen, festen Regeln folgen und sich leicht prüfen lassen. Ein wöchentlicher Crawl findet zum Beispiel kaputte Links, fehlende Titles und langsame Vorlagen.']
    : ['SEO automation is software that runs a repeatable search task on a schedule or a trigger and produces a defined result.', 'Three levels', 'At the first level the software only watches and alerts you. At the second it prepares work and waits for your approval. At the third it executes the change on your site.', 'What you can automate safely', 'The best tasks are frequent, rule-based and easy to check. A weekly crawl, for example, finds broken links, missing titles and slow templates.'];
  var c = de ? 'de' : 'en';
  /* a: opening line, r: rest of the post */
  var POSTS = [
    { n: 'GetMarketing', logo: '<img src="/logo.jpg" width="38" height="38" alt="">', img: ['karussell-' + c + '-1', 'karussell-' + c + '-3', 'karussell-' + c + '-5'],
      a: t('Your website gets clicks, but hardly anyone gets in touch?', 'Deine Website bekommt Klicks, aber kaum jemand meldet sich?'),
      r: t('Visitors want something else, price and process are missing, or your contact details are hard to find.', 'Die Besucher suchen etwas anderes, Preis und Ablauf fehlen, oder der Kontakt ist zu gut versteckt.') },
    { n: 'Lovelaice', logo: '<i style="background:#99A8FF;color:#0B0A2A">L</i>', img: ['karussell-lovelaice-1', 'karussell-lovelaice-3', 'karussell-lovelaice-6'], en: 1,
      a: 'We tested which AI model makes the best judge. The most expensive one came last.',
      r: 'With the same prompt, results ran from 50% to 76%, depending on the model. So test the pair on your own data before you pick.' },
    { n: 'Mad Money Club', logo: '<i style="background:#1B2A4A;color:#fff">M</i>', img: ['post-mad-money-club'],
      a: t('Quitters Day? Not us.', 'Quitters Day? Not us.'),
      r: t('We are sticking with our finances, together in Berlin. Are you coming?', 'Wir bleiben an unseren Finanzen dran, gemeinsam in Berlin. Kommst du dazu?') }];

  var FX = de ? ['/de/referenzen/kursanbieter/', 'Kursanbieter in einer Großstadt: ~200 Kurse im Monat über Google verkauft', 'Kursanbieter: 200 Kurse im Monat über Google verkauft']
    : ['/case-studies/course-provider/', 'Course provider in a major city: ~200 courses a month sold through Google', 'Course provider: 200 courses a month through Google'];

  var APP = t('Approve', 'Freigeben');
  function bar(ok, text, a, more) { return '<div class="sb">' + (ok ? '<p class="done" role="status">' + ic('check') + text + '</p>' : '<button class="btn" data-a="' + a + '">' + APP + '</button>') + (more || '') + '</div>'; }
  function back() { return '<button class="back" data-v="plan">' + ic('left') + t('To the plan', 'Zum Plan') + '</button>'; }
  function task(title, ok, proof, note) {
    return back() + '<h2>' + title + '</h2><p class="sub">' + t('GetMarketing does this', 'GetMarketing macht das') + ' · <b>' + (ok || t('Ready for approval', 'Zur Freigabe')) + '</b></p><div class="card ev"><p><span>' + t('Evidence', 'Beleg') + '</span>' + proof + '</p><p class="ok">' + ic('check') + (note || t('checked: facts, voice, production', 'geprüft: Fakten, Stimme, Produktion')) + '</p></div>';
  }
  function dl(a) { return '<div class="card ab" id="d-ab"><h3>' + t('What it is about', 'Worum es geht') + '</h3><dl>' + a.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>'; }
  function wait() { return (st.art ? 0 : 1) + (st.posts[0] ? 0 : 1) + (st.fix ? 0 : 1); }
  function next() { return !st.art ? 'article' : !st.posts[0] ? 'social' : !st.fix ? 'site' : 'calendar'; }
  function ob(n, head, body, foot) {
    var N = [['search', t('What your customers search for', 'Was deine Kunden suchen')], ['gaps', t('Why they don’t find you', 'Warum sie dich nicht finden')], ['way', t('How you get there', 'So kommst du hin')]];
    return '<div class="prog">' + [1, 2, 3, 4, 5].map(function (i) { return '<i' + (i <= n ? ' class="on"' : '') + '></i>'; }).join('') + '</div>' + (n > 1 ? '<h2>' + t('Your marketing plan for ', 'Dein Marketingplan für ') + 'getmarketing.team</h2><div class="chap">' + N.map(function (x, i) { return '<button data-v="' + x[0] + '"' + (x[0] === head ? ' aria-current="step"' : '') + '><b>' + (i + 1) + '</b>' + x[1] + '</button>'; }).join('') + '</div>' : '') + body + (foot || '');
  }
  function nxt(v, l, a) { return '<div class="fwd"><button class="btn" ' + (a ? 'data-a="' + a + '"' : 'data-v="' + v + '"') + ' id="d-fwd">' + l + ic('arrow') + '</button></div>'; }
  function row(kind, title, who, why, v) { return '<button class="tk" data-v="' + v + '"><i>' + ic(kind) + '</i><span><b>' + title + '</b>' + who + '<small>' + why + '</small></span>' + ic('right') + '</button>'; }

  var V = {
    start: function () {
      return ob(1, '', '<div class="web" id="d-url"><h2>' + t('Enter website', 'Website eingeben') + '</h2><label>' + t('Your website address', 'Adresse deiner Website') + '</label><div class="inp">getmarketing.team</div><button class="btn" data-a="scan">' + t('Analyse website', 'Website analysieren') + '</button></div>');
    },
    search: function () {
      var m = KW[0][1], k = KW[st.kw];
      return ob(4, 'search', '<div class="two"><div class="card pad"><h3>' + t('What they search for on Google', 'Wonach sie bei Google suchen') + '</h3><p class="mu">' + t('The most important search terms for your services. Google, United States, December 2026', 'Die wichtigsten Suchbegriffe zu deinen Leistungen. Google, Deutschland, Dezember 2026') + '</p><div class="kw" id="d-kw"><p><span>' + t('Search term', 'Suchbegriff') + '</span><span>' + t('Searches per month', 'Suchen im Monat') + '</span><span>' + t('What we do', 'Das machen wir') + '</span></p>' + KW.map(function (x, i) { return '<button data-a="kw" data-i="' + i + '" aria-pressed="' + (st.kw === i) + '"><span>' + x[0] + '</span><i><u style="width:' + Math.max(4, Math.round(x[1] / m * 100)) + '%"></u></i><b>' + nf(x[1]) + '</b><em>' + x[3] + '</em></button>'; }).join('') + '</div></div>' +
        '<div class="card ab" id="d-why" aria-live="polite"><h3>' + t('Why this term', 'Warum dieser Begriff') + '</h3><dl><dt>' + t('Search term', 'Suchbegriff') + '</dt><dd><mark>' + k[0] + '</mark></dd><dt>' + t('Searches per month', 'Suchen im Monat') + '</dt><dd>' + nf(k[1]) + '</dd><dt>' + t('What we do', 'Das machen wir') + '</dt><dd class="p">' + k[2] + '</dd></dl></div></div>', nxt('gaps', t('Next: Why they don’t find you', 'Weiter: Warum sie dich nicht finden')));
    },
    gaps: function () {
      var g = '<b>' + t('GetMarketing takes care of this:', 'Das übernimmt GetMarketing:') + '</b> ';
      return ob(4, 'gaps', '<div class="card gb" id="d-gb"><div><h3><i>' + ic('tick') + '</i>' + t('What you do well', 'Das machst du gut') + '</h3><ul><li>' + t('All 84 pages can be reached and are open to Google.', 'Alle 84 Seiten sind erreichbar und für Google offen.') + '</li><li>' + t('The website exists in German and English.', 'Die Website gibt es auf Deutsch und Englisch.') + '</li><li>' + t('Every page has its own title and description.', 'Jede Seite hat einen eigenen Titel und eine eigene Beschreibung.') + '</li></ul></div><div><h3><i>!</i>' + t('Where you lose customers', 'Hier verlierst du Kunden') + '</h3><ul><li>' + t('3 headings are too long.', '3 Überschriften sind zu lang.') + '<small>' + g + t('We start with the longest one, week 1.', 'Wir fangen mit der längsten an, Woche 1.') + '</small></li><li>' + t('1 page has very little text.', '1 Seite hat sehr wenig Text.') + '<small>' + g + t('We expand the page, week 2.', 'Wir bauen die Seite aus, Woche 2.') + '</small></li><li>' + t('Important search terms have no page of their own yet.', 'Wichtige Suchbegriffe haben noch keine eigene Seite.') + '<small>' + g + t('We write guides for them, one a week.', 'Wir schreiben dafür Ratgeber, jede Woche einen.') + '</small></li></ul></div></div>', nxt('way', t('Next: How you get there', 'Weiter: So kommst du hin')));
    },
    way: function () {
      var r = function (a, b) { return '<li>' + a + '<span class="tag">' + b + '</span></li>'; }, Y = t('You', 'Du');
      return ob(4, 'way', '<div class="card st3" id="d-way"><div><i>1</i><h3>' + t('Fix the basics', 'Grundlagen reparieren') + '</h3><p>' + t('Week 1', 'Woche 1') + '</p><ul>' + r(t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern'), 'SEO') + r(t('Connect your website', 'Website verbinden'), Y) + '</ul></div><div><i>2</i><h3>' + t('Build pages and guides', 'Seiten und Ratgeber bauen') + '</h3><p>' + t('Weeks 1 to 4', 'Woche 1 bis 4') + '</p><ul>' + r(GUIDE + Q(GK), 'Content') + r(t('Page on “ai marketing agency”', 'Seite zu „marketing agentur“'), 'SEO') + r(t('LinkedIn post: Plenty of clicks, no enquiries', 'LinkedIn-Post: Viele Klicks, keine Anfragen'), 'Social') + '</ul></div><div><i>3</i><h3>' + t('Measure and plan ahead', 'Messen und nachplanen') + '</h3><p>' + t('from month 2', 'ab Monat 2') + '</p><ul>' + r(t('Every week: what did it bring?', 'Jede Woche: was hat es gebracht?'), t('Analysis', 'Analyse')) + r(t('Next month with your real numbers', 'Nächster Monat mit deinen echten Zahlen'), t('Project manager', 'Projektmanager')) + r(t('You only approve', 'Du gibst nur frei'), Y) + '</ul></div></div>', nxt('', t('Approve plan and continue', 'Plan freigeben und weiter'), 'plan'));
    },
    overview: function () {
      var w = wait(), n = next(), H = { article: [t('Approve the guide', 'Gib den Ratgeber frei'), GUIDE + Q(GK)], social: [t('Approve the post', 'Gib den Post frei'), t('LinkedIn post: Plenty of clicks, no enquiries', 'LinkedIn-Post: Viele Klicks, keine Anfragen')], site: [t('Approve the fix', 'Gib die Korrektur frei'), t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern')], calendar: [t('All done for this week', 'Für diese Woche alles erledigt'), t('Your team carries on.', 'Dein Team macht weiter.')] }[n];
      return '<h2>' + t('Welcome to your marketing team', 'Willkommen bei deinem Marketing-Team') + '</h2><p class="sub">' + (w ? t(w + (w > 1 ? ' pieces are' : ' piece is') + ' waiting for you this week.', 'Diese Woche ' + (w > 1 ? 'warten ' + w + ' Entwürfe' : 'wartet 1 Entwurf') + ' auf dich.') : t('Nothing is waiting for you this week.', 'Diese Woche wartet nichts auf dich.')) + '</p><div class="hero2"><div class="nxc" id="d-next"><p>' + t('Up next', 'Als Nächstes') + '</p><h3>' + H[0] + '</h3><p>' + H[1] + '</p><button class="lime" data-v="' + n + '">' + t('View', 'Ansehen') + '</button></div><div class="card nums"><p><b>' + w + '</b>' + t('open', 'offen') + '</p><p><b>' + (8 - w - st.fix) + '</b>' + t('scheduled', 'geplant') + '</p><p><b>' + st.fix + t(' of 8', ' von 8') + '</b>live</p></div></div><h3 class="h">' + t('This week', 'Diese Woche') + '</h3><div class="card">' + tasks() + '</div>';
    },
    plan: function () {
      var L = [[2, t('Page on “ai marketing agency”', 'Seite zu „marketing agentur“'), 'page', t('Post: What does an approval take?', 'Post: Wie lange dauert eine Freigabe?')], [3, t('Guide on “ai marketing”', 'Ratgeber zu „ki marketing“'), 'guide', t('Post: One topic, three formats', 'Post: Ein Thema, drei Formate')], [4, t('Guide on “ai seo”', 'Ältere Ratgeber aktualisieren'), 'guide', t('Post: What we learned this month', 'Post: Was wir diesen Monat gelernt haben')]];
      return '<h2>' + t('Your plan', 'Dein Plan') + '</h2><p class="sub">' + t('Four weeks, already filled.', 'Vier Wochen, schon gefüllt.') + '</p><div class="card" id="d-plan"><p class="wkh"><b>' + t('Week 1', 'Woche 1') + '</b> ' + t('Fix the basics and publish the first guide', 'Grundlagen legen und den ersten Ratgeber veröffentlichen') + '</p>' + tasks() + '</div>' + L.map(function (l) { return '<div class="card wk"><p class="wkh"><b>' + t('Week ', 'Woche ') + l[0] + '</b></p><p>' + ic(l[2]) + l[1] + '</p><p>' + ic('post') + l[3] + '</p></div>'; }).join('');
    },
    article: function () {
      var ce = st.edit ? ' contenteditable="true" spellcheck="false"' : '';
      return task(GUIDE + Q(M), st.art && t('Approved', 'Freigegeben'), Q(GK) + ': ' + nf(GN) + t(' searches a month', ' Suchen im Monat')) + '<div class="doc"><div><p class="mu">' + t('This is how the post will look on your website.', 'So sieht der Beitrag auf deiner Website aus.') + '</p><div class="txt' + (st.edit ? ' ed' : '') + '" id="d-txt"' + ce + '><p>' + TX[0] + '</p><h3>' + TX[1] + '</h3><p>' + TX[2] + '</p><h3>' + TX[3] + '</h3><p>' + TX[4] + '</p></div></div>' + dl([[t('Search term', 'Suchbegriff'), M], [t('Searches per month', 'Suchen im Monat'), nf(GN)], [t('Why this text', 'Warum dieser Text'), '<span class="p">' + KW.filter(function (k) { return k[0] === GK; })[0][2] + '</span>']]) + '</div>' + (st.no ? '<p class="note" role="status">' + t('In your account you write what is missing here, and the text comes back revised.', 'In deinem Konto schreibst du hier, was fehlt, und bekommst den Text überarbeitet zurück.') + '</p>' : '') +
        bar(st.art, t('Approved. Goes live on Tuesday.', 'Freigegeben. Geht am Dienstag online.'), 'art', st.art ? '' : '<button class="btn alt" data-a="edit">' + ic('pen') + (st.edit ? t('Save', 'Speichern') : t('Edit yourself', 'Selbst bearbeiten')) + '</button><button class="btn alt" data-a="no">' + t('Reject with comment', 'Ablehnen mit Kommentar') + '</button>');
    },
    social: function () {
      var i = st.post, p = POSTS[i];
      return task('Post: ' + [t('Plenty of clicks, no enquiries', 'Viele Klicks, keine Anfragen'), 'Which AI model judges best?', 'Quitters Day'][i], st.posts[i] && t('Approved', 'Freigegeben'), t('fits the topics on the website', 'passt zu den Themen der Website')) + '<div class="tabs" id="d-tabs">' + POSTS.map(function (q, k) { return '<button data-a="post" data-i="' + k + '" aria-pressed="' + (k === i) + '">' + q.n + '</button>'; }).join('') + '</div><div class="doc"><div><p class="mu">' + t('Preview in the feed', 'Vorschau im Feed') + '</p><div id="d-post"><article class="li"><div class="li-h">' + p.logo + '<p><b>' + p.n + '</b>' + t('1h', '1 Std.') + '</p></div><p class="li-t"' + (p.en ? ' lang="en"' : '') + '>' + p.a + ' ' + (st.open[i] ? p.r : '<button data-a="more">' + t('…more', '…mehr') + '</button>') + '</p><div class="li-m"><div class="sl">' + p.img.map(function (x, k) { return '<img src="/img/product/band/' + x + '.webp" width="400" height="500" alt="' + p.n + ' ' + (k + 1) + '">'; }).join('') + '</div>' + (p.img.length > 1 ? '<button data-a="sl" data-i="-1" aria-label="' + t('Previous slide', 'Vorherige Folie') + '">‹</button><button data-a="sl" data-i="1" aria-label="' + t('Next slide', 'Nächste Folie') + '">›</button>' : '') + '</div><div class="li-a" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 2.500 3L13 9h5.500a2 2 0 0 1 2 2.400l-1.300 7A2 2 0 0 1 17.200 20H7"/></svg><svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-4 4v-4H4z"/></svg><svg viewBox="0 0 24 24"><path d="M7 7h10v7M17 7l3 3m-3-3-3 3M17 17H7v-7M7 17l-3-3m3 3 3-3"/></svg><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3 3 7z"/></svg></div></article></div></div>' + dl([[t('Format', 'Format'), p.img.length > 1 ? t('Carousel for LinkedIn', 'Karussell für LinkedIn') : t('Post with image', 'Post mit Bild')], [t('Brand', 'Marke'), t('Colours, fonts and image style come from the website', 'Farben, Schriften und Bildstil kommen von der Website')]]) + '</div>' + bar(st.posts[i], t('Approved. Scheduled for Thursday.', 'Freigegeben. Geplant für Donnerstag.'), 'okpost');
    },
    site: function () {
      return task(t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern'), st.fix && 'Live', t('The heading has more than 70 characters', 'Die Überschrift hat mehr als 70 Zeichen'), t('can be undone at any time', 'lässt sich jederzeit zurücknehmen')) + '<div class="card fx" id="d-ch"><p><span>' + t('Page', 'Seite') + '</span>' + FX[0] + '</p><p><span>' + t('Field', 'Feld') + '</span>' + t('Main heading (H1)', 'Überschrift (H1)') + '</p><div><p><b>' + t('Before', 'Vorher') + '</b>' + FX[1] + '</p>' + ic('arrow') + '<p class="af"><b>' + t('After', 'Nachher') + '</b>' + FX[2] + '</p></div><p><b>' + t('Reason:', 'Grund:') + '</b> ' + t('The heading tells Google and readers what the page is about. The short one gets there faster.', 'Die Überschrift sagt Google und Lesern, worum es auf der Seite geht. Die kurze kommt schneller zum Punkt.') + '</p></div>' + bar(st.fix, t('Live on your website', 'Live auf deiner Website'), 'fix', st.fix ? '<button class="btn alt" data-a="undo">' + t('Undo', 'Zurücknehmen') + '</button>' : '');
    },
    calendar: function () {
      var n = new Date(), y = n.getFullYear(), m = n.getMonth() + 1, first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), L = de ? 'de-DE' : 'en-GB';
      var A = [t('Scheduled', 'Geplant'), 'pl'], W = [t('For approval', 'Zur Freigabe'), 'fr'], E = [t('Draft', 'Entwurf'), 'en'], LV = ['Live', 'lv'];
      var it = { 1: ['fix', t('Heading on 1 page', 'Überschrift auf 1 Seite'), st.fix ? LV : W, 'site'], 2: ['guide', GUIDE + Q(GK), st.art ? A : W, 'article'], 4: ['post', t('LinkedIn post: Plenty of clicks', 'LinkedIn-Post: Viele Klicks'), st.posts[0] ? A : W, 'social'], 12: ['page', t('Page “ai marketing agency”', 'Seite „marketing agentur“'), E], 14: ['post', t('LinkedIn post: Approvals', 'LinkedIn-Post: Freigaben'), E], 22: ['guide', t('Guide on “ai marketing”', 'Ratgeber zu „ki marketing“'), E], 24: ['post', t('LinkedIn post: Three formats', 'LinkedIn-Post: Drei Formate'), E], 32: ['guide', t('Guide on “ai seo”', 'Ältere Ratgeber'), E], 34: ['post', t('LinkedIn post: What we learned', 'LinkedIn-Post: Was wir gelernt haben'), E] };
      var out = '', wk = 0, seen = 0;
      for (var d = 1; d <= days; d++) {
        var w = (new Date(y, m, d).getDay() + 6) % 7; if (w > 4) continue;
        if (!seen) { for (var g = 0; g < w; g++) out += '<div class="no"></div>'; seen = 1; if (w > 0) wk = -1; }
        if (w === 0 && out) wk++;
        if (d === 1 && w === 0) wk = 0;
        var x = wk >= 0 && it[wk * 10 + w + 1];
        out += '<div' + (x ? ' class="f"' : '') + '><span>' + d + '.' + (de ? (new Date(y, m, 1).getMonth() + 1) + '.' : '') + '</span>' + (x ? '<' + (x[3] ? 'button data-v="' + x[3] + '"' : 'p') + ' class="c ' + x[2][1] + '">' + ic(x[0]) + '<b>' + x[1] + '</b><small>' + x[2][0] + '</small></' + (x[3] ? 'button' : 'p') + '>' : '') + '</div>';
      }
      if (!de) out = out.replace(/(<span>\d+)\./g, '$1');
      return '<h2>' + t('Your content plan', 'Dein Content-Plan') + ' · ' + first.toLocaleDateString(L, { month: 'long', year: 'numeric' }) + '</h2><div class="card cal" id="d-cal">' + t('Mon Tue Wed Thu Fri', 'Mo Di Mi Do Fr').split(' ').map(function (d) { return '<b>' + d + '</b>'; }).join('') + out + '</div>';
    },
    results: function () {
      var k = function (a, b, c) { return '<div class="card"><p>' + a + '</p><b>' + b + '</b><p class="mu">' + c + '</p></div>'; }, p = t('%', '&nbsp;%'), s = t('after two months', 'nach zwei Monaten');
      var r = function (kind, a, b, c) { return '<div class="tk"><i>' + ic(kind) + '</i><span><b>' + a + '</b>' + b + '</span><em class="tag">' + c + '</em></div>'; };
      return '<h2>' + t('Results', 'Ergebnisse') + '</h2><p class="sub">' + t('Real numbers from our client Lovelaice', 'Echte Zahlen unseres Kunden Lovelaice') + '</p><div class="k" id="d-k">' + k(t('Clicks from people who did not know the brand', 'Klicks von Menschen, die die Marke nicht kannten'), '+105' + p, s) + k(t('Visibility on Google', 'Sichtbarkeit bei Google'), '+254' + p, s) + k(t('Clicks overall', 'Klicks insgesamt'), '+27' + p, s) + '</div><h3 class="h">' + t('What did each piece of work bring?', 'Was hat welche Maßnahme gebracht?') + '</h3><div class="card" id="d-rate">' + r('guide', t('New glossary page', 'Neue Glossarseite'), t('On page one for around 20 searches after 16 days', 'Nach 16 Tagen für rund 20 Suchen auf Seite eins'), t('Expand', 'Ausbauen')) + r('fix', t('Pages that rank but get no clicks', 'Seiten mit Rankings, aber ohne Klicks'), t('Getting new titles and openings', 'Bekommen neue Titel und Einstiege'), t('Rework', 'Überarbeiten')) + r('globe', t('Mentions in ChatGPT', 'Erwähnungen in ChatGPT'), t('Google’s AI overview already names Lovelaice, ChatGPT does not yet', 'Googles KI-Übersicht nennt Lovelaice schon, ChatGPT noch nicht'), t('Up next', 'Als Nächstes')) + '</div>';
    },
    about: function () {
      var f = function (a, ok) { return '<div class="fa"><p><b>' + a + '</b><span class="tag">' + (ok ? t('confirmed', 'bestätigt') : t('waiting for confirmation', 'wartet auf Bestätigung')) + '</span></p>' + (ok ? '' : '<button class="btn" data-a="fact">' + t('Correct', 'Stimmt') + '</button>') + '</div>'; };
      return '<h2>' + t('About you', 'Über dich') + '</h2><p class="sub">' + t('Everything we know about you. Every text uses only what is written here.', 'Alles, was wir über dich wissen. Jeder Text nutzt nur, was hier steht.') + '</p><div class="card pad" id="d-fact"><h3>' + t('Fact sheet', 'Faktenblatt') + '</h3><p class="mu">' + t('Check what comes from your website.', 'Prüf, was von deiner Website kommt.') + '</p>' + f(t('Over 6 million organic visitors in client projects', 'Über 6 Millionen organische Besucher in Kundenprojekten'), st.fact) + f(t('Works with WordPress, Shopify and TYPO3', 'Arbeitet mit WordPress, Shopify und TYPO3'), 1) + f(t('Nothing goes live without approval', 'Ohne Freigabe geht nichts online'), 1) + '</div>';
    },
    end: function () {
      return '<div class="fin"><h2>' + t('Now with your website', 'Jetzt mit deiner Website') + '</h2><p>' + t('Enter your address and see what people search for in your market. Your marketing plan is free and takes about ten minutes.', 'Trag deine Adresse ein und sieh, wonach in deinem Markt gesucht wird. Dein Marketingplan ist kostenlos und dauert etwa zehn Minuten.') + '</p><a class="cta" href="' + SIGNUP + '">' + t('Analyse my website for free', 'Website kostenlos analysieren') + '</a><button data-a="again">' + t('Start the demo again', 'Demo noch mal starten') + '</button></div>';
    }
  };
  function tasks() {
    var we = t('GetMarketing does this · ', 'GetMarketing macht das · '), F = t('Ready for approval', 'Zur Freigabe'), G = t('Approved', 'Freigegeben');
    return row('fix', t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern'), we + '<em>' + (st.fix ? 'Live' : F) + '</em>', t('Why now: takes you ten seconds and helps right away.', 'Warum jetzt: Kostet dich zehn Sekunden und hilft sofort.'), 'site') +
      row('guide', GUIDE + Q(GK), we + '<em>' + (st.art ? G : F) + '</em>', t('Evidence: ', 'Beleg: ') + nf(GN) + t(' searches a month', ' Suchen im Monat'), 'article') +
      row('post', t('LinkedIn post: Plenty of clicks, no enquiries', 'LinkedIn-Post: Viele Klicks, keine Anfragen'), we + '<em>' + (st.posts[0] ? G : F) + '</em>', t('Goal: enquiries from your network', 'Ziel: Anfragen aus deinem Netzwerk'), 'social');
  }
  /* [view, target, title, text, optional task, optional check that the task is done] */
  var T = [
    ['start', '#d-url', t('It starts with your website', 'Es beginnt mit deiner Website'), t('You enter your address. GetMarketing reads your pages, your market and your competitors.', 'Du gibst deine Adresse ein. GetMarketing liest deine Seiten, deinen Markt und deine Wettbewerber.'), t('Click “Analyse website”', 'Klick auf „Website analysieren“')],
    ['search', '#d-kw', t('Here you see what people search for', 'Hier siehst du, wonach gesucht wird'), t('The longer the bar, the more people type it into Google. For each term you can read whether it is worth it for you.', 'Je länger der Balken, desto mehr Menschen geben es bei Google ein. Zu jedem Begriff liest du, ob er sich für dich lohnt.'), t('Click a search term', 'Klick auf einen Suchbegriff'), function () { return st.kw; }],
    ['gaps', '#d-gb', t('Then you get the honest version', 'Dann kommt die ehrliche Ansage'), t('These findings are from our own website. We are not perfect either.', 'Diese Funde stammen von unserer eigenen Website. Auch bei uns ist nicht alles perfekt.')],
    ['way', '#d-way', t('That becomes your plan', 'Daraus wird dein Plan'), t('You see who does what. Your part carries the label “You”.', 'Du siehst, wer was macht. Deine Aufgaben sind mit „Du“ markiert.'), t('Approve the plan', 'Gib den Plan frei'), function () { return st.plan; }],
    ['overview', '#d-next', t('Your week on one page', 'Deine Woche auf einer Seite'), t('The dark card always shows the next thing that needs you.', 'Die dunkle Karte zeigt immer das Nächste, wofür du gebraucht wirst.'), t('Click “View”', 'Klick auf „Ansehen“')],
    ['article', '#d-txt', t('A finished guide, waiting for you', 'Ein fertiger Ratgeber, der auf dich wartet'), t('This is a text from our own website. After your approval it goes live on WordPress, Shopify or TYPO3.', 'Der Text stammt von unserer eigenen Website. Nach deiner Freigabe geht er auf WordPress, Shopify oder TYPO3 online.'), t('Click “Approve”', 'Klick auf „Freigeben“'), function () { return st.art; }],
    ['social', '#d-tabs', t('Posts in your brand’s look', 'Posts im Look deiner Marke'), t('You see the post the way it appears on LinkedIn. Compare three brands.', 'Du siehst den Post so, wie er auf LinkedIn erscheint. Vergleiche drei Marken.'), t('Switch to another brand', 'Wechsle zu einer anderen Marke'), function () { return st.post || st.posts.some(Boolean); }],
    ['site', '#d-ch', t('Errors on your website get fixed', 'Fehler auf deiner Website werden behoben'), t('Before and after stand side by side. If you change your mind, you undo it.', 'Vorher und nachher stehen nebeneinander. Überlegst du es dir anders, nimmst du es zurück.'), t('Click “Approve”', 'Klick auf „Freigeben“'), function () { return st.fix; }],
    ['calendar', '#d-cal', t('Your calendar fills itself', 'Dein Kalender füllt sich von selbst'), t('Green is approved, yellow is waiting for you. Drafts reach you in time.', 'Grün ist freigegeben, Gelb wartet auf dich. Entwürfe landen rechtzeitig bei dir.')],
    ['results', '#d-k', t('What comes of it', 'Was dabei herauskommt'), t('What works gets expanded, what doesn’t gets reworked. The next monthly plan starts with this knowledge.', 'Was läuft, wird ausgebaut, was nicht zieht, überarbeitet. Der nächste Monatsplan startet mit diesem Wissen.')],
    ['end', null, t('That’s all there is to it', 'Mehr ist es nicht'), t('You approve, the rest runs. You can click through everything again at any time.', 'Du gibst frei, der Rest läuft. Du kannst dir alles jederzeit noch mal ansehen.')]];
  /* views outside the guided path */
  var X = { plan: ['plan', '#d-plan', t('All four weeks in a list', 'Alle vier Wochen als Liste'), t('Every task says why it is on the plan. Click one to open it.', 'Zu jeder Aufgabe steht, warum sie im Plan ist. Klick eine an, um sie zu öffnen.')],
    about: ['about', '#d-fact', t('No invented claims', 'Keine erfundenen Behauptungen'), t('You confirm what is true about your company. Texts use only these facts.', 'Du bestätigst, was über deine Firma stimmt. Texte nutzen nur diese Fakten.')] };
  var NAV = [['overview', t('Overview', 'Übersicht')], ['calendar', t('Calendar', 'Kalender')], ['plan', 'Plan'], ['results', t('Results', 'Ergebnisse')], ['about', t('About you', 'Über dich')]];
  var OB = { start: 1, search: 1, gaps: 1, way: 1, end: 1 }, cur = 0, extra = '', shown = '';

  side.insertAdjacentHTML('beforeend', '<p class="dom">' + ic('globe') + '<span></span>' + ic('updown') + '</p>' + NAV.map(function (k) { return '<button data-v="' + k[0] + '">' + ic(k[0]) + '<span>' + k[1] + '</span></button>'; }).join(''));
  function S() { return extra ? X[extra] : T[cur]; }
  function track(name, p) {
    try {
      if (window.amplitude && window.amplitude.track) window.amplitude.track(name, p);
      if (window.gtag) window.gtag('event', name.toLowerCase().replace(/ /g, '_'), p);
    } catch (e) {}
  }
  function ring(scroll) {
    var sel = S()[1], el = sel && $(sel, main);
    $$('.ring', main).forEach(function (r) { r.classList.remove('ring'); });
    if (!el) return;
    el.classList.add('ring');
    if (!scroll) return;
    var r = el.getBoundingClientRect(), m = main.getBoundingClientRect();
    if (r.top < m.top + 16 || r.top > m.bottom - 180) main.scrollTop += r.top - m.top - 24;
  }
  function draw(top) {
    var y = main.scrollTop;
    main.innerHTML = '<div class="v' + (OB[shown] ? ' obv' : '') + '"' + (top ? '' : ' style="animation:none"') + '>' + V[shown]() + '</div>';
    main.scrollTop = top ? 0 : y;
  }
  function say() {
    var s = S(), done = s[5] && s[5](), last = !extra && cur === T.length - 1;
    coach.innerHTML = '<span class="coach-n">' + (cur + 1) + t(' of ', ' von ') + T.length + '</span><div class="coach-p"><i style="width:' + (cur + 1) / T.length * 100 + '%"></i></div><div aria-live="polite"><h3>' + s[2] + '</h3><p class="coach-t">' + s[3] + '</p>' + (s[4] && !done ? '<p class="coach-do">' + s[4] + '</p>' : '') + '</div><div class="coach-b"><button class="bk" aria-label="' + t('Back', 'Zurück') + '"' + (cur || extra ? '' : ' disabled') + '>←</button>' + (last ? '' : '<button class="nx">' + (extra ? t('Continue the tour', 'Weiter im Rundgang') : t('Next', 'Weiter')) + '</button>') + '</div>';
  }
  function show(v, first) {
    var on = { article: 'plan', social: 'plan', site: 'plan' }[v] || v;
    if (v !== shown || first) { shown = v; draw(true); }
    app.classList.toggle('ob', !!OB[v]);
    $('.dom span', side).textContent = v === 'results' ? 'Lovelaice' : 'getmarketing.team';
    $$('button', side).forEach(function (b) { var is = b.dataset.v === on; b.classList.toggle('on', is); if (is) { b.setAttribute('aria-current', 'page'); if (innerWidth <= 820) side.scrollLeft = b.offsetLeft - 60; } else b.removeAttribute('aria-current'); });
    var ch = $('.chap [aria-current]', main); if (ch) ch.parentNode.scrollLeft = ch.offsetLeft - ch.parentNode.offsetLeft - 16;
    say(); ring(true);
    if (!first) track(v === 'end' ? 'Demo Completed' : 'Demo Step Viewed', { step: cur + 1, view: v, lang: c });
  }
  function go(i, first) { extra = ''; cur = Math.max(0, Math.min(T.length - 1, i)); show(T[cur][0], first); }
  function open(v) { if (X[v]) { extra = v; show(v); } else go(T.findIndex(function (s) { return s[0] === v; })); }
  side.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) open(b.dataset.v); });
  coach.addEventListener('click', function (e) { if (e.target.closest('.nx')) { if (extra) go(cur); else go(cur + 1); } else if (e.target.closest('.bk')) go(extra ? cur : cur - 1); else return; if ($('.nx', coach)) $('.nx', coach).focus({ preventScroll: true }); });
  document.addEventListener('keydown', function (e) { if (e.target.isContentEditable) return; if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); });
  function slide(s, d) {
    var im = [].slice.call(s.children), mid = s.scrollLeft + s.clientWidth / 2, at = 0;
    var x = im.map(function (e) { return e.offsetLeft - s.offsetLeft + e.offsetWidth / 2; });
    x.forEach(function (v, i) { if (Math.abs(v - mid) < Math.abs(x[at] - mid)) at = i; });
    if (s.scrollLeft < 4) at = 0;
    if (s.scrollLeft > s.scrollWidth - s.clientWidth - 4) at = im.length - 1;
    s.scrollTo({ left: x[(at + d + im.length) % im.length] - s.clientWidth / 2, behavior: 'smooth' });
  }
  main.addEventListener('click', function (e) {
    var v = e.target.closest('[data-v]'); if (v) { open(v.dataset.v); return; }
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.dataset.a, i = +b.dataset.i;
    if (a === 'sl') { slide($('.sl', main), i); return; }
    track('Demo Action', { action: a, view: shown, lang: c });
    if (a === 'again') { st = fresh(); go(0); return; }
    if (a === 'scan') {
      var L = t('Reading your website …|Checking demand on Google …|Comparing competitors …|Building your plan …', 'Website wird gelesen …|Nachfrage bei Google wird geprüft …|Wettbewerber werden verglichen …|Dein Plan entsteht …').split('|');
      b.disabled = true; b.insertAdjacentHTML('afterend', '<ul class="scan" role="status">' + L.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>');
      setTimeout(function () { if (shown === 'start') go(1); }, 2300); return;
    }
    if (a === 'plan') { st.plan = 1; go(4); return; }
    if (a === 'edit') { if (st.edit) $$('p,h3', $('#d-txt')).forEach(function (n, k) { if (k < 5) TX[k] = n.textContent; }); st.edit = !st.edit; st.no = 0; }
    if (a === 'kw') st.kw = i;
    if (a === 'art') { st.art = 1; st.edit = st.no = 0; }
    if (a === 'no') st.no = 1;
    if (a === 'post') st.post = i;
    if (a === 'more') st.open[st.post] = 1;
    if (a === 'okpost') st.posts[st.post] = 1;
    if (a === 'fix') st.fix = 1;
    if (a === 'undo') st.fix = 0;
    if (a === 'fact') st.fact = 1;
    draw(false); say(); ring(false);
    if (a === 'edit' && st.edit) $('#d-txt').focus({ preventScroll: true });
    if (a === 'kw' && innerWidth <= 1180) $('#d-why').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    var f = !isNaN(i) && $('[data-a="' + a + '"][data-i="' + i + '"]', main);
    if (f) f.focus({ preventScroll: true });
  });
  go(0, true);
})();
