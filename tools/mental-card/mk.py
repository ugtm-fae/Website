"""بطاقة ذهنية لكل درس (A4), house style. One card per lesson, built only from the lesson's official slides.

Usage: python3 -I tools/mental-card/mk.py tools/mental-card/specs/es-n1.json /tmp/out_dir
Writes <src>.html per lesson; render each with tools/infographic/shot.js (JPG 2x + one-page PDF).
"""
import base64, html, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools/infographic'))
from khatam import khatam_tile
KH = khatam_tile(); e = html.escape
emb = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(ROOT, 'assets/emblem.png'), 'rb').read()).decode()
spec = json.load(open(sys.argv[1], encoding='utf-8')); out = sys.argv[2]; os.makedirs(out, exist_ok=True)

CSS = f'''*{{box-sizing:border-box;margin:0;padding:0}}
:root{{--b:#7A1145;--b2:#540A2F;--b3:#3D0621;--g:#E2A72B;--g2:#F6CF6A;--ink:#2D1421;--soft:#6B4A5A;--line:#EBCDDA;--gr:#2E7D3A}}
html,body{{width:1200px;height:1697px;background:#FDF6F9;overflow:hidden}}
body{{font-family:'Noto Kufi Arabic';color:var(--ink);display:flex;flex-direction:column}}
.hd{{background:url("{KH}") center/72px,linear-gradient(120deg,var(--b),var(--b2) 75%,var(--b3));color:#fff;border-bottom:6px solid var(--g);
 display:flex;align-items:center;gap:20px;padding:20px 44px}}
.ring{{width:92px;height:92px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 0 0 5px var(--g)}}.ring img{{width:68px}}
.o1{{font-weight:800;font-size:28px}}.o2{{font-weight:700;font-size:18px;color:var(--g2)}}
.kd{{margin-right:auto;background:var(--g);color:var(--b3);font-weight:800;font-size:25px;border-radius:99px;padding:8px 30px}}
.meta{{display:flex;justify-content:center;gap:12px;padding:24px 44px 0}}
.meta span{{border:2px solid var(--line);background:#fff;color:var(--b);border-radius:99px;font-weight:700;font-size:18.5px;padding:6px 20px}}
.meta span.s{{background:var(--b);color:#fff;border-color:var(--b)}}
.map{{flex:1;position:relative;padding:24px 44px 18px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto min-content auto;gap:58px 40px}}
.hub::before,.hub::after{{content:'';position:absolute;left:calc(50% - 160px);width:320px;height:48px;border:solid var(--g);border-width:0 6px}}.hub::before{{bottom:calc(100% + 10px)}}.hub::after{{top:calc(100% + 10px)}}
.hub{{position:relative;grid-column:1/3;justify-self:center;z-index:2;max-width:860px;min-width:560px;text-align:center;color:#fff;border-radius:90px;padding:30px 64px 34px;
 background:url("{KH}") center/64px,linear-gradient(150deg,#8E1752,var(--b2));box-shadow:0 0 0 5px #FDF6F9,0 0 0 10px var(--g),0 14px 30px rgba(84,10,47,.3)}}
.hub small{{display:block;color:var(--g2);font-weight:700;font-size:20px;margin-bottom:4px}}.hub h1{{font-weight:800;font-size:38px;line-height:1.55;text-wrap:balance}}
.bx{{z-index:1;background:#fff;border:2px solid var(--line);border-top:7px solid var(--c);border-radius:22px;padding:20px 26px 22px;display:flex;flex-direction:column;box-shadow:0 6px 16px rgba(122,17,69,.08)}}
.bx h2{{color:var(--c);font-weight:800;font-size:26px;margin-bottom:12px}}
.bd{{flex:1;display:flex;flex-direction:column;justify-content:space-evenly;gap:14px}}
.li{{display:flex;gap:13px;font-size:24px;line-height:1.65;font-weight:600;align-items:flex-start}}
.li i{{flex:none;width:12px;height:12px;background:var(--c);transform:rotate(45deg);margin-top:15px}}
.ph{{display:grid;grid-template-columns:1fr auto;gap:9px 10px;font-size:23px;font-weight:700}}.ph b{{color:var(--c)}}
.ph .t{{grid-column:1/3;height:16px;border-radius:9px;background:#F3E3EB;overflow:hidden}}.ph .t u{{display:block;height:100%;background:var(--c);border-radius:9px}}
.rm b.n{{color:var(--c);font-weight:800;font-size:21px;display:block}}.rm p{{font-size:22px;line-height:1.65;font-weight:600}}
.tg{{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}}.tg span{{background:#EDF6EE;color:#1F5A29;border-radius:10px;padding:3px 14px;font-size:19px;font-weight:700}}
.kv{{display:flex;justify-content:space-between;gap:12px;font-size:24px;font-weight:600;border-bottom:1.5px dashed var(--line);padding-bottom:10px}}.kv b{{color:var(--c);text-align:left}}
.fr{{display:grid;grid-template-columns:1.25fr 1fr;gap:5px 22px;font-size:17px;font-weight:600}}.fr div{{display:flex;justify-content:space-between;gap:6px;white-space:nowrap}}.fr bdi{{color:var(--c);font-weight:700}}
.fs{{text-wrap:balance;font-size:16.5px;text-align:center;font-weight:600;line-height:1.7;background:#FBF1DC;border-radius:12px;padding:7px 14px}}
.rv .li{{font-size:21.5px}}.rv .kv{{font-size:21px}}.rv .bd{{gap:10px}}
.pc{{display:flex;justify-content:center;gap:12px 14px;flex-wrap:wrap}}.pc div{{background:#FBEFF5;border-radius:18px;padding:12px 10px;text-align:center;font-weight:700;font-size:18.5px;color:var(--b);min-width:150px}}
.pc i{{display:block;font:normal 62px/1.25 'Noto Color Emoji'}}.pc svg{{display:block;margin:4px auto 8px;height:104px}}.pc.big{{flex-wrap:nowrap}}.pc.big div{{padding:14px 22px;font-size:21px;white-space:nowrap}}.pc.big i{{font-size:112px}}
.ft{{background:var(--b3);color:#fff;border-top:5px solid var(--g);padding:14px 44px;font-size:16.5px;font-weight:600;display:flex;justify-content:space-between}}.ft span:last-child{{color:var(--g2)}}
.tri{{display:flex;height:8px}}.tri i{{flex:1}}'''

