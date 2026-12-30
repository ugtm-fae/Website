#!/usr/bin/env python3
"""Checks that every local file the site points to exists (documents, page images,
photos, icons). Runs on GitHub after each push; run it yourself with:
    python3 tools/check-site.py"""
import os, re, sys, json, urllib.parse
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# site.html = the master file; the pages built from it (tools/build-pages.py) also point at assets/site/*
PAGES = ['site.html', 'index.html', 'anshita.html', 'balaghat.html', 'akhbar.html', 'dalil.html', 'sawt.html', 'khadamat.html', 'maqalat.html']
src = '\n'.join(open(os.path.join(ROOT, p), encoding='utf-8').read() for p in PAGES)
src = re.sub(r'/\*[\s\S]*?\*/|<!--[\s\S]*?-->', '', src)  # ignore examples in comments
refs = set()
for m in re.finditer(r'''(?:src|href|file|img|poster|data-preview|data-arcfile)\s*[=:]\s*["']((?:docs|assets|s)/[^"'#?]+)["']''', src):
    refs.add(m.group(1))
for m in re.finditer(r'''["']((?:docs|assets)/[^"'#?<>]+\.(?:pdf|jpe?g|png|webp|mp4|docx?))["']''', src):
    refs.add(m.group(1))
for m in re.finditer(r'''(?:src|href)="([a-zA-Z0-9_\-]+\.(?:png|ico|webmanifest|js|json|html|css))"''', src):
    refs.add(m.group(1))
# PDFs that have page images: docs/pages/<name> - صفحة N.jpg
pp = re.search(r'var PDF_PAGES=(\{[\s\S]*?\});', src)
if pp:
    try:
        pages = json.loads(re.sub(r"'", '"', pp.group(1)))
        for pdf, n in pages.items():
            base = 'docs/pages/' + re.sub(r'^docs/', '', pdf)[:-4]
            for i in range(1, int(n) + 1): refs.add(f'{base} - صفحة {i}.' + ('png' if base.startswith('docs/pages/موضوع امتحان ') else 'jpg'))
    except Exception as e:
        print('note: could not read PDF_PAGES:', e)
# the pages must be rebuilt after every change to site.html (python3 tools/build-pages.py)
import hashlib
h = hashlib.sha1(open(os.path.join(ROOT, 'site.html'), encoding='utf-8').read().encode()).hexdigest()[:12]
stale = [p for p in PAGES[1:] if f'from site.html {h}' not in open(os.path.join(ROOT, p), encoding='utf-8').read(400)]
if stale:
    print('PAGES NOT REBUILT after the last change to site.html: run python3 tools/build-pages.py ->', ', '.join(stale))
missing = sorted(r for r in refs if not os.path.exists(os.path.join(ROOT, urllib.parse.unquote(r))))
print(f'{len(refs)} linked files checked, {len(missing)} missing')
for r in missing: print('  MISSING:', r)
sys.exit(1 if missing or stale else 0)
