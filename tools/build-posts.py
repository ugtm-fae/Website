#!/usr/bin/env python3
"""Builds one real, readable page per post in p/ (user 2026-12-30: "the real page is nice, do it"), so Google can
read and list every post. Called by tools/build-pages.py at the end of every build; never edit p/ by hand.

    p/<id>.html     same ids as s/<id>.html (u1227, akh-n1229c, article-…, act-…): full Arabic text, picture, sources
    p/index.html    list of all the posts, newest first
    sitemap.xml     the lines between the two «posts» marks

Data comes from site.html (DOCS, NEWS, ARTICLES, activity cards). The look is site.css + assets/post.css.
A page whose post was removed is left in place (published links never break): turn it into a redirect by hand.
"""
import hashlib, html, itertools, json, os, re, subprocess
from urllib.parse import quote
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda f: open(os.path.join(ROOT, f), encoding='utf-8').read()
def wr(f, t):
    p = os.path.join(ROOT, f)
    if not os.path.exists(p) or rd(f) != t:
        open(p, 'w', encoding='utf-8').write(t)
src = rd('site.html')
SITE = re.search(r'<link rel="canonical" href="([^"]+)"', src).group(1)
ORG, OFFICE = 'الجامعة الحرة للتعليم', 'المكتب الإقليمي بتاونات'
BRAND = f'{ORG} · {OFFICE}'
NOINDEX = {'y1203'}   # statement naming an assaulted colleague: page works, but is kept out of Google and the sitemap
CHANNEL = 'https://whatsapp.com/channel/0029Vb9TmzhLNSa5LWgemf2R'
MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'ماي', 'يونيو', 'يوليوز', 'غشت', 'شتنبر', 'أكتوبر', 'نونبر', 'دجنبر']
TYPES = {'b': 'بلاغ', 'k': 'إخبار', 'y': 'بيان', 'm': 'مراسلة', 'r': 'تقرير', 'n': 'موجز'}
e = lambda s: html.escape(str(s or ''), quote=True)
u = lambda p: '../' + quote(p)
def day(d):
    y, m, dd = d.split('-'); return f'{int(dd)} {MONTHS[int(m) - 1]} {y}'

def grab(var):   # through stdin: NEWS passed the 128 KB limit of one command-line argument (2026-12-31)
    m = re.search(r'var ' + var + r'=\[([\s\S]*?)\n\s*\];', src)
    return json.loads(subprocess.run(['node', '-'], input='process.stdout.write(JSON.stringify([' + m.group(1) + ']))',
                                     capture_output=True, text=True, check=True).stdout) if m else []
PAGES = json.loads(re.search(r'var PDF_PAGES=(\{.*?\})', src, re.S).group(1))
CATS = {k: v for k, v in re.findall(r"(\w+):\['([^']+)',", re.search(r'\bCATS=\{(.*?)\};', src, re.S).group(1))}

def img(path, cls='', alt='', lazy=True, eager=False):
    f = os.path.join(ROOT, path)
    w, h = Image.open(f).size
    return f'<img{f" class={chr(34)}{cls}{chr(34)}" if cls else ""} src="{u(path)}" width="{w}" height="{h}" alt="{e(alt)}"{" loading=lazy" if lazy else ""}>'
def pages(pdf):
    b = re.sub(r'\.pdf$', '', re.sub(r'^docs/', 'docs/pages/', pdf))
    return '<div class="nw-doc">' + ''.join(img(f'{b} - صفحة {i}.jpg', alt=f'صفحة {i}') for i in range(1, PAGES.get(pdf, 1) + 1)) + '</div>'
def dl(f, label):
    return f'<a class="btn btn-ink btn-sm" href="{u(f)}" download="{e(os.path.basename(f))}">{label}</a>'
def numbered(items):
    return '<ol>' + ''.join(f'<li><b>{i}</b><div>' + (f'<h2>{e(a)}</h2>' if a else '') + f'<p>{e(b)}</p></div></li>' for i, (a, b) in enumerate(items, 1)) + '</ol>'
