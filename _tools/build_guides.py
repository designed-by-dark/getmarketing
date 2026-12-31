#!/usr/bin/env python3
"""Guide hubs (EN + DE): one page that links every topic page, grouped by cluster.

  python3 _tools/build_guides.py

Clusters live in _tools/guides_data.py. Head, nav, footer and lead form come from the homepages
via build_static_pages. Writes guides/index.html and de/ratgeber/index.html.
The hubs are linked from the "Guides"/"Ratgeber" menu and the footer of every page (site_nav.py),
so every topic page is at most two clicks from the homepage.
"""
import sys, pathlib, json, html
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_static_pages as S
from guides_data import HUB, pages

SITE = "https://getmarketing.team"
T = {
 "en": dict(title="Marketing Guides: AI, SEO and B2B Leads | GetMarketing",
            desc="Guides on AI marketing teams, SEO, marketing automation and B2B lead generation for small and mid-sized companies without a marketing team.",
            h1="Marketing guides for companies without a marketing team",
            sub="This is a library of everything we have written about AI in marketing, SEO, automation and B2B leads, sorted by topic.",
            btn="Get my free analysis", dare="Or start with the free marketing plan generator."),
 "de": dict(title="Marketing-Ratgeber: KI, SEO und B2B-Leads | GetMarketing",
            desc="Ratgeber zu KI-Marketingteams, SEO, Marketing-Automatisierung und B2B-Leadgenerierung für kleine und mittlere Unternehmen ohne Marketingteam.",
            h1="Marketing-Ratgeber für Unternehmen ohne Marketingteam",
            sub="Das ist eine Sammlung von allem, was wir zu KI im Marketing, SEO, Automatisierung und B2B-Leads geschrieben haben, nach Thema sortiert.",
            btn="Kostenlose Analyse anfordern", dare="Oder starte mit dem kostenlosen Marketingplan-Generator."),
}
CSS = """<style>
  /* topic tiles: same card as the homepage steps (.lp-card, .ui-plan in theme.css), list of guides on the right */
  .gd-sec .sec-head { text-align: left; max-width: none; }
  .gd-grid { margin-top: 32px; grid-template-columns: 1fr; }
  .gd-grid .lp-card { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px; min-height: 0; padding: 40px 0 0 44px; }
  .gd-grid .lp-txt { padding-bottom: 40px; }
  .gd-grid .lp-card h3 { font-size: clamp(30px, 3.2vw, 46px); font-weight: 500; letter-spacing: -0.035em; line-height: 1.05; }
  .gd-grid .lp-txt p { max-width: 38ch; font-size: 16px; }
  .gd-grid .lp-txt .gd-all { display: inline-block; margin-top: 20px; font-size: 15px; font-weight: 650; color: var(--forest); text-decoration: none; }
  .gd-grid .lp-txt .gd-all:hover { text-decoration: underline; text-underline-offset: 3px; }
  .gd-grid .ui-plan ul { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .gd-grid .ui-plan.one ul { grid-template-columns: minmax(0, 1fr); max-width: 360px; }
  .gd-grid .ui-plan li { padding: 0; transition: box-shadow .15s ease, transform .15s ease; }
  .gd-grid .ui-plan li:hover { box-shadow: 0 0 0 1.5px var(--forest), 0 10px 22px -12px rgba(27,67,50,.45); transform: translateY(-1px); }
  .gd-grid .ui-plan li a { flex: 1; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 10px 11px; color: inherit; text-decoration: none; }
  .gd-grid .ui-plan li b { display: block; font-size: 13px; }
  .gd-grid .ui-plan li span { display: block; margin-top: 3px; font-size: 11.5px; line-height: 1.4; color: #5F6A63; }
  .gd-grid .ui-plan li em.tool { color: var(--lime-ink, #1B2B0A); background: var(--lime, #C6F432); }
  .gd-grid .ui-plan li em.data { color: #0A66C2; background: #E6F0FA; }
  .gd-grid .ui-plan { padding: 20px 22px 24px; }
  @media (max-width: 900px) { .gd-grid .lp-card { grid-template-columns: 1fr; gap: 20px; padding: 30px 0 0 26px; } .gd-grid .lp-txt { padding: 0 26px 0 0; } .gd-grid .ui-plan { margin-left: 8%; } }
  @media (max-width: 600px) { .gd-grid .ui-plan ul { grid-template-columns: 1fr; } }
</style>"""
BOLT = '<span class="bolt-badge"><svg viewBox="0 0 100 150" aria-hidden="true"><path d="M62 0 8 86h36L30 150 92 58H56z"/></svg></span>'
L = {"en": dict(h2="Guides by topic", sub="Six topics, each with the guides that go deeper. Pick where your marketing hurts most.",
                topic="Topic", count="{n} guides on this topic", one="1 free tool", start="Start with",
                chip={"guide": "Guide", "tool": "Tool", "data": "Study"}),
     "de": dict(h2="Ratgeber nach Thema", sub="Sechs Themen, jeweils mit den Ratgebern, die tiefer gehen. Fang dort an, wo dein Marketing am meisten hakt.",
                topic="Thema", count="{n} Ratgeber zum Thema", one="1 kostenloses Tool", start="Einstieg:",
                chip={"guide": "Ratgeber", "tool": "Tool", "data": "Studie"})}
