#!/usr/bin/env python3
"""Write sitemap.xml and robots.txt from the pages that actually exist.

  python3 _tools/build_sitemap.py

Every .html file that is indexable goes in: no "noindex" in its robots meta and a canonical
that points to the page itself. Redirect stubs, offer pages (angebot/) and intern/ drop out
on their own because they carry noindex. lastmod = date of the last change to the page's own text. Builders call run() at the end, so a new page
is in the sitemap as soon as it is built.
"""
import collections, pathlib, re, subprocess, datetime, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://getmarketing.team"
SMALL = 40
SKIP = {".git", "_tools", "_content", "node_modules"}
# homepages and hubs first, the rest alphabetically
FIRST = ["/", "/de/", "/pricing/", "/de/preise/", "/guides/", "/de/ratgeber/", "/use-cases/", "/de/loesungen/", "/case-studies/", "/de/referenzen/"]


def url_of(p):
    rel = p.relative_to(ROOT).as_posix()
    return "/" if rel == "index.html" else "/" + rel[: -len("index.html")] if rel.endswith("/index.html") else "/" + rel


def indexable():
    out = []
    for p in sorted(ROOT.rglob("*.html")):
        if set(p.relative_to(ROOT).parts) & SKIP:
            continue
        head = p.read_text(encoding="utf-8").split("</head>", 1)[0]
        robots = re.search(r'<meta name="robots" content="([^"]*)"', head)
        if robots and "noindex" in robots.group(1):
            continue
        canon = re.search(r'<link rel="canonical" href="([^"]*)"', head)
        u = url_of(p)
        if not canon or canon.group(1) != SITE + u:
            print("skipped, canonical is not self:", u, canon.group(1) if canon else None, file=sys.stderr)
            continue
        out.append((u, p))
    return out


def words(doc):
    """The page's own text: no menu, footer, scripts or markup."""
    doc = re.sub(r'<section[^>]*\bid="start"[\s\S]*?</section>', " ", doc)  # shared sign-up block
    doc = re.sub(r"<(script|style|nav|footer|svg)\b[\s\S]*?</\1>", " ", doc.split("<body", 1)[-1])
    return re.sub(r"(\s|&nbsp;|\u00a0)+", " ", re.sub(r"<[^>]+>", " ", doc)).split()


def lastmod(p, today):
    """Date of the last real edit: the oldest commit whose text still differs from today's by no more than
    SMALL words. Menu, footer, design, a removed label or a reworded sentence do not make a page new."""
    rel = p.relative_to(ROOT).as_posix()
    git = lambda *a: subprocess.run(["git", *a], cwd=ROOT, capture_output=True, text=True).stdout
    now = collections.Counter(words(p.read_text(encoding="utf-8")))
    date = today
    for line in git("log", "--format=%h %cs", "--", rel).splitlines():
        h, d = line.split()
        old = collections.Counter(words(git("show", f"{h}:{rel}")))
        if max((old - now).total(), (now - old).total()) > SMALL:
            break
        date = d
    return date


def run():
    today = datetime.date.today().isoformat()
    pages = indexable()
    pages.sort(key=lambda x: (FIRST.index(x[0]) if x[0] in FIRST else len(FIRST), x[0]))
    body = "".join(f"  <url><loc>{SITE}{u}</loc><lastmod>{lastmod(p, today)}</lastmod></url>\n" for u, p in pages)
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      + body + "</urlset>\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    print(len(pages), "urls in sitemap")


if __name__ == "__main__":
    run()
