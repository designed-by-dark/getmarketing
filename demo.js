/* Product demo for /demo/ and /de/demo/: "your team is ready", then the dashboard with a short tour, then free clicking.
   GetMarketing itself is the example company.
   Screens, labels, colours and the tour follow the real app. Search volumes are real: DE = DataForSEO, Germany; EN = Google Ads via
   DataForSEO, United States; fetched 31 Dec 2026. Website findings come from our own SEO check. Results: published Lovelaice case study. */
(function () {
  'use strict';
  var de = document.documentElement.lang === 'de', t = function (en, d) { return de ? d : en; };
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var SIGNUP = 'https://app.getmarketing.team/registrieren', CTA = t('Analyse my website for free', 'Website kostenlos analysieren'), nf = function (n) { return n.toLocaleString(de ? 'de-DE' : 'en-US'); };
  var app = $('.app'), main = $('.main'), side = $('.side'), stage = $('.stage'), tour = $('.tour');
  function fresh() { return { art: 0, edit: 0, no: 0, posts: [0, 0, 0], open: [0, 0, 0], fix: 0, fact: 0 }; }
  var st = fresh();
  var P = {
    overview: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
    calendar: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 2v3M3 9h18M8 2v3M17 13h-6M13 17H7M7 13h.01M17 17h.01"/>',
    plan: '<path d="M8 2v3M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/>',
    results: '<path d="M16 7h6v6"/><path d="m22 7-8.500 8.500-5-5L2 17"/>',
    about: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.500 14.500 0 0 0 0 20 14.500 14.500 0 0 0 0-20M2 12h20"/>',
    chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.290a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
    updown: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>', left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', arrow: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m16 9-5.500 5.500L8 12"/>', tick: '<path d="M20 6 9 17l-5-5"/>',
    pen: '<path d="M13 21h8M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.320a2 2 0 0 0 .83-.497z"/>',
    guide: '<path d="M12 5v16M20 19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4a5 5 0 0 0-4 2 5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>',
    post: '<path d="M22 17a2 2 0 0 1-2 2H6.800a2 2 0 0 0-1.400.6l-2.200 2.200A.7.7 0 0 1 2 21.300V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2zM7 11h10M7 15h6M7 7h8"/>',
    page: '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
    fix: '<path d="m21 21-4.340-4.340"/><circle cx="11" cy="11" r="8"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + '</svg>'; }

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
  function bar(ok, text, a, more) { return '<div class="sb">' + (ok ? '<p class="done" role="status">' + ic('check') + text + '</p><button class="btn alt" data-v="overview">' + t('To the overview', 'Zur Übersicht') + '</button>' : '<button class="btn" data-a="' + a + '">' + APP + '</button>') + (more || '') + '</div>'; }
  function back() { return '<button class="back" data-v="plan">' + ic('left') + t('To the plan', 'Zum Plan') + '</button>'; }
  function task(title, ok, proof, note) {
    return back() + '<h2>' + title + '</h2><p class="sub">' + t('GetMarketing does this', 'GetMarketing macht das') + ' · <b>' + (ok || t('Ready for approval', 'Zur Freigabe')) + '</b></p><div class="card ev"><p><span>' + t('Evidence', 'Beleg') + '</span>' + proof + '</p><p class="ok">' + ic('check') + (note || t('checked: facts, voice, production', 'geprüft: Fakten, Stimme, Produktion')) + '</p></div>';
  }
  function dl(a) { return '<div class="card ab" id="d-ab"><h3>' + t('What it is about', 'Worum es geht') + '</h3><dl>' + a.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl></div>'; }
  function wait() { return (st.art ? 0 : 1) + (st.posts[0] ? 0 : 1) + (st.fix ? 0 : 1); }
  function next() { return !st.art ? 'article' : !st.posts[0] ? 'social' : !st.fix ? 'site' : 'calendar'; }
  function row(kind, title, who, why, v) { return '<button class="tk" data-v="' + v + '"><i>' + ic(kind) + '</i><span><b>' + title + '</b>' + who + '<small>' + why + '</small></span>' + ic('right') + '</button>'; }

  var V = {
    overview: function () {
      var w = wait(), n = next(), H = { article: [t('Approve the guide', 'Gib den Ratgeber frei'), GUIDE + Q(GK)], social: [t('Approve the post', 'Gib den Post frei'), t('LinkedIn post: Plenty of clicks, no enquiries', 'LinkedIn-Post: Viele Klicks, keine Anfragen')], site: [t('Approve the fix', 'Gib die Korrektur frei'), t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern')], calendar: [t('All done for this week', 'Für diese Woche alles erledigt'), t('Your team carries on.', 'Dein Team macht weiter.')] }[n];
      var pc = function (v, k, x, ok) { return '<button data-v="' + v + '"><span>' + k + '<b>' + x + '</b></span><em>' + (ok ? t('Approved', 'Freigegeben') : t('Waiting for you', 'Wartet auf dich')) + '</em>' + ic('right') + '</button>'; };
      return '<h2>' + t('Welcome to your marketing team', 'Willkommen bei deinem Marketing-Team') + '</h2><p class="sub">' + (w ? t(w + (w > 1 ? ' pieces are' : ' piece is') + ' waiting for you this week.', 'Diese Woche ' + (w > 1 ? 'warten ' + w + ' Entwürfe' : 'wartet 1 Entwurf') + ' auf dich.') : t('Nothing is waiting for you this week.', 'Diese Woche wartet nichts auf dich.')) + '</p><div class="hero2"><div class="nxc" id="d-next"><p>' + t('Up next', 'Als Nächstes') + '</p><h3>' + H[0] + '</h3><p>' + H[1] + '</p><div class="pcs" id="d-pcs"><p>' + t('Your first pieces', 'Deine ersten Beiträge') + '</p>' + pc('article', t('Guide', 'Ratgeber'), t('Automating SEO: what is safe', 'SEO automatisieren: was sicher geht'), st.art) + pc('social', 'Post', t('Plenty of clicks, no enquiries', 'Viele Klicks, keine Anfragen'), st.posts[0]) + '</div><button class="lime" data-v="' + n + '">' + t('View', 'Ansehen') + '</button></div><div class="card nums"><p><b>' + w + '</b>' + t('open', 'offen') + '</p><p><b>' + (9 - w - st.fix) + '</b>' + t('scheduled', 'geplant') + '</p><p><b>' + st.fix + t(' of 9', ' von 9') + '</b>live</p></div></div><h3 class="h">' + t('This week', 'Diese Woche') + '</h3><div class="card">' + tasks() + '</div>';
    },
    plan: function () {
      var L = [[2, t('Page on “ai marketing agency”', 'Seite zu „marketing agentur“'), 'page', t('Post: What does an approval take?', 'Post: Wie lange dauert eine Freigabe?')], [3, t('Guide on “ai marketing”', 'Ratgeber zu „ki marketing“'), 'guide', t('Post: One topic, three formats', 'Post: Ein Thema, drei Formate')], [4, t('Guide on “ai seo”', 'Ältere Ratgeber aktualisieren'), 'guide', t('Post: What we learned this month', 'Post: Was wir diesen Monat gelernt haben')]];
      return '<h2>' + t('Your plan', 'Dein Plan') + '</h2><p class="sub">' + t('Four weeks, already filled.', 'Vier Wochen, schon gefüllt.') + '</p><div class="card" id="d-plan"><p class="wkh"><b>' + t('Week 1', 'Woche 1') + '</b> ' + t('Fix the basics and publish the first guide', 'Grundlagen legen und den ersten Ratgeber veröffentlichen') + '</p>' + tasks() + '</div>' + L.map(function (l) { return '<div class="card wk"><p class="wkh"><b>' + t('Week ', 'Woche ') + l[0] + '</b></p><p>' + ic(l[2]) + l[1] + '</p><p>' + ic('post') + l[3] + '</p></div>'; }).join('');
    },
    article: function () {
      var ce = st.edit ? ' contenteditable="true" spellcheck="false"' : '';
      return task(GUIDE + Q(M), st.art && t('Approved', 'Freigegeben'), Q(GK) + ': ' + nf(GN) + t(' searches a month', ' Suchen im Monat')) + '<div class="doc"><div><p class="mu">' + t('This is how the post will look on your website.', 'So sieht der Beitrag auf deiner Website aus.') + '</p><div class="txt' + (st.edit ? ' ed' : '') + '" id="d-txt"' + ce + '><p>' + TX[0] + '</p><h3>' + TX[1] + '</h3><p>' + TX[2] + '</p><h3>' + TX[3] + '</h3><p>' + TX[4] + '</p></div></div>' + dl([[t('Search term', 'Suchbegriff'), M], [t('Searches per month', 'Suchen im Monat'), nf(GN)], [t('Why this text', 'Warum dieser Text'), '<span class="p">' + t('Fewer searches with a clear problem behind them. That is why this guide comes first.', 'Wenige Suchen, aber wer das eingibt, sucht genau so ein Werkzeug. Deshalb kommt dieser Ratgeber zuerst.') + '</span>']]) + '</div>' + (st.no ? '<p class="note" role="status">' + t('In your account you write what is missing here, and the text comes back revised.', 'In deinem Konto schreibst du hier, was fehlt, und bekommst den Text überarbeitet zurück.') + '</p>' : '') +
        bar(st.art, t('Approved. Goes live on Tuesday.', 'Freigegeben. Geht am Dienstag online.'), 'art', st.art ? '' : '<button class="btn alt" data-a="edit">' + ic('pen') + (st.edit ? t('Save', 'Speichern') : t('Edit yourself', 'Selbst bearbeiten')) + '</button><button class="btn alt" data-a="no">' + t('Reject with comment', 'Ablehnen mit Kommentar') + '</button>');
    },
    social: function () {
      return task('Post: ' + t('Plenty of clicks, no enquiries', 'Viele Klicks, keine Anfragen'), st.posts[0] && t('Approved', 'Freigegeben'), t('fits the topics on the website', 'passt zu den Themen der Website')) + '<p class="mu">' + t('Preview in the feed, next to it posts from two other brands', 'Vorschau im Feed, daneben Posts von zwei anderen Marken') + '</p><div class="feed" id="d-post">' + POSTS.map(function (p, i) { return '<article class="li"><div class="li-h">' + p.logo + '<p><b>' + p.n + '</b>' + t('1h', '1 Std.') + '</p></div><p class="li-t"' + (p.en ? ' lang="en"' : '') + '>' + p.a + ' ' + (st.open[i] ? p.r : '<button data-a="more" data-i="' + i + '">' + t('…more', '…mehr') + '</button>') + '</p><div class="li-m"><div class="sl">' + p.img.map(function (x, k) { return '<img src="/img/product/band/' + x + '.webp" width="400" height="500" alt="' + p.n + ' ' + (k + 1) + '">'; }).join('') + '</div>' + (p.img.length > 1 ? '<button data-a="sl" data-i="-1" aria-label="' + t('Previous slide', 'Vorherige Folie') + '">‹</button><button data-a="sl" data-i="1" aria-label="' + t('Next slide', 'Nächste Folie') + '">›</button>' : '') + '</div><div class="li-a" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1 2.500 3L13 9h5.500a2 2 0 0 1 2 2.400l-1.300 7A2 2 0 0 1 17.200 20H7"/></svg><svg viewBox="0 0 24 24"><path d="M4 5h16v11H11l-4 4v-4H4z"/></svg><svg viewBox="0 0 24 24"><path d="M7 7h10v7M17 7l3 3m-3-3-3 3M17 17H7v-7M7 17l-3-3m3 3 3-3"/></svg><svg viewBox="0 0 24 24"><path d="M21 3 3 10l7 3 3 7z"/></svg></div></article>'; }).join('') + '</div>' + bar(st.posts[0], t('Approved. Scheduled for Thursday.', 'Freigegeben. Geplant für Donnerstag.'), 'okpost');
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
    chat: function () {
      return '<h2>' + t('Ask GetMarketing', 'Frag GetMarketing') + '</h2><p class="sub">' + t('In your account you chat with your marketing team here at any time.', 'In deinem Konto chattest du hier jederzeit mit deinem Marketing-Team.') + '</p><div class="card pad"><p>' + t('It starts with your website: free, and your plan is ready in about ten minutes.', 'Los geht es mit deiner Website: kostenlos, und dein Plan steht in etwa zehn Minuten.') + '</p><a class="btn" href="' + SIGNUP + '">' + CTA + '</a></div>';
    }
  };
  function tasks() {
    var we = t('GetMarketing does this · ', 'GetMarketing macht das · '), F = t('Ready for approval', 'Zur Freigabe'), G = t('Approved', 'Freigegeben');
    return row('fix', t('Improve the heading on 1 page', 'Überschrift auf 1 Seite verbessern'), we + '<em>' + (st.fix ? 'Live' : F) + '</em>', t('Why now: takes you ten seconds and helps right away.', 'Warum jetzt: Kostet dich zehn Sekunden und hilft sofort.'), 'site') +
      row('guide', GUIDE + Q(GK), we + '<em>' + (st.art ? G : F) + '</em>', t('Evidence: ', 'Beleg: ') + nf(GN) + t(' searches a month', ' Suchen im Monat'), 'article') +
      row('post', t('LinkedIn post: Plenty of clicks, no enquiries', 'LinkedIn-Post: Viele Klicks, keine Anfragen'), we + '<em>' + (st.posts[0] ? G : F) + '</em>', t('Goal: enquiries from your network', 'Ziel: Anfragen aus deinem Netzwerk'), 'social');
  }
  /* tour stations: [view, lit place, title, text] */
  var T = [
    ['overview', '#d-next', t('This is your overview', 'Das ist deine Übersicht'), t('This always shows you first what comes next. That is all you need to remember.', 'Hier siehst du immer zuerst, was als Nächstes dran ist. Mehr musst du dir nicht merken.')],
    ['overview', '#d-pcs', t('You approve, we do the rest', 'Du gibst frei, wir machen den Rest'), t('Your team writes the texts. You read them, approve them or tell us what to change. Nothing goes out without your yes.', 'Dein Team schreibt die Texte. Du liest sie, gibst sie frei oder sagst, was anders sein soll. Ohne dein Ja geht kein Beitrag raus.')],
    ['article', '#d-txt', t('Your guides', 'Deine Ratgeber'), t('A finished text for a term people really search for. After your approval it goes live on WordPress, Shopify or TYPO3.', 'Ein fertiger Text zu einem Begriff, nach dem wirklich gesucht wird. Nach deiner Freigabe geht er auf WordPress, Shopify oder TYPO3 online.')],
    ['social', '#d-post', t('Your posts', 'Deine Posts'), t('This is how they appear on LinkedIn. Colours and fonts come from your website, that’s why every brand looks different.', 'So erscheinen sie auf LinkedIn. Farben und Schriften kommen von deiner Website, deshalb sieht jede Marke anders aus.')],
    ['site', '#d-ch', t('Fixes on your website', 'Korrekturen auf deiner Website'), t('You see before and after. If you change your mind later, you undo it.', 'Du siehst vorher und nachher. Überlegst du es dir später anders, nimmst du es zurück.')],
    ['calendar', '#d-cal', t('Your calendar', 'Dein Kalender'), t('Here you see which piece is planned for which day.', 'Hier siehst du, welcher Beitrag wann geplant ist.')],
    ['results', '#d-k', t('Your results', 'Deine Ergebnisse'), t('Here you see what your marketing brings. These are real numbers from our client Lovelaice.', 'Hier siehst du, was dein Marketing bringt. Das sind echte Zahlen unseres Kunden Lovelaice.')],
    ['overview', '[data-v=chat]', t('Questions? Just write to us', 'Fragen? Schreib uns einfach'), t('Here you can chat with your marketing team at any time. And now it’s your website’s turn.', 'Hier kannst du jederzeit mit deinem Marketing-Team chatten. Und jetzt ist deine Website dran.')]];
  var NAV = [['overview', t('Overview', 'Übersicht')], ['calendar', t('Calendar', 'Kalender')], ['plan', 'Plan'], ['results', t('Results', 'Ergebnisse')], ['about', t('About you', 'Über dich')], ['chat', t('Ask GetMarketing', 'Frag GetMarketing')]];
  var at = -1, shown = '', hole = $('.hole'), card = $('.tour-c');

  side.insertAdjacentHTML('beforeend', '<p class="dom">' + ic('globe') + '<span></span>' + ic('updown') + '</p>' + NAV.map(function (k) { return '<button data-v="' + k[0] + '">' + ic(k[0]) + '<span>' + k[1] + '</span></button>'; }).join(''));
  function track(name, p) {
    try {
      if (window.amplitude && window.amplitude.track) window.amplitude.track(name, p);
      if (window.gtag) window.gtag('event', name.toLowerCase().replace(/ /g, '_'), p);
    } catch (e) {}
  }
  function draw(top) {
    var y = main.scrollTop;
    main.innerHTML = '<div class="v"' + (top ? '' : ' style="animation:none"') + '><p class="demo-b"><span>' + t('You are in the demo with our website.', 'Du bist in der Demo mit unserer Website.') + '</span><button data-a="tour">' + t('Watch the tour again', 'Tour noch mal ansehen') + '</button><a href="' + SIGNUP + '">' + CTA + '</a></p>' + V[shown]() + '</div>';
    main.scrollTop = top ? 0 : y;
  }
  function open(v) {
    var on = { article: 'plan', social: 'plan', site: 'plan' }[v] || v, same = v === shown;
    shown = v; if (!same) draw(true);
    $('.dom span', side).textContent = v === 'results' ? 'Lovelaice' : 'getmarketing.team';
    $$('button', side).forEach(function (b) { var is = b.dataset.v === on; b.classList.toggle('on', is); if (is) { b.setAttribute('aria-current', 'page'); if (innerWidth <= 820) side.scrollLeft = b.offsetLeft - 60; } else b.removeAttribute('aria-current'); });
  }
  /* light around the place, card beside it; on small screens the card sits at the bottom edge */
  function place() {
    if (at < 0) return;
    var el = $(T[at][1], app); if (!el) return;
    var G = 16, vw = innerWidth, vh = innerHeight, phone = vw <= 820, inMain = main.contains(el), M = main.getBoundingClientRect(), W = Math.min(380, vw - 2 * G), y;
    card.style.width = W + 'px'; card.classList.toggle('slim', W < 335);
    var H = card.offsetHeight, end = phone ? vh - H - 2 * G : vh - G, r = el.getBoundingClientRect();
    if (inMain) { y = r.top - M.top + main.scrollTop; main.scrollTop = M.top + y + r.height + 10 <= Math.min(end, M.bottom) ? 0 : y - 18; r = el.getBoundingClientRect(); }
    else if (phone) { side.scrollLeft = el.offsetLeft - 60; r = el.getBoundingClientRect(); }
    var pad = 5, top = Math.max(r.top - pad, inMain ? M.top + 4 : 4), bot = Math.min(r.bottom + pad, inMain ? Math.min(M.bottom - 4, end) : end), l = Math.max(r.left - pad, 4), w = Math.min(r.right + pad, vw - 4) - l;
    var x;
    if (phone) { x = (vw - W) / 2; y = vh - H - G; }
    else {
      y = Math.min(Math.max(r.top, G), vh - H - G);
      if (r.right + G + W + G <= vw) x = r.right + G;
      else if (r.left - G - W >= G) x = r.left - G - W;
      else if (r.bottom + G + H + G <= vh) { x = r.left; y = r.bottom + G; }
      else { x = r.left - G - W < G && r.left > 230 ? G : vw - W - 2 * G; y = vh - H - 2 * G; if (x === G) { W = Math.min(W, r.left - 2 * G); card.style.width = W + 'px'; y = Math.max(M.top + G, 0); } }
    }
    hole.style.cssText = 'top:' + top + 'px;left:' + l + 'px;width:' + w + 'px;height:' + (bot - top) + 'px;border-radius:' + (parseFloat(getComputedStyle(el).borderTopLeftRadius) + pad) + 'px';
    card.classList.toggle('slim', W < 335); card.style.left = x + 'px'; card.style.top = y + 'px';
  }
  function step(i) {
    at = Math.max(0, Math.min(T.length - 1, i));
    var s = T[at], last = at === T.length - 1;
    open(s[0]); tour.hidden = false; app.inert = true;
    card.innerHTML = '<div aria-live="polite"><p class="tour-n">' + (at + 1) + t(' of ', ' von ') + T.length + '</p><h3 id="tour-h">' + s[2] + '</h3><p>' + s[3] + '</p></div><div class="tour-b"><button class="skip">' + (last ? t('Look around first', 'Erst umsehen') : t('Skip', 'Überspringen')) + '</button>' + (at ? '<button class="btn alt bk">' + t('Back', 'Zurück') + '</button>' : '') + (last ? '<a class="btn" href="' + SIGNUP + '">' + t('Start for free', 'Kostenlos starten') + '</a>' : '<button class="btn nx">' + t('Next', 'Weiter') + '</button>') + '</div>';
    place(); card.focus({ preventScroll: true });
    track(last ? 'Demo Completed' : 'Demo Step Viewed', { step: at + 1, view: s[0], lang: c });
  }
  function end() { track('Demo Tour Closed', { step: at + 1, lang: c }); at = -1; tour.hidden = true; app.inert = false; main.scrollTop = 0; main.focus({ preventScroll: true }); }
  card.addEventListener('click', function (e) { if (e.target.closest('.nx')) step(at + 1); else if (e.target.closest('.bk')) step(at - 1); else if (e.target.closest('.skip')) end(); });
  document.addEventListener('keydown', function (e) {
    if (at < 0) return;
    if (e.key === 'Escape') end(); else if (e.key === 'ArrowRight' && at < T.length - 1) step(at + 1); else if (e.key === 'ArrowLeft' && at) step(at - 1);
  });
  addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  main.addEventListener('load', place, true);
  side.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { open(b.dataset.v); track('Demo Action', { action: 'nav', view: shown, lang: c }); } });
  function start() { stage.hidden = true; app.hidden = false; step(0); }
  $('.go', stage).addEventListener('click', start);
  if ($('.go', stage).dataset.c) start(); /* clicked before this script was ready */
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
    if (a === 'sl') { slide($('.sl', b.parentNode), i); return; }
    track('Demo Action', { action: a, view: shown, lang: c });
    if (a === 'tour') { step(0); return; }
    if (a === 'edit') { if (st.edit) $$('p,h3', $('#d-txt')).forEach(function (n, k) { if (k < 5) TX[k] = n.textContent; }); st.edit = !st.edit; st.no = 0; }
    if (a === 'art') { st.art = 1; st.edit = st.no = 0; }
    if (a === 'no') st.no = 1;
    if (a === 'more') st.open[i] = 1;
    if (a === 'okpost') st.posts[0] = 1;
    if (a === 'fix') st.fix = 1;
    if (a === 'undo') st.fix = 0;
    if (a === 'fact') st.fact = 1;
    draw(false);
    if (a === 'edit' && st.edit) $('#d-txt').focus({ preventScroll: true });
  });
})();
