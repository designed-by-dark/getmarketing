#!/usr/bin/env python3
"""AGB pages: German (binding, contract language), an English convenience translation,
and the AVV (Anlage 1 to the AGB) in German with an English convenience translation.

Copy lives in _content/agb.md, terms.md, avv.md and dpa.md. Head, nav and footer come from
de/impressum/index.html and legal-notice/index.html.
  python3 _tools/build_agb.py
Writes de/agb/, terms-of-service/, de/avv/ and data-processing-agreement/ (index.html each).
"""
import html, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://getmarketing.team"


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
    s = re.sub(r"\[([^\]]+)\]\((/[^)\s]*)\)", r'<a href="\2">\1</a>', s)
    return s


def anchor(title):
    m = re.match(r"§\s*(\d+)", title)
    if m:
        return "p" + m.group(1)
    m = re.match(r"(Anlage|Annex) ([A-Z])\b", title)
    return f"{m.group(1).lower()}-{m.group(2).lower()}" if m else ""


def convert(md):
    """Small converter for the AGB structure: ## headings, numbered paragraphs,
    and one nested level (3-space indent) of numbered items, bullets or plain text."""
    out, stand = [], ""
    top_open = li_open = False
    sub = None  # "ol" | "ul" | None

    def close_sub():
        nonlocal sub
        if sub:
            out.append(f"</{sub}>"); sub = None

    def close_li():
        nonlocal li_open
        close_sub()
        if li_open:
            out.append("</li>"); li_open = False

    def close_top():
        nonlocal top_open
        close_li()
        if top_open:
            out.append("</ol>"); top_open = False

    rows = []

    def flush_table():
        if not rows:
            return
        head, body = rows[0], [r for r in rows[1:] if not re.fullmatch(r"[-:| ]+", "|".join(r))]
        out.append('<div class="agb-table"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head) + "</tr></thead><tbody>"
                   + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in body) + "</tbody></table></div>")
        rows.clear()

    for line in md.splitlines():
        if line.startswith("|"):
            close_top()
            rows.append([c.strip() for c in line.strip().strip("|").split("|")])
            continue
        flush_table()
        if not line.strip() or line.startswith("# ") or line.strip() == "---":
            continue
        if line.startswith(("Stand:", "Last updated:")):
            stand = line; continue
        if line.startswith("## "):
            close_top()
            t = line[3:].strip()
            sid = anchor(t)
            out.append(f'<h2{f" id={chr(34)}{sid}{chr(34)}" if sid else ""}>{inline(t)}</h2>')
            continue
        m = re.match(r"^(\d+)\. (.*)", line)
        if m:
            close_li()
            if not top_open:
                out.append('<ol class="agb-ol">'); top_open = True
            out.append(f"<li>{inline(m.group(2))}"); li_open = True
            continue
        m = re.match(r"^ {3}(\d+)\. (.*)", line)
        if m:
            if sub != "ol":
                close_sub(); out.append("<ol>"); sub = "ol"
            out.append(f"<li>{inline(m.group(2))}</li>")
            continue
        m = re.match(r"^ {3}- (.*)", line)
        if m:
            if sub != "ul":
                close_sub(); out.append("<ul>"); sub = "ul"
            out.append(f"<li>{inline(m.group(1))}</li>")
            continue
        if line.startswith("   "):
            close_sub(); out.append(f"<p>{inline(line.strip())}</p>")
            continue
        close_top(); out.append(f"<p>{inline(line.strip())}</p>")
    flush_table()
    close_top()
    return stand, "\n".join(out)


