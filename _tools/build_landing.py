#!/usr/bin/env python3
"""Build keyword landing pages from _content/landing/<slug>.json.

  python3 _tools/build_landing.py

A landing page sells GetMarketing from the angle of one search keyword: hero with one promise,
feature tabs with product screenshots (img/product/), three steps to start, a comparison,
case studies, a short explainer for the informational part of the query, FAQ and a closing CTA.
Head, nav, footer and the lead form come from the homepage, like the topic pages.
A slug that has a JSON file here is skipped by build_seo_pages.py.
"""
import html, json, re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build_seo_pages as B
from case_data import CASES
from no_orphans import fix as no_orphans
from build_sitemap import lastmod as git_lastmod

ROOT = B.ROOT
SRC = ROOT / "_content" / "landing"
SITE = B.SITE
CASE = {c["slug"]["en"]: c for c in CASES}
CASE_BASE = {"en": "/case-studies/", "de": "/de/referenzen/"}

L = {
 "en": dict(ph="yourcompany.com", case_more="Read the case", shot_alt="GetMarketing dashboard: {}", ex="Screens show example data.",
            faq_k="FAQ", faq_h="Questions about the {}"),
 "de": dict(ph="deinefirma.de", case_more="Zur Referenz", shot_alt="GetMarketing-Dashboard: {}", ex="Die Screens zeigen Beispieldaten.",
            faq_k="FAQ", faq_h="Fragen zum {}"),
}


def esc(s): return html.escape(s, quote=True)
def txt(s): return B.inline(s)


def hero_h1(h, hl):
    h = esc(h)
    if hl and esc(hl) in h:
        a, b = h.split(esc(hl), 1)
        return f'{a}<span class="hl">{esc(hl)}</span>{b}'
    return h


def form(lang, label):
    return (f'<form class="hero-url" action="https://app.getmarketing.team" method="get" data-app-start><input type="text" name="website" inputmode="url" autocomplete="url" '
            f'placeholder="{L[lang]["ph"]}" aria-label="Website"><button type="submit" class="btn-hero">{esc(label)}</button></form>')


def stats_html(stats):
    if not stats: return ""
    return '<ul class="lx-stats">' + "".join(f'<li><b>{esc(s["value"])}</b><span>{esc(s["label"])}</span></li>' for s in stats) + "</ul>"


def features_html(f, lang):
    items = f["items"]
    tabs = "".join(f'<button type="button" role="tab" id="lx-t{i}" aria-controls="lx-p{i}" aria-selected="{"true" if i == 0 else "false"}"'
                   f'{"" if i == 0 else " tabindex=\"-1\""}><span>{i + 1:02d}</span>{esc(it["tab"])}</button>' for i, it in enumerate(items))
    panes = []
    for i, it in enumerate(items):
        pts = "".join(f"<li>{esc(p)}</li>" for p in it.get("points", []))
        img = f'/img/product/{it["shot"]}-{lang}.webp'
        panes.append(f'''<div class="lx-pane" role="tabpanel" id="lx-p{i}" aria-labelledby="lx-t{i}"{"" if i == 0 else " hidden"}>
  <div class="lx-copy"><h3>{esc(it["title"])}</h3><p>{esc(it["text"])}</p>{f'<ul class="lx-pts">{pts}</ul>' if pts else ""}</div>
  <figure class="lx-shot"><img src="{img}" alt="{esc(L[lang]["shot_alt"].format(it["title"]))}" width="1920" height="1060" loading="{"eager" if i == 0 else "lazy"}" decoding="async"></figure>
</div>''')
    return f'''<section class="lp-sec lx-feat" id="features"><div class="wrap">
  <div class="sec-head reveal">{f'<span class="lp-k">{esc(f["eyebrow"])}</span>' if f.get("eyebrow") else ""}<h2>{esc(f["h2"])}</h2>{f'<p>{esc(f["sub"])}</p>' if f.get("sub") else ""}</div>
  <div class="lx-tabs reveal"><div class="lx-tablist" role="tablist">{tabs}</div>
  {"".join(panes)}</div>
  <p class="lx-ex">{L[lang]["ex"]}</p>
</div></section>'''


def steps_html(s):
    items = "".join(f'<li><span>{i + 1}</span><h3>{esc(x["title"])}</h3><p>{esc(x["text"])}</p></li>' for i, x in enumerate(s["items"]))
    return f'<section class="lp-sec lx-steps"><div class="wrap"><div class="sec-head reveal"><h2>{esc(s["h2"])}</h2></div><ol class="lx-step-list reveal">{items}</ol></div></section>'


def compare_html(c):
    cols = c["cols"]
    us = -1 if c.get("plain") else 1
    head = "".join(f'<th{" class=\"lx-us\"" if j == us else ""} scope="col">{esc(h)}</th>' for j, h in enumerate(cols))
    rows = "".join("<tr>" + "".join((f'<th scope="row">{esc(v)}</th>' if j == 0 else f'<td{" class=\"lx-us\"" if j == us else ""}>{esc(v)}</td>')
                                    for j, v in enumerate(r)) + "</tr>" for r in c["rows"])
    return f'''<section class="lp-sec lx-cmp"><div class="wrap"><div class="sec-head reveal"><h2>{esc(c["h2"])}</h2>{f'<p>{esc(c["sub"])}</p>' if c.get("sub") else ""}</div>
<div class="lx-tbl reveal"><table><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table></div></div></section>'''


