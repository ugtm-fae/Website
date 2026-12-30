#!/usr/bin/env python3
"""Two things the teacher's guide needs outside the page (user 2026-12-30). Called by tools/build-pages.py; no hand work.

1. «أرسل هذه البطاقة إلى زميل(ة)»: every guide card with an id (rukhsa-*, madha-*, tarsim-*, haraka-*, taqaud-*) gets
   s/<id>.html (preview for WhatsApp, then dalil.html#<id>) and its picture s/img/<id>.jpg (tools/card-shot.js, Chromium,
   only when the card changed; s/cards.json keeps the fingerprints). A new card only needs an id in site.html.
2. «اربط الرزنامة بهاتفك»: cal/rouznama[-p|-c|-l][-fr].ics, the calendar (CAL) as files that phones re-read by themselves.
   Published addresses: never rename them, people's calendars are subscribed to them.
"""
import datetime, hashlib, html, json, os, re, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(ROOT, *a)
rd = lambda f: open(P(f), encoding='utf-8').read()
def wr(f, t):
    if not os.path.exists(P(f)) or open(P(f), encoding='utf-8', newline='').read() != t:
        os.makedirs(os.path.dirname(P(f)), exist_ok=True); open(P(f), 'w', encoding='utf-8', newline='').write(t)
e = lambda s: html.escape(s, quote=True)
src = rd('site.html')
SITE = re.search(r'<link rel="canonical" href="([^"]+)"', src).group(1)

