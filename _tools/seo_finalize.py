#!/usr/bin/env python3
"""Last build step: page titles, descriptions, images and structured data on every indexable page.

  python3 _tools/seo_finalize.py

- Titles and descriptions from _tools/seo_meta.py go into <title>, the meta, og and twitter tags
  and the JSON-LD name/description of the page (adds the meta description where it is missing).
- Images: large JPG/PNG files are delivered as WebP (files made once with Pillow, see IMG),
  every <img> gets width/height so nothing jumps while loading, portraits get an alt text.
- The lead form headline gets a page-specific variant (LEAD_H2 in seo_meta.py).
- Pages without any JSON-LD get a WebPage block with a breadcrumb.
- The four template stylesheets (home, home-hero, theme, landing) are served as one minified
  file, site.bundle.css, so the browser waits for one request instead of four before painting.
  Edit the four source files, this step rebuilds the bundle and its ?v= hash.
Idempotent. Offer pages (angebot/) and intern/ are left alone. build_all.py runs it after the builders.
"""
import hashlib, html, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from seo_meta import META, LEAD_H2

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://getmarketing.team"
SKIP = {"angebot", "intern", ".git", "_tools", "_content"}

# src -> (new src, width, height). Originals stay for downloads and the offer pages.
IMG = {
    "/mission-booth.jpg": ("/mission-booth.webp", 900, 1200),
    "/press/creatives-takeover-ep05.jpg": ("/press/creatives-takeover-ep05.webp", 1280, 720),
    "/case-studies/img/lovelaice.png": ("/case-studies/img/lovelaice.webp", 680, 119),
}
for slug, (w, h) in {"special-machinery": (730, 500), "b2b-software": (970, 314), "first-aid-school": (980, 316),
                     "agency-lead-generation": (1000, 316), "jewelry-online-shop": (934, 496), "cooking-school": (516, 454),
                     "investment-school": (516, 454)}.items():
    IMG[f"/case-studies/img/{slug}.jpg"] = (f"/case-studies/img/{slug}.webp", w, h)
ALT_DARYA = {"en": "Darya Kablash, founder of GetMarketing", "de": "Darya Kablash, Gründerin von GetMarketing"}
ALT_PODCAST = {"en": "Darya Kablash on the Creatives Takeover podcast", "de": "Darya Kablash beim Podcast Creatives Takeover"}


BUNDLE = ["home.css", "home-hero.css", "theme.css", "landing.css"]
BUNDLE_OUT = "site.bundle.css"
CSS_LINK = re.compile(r'(?:<link rel="stylesheet" href="/(?:%s)\?v=[^"]*" />\n?)+' % "|".join(re.escape(b) for b in BUNDLE))


def minify_css(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    css = re.sub(r"\s*([{};,>])\s*", r"\1", css)
    return css.replace(";}", "}").strip()


def build_bundle():
    css = "\n".join(f"/* {name} */\n" + minify_css((ROOT / name).read_text(encoding="utf-8")) for name in BUNDLE) + "\n"
    out = ROOT / BUNDLE_OUT
    if not out.exists() or out.read_text(encoding="utf-8") != css:
        out.write_text(css, encoding="utf-8")
    return hashlib.sha1(css.encode()).hexdigest()[:8]


def url_of(p):
    rel = p.relative_to(ROOT).as_posix()
    return "/" if rel == "index.html" else "/" + rel[: -len("index.html")] if rel.endswith("/index.html") else "/" + rel


def attr(tag, name):
    m = re.search(r'\s%s="([^"]*)"' % name, tag)
    return m.group(1) if m else None


def set_attr(tag, name, value):
    v = html.escape(str(value), quote=True)
    if attr(tag, name) is not None:
        return re.sub(r'(\s%s=")[^"]*(")' % name, lambda m: m.group(1) + v + m.group(2), tag, count=1)
    return re.sub(r"\s*/?>$", lambda m: f' {name}="{v}"' + m.group(0), tag, count=1)


def fix_img(tag, lang):
    src = attr(tag, "src") or ""
    if src == "/darya.jpg":
        w = int(attr(tag, "width") or 0)
        small = 0 < w <= 64
        tag = set_attr(tag, "src", "/img/darya-128.webp" if small else "/img/darya-640.webp")
        if not small:
            tag = set_attr(set_attr(tag, "width", 640), "height", 640)
        if not attr(tag, "alt"):
            tag = set_attr(tag, "alt", "Darya Kablash" if small else ALT_DARYA[lang])
    elif src in IMG:
        new, w, h = IMG[src]
        tag = set_attr(tag, "src", new)
        if not attr(tag, "width"):
            tag = set_attr(set_attr(tag, "width", w), "height", h)
    elif src.startswith("data:image/") and not attr(tag, "width"):
        import base64, io
        from PIL import Image
        w, h = Image.open(io.BytesIO(base64.b64decode(src.split(",", 1)[1]))).size
        tag = set_attr(set_attr(tag, "width", w), "height", h)
    elif src.endswith("/logo.jpg"):
        if not attr(tag, "width"):
            tag = set_attr(set_attr(tag, "width", 36), "height", 36)
    if "creatives-takeover" in src or "ytimg.com" in src:
        if not attr(tag, "alt"):
            tag = set_attr(tag, "alt", ALT_PODCAST[lang])
    if attr(tag, "alt") is None:
        tag = set_attr(tag, "alt", "")
    return tag


def set_meta(s, title, desc, old_title):
    t, d = html.escape(title, quote=True), html.escape(desc, quote=True)
    s = re.sub(r"<title>.*?</title>", lambda m: f"<title>{t}</title>", s, count=1, flags=re.S)
    if re.search(r'<meta name="description" content="[^"]*"', s):
        s = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + d, s, count=1)
    else:
        s = re.sub(r"(</title>\n?)", lambda m: m.group(1) + f'<meta name="description" content="{d}" />\n', s, count=1)
    for prop in ('property="og:title"', 'name="twitter:title"'):
        s = re.sub(r'(<meta %s content=")[^"]*' % prop, lambda m: m.group(1) + t, s, count=1)
    for prop in ('property="og:description"', 'name="twitter:description"'):
        s = re.sub(r'(<meta %s content=")[^"]*' % prop, lambda m: m.group(1) + d, s, count=1)

    def ld(m):
        try:
            data = json.loads(m.group(2))
        except ValueError:
            return m.group(0)
        if isinstance(data, dict) and data.get("@type") in ("WebPage", "CollectionPage", "Article", "BlogPosting") and old_title:
            if data.get("name") == old_title or data.get("headline") == old_title:
                data["name" if "name" in data else "headline"] = title
                if "description" in data: data["description"] = desc
                return m.group(1) + json.dumps(data, ensure_ascii=False) + m.group(3)
        return m.group(0)
    return re.sub(r'(<script type="application/ld\+json">\s*)(.*?)(\s*</script>)', ld, s, flags=re.S)


