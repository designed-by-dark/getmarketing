#!/usr/bin/env python3
"""Kept for old habits: the menu now comes from _tools/site_nav.py (use cases, guides, company, footer).

  python3 _tools/nav_usecases.py   ==  python3 _tools/site_nav.py
"""
import pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from site_nav import apply, run

if __name__ == "__main__":
    run()
