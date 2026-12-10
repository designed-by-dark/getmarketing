#!/usr/bin/env python3
"""Related-pages block for topic pages, use-case pages and case studies.

Gives every page a few hand-picked links to pages that cover the next question a reader has:
sibling topics, the matching use case and a case study. Names and teasers come from
guides_data.py (topics), usecase_content.py (use cases) and case_data.py (case studies).
Maps are keyed by English slug; German pages get the German counterparts automatically.
"""
import html, re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from guides_data import CLUSTERS
from usecase_content import SLUG as UC_SLUG, BASE as UC_BASE, MENU as UC_MENU
from case_data import CASES

CASE_BASE = {"en": "/case-studies/", "de": "/de/referenzen/"}

# topic (EN slug) -> ([related topics], use case key, case study EN slug)
TOPIC = {
 "ai-cmo": (["virtual-cmo", "ai-marketing-team", "done-for-you-marketing", "marketing-plan-generator"], "b2b", "special-machinery"),
 "virtual-cmo": (["ai-cmo", "done-for-you-marketing", "ai-marketing-agency", "marketing-for-small-businesses"], "startups", "b2b-software"),
 "ai-marketing-manager": (["ai-marketing-team", "ai-marketing-automation", "ai-in-marketing", "marketing-for-small-businesses"], "b2b", "first-aid-school"),
 "ai-marketing-team": (["ai-marketing-manager", "ai-cmo", "ai-marketing-agency", "ai-marketing-automation"], "agencies", "agency-lead-generation"),
 "ai-marketing-agency": (["done-for-you-marketing", "ai-marketing-team", "virtual-cmo", "b2b-lead-generation"], "agencies", "agency-lead-generation"),
 "done-for-you-marketing": (["ai-marketing-agency", "virtual-cmo", "marketing-for-small-businesses", "ai-marketing-manager"], "ecommerce", "cooking-school"),
 "ai-in-marketing": (["ai-marketing-automation", "ai-blog-writing", "ai-seo-tool", "does-google-penalize-ai-content"], "startups", "ai-software-startup"),
 "ai-marketing-automation": (["marketing-automation", "automate-seo", "ai-marketing-team", "ai-in-marketing"], "ecommerce", "jewelry-online-shop"),
 "marketing-automation": (["ai-marketing-automation", "b2b-lead-generation", "marketing-for-saas", "automate-seo"], "b2b", "b2b-software"),
 "ai-seo-tool": (["automate-seo", "ai-blog-writing", "ai-in-marketing", "marketing-plan-generator"], "ecommerce", "jewelry-online-shop"),
 "automate-seo": (["ai-seo-tool", "ai-marketing-automation", "ai-blog-writing", "does-google-penalize-ai-content"], "ecommerce", "special-machinery"),
 "ai-blog-writing": (["does-google-penalize-ai-content", "automate-seo", "ai-seo-tool", "ai-in-marketing"], "startups", "investment-school"),
 "marketing-for-saas": (["b2b-lead-generation-strategies", "marketing-automation", "ai-cmo", "b2b-linkedin-lead-generation"], "startups", "ai-software-startup"),
 "marketing-for-small-businesses": (["done-for-you-marketing", "ai-marketing-manager", "virtual-cmo", "marketing-plan-generator"], "b2b", "first-aid-school"),
 "b2b-lead-generation": (["b2b-lead-generation-strategies", "b2b-linkedin-lead-generation", "marketing-automation", "ai-marketing-agency"], "b2b", "special-machinery"),
 "b2b-lead-generation-strategies": (["b2b-lead-generation", "b2b-linkedin-lead-generation", "marketing-for-saas", "ai-cmo"], "b2b", "b2b-software"),
 "b2b-linkedin-lead-generation": (["b2b-lead-generation", "b2b-lead-generation-strategies", "ai-marketing-team", "marketing-for-saas"], "agencies", "agency-lead-generation"),
 "does-google-penalize-ai-content": (["ai-blog-writing", "automate-seo", "ai-seo-tool", "ai-in-marketing"], "ecommerce", "jewelry-online-shop"),
}
# use case key -> topics (EN slugs)
USECASE = {
 "agencies": ["ai-marketing-agency", "ai-marketing-team", "b2b-linkedin-lead-generation", "ai-blog-writing"],
 "b2b": ["b2b-lead-generation", "ai-cmo", "marketing-automation", "ai-marketing-manager"],
 "ecommerce": ["automate-seo", "ai-seo-tool", "ai-marketing-automation", "done-for-you-marketing"],
 "startups": ["marketing-for-saas", "virtual-cmo", "ai-in-marketing", "ai-blog-writing"],
}
# case study EN slug -> topics (EN slugs)
CASE = {
 "jewelry-online-shop": ["automate-seo", "ai-seo-tool", "ai-marketing-automation"],
 "special-machinery": ["b2b-lead-generation", "ai-cmo", "automate-seo"],
 "b2b-software": ["marketing-for-saas", "b2b-lead-generation-strategies", "marketing-automation"],
 "ai-software-startup": ["marketing-for-saas", "ai-in-marketing", "virtual-cmo"],
 "agency-lead-generation": ["ai-marketing-agency", "b2b-linkedin-lead-generation", "ai-marketing-team"],
 "first-aid-school": ["marketing-for-small-businesses", "ai-marketing-manager", "done-for-you-marketing"],
 "cooking-school": ["marketing-for-small-businesses", "done-for-you-marketing", "ai-blog-writing"],
 "investment-school": ["ai-blog-writing", "ai-marketing-manager", "ai-in-marketing"],
}