def flow(txt):
    """The flat text of a bulletin: «1. … 2. …» (counting up from 1) becomes a numbered list, blank lines paragraphs."""
    if '\n' in txt:   # one part per line: «## heading», «1. item», «- item», anything else is a paragraph
        if not re.search(r'^(## |- |\d+\. )', txt, re.M): return ''.join(map(flow, filter(str.strip, txt.split('\n'))))
        out, L = '', [x.strip() for x in txt.split('\n') if x.strip()]
        for k, g in itertools.groupby(L, lambda x: 'h' if x.startswith('## ') else 'n' if re.match(r'\d+\. ', x) else 'b' if x.startswith('- ') else 'p'):
            g = list(g)
            out += (''.join(f'<h2 class="pg-h">{e(x[3:])}</h2>' for x in g) if k == 'h' else numbered([('', x.split('. ', 1)[1]) for x in g]) if k == 'n'
                    else '<ul class="pg-ul">' + ''.join(f'<li>{e(x[2:])}</li>' for x in g) + '</ul>' if k == 'b' else ''.join(f'<p>{e(x)}</p>' for x in g))
        return out
    cut, n, pos = [], 1, 0
    while True:
        m = re.compile(r'(?:(?<=\s)|^)' + str(n) + r'[.)]\s+').search(txt, pos)
        if not m: break
        cut.append(m); pos = m.end(); n += 1
    para = lambda t: ''.join(f'<p>{e(x.strip())}</p>' for x in re.split(r'\n+', t) if x.strip())
    if len(cut) < 2: return para(txt)
    its = [txt[a.end():(cut[i + 1].start() if i + 1 < len(cut) else len(txt))].strip() for i, a in enumerate(cut)]
    return para(txt[:cut[0].start()]) + numbered([('', x) for x in its])

def parts(txt):
    """(paragraphs, [(label, text)]) of a statement, for the poster"""
    lab = lambda t: tuple(t.split(': ', 1)) if ': ' in t[:70] else ('', t)
    if '\n' in txt:
        L = [x.strip() for x in txt.split('\n') if x.strip()]
        its = [re.sub(r'^(\d+\.|-) ', '', x) for x in L if re.match(r'(\d+\.|-) ', x)]
        first = next((i for i, x in enumerate(L) if re.match(r'(\d+\.|-|##) ', x)), len(L))
        if its: return L[:first], [lab(x) for x in its]
    h = flow(txt); its = [html.unescape(x) for x in re.findall(r'<li><b>\d+</b><div><p>(.*?)</p>', h, re.S)]
    return [html.unescape(x) for x in re.findall(r'<p>(.*?)</p>', h.split('<ol>')[0], re.S)], [lab(x) for x in its]