CSS = ("  .agb-meta { color: #4A504C; font-size: 15px; margin-bottom: 20px; }\n"
       "  .agb-note { background: #FFF8E1; border-radius: 12px; padding: 12px 16px; font-size: 15px; margin-bottom: 20px; }\n"
       "  .agb-toc { margin: 0 0 28px; padding: 18px 22px; background: #F6F7F4; border-radius: 14px; }\n"
       "  .agb-toc ol { list-style: none; columns: 2 260px; column-gap: 28px; margin: 0; padding: 0; }\n"
       "  .agb-toc li { margin: 0 0 6px; break-inside: avoid; font-size: 14.5px; }\n"
       "  .agb-toc a { color: var(--forest); text-decoration: none; }\n"
       "  .agb-toc a:hover { text-decoration: underline; }\n"
       "  .agb h2 { scroll-margin-top: 100px; }\n"
       "  .agb ol.agb-ol { padding-left: 1.4em; margin: 0 0 18px; }\n"
       "  .agb ol.agb-ol > li { margin: 0 0 10px; padding-left: .2em; }\n"
       "  .agb ol.agb-ol ol, .agb ol.agb-ol ul { margin: 8px 0 4px 1.2em; }\n"
       "  .agb ol.agb-ol ol { list-style: lower-alpha; }\n"
       "  .agb ol.agb-ol li li { margin: 0 0 4px; }\n"
       "  .agb ol.agb-ol li p { margin-top: 6px; }\n"
       "  .agb code { font-size: .92em; }\n"
       "  .agb-table { overflow-x: auto; margin: 0 0 22px; }\n"
       "  .agb-table table { width: 100%; border-collapse: collapse; font-size: 14.5px; line-height: 1.5; }\n"
       "  .agb-table th, .agb-table td { text-align: left; vertical-align: top; padding: 10px 12px; border-bottom: 1px solid #E6E8E3; }\n"
       "  .agb-table th { background: #F6F7F4; font-weight: 700; }\n"
       "  @media (max-width: 640px) { .agb-table table { min-width: 560px; } }\n")


def toc(md, label):
    items = [t for t in re.findall(r"^## (.*)$", md, re.M) if anchor(t)]
    return f'<div class="agb-toc" role="navigation" aria-label="{label}"><ol>' + "".join(
        f'<li><a href="#{anchor(t)}">{inline(t)}</a></li>' for t in items) + "</ol></div>"


CFG = {
    "de": dict(src=ROOT / "_content" / "agb.md", tpl=ROOT / "de" / "impressum" / "index.html", out=ROOT / "de" / "agb" / "index.html",
               url="/de/agb/", alt="/terms-of-service/", tpl_title="Impressum — GetMarketing", title="AGB — GetMarketing",
               h1="Allgemeine Geschäftsbedingungen", toc="Inhalt",
               desc="Allgemeine Geschäftsbedingungen für die Nutzung der Software GetMarketing.",
               meta="Anbieterin: Darya Kablash, handelnd unter „GetMarketing“, Berlin", note="",
               src_links='<a href="/de/impressum/">Impressum</a> · <a href="/de/datenschutz/">Datenschutzerklärung</a>'),
    "en": dict(src=ROOT / "_content" / "terms.md", tpl=ROOT / "legal-notice" / "index.html", out=ROOT / "terms-of-service" / "index.html",
               url="/terms-of-service/", alt="/de/agb/", tpl_title="Legal Notice — GetMarketing", title="Terms of Service — GetMarketing",
               h1="Terms of Service", toc="Contents",
               desc="General terms and conditions for using the GetMarketing software.",
               meta="Provider: Darya Kablash, trading as “GetMarketing”, Berlin, Germany",
               note='<p class="agb-note">This English version is a convenience translation. The contract language is German, and only the <a href="/de/agb/">German version</a> is legally binding.</p>',
               src_links='<a href="/legal-notice/">Legal Notice</a> · <a href="/privacy/">Privacy Policy</a>'),
    "avv": dict(src=ROOT / "_content" / "avv.md", tpl=ROOT / "de" / "impressum" / "index.html", out=ROOT / "de" / "avv" / "index.html",
               url="/de/avv/", alt="/data-processing-agreement/", tpl_title="Impressum — GetMarketing", title="AVV — GetMarketing",
               h1="Vertrag zur Auftragsverarbeitung", toc="Inhalt",
               desc="Vertrag zur Auftragsverarbeitung (AVV) nach Art. 28 DSGVO, Anlage 1 zu den AGB von GetMarketing.",
               meta='Anlage 1 zu den <a href="/de/agb/">AGB</a> · Auftragsverarbeiterin: Darya Kablash, handelnd unter „GetMarketing“, Berlin', note="",
               src_links='<a href="/de/agb/">AGB</a> · <a href="/de/datenschutz/">Datenschutzerklärung</a> · <a href="/de/impressum/">Impressum</a>'),
    "dpa": dict(src=ROOT / "_content" / "dpa.md", tpl=ROOT / "legal-notice" / "index.html", out=ROOT / "data-processing-agreement" / "index.html",
               url="/data-processing-agreement/", alt="/de/avv/", tpl_title="Legal Notice — GetMarketing", title="Data Processing Agreement — GetMarketing",
               h1="Data Processing Agreement", toc="Contents", lang="en",
               desc="Data processing agreement (DPA) under Art. 28 GDPR, Annex 1 to the GetMarketing Terms of Service.",
               meta='Annex 1 to the <a href="/terms-of-service/">Terms of Service</a> · Processor: Darya Kablash, trading as “GetMarketing”, Berlin, Germany',
               note='<p class="agb-note">This English version is a convenience translation. The contract language is German, and only the <a href="/de/avv/">German version</a> is legally binding.</p>',
               src_links='<a href="/terms-of-service/">Terms of Service</a> · <a href="/privacy/">Privacy Policy</a> · <a href="/legal-notice/">Legal Notice</a>'),
}


