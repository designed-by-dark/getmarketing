#!/usr/bin/env python3
"""Pricing and Enterprise pages (EN + DE), in the homepage design.

Nav, footer, pricing cards and the lead form are taken from index.html / de/index.html,
so a change there shows up here after the next run. The copy follows the offer structure
(getmarketing-research/angebot-struktur-de.md): only what really exists, prices with "from".
  python3 _tools/build_static_pages.py
Writes pricing/index.html, de/preise/index.html, enterprise/index.html, de/enterprise/index.html,
support/index.html, de/support/index.html.
"""
import html, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from site_faq import FAQ, faq_section, faq_ld
from no_orphans import fix

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://getmarketing.team"
HOME = {"en": ROOT / "index.html", "de": ROOT / "de" / "index.html"}
HOME_URL = {"en": "/", "de": "/de/"}
PATHS = {"pricing": {"en": "/pricing/", "de": "/de/preise/"}, "enterprise": {"en": "/enterprise/", "de": "/de/enterprise/"},
         "support": {"en": "/support/", "de": "/de/support/"}}
SUPPORT_MAIL = "darya@getmarketing.team"
SUPPORT_WA = "https://wa.me/491603030242"


def home_parts(lang):
    s = HOME[lang].read_text()
    home = HOME_URL[lang]
    nav = re.search(r"<nav>.*?</nav>", s, re.S).group(0).replace('<a href="#" class="nav-logo">', f'<a href="{home}" class="nav-logo">')
    foot = re.search(r'<footer class="ft">.*?</footer>', s, re.S).group(0).replace('<a href="#" class="ft-logo">', f'<a href="{home}" class="ft-logo">')
    foot = re.sub(r'href="#(?!start)', f'href="{home}#', foot)
    offer = re.search(r'<section id="(?:pricing|preise)" class="offer-section">.*?</section>', s, re.S).group(0)
    offer = re.sub(r'<section id="(?:pricing|preise)"', '<section id="plans"', offer, count=1)
    offer = re.sub(r'\s*<a class="offer-more"[^>]*>.*?</a>', "", offer)  # already on the pricing page
    lead = re.search(r'<section id="start" class="lead-section">.*?</section>', s, re.S).group(0)
    return nav, foot, offer, lead


def ul(items, cls="lp-checks"):
    return f'<ul class="{cls}">' + "".join(f"<li>{i}</li>" for i in items) + "</ul>"


def split(h2, body, k="", flip=False, sid=""):
    return (f'<section class="lp-sec lp-split{" lp-flip" if flip else ""}"{f" id={chr(34)}{sid}{chr(34)}" if sid else ""}><div class="wrap lp-split-grid">'
            f'<div class="lp-split-head reveal">{f"<span class={chr(34)}lp-k{chr(34)}>{k}</span>" if k else ""}<h2>{h2}</h2></div>'
            f'<div class="lp-split-body reveal">{body}</div></div></section>')


def cards(h2, items, k="", sub="", sid=""):
    c = "".join(f'<div class="lpc-card"><span class="lp-num">{n}</span><h3>{t}</h3><p>{p}</p></div>' for n, t, p in items)
    return (f'<section class="lp-sec"{f" id={chr(34)}{sid}{chr(34)}" if sid else ""}><div class="wrap"><div class="sec-head reveal">'
            f'{f"<span class={chr(34)}lp-k{chr(34)}>{k}</span>" if k else ""}<h2>{h2}</h2>{f"<p class={chr(34)}sec-sub{chr(34)}>{sub}</p>" if sub else ""}</div>'
            f'<div class="lp-body reveal"><div class="lpc-cards">{c}</div></div></div></section>')


def table(h2, head, rows, k="", after=""):
    th = "".join(f'<th{" class=" + chr(34) + "gm" + chr(34) if i == len(head) - 1 else ""}>{h}</th>' for i, h in enumerate(head))
    tr = "".join("<tr>" + "".join(f'<td{" class=" + chr(34) + "gm" + chr(34) if i == len(r) - 1 else ""}>{c}</td>' for i, c in enumerate(r)) + "</tr>" for r in rows)
    return (f'<section class="lp-sec lp-cmp"><div class="wrap"><div class="sec-head reveal">{f"<span class={chr(34)}lp-k{chr(34)}>{k}</span>" if k else ""}<h2>{h2}</h2></div>'
            f'<div class="lp-table reveal"><table><thead><tr>{th}</tr></thead><tbody>{tr}</tbody></table></div>'
            f'{f"<div class={chr(34)}lp-after reveal{chr(34)}><p>{after}</p></div>" if after else ""}</div></section>')


