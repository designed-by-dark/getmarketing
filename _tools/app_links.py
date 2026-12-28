#!/usr/bin/env python3
"""Send every "free website analysis" call to action straight to the app.

  python3 _tools/app_links.py

The analysis runs in the app (app.getmarketing.team), nothing is requested by email any more.
On every page this step
  - points all #start links to the app's sign-up page, which asks for the website itself
  - turns the website field in the heroes into a button
  - replaces the old lead form in the #start section with a button
Safe to run again: pages that are already converted stay as they are.
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKIP = {"intern", "_content", "_tools", "node_modules", ".git"}
APP = "https://app.getmarketing.team/registrieren"

T = {
 "en": dict(
    intro="Enter your website in the app. The analysis uses real search data and turns into a marketing plan for your&nbsp;company.",
    get3="<b>Your marketing plan</b> with the pages that will bring you&nbsp;enquiries",
    who="founder of&nbsp;GetMarketing", head="Get your free&nbsp;analysis",
    steps=["Create a free account with your&nbsp;website", "GetMarketing analyses your&nbsp;website", "You get your marketing&nbsp;plan"],
    btn="Start my free analysis", trust=["Free", "No&nbsp;obligation"],
    alt='Want to know what the plan contains? <a href="/marketing-plan-generator/">See how your marketing plan is made&nbsp;→</a>'),
 "de": dict(
    intro="Trag deine Website in der App ein. Die Analyse nutzt echte Suchdaten, und daraus entsteht der Marketingplan für dein&nbsp;Unternehmen.",
    get3="<b>Dein Marketingplan</b> mit den Seiten, die dir Anfragen&nbsp;bringen",
    who="Gründerin von&nbsp;GetMarketing", head="Hol dir deine kostenlose&nbsp;Analyse",
    steps=["Kostenloses Konto mit deiner Website&nbsp;anlegen", "GetMarketing analysiert deine&nbsp;Website", "Du bekommst deinen&nbsp;Marketingplan"],
    btn="Kostenlose Analyse starten", trust=["Kostenlos", "Unverbindlich"],
    alt='Du willst wissen, was im Plan steht? <a href="/marketingplan-erstellen/">So entsteht dein Marketingplan&nbsp;→</a>'),
}


def card(t):
    steps = "".join(f"<li>{x}</li>" for x in t["steps"])
    trust = "".join(f"<li>{x}</li>" for x in t["trust"])
    return f'''<div class="lead-form-card">
      <div class="lf-head"><h3>{t["head"]}</h3></div>
      <ol class="lead-steps">{steps}</ol>
      <a href="{APP}" class="lf-submit">{t["btn"]} <span aria-hidden="true">→</span></a>
      <ul class="lf-trust">{trust}</ul>
    </div>'''


def lead_section(sec, t):
    if 'id="lead-form"' not in sec:
        return sec
    def sub(pattern, new):
        nonlocal sec
        sec, n = re.subn(pattern, lambda m: new, sec, count=1, flags=re.S)
        if n != 1:
            raise SystemExit(f"lead section changed, no match for {pattern}")
    sub(r'<p class="intro">.*?</p>', f'<p class="intro">{t["intro"]}</p>')
    sub(r'<li><b>(?:A concrete proposal|Ein konkretes Angebot)</b>.*?</li>', f'<li>{t["get3"]}</li>')
    sub(r'<p><b>Darya Kablash</b>.*?</p>', f'<p><b>Darya Kablash</b><br>{t["who"]}</p>')
    sub(r'<div class="lead-form-card">.*?</form>\s*</div>', card(t))
    sub(r'<p class="lead-alt">.*?</p>', f'<p class="lead-alt">{t["alt"]}</p>')
    return sec


def convert(s):
    t = T["de" if re.search(r'<html[^>]*lang="de', s) else "en"]
    s = re.sub(r'<section id="start" class="lead-section">.*?</section>', lambda m: lead_section(m.group(0), t), s, flags=re.S)
    s = re.sub(r'<form class="hero-url".*?<button type="submit" class="btn-hero">(.*?)</button>\s*</form>',
               lambda m: f'<div class="hero-row"><a href="{APP}" class="btn-hero">{m.group(1)}</a></div>', s, flags=re.S)
    s = re.sub(r'href="(?:/|/de/)?#(?:start|cta)"', f'href="{APP}"', s)
    s = re.sub(r'href="https://app\.getmarketing\.team/?"', f'href="{APP}"', s)
    s = re.sub(r' data-interest="[^"]*"', "", s)
    s = re.sub(r'<script>document\.addEventListener\("DOMContentLoaded",function\(\)\{var s=document\.querySelector\("#lead-form select\[name=interest\]"\);.*?</script>\n?', "", s, flags=re.S)
    s = s.replace("<p>Schick uns deine Website. Dann", "<p>Gib deine Website in der App ein. Dann").replace("<p>Send us your website. You", "<p>Enter your website in the app. You")
    s = s.replace("Kostenlose Analyse anfordern", "Kostenlose Analyse starten").replace("Kostenlose Website-Analyse anfordern", "Kostenlose Website-Analyse starten")
    return s


def run():
    n = 0
    for p in sorted(ROOT.rglob("*.html")):
        if set(p.relative_to(ROOT).parts) & SKIP:
            continue
        old = p.read_text(encoding="utf-8")
        new = convert(old)
        if new != old:
            p.write_text(new, encoding="utf-8")
            n += 1
    print(n, "pages now link to the app")


if __name__ == "__main__":
    run()