def cases_html(cs, lang):
    cards = []
    for en in cs["items"]:
        c = CASE[en]
        n, lab = c["stats"][lang][0]
        sector = re.sub(r"<[^>]+>", "", c["tag"][lang]).split("·")[0].strip()
        bars = "".join(f'<i style="height:{h}%"></i>' for h in (28, 34, 31, 45, 52, 61, 74, 92))
        cards.append(f'''<a class="lx-case" href="{CASE_BASE[lang]}{c["slug"][lang]}/">
  <div class="lx-case-top"><small>{esc(sector)}</small><b>{esc(n)}</b><span>{esc(re.sub(r"<[^>]+>", "", lab))}</span><div class="lx-bars" aria-hidden="true">{bars}</div></div>
  <div class="lx-case-body"><p>{c["card"][lang]}</p><em>{L[lang]["case_more"]}&nbsp;→</em></div>
</a>''')
    return (f'<section class="lp-sec lx-cases"><div class="wrap"><div class="sec-head reveal"><h2>{esc(cs["h2"])}</h2></div><div class="lx-case-grid reveal">{"".join(cards)}</div>'
            f'{reviews(lang)}</div></section>')


def reviews(lang):
    """The client reviews band from the homepage (same markup and styles)."""
    m = re.search(r'<div class="rv-band reveal">.*?</figure></div></div></div>', B.HOME_FILE[lang].read_text(), re.S)
    return m.group(0) if m else ""


def sub_html(block):
    return f"<p>{esc(block['sub'])}</p>" if block.get("sub") else ""


def fit_html(f):
    """Two columns: who it suits and when it is the wrong tool."""
    col = lambda h, items, cls: (f'<div class="lx-fit-col {cls}"><h3>{esc(h)}</h3><ul>' + "".join(f"<li>{txt(i)}</li>" for i in items) + "</ul></div>")
    return (f'<section class="lp-sec lx-fit"><div class="wrap"><div class="sec-head reveal"><h2>{esc(f["h2"])}</h2>{sub_html(f)}</div>'
            f'<div class="lx-fit-grid reveal">{col(f["yes_h"], f["yes"], "yes")}{col(f["no_h"], f["no"], "no")}</div></div></section>')


def checklist_html(c):
    items = "".join(f'<li><span>{i + 1}</span><div><h3>{esc(x["title"])}</h3><p>{txt(x["text"])}</p></div></li>' for i, x in enumerate(c["items"]))
    return (f'<section class="lp-sec lx-check"><div class="wrap"><div class="sec-head reveal"><h2>{esc(c["h2"])}</h2>{sub_html(c)}</div>'
            f'<ol class="lx-check-list reveal">{items}</ol></div></section>')


def trend_html(t):
    stats = "".join(f'<div class="lx-trend-stat"><b>{esc(x["value"])}</b><p>{esc(x["text"])}</p><a href="{esc(x["source_url"])}" rel="noopener" target="_blank">{esc(x["source"])}</a></div>' for x in t["items"])
    return (f'<section class="lp-sec lx-trend"><div class="wrap"><div class="lx-trend-card reveal"><div class="lx-trend-head"><h2>{esc(t["h2"])}</h2><p>{txt(t["text"])}</p></div>'
            f'<div class="lx-trend-stats">{stats}</div></div></div></section>')


BOLT = '<span class="q-num"><span class="bolt-badge"><svg viewBox="0 0 100 150" aria-hidden="true"><path d="M62 0 8 86h36L30 150 92 58H56z"/></svg></span></span>'


def explainer_html(e):
    """Homepage quality-section layout: heading with a green phrase and a short lead, three rows with bolt icons."""
    if "items" not in e:
        paras = "".join(f"<p>{txt(p)}</p>" for p in e["paras"])
        return f'<section class="lp-sec lx-expl"><div class="wrap"><div class="lx-expl-card reveal"><h2>{esc(e["h2"])}</h2>{paras}</div></div></section>'
    h2 = esc(e["h2"])
    if e.get("em") and esc(e["em"]) in h2:
        h2 = h2.replace(esc(e["em"]), f'<em>{esc(e["em"])}</em>', 1)
    rows = "".join(f'<div class="quality-card">{BOLT}<h3>{esc(x["title"])}</h3><p>{txt(x["text"])}</p></div>' for x in e["items"])
    return (f'<section class="quality-section lx-expl2"><div class="wrap"><div class="quality-head reveal em-ink"><h2>{h2}</h2>'
            f'<p class="body">{txt(e["lead"])}</p></div><div class="quality-grid reveal">{rows}</div></div></section>')