def steps(h2, items, k="", sub=""):
    li = "".join(f'<div class="lpc-card ent-step"><span class="lp-num">{n}</span><h3>{t}</h3><p class="ent-price">{price}</p>{ul(pts, "ent-pts")}</div>' for n, t, price, pts in items)
    return (f'<section class="lp-sec" id="stages"><div class="wrap"><div class="sec-head reveal">{f"<span class={chr(34)}lp-k{chr(34)}>{k}</span>" if k else ""}<h2>{h2}</h2>'
            f'{f"<p class={chr(34)}sec-sub{chr(34)}>{sub}</p>" if sub else ""}</div><div class="lp-body reveal"><div class="lpc-cards ent-steps">{li}</div></div></div></section>')


PRICE_CSS = """<style>
  /* Enterprise band: a different offer, shown as one dark card with a clear call to action */
  .px-ent { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(24px, 4vw, 56px); align-items: center; border-radius: 28px;
            padding: clamp(30px, 5vw, 60px); color: #fff; box-shadow: var(--card-shadow);
            background: radial-gradient(520px 300px at 92% 0%, rgba(82,183,136,.32), transparent 70%), #121614; }
  .px-ent .lp-k { color: var(--lime); }
  .px-ent h2 { font-size: clamp(30px, 3.6vw, 46px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.08; color: #fff; }
  .px-ent > div > p { margin-top: 16px; font-size: 17px; line-height: 1.65; color: rgba(255,255,255,.78); max-width: 52ch; }
  .px-ent ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
  .px-ent li { padding: 14px 16px; border-radius: 14px; background: rgba(255,255,255,.06); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08);
               font-size: 15px; line-height: 1.5; color: rgba(255,255,255,.82); text-wrap: pretty; }
  .px-ent li b { display: block; color: #fff; font-weight: 650; margin-bottom: 2px; }
  .px-ent .px-ent-foot { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 28px;
                         padding-top: 22px; border-top: 1px solid rgba(255,255,255,.12); }
  .px-ent .px-ent-foot p { font-size: 15px; color: rgba(255,255,255,.7); margin: 0; }
  .px-ent .px-ent-foot .btn-hero { text-decoration: none; }
  @media (max-width: 900px) { .px-ent { grid-template-columns: 1fr; } }
  /* scope: what stays out, as equal tiles without check marks */
  .px-scope { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-top: 8px; }
  .px-scope > div { display: flex; flex-direction: column; gap: 8px; background: #fff; border-radius: 20px; padding: 24px 22px; box-shadow: var(--card-shadow); }
  .px-scope small { align-self: flex-start; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #8A8F8B;
                    border: 1px solid #DADCD7; border-radius: 6px; padding: 3px 8px; }
  .px-scope b { font-size: 18px; font-weight: 700; letter-spacing: -0.02em; color: var(--black); margin-top: 6px; }
  .px-scope p { font-size: 15px; line-height: 1.6; color: #4A504C; text-wrap: pretty; }
  @media (max-width: 1000px) { .px-scope { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 560px) { .px-scope { grid-template-columns: 1fr; } }
  /* price ladder: three equal tiles, from the most expensive option to ours */
  .px-ladder { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  .px-ladder > div { display: flex; flex-direction: column; gap: 6px; background: #fff; border-radius: 22px; padding: 28px 26px; box-shadow: var(--card-shadow); }
  .px-ladder small { font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #6B706C; }
  .px-ladder b { font-size: clamp(26px, 2.6vw, 34px); font-weight: 700; letter-spacing: -0.03em; color: var(--black); line-height: 1.1; margin-top: 6px; }
  .px-ladder p { margin-top: 6px; font-size: 15.5px; line-height: 1.6; color: #4A504C; text-wrap: pretty; }
  .px-ladder > div.px-us { background: var(--forest); }
  .px-ladder > div.px-us small { color: var(--lime); }
  .px-ladder > div.px-us b { color: #fff; }
  .px-ladder > div.px-us p { color: rgba(255,255,255,.8); }
  .px-note { margin: 22px auto 0; max-width: 62ch; text-align: center; font-size: 15.5px; line-height: 1.6; color: #4A504C; }
  @media (max-width: 800px) { .px-ladder { grid-template-columns: 1fr; } }
</style>"""


def ent_band(k, h2, p, points, foot, btn, href):
    li = "".join(f"<li><b>{t}</b>{d}</li>" for t, d in points)
    return (f'<section class="lp-sec"><div class="wrap"><div class="px-ent reveal"><div><span class="lp-k">{k}</span><h2>{h2}</h2><p>{p}</p></div>'
            f'<ul>{li}</ul><div class="px-ent-foot"><p>{foot}</p><a class="btn-hero" href="{href}">{btn}&nbsp;→</a></div></div></div></section>')


def scope(k, h2, sub, label, items):
    tiles = "".join(f"<div><small>{label}</small><b>{t}</b><p>{d}</p></div>" for t, d in items)
    return (f'<section class="lp-sec"><div class="wrap"><div class="sec-head reveal"><span class="lp-k">{k}</span><h2>{h2}</h2>'
            f'<p class="sec-sub">{sub}</p></div><div class="px-scope reveal">{tiles}</div></div></section>')


