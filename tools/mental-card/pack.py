#!/usr/bin/env python3
"""Builds the pioneer lessons data for the site from the specs.
  python3 -I tools/mental-card/pack.py
Writes assets/pio/<set>.json (one per spec: lesson list + card bodies), assets/pio/card-<n>.css, and the PIO_SETS line in site.html.
drive.json = {"NE_ES_N1_P2_SEM1_S1.pptx": "<Drive file id>", ...} (folder «TilmideTice (New)»): PowerPoint and worksheet links.
Then run tools/build-pages.py as usual."""
import json, glob, os, re, subprocess, sys, tempfile, hashlib
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H)); OUT = R + '/assets/pio'
os.makedirs(OUT, exist_ok=True)
DR = json.load(open(H + '/drive.json')); css = {}; sets = {}; fit = set(); miss = []
for f in glob.glob(OUT + '/*'):
    if f.endswith(('.json', '.css')): os.remove(f)
for sp in sorted(glob.glob(H + '/specs/*.json')):
    k = os.path.basename(sp)[:-5]; s = json.load(open(sp))
    if not s.get('lessons'): continue
    t = tempfile.mkdtemp(); subprocess.run([sys.executable, '-I', H + '/mk.py', sp, t], check=True, stdout=subprocess.DEVNULL)
    L = []
    for x in s['lessons']:
        h = open(f"{t}/{x['src']}.html", encoding='utf-8').read()
        c = re.search('<style>(.*?)</style>', h, re.S)[1]; css.setdefault(c, len(css) + 1)
        b = re.search(r'<body class="(.*?)">(.*?)(<script>.*?</script>)?\s*</body>', h, re.S)
        if b[3]: fit.add(b[3])
        n = re.sub(r'(N\d)-(\d)', r'\1&\2', x['src']); d = dict(t=re.sub(r'\s*\n\s*', ' · ', x['title']), n=x['session'], c=css[c], b=b[1], h=b[2].strip())
        m = re.search(r'_P(\d)_(SEM|PAR)(\d)_S(\d+)$', x['src']); sup = m[2] == 'PAR'
        if sup and not k.startswith('sup'): continue  # 11 French level 6 support lessons also sit in the regular spec
        d['g'] = [int(m[3])] if sup else [int(m[1]), int(m[3])]; d['n'] = int(m[4])
        d['i'] = m[0][1:].replace('_', '-').lower()
        p = DR.get(n + '.pptx')
        if p: d['p'] = p
        else: miss.append(n)
        if DR.get(n + '.pdf'): d['f'] = DR[n + '.pdf']
        L.append(d)
    j = json.dumps(dict(sub=s['subject'], lv=re.sub(r'\s*(و|et)\s*', '+', str(s['level'])), fr=int(s.get('lang') == 'fr'), l=L), ensure_ascii=False, separators=(',', ':'))
    open(f'{OUT}/{k}.json', 'w', encoding='utf-8').write(j); sets[k] = [len(L), hashlib.md5(j.encode()).hexdigest()[:6]]
assert len(css) == 1, 'bitaqa.html loads one stylesheet (card-1.css)'
for c, i in css.items(): open(f'{OUT}/card-{i}.css', 'w', encoding='utf-8').write(c)
assert len(fit) == 1, 'the fit script must be the same on every card'
open(OUT + '/fit.js', 'w', encoding='utf-8').write(re.sub('</?script>', '', fit.pop()))
p = R + '/site.html'; h = open(p, encoding='utf-8').read()
h, n = re.subn(r'var PIO_SETS=\{.*?\};', lambda _: 'var PIO_SETS=' + json.dumps(sets, separators=(',', ':')) + ';', h); assert n == 1, 'PIO_SETS line not found in site.html'
open(p, 'w', encoding='utf-8').write(h)
print(len(sets), 'sets', sum(v[0] for v in sets.values()), 'lessons; no PowerPoint id:', miss)
