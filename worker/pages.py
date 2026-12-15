# © 2026 Marios S. Kyriakou. All rights reserved.
# Writes the pages k/el/1.html … of the site, run as: python worker/pages.py
# The worker gives each shared certificate one of them, so that the post shows the address of the site.
# Keep PAGES the same as in worker.js.
from pathlib import Path

PAGES = {'el': 500, 'en': 100}
SITE, WORKER = 'https://mariosmsk.github.io/kornos/', 'https://kornos-kouza.mariosmsk.workers.dev/'
TEXT = {
    'el': ('Κυνήγι Κούζας · mariosmsk.github.io/kornos', 'Μάζεψα κουζάκια στον τρισδιάστατο χάρτη του Κόρνου. Μπορείς καλύτερα;', 'Πιστοποιητικό'),
    'en': ('Kouza Hunt · mariosmsk.github.io/kornos', 'I gathered little jars on the 3D map of Kornos. Can you beat me?', 'Certificate'),
}
PAGE = '''<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<title>{title}</title><meta name="description" content="{text}">
<meta property="og:type" content="website"><meta property="og:url" content="{site}k/{lang}/{n}.html"><meta property="og:title" content="{title}"><meta property="og:description" content="{text}">
<meta property="og:image" content="{worker}k/{lang}/{n}.png"><meta property="og:image:type" content="image/png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('{site}')</script>
</head><body><a href="{site}">{title}</a></body></html>
'''
root = Path(__file__).resolve().parent.parent / 'k'
for lang, many in PAGES.items():
    (root / lang).mkdir(parents=True, exist_ok=True)
    title, text, alt = TEXT[lang]
    for n in range(1, many + 1):
        (root / lang / f'{n}.html').write_text(PAGE.format(lang=lang, n=n, title=title, text=text, alt=alt, site=SITE, worker=WORKER), encoding='utf-8', newline='\n')
