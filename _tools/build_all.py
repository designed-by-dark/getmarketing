#!/usr/bin/env python3
"""Rebuild every generated page, then menu/footer, sitemap and the SEO check, in the right order.

  python3 _tools/build_all.py

Order matters: the page builders copy nav and footer from the homepages, site_nav.py then sets
the same menu and footer everywhere, app_links.py sends the analysis buttons to the app, build_sitemap.py lists what is indexable, seo_audit.py reports.
"""
import pathlib, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
STEPS = ["site_nav.py", "build_seo_pages.py", "build_landing.py", "build_static_pages.py", "build_case_pages.py", "usecase_pages.py",
         "build_agb.py", "build_guides.py", "site_nav.py", "app_links.py", "seo_finalize.py", "build_sitemap.py", "seo_audit.py"]

for step in STEPS:
    if not (HERE / step).exists():
        continue
    print(f"== {step}")
    r = subprocess.run([sys.executable, str(HERE / step)], cwd=HERE.parent)
    if r.returncode and step != "seo_audit.py":
        sys.exit(f"{step} failed")
