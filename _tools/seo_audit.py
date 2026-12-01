#!/usr/bin/env python3
"""Check every indexable page of the static site for the SEO rules we keep.

  python3 _tools/seo_audit.py            # summary
  python3 _tools/seo_audit.py -v         # every finding, page by page

Indexable = an .html file without "noindex" whose canonical points to itself.
Checks: title 30-60 chars and unique, description 70-155 chars, one H1 <= 70 chars,
no duplicate H2, canonical, reciprocal hreflang, JSON-LD, alt texts and image sizes,
sitemap coverage, internal inlinks (orphans) and click depth from / and /de/.
"""
import re, sys, html, pathlib, collections
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://getmarketing.team"
SKIP_DIRS = {".git", "_tools", "_content", "node_modules"}


def url_of(path):
    rel = path.relative_to(ROOT).as_posix()
    if rel == "index.html":
        return "/"
    if rel.endswith("/index.html"):
        return "/" + rel[: -len("index.html")]
    return "/" + rel


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""; self.desc = None; self.robots = ""; self.canonical = None
        self.hreflang = {}; self.h1 = []; self.h2 = []; self.links = []; self.imgs = []
        self.jsonld = 0; self.text = []; self._cap = None; self._buf = []; self._skip = 0
        self.css_blocking = 0; self.js_blocking = 0

    def handle_starttag(self, tag, a):
        a = dict(a)
        if tag in ("script", "style"):
            self._skip += 1
            if tag == "script" and a.get("type") == "application/ld+json":
                self.jsonld += 1
            if tag == "script" and a.get("src") and "defer" not in a and "async" not in a and a.get("type") != "module":
                self.js_blocking += 1
        if tag == "title" or tag in ("h1", "h2"):
            self._cap = tag; self._buf = []
        elif tag == "meta":
            n = (a.get("name") or "").lower()
            if n == "description": self.desc = a.get("content", "")
            if n == "robots": self.robots = a.get("content", "")
        elif tag == "link":
            rel = (a.get("rel") or "").lower()
            if rel == "canonical": self.canonical = a.get("href")
            if rel == "alternate" and a.get("hreflang"): self.hreflang[a["hreflang"]] = a.get("href")
            if rel == "stylesheet" and a.get("media") not in ("print",) and not a.get("onload"): self.css_blocking += 1
        elif tag == "a" and a.get("href"):
            self.links.append(a["href"])
        elif tag == "img":
            self.imgs.append(a)

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self._skip = max(0, self._skip - 1)
        if self._cap == tag:
            t = re.sub(r"\s+", " ", "".join(self._buf)).strip()
            if tag == "title": self.title = t
            elif tag == "h1": self.h1.append(t)
            else: self.h2.append(t)
            self._cap = None

    def handle_data(self, d):
        if self._cap: self._buf.append(d)
        if not self._skip: self.text.append(d)


def norm(href, base):
    if href.startswith(("mailto:", "tel:", "javascript:", "https://wa.me")): return None
    if href.startswith(SITE): href = href[len(SITE):] or "/"
    if href.startswith(("http://", "https://", "//")): return None
    href = href.split("#")[0].split("?")[0]
    if not href: return None
    if not href.startswith("/"):
        href = base.rsplit("/", 1)[0] + "/" + href
    return href


def load():
    pages = {}
    for p in sorted(ROOT.rglob("*.html")):
        if set(p.relative_to(ROOT).parts) & SKIP_DIRS: continue
        pg = Page(); pg.feed(p.read_text(encoding="utf-8")); pg.path = p; pg.url = url_of(p)
        pg.words = len(" ".join(pg.text).split())
        pages[pg.url] = pg
    return pages


def resolve(u, pages):
    if u in pages: return u
    if not u.endswith("/") and u + "/" in pages: return u + "/"
    return None