# ---------- 1. guide cards ----------
SEC = {'rukhsa': 'دليل الرخص', 'madha': 'ماذا أفعل إذا…؟', 'tarsim': 'الترسيم', 'haraka': 'الحركة الانتقالية · مذكرة 2026', 'taqaud': 'التقاعد'}
ar = lambda h: [re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', x))).strip() for x in re.findall(r'<span class="ar">(.*?)</span>', h, re.S)]
cards = []
for m in re.finditer(r'<details class="(lv|mf)" id="((\w+)-[\w-]+)">(.*?)</details>', src, re.S):
    su, body = m[4].split('</summary>', 1)
    t = ar(re.search(r'<b>(.*?)</b>', su, re.S)[1])[0]
    chips = [ar(x)[0] for x in re.findall(r'<i(?: class="[\w -]+")?>(.*?)</i>', su, re.S)]
    ref = re.sub(r'^السند:\s*', '', ar(re.search(r'<p class="lv-ref">(.*?)</p>', body, re.S)[1])[0])
    cards.append(dict(id=m[2], sec=SEC[m[3]], t=('إذا ' + t if m[1] == 'mf' else t), chips=chips, ref=ref))
assert len({c['id'] for c in cards}) == len(cards) > 50

ltr = lambda s: re.sub(r'(?<![A-Za-z0-9.])(\d+(?:[.,X-]\d+)*%?)', r'<bdi>\1</bdi>', e(s))
CSS = '''*{box-sizing:border-box;margin:0;padding:0}html,body{width:1200px;height:630px;overflow:hidden}
body{position:relative;font-family:"Noto Kufi Arabic",sans-serif;color:#3A1228;background:radial-gradient(90% 90% at 50% 20%,#8C1652 0%,#5A0A32 55%,#2A0417 100%)}
.hd{position:absolute;top:26px;right:48px;left:48px;height:84px;display:flex;align-items:center;gap:18px;color:#fff}
.hd i{width:80px;height:80px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 4px #E2A72B}.hd img{width:56px}
.hd b{font:700 32px/1.25 "El Messiri";display:block}.hd small{font:600 21px/1.2 "El Messiri";color:#F6CF6A}
.sec{margin-inline-start:auto;background:linear-gradient(180deg,#F6CF6A,#E2A72B);color:#3D0621;font:700 26px/1.3 "El Messiri";border-radius:99px;padding:9px 28px 11px}
.pg{position:absolute;top:132px;left:48px;right:48px;bottom:44px;background:#FFF8EE;border-radius:26px;box-shadow:0 18px 44px rgba(0,0,0,.45),inset 0 0 0 4px #E2A72B;padding:30px 52px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:26px}
h1{font:700 74px/1.3 "El Messiri";color:#540A2F;text-wrap:balance}
.ch{display:flex;flex-wrap:wrap;justify-content:center;gap:16px}.ch span{background:linear-gradient(160deg,#7A1145,#540A2F);color:#fff;font-weight:700;font-size:35px;line-height:1.5;border-radius:18px;padding:10px 32px 13px;box-shadow:inset 0 0 0 3px #E2A72B}
.rf{font-weight:600;font-size:21px;line-height:1.75;color:#6E5160;border-top:2px dashed rgba(122,17,69,.22);padding-top:18px;max-width:1020px;text-wrap:balance}.rf b{color:#7A1145}
.tri{position:absolute;left:0;right:0;bottom:0;height:12px;display:flex}.tri i{flex:1}bdi{unicode-bidi:isolate}'''
def picture(c):
    return f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@600;700&family=El+Messiri:wght@600;700&display=block" rel="stylesheet"><style>{CSS}</style></head><body>
<div class="hd"><i><img src="/assets/emblem.png"></i><div><b>الجامعة الحرة للتعليم</b><small>المكتب الإقليمي بتاونات</small></div><span class="sec">{ltr(c['sec'])}</span></div>
<div class="pg"><h1>{ltr(c['t'])}</h1><div class="ch">{''.join(f'<span>{ltr(x)}</span>' for x in c['chips'])}</div><p class="rf"><b>السند القانوني:</b> {ltr(c['ref'])}</p></div>
<div class="tri"><i style="background:#2E7D3A"></i><i style="background:#E2A72B"></i><i style="background:#7A1145"></i></div></body></html>'''
made = json.loads(rd('s/cards.json')) if os.path.exists(P('s/cards.json')) else {}
want = {c['id']: hashlib.sha1(picture(c).encode()).hexdigest()[:8] for c in cards}
ok = lambda i: made.get(i) == want[i] and os.path.exists(P('s/img', i + '.jpg'))
todo = [c for c in cards if not ok(c['id'])]
if todo:
    with tempfile.TemporaryDirectory() as d:
        for c in todo: open(os.path.join(d, c['id'] + '.html'), 'w', encoding='utf-8').write(picture(c))
        try:
            r = subprocess.run(['node', P('tools/card-shot.js'), d], capture_output=True, text=True, timeout=240); out = r.stdout.split()
            if r.stderr.strip(): print(r.stderr.strip()[:600])
        except Exception as x: out = []; print('cards:', x)
    made.update({i: want[i] for i in out if i in want})
    wr('s/cards.json', json.dumps({i: made[i] for i in sorted(made) if i in want}, indent=0) + '\n')
    bad = [c['id'] for c in todo if not ok(c['id'])]
    print(f'guide cards: {len(todo) - len(bad)} pictures made' + (f' · NOT made (needs Chromium; the general picture is used): {", ".join(bad)}' if bad else ''))
for c in cards:
    i, t = c['id'], f"{c['t']} · {c['sec']}"
    im = f'{SITE}s/img/{i}.jpg?v={want[i]}' if ok(i) else SITE + 'og-image.png'
    d = ' · '.join(c['chips']) + '. السند: ' + c['ref']; go = f'../dalil.html?from=s-{i}#{i}'
    wr(f's/{i}.html', f'''<!DOCTYPE html>
<!-- built by tools/build-cards.py -->
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<title>{e(t)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{e(d)}">
<link rel="canonical" href="{SITE}dalil.html">
<meta property="og:type" content="article"><meta property="og:site_name" content="الجامعة الحرة للتعليم · تاونات">
<meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(d)}">
<meta property="og:url" content="{SITE}s/{i}.html"><meta property="og:image" content="{im}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{im}">
<meta http-equiv="refresh" content="1;url={go}">
<script>location.replace("../dalil.html?from=s-{i}"+(/[?&]lang=fr/.test(location.search)?"&lang=fr":"")+"&t="+Date.now()+"#{i}")</script>
</head><body style="font-family:sans-serif;text-align:center;padding:3rem"><a href="{go}">{e(t)}</a></body></html>
''')

# ---------- 2. calendar files ----------
var = lambda n, a, b: re.search(r'var ' + n + r'=\%s([\s\S]*?)\%s;' % (a, b), src).group(1)
CAL, CS = json.loads(subprocess.run(['node', '-e', 'process.stdout.write(JSON.stringify([[' + var('CAL', '[', ']') + '],{' + var('CALSRC', '{', '}') + '}]))'], capture_output=True, text=True, check=True).stdout)
uid = {}
for x in CAL: uid[x['ar']] = hashlib.sha1(x['ar'].encode()).hexdigest()[:12]   # same words = same event: a changed date moves it instead of doubling it
assert len(uid) == len(CAL), 'two calendar lines with the same Arabic title'
CY = {'': ('', ''), 'p': (' · الابتدائي', ' · Primaire'), 'c': (' · الإعدادي', ' · Collège'), 'l': (' · التأهيلي', ' · Lycée')}
q = lambda s: re.sub(r'([\\;,])', r'\\\1', re.sub('[\u2066-\u2069]', '', s)).replace('\n', '\\n')
def fold(l):   # RFC 5545: lines of at most 75 bytes
    out, cur, n = [], '', 0
    for ch in l:
        b = len(ch.encode())
        if n + b > 74: out.append(cur); cur, n = ' ', 1
        cur += ch; n += b
    return '\r\n'.join(out + [cur])
for cy, nm in CY.items():
    for k, lang in enumerate(('ar', 'fr')):
        L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//FAE Taounate//Rouznama//' + lang.upper(), 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
             'X-WR-CALNAME:' + q(('رزنامة الأستاذ' if not k else 'Calendrier de l’enseignant') + nm[k]), 'X-WR-TIMEZONE:Africa/Casablanca', 'REFRESH-INTERVAL;VALUE=DURATION:PT12H', 'X-PUBLISHED-TTL:PT12H']
        for x in CAL:
            if cy and x.get('g') and cy not in x['g']: continue
            n = x.get('n' + lang) or (('قبل هذا التاريخ' if not k else 'Avant cette date') if x.get('pre') else '')
            end = (datetime.date.fromisoformat(x.get('e') or x['d']) + datetime.timedelta(1)).strftime('%Y%m%d')
            L += ['BEGIN:VEVENT', f'UID:{uid[x["ar"]]}@ugtm-fae-taounate.org', 'DTSTAMP:20261230T000000Z', 'DTSTART;VALUE=DATE:' + x['d'].replace('-', ''), 'DTEND;VALUE=DATE:' + end,
                  'SUMMARY:' + q((('قبل: ' if not k else 'Avant : ') if x.get('pre') else '') + x[lang]),
                  'DESCRIPTION:' + q((n + '\n' if n else '') + ('المصدر: ' if not k else 'Source : ') + CS[x['src']][k] + f'\n{SITE}dalil.html#rouznama'), 'TRANSP:TRANSPARENT', 'END:VEVENT']
        wr('cal/rouznama' + (f'-{cy}' if cy else '') + ('-fr' if k else '') + '.ics', '\r\n'.join(map(fold, L + ['END:VCALENDAR'])) + '\r\n')
print(f'guide: {len(cards)} share pages · calendar: {len(CAL)} dates in cal/')