KIND = {"/marketing-plan-generator/": "tool", "/marketingplan-erstellen/": "tool",
        "/does-google-penalize-ai-content/": "data", "/bestraft-google-ki-content/": "data"}


def build():
    S.PATHS["guides"] = dict(HUB)
    for lang in ("en", "de"):
        t = T[lang]; other = "de" if lang == "en" else "en"
        l = L[lang]; cards, items = [], []
        for i, (label, sub, entries) in enumerate(pages(lang)):
            rows = "".join(f'<li><a href="{u}"><div><b>{html.escape(n)}</b><span>{html.escape(d)}</span></div>'
                           f'<em class="{KIND.get(u, "guide")}">{l["chip"][KIND.get(u, "guide")]}</em></a></li>' for u, n, d in entries)
            items += [(u, n) for u, n, _ in entries]
            count = l["one"] if len(entries) == 1 and entries[0][0] in KIND else l["count"].format(n=len(entries))
            first = entries[0]
            cards.append(f'<article class="lp-card"><div class="lp-txt"><span class="lp-step">{BOLT}{l["topic"]} {i + 1}</span>'
                         f'<h3>{html.escape(label)}</h3><p>{html.escape(sub)}</p>'
                         f'<a class="gd-all" href="{first[0]}">{l["start"]} {html.escape(first[1])}&nbsp;→</a></div>'
                         f'<div class="lp-ui ui-plan{" one" if len(entries) == 1 else ""}"><small>{count}</small><ul>{rows}</ul></div></article>')
        secs = [CSS, f'<section class="lp-sec gd-sec"><div class="wrap"><div class="sec-head reveal"><h2>{l["h2"]}</h2>'
                     f'<p class="sec-sub">{l["sub"]}</p></div><div class="lp-grid gd-grid reveal">{"".join(cards)}</div></div></section>']
        secs.append("{LEAD}")
        ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": t["title"], "description": t["desc"],
              "url": SITE + HUB[lang], "inLanguage": lang,
              "mainEntity": {"@type": "ItemList", "itemListElement": [
                  {"@type": "ListItem", "position": i + 1, "name": n, "url": SITE + u} for i, (u, n) in enumerate(items)]}}
        plan = "/marketing-plan-generator/" if lang == "en" else "/marketingplan-erstellen/"
        S.page(lang, "guides", t["title"], t["desc"], t["h1"], t["sub"],
               f'<a href="#start" class="btn-hero">{t["btn"]}</a>', f'<a href="{plan}">{t["dare"]}</a>',
               "\n\n".join(secs),
               ['<script type="application/ld+json">\n' + json.dumps(ld, ensure_ascii=False, indent=1) + "\n</script>"],
               HUB[other])


if __name__ == "__main__":
    build()
