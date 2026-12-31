"""Post thumbnails (picture + short hook), like the photo thumbnails on ugtm.ma (user 2026-12-22).

400x250 layout shot at 4x = 1600x1000 JPG (sharp on big PC cards, user 2026-12-24). News items set "h":225 = 16:9, 2400x1350 at 6x. Photo full bleed, burgundy shade, emblem in a gold ring,
gold type badge, big hook line (numbers in gold) and a small line under it.

Usage:
  python3 -I tools/thumbs/mk.py tools/thumbs/specs/docs.json /tmp/thumbs      (one HTML per item)
  node tools/thumbs/shot.js /tmp/thumbs assets/thumbs                         (one JPG per item: <id>.jpg)
  Link previews (s/img, WhatsApp): add "og" → python3 -I tools/thumbs/mk.py <spec> /tmp/og og && node tools/thumbs/shot.js /tmp/og assets/thumbs/og
  = the same design laid out at 1200x630, so the gold frame and text are never cropped (make-share-pages.py takes assets/thumbs/og/<id>.jpg)
  French: the same with specs/fr.json, and shot.js straight into assets/thumbs/fr (site.html finds them by id, list FAE_THF)
Spec: see tools/thumbs/specs/docs.json. Hooks come only from the post's own text.
"""
import base64, html, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sp = json.load(open(sys.argv[1], encoding='utf-8'))
out = sys.argv[2]
os.makedirs(out, exist_ok=True)
e = html.escape
b64 = lambda p, t: f'data:{t};base64,' + base64.b64encode(open(p, 'rb').read()).decode()
emb = b64(os.path.join(ROOT, 'tools/pink-statement/emblem.png'), 'image/png')
# "low":1 = darker band only at the bottom (group photos whose faces sit in the middle); the French text then goes to the right
# "lang":"fr" at the top of the spec = the French versions (tools/thumbs/specs/fr.json): photo, pos and h come from docs.json / news.json
FR = sp.get('lang') == 'fr'
nb = lambda t: re.sub(r' (?=[·:?!»])', '\u00a0', t).replace('« ', '«\u00a0') if FR else t  # no line starts with · : ? !
if FR:
    base = {i['id']: i for f in ('docs', 'news') for i in json.load(open(os.path.join(HERE, 'specs', f + '.json'), encoding='utf-8'))['items']}
    sp['items'] = [{**{k: v for k, v in base.get(i['id'], {}).items() if k != 'fs'}, **i} for i in sp['items']]
gold = lambda s: re.sub(r'([0-9][0-9 .%]*(?:er\b)?)', r'<b>\1</b>', e(s))

OG = 'og' in sys.argv[3:]
for it in sp['items']:
    if OG: it['h'] = 210
    ph = it['photo']
    ph = os.path.join(HERE, 'photos', ph) if '/' not in ph else os.path.join(ROOT, ph)
    big, small = map(nb, it['hook'])
    fs = it.get('fs') or (50 if len(big) <= 9 else (42 if len(big) <= 13 else 36))
    if FR:
        fs = it.get('fs') or min(46, int(360 / (.6 * len(big))))
    doc = f'''<!doctype html><html lang="{'fr' if FR else 'ar'}" dir="{'ltr' if FR else 'rtl'}"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family={'Noto+Sans' if FR else 'Noto+Kufi+Arabic'}:wght@600;700;800;900&display=block" rel="stylesheet">
<style>
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:400px;height:{it.get('h',250)}px;overflow:hidden}}
body{{position:relative;font-family:'{'Noto Sans' if FR else 'Noto Kufi Arabic'}',sans-serif;color:#fff;background:#540A2F}}
.ph{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:{it.get('pos','50% 50%')};filter:saturate(.9) contrast(1.04)}}
.sh{{position:absolute;inset:0;background:
  {'linear-gradient(0deg,rgba(60,6,32,.96) 0%,rgba(84,10,47,.84) 26%,rgba(84,10,47,.12) 52%,transparent 70%)' if it.get('low') else '''linear-gradient(0deg,rgba(60,6,32,.96) 0%,rgba(84,10,47,.80) 38%,rgba(84,10,47,.18) 72%,rgba(84,10,47,.05) 100%),
  linear-gradient(270deg,rgba(84,10,47,.35),transparent 60%)'''}}}
.fr{{position:absolute;inset:7px;border:1.5px solid rgba(226,167,43,.75);border-radius:10px}}
.em{{position:absolute;top:14px;right:14px;width:46px;height:46px;border-radius:50%;background:#fff;
  border:2.5px solid #E2A72B;box-shadow:0 2px 8px rgba(0,0,0,.35);display:grid;place-items:center}}
.em img{{width:36px;height:36px;object-fit:contain}}
.tg{{position:absolute;top:20px;left:16px;font-weight:800;font-size:{12 if FR and it.get('low') else 15}px;color:#3b0620;
  background:linear-gradient(160deg,#F4C55C,#E2A72B);border-radius:99px;padding:3px {11 if FR and it.get('low') else 14}px 5px;box-shadow:0 2px 6px rgba(0,0,0,.3)}}
.tx{{position:absolute;right:20px;left:20px;bottom:20px{';text-align:right' if FR and it.get('low') else ''}}}
.bg{{font-weight:900;font-size:{fs}px;line-height:1.15;text-shadow:0 2px 10px rgba(0,0,0,.45);white-space:nowrap}}
.bg b{{color:#F4C55C;font-weight:900}}
.ln{{width:54px;height:3px;background:#E2A72B;border-radius:2px;margin:7px 0 6px{' auto' if FR and it.get('low') else ''}}}
.sm{{font-weight:700;font-size:16.5px;line-height:1.35;color:#FBEFF5;text-shadow:0 1px 6px rgba(0,0,0,.5){';text-wrap:balance' if FR else ''}}}
</style></head><body>
<img class="ph" src="{b64(ph,'image/jpeg')}"><div class="sh"></div><div class="fr"></div>
<div class="em"><img src="{emb}"></div><div class="tg">{e(it['kind'])}</div>
<div class="tx"><div class="bg">{gold(big)}</div><div class="ln"></div><div class="sm">{e(small)}</div></div>
</body></html>'''
    open(os.path.join(out, it['id'] + '.html'), 'w', encoding='utf-8').write(doc)
print(len(sp['items']), 'pages in', out)