def faq_html(faq, lang, short):
    items = "".join(f'<details{" open" if i == 0 else ""}><summary>{esc(q["q"])}</summary><p>{txt(q["a"])}</p></details>' for i, q in enumerate(faq))
    return (f'<section class="lp-sec lp-faq" id="faq"><div class="wrap lp-faq-grid"><div class="lp-faq-head reveal"><span class="lp-k">{L[lang]["faq_k"]}</span>'
            f'<h2>{esc(L[lang]["faq_h"].format(short))}</h2></div><div class="lp-faq-list">{items}</div></div></section>')


def build(slug, d):
    lang = "de" if slug in B.DE_SLUGS else "en"
    alt_slug = B.ALT[slug]
    de_s, en_s = (slug, alt_slug) if lang == "de" else (alt_slug, slug)
    url = f"{SITE}/{slug}/"
    short = d.get("keyword") or B.SHORT.get(slug) or re.split(r"[:|]", d["title"])[0].strip()
    hero = d["hero"]
    ld = [{"@context": "https://schema.org", "@type": "WebPage", "name": d["title"], "description": d["description"], "url": url, "inLanguage": lang,
           "dateModified": git_lastmod(SRC / f"{slug}.json", B.TODAY), "publisher": {"@type": "Organization", "name": "GetMarketing", "url": SITE, "logo": SITE + "/logo.jpg"}},
          {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
              {"@type": "Question", "name": q["q"], "acceptedAnswer": {"@type": "Answer", "text": B.plain(q["a"])}} for q in d["faq"]]}]
    ld_html = "\n".join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in ld)
    H = B.home_parts(lang)
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>{esc(d["title"])}</title>
<meta name="description" content="{esc(d["description"])}" />
<link rel="canonical" href="{url}" />
<link rel="alternate" hreflang="de" href="{SITE}/{de_s}/" />
<link rel="alternate" hreflang="en" href="{SITE}/{en_s}/" />
<link rel="alternate" hreflang="x-default" href="{SITE}/{en_s}/" />
<meta property="og:type" content="website" />
<meta property="og:title" content="{esc(d["title"])}" />
<meta property="og:description" content="{esc(d["description"])}" />
<meta property="og:url" content="{url}" />
<meta property="og:image" content="{SITE}/logo.jpg" />
<meta name="twitter:card" content="summary" />
<link rel="icon" href="/logo.jpg" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..800&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/home.css?v=1" />
<link rel="stylesheet" href="/home-hero.css?v=17" />
<link rel="stylesheet" href="/theme.css?v=33" />
<link rel="stylesheet" href="/landing.css?v=4" />
<link rel="stylesheet" href="/lx.css?v=8" />
{ld_html}
<script defer src="/site.js?v=6"></script>
<script defer src="/home.js?v=10"></script>
<script defer src="/lx.js?v=1"></script>
<script defer src="/analytics.js?v=3"></script>
<script defer src="/nav-menu.js?v=3"></script>
</head>
<body class="lp lx">
<!-- generated from _content/landing/{slug}.json by _tools/build_landing.py, edit the JSON, not this file -->
{B.nav_for(lang, "/" + alt_slug + "/")}

<header class="hero hero-light lp-hero lx-hero">
  <div class="wrap">
    {f'<span class="lx-eyebrow">{esc(hero["eyebrow"])}</span>' if hero.get("eyebrow") else ""}
    <h1>{hero_h1(hero["h1"], hero.get("highlight"))}</h1>
    <p class="sub">{esc(hero["sub"])}</p>
    <div class="hero-row">
      {form(lang, hero["cta"])}<p class="hero-facts">{esc(hero.get("note", ""))}</p>
    </div>
    {stats_html(d.get("stats"))}
    {f'<figure class="lx-hero-shot"><img src="/img/product/{hero["shot"]}-{lang}.webp" alt="{esc(L[lang]["shot_alt"].format(hero["h1"]))}" width="1920" height="1060" fetchpriority="high" decoding="async"></figure>' if hero.get("shot") else ""}
  </div>
</header>

{explainer_html(d["explainer"]) if d.get("explainer_first") else ""}

{features_html(d["features"], lang)}

{steps_html(d["steps"])}

{cases_html(d["cases"], lang)}

{compare_html(d["compare"])}

{fit_html(d["fit"]) if d.get("fit") else ""}

{checklist_html(d["checklist"]) if d.get("checklist") else ""}

{trend_html(d["trend"]) if d.get("trend") else ""}

{"" if d.get("explainer_first") else explainer_html(d["explainer"])}

{faq_html(d["faq"], lang, short)}

{B.topic_links.for_topic(slug, lang)}

{H["sections"]}

{H["footer"]}
</body>
</html>
'''


def slugs():
    return sorted(p.stem for p in SRC.glob("*.json")) if SRC.exists() else []


def main():
    for slug in slugs():
        d = json.loads((SRC / f"{slug}.json").read_text())
        out = ROOT / slug / "index.html"; out.parent.mkdir(exist_ok=True)
        out.write_text(no_orphans(build(slug, d))); print("landing", slug)


if __name__ == "__main__":
    main()