def ladder(k, h2, sub, items, note):
    tiles = "".join(f'<div{" class=" + chr(34) + "px-us" + chr(34) if i == len(items) - 1 else ""}><small>{a}</small><b>{b}</b><p>{c}</p></div>'
                    for i, (a, b, c) in enumerate(items))
    return (f'<section class="lp-sec"><div class="wrap"><div class="sec-head reveal"><span class="lp-k">{k}</span><h2>{h2}</h2>'
            f'<p class="sec-sub">{sub}</p></div><div class="px-ladder reveal">{tiles}</div><p class="px-note reveal">{note}</p></div></section>')


EXTRA_CSS = """<style>
  .lp-hero .hero-row .btn-hero { text-decoration: none; display: inline-block; }
  .ent-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (min-width: 1100px) { .ent-steps { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  @media (max-width: 640px) { .ent-steps { grid-template-columns: 1fr; } }
  .ent-step .ent-price { font-size: 22px !important; font-weight: 700; letter-spacing: -.02em; color: var(--black) !important; }
  .ent-step:nth-child(4n+1) .ent-price { color: #fff !important; }
  .ent-pts { list-style: none; padding: 0; margin: 4px 0 0; display: grid; gap: 8px; font-size: 15px; line-height: 1.5; color: #4A504C; }
  .ent-pts li { position: relative; padding-left: 18px; }
  .ent-pts li::before { content: "✓"; position: absolute; left: 0; color: var(--forest); font-weight: 700; }
  .ent-step:nth-child(4n+1) .ent-pts li { color: rgba(255,255,255,.8); }
  .ent-step:nth-child(4n+1) .ent-pts li::before { color: var(--lime); }
  .lp-sec .sec-sub { margin-top: 14px; font-size: 17px; line-height: 1.6; color: #4A504C; }
  #plans { padding-top: 24px; }
  .sup-row { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
  .lp-hero:has(.sup-row) { padding-bottom: 56px; }
  .lp-hero .hero-row .sup-row a { text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 10px; line-height: 1.2; }
  .sup-row .btn-mail { padding: 13px 24px; border-radius: 12px; border: 1px solid rgba(255,255,255,.35); color: #fff; font-weight: 600; font-size: 15px; }
  .sup-row svg { width: 20px; height: 20px; flex: none; display: block; }
  #contact.lp-sec, #kontakt.lp-sec { padding-top: 48px; padding-bottom: 40px; }
  @media (max-width: 640px) { .lp-hero .hero-row .sup-row a { width: 100%; } }
  .sup-card a.sup-link { margin-top: auto; font-weight: 700; color: var(--forest); text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
  .lpc-card:nth-child(4n+1) a.sup-link { color: var(--lime); }
  @media print { nav, footer, .lead-section, .lp-hero .hero-row, .hero-dare { display: none !important; } }
</style>"""


def page(lang, key, title, desc, h1, sub, action, dare, body, ld, alt_lang_url, hero_extra=""):
    nav, foot, offer, lead = home_parts(lang)
    url = SITE + PATHS[key][lang]
    other = "de" if lang == "en" else "en"
    nav = re.sub(r'(<a href=")[^"]*(" class="nav-lang")', lambda m: m.group(1) + alt_lang_url + m.group(2), nav, count=1)
    nav = nav.replace('id="switch-de"', 'id="switch-de"')
    body = body.replace("{OFFER}", offer).replace("{LEAD}", lead)
    hreflang = (f'<link rel="alternate" hreflang="{lang}" href="{url}" />\n'
                f'<link rel="alternate" hreflang="{other}" href="{SITE + PATHS[key][other]}" />\n'
                f'<link rel="alternate" hreflang="x-default" href="{SITE + PATHS[key]["en"]}" />')
    crumbs = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "GetMarketing", "item": SITE + HOME_URL[lang]},
        {"@type": "ListItem", "position": 2, "name": re.sub(r"\s*·.*", "", title), "item": url}]}
    lds = "\n".join(ld + ['<script type="application/ld+json">\n' + json.dumps(crumbs, ensure_ascii=False, indent=1) + "\n</script>"])
    t = html.escape(title, quote=True); d = html.escape(desc, quote=True)
    out = f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{t}</title>
<meta name="description" content="{d}" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="{url}" />
{hreflang}
<meta property="og:type" content="website" />
<meta property="og:url" content="{url}" />
<meta property="og:title" content="{t}" />
<meta property="og:description" content="{d}" />
<meta property="og:image" content="{SITE}/logo.jpg" />
<meta property="og:site_name" content="GetMarketing" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="/logo.jpg" />
<!-- Analytics (Google Analytics 4 + Amplitude EU) are loaded consent-gated via /analytics.js -->
{lds}
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/home.css?v=1" />
<link rel="stylesheet" href="/home-hero.css?v=17" />
<link rel="stylesheet" href="/theme.css?v=33" />
<link rel="stylesheet" href="/landing.css?v=4" />
{EXTRA_CSS}
<script defer src="/site.js?v=6"></script>
<script defer src="/home.js?v=10"></script>
<script defer src="/analytics.js?v=3"></script>
<script defer src="/nav-menu.js?v=3"></script>
</head>
<body class="lp">
<!-- generated by _tools/build_static_pages.py, edit the script, not this file -->
{nav}

