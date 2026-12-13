"""Full-text PDF of an opinion piece (مقال رأي), one A4 page in the house opinion look
(burgundy star header with emblem + "رأي" badge, centred title, author row, gold rule,
justified text, pull quote in place, signature, slogan footer). The site's article reader uses the same look.
usage: python3 -I tools/opinion/pdf.py spec.json /tmp/a.html
       node tools/opinion/pdf.js /tmp/a.html "docs/رأي - <title> - <author>.pdf"
spec: title, author, role (optional), date (e.g. "10 دجنبر 2026"), body [paragraphs, verbatim, or the same blocks as ARTICLES: {h},{box},{warn},{cmp},{ol},{ul},{steps},{tbs}],
      sub, sig [line, line], foot (optional), 
      pull (optional: a paragraph equal to it is shown as the highlighted quote), label (optional, default "رأي")
If pdf.js prints more than 1123px height, shorten nothing: it simply flows to a 2nd page.
"""
import base64, json, sys, html, os
sp = json.load(open(sys.argv[1], encoding='utf-8')); e = html.escape
D = os.path.dirname(os.path.abspath(__file__))
emb = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(D, 'emblem.png'), 'rb').read()).decode()
import re
def rich(t): return re.sub(r'==(.+?)==', r'<b class="rk">\1</b>', re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', e(t)))
def cell(t): x = str(t).split('\n'); return rich(x[0]) + (f'<small>{rich(x[1])}</small>' if len(x) > 1 else '')
def tbl(o):
    rows = ''.join(f'<tr{" class=tot" if o.get("tot") and i == len(o["rows"]) - 1 else ""}>' + ''.join(f'<td>{cell(c)}</td>' for c in r) + '</tr>' for i, r in enumerate(o['rows']))
    return (f'<figure><figcaption>{rich(o.get("cap", ""))}</figcaption><table><thead><tr>' + ''.join(f'<th>{cell(h)}</th>' for h in o['head']) +
            f'</tr></thead><tbody>{rows}</tbody></table>' + (f'<div class="tn">{rich(o["note"])}</div>' if o.get('note') else '') + '</figure>')
def blk(b):  # same block types as the site's article reader (index.html blk())
    if isinstance(b, str): return f'<p>{rich(b)}</p>'
    if b.get('h'): return f'<h3>{rich(b["h"])}</h3>'
    if b.get('box'): return f'<div class="box">{rich(b["box"])}</div>'
    if b.get('warn'): return f'<div class="box warn">{rich(b["warn"])}</div>'
    if b.get('cmp'): return '<div class="cmp">' + ''.join(f'<div class="c{" new" if i else ""}"><b>{rich(t)}</b><span>{rich(x)}</span></div>' for i, (t, x) in enumerate(b['cmp'])) + '</div>'
    if b.get('ol') or b.get('ul'):
        tg = 'ol' if b.get('ol') else 'ul'; return f'<{tg} class="l">' + ''.join(f'<li>{rich(x)}</li>' for x in b[tg]) + f'</{tg}>'
    if b.get('steps'): return '<ol class="st">' + ''.join(f'<li><b>{rich(t)}</b><span>{rich(x)}</span></li>' for t, x in b['steps']) + '</ol>'
    if b.get('tbs'): return '<div class="tbs">' + ''.join(tbl(o) for o in b['tbs']) + '</div>'
    return ''
pull = (sp.get('pull') or '').strip(); used = False; parts = []
for p in sp['body']:
    if pull and not used and isinstance(p, str) and p.strip() == pull: parts.append(f'<blockquote>{e(p)}</blockquote>'); used = True
    else: parts.append(blk(p))
if pull and not used: parts.insert(0, f'<blockquote>{e(pull)}</blockquote>')
a = sp['author']; role = sp.get('role', '')
meta = ' · '.join(x for x in (role, sp.get('date', '')) if x)
star = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='56'%3E%3Cpath d='M28 5l5 18h18l-14 11 5 18-14-11-14 11 5-18L5 23h18z' fill='none' stroke='%23E2A72B' stroke-opacity='.3' stroke-width='1.3'/%3E%3C/svg%3E\")"
CSS = "@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Amiri,serif;color:#2b1a22;background:#FFF9FB;-webkit-print-color-adjust:exact;print-color-adjust:exact}\n.pg{width:210mm;min-height:297mm;position:relative;display:flex;flex-direction:column}\n.hd{background:__STAR__,linear-gradient(160deg,#7A1145,#540A2F);background-size:56px 56px,auto;border-bottom:5px solid #E2A72B;padding:10mm 16mm 8mm;display:flex;align-items:center;gap:7mm;color:#fff}\n.ring{width:30mm;height:30mm;border-radius:50%;background:#fff;border:3px solid #E2A72B;display:grid;place-items:center;flex:none}.ring img{width:80%;height:80%;object-fit:contain}\n.o1{font-family:'El Messiri';font-weight:700;font-size:22pt;line-height:1.2}.o2{font-family:'El Messiri';font-weight:600;font-size:12pt;color:#F2C14E}\n.k{margin-inline-start:auto;background:#E2A72B;color:#3a0a20;font-family:'El Messiri';font-weight:700;font-size:15pt;padding:2mm 7mm;border-radius:99px;white-space:nowrap}\n.in{padding:7mm 18mm 4mm;flex:1}\nh1{font-family:'El Messiri';color:#7A1145;font-size:25pt;margin:0 0 3mm;text-align:center}\n.au{display:flex;align-items:center;justify-content:center;gap:4mm;margin-bottom:6mm}\n.av{width:13mm;height:13mm;border-radius:50%;background:#7A1145;color:#fff;display:grid;place-items:center;font-family:'El Messiri';font-weight:700;font-size:16pt;box-shadow:0 0 0 2px #fff,0 0 0 3.5px #E2A72B}\n.nm{font-family:'El Messiri';font-weight:700;color:#7A1145;font-size:13pt;line-height:1.2}.ro{color:#9a6a12;font-weight:700;font-size:11pt}\n.rule{height:2px;background:linear-gradient(90deg,transparent,#E2A72B,transparent);margin:0 0 6mm}\np{font-size:13pt;line-height:1.72;text-align:justify;margin:0 0 3.4mm}\nblockquote{margin:3.5mm 4mm;padding:3mm 8mm;border-inline-start:4px solid #E2A72B;background:#F6E2EC;border-radius:3mm;font-family:Amiri;font-weight:700;color:#7A1145;font-size:14.5pt;line-height:1.6;text-align:center}\n.sig{text-align:left;margin-top:5mm;font-family:'El Messiri';color:#7A1145;font-weight:700;font-size:14pt}.sig small{display:block;color:#9a6a12;font-family:Amiri;font-size:11pt}\n.ft{background:#540A2F;color:#F2C14E;text-align:center;font-family:'El Messiri';font-weight:600;font-size:10.5pt;padding:4mm 10mm;border-top:4px solid #E2A72B}\n"
CSS = CSS.replace('__STAR__', star)
if any(not isinstance(b, str) for b in sp['body']):  # long structured article: several A4 pages with margins after page 1
    CSS += "@page{margin:12mm 0}@page:first{margin-top:0}body{background:#fff}.pg{min-height:0}\n"
CSS += ".sub{text-align:center;color:#9a6a12;font-weight:700;font-size:12.5pt;line-height:1.6;margin:-1mm 6mm 4mm}\n.in b{color:#540A2F}.in .rk{color:#B3261E}\nh3{font-family:'El Messiri';color:#7A1145;font-size:14pt;margin:5mm 0 2.5mm;padding:1.2mm 4mm;background:#F6E2EC;border-inline-start:4px solid #E2A72B;border-radius:2mm;break-after:avoid}\n.box{border:1.2px solid #EBC9D8;border-radius:3mm;padding:2.5mm 4mm;margin:0 0 3mm;font-size:12.5pt;line-height:1.7;text-align:justify;break-inside:avoid}.warn{background:#FDECEC;border-color:#F3C1C1;border-inline-start:4px solid #B3261E}\n.cmp{display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin:0 0 3mm;break-inside:avoid}.c{background:#F7EEF2;border:1.2px solid #E3CBD6;border-radius:3mm;padding:2.5mm 4mm;font-size:12pt;line-height:1.65}.c>b{display:block;font-family:'El Messiri';color:#7A1145}.c.new{background:#EEF6EF;border-color:#2E7D3A}.c.new>b{color:#2E7D3A}\n.l{margin:0 0 3mm;padding-inline-start:7mm;font-size:12.5pt;line-height:1.7}.l li{margin-bottom:1mm;break-inside:avoid}ul.l li::marker{color:#E2A72B}ol.l li::marker{color:#7A1145;font-weight:700}\n.st{list-style:none;counter-reset:st;margin:0 0 3mm;padding:0}.st li{counter-increment:st;margin-bottom:2.5mm;font-size:12.5pt;line-height:1.7;break-inside:avoid}.st li>b{display:flex;align-items:center;gap:2mm;font-family:'El Messiri';color:#7A1145}.st li>b::before{content:counter(st);width:6mm;height:6mm;border-radius:50%;background:#7A1145;color:#fff;box-shadow:0 0 0 1.5px #E2A72B;display:grid;place-items:center;font-size:10pt}\n.tbs{display:flex;gap:5mm;align-items:flex-start;margin:0 0 3mm}.tbs figure{flex:1;margin:0;break-inside:avoid}figcaption{font-family:'El Messiri';font-weight:700;color:#7A1145;margin-bottom:1.5mm}\ntable{width:100%;border-collapse:collapse;font-family:'El Messiri';font-size:10.5pt;background:#fff;border:1.2px solid #E3CBD6}th{background:#7A1145;color:#fff;padding:1.6mm 2mm;line-height:1.35}th small{display:block;font-weight:400;font-size:8.5pt;color:#F7D9E6}td{padding:1.3mm 2mm;border-top:1px solid #F0DDE6}tbody tr:nth-child(even) td{background:#FBF4F7}tr.tot td{background:#FBEFD6;font-weight:700;color:#540A2F;border-top:2px solid #E2A72B}.tn{font-size:10pt;color:#7a5566;line-height:1.6;margin-top:1.5mm}\n.ftn{font-size:10.5pt;color:#7a5566;border-top:1px dashed #d9b9c7;padding-top:2mm;margin-top:4mm;line-height:1.6}\n"
sig = sp.get('sig') or [a, role]
out = f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>{e(sp['title'])} - {e(a)}</title>
<link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=El+Messiri:wght@600;700&display=block" rel="stylesheet">
<style>{CSS}</style></head><body><div class="pg">
<div class="hd"><div class="ring"><img src="{emb}"></div><div><div class="o1">الجامعة الحرة للتعليم</div><div class="o2">المكتب الإقليمي بتاونات · الاتحاد العام للشغالين بالمغرب</div></div><div class="k">{e(sp.get('label') or 'رأي')}</div></div>
<div class="in"><h1>{e(sp['title'])}</h1>{f'<div class="sub">{e(sp["sub"])}</div>' if sp.get('sub') else ''}
<div class="au"><div class="av">{e(a.strip()[0])}</div><div><div class="nm">{e(a)}</div><div class="ro">{e(meta)}</div></div></div>
<div class="rule"></div>{''.join(parts)}
<div class="sig">{e(sig[0])}<small>{e(sig[1])}</small></div>{f'<div class="ftn">{e(sp["foot"])}</div>' if sp.get('foot') else ''}</div>
<div class="ft">معا من أجل مدرسة عمومية ذات جودة، ومن أجل كرامة نساء ورجال التعليم · ugtm-fae-taounate.org</div>
</div></body></html>'''
open(sys.argv[2], 'w', encoding='utf-8').write(out)