L = {
 "en": dict(head="Related guides and examples", head_short="Guides on this topic", uc="Use case", case="Case study", more="Read more"),
 "de": dict(head="Passende Ratgeber und Beispiele", head_short="Ratgeber zum Thema", uc="Anwendungsfall", case="Referenz", more="Weiterlesen"),
}

_T = {}
for c in CLUSTERS:
    for en, de, n_en, n_de, t_en, t_de in c["pages"]:
        _T[en] = {"en": ("/" + en + "/", n_en, t_en, c["en"]), "de": ("/" + de + "/", n_de, t_de, c["de"])}
DE2EN = {v["de"][0].strip("/"): k for k, v in _T.items()}
_CASE = {c["slug"]["en"]: c for c in CASES}


def en_slug(slug):
    return slug if slug in _T else DE2EN.get(slug)


def _plain(s):
    return html.unescape(re.sub(r"<[^>]+>", "", s)).replace("\xa0", " ").strip()


def topic_card(en, lang):
    u, name, teaser, cluster = _T[en][lang]
    return (u, cluster, name, teaser)


def uc_card(key, lang):
    name, sub = UC_MENU[lang][key]
    return (f"{UC_BASE[lang]}{UC_SLUG[key][lang]}/", L[lang]["uc"], _plain(name), _plain(sub))


def case_card(en, lang):
    c = _CASE[en]
    n, lab = c["stats"][lang][0]
    sector = _plain(c["tag"][lang]).split("·")[0].strip()
    lab = _plain(lab)
    if lang == "en" and not lab[:2].isupper(): lab = lab[0].lower() + lab[1:]
    return (f'{CASE_BASE[lang]}{c["slug"][lang]}/', f'{L[lang]["case"]}: {sector}', f"{_plain(n)} {lab}", _plain(c["card"][lang]))


CSS = """<style>
  .rel-sec { padding: 72px 0 24px; }
  .rel-sec h2 { font-size: clamp(28px, 3vw, 40px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.12; margin: 0 0 28px; }
  .rel-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
  .rel-card { display: flex; flex-direction: column; gap: 8px; background: #fff; border-radius: 20px; padding: 24px 24px 22px;
    box-shadow: 0 1px 2px rgba(16,24,20,.04), 0 28px 56px -32px rgba(16,24,20,.22); color: inherit; text-decoration: none; transition: transform .15s; }
  .rel-card:hover { transform: translateY(-3px); }
  .rel-card small { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #1B4332; }
  .rel-card b { font-size: 20px; font-weight: 650; letter-spacing: -0.02em; line-height: 1.2; color: #111; }
  .rel-card p { font-size: 15.5px; line-height: 1.55; color: #555; margin: 0; }
  .rel-card em { margin-top: auto; padding-top: 6px; font-style: normal; font-weight: 600; color: #1B4332; }
  .rel-grid.rel-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  @media (max-width: 900px) { .rel-grid, .rel-grid.rel-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (max-width: 600px) { .rel-grid, .rel-grid.rel-4 { grid-template-columns: 1fr; } .rel-sec { padding-top: 48px; } }
</style>"""


def section(cards, lang, head=None):
    e = lambda s: html.escape(s, quote=False)
    items = "".join(f'<a class="rel-card" href="{u}"><small>{e(k)}</small><b>{e(n)}</b><p>{e(t)}</p><em>{L[lang]["more"]}&nbsp;→</em></a>'
                    for u, k, n, t in cards)
    return (f'{CSS}<section class="rel-sec" id="related"><div class="wrap"><h2>{head or L[lang]["head"]}</h2>'
            f'<div class="rel-grid{" rel-4" if len(cards) == 4 else ""} reveal">{items}</div></div></section>')


def for_topic(slug, lang):
    en = en_slug(slug)
    if en not in TOPIC:
        return ""
    topics, uc, case = TOPIC[en]
    cards = [topic_card(t, lang) for t in topics] + [uc_card(uc, lang), case_card(case, lang)]
    return section(cards, lang)


def for_usecase(key, lang):
    return section([topic_card(t, lang) for t in USECASE[key]], lang, L[lang]["head_short"])


def for_case(en, lang):
    return section([topic_card(t, lang) for t in CASE[en]], lang, L[lang]["head_short"])
