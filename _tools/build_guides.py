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
            sub="Everything we have written about AI in marketing, SEO, automation and B2B leads, sorted by topic.",
            btn="Get my free analysis", dare="Or start with the free marketing plan generator."),
 "de": dict(title="Marketing-Ratgeber: KI, SEO und B2B-Leads | GetMarketing",
            desc="Ratgeber zu KI-Marketingteams, SEO, Marketing-Automatisierung und B2B-Leadgenerierung für kleine und mittlere Unternehmen ohne Marketingteam.",
            h1="Marketing-Ratgeber für Unternehmen ohne Marketingteam",
            sub="Alles, was wir zu KI im Marketing, SEO, Automatisierung und B2B-Leads geschrieben haben, nach Thema sortiert.",
            btn="Kostenlose Analyse anfordern", dare="Oder starte mit dem kostenlosen Marketingplan-Generator."),
}
CSS = """<style>
  .gd-sec { padding-top: 24px; padding-bottom: 24px; }
  .gd-sec .sec-head { text-align: left; max-width: none; margin-bottom: 18px; }
  .gd-sec .sec-head h2 { font-size: clamp(24px, 3vw, 32px); }
  .gd-cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }
  @media (max-width: 900px) { .gd-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .gd-cards { grid-template-columns: 1fr; } }
  .gd-card { display: flex; flex-direction: column; gap: 6px; padding: 20px 22px; border-radius: 16px; background: #fff;
             box-shadow: 0 0 0 1px #E6E7E3; color: #111312; text-decoration: none; transition: box-shadow .15s ease, transform .15s ease; }
  .gd-card:hover, .gd-card:focus-visible { box-shadow: 0 0 0 2px #1B4332; transform: translateY(-1px); }
  .gd-card b { font-size: 17px; font-weight: 700; letter-spacing: -.01em; }
  .gd-card span { font-size: 14.5px; line-height: 1.5; color: #4A504C; }
  .gd-card em { margin-top: auto; padding-top: 6px; font-style: normal; font-size: 13.5px; font-weight: 600; color: #1B4332; }
</style>"""
READ = {"en": "Read the guide →", "de": "Zum Ratgeber →"}


def build():
    S.PATHS["guides"] = dict(HUB)
    for lang in ("en", "de"):
        t = T[lang]; other = "de" if lang == "en" else "en"
        secs, items = [CSS], []
        for label, sub, entries in pages(lang):
            cards = "".join(f'<a class="gd-card" href="{u}"><b>{html.escape(n)}</b><span>{html.escape(d)}</span><em>{READ[lang]}</em></a>'
                            for u, n, d in entries)
            items += [(u, n) for u, n, _ in entries]
            secs.append(f'<section class="lp-sec gd-sec"><div class="wrap"><div class="sec-head reveal"><h2>{html.escape(label)}</h2>'
                        f'<p class="sec-sub">{html.escape(sub)}</p></div><div class="gd-cards reveal">{cards}</div></div></section>')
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
