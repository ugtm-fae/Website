#!/usr/bin/env python3
"""Weekly picture «هذا الأسبوع في التعليم» for the WhatsApp channel and Facebook (user 2026-12-30). Not shown on the site.

    python3 -I tools/weekly/mk.py --new 2026-12-27 2027-01-02 > tools/weekly/specs/2027-01-03.json   # draft from our own posts
    python3 -I tools/weekly/mk.py tools/weekly/specs/2027-01-03.json /tmp/w.html                     # + prints the two share texts
    node tools/guide-card/shot.js /tmp/w.html "/tmp/هذا الأسبوع في التعليم - <الفترة>.jpg"

In the draft, keep 3 to 5 posts (most useful first) and shorten each «line» to about 60 characters, true to the post.
Spec: {"from","to","items":[{"id":"akh-…","line":"…"}]}
"""
import html, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SITE = 'https://ugtm-fae-taounate.org/'
M = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر']
def posts():
    for f in sorted(os.listdir(ROOT + '/p')):
        if f == 'index.html': continue
        t = open(f'{ROOT}/p/{f}', encoding='utf-8').read()
        d = re.search(r'"datePublished": "([\d-]+)"', t)
        if d and 'content="noindex"' not in t:
            yield f[:-5], d[1], html.unescape(re.search(r'og:title" content="([^"]+)', t)[1])
if sys.argv[1] == '--new':
    a, b = sys.argv[2:4]
    L = sorted((p for p in posts() if a <= p[1] <= b), key=lambda p: p[1], reverse=True)
    print(json.dumps({'from': a, 'to': b, 'items': [{'id': i, 'line': t} for i, _, t in L]}, ensure_ascii=False, indent=1)); sys.exit()
S = json.load(open(sys.argv[1], encoding='utf-8'))
known = {i for i, _, _ in posts()}
bad = [x['id'] for x in S['items'] if x['id'] not in known]
if bad or not 3 <= len(S['items']) <= 5: sys.exit(f'3 to 5 published posts, please (unknown: {bad})')
(y1, m1, d1), (y2, m2, d2) = (map(int, S[k].split('-')) for k in ('from', 'to'))
span = f'من {d1}' + (f' {M[m1-1]}' if m1 != m2 else '') + (f' {y1}' if y1 != y2 else '') + f' إلى {d2} {M[m2-1]} {y2}'
e = html.escape; n = len(S['items'])
row = ''.join(f'<div class="r"><img src="file://{ROOT}/s/img/{re.sub(r"[^A-Za-z0-9_-]", "_", x["id"])}.jpg"><span>{e(x["line"])}</span></div>' for x in S['items'])
open(sys.argv[2], 'w', encoding='utf-8').write(f'''<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>هذا الأسبوع في التعليم</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800&display=block">
<style>*{{box-sizing:border-box}}html,body{{margin:0}}.card,body{{width:1080px;height:1350px}}
.card{{position:relative;overflow:hidden;background:radial-gradient(circle at 80% 0,#8d1a53,transparent 55%),linear-gradient(165deg,#7A1145,#3B0721);color:#fff;font:600 32px/1.65 "Noto Kufi Arabic";padding:52px 54px 44px;display:flex;flex-direction:column}}
.card::before{{content:"";position:absolute;inset:18px;border:2px solid #E2A72B99;border-radius:26px;pointer-events:none}}
.h{{display:flex;align-items:center;gap:26px;padding:0 8px}}.h img{{height:132px}}.h b{{display:block;font-weight:800;font-size:58px;line-height:1.4;color:#F0B63A}}.h span{{font-size:28px;font-weight:600}}
.l{{height:4px;background:#E2A72B;margin:22px 8px;border-radius:9px}}
.b{{flex:1;display:flex;flex-direction:column;gap:{ {3:30,4:22,5:16}[n] }px;min-height:0}}
.r{{flex:1;min-height:0;display:flex;align-items:center;gap:28px;background:#ffffff14;border:2px solid #E2A72B77;border-radius:24px;padding:14px}}.r img{{height:100%;max-height:{ {3:230,4:192,5:150}[n] }px;aspect-ratio:1200/630;object-fit:cover;border-radius:16px}}.r span{{flex:1;font-size:{ {3:36,4:33,5:29}[n] }px;text-wrap:balance}}
.f{{text-align:center;padding-top:24px;font-size:26px;color:#F0B63A}}.f small{{display:block;font-size:22px;color:#ffe9f2;font-weight:500}}</style>
<div class="card"><div class="h"><img src="file://{ROOT}/assets/emblem.png"><div><b>هذا الأسبوع في التعليم</b><span>{span}</span></div></div><div class="l"></div><div class="b">{row}</div>
<div class="f">الجامعة الحرة للتعليم · المكتب الإقليمي بتاونات<small>التفاصيل في قسم «أخبار التعليم» بموقع المكتب</small></div></div>''')
print(f'--- WhatsApp ---\n*هذا الأسبوع في التعليم* | {span}\n')
for x in S['items']: print(f'🔹 {x["line"]}\n{SITE}s/{x["id"]}.html\n')
print(f'--- Facebook (no link) ---\nهذا الأسبوع في التعليم | {span}\n')
for x in S['items']: print(f'🔹 {x["line"]}')
print('\nلقراءة التفاصيل: موقع المكتب الإقليمي، قسم «أخبار التعليم».\n\n#الجامعة_الحرة_للتعليم #تاونات #أخبار_التعليم #نساء_ورجال_التعليم')