def add_ld(s, url, lang, title, desc):
    if "application/ld+json" in s:
        return s
    home = SITE + ("/de/" if lang == "de" else "/")
    data = {"@context": "https://schema.org", "@type": "WebPage", "name": title, "description": desc, "url": SITE + url, "inLanguage": lang,
            "isPartOf": {"@type": "WebSite", "name": "GetMarketing", "url": SITE},
            "publisher": {"@type": "Organization", "name": "GetMarketing", "url": SITE, "logo": SITE + "/logo.jpg"},
            "breadcrumb": {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "GetMarketing", "item": home},
                {"@type": "ListItem", "position": 2, "name": re.split(r"\s[|:(]", title)[0], "item": SITE + url}]}}
    return s.replace("</head>", f'<script type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>\n</head>', 1)


def apply(path, css_hash):
    s = path.read_text(encoding="utf-8")
    head = s.split("</head>", 1)[0]
    if re.search(r'<meta name="robots" content="[^"]*noindex', head):
        return False
    url = url_of(path)
    lang = "de" if re.search(r'<html lang="de"', s) else "en"
    orig = s
    old_title = html.unescape(re.search(r"<title>(.*?)</title>", s, re.S).group(1)) if "<title>" in s else ""
    if url in META:
        title, desc = META[url]
        s = set_meta(s, title, desc, old_title)
    else:
        title = old_title
        m = re.search(r'<meta name="description" content="([^"]*)"', s)
        desc = html.unescape(m.group(1)) if m else ""
    s = add_ld(s, url, lang, title, desc)
    if url in LEAD_H2:
        txt, em = (html.escape(x, quote=False) for x in LEAD_H2[url])
        em = re.sub(r" (\S+)$", r"&nbsp;\1", em)
        txt = re.sub(r"(\d) (€)", r"\1&nbsp;\2", txt)
        s = re.sub(r'(<section id="start" class="lead-section">.*?<h2>).*?(</h2>)',
                   lambda m: f"{m.group(1)}{txt} <em>{em}</em>{m.group(2)}", s, count=1, flags=re.S)
    s = re.sub(r"<img\b[^>]*>", lambda m: fix_img(m.group(0), lang), s)
    s = CSS_LINK.sub(lambda m: f'<link rel="stylesheet" href="/{BUNDLE_OUT}?v={css_hash}" />\n', s, count=1)
    s = re.sub(r"/%s\?v=\w+" % re.escape(BUNDLE_OUT), f"/{BUNDLE_OUT}?v={css_hash}", s)
    if s != orig:
        path.write_text(s, encoding="utf-8")
        return True
    return False


def run():
    files = [p for p in sorted(ROOT.rglob("*.html")) if not set(p.relative_to(ROOT).parts) & SKIP]
    css_hash = build_bundle()
    print(sum(apply(p, css_hash) for p in files), "pages finalized")
    missing = [u for u in META if not any(url_of(p) == u for p in files)]
    if missing:
        print("seo_meta.py lists pages that do not exist:", missing)


if __name__ == "__main__":
    run()
