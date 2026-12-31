"""Share pictures for «دليل الأستاذ» (teacher guide) posts: their own look, distinct from news and statements.

Portrait 1080x1350 (4:5, best for WhatsApp/Facebook feeds), rendered at 2x by tools/guide-card/shot.js.
Deep burgundy background with a faint gold khatam pattern, a gold bookmark ribbon «دليل الأستاذ»,
and a cream "handbook page" held by gold binder rings: kicker, big title, subtitle, checklist rows
(gold check + bold head + one-line detail), then the link pill to the guide tab. Tri-colour band at the bottom.

Usage:
  python3 -I tools/guide-card/mk.py spec.json /tmp/g.html
  node tools/guide-card/shot.js /tmp/g.html "/tmp/<اسم عربي>.jpg"
spec.json:
{ "kicker": "الرخص",                      (topic word on the page tab)
  "title": ["دليل الرخص"],                 (1-2 lines)
  "sub": "المدة والأجرة والمسطرة لكل رخصة",
  "items": [["عنوان", "شرح قصير"], ...],   (3-5 rows; facts only, from the official texts)
  "url": "ugtm-fae-taounate.org/#rukhas",
  "foot": "من النصوص الرسمية: ..." }
"""
import base64, html, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'infographic'))
from khatam import khatam_tile

sp = json.load(open(sys.argv[1], encoding='utf-8'))
e = html.escape
bd = lambda s: re.sub(r'([A-Za-z0-9][A-Za-z0-9+ ./#-]*[A-Za-z0-9])', r'<bdi dir="ltr">\1</bdi>', e(s))
emb = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(ROOT, 'tools/pink-statement/emblem.png'), 'rb').read()).decode()
KH = khatam_tile()
title = '<br>'.join(e(t) for t in sp['title'])
CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#3D0621" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
rows = ''.join(f'<li><span class="ck">{CHECK}</span><div><b>{bd(h)}</b><small>{bd(d)}</small></div></li>' for h, d in sp['items'])
rings = ''.join('<i></i>' for _ in range(7))

