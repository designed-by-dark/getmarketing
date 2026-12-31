#!/usr/bin/env python3
"""Tell Bing and other IndexNow search engines which pages are new. Run after a publish is live:

  python3 _tools/indexnow.py 2026-12-31     # all sitemap pages changed on or after this date
"""
import json, pathlib, re, sys, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = "getmarketing.team"
key = next(p.stem for p in ROOT.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", p.stem))
pages = re.findall(r"<loc>(.*?)</loc><lastmod>(.*?)</lastmod>", (ROOT / "sitemap.xml").read_text())
urls = [u for u, d in pages if d >= sys.argv[1]]
req = urllib.request.Request("https://api.indexnow.org/indexnow", method="POST",
    data=json.dumps({"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{key}.txt", "urlList": urls}).encode(),
    headers={"Content-Type": "application/json; charset=utf-8"})
print(len(urls), "URLs, answer:", urllib.request.urlopen(req, timeout=30).status)