def main():
    verbose = "-v" in sys.argv
    pages = load()
    idx = {u: p for u, p in pages.items() if "noindex" not in p.robots}
    sitemap = set(re.findall(r"<loc>%s([^<]*)</loc>" % re.escape(SITE), (ROOT / "sitemap.xml").read_text()))
    issues = collections.defaultdict(list)
    inlinks = collections.Counter(); graph = {}
    for u, p in pages.items():
        out = set()
        for h in p.links:
            n = norm(h, u)
            r = resolve(n, pages) if n else None
            if r and r != u: out.add(r)
        graph[u] = out
        if u in idx:
            for r in out: inlinks[r] += 1
    # click depth from both homepages
    depth = {"/": 0, "/de/": 1}
    q = collections.deque(["/", "/de/"])
    while q:
        u = q.popleft()
        if "noindex" in pages[u].robots and "follow" not in pages[u].robots: continue
        for v in graph.get(u, ()):
            if v not in depth: depth[v] = depth[u] + 1; q.append(v)
    titles = collections.defaultdict(list)
    for u, p in idx.items():
        titles[p.title].append(u)
    for u, p in idx.items():
        t = len(p.title)
        if t > 60: issues["title > 60"].append(f"{u} ({t}) {p.title}")
        if t < 30: issues["title < 30"].append(f"{u} ({t}) {p.title}")
        if len(titles[p.title]) > 1: issues["duplicate title"].append(f"{u} {p.title}")
        if p.desc is None: issues["no meta description"].append(u)
        elif len(p.desc) > 155: issues["description > 155"].append(f"{u} ({len(p.desc)})")
        elif len(p.desc) < 70: issues["description < 70"].append(f"{u} ({len(p.desc)})")
        if len(p.h1) != 1: issues["H1 count != 1"].append(f"{u} ({len(p.h1)})")
        for h in p.h1:
            if len(h) > 70: issues["H1 > 70"].append(f"{u} ({len(h)}) {h}")
        d = [h for h, c in collections.Counter(p.h2).items() if c > 1]
        if d: issues["duplicate H2"].append(f"{u} {d}")
        if p.canonical != SITE + u: issues["canonical missing/other"].append(f"{u} -> {p.canonical}")
        if not p.jsonld: issues["no structured data"].append(u)
        if u not in sitemap: issues["not in sitemap"].append(u)
        if not inlinks[u] and u != "/": issues["orphan (no inlinks)"].append(u)
        if depth.get(u, 99) > 3: issues["click depth > 3"].append(f"{u} ({depth.get(u, 'unreachable')})")
        if p.words < 250: issues["low content (<250 words)"].append(f"{u} ({p.words})")
        for img in p.imgs:
            if img.get("alt") is None: issues["img without alt"].append(f"{u} {img.get('src')}")
            if not (img.get("width") and img.get("height")): issues["img without width/height"].append(f"{u} {img.get('src')}")
        if p.js_blocking: issues["render-blocking script"].append(f"{u} ({p.js_blocking})")
        # hreflang reciprocity
        for lang, href in p.hreflang.items():
            if lang == "x-default" or not href or not href.startswith(SITE): continue
            other = resolve(href[len(SITE):], pages)
            if other is None: issues["hreflang target missing"].append(f"{u} -> {href}"); continue
            if other != u and SITE + u not in pages[other].hreflang.values():
                issues["hreflang without return link"].append(f"{u} -> {other}")
        if p.hreflang and SITE + u not in p.hreflang.values():
            issues["hreflang without self reference"].append(u)
    for s in sorted(sitemap):
        if s not in idx: issues["sitemap URL not indexable"].append(s)
    print(f"{len(idx)} indexable pages, {len(sitemap)} sitemap URLs")
    for k in sorted(issues, key=lambda k: -len(issues[k])):
        print(f"{len(issues[k]):4d}  {k}")
        if verbose:
            for x in issues[k]: print("        " + x)
    return 1 if issues else 0


if __name__ == "__main__":
    sys.exit(main())