doc = f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800;900&family=El+Messiri:wght@600;700&family=Playfair+Display:wght@700&display=block" rel="stylesheet">
<style>
*{{box-sizing:border-box;margin:0;padding:0}}
:root{{--b:#7A1145;--b2:#540A2F;--b3:#3D0621;--g:#E2A72B;--g2:#F6CF6A;--ink:#3A1228;--pp:#FFF8EE}}
html,body{{width:1080px;height:1350px;overflow:hidden}}
body{{position:relative;font-family:'Noto Kufi Arabic',sans-serif;color:var(--ink);-webkit-font-smoothing:antialiased;
  background:radial-gradient(90% 70% at 50% 30%,#8C1652 0%,#5A0A32 55%,#2A0417 100%)}}
.pat{{position:absolute;inset:0;background:url("{KH}") center/96px 96px;opacity:.22;filter:sepia(1) saturate(4) hue-rotate(-12deg) brightness(1.4)}}
.hd{{position:absolute;top:44px;right:60px;left:60px;display:flex;align-items:center;gap:18px}}
.ring{{width:96px;height:96px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 5px var(--g),0 8px 20px rgba(0,0,0,.35)}}
.ring img{{width:68px}}
.o1{{font-family:'El Messiri';font-weight:700;font-size:36px;line-height:1.2;color:#fff}}
.o2{{font-family:'El Messiri';font-weight:600;font-size:23px;color:var(--g2)}}
.rib{{position:absolute;top:0;left:70px;width:200px;height:250px;background:linear-gradient(180deg,var(--g2),var(--g));
  clip-path:polygon(0 0,100% 0,100% 100%,50% 86%,0 100%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:40px;
  box-shadow:0 10px 24px rgba(0,0,0,.35);z-index:3}}
.rib span{{font-family:'El Messiri';font-weight:700;font-size:23px;color:var(--b2)}}
.rib b{{font-family:'El Messiri';font-weight:700;font-size:40px;line-height:1.15;color:var(--b3);text-align:center}}
.page{{position:absolute;top:200px;left:60px;right:60px;bottom:150px;background:var(--pp);border-radius:30px 30px 30px 30px;
  box-shadow:0 26px 60px rgba(0,0,0,.45),inset 0 0 0 3px rgba(226,167,43,.55);padding:150px 120px 0 64px}}
.page::before{{content:"";position:absolute;inset:16px;border:2px solid rgba(122,17,69,.12);border-radius:20px;pointer-events:none}}
.rings{{position:absolute;top:70px;bottom:70px;right:34px;display:flex;flex-direction:column;justify-content:space-between}}
.rings i{{display:block;width:44px;height:20px;border-radius:12px;background:linear-gradient(180deg,#FBE3A0,var(--g) 55%,#A87A18);box-shadow:0 3px 5px rgba(0,0,0,.3)}}
.kick{{position:absolute;top:58px;right:120px;font-weight:800;font-size:24px;color:var(--b);display:flex;align-items:center;gap:12px}}
.kick::before{{content:"";width:46px;height:4px;background:var(--g);border-radius:2px}}
h1{{font-family:'El Messiri';font-weight:700;font-size:92px;line-height:1.15;color:var(--b2);margin-top:-30px}}
.sub{{font-weight:700;font-size:31px;color:var(--b);margin:10px 0 34px;line-height:1.5}}
ul{{list-style:none;display:grid;gap:20px}}
li{{display:flex;align-items:flex-start;gap:20px;padding-bottom:18px;border-bottom:2px dashed rgba(122,17,69,.16)}}
li:last-child{{border-bottom:0}}
.ck{{flex:none;width:50px;height:50px;border-radius:50%;background:linear-gradient(160deg,var(--g2),var(--g));display:grid;place-items:center;box-shadow:0 4px 10px rgba(168,122,24,.35);margin-top:4px}}
.ck svg{{width:30px;height:30px}}
li b{{display:block;font-weight:800;font-size:31px;line-height:1.35;color:var(--ink)}}
li small{{display:block;font-weight:600;font-size:23px;line-height:1.5;color:#6E5160;margin-top:2px}}
.go{{position:absolute;left:64px;right:120px;bottom:44px;display:flex;align-items:center;justify-content:center;gap:16px;
  background:linear-gradient(160deg,var(--b),var(--b2));border-radius:99px;padding:14px 26px 16px;box-shadow:inset 0 0 0 3px var(--g)}}
.go span{{font-weight:700;font-size:23px;color:#FFEAF3}}
.go b{{font-family:'Playfair Display',serif;font-weight:700;font-size:26px;color:var(--g2);direction:ltr}}
.ft{{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-weight:600;font-size:22px;color:#F7D9E7;padding:0 60px}}
.tri{{position:absolute;left:0;right:0;bottom:0;height:16px;display:flex}}
.tri i{{flex:1}}.tri i:nth-child(1){{background:#2E7D3A}}.tri i:nth-child(2){{background:var(--g)}}.tri i:nth-child(3){{background:var(--b)}}
</style></head><body>
<div class="pat"></div>
<div class="hd"><div class="ring"><img src="{emb}" alt=""></div><div><div class="o1">الجامعة الحرة للتعليم</div><div class="o2">المكتب الإقليمي بتاونات</div></div></div>
<div class="rib"><span>دليل</span><b>الأستاذ</b></div>
<div class="page"><div class="rings">{rings}</div>
<div class="kick">{e(sp.get("kicker", ""))}</div>
<h1>{title}</h1><div class="sub">{bd(sp.get("sub", ""))}</div>
<ul>{rows}</ul>
<div class="go"><span>{e(sp.get("go","الدليل كاملا"))}</span><b>{e(sp["url"])}</b></div>
</div>
<div class="ft">{bd(sp.get("foot", ""))}</div>
<div class="tri"><i></i><i></i><i></i></div>
</body></html>'''
open(sys.argv[2], 'w', encoding='utf-8').write(doc)