# article blocks: same output as blk() in site.html
rich = lambda t: re.sub(r'==(.+?)==', r'<b class="at-rk">\1</b>', re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', e(t)))
def cell(t):
    x = str(t).split('\n'); return rich(x[0]) + (f'<small>{rich(x[1])}</small>' if len(x) > 1 and x[1] else '')
def tbl(o):
    rows = ''.join(f'<tr{" class=at-tot" if o.get("tot") and i == len(o["rows"]) - 1 else ""}>' + ''.join(f'<td>{cell(c)}</td>' for c in r) + '</tr>' for i, r in enumerate(o['rows']))
    return (f'<figure class="at-t"><figcaption>{rich(o.get("cap"))}</figcaption><div class="at-sc"><table><thead><tr>' + ''.join(f'<th>{cell(h)}</th>' for h in o['head'])
            + f'</tr></thead><tbody>{rows}</tbody></table></div>' + (f'<p class="at-n">{rich(o["note"])}</p>' if o.get('note') else '') + '</figure>')
def blk(p):
    if isinstance(p, str): return f'<p>{rich(p)}</p>'
    if p.get('h'): return f'<h3 class="at-h">{rich(p["h"])}</h3>'
    if p.get('box'): return f'<div class="at-box">{rich(p["box"])}</div>'
    if p.get('warn'): return f'<div class="at-box at-warn">{rich(p["warn"])}</div>'
    if p.get('cmp'): return '<div class="at-cmp">' + ''.join(f'<div class="at-c{" at-new" if i else ""}"><b>{rich(c[0])}</b><span>{rich(c[1])}</span></div>' for i, c in enumerate(p['cmp'])) + '</div>'
    for t in ('ol', 'ul'):
        if p.get(t): return f'<{t} class="at-l">' + ''.join(f'<li>{rich(x)}</li>' for x in p[t]) + f'</{t}>'
    if p.get('steps'): return '<ol class="at-st">' + ''.join(f'<li><b>{rich(a)}</b><span>{rich(b)}</span></li>' for a, b in p['steps']) + '</ol>'
    if p.get('tbs'): return '<div class="at-tbs">' + ''.join(map(tbl, p['tbs'])) + '</div>'
    raise SystemExit(f'build-posts: unknown article block {list(p)}')

ORGBAR = '<div class="rd-org"><img src="../assets/emblem.png" width="42" height="42" alt="">الجامعة الحرة للتعليم · تاونات</div>'
posts, DOCS, NEWS = [], [d for d in grab('DOCS') if d.get('file') and not d.get('demo')], grab('NEWS')
DOCIDS = {d['id'] for d in DOCS}

for x in NEWS:
    cap = f'<p class="nw-cap">{e(x["cap"][0])}</p>' if x.get('cap') else ''
    if x.get('video'):
        media = f'<video class="rd-cover nw-vid" controls playsinline preload="none" poster="{u(x.get("poster") or x["img"])}" src="{u(x["video"])}"></video>{cap}'
    else:
        media = (img(x['img'], 'rd-cover', x['ar'], lazy=False) + cap) if x.get('img') else ''
    b = f'<span class="rd-pl">أخبار التعليم · {e(x["tag"][0])} · {day(x["d"])}</span><h1>{e(x["ar"])}</h1>{media}<p>{e(x["sar"])}</p>'
    if x.get('pts'): b += numbered(x['pts'])
    if x.get('links'): b += '<p class="nw-lk">' + ''.join(f'<a class="btn {"btn-line" if i else "btn-ink"} btn-sm" href="{e(l[2])}" target="_blank" rel="noopener">{e(l[0])}</a>' for i, l in enumerate(x['links'])) + '</p>'
    if x.get('end'): b += f'<p class="nw-end">{e(x["end"])}</p>'
    if x.get('src'): b += f'<p class="rd-note nw-src">المصدر: {e(x["src"][0])} (بتصرف من المكتب الإقليمي)</p>'
    if x.get('rel') in DOCIDS: b += f'<p class="nw-rel"><a class="btn btn-ink btn-sm" href="{x["rel"]}.html">اقرأ بلاغ المكتب الإقليمي</a></p>'
    if x.get('doc'): b += f'<h2 class="nw-doch">{e(x["docT"][0] if x.get("docT") else "البلاغ الرسمي كما نشرته الوزارة")}</h2><p class="nw-dl">{dl(x["doc"], "تحميل الوثيقة PDF")}</p>{pages(x["doc"])}'
    posts.append(dict(id='akh-' + x['id'], d=x['d'], t=x['ar'], s=x['sar'], im=x.get('th') or x.get('img'), kind='خبر', tag=x['tag'][0], rel=x.get('rel'),
                      ld='NewsArticle', nav='akhbar.html', pst=([x['sar']], x.get('pts') or []), body=f'<article class="rd nw-rd">{ORGBAR}{b}</article>'))

for x in DOCS:
    k = TYPES.get(x['t'], 'بلاغ')
    b = f'<span class="rd-pl">{k}{" · " + e(x["place"]) if x.get("place") else ""}{"" if re.search(r"\d{4}", x.get("place") or "") else " · " + day(x["d"])}</span><h1>{e(x["ar"])}</h1>'
    if x.get('items'):
        b += ''.join(f'<p>{e(t)}</p>' for t in x.get('intro', [])) + numbered(x['items'])
    else:
        b += flow(x['txt']) if x.get('txt') else f'<p>{e(x.get("sar"))}</p>'
    b += f'<p class="nw-dl">{dl(x["file"], f"تحميل ال{k} PDF")}{dl(x["all"], "تحميل كل الصور PDF") if x.get("all") else ""}</p>'
    if x.get('img'): b += f'<h2 class="nw-doch">ال{k} كما نُشر</h2>' + img(x['img'], 'pg-full', x['ar'])
    posts.append(dict(id=x['id'], d=x['d'], t=x['ar'], s=x.get('sar') or x.get('txt', ''), im=x.get('th') or x.get('img'), kind=k, ld='Article', nav='balaghat.html', pst=(x.get('intro', []), x['items']) if x.get('items') else parts(x['txt']) if x.get('txt') else ([x.get('sar')], []),
                      body=f'<article class="rd nw-rd">{ORGBAR}{b}</article>'))

for a in grab('ARTICLES'):
    if a.get('link') and not a.get('body'): continue
    lab = a.get('label') or CATS.get(a['cat'], 'مقال'); pq = False; bod = ''
    for p in a['body']:
        if a.get('pull') and not pq and isinstance(p, str) and p.strip() == a['pull'].strip():
            pq = True; bod += f'<blockquote class="op-q">{e(p)}</blockquote>'
        else: bod += blk(p)
    if a.get('pull') and not pq: bod = f'<blockquote class="op-q">{e(a["pull"])}</blockquote>' + bod
    if a.get('orig') and a.get('pdf'):   # the author's own designed PDF is shown as it is; the same text folded under it
        inner = (img(a['cover'], 'rdo-cov', a['title'], lazy=False) if a.get('cover') else '') + '<h2 class="nw-doch">المقال كما كتبه صاحبه</h2>' + pages(a['pdf']) + f'<details class="pg-tx"><summary>نص المقال مكتوبا</summary><div class="rd-body">{bod}</div></details>'
    else:
        sig = a.get('sig') or [a['author'], a.get('role', '')]
        inner = f'<div class="rd-body">{bod}</div><div class="rdo-sig"><b>{e(sig[0])}</b><small>{e(sig[1])}</small></div>'
    links = (f'<a href="{u(a["pdf"])}" download>تحميل المقال PDF</a>' if a.get('pdf') else '') + (f'<a href="{u(a["cover"])}" download>صورة المقال للمشاركة</a>' if a.get('cover') else '')
    b = (f'<article class="rd op" dir="{"rtl" if a["lang"] == "ar" else "ltr"}" lang="{a["lang"]}"><div class="rdo-hd"><span class="rdo-ring"><img src="../assets/emblem.png" width="80" height="80" alt=""></span><span class="rdo-org"><b>{ORG}</b><small>{OFFICE} · الاتحاد العام للشغالين بالمغرب</small></span><span class="op-k">{e(lab)}</span></div>'
         f'<div class="rdo-in"><h1>{e(a["title"])}</h1>' + (f'<p class="rdo-sub">{e(a["sub"])}</p>' if a.get('sub') else '')
         + f'<div class="rdo-au"><span class="op-av" aria-hidden="true">{e(a["author"].strip()[0])}</span><span><b>{e(a["author"])}</b><small>{e(a.get("role"))}{" · " if a.get("role") else ""}{day(a["date"])}</small></span></div><div class="rdo-rule"></div>{inner}'
         + (f'<p class="rdo-img">{links}</p>' if links else '') + (f'<p class="rdo-dis">{e(a["foot"])}</p>' if a.get('foot') and not a.get('orig') else '')
         + ('<p class="rdo-dis">مقال رأي يعبّر عن وجهة نظر كاتبه ولا يلزم المكتب.</p>' if a['cat'] == 'opinion' else '')
         + '</div><div class="rdo-ft">معا من أجل مدرسة عمومية ذات جودة، ومن أجل كرامة نساء ورجال التعليم</div></article>')
    posts.append(dict(id='article-' + a['id'], d=a['date'], t=a['title'], s=a.get('excerpt', ''), im=a.get('og') or a.get('cover'), kind=a.get('label') or ('مقال رأي' if a['cat'] == 'opinion' else 'مقال'),
                      ld='Article', nav='maqalat.html', author=a['author'], body=b))

_g = re.search(r'var GALLERIES=(\{.*?\n  \});', src, re.S).group(1)
GAL = json.loads(subprocess.run(['node', '-'], input='process.stdout.write(JSON.stringify(' + _g + '))', capture_output=True, text=True, check=True).stdout)
for m in re.finditer(r'<article class="card[^"]*" data-c="[^"]*" id="act-([\w-]+)">([\s\S]*?)</article>', src):
    aid, c = m.groups(); ar = lambda tag: re.search(rf'<{tag}><span class="ar">(.*?)</span>(?=<span class="fr">)', c, re.S).group(1)
    ti, tx = html.unescape(ar('h3')), html.unescape(re.sub(r'<[^>]+>', ' ', ar('p')))
    d = '-'.join(re.search(r'<span>(\d{4})/(\d\d)/(\d\d)</span>', c).groups()); k = re.search(r'class="k"><span class="ar">([^<]+)', c).group(1)
    ph = html.unescape(re.search(r'<img class="photo" src="([^"]+)" alt="([^"]*)"', c).group(1)); alt = html.unescape(re.search(r'<img class="photo" src="[^"]+" alt="([^"]*)"', c).group(1))
    g = GAL.get(aid, {}); files = g.get('files') or [f'{g["dir"]}{i}.jpg' for i in range(1, g.get('n', 0) + 1)]
    more = [f for f in files if f != ph]
    rep = re.search(r'data-repimg="([^"]+)" data-reppdf="([^"]+)"', c)
    b = f'<span class="rd-pl">{e(k)} · {day(d)}</span><h1>{e(ti)}</h1>{img(ph, "rd-cover", alt, lazy=False)}<p>{e(tx)}</p>'
    if more: b += '<div class="pg-gal">' + ''.join(img(p, alt=ti) for p in more) + '</div>'
    if rep: b += f'<p class="nw-dl">{dl(html.unescape(rep.group(2)), "تحميل التقرير PDF")}</p><h2 class="nw-doch">تقرير النشاط</h2>' + img(html.unescape(rep.group(1)), 'pg-full', ti)
    posts.append(dict(id='act-' + aid, d=d, t=ti, s=tx, im=ph, kind='نشاط', ld='Article', nav='anshita.html', body=f'<article class="rd nw-rd">{ORGBAR}{b}</article>'))

order = {p['id']: i for i, p in enumerate(posts)}
posts.sort(key=lambda p: (p['d'], -order[p['id']]), reverse=True)
BY = {p['id']: p for p in posts}

# «أين وصل الملف؟» (DOSS in site.html): the same box as faeDoss() there, inside the posts each dossier names
DOSS, DOSS_UP = grab('DOSS'), re.search(r"var DOSS_UP='([^']+)'", src).group(1)
for x in DOSS:
    bad = [i for i in x['posts'] if i not in BY]
    if bad or [s[4] for s in x['s']].count('w') != 1: raise SystemExit(f'build-posts: dossier {x["id"]}: unknown post {bad} or not exactly one awaited step')
def dossier(pid):
    L = [x for x in DOSS if pid in x['posts']]
    if not L: return ''
    out = ''
    for x in L:
        w = next(s for s in x['s'] if s[4] == 'w')
        out += (f'<details name="dos"{" open" if len(L) == 1 else ""}><summary><span><b>{e(x["t"][0])}</b><small>ننتظر: {e(w[0])}</small></span><span class="dos-n" aria-hidden="true">'
                + ''.join(f'<i class="{s[4]}"></i>' for s in x['s']) + '</span></summary><ol class="dos-s">' + ''.join(f'<li class="{s[4]}">{e(s[0])}' + (f'<small>{e(s[2])}</small>' if s[2] else '') + '</li>' for s in x['s'])
                + f'</ol><p class="dos-w">{e(x["now"][0])}</p></details>')
    return (f'<section class="dos" id="dos" data-up="{DOSS_UP}"><div class="dos-h"><b>{"أين وصل هذا الملف؟" if len(L) == 1 else "أين وصلت هذه الملفات؟"}</b><small>آخر تحيين: {day(DOSS_UP)}</small></div>{out}'
            f'<p class="pg-all"><a href="../akhbar.html#malaffat">كل الملفات التي نتابعها</a></p></section>\n')

# ---- staff-room poster: one A4 page per news item / statement, opened by p/<id>.html#poster ----
PSTBTN = '<!--pstP-->'  # replaced below: download link, or a print button if the PDF could not be made
def poster(p):
    if p['ld'] == 'Article' and p['nav'] != 'balaghat.html' or p['id'] in NOINDEX: return ''
    lead, its = p['pst']
    n = len(its)
    li = ''.join('<li>' + (f'<b>{e(a)}</b>' if a else '') + (f'<span>{e(b)}</span>' if b else '') + '</li>' for a, b in its)
    return (f'<div class="pst" id="pst" hidden data-u="{SITE}p/{p["id"]}.html"><div class="pst-bar">{PSTBTN}<a class="btn btn-line btn-sm" id="pstX" href="../{p["nav"]}#{p["id"] if p["nav"] == "akhbar.html" else "doc-" + p["id"]}">رجوع إلى المنشور</a></div>'
            f'<div class="pst-a"><div class="pst-hd"><img src="../assets/emblem.png" width="80" height="84" alt=""><div><b>{ORG}</b><span>{OFFICE}</span></div><small>{e(p["kind"])}<br>{day(p["d"])}</small></div>'
            f'<div class="pst-t">{e(p["t"])}</div><div class="pst-b">' + ''.join(f'<p>{e(x)}</p>' for x in lead) + (f'<ol{" class=one" if n < 2 else ""}>{li}</ol>' if its else '') + '</div>'
            f'<div class="pst-ft"><div class="pst-q"></div><div><b>امسح الرمز بهاتفك لقراءة {"ال" + p["kind"]} كاملا</b><span dir="ltr">ugtm-fae-taounate.org</span></div></div></div></div>')
# «اقرأ أيضا»: same choice as mPick() in site.html
STOP = set(re.search(r"var MSTOP='([^']+)'", src).group(1).split())
def words(t):
    t = re.sub('[^\u0621-\u064a]+', ' ', re.sub('[أإآ]', 'ا', t).replace('ة', 'ه'))
    return {w for w in (re.sub(r'^(?:[وبف]ال|لل|ال)', '', w) for w in t.split()) if len(w) > 3 and w not in STOP}
def also(p):
    rel = lambda a, b: a.get('rel') and b['id'] == a['rel']
    best, bs = None, 0
    for x in posts:
        if x is p: continue
        n = len(words(p['t']) & words(x['t'])) + (2 if p.get('tag') and x.get('tag') == p['tag'] else 0) + (5 if rel(p, x) or rel(x, p) else 0)
        if n > bs: best, bs = x, n
    L = [best] if best else []
    return L + [x for x in posts if x is not p and x is not best][:2 - len(L)]
card = lambda x: (f'<a class="vmore-i" href="{x["id"]}.html"><img src="../s/img/{re.sub(r"[^A-Za-z0-9_-]", "_", x["id"])}.jpg" width="1200" height="630" alt="" loading="lazy">'
                  f'<span><small>{e(x["kind"])} · {day(x["d"])}</small>{e(x["t"])}</span></a>')
WA = f'<a class="vmore-wa" href="{CHANNEL}" target="_blank" rel="noopener"><span>ليصلك كل جديد على هاتفك</span><span>تابع قناة واتساب</span></a>'

# ---- frame: header, menus and footer of the real site, without the parts that need its scripts ----
shell = rd('maqalat.html')
def cut(a, b): i = shell.index(a); return shell[i:shell.index(b, i) + len(b)]
def local(h):
    h = h.replace('href="#articles"', 'href="maqalat.html"').replace('href="#top"', 'href="./"').replace(' class="on" aria-current="page"', '')
    h = re.sub(r'<span class="fr">(?:(?!<span).)*?</span>', '', h, flags=re.S)
    return re.sub(r'(href|src)="(?!https?:|#|data:|mailto:)([^"]*)"', lambda m: f'{m.group(1)}="../{m.group(2) if m.group(2) != "./" else ""}"', h)
hd = cut('<header class="crest"', '</header>'); thm = re.search(r'<button[^>]*id="themeBtn".*?</button>', hd, re.S).group(0)
hd = hd[:hd.index('<div class="util-r">')] + f'<div class="util-r">{thm}</div>\n  </div>\n  <div class="crest-rule"></div>\n</header>'
nv = cut('<nav class="main"', '</nav>'); nv = re.sub(r'<a class="mini-id".*?</a>', '', nv, flags=re.S); nv = re.sub(r'<button.*?</button>', '', nv, flags=re.S)
mb = cut('<nav class="mbar"', '</nav>')
mb = re.sub(r'<button type="button" id="mMenuBtn"[^>]*>(<svg.*?</svg>).*?</button>', r'<a href="p/">\1<span><span class="ar">المنشورات</span></span></a>', mb, flags=re.S)
hd, nv, mb, ft = map(local, (hd, nv, mb, cut('<footer', '</footer>')))
head = shell[:shell.index('</head>')]
CSP = re.search(r'<meta http-equiv="Content-Security-Policy"[^>]*>', head).group(0)
FONTS = re.search(r'<link rel="preconnect" href="https://fonts.googleapis.com">.*?</noscript>', head, re.S).group(0)
CSS = re.search(r'assets/site/site\.css\?v=\w+', head).group(0)
PCSS = 'assets/post.css?v=' + hashlib.sha1(rd('assets/post.css').encode()).hexdigest()[:10]
SCRIPT = '''<script>(function(){var R=document.documentElement,b=document.getElementById('themeBtn');b.onclick=function(){var t=R.getAttribute('data-theme')==='dark'?'light':'dark';R.setAttribute('data-theme',t);try{localStorage.setItem('fae-theme',t)}catch(e){}};
var s=document.getElementById('pgSh');if(s)s.onclick=function(){var d={title:document.title,url:s.dataset.u};if(navigator.share)navigator.share(d).catch(function(){});else navigator.clipboard.writeText(d.url).then(function(){s.lastChild.textContent='نُسخ الرابط ✓';setTimeout(function(){s.lastChild.textContent='مشاركة'},1800)})};
var ds=document.getElementById('dos');if(ds&&Date.now()-new Date(ds.dataset.up+'T12:00:00').getTime()>21*864e5)ds.remove();
/* staff-room poster (#poster): white A4 page with a QR code; the text shrinks, then drops to headings, until it fits */
var P=document.getElementById('pst');if(P){var H=location.hash==='#poster',A=P.querySelector('.pst-a'),B=P.querySelector('.pst-b'),done;
function fit(){var hd=!!B.querySelector('li b'),M=hd?['','nl','ti','nl ti']:['','nl'];for(var m=0;m<M.length;m++){B.className='pst-b '+M[m];for(var z=25;z>=(m<M.length-1?16:11);z-=.5){A.style.setProperty('--z',z+'px');if(B.scrollHeight<=B.clientHeight+1)return}}}
function size(){A.style.zoom=Math.min(1,(R.clientWidth-20)/794)}
function show(){var on=location.hash==='#poster';P.hidden=!on;R.classList.toggle('pst-on',on);if(!on)return;scrollTo(0,0);A.style.zoom=1;
Promise.all([window.qrcode||new Promise(function(ok,no){var q=document.createElement('script');q.src='../assets/vendor/qrcode-1.4.4.js';q.onload=ok;q.onerror=no;document.head.appendChild(q)}).then(function(){var c=qrcode(0,'M');c.addData(P.dataset.u);c.make();P.querySelector('.pst-q').innerHTML=c.createSvgTag({cellSize:4,margin:0,scalable:true})}).catch(function(){}),
document.fonts.load('700 20px "Noto Kufi Arabic"','ملصق'),document.fonts.load('500 20px "IBM Plex Sans Arabic"','ملصق')]).catch(function(){}).then(function(){fit();return document.fonts.ready}).then(function(){A.style.zoom=1;fit();size();P.dataset.ok=1})}
show();window.addEventListener('hashchange',show);window.addEventListener('resize',function(){if(!P.hidden)size()});
/* back: to the post on the site (its real section); opened from this very page, just close the poster */
document.getElementById('pstX').onclick=function(e){if(!H){e.preventDefault();history.replaceState(null,'',location.pathname);show()}};
document.getElementById('pstP').onclick=function(){if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'ملصق/'+document.body.dataset.post,title:document.title,event:true});if(this.tagName==='BUTTON')window.print()}}
window.addEventListener('load',function(){setTimeout(function(){var g=document.createElement('script');g.async=true;g.src='https://gc.zgo.at/count.js';g.setAttribute('data-goatcounter','https://ugtmfae.goatcounter.com/count');
g.onload=function(){var id=document.body.dataset.post;if(id&&window.goatcounter&&goatcounter.count)goatcounter.count({path:'مشاهدة/'+id,title:document.title,event:true})};document.head.appendChild(g)},300)})})()</script>'''
def page(fn, title, desc, main, nav, image='og-image.png', ld=None, post='', kind='article', extra=''):
    url = SITE + 'p/' + ('' if fn == 'index.html' else fn)
    lit = lambda h: h.replace(f'<a href="../{nav}"', f'<a class="on" href="../{nav}"', 1)
    return f'''<!doctype html>
<!-- built by tools/build-posts.py: edit site.html, not this file -->
<html lang="ar" dir="rtl" data-theme="light"><head><meta charset="utf-8">
{CSP}
<meta name="referrer" content="strict-origin-when-cross-origin"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)} · {ORG} بتاونات</title>
<meta name="description" content="{e(desc)}"><meta name="theme-color" content="#7A1145">
<script>try{{document.documentElement.setAttribute('data-theme',localStorage.getItem('fae-theme')||'light')}}catch(e){{}}</script>
<link rel="icon" type="image/png" sizes="48x48" href="../favicon-48.png"><link rel="apple-touch-icon" href="../apple-touch-icon.png"><link rel="manifest" href="../manifest.webmanifest">
<link rel="canonical" href="{url}">{'<meta name="robots" content="noindex">' if post in NOINDEX else ''}
<meta property="og:type" content="{kind}"><meta property="og:site_name" content="{BRAND}"><meta property="og:locale" content="ar_MA"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}{image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
{'<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace('</', '<' + chr(92) + '/') + '</script>' if ld else ''}
{FONTS}
<link rel="stylesheet" href="../{CSS}"><link rel="stylesheet" href="../{PCSS}">
</head><body class="pg"{f' data-post="{post}"' if post else ''}>
{hd}
{lit(nv)}
<main class="pg-m v-body">
{main}
</main>
{ft}
{lit(mb)}
{extra}
{SCRIPT}
</body></html>
'''
PRINT = '<a class="vmore-pr" href="#poster"><span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>ملصق لقاعة الأساتذة</span><span>تحميل</span></a>'
def short(s, n=155):
    s = re.sub(r'\s+', ' ', s).strip()
    return s if len(s) <= n else s[:n].rsplit(' ', 1)[0].rstrip('،؛:.') + '…'

os.makedirs(os.path.join(ROOT, 'p', 'pdf'), exist_ok=True)
def poster_pdfs():
    """p/pdf/<id>.pdf, one per poster: made by tools/poster-pdf.js (Chromium), only when the poster changed (p/pdf/made.json keeps its fingerprint)"""
    import hashlib, subprocess
    J = os.path.join(ROOT, 'p', 'pdf', 'made.json')
    made = json.load(open(J)) if os.path.exists(J) else {}
    look = ''.join(l for l in rd('assets/post.css').splitlines() if 'pst' in l)
    want = {p['id']: hashlib.sha1((poster(p) + look).encode()).hexdigest()[:8] for p in posts if poster(p)}
    ok = lambda i: made.get(i) == want[i] and os.path.exists(os.path.join(ROOT, 'p', 'pdf', i + '.pdf'))
    todo = [i for i in want if not ok(i)]
    if todo:
        try:
            out = subprocess.run(['node', os.path.join(ROOT, 'tools', 'poster-pdf.js'), *todo], capture_output=True, text=True, timeout=240).stdout.split()
        except Exception: out = []
        made.update({i: want[i] for i in out if i in want})
        with open(J, 'w') as f: json.dump({i: made[i] for i in sorted(made) if i in want}, f, indent=0)
        bad = [i for i in todo if not ok(i)]
        print(f'posters: {len(todo) - len(bad)} PDF made' + (f' · NOT made (needs Chromium, page keeps a print button): {", ".join(bad)}' if bad else ''))
    for p in posts:
        if p['id'] not in want: continue
        f = f'p/{p["id"]}.html'
        name = 'ملصق - ' + re.sub(r'\s*[\\/:*?"<>|]+\s*', ' ', p['t']).strip() + '.pdf'
        b = (f'<a class="btn btn-gold btn-sm" id="pstP" href="pdf/{p["id"]}.pdf?v={want[p["id"]]}" download="{e(name)}">تحميل PDF</a>' if ok(p['id'])
             else '<button type="button" class="btn btn-gold btn-sm" id="pstP">اطبع أو احفظ PDF</button>')
        wr(f, rd(f).replace(PSTBTN, b))
SHARE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'
SEC = {'akhbar.html': 'أخبار التعليم', 'balaghat.html': 'البلاغات والبيانات', 'maqalat.html': 'مقالات', 'anshita.html': 'الأنشطة'}
ORGLD = {'@type': 'Organization', 'name': BRAND, 'url': SITE, 'logo': {'@type': 'ImageObject', 'url': SITE + 'icon-512.png'}}
for p in posts:
    im = 's/img/' + re.sub(r'[^A-Za-z0-9_-]', '_', p['id']) + '.jpg'
    if not os.path.exists(os.path.join(ROOT, im)): im = 'og-image.png'; print('  note: no share picture yet for', p['id'], '(run tools/make-share-pages.py, then build again)')
    url = f'{SITE}p/{p["id"]}.html'
    ld = {'@context': 'https://schema.org', '@type': p['ld'], 'headline': p['t'], 'description': short(p['s']), 'datePublished': p['d'], 'image': [SITE + im], 'inLanguage': 'ar', 'mainEntityOfPage': url,
          'author': {'@type': 'Person', 'name': p['author']} if p.get('author') else ORGLD, 'publisher': ORGLD}
    main = (f'<div class="pg-top"><a href="../{p["nav"]}">{SEC[p["nav"]]}</a><button type="button" class="btn btn-gold btn-sm" id="pgSh" data-u="{url}">{SHARE}<span>مشاركة</span></button></div>\n{p["body"]}\n{dossier(p["id"])}'
            f'<section class="vmore"><h3>اقرأ أيضا</h3><div class="vmore-l">{"".join(map(card, also(p)))}</div>{WA}{PRINT if poster(p) else ""}<p class="pg-all"><a href="./">كل المنشورات</a></p></section>')
    wr(f'p/{p["id"]}.html', page(p['id'] + '.html', p['t'], short(p['s']), main, p['nav'], im, ld, p['id'], extra=poster(p)))
poster_pdfs()
wr('p/index.html', page('index.html', 'كل المنشورات', 'كل بلاغات وأخبار ومقالات وأنشطة المكتب الإقليمي للجامعة الحرة للتعليم بتاونات، الأحدث أولا.',
   f'<section class="vmore"><h1>كل المنشورات</h1><div class="vmore-l">{"".join(map(card, posts))}</div>{WA}</section>', 'p/', kind='website'))

sm = rd('sitemap.xml'); A, B = '  <!-- posts: written by tools/build-posts.py -->\n', '  <!-- /posts -->\n'
sm = re.sub(re.escape(A) + '.*?' + re.escape(B), '', sm, flags=re.S)
rows = f'  <url><loc>{SITE}p/</loc><changefreq>daily</changefreq><priority>0.6</priority></url>\n' + ''.join(f'  <url><loc>{SITE}p/{p["id"]}.html</loc><lastmod>{p["d"]}</lastmod><priority>0.7</priority></url>\n' for p in posts if p['id'] not in NOINDEX)
wr('sitemap.xml', sm.replace('</urlset>', A + rows + B + '</urlset>'))
old = [f for f in os.listdir(os.path.join(ROOT, 'p')) if f.endswith('.html') and f != 'index.html' and f[:-5] not in BY]
print(f'p/: {len(posts)} post pages + index' + (f' · no longer in site.html (make them redirects): {", ".join(old)}' if old else ''))
