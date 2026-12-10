#!/usr/bin/env python3
"""Header menu and footer link columns for every page (EN + DE), from one place.

  python3 _tools/site_nav.py

Header: six main items, at most 7 links per column:
  Use cases ▾ · Guides ▾ (4 columns) · Case studies · Pricing · Enterprise · Company ▾
Footer: Product · Guides · Company · Contact, only links to pages of their own (no #anchors).
Idempotent. Replaces <ul class="nav-links">…</ul> and the footer columns between the brand block
and .ft-bottom. Leaves the language switch, the CTA and the brand block of each page untouched.
Run it after any page builder (build_all.py does). Offer pages (angebot/) and intern/ are skipped.
"""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from usecase_content import ORDER, SLUG, BASE, MENU
from guides_data import HUB, HUB_LABEL, CLUSTERS

ROOT = pathlib.Path(__file__).resolve().parent.parent
NAV_JS_VERSION = 4
SKIP = {"angebot", "intern", ".git", "_tools", "_content"}

L = {
 "en": dict(cases=("/case-studies/", "Case studies"), pricing=("/pricing/", "Pricing"), ent=("/enterprise/", "Enterprise"),
            company="Company", partners=("/partners/", "Partners"), press=("/press/", "Press"), support=("/support/", "Support"),
            plan=("/marketing-plan-generator/", "Marketing plan generator"), all_guides="All guides",
            company_sub={"partners": "Recommend us and earn 20%", "press": "Interviews, podcasts and facts", "support": "Email, WhatsApp and help"},
            ft_prod="Product", ft_guides="Guides", ft_company="Company", ft_contact="Contact", city="Berlin,&nbsp;Germany"),
 "de": dict(cases=("/de/referenzen/", "Referenzen"), pricing=("/de/preise/", "Preise"), ent=("/de/enterprise/", "Enterprise"),
            company="Unternehmen", partners=("/de/partners/", "Partner"), press=("/de/presse/", "Presse"), support=("/de/support/", "Support"),
            plan=("/marketingplan-erstellen/", "Marketingplan erstellen"), all_guides="Alle Ratgeber",
            company_sub={"partners": "Empfehlen und 20 % erhalten", "press": "Interviews, Podcasts und Fakten", "support": "E-Mail, WhatsApp und Hilfe"},
            ft_prod="Produkt", ft_guides="Ratgeber", ft_company="Unternehmen", ft_contact="Kontakt", city="Berlin,&nbsp;Deutschland"),
}

# Guides menu: 4 columns, at most 7 links each (cluster index, page indexes).
# Every topic page is in the menu, so each one gets a link from every page of the site.
GUIDE_COLS = [(0, [0, 1, 2, 3, 4, 5]), (1, [0, 1, 2, 3]), (3, [0, 1, 2]), (None, [(2, 0), (2, 2), (2, 1), (4, 0), (4, 1), (5, 0)])]
FOOTER_GUIDES = [(0, 0), (0, 1), (1, 0), (2, 1), (3, 0)]


def nb(s):
    return s.replace(" ", "&nbsp;")


def guide(lang, ci, pi):
    p = CLUSTERS[ci]["pages"][pi]
    i = 0 if lang == "en" else 1
    return "/" + p[i] + "/", p[2 + i]


