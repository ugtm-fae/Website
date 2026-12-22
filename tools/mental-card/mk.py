"""بطاقة ذهنية لكل درس (A4), house style. One card per lesson, built only from the lesson's official slides.

No emblem, office name or footer on the card (user 2026-12-22): the site tab says who made them.

Usage: python3 -I tools/mental-card/mk.py tools/mental-card/specs/es-n1.json /tmp/out_dir
Writes <src>.html per lesson; render each with tools/infographic/shot.js (JPG 2x + one-page PDF).
"""
import html, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, 'tools/infographic'))
from khatam import khatam_tile
sys.path.insert(0, HERE)
from figs import fig
KH = khatam_tile(); e = html.escape
spec = json.load(open(sys.argv[1], encoding='utf-8')); out = sys.argv[2]; os.makedirs(out, exist_ok=True)

CSS = f'''*{{box-sizing:border-box;margin:0;padding:0}}
:root{{--b:#7A1145;--b2:#540A2F;--b3:#3D0621;--g:#E2A72B;--g2:#F6CF6A;--ink:#2D1421;--soft:#6B4A5A;--line:#EBCDDA;--gr:#2E7D3A}}
html,body{{width:1200px;height:1697px;background:#FDF6F9;overflow:hidden}}
body{{font-family:'Noto Kufi Arabic';color:var(--ink);display:flex;flex-direction:column}}
.meta{{display:flex;justify-content:center;gap:12px;padding:44px 44px 0}}
.meta span{{border:2px solid var(--line);background:#fff;color:var(--b);border-radius:99px;font-weight:700;font-size:18.5px;padding:6px 20px}}
.meta span.k{{background:var(--g);border-color:var(--g);color:var(--b3);font-weight:800}}
.meta span.s{{background:var(--b);color:#fff;border-color:var(--b)}}
.map{{flex:1;position:relative;padding:30px 44px 44px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto min-content auto;gap:58px 40px}}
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
/* long French terms: one column */
.fr.w{{grid-template-columns:1fr;gap:2px}}.fr.w div{{padding:0 20px}}
/* levels 2 and up: free-form «أتذكر» box ("#" heading, "- " bullet, "1. " step); text shrinks to fit (FIT) */
.fx .li,.fx .m{{font-size:calc(24px*var(--k,1))}}.fx .li i{{margin-top:calc(15px*var(--k,1))}}.fx .bd{{gap:calc(14px*var(--k,1))}}.fx .bx{{--k:var(--kk,1)}}
.mm{{display:flex;flex-direction:column;gap:calc(9px*var(--k,1))}}.m{{line-height:1.62;font-weight:600}}.m.h{{color:var(--c);font-weight:800;margin-top:calc(8px*var(--k,1))}}
.m.b,.m.s{{display:flex;gap:12px;padding-inline-start:12px}}.m.b::before{{content:'';flex:none;width:.42em;height:.42em;border-radius:50%;background:var(--g);margin-top:.62em}}
.m.s b{{flex:none;width:1.65em;height:1.65em;line-height:1.65em;border-radius:50%;background:var(--c);color:#fff;text-align:center;font-size:.82em;margin-top:.12em}}
.mm.st{{flex:1;justify-content:space-evenly}}.kv span{{white-space:nowrap}}
.m bdi,.li bdi{{unicode-bidi:isolate;white-space:nowrap}}.fg{{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px 26px;zoom:calc(1.1*var(--k,1))}}.fx .kv{{font-size:22px}}.fq{{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.05;font-size:.82em;margin:0 .12em}}.fq i{{font-style:normal;padding:0 .16em}}.fq i:first-child{{border-bottom:.09em solid currentColor;padding-bottom:.1em}}.fq i+i{{padding-top:.1em}}bdi sup{{font-size:.66em;line-height:0}}.ltr{{direction:ltr;text-align:left}}
.fx .pc:not(.big) i{{font-size:calc(62px*var(--k,1))}}.fx .pc.big i{{font-size:calc(100px*var(--k,1))}}.fx .pc.q{{gap:10px;display:grid;grid-template-columns:repeat(4,1fr)}}.fx .pc.q div{{min-width:0;padding:12px 4px;font-size:16.5px}}.fx .pc.big{{flex-wrap:wrap}}.fx .pc.big div{{white-space:normal}}
'''
CSS += '''/* free boxes (French, Arabic): four {h, m} boxes; m lines: "# " heading, "- " bullet, "1. " step, "= a | b" word chips, "? " question, "> " answer */
.ff .bd{justify-content:flex-start;gap:0}.ff .mm{flex:1;justify-content:space-evenly}.ff .m.s{font-weight:800}.ff .m{font-size:calc(23px*var(--k,1));line-height:1.55}
.ff .m.b,.ff .m.s{padding-inline-start:4px}.cp{display:flex;flex-wrap:wrap;gap:calc(9px*var(--k,1))}.cp span{background:#FBEFF5;color:var(--b);border:1.5px solid var(--line);border-radius:12px;padding:calc(5px*var(--k,1)) calc(16px*var(--k,1));font-weight:700;font-size:calc(22px*var(--k,1))}
.m.q{font-weight:700;display:flex;gap:11px}.m.q::before{content:'';flex:none;width:.5em;height:.5em;background:var(--c);transform:rotate(45deg);margin-top:.55em}
.m.a{color:#1F5A29;padding-inline-start:1.1em;display:flex;gap:.45em}.m.a::before{content:'←';color:var(--g);font-weight:800}[dir=ltr] .m.a::before{content:'→'}
[dir=ltr] body{font-family:'Nunito','Noto Kufi Arabic'}[dir=ltr] .ff .m,[dir=ltr] .cp span{font-size:calc(25px*var(--k,1));line-height:1.42}[dir=ltr] .bx h2{font-size:29px}[dir=ltr] .hub h1{line-height:1.3;font-size:39px}[dir=ltr] .hub small{font-size:22px}[dir=ltr] .meta span{font-size:20px}
.ff .hub{max-width:1000px}.ff .wd{grid-column:1/-1}
'''
FIT = '''<script>document.fonts.ready.then(()=>{const m=document.querySelector('.map'),over=()=>m.getBoundingClientRect().bottom>1698||document.documentElement.scrollHeight>1697||m.scrollHeight>m.clientHeight+1||[...document.querySelectorAll('.bd,.bx')].some(x=>x.scrollWidth>x.clientWidth+1);
let k=1.24;document.body.style.setProperty('--kk',k);while(over()&&k>.62){k-=.02;document.body.style.setProperty('--kk',k)}if(document.body.classList.contains('ff'))for(const x of document.querySelectorAll('.bx')){const h=m.scrollHeight,t=x.getBoundingClientRect().height,ok=()=>!over()&&x.getBoundingClientRect().height<=t+1;let j=k;while(j<1.46){x.style.setProperty('--kk',j+.02);if(!ok()){x.style.setProperty('--kk',j);break}j+=.02}}
if(document.body.classList.contains('ff'))for(const x of document.querySelectorAll('.ff .mm')){const c=[...x.children],n=c.length,f=x.getBoundingClientRect().height-c.reduce((t,y)=>{const g=getComputedStyle(y);return t+y.getBoundingClientRect().height+parseFloat(g.marginTop)+parseFloat(g.marginBottom)},0);x.style.justifyContent='flex-start';x.style.gap=Math.max(0,Math.min(26,f/n-1))+'px'}
document.body.dataset.k=k.toFixed(2);document.body.dataset.over=over()?1:0})</script>'''