def build(lang):
    c = CFG[lang]
    md = c["src"].read_text()
    stand, body = convert(md)
    s = c["tpl"].read_text()
    # the template already went through seo_finalize.py: take title, description and JSON-LD out again
    s, n = re.subn(r"<title>.*?</title>", f"<title>{c['title']}</title>", s, count=1, flags=re.S)
    assert n == 1
    s = re.sub(r'<meta name="description" content="[^"]*" />\n', "", s, count=1)
    s = re.sub(r'<script type="application/ld\+json">.*?</script>\n', "", s, flags=re.S)
    alt = c["alt"] or "/"  # pages without a translation switch to the other language's home page
    if c["alt"]:
        en, de = (c["url"], c["alt"]) if c.get("lang", lang) == "en" else (c["alt"], c["url"])
        alts = f'<link rel="alternate" hreflang="en" href="{SITE}{en}" />\n<link rel="alternate" hreflang="de" href="{SITE}{de}" />\n'
    else:
        alts = ""
    s, n = re.subn(r'<link rel="canonical"[^>]*/>\n<link rel="alternate" hreflang="en"[^>]*/>\n<link rel="alternate" hreflang="de"[^>]*/>\n',
               f'<meta name="description" content="{c["desc"]}" />\n<link rel="canonical" href="{SITE}{c["url"]}" />\n' + alts, s, count=1)
    assert n == 1
    s = s.replace("</style>", CSS + "</style>", 1)
    s, n = re.subn(r'(<a href=")[^"]*(" class="nav-lang")', lambda m: m.group(1) + alt + m.group(2), s, count=1)
    assert n == 1
    card = (f'<div class="legal-card agb">\n<p class="agb-meta">{inline(stand)} · {c["meta"] if c["meta"].count("<a ") else inline(c["meta"])}</p>\n{c["note"]}\n'
            f"{toc(md, c['toc'])}\n{body}\n</div>")
    s = re.sub(r'<header class="hero hero-light legal-hero"><div class="wrap"><h1>.*?</h1></div></header>',
               f'<header class="hero hero-light legal-hero"><div class="wrap"><h1>{c["h1"]}</h1></div></header>', s, count=1, flags=re.S)
    s, n = re.subn(r'<div class="legal-card">.*?</div>\s*<p class="legal-src">.*?</p>',
               lambda m: card + f'\n<p class="legal-src">{c["src_links"]}</p>', s, count=1, flags=re.S)
    assert n == 1
    s = s.replace("<!DOCTYPE html>", f"<!DOCTYPE html>\n<!-- generated by _tools/build_agb.py from _content/{c['src'].name}, edit those, not this file -->", 1)
    # footer language switch on the page itself
    s = re.sub(r'(<div class="ft-legal">.*?)<a href="[^"]*"( id="switch-en-foot")?>(Deutsch|English)</a>',
               lambda m: m.group(1) + f'<a href="{alt}">{m.group(3)}</a>', s, count=1, flags=re.S)
    c["out"].parent.mkdir(parents=True, exist_ok=True)
    c["out"].write_text(s)
    print("page", c["out"].relative_to(ROOT))


if __name__ == "__main__":
    for lang in ("de", "en", "avv", "dpa"):
        build(lang)
