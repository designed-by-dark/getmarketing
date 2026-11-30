#!/usr/bin/env python3
"""AGB page (German only, contract language is German).

Copy lives in _content/agb.md. Head, nav and footer come from de/impressum/index.html.
  python3 _tools/build_agb.py
Writes de/agb/index.html.
"""
import html, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "_content" / "agb.md"
TPL = ROOT / "de" / "impressum" / "index.html"
OUT = ROOT / "de" / "agb" / "index.html"
URL = "https://getmarketing.team/de/agb/"


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
    return s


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

    for line in md.splitlines():
        if not line.strip() or line.startswith("# "):
            continue
        if line.startswith("Stand:"):
            stand = line; continue
        if line.startswith("## "):
            close_top()
            t = line[3:].strip()
            sid = "p" + re.match(r"§\s*(\d+)", t).group(1) if t.startswith("§") else ""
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
    close_top()
    return stand, "\n".join(out)


def toc(md):
    items = re.findall(r"^## (§\s*(\d+)\s+.*)$", md, re.M)
    return '<div class="agb-toc" role="navigation" aria-label="Inhalt"><ol>' + "".join(
        f'<li><a href="#p{n}">{inline(t)}</a></li>' for t, n in items) + "</ol></div>"


def build():
    md = SRC.read_text()
    stand, body = convert(md)
    s = TPL.read_text()
    s = s.replace("<title>Impressum — GetMarketing</title>", "<title>AGB — GetMarketing</title>", 1)
    s = re.sub(r'<link rel="canonical"[^>]*/>\n<link rel="alternate" hreflang="en"[^>]*/>\n<link rel="alternate" hreflang="de"[^>]*/>\n',
               f'<meta name="description" content="Allgemeine Geschäftsbedingungen für die Nutzung der Software GetMarketing." />\n<link rel="canonical" href="{URL}" />\n', s, count=1)
    css = ("  .agb-meta { color: #4A504C; font-size: 15px; margin-bottom: 20px; }\n"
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
           "  .agb code { font-size: .92em; }\n")
    s = s.replace("</style>", css + "</style>", 1)
    # language switch: there is no English version, point to the English home page
    s = s.replace('href="/legal-notice/" class="nav-lang"', 'href="/" class="nav-lang"')
    s = re.sub(r'(<a href=")/legal-notice/(" class="nav-lang")', r"\1/\2", s)
    card = (f'<div class="legal-card agb">\n<p class="agb-meta">{inline(stand)} · Anbieterin: Darya Kablash, handelnd unter „GetMarketing“, Berlin</p>\n'
            f"{toc(md)}\n{body}\n</div>")
    s = re.sub(r'<header class="hero hero-light legal-hero"><div class="wrap"><h1>.*?</h1></div></header>',
               '<header class="hero hero-light legal-hero"><div class="wrap"><h1>Allgemeine Geschäftsbedingungen</h1></div></header>', s, count=1, flags=re.S)
    s = re.sub(r'<div class="legal-card">.*?</div>\n<p class="legal-src">.*?</p>',
               lambda m: card + '\n<p class="legal-src"><a href="/de/impressum/">Impressum</a> · <a href="/de/datenschutz/">Datenschutzerklärung</a></p>', s, count=1, flags=re.S)
    s = s.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- generated by _tools/build_agb.py from _content/agb.md, edit those, not this file -->', 1)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(s)
    print("page", OUT.relative_to(ROOT))


if __name__ == "__main__":
    build()