SVG = {
 'circ': '<svg viewBox="0 0 150 104"><circle cx="75" cy="52" r="40" fill="none" stroke="#7A1145" stroke-width="6" stroke-dasharray="205 47" transform="rotate(-60 75 52)"/><path d="M34 22 L62 14 L52 40 Z" fill="#7A1145"/><circle cx="75" cy="52" r="13" fill="#E2A72B"/></svg>',
 'line': '<svg viewBox="0 0 190 104"><circle cx="164" cy="52" r="16" fill="#E2A72B"/><path d="M136 52 H40" stroke="#7A1145" stroke-width="6"/><path d="M18 52 L46 37 V67 Z" fill="#7A1145"/></svg>'}
def pics(xs):
    return f'<div class="pc{" big" if len(xs) < 3 else " q" if len(xs) == 4 else ""}">' + ''.join('<div>' + (SVG[g[4:]] if g[:4] == 'svg:' else f'<i>{g}</i>') + e(t) + '</div>' for g, t in xs) + '</div>'
NUM = r'\(*\d[\d ]*(?:,\d+)?(?:\^\d+)?(?:/\d+)?\)*'
MATH = re.compile(NUM + r'(?:\s*(?:&lt;|&gt;|[-+−×÷=])\s*(?:' + NUM + r'|\(*\?\)*))+|\d+/\d+|\d+,\d+|\d+\^\d+|\d{1,3}(?: \d{3})+|&lt;|&gt;')
def expr(t):
    """one written calculation: real minus sign, stacked fractions, raised powers"""
    t = re.sub(r'(?<=\d)\^(\d+)', r'<sup>\1</sup>', re.sub(r'(?<=[\d)]) ?- ?(?=[\d(?])', ' − ', t))
    return re.sub(r'(\d+)/(\d+)', r'<span class="fq"><i>\1</i><i>\2</i></span>', t)
