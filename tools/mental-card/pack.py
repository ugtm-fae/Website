#!/usr/bin/env python3
"""Builds the pioneer lessons data for the site.
  python3 -I tools/mental-card/pack.py
Reads specs/<set>.json (title, level, week...) + cards/<set>.json (the landscape card: goals, tools, steps, centre) + drive.json.
Writes assets/pio/<set>.json, copies card.js / card.css / khatam.png there, and the PIO_SETS line in site.html.
drive.json = {"NE_ES_N1_P2_SEM1_S1.pptx": "<Drive file id>", ...} (folder «TilmideTice (New)»): PowerPoint and worksheet links.
Then run tools/build-pages.py as usual."""
import json, glob, os, re, shutil, hashlib
H = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(os.path.dirname(H)); OUT = R + '/assets/pio'
os.makedirs(OUT, exist_ok=True)
DR = json.load(open(H + '/drive.json')); sets = {}; miss = []
for f in glob.glob(OUT + '/*'): os.remove(f)
for f in ('card.js', 'card.css', 'khatam.png'): shutil.copy(f'{H}/{f}', OUT)
def pills(s, x, fr):
    lv = str(s['level']); two = ' و' in lv or ' et ' in lv
    W = ('Niveaux' if two else 'Niveau', 'Période', 'Semaine', 'Séance') if fr else ('المستويان' if two else 'المستوى', 'المرحلة', 'الأسبوع', 'الحصة')
    p = [s['subject'], f'{W[0]} {lv}']
    if x.get('meta'): return p + x['meta']
    return p + [f"{W[1]} {x['stage']}"] + ([f"الوحدة {x['unit_no']}"] if x.get('unit_no') else []) + [f"{W[2]} {x['week']}", f"{W[3]} {x['session']}"]
for sp in sorted(glob.glob(H + '/specs/*.json')):
    k = os.path.basename(sp)[:-5]; s = json.load(open(sp)); fr = s.get('lang') == 'fr'
    if not s.get('lessons'): continue
    C = json.load(open(f'{H}/cards/{k}.json')); L = []
    for x in s['lessons']:
        n = re.sub(r'(N\d)-(\d)', r'\1&\2', x['src'])
        m = re.search(r'_P(\d)_(SEM|PAR)(\d)_S(\d+)$', x['src']); sup = m[2] == 'PAR'
        if sup and not k.startswith('sup'): continue  # 11 French level 6 support lessons also sit in the regular spec
        c = C[x['src']]
        d = dict(t=re.sub(r'\s*\n\s*', ' · ', x['title']).replace('مراجعة وتوليف وتثبيت: ', ''), i=m[0][1:].replace('_', '-').lower(), n=int(m[4]), w=[int(m[3])] if sup else [int(m[1]), int(m[3])],
                 l=x.get('lab') or ('حصة مراجعة' if 'review' in x else f"الدرس {x['lesson']}" if x.get('lesson') else f"الحصة {x['session']}"),
                 p=pills(s, x, fr), g=c['goal'], o=c['tools'], s=c['steps'], h=c['hub'])
        p = DR.get(n + '.pptx')
        if p: d['d'] = p
        else: miss.append(n)
        if DR.get(n + '.pdf'): d['f'] = DR[n + '.pdf']
        L.append(d)
    j = json.dumps(dict(sub=s['subject'], lv=re.sub(r'\s*(و|et)\s*', '+', str(s['level'])), fr=int(fr), l=L), ensure_ascii=False, separators=(',', ':'))
    open(f'{OUT}/{k}.json', 'w', encoding='utf-8').write(j); sets[k] = [len(L), hashlib.md5(j.encode()).hexdigest()[:6]]
p = R + '/site.html'; h = open(p, encoding='utf-8').read()
h, n = re.subn(r'var PIO_SETS=\{.*?\};', lambda _: 'var PIO_SETS=' + json.dumps(sets, separators=(',', ':')) + ';', h); assert n == 1, 'PIO_SETS line not found in site.html'
open(p, 'w', encoding='utf-8').write(h)
json.dump({k: v[0] for k, v in sets.items()}, open(f'{OUT}/sets.json', 'w'), separators=(',', ':'))  # for the record book (mudhakkira.html)
print(len(sets), 'sets', sum(v[0] for v in sets.values()), 'lessons; no PowerPoint id:', miss)