SVG = {
 'circ': '<svg viewBox="0 0 150 104"><circle cx="75" cy="52" r="40" fill="none" stroke="#7A1145" stroke-width="6" stroke-dasharray="205 47" transform="rotate(-60 75 52)"/><path d="M34 22 L62 14 L52 40 Z" fill="#7A1145"/><circle cx="75" cy="52" r="13" fill="#E2A72B"/></svg>',
 'line': '<svg viewBox="0 0 190 104"><circle cx="164" cy="52" r="16" fill="#E2A72B"/><path d="M136 52 H40" stroke="#7A1145" stroke-width="6"/><path d="M18 52 L46 37 V67 Z" fill="#7A1145"/></svg>'}
def pics(xs):
    return f'<div class="pc{" big" if len(xs) < 3 else ""}">' + ''.join('<div>' + (SVG[g[4:]] if g[:4] == 'svg:' else f'<i>{g}</i>') + e(t) + '</div>' for g, t in xs) + '</div>'
def li(xs): return ''.join(f'<div class="li"><i></i><span>{e(x)}</span></div>' for x in xs)
def box(c, t, b, k=''): return f'<section class="bx {k}" style="--c:{c}"><h2>{t}</h2><div class="bd">{b}</div></section>'
for L in spec['lessons']:
    rev = 'review' in L; mx = max(m for _, m in L['phases'])
    ph = ''.join(f'<div class="ph"><span>{i}. {e(t)}</span><b>{m} د</b><div class="t"><u style="width:{m / mx * 100:.0f}%"></u></div></div>' for i, (t, m) in enumerate(L['phases'], 1))
    kv = [('الصفحتان', L['book']['pages']), ('أنشطة التثبيت' if rev else 'النشاط الرئيسي', '1 و2 و3' if rev else L['book']['main'])]
    if not rev: kv += [('التدرب', L['book']['practice']), ('الإغناء', L['book']['enrich'])]
    kvh = ''.join(f'<div class="kv"><span>{a}</span><b>{e(b)}</b></div>' for a, b in kv)
    if rev:
        a = box('#7A1145', 'الدروس المراجَعة', li(f'الدرس {n}: {t}' for n, t in L['reviewed']))
        c = box('#2E7D3A', 'ماذا تعلمت؟', li(L['learned']))
        fr = ''.join(f'<div><span>{e(x)}</span><bdi dir="ltr">{e(y)}</bdi></div>' for x, y in L['fr'])
        d = box('#1F5F8B', 'الكراسة والفرنسية', kvh + f'<div class="fr">{fr}</div><div class="fs"><bdi dir="ltr">{e(L["fr_sentence"][0])}</bdi><br>{e(L["fr_sentence"][1])}</div>')
    else:
        R = L['remember']; tg = f'<div class="tg">{"".join(f"<span>{e(x)}</span>" for x in R["obs"])}</div>'
        a = box('#7A1145', 'أهداف الدرس', li(L['goals']) + pics(L['pics']))
        c = box('#2E7D3A', 'أتذكر', f'<div class="rm"><b class="n">1. أقترح سؤالا</b><p>{e(R["q"])}</p></div><div class="rm"><b class="n">2. ألاحظ وأستكشف</b><p>{e(R["obs_lead"])}</p>{tg}</div><div class="rm"><b class="n">3. أستنتج وأتعرف</b>{"".join(f"<p>{e(x)}</p>" for x in R["concl"])}</div>')
        d = box('#1F5F8B', 'في الكراسة', kvh)
    b = box('#B7791F', 'مراحل الحصة', ph)
    lab = 'حصة مراجعة' if rev else f'الدرس {L["lesson"]}'
    title = f'{spec["subject"]} - المستوى {spec["level"]} - {L["title"]}'
    doc = f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{e(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800&display=block" rel="stylesheet"><style>{CSS}</style></head><body class="{'rv' if rev else ''}">
<header class="hd"><div class="ring"><img src="{emb}"></div><div><div class="o1">الجامعة الحرة للتعليم</div><div class="o2">المكتب الإقليمي بتاونات</div></div><div class="kd">بطاقة ذهنية</div></header>
<div class="meta"><span class="s">{e(spec["subject"])}</span><span class="s">المستوى {spec["level"]}</span><span>المرحلة {L["stage"]}</span><span>الوحدة {L["unit_no"]}</span><span>الأسبوع {L["week"]}</span><span>الحصة {L["session"]}</span></div>
<main class="map">{a}{b}<div class="hub"><small>{lab}</small><h1>{e(L["title"].replace("مراجعة وتوليف وتثبيت: ", ""))}</h1></div>{c}{d}</main>
<footer class="ft"><span>من إعداد المكتب الإقليمي انطلاقا من عرض الدرس، وليست وثيقة رسمية للوزارة</span><span dir="ltr">ugtm-fae-taounate.org</span></footer>
<div class="tri"><i style="background:#7A1145"></i><i style="background:#E2A72B"></i><i style="background:#2E7D3A"></i></div></body></html>'''
    open(os.path.join(out, L['src'] + '.html'), 'w', encoding='utf-8').write(doc)