def m(x): return MATH.sub(lambda k: '<bdi dir="ltr">' + expr(k[0].strip()) + '</bdi>' + (' ' if k[0][-1] == ' ' else ''), e(x))
def li(xs): return ''.join(f'<div class="li"><i></i><span>{m(x)}</span></div>' for x in xs)
def mem(xs):
    r = ''
    for x in xs:
        if x[:2] == '# ': r += f'<div class="m h">{m(x[2:])}</div>'
        elif x[:2] == '- ': r += f'<div class="m b"><span>{m(x[2:])}</span></div>'
        elif x[:2] == '= ': r += '<div class="cp">' + ''.join(f'<span>{m(w)}</span>' for w in x[2:].split(' | ')) + '</div>'
        elif x[:2] == '? ': r += f'<div class="m q"><span>{m(x[2:])}</span></div>'
        elif x[:2] == '> ': r += f'<div class="m a"><span>{m(x[2:])}</span></div>'
        elif x[:1].isdigit() and x[1:3] == '. ': r += f'<div class="m s"><b>{x[0]}</b><span>{m(x[3:])}</span></div>'
        else: r += f'<div class="m">{m(x)}</div>'
    return f'<div class="mm">{r}</div>'
def box(c, t, b, k=''): return f'<section class="bx {k}" style="--c:{c}"><h2>{t}</h2><div class="bd">{b}</div></section>'
COL = ['#7A1145', '#B7791F', '#2E7D3A', '#1F5F8B']
def LV(w): return e(('المستويان' if w == 'المستوى' and ' و' in str(spec['level']) else w) + f' {spec["level"]}')
def free(L):
    fr = spec.get('lang') == 'fr'; w = ('Carte mentale', 'Niveau', 'Période', 'Semaine', 'Séance') if fr else ('بطاقة ذهنية', 'المستوى', 'المرحلة', 'الأسبوع', 'الحصة')
    n = len(L['boxes']); a, b, c, *d = (box(x.get('c', COL[i]), e(x['h']), (pics(x['pics']) if x.get('pics') else '') + (f'<div class="fg">{"".join(map(fig, x["figs"]))}</div>' if x.get('figs') else '') + mem(x['m']), 'wd' if n == 3 and i == 2 else '') for i, x in enumerate(L['boxes'])); d = ''.join(d)
    title = f'{spec["subject"]} - {w[1]} {spec["level"]} - {L["title"]}'
    return f'''<!DOCTYPE html><html lang="{'fr' if fr else 'ar'}" dir="{'ltr' if fr else 'rtl'}"><head><meta charset="utf-8"><title>{e(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800&family=Nunito:wght@600;700;800;900&display=block" rel="stylesheet"><style>{CSS}</style></head><body class="fx ff">
<div class="meta"><span class="k">{w[0]}</span><span class="s">{e(spec["subject"])}</span><span class="s">{LV(w[1])}</span>{"".join(f"<span>{e(x)}</span>" for x in L.get("meta") or (f"{w[2]} {L['stage']}", f"{w[3]} {L['week']}", f"{w[4]} {L['session']}"))}</div>
<main class="map">{a}{b}<div class="hub"><small>{e(L["lab"])}</small><h1>{e(L["title"]).replace(chr(10), "<br>")}</h1></div>{c}{d}</main>{FIT}</body></html>'''
for L in spec['lessons']:
    if 'boxes' in L:
        open(os.path.join(out, L['src'] + '.html'), 'w', encoding='utf-8').write(free(L)); continue
    rev = 'review' in L; new = isinstance(L['book'], list); mx = max(m or 0 for _, m in L['phases'])
    ph = ''.join(f'<div class="ph"><span>{i}. {e(t)}</span><b>{mn} د</b><div class="t"><u style="width:{mn / mx * 100:.0f}%"></u></div></div>' for i, (t, mn) in enumerate(L['phases'], 1)) if mx else mem(f'{i}. {t}' for i, (t, _) in enumerate(L['phases'], 1)).replace('class="mm"', 'class="mm st"')
    if new: kv = L['book']
    else: kv = [('الصفحتان', L['book']['pages']), ('أنشطة التثبيت' if rev else 'النشاط الرئيسي', '1 و2 و3' if rev else L['book']['main'])]
    if not rev and not new: kv += [('التدرب', L['book']['practice']), ('الإغناء', L['book']['enrich'])]
    kvh = ''.join(f'<div class="kv"><span>{a}</span><b>{e(b)}</b></div>' for a, b in kv)
    if rev:
        a = box('#7A1145', 'الدروس المراجَعة', li(f'الدرس {n}: {t}' for n, t in L['reviewed']))
        c = box('#2E7D3A', 'ماذا تعلمت؟', li(L['learned']))
        fr = ''.join(f'<div><span>{e(x)}</span><bdi dir="ltr">{e(y)}</bdi></div>' for x, y in L['fr'])
        d = box('#1F5F8B', 'الكراسة والفرنسية', kvh + f'<div class="fr{" w" if max(len(x + y) for x, y in L["fr"]) > 26 else ""}">{fr}</div><div class="fs"><bdi dir="ltr">{e(L["fr_sentence"][0])}</bdi><br>{e(L["fr_sentence"][1])}</div>')
    elif new:
        a = box('#7A1145', 'أهداف الدرس', li(L['goals']) + (pics(L['pics']) if L.get('pics') else '') + (f'<div class="fg">{"".join(map(fig, L["figs"]))}</div>' if L.get('figs') else ''))
        c = box('#2E7D3A', 'أتذكر', mem(L['mem'])); d = box('#1F5F8B', 'في الكراسة', kvh)
    else:
        R = L['remember']; tg = f'<div class="tg">{"".join(f"<span>{e(x)}</span>" for x in R["obs"])}</div>'
        a = box('#7A1145', 'أهداف الدرس', li(L['goals']) + pics(L['pics']))
        c = box('#2E7D3A', 'أتذكر', f'<div class="rm"><b class="n">1. أقترح سؤالا</b><p>{e(R["q"])}</p></div><div class="rm"><b class="n">2. ألاحظ وأستكشف</b><p>{e(R["obs_lead"])}</p>{tg}</div><div class="rm"><b class="n">3. أستنتج وأتعرف</b>{"".join(f"<p>{e(x)}</p>" for x in R["concl"])}</div>')
        d = box('#1F5F8B', 'في الكراسة', kvh)
    b = box('#B7791F', 'مراحل الحصة', ph)
    lab = L.get('lab') or ('حصة مراجعة' if rev else f'الدرس {L["lesson"]}')
    title = f'{spec["subject"]} - المستوى {spec["level"]} - {L["title"]}'
    doc = f'''<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{e(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@500;600;700;800&display=block" rel="stylesheet"><style>{CSS}</style></head><body class="{'rv' if rev else 'fx' if new else ''}">
<div class="meta"><span class="k">بطاقة ذهنية</span><span class="s">{e(spec["subject"])}</span><span class="s">{LV("المستوى")}</span><span>المرحلة {L["stage"]}</span>{"<span>الوحدة " + L["unit_no"] + "</span>" if L.get("unit_no") else ""}<span>الأسبوع {L["week"]}</span><span>الحصة {L["session"]}</span></div>
<main class="map">{a}{b}<div class="hub"><small>{lab}</small><h1>{e(L["title"].replace("مراجعة وتوليف وتثبيت: ", ""))}</h1></div>{c}{d}</main>{FIT if new else ''}
</body></html>'''
    open(os.path.join(out, L['src'] + '.html'), 'w', encoding='utf-8').write(doc)