<header class="hero hero-light lp-hero">
  <div class="wrap">
    <h1>{h1}</h1>
    <p class="sub">{sub}</p>
    <div class="hero-row">
      {action}
    </div>
    <p class="hero-dare">{dare}</p>
  </div>
  {hero_extra}
</header>

{body}

{foot}
</body>
</html>
'''
    path = ROOT / PATHS[key][lang].strip("/") / "index.html"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(fix(out))
    print("page", path.relative_to(ROOT))


def form(lang, btn, facts=None):
    """Hero form. `facts` is the small line under it; every page passes its own, the homepage line stays on the homepage."""
    ph = "yourcompany.com" if lang == "en" else "deinefirma.de"
    lbl = "Your website" if lang == "en" else "Deine Website"
    facts = facts or ("Free, with real search data for your&nbsp;website" if lang == "en" else "Kostenlos, mit echten Suchdaten zu deiner&nbsp;Website")
    return (f'<form class="hero-url" action="https://app.getmarketing.team" method="get" data-app-start><input type="text" name="website" inputmode="url" autocomplete="url" placeholder="{ph}" aria-label="{lbl}">'
            f'<button type="submit" class="btn-hero">{btn}</button></form><p class="hero-facts">{facts}</p>')


def offer_ld(lang):
    en = lang == "en"
    data = {"@context": "https://schema.org", "@type": "Service", "name": "GetMarketing",
            "provider": {"@type": "Organization", "name": "GetMarketing", "url": SITE},
            "areaServed": ["DE", "AT", "CH"],
            "offers": [
                {"@type": "Offer", "name": "GetMarketing", "price": "249", "priceCurrency": "EUR",
                 "description": "Per domain and month, everything included" if en else "Pro Domain und Monat, alles inklusive"},
                {"@type": "Offer", "name": "GetMarketing, yearly" if en else "GetMarketing, jährlich", "price": "2490", "priceCurrency": "EUR",
                 "description": "Per domain and year, two months free" if en else "Pro Domain und Jahr, zwei Monate gratis"},
                {"@type": "Offer", "name": "Enterprise", "priceCurrency": "EUR",
                 "priceSpecification": {"@type": "PriceSpecification", "minPrice": "750", "priceCurrency": "EUR"},
                 "description": "Ongoing work from €750 a month per domain, foundation sprint from €990" if en else "Laufende Umsetzung ab 750 € im Monat pro Domain, Fundament-Sprint ab 990 €"}]}
    return '<script type="application/ld+json">\n' + json.dumps(data, ensure_ascii=False, indent=1) + "\n</script>"


# ======================================================================
# PRICING
# ======================================================================
def fq(lang, en_question):
    """FAQ item from site_faq by its English question, so the order there can change safely."""
    return FAQ[lang][[q for q, _ in FAQ["en"]].index(en_question)]


def pricing(lang):
    en = lang == "en"
    f = FAQ[lang]
    if en:
        faq_items = [
            ("I have several shops or brands. What do I pay?", "One plan per domain, all in one cockpit. Three shops cost 3 × €249 a month. There is no separate multi-brand&nbsp;plan."),
            ("Is there a setup fee?", "No. Onboarding is part of the first&nbsp;month."),
            ("What does Enterprise cost exactly?", "It starts with a free diagnosis. A foundation sprint costs from €990 one time, ongoing work from €750 a month per domain, with a minimum of 3 months and monthly after that. After the diagnosis you get a fixed offer. <a href=\"/enterprise/\">More about Enterprise</a>."),
            fq(lang, "Do you run paid ads?"), fq(lang, "Can I cancel, and what happens to my content?"), fq(lang, "When will I see results?")]
        body = "\n\n".join([
            PRICE_CSS, "{OFFER}",
            split("What the €249 plan&nbsp;includes", ul([
                "<strong>A visibility check</strong> of your website with real search data: losses, brand share, technical errors and the demand you are not reaching",
                "<strong>A plan of actions</strong>: technical fixes, new pages and posts, each with the searches it can bring and a priority",
                "<strong>Technical fixes</strong> through your CMS: redirects, category pages, titles, meta descriptions, duplicates",
                "<strong>New pages and guides</strong>, written for you and published in your shop or CMS after you approve them",
                "<strong>Content for AI answers</strong> (GEO) and LinkedIn drafts for your management",
                "<strong>An alert</strong> as soon as your visibility drops, and a <strong>monthly report</strong>: what went live, what ranks, which enquiries came in",
                "<strong>Your part:</strong> approve. You write nothing yourself"]), k="Software"),
            ent_band("Enterprise", "Or we build it for&nbsp;you",
                "Enterprise is marketing built for your company. We look at how you work and set up the marketing automation around your own processes, from content to ads. A named person runs it and owns the&nbsp;result.",
                [("Built around how you work", "Your approvals, your tools, your brands and&nbsp;markets."),
                 ("Technical work included", "Theme code, page speed and robots.txt, plus Google Ads and Shopping as an&nbsp;add-on."),
                 ("A person on every text", "Your contact checks each text before it reaches&nbsp;you.")],
                "Starts with a free diagnosis. Sprint from €990, then from €750 a month per&nbsp;domain.", "Get an offer", "/enterprise/"),
            scope("Focus", "What we leave out on&nbsp;purpose",
                "GetMarketing covers Google, AI answers and LinkedIn. In our projects these channels brought most of the enquiries, the Pareto principle in practice: about 20% of the possible channels for about 80% of the result. The rest stays out, so you have fewer decisions to&nbsp;make.",
                "Not included", [
                ("Video", "No client has asked for it, and a video stops working long before a page that&nbsp;ranks."),
                ("Paid ads", "Ads need your budget and account access. With Enterprise they are an&nbsp;add-on."),
                ("Theme code", "You get a ready brief for your developer, or we do it with&nbsp;Enterprise."),
                ("Posting for you", "You copy each LinkedIn post and publish it yourself, so there is no bot&nbsp;risk.")]),
            ladder("Context", "What €249 a month&nbsp;replaces", "Three ways to get the same work done, from the most expensive to&nbsp;ours.", [
                ("Agency", "€2,000–7,000<br>a month", "Often juniors do the work, and it is hard to trace what it&nbsp;brought."),
                ("Enterprise", "from €750<br>a month", "Built for your company, with a named person who owns the&nbsp;result."),
                ("GetMarketing", "€249<br>a month", "The full system for one website. It does the work, you&nbsp;approve.")],
                "You pay per website. There are no credits and no seat prices, so more users and approvals cost nothing&nbsp;extra."),
            faq_section(lang, faq_items, sec_id="pricing-faq"),
            "{LEAD}"])
        page(lang, "pricing", "Pricing · GetMarketing",
             "GetMarketing costs €249 a month per domain, everything included, or €2,490 a year. Enterprise with a named person starts from €750 a month. No credits, cancel monthly.",
             '<span class="hl">Pricing:</span> <span class="h1-rest">one plan per website, everything&nbsp;included</span>',
             '€249 a month per domain, cancel monthly. Or let us build and run it for your company: <a href="/enterprise/">get an Enterprise&nbsp;offer</a>.',
             form(lang, "Check my website for free", "Cheaper than your last agency’s kickoff meeting. Try it and&nbsp;see."),
             'Several websites or brands? <a href="#pricing-faq">How we bill&nbsp;→</a>',
             body, [offer_ld(lang), faq_ld(lang, faq_items)], PATHS["pricing"]["de"])
    else:
        faq_items = [
            ("Ich habe mehrere Shops oder Marken. Was zahle ich?", "Ein Tarif pro Domain, alles in einem Cockpit. Drei Shops kosten 3 × 249 € im Monat. Einen eigenen Tarif für mehrere Marken gibt es&nbsp;nicht."),
            ("Gibt es eine Einrichtungsgebühr?", "Nein. Das Onboarding ist im ersten Monat&nbsp;enthalten."),
            ("Was kostet Enterprise genau?", "Es beginnt mit einer kostenlosen Diagnose. Ein Fundament-Sprint kostet einmalig ab 990 €, die laufende Umsetzung ab 750 € im Monat pro Domain, mit 3 Monaten Mindestlaufzeit und danach monatlich kündbar. Nach der Diagnose bekommst du ein festes Angebot. <a href=\"/de/enterprise/\">Mehr zu Enterprise</a>."),
            fq(lang, "Do you run paid ads?"), fq(lang, "Can I cancel, and what happens to my content?"), fq(lang, "When will I see results?")]
        body = "\n\n".join([
            PRICE_CSS, "{OFFER}",
            split("Was im Tarif für 249&nbsp;€ drin&nbsp;ist", ul([
                "<strong>Ein Sichtbarkeits-Check</strong> deiner Website mit echten Suchdaten: Verluste, Anteil der Markensuchen, technische Fehler und die Nachfrage, die du nicht erreichst",
                "<strong>Ein Maßnahmenplan</strong>: technische Fixes, neue Seiten und Beiträge, jeweils mit den Suchen, die sie bringen können, und einer Priorität",
                "<strong>Technische Fixes</strong> über dein CMS: Weiterleitungen, Kategorieseiten, Titles, Meta-Beschreibungen, Dubletten",
                "<strong>Neue Seiten und Ratgeber</strong>, für dich geschrieben und nach deiner Freigabe in deinem Shop oder CMS veröffentlicht",
                "<strong>Inhalte für KI-Antworten</strong> (GEO) und LinkedIn-Entwürfe für die Geschäftsführung",
                "<strong>Ein Alarm</strong>, sobald deine Sichtbarkeit sinkt, und ein <strong>Monatsbericht</strong>: was live ging, was rankt, welche Anfragen kamen",
                "<strong>Dein Teil:</strong> freigeben. Du schreibst nichts selbst"]), k="Software"),
            ent_band("Enterprise", "Oder wir bauen es für&nbsp;euch",
                "Enterprise ist Marketing, gebaut für euer Unternehmen. Wir schauen uns an, wie ihr arbeitet, und richten die Marketing-Automatisierung um eure eigenen Abläufe ein, vom Content bis zur Werbung. Eine feste Person betreut alles und ist für das Ergebnis&nbsp;verantwortlich.",
                [("Gebaut um eure Abläufe", "Eure Freigaben, eure Tools, eure Marken und&nbsp;Märkte."),
                 ("Technik inklusive", "Theme-Code, Ladezeit und robots.txt, dazu Google Ads und Shopping als&nbsp;Add-on."),
                 ("Ein Mensch prüft jeden Text", "Eure Ansprechperson prüft jeden Text, bevor er bei euch&nbsp;ankommt.")],
                "Beginnt mit einer kostenlosen Diagnose. Sprint ab 990 €, danach ab 750 € im Monat pro&nbsp;Domain.", "Angebot anfordern", "/de/enterprise/"),
            scope("Fokus", "Was wir bewusst weglassen",
                "GetMarketing deckt Google, KI-Antworten und LinkedIn ab. In unseren Projekten kamen über diese Kanäle die meisten Anfragen, das Pareto-Prinzip in der Praxis: rund 20 % der möglichen Kanäle für rund 80 % des Ergebnisses. Der Rest bleibt draußen, damit du weniger entscheiden&nbsp;musst.",
                "Nicht enthalten", [
                ("Video", "Kein Kunde hat danach gefragt, und ein Video wirkt viel kürzer als eine Seite, die&nbsp;rankt."),
                ("Werbung", "Werbung braucht dein Budget und Zugriff auf deine Konten. Bei Enterprise gibt es sie als&nbsp;Add-on."),
                ("Theme-Code", "Du bekommst eine fertige Anleitung für deinen Entwickler, oder wir setzen es bei Enterprise&nbsp;um."),
                ("Posten für dich", "Du kopierst jeden LinkedIn-Post und veröffentlichst ihn selbst, so gibt es kein&nbsp;Bot-Risiko.")]),
            ladder("Einordnung", "Was 249 € im Monat&nbsp;ersetzen", "Drei Wege, dieselbe Arbeit erledigt zu bekommen, vom teuersten bis zu&nbsp;unserem.", [
                ("Agentur", "2.000–7.000&nbsp;€<br>im Monat", "Oft machen Junioren die Arbeit, und was sie gebracht hat, ist schwer&nbsp;nachzuvollziehen."),
                ("Enterprise", "ab 750&nbsp;€<br>im Monat", "Gebaut für euer Unternehmen, mit einer festen Person, die für das Ergebnis&nbsp;geradesteht."),
                ("GetMarketing", "249&nbsp;€<br>im Monat", "Das ganze System für eine Website. Es macht die Arbeit, du gibst&nbsp;frei.")],
                "Du zahlst pro Website. Es gibt keine Credits und keine Preise pro Nutzer, weitere Nutzer und Freigaben kosten also nichts&nbsp;extra."),
            faq_section(lang, faq_items, sec_id="preise-faq"),
            "{LEAD}"])
        page(lang, "pricing", "Preise · GetMarketing",
             "GetMarketing kostet 249 € im Monat pro Domain, alles inklusive, oder 2.490 € im Jahr. Enterprise mit fester Ansprechperson ab 750 € im Monat. Keine Credits, monatlich kündbar.",
             '<span class="hl">Preise:</span> <span class="h1-rest">ein Tarif pro Website, alles&nbsp;drin</span>',
             '249&nbsp;€ im Monat pro Domain, monatlich kündbar. Oder lass es für dein Unternehmen aufbauen und betreiben: <a href="/de/enterprise/">Enterprise-Angebot&nbsp;anfordern</a>.',
             form(lang, "Website kostenlos prüfen", "Günstiger als das Kick-off-Meeting deiner letzten Agentur. Probier’s&nbsp;aus."),
             'Mehrere Websites oder Marken? <a href="#preise-faq">So rechnen wir ab&nbsp;→</a>',
             body, [offer_ld(lang), faq_ld(lang, faq_items)], PATHS["pricing"]["en"])


# ======================================================================
# ENTERPRISE
# ======================================================================
def enterprise(lang):
    en = lang == "en"
    pre = '<script>document.addEventListener("DOMContentLoaded",function(){var s=document.querySelector("#lead-form select[name=interest]");if(s)s.value="enterprise";});</script>'
    if en:
        faq_items = [
            ("How is Enterprise different from the €249 plan?", "It runs on the same system. With the software, the system does the work and checks quality automatically, and you approve. With Enterprise, a named person checks every text, takes on the technical work, including theme code and page speed, and is responsible for the&nbsp;result."),
            ("Do we have to commit for long?", "The foundation sprint is a one-time project. Ongoing work has a minimum of 3 months, after that you can cancel&nbsp;monthly."),
            ("What access do you need?", "For the diagnosis, read access to Google Search Console is enough. Write access to your CMS only comes later, when the first changes are approved. Everything is set up step by&nbsp;step."),
            ("Can you work with our developer or freelancer?", "Yes. We brief your own freelancer or developer, and they keep doing the parts they already&nbsp;do."),
            ("Do you also run ads?", "Yes, Google Ads and Google Shopping are available as an add-on in Enterprise. They are not part of the&nbsp;software."),
            ("Who is behind it?", "Darya Kablash, with more than 8 years in B2B marketing in the DACH region and over 55 completed projects. Every Enterprise client works with her directly, not with&nbsp;juniors.")]
        import enterprise_page
        enterprise_page.build(lang, faq_items, pre)
    else:
        faq_items = [
            ("Was ist bei Enterprise anders als im Tarif für 249 €?", "Es läuft auf demselben System. In der Software macht das System die Arbeit und prüft die Qualität automatisch, und du gibst frei. Bei Enterprise prüft eine feste Person jeden Text, übernimmt die technische Arbeit, auch Theme-Code und Ladezeit, und ist für das Ergebnis&nbsp;verantwortlich."),
            ("Müssen wir uns lange binden?", "Der Fundament-Sprint ist ein einmaliges Projekt. Die laufende Umsetzung hat 3 Monate Mindestlaufzeit, danach ist sie monatlich&nbsp;kündbar."),
            ("Welche Zugänge braucht ihr?", "Für die Diagnose reicht ein Lesezugriff auf die Google Search Console. Schreibzugriff auf dein CMS kommt erst später, wenn die ersten Änderungen freigegeben sind. Alles wird Schritt für Schritt&nbsp;eingerichtet."),
            ("Arbeitet ihr mit unserem Entwickler oder Freelancer zusammen?", "Ja. Wir briefen deinen eigenen Freelancer oder Entwickler, und er macht weiter, was er schon&nbsp;macht."),
            ("Schaltet ihr auch Werbung?", "Ja, Google Ads und Google Shopping gibt es bei Enterprise als Add-on. In der Software sind sie nicht&nbsp;enthalten."),
            ("Wer steckt dahinter?", "Darya Kablash, mit mehr als 8 Jahren B2B-Marketing im DACH-Raum und über 55 abgeschlossenen Projekten. Jeder Enterprise-Kunde arbeitet direkt mit ihr, nicht mit&nbsp;Junioren.")]
        import enterprise_page
        enterprise_page.build(lang, faq_items, pre)


# ======================================================================
# SUPPORT
# ======================================================================
WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>'
MAIL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>'


def sup_cards(h2, items, k, sid):
    c = "".join(f'<div class="lpc-card sup-card"><span class="lp-num">{n}</span><h3>{t}</h3><p>{p}</p>{l}</div>' for n, t, p, l in items)
    return (f'<section class="lp-sec" id="{sid}"><div class="wrap"><div class="sec-head reveal"><span class="lp-k">{k}</span><h2>{h2}</h2></div>'
            f'<div class="lp-body reveal"><div class="lpc-cards">{c}</div></div></div></section>')


def support(lang):
    en = lang == "en"
    f = FAQ[lang]
    mail = f'<a class="sup-link" href="mailto:{SUPPORT_MAIL}">{SUPPORT_MAIL}</a>'
    wa = f'<a class="sup-link" href="{SUPPORT_WA}" target="_blank" rel="noopener">+49 160 3030242</a>'
    if en:
        items = [("WhatsApp", "Quick&nbsp;questions", "The fastest way for short questions, screenshots and anything that can be answered in a few&nbsp;lines.", wa),
                 ("Email", "Everything with&nbsp;detail", "Billing, access, changes to your plan or anything that needs a longer answer or&nbsp;attachments.", mail),
                 ("A person", "Darya answers&nbsp;herself", "Your message comes straight to the founder, not to a ticket queue or a&nbsp;chatbot.", "")]
        faq_items = [
            ("What should I write in my message?", "Your domain, what you wanted to do and what happened instead. A screenshot or the link to the page helps us answer in one go instead of asking&nbsp;back."),
            ("Something on my website looks wrong after a change. What now?", f"Every change shows before and after and can be undone with one click in your GetMarketing account. If you are unsure, send us the link to the page by <a href=\"{SUPPORT_WA}\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> or <a href=\"mailto:{SUPPORT_MAIL}\">email</a> and we will look at&nbsp;it."),
            ("I need an invoice or want to change billing details.", f"Write to <a href=\"mailto:{SUPPORT_MAIL}\">{SUPPORT_MAIL}</a> with your domain and the details you need&nbsp;changed."),
            fq(lang, "Can I cancel, and what happens to my content?"), fq(lang, "Which systems does it work with?"), fq(lang, "When will I see results?"),
            ("How do you handle my data?", "We only use your details to answer your request and to run the service. Everything else is in our <a href=\"/privacy/\">privacy policy</a>.")]
        body = "\n\n".join([
            sup_cards("How to reach&nbsp;us", items, "Contact", "contact"),
            faq_section(lang, faq_items, sec_id="support-faq"),
            "{LEAD}"])
        action = (f'<div class="sup-row"><a href="{SUPPORT_WA}" target="_blank" rel="noopener" class="btn-hero">{WA_ICON}Chat on WhatsApp</a>'
                  f'<a href="mailto:{SUPPORT_MAIL}" class="btn-mail">{MAIL_ICON}Send an email</a></div>')
        page(lang, "support", "Support · GetMarketing",
             "Questions about GetMarketing? Write to us on WhatsApp or by email, and a person answers. Plus answers to common questions about changes, billing and cancelling.",
             '<span class="hl">Support</span>',
             "Questions about GetMarketing, a page, your plan or an invoice? Message us on WhatsApp or by email. It comes straight to&nbsp;Darya.",
             action, 'Not a customer yet? <a href="https://app.getmarketing.team">Get your free website analysis&nbsp;→</a>',
             body, [faq_ld(lang, faq_items)], PATHS["support"]["de"])
    else:
        items = [("WhatsApp", "Kurze&nbsp;Fragen", "Der schnellste Weg für kurze Fragen, Screenshots und alles, was sich in ein paar Zeilen beantworten&nbsp;lässt.", wa),
                 ("E-Mail", "Alles mit&nbsp;Details", "Rechnungen, Zugänge, Änderungen am Tarif oder alles, was eine längere Antwort oder Anhänge&nbsp;braucht.", mail),
                 ("Ein Mensch", "Darya antwortet&nbsp;selbst", "Deine Nachricht geht direkt an die Gründerin, nicht in ein Ticketsystem oder an einen&nbsp;Chatbot.", "")]
        faq_items = [
            ("Was sollte in meiner Nachricht stehen?", "Deine Domain, was du machen wolltest und was stattdessen passiert ist. Ein Screenshot oder der Link zur Seite hilft, damit wir gleich antworten können, statt&nbsp;nachzufragen."),
            ("Auf meiner Website sieht nach einer Änderung etwas falsch aus. Was jetzt?", f"Jede Änderung zeigt vorher und nachher und lässt sich in deinem GetMarketing-Konto mit einem Klick zurücknehmen. Wenn du unsicher bist, schick uns den Link zur Seite per <a href=\"{SUPPORT_WA}\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> oder <a href=\"mailto:{SUPPORT_MAIL}\">E-Mail</a>, und wir schauen es uns&nbsp;an."),
            ("Ich brauche eine Rechnung oder möchte Rechnungsdaten ändern.", f"Schreib an <a href=\"mailto:{SUPPORT_MAIL}\">{SUPPORT_MAIL}</a> mit deiner Domain und den Angaben, die geändert werden&nbsp;sollen."),
            fq(lang, "Can I cancel, and what happens to my content?"), fq(lang, "Which systems does it work with?"), fq(lang, "When will I see results?"),
            ("Wie geht ihr mit meinen Daten um?", "Wir nutzen deine Angaben nur, um deine Anfrage zu beantworten und den Dienst zu erbringen. Alles Weitere steht in unserer <a href=\"/de/datenschutz/\">Datenschutzerklärung</a>.")]
        body = "\n\n".join([
            sup_cards("So erreichst du&nbsp;uns", items, "Kontakt", "kontakt"),
            faq_section(lang, faq_items, sec_id="support-faq"),
            "{LEAD}"])
        action = (f'<div class="sup-row"><a href="{SUPPORT_WA}" target="_blank" rel="noopener" class="btn-hero">{WA_ICON}Auf WhatsApp schreiben</a>'
                  f'<a href="mailto:{SUPPORT_MAIL}" class="btn-mail">{MAIL_ICON}E-Mail schreiben</a></div>')
        page(lang, "support", "Support · GetMarketing",
             "Fragen zu GetMarketing? Schreib uns per WhatsApp oder E-Mail, ein Mensch antwortet. Dazu Antworten auf häufige Fragen zu Änderungen, Rechnungen und Kündigung.",
             '<span class="hl">Support</span>',
             "Fragen zu GetMarketing, einer Seite, deinem Tarif oder einer Rechnung? Schreib uns per WhatsApp oder E-Mail. Die Nachricht geht direkt an&nbsp;Darya.",
             action, 'Noch kein Kunde? <a href="https://app.getmarketing.team">Kostenlose Website-Analyse holen&nbsp;→</a>',
             body, [faq_ld(lang, faq_items)], PATHS["support"]["en"])


if __name__ == "__main__":
    for lang in ("en", "de"):
        pricing(lang)
        enterprise(lang)
        support(lang)
