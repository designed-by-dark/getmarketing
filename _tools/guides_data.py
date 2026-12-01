"""Topic clusters for the guide hubs (/guides/, /de/ratgeber/), the "Guides" menu and the footer.

Every topic page from _content/ belongs to exactly one cluster. Each entry: (en_slug, de_slug, en_name, de_name, en_teaser, de_teaser).
Used by _tools/build_guides.py and _tools/site_nav.py.
"""

HUB = {"en": "/guides/", "de": "/de/ratgeber/"}
HUB_LABEL = {"en": "Guides", "de": "Ratgeber"}

CLUSTERS = [
 {"en": "AI marketing team", "de": "KI-Marketingteam",
  "en_sub": "What an AI marketing team, AI CMO or outsourced marketing can take off your plate.",
  "de_sub": "Was ein KI-Marketingteam, ein KI-CMO oder ausgelagertes Marketing dir abnehmen kann.",
  "pages": [
   ("ai-marketing-team", "ki-marketingteam", "AI marketing team", "KI-Marketingteam",
    "How a team of AI agents plans, writes and measures your marketing.", "Wie ein Team aus KI-Agenten dein Marketing plant, schreibt und misst."),
   ("ai-cmo", "ki-cmo", "AI CMO", "KI-CMO",
    "The marketing lead that decides what matters and gets it done.", "Die Marketingleitung, die Prioritäten setzt und sie umsetzt."),
   ("virtual-cmo", "virtueller-cmo", "Virtual CMO", "Virtueller CMO",
    "Strategy plus execution, for companies without a marketing head.", "Strategie und Umsetzung für Firmen ohne Marketingleitung."),
   ("ai-marketing-manager", "ki-marketing-manager", "AI marketing manager", "KI-Marketing-Manager",
    "Day-to-day marketing work handled by AI, approved by you.", "Die laufende Marketingarbeit macht die KI, du gibst frei."),
   ("ai-marketing-agency", "ki-marketing-agentur", "AI marketing agency", "KI-Marketing-Agentur",
    "What an AI marketing agency does and when it beats a classic one.", "Was eine KI-Marketing-Agentur leistet und wann sie die bessere Wahl ist."),
   ("done-for-you-marketing", "marketing-auslagern", "Done-for-you marketing", "Marketing auslagern",
    "Hand over your marketing without hiring or briefing an agency.", "Marketing abgeben, ohne einzustellen oder eine Agentur zu briefen."),
  ]},
 {"en": "SEO and content", "de": "SEO und Content",
  "en_sub": "Getting found on Google and in AI answers, from diagnosis to published page.",
  "de_sub": "Bei Google und in KI-Antworten gefunden werden, von der Diagnose bis zur Live-Seite.",
  "pages": [
   ("ai-seo-tool", "ki-seo-tool", "AI SEO tool", "KI-SEO-Tool",
    "Find what costs you rankings first, then build pages that rank.", "Erst finden, was Rankings kostet, dann Seiten bauen, die ranken."),
   ("automate-seo", "seo-automatisieren", "Automate SEO", "SEO automatisieren",
    "Which SEO tasks you can automate and which need a human check.", "Welche SEO-Aufgaben sich automatisieren lassen und welche nicht."),
   ("ai-blog-writing", "ki-blogartikel-schreiben", "AI blog writing", "KI-Blogartikel schreiben",
    "Blog articles that start with what your buyers search for.", "Artikel, die mit den Suchen deiner Käufer beginnen."),
   ("does-google-penalize-ai-content", "bestraft-google-ki-content", "Does Google penalise AI content?", "Bestraft Google KI-Content?",
    "Google's guidance, data from 600,000 pages and our own projects.", "Googles Richtlinien, Daten aus 600.000 Seiten und unsere Projekte."),
  ]},
 {"en": "AI and automation", "de": "KI und Automatisierung",
  "en_sub": "Where AI and automation help in marketing, and where they fall short.",
  "de_sub": "Wo KI und Automatisierung im Marketing helfen und wo sie an Grenzen stoßen.",
  "pages": [
   ("ai-in-marketing", "marketing-ki", "AI in marketing", "Marketing-KI",
    "What marketing AI can do, where it fails and how to use it well.", "Was Marketing-KI kann, wo sie scheitert und wie du sie sinnvoll nutzt."),
   ("marketing-automation", "marketing-automatisierung", "Marketing automation", "Marketing-Automatisierung",
    "How marketing automation works, with examples and KPIs.", "Wie Marketing-Automatisierung funktioniert, mit Beispielen und KPIs."),
   ("ai-marketing-automation", "ki-marketing-automatisierung", "AI marketing automation", "KI-Marketing-Automatisierung",
    "Automation that starts with a diagnosis and ends in enquiries.", "Automatisierung, die mit einer Diagnose beginnt und Anfragen bringt."),
  ]},
 {"en": "B2B lead generation", "de": "B2B-Leadgenerierung",
  "en_sub": "Process, channels and strategies for a predictable B2B pipeline.",
  "de_sub": "Prozess, Kanäle und Strategien für eine planbare B2B-Pipeline.",
  "pages": [
   ("b2b-lead-generation", "b2b-leadgenerierung", "B2B lead generation", "B2B-Leadgenerierung",
    "The complete guide: process, MQL and SQL, channels and cost per lead.", "Der Leitfaden: Prozess, MQL und SQL, Kanäle und Kosten pro Lead."),
   ("b2b-lead-generation-strategies", "b2b-leadgenerierung-strategien", "B2B lead generation strategies", "Strategien für B2B-Leadgenerierung",
    "Inbound vs outbound, 10 proven strategies and lead scoring.", "Inbound gegen Outbound, 10 bewährte Strategien und Lead Scoring."),
   ("b2b-linkedin-lead-generation", "linkedin-leadgenerierung-b2b", "LinkedIn lead generation", "LinkedIn-Leadgenerierung",
    "Profile, content, outreach and measurement on LinkedIn.", "Profil, Content, Ansprache und Messung auf LinkedIn."),
  ]},
 {"en": "Marketing by company type", "de": "Marketing nach Unternehmensart",
  "en_sub": "Strategies, channels and budgets for small companies and SaaS.",
  "de_sub": "Strategien, Kanäle und Budgets für kleine Unternehmen und SaaS.",
  "pages": [
   ("marketing-for-small-businesses", "marketing-fuer-kleine-unternehmen", "Marketing for small businesses", "Marketing für kleine Unternehmen",
    "Target group, channels and a small budget at a glance.", "Zielgruppe, Kanäle und kleines Budget im Überblick."),
   ("marketing-for-saas", "saas-marketing", "Marketing for SaaS", "SaaS-Marketing",
    "Get found by buyers, not just visitors.", "Von Käufern gefunden werden, nicht nur von Besuchern."),
  ]},
 {"en": "Free tool", "de": "Kostenloses Tool",
  "en_sub": "Turn your website into a marketing plan built on real search data.",
  "de_sub": "Aus deiner Website einen Marketingplan auf Basis echter Suchdaten machen.",
  "pages": [
   ("marketing-plan-generator", "marketingplan-erstellen", "Marketing plan generator", "Marketingplan erstellen",
    "Channel priorities, keyword roadmap and content calendar for free.", "Kanal-Prioritäten, Keyword-Roadmap und Content-Plan, kostenlos."),
  ]},
]


def pages(lang):
    """[(cluster_label, [(url, name, teaser)])]"""
    i = 0 if lang == "en" else 1
    return [(c[lang], c[lang + "_sub"], [("/" + p[i] + "/", p[2 + i], p[4 + i]) for p in c["pages"]]) for c in CLUSTERS]