def nav_ul(lang):
    t = L[lang]; m = MENU[lang]
    uc = "".join(f'<a href="{BASE[lang]}{SLUG[k][lang]}/"><b>{m[k][0]}</b><span>{m[k][1]}</span></a>' for k in ORDER)
    uc_li = (f'<li class="nav-dd"><a href="{BASE[lang]}" class="nav-dd-t" aria-haspopup="true">{nb(m["label"])}</a>'
             f'<div class="nav-mega"><div class="nav-mega-in">{uc}<a class="nav-mega-all" href="{BASE[lang]}">{m["all"]}&nbsp;→</a></div></div></li>')
    cols = []
    other = {"en": "More topics", "de": "Weitere Themen"}[lang]
    for ci, idx in GUIDE_COLS:
        head = CLUSTERS[ci][lang] if ci is not None else other
        links = [guide(lang, ci, i) if ci is not None else guide(lang, *i) for i in idx]
        cols.append(f'<div class="nav-col"><small>{head}</small>' + "".join(f'<a href="{u}">{n}</a>' for u, n in links) + "</div>")
    g_li = (f'<li class="nav-dd nav-dd-wide"><a href="{HUB[lang]}" class="nav-dd-t" aria-haspopup="true">{HUB_LABEL[lang]}</a>'
            f'<div class="nav-mega"><div class="nav-mega-in nav-mega-cols">{"".join(cols)}'
            f'<a class="nav-mega-all" href="{HUB[lang]}">{t["all_guides"]}&nbsp;→</a></div></div></li>')
    co = "".join(f'<a href="{t[k][0]}"><b>{t[k][1]}</b><span>{t["company_sub"][k]}</span></a>' for k in ("partners", "press", "support"))
    co_li = (f'<li class="nav-dd nav-dd-end"><a href="{t["partners"][0]}" class="nav-dd-t" aria-haspopup="true">{t["company"]}</a>'
             f'<div class="nav-mega"><div class="nav-mega-in nav-mega-1">{co}</div></div></li>')
    simple = "".join(f'<li><a href="{u}">{nb(n)}</a></li>' for u, n in (t["cases"], t["pricing"], t["ent"]))
    return f'<ul class="nav-links">\n      {uc_li}\n      {g_li}\n      {simple}\n      {co_li}\n    </ul>'


def footer_cols(lang):
    t = L[lang]; m = MENU[lang]
    li = lambda items: "".join(f'<li><a href="{u}">{nb(n)}</a></li>' for u, n in items)
    prod = [t["pricing"], t["ent"], (BASE[lang], m["label"]), t["cases"], t["plan"]]
    guides = [guide(lang, *g) for g in FOOTER_GUIDES] + [(HUB[lang], t["all_guides"] + " →")]
    comp = [t["partners"], t["press"], ("https://www.linkedin.com/company/getmarketingteam/", "LinkedIn")]
    comp_html = li(comp[:2]) + f'<li><a href="{comp[2][0]}" target="_blank" rel="noopener">LinkedIn</a></li>'
    return (f'<div class="ft-col"><h4>{t["ft_prod"]}</h4><ul>{li(prod)}</ul></div>'
            f'<div class="ft-col"><h4>{t["ft_guides"]}</h4><ul>{li(guides)}</ul></div>'
            f'<div class="ft-col"><h4>{t["ft_company"]}</h4><ul>{comp_html}</ul></div>\n'
            f'      <div class="ft-col"><h4>{t["ft_contact"]}</h4><ul>\n'
            f'        <li><a href="{t["support"][0]}" class="ft-strong">Support</a></li>\n'
            f'        <li><a href="mailto:darya@getmarketing.team">darya@getmarketing.team</a></li>\n'
            f'        <li><a href="https://wa.me/491603030242" target="_blank" rel="noopener">WhatsApp</a></li>\n'
            f'        <li class="ft-plain">{t["city"]}</li>\n'
            f'      </ul></div>\n')


FOOT_RE = re.compile(r'(<footer class="ft">.*?<div class="ft-grid">\s*<div class="ft-brand">.*?</div>\s*</div>\s*)(.*?)(\s*</div>\s*<div class="ft-bottom">)', re.S)


def apply(path):
    s = path.read_text(encoding="utf-8")
    if '<ul class="nav-links">' not in s and '<footer class="ft">' not in s:
        return False
    lang = "de" if re.search(r'<html lang="de"', s) else "en"
    s2 = re.sub(r'<ul class="nav-links">.*?</ul>',
                lambda m: nav_ul(lang), s, count=1, flags=re.S)
    s2 = FOOT_RE.sub(lambda m: m.group(1) + footer_cols(lang) + m.group(3).lstrip("\n"), s2, count=1)
    s2 = re.sub(r"nav-menu\.js\?v=\d+", f"nav-menu.js?v={NAV_JS_VERSION}", s2)
    if s2 != s:
        path.write_text(s2, encoding="utf-8")
        return True
    return False


def run():
    files = [p for p in sorted(ROOT.rglob("*.html")) if not set(p.relative_to(ROOT).parts) & SKIP]
    changed = [p for p in files if apply(p)]
    print(len(changed), "pages updated (nav + footer)")


if __name__ == "__main__":
    run()
