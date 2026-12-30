#!/usr/bin/env python3
"""Builds the site's pages from the single master file site.html (user 2026-12-22: "each section has its own page").

    python3 tools/build-pages.py          (run after every change to site.html, before the push)

Edit ONLY site.html. This writes index.html (home) and one page per section (PAGES below), each with
only its own sections, its own title/description/canonical, the menu links pointing at the other pages,
and a small router so every old link (#doc-…, #akh-…, #article-…, #act-…, #rukhas, #talab, s/<id>.html…)
lands on the right page. The big CSS and scripts go to assets/site/*.css|js (cached once for all pages).
Never edit index.html or the section pages by hand: the next build overwrites them.
"""
import hashlib, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'site.html'), encoding='utf-8').read()
SRC_HASH = hashlib.sha1(src.encode()).hexdigest()[:12]   # tools/check-site.py checks the pages were rebuilt
SITE = re.search(r'<link rel="canonical" href="([^"]+)"', src).group(1)  # set by tools/set-domain.py

# page -> (file, sections kept, Arabic title, description)
PAGES = [
    ('home', 'index.html', ['hero', 'quick', 'about', 'secretary', 'statements'], None, None),
    ('anshita', 'anshita.html', ['news'], 'الأنشطة', 'أنشطة المكتب الإقليمي للجامعة الحرة للتعليم بتاونات بالصور: لقاءات، تأسيس مكاتب، انتخابات.'),
    ('balaghat', 'balaghat.html', ['statements', 'archive'], 'البلاغات والبيانات',
     'بلاغات وبيانات الجامعة الحرة للتعليم ومكتبها الإقليمي بتاونات، مؤرخة وقابلة للتحميل، مع أرشيف للبحث.'),
    ('akhbar', 'akhbar.html', ['akhbar'], 'أخبار التعليم', 'مستجدات قطاع التربية الوطنية التي تهم نساء ورجال التعليم، بصياغة المكتب الإقليمي بتاونات ومصادرها الرسمية.'),
    ('dalil', 'dalil.html', ['guide'], 'دليل الأستاذ',
     'دليل الأستاذ: وثائق CNOPS ومؤسسة محمد السادس والتعاضدية والصندوق المغربي للتقاعد، الرخص، الطلبات، المؤسسات التعليمية، روابط رسمية.'),
    ('sawt', 'sawt.html', ['voices', 'poll-sec'], 'صوت المنخرطين', 'شهادات المنخرطين واستطلاع الرأي، المكتب الإقليمي للجامعة الحرة للتعليم بتاونات.'),
    ('khadamat', 'khadamat.html', ['services'], 'الانخراط والشكايات',
     'الانخراط في الجامعة الحرة للتعليم بتاونات، الشكاية السرية، طلب تدخل نقابي، الاستشارة القانونية، والتواصل مع المكتب.'),
    ('maqalat', 'maqalat.html', ['articles'], 'مقالات', 'مقالات أعضاء الجامعة الحرة للتعليم بتاونات: رأي، قضايا تربوية ونقابية، وإرسال مقال للنشر.'),
]
PAGE_FILE = {p[0]: p[1] for p in PAGES}
BRAND = 'الجامعة الحرة للتعليم · المكتب الإقليمي بتاونات'

# ---- split <main> into its sections ----
m0 = src.index('>', src.index('<main')) + 1
m1 = src.index('</main>')
main = src[m0:m1]
starts = []
for m in re.finditer(r'<section\b[^>]*>', main):
    idm = re.search(r'\bid="([^"]+)"', m.group(0)); clm = re.search(r'class="([^"\s]+)', m.group(0))
    starts.append(((idm or clm).group(1), m.start()))
SEC = {}
for i, (k, st) in enumerate(starts):
    SEC[k] = main[st:starts[i + 1][1] if i + 1 < len(starts) else len(main)]
for p in PAGES:
    for k in p[2]:
        assert k in SEC, 'unknown section ' + k

# where each section lives first (home counts last, so #statements → balaghat.html)
HOME_SECS = set(PAGES[0][2])
SEC_PAGE = {}
for p in PAGES[1:]:
    for k in p[2]:
        SEC_PAGE.setdefault(k, p[0])
for k in PAGES[0][2]:
    SEC_PAGE.setdefault(k, 'home')
# every element id → page
ID_PAGE = {}
for k, html in SEC.items():
    for i in re.findall(r'\bid="([A-Za-z][\w-]*)"', html):
        ID_PAGE.setdefault(i, SEC_PAGE[k])
# latest statement (hero card) opens over the home page
hero_doc = re.search(r'href="#doc-(\w+)"', SEC['hero'])
HERO_DOC = hero_doc.group(1) if hero_doc else ''

# activities index for the site search on pages without the activities section
def strip(h): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', h)).strip()
def part(h, lang):
    m = re.search(r'<span class="' + lang + r'">(.*?)</span>', h, re.S)
    return strip(m.group(1)) if m else strip(h)
ACTS = []
for m in re.finditer(r'<article class="card[^"]*"[^>]*id="(act-[\w-]+)">(.*?)</article>', SEC['news'], re.S):
    aid, b = m.groups(); h3 = re.search(r'<h3[^>]*>(.*?)</h3>', b, re.S); pp = re.search(r'<p[^>]*>(.*?)</p>', b, re.S)
    h3 = h3.group(1) if h3 else ''; pp = pp.group(1) if pp else ''
    ACTS.append(dict(id=aid, ar=part(h3, 'ar'), fr=part(h3, 'fr'), sar=part(pp, 'ar')[:110], sfr=part(pp, 'fr')[:110], k=strip(b)[:600]))

# ---- shared CSS / JS out to cached files ----
outdir = os.path.join(ROOT, 'assets', 'site'); os.makedirs(outdir, exist_ok=True)
for f in os.listdir(outdir):
    os.remove(os.path.join(outdir, f))
def store(text, ext, name):
    h = hashlib.sha1(text.encode()).hexdigest()[:10]
    fn = f'{name}.{ext}'
    open(os.path.join(outdir, fn), 'w', encoding='utf-8').write(text)
    return f'assets/site/{fn}?v={h}'
shared = src
big_style = max(re.finditer(r'<style>(.*?)</style>', shared, re.S), key=lambda m: len(m.group(1)))
css_text = re.sub(r'url\((?!["\']?(?:data:|https?:|/|#|\.\./))(["\']?)', r'url(\1../../', big_style.group(1))  # paths from assets/site/
css_url = store(css_text, 'css', 'site')
shared = shared[:big_style.start()] + f'<link rel="stylesheet" href="{css_url}">' + shared[big_style.end():]
n = 0
def ext_js(m):
    global n
    body = m.group(2)
    if len(body) < 2000:
        return m.group(0)
    n += 1
    return f'<script src="{store(body, "js", "site-" + str(n))}"></script>'
body_at = shared.index('</main>')
shared = shared[:body_at] + re.sub(r'<script(\s*)>(.*?)</script>', ext_js, shared[body_at:], flags=re.S)

ROUTER = r'''<script>/* page router (tools/build-pages.py): an old or cross-page link (#doc-…, #akh-…, #rukhas…) goes to the page that holds it */
(function(){var P=%s,F=%s,I=%s,HD=%s,ME=%s;
function pageOf(h){if(!h)return null;if(/^(card|v)=|^cartes$|^top$/.test(h))return ME;if(/^talab=/.test(h))return 'khadamat';
 var m=h.match(/^(doc|akh|article|act)-(.+)/);if(m){if(m[1]==='doc')return ME==='home'&&m[2]===HD?'home':P.indexOf('archive')>=0?ME:'balaghat';
  if(m[1]==='akh')return P.indexOf('akhbar')>=0?ME:'akhbar';if(m[1]==='article')return 'maqalat';return 'anshita'}
 var s={adhesion:'khadamat',chikaya:'khadamat',talab:'khadamat',istichara:'khadamat',contact:'khadamat',liens:'dalil',rukhas:'dalil',idrab:'dalil',madha:'dalil',rouznama:'dalil',tarsim:'dalil',taqaud:'dalil',haraka:'dalil'}[h];if(s)return s;if(/^(madha|rukhsa|tarsim|haraka|taqaud)-/.test(h))return 'dalil';
 return I[h]||null}
function url(pg,h){return F[pg]+location.search+(h?'#'+h:'')}
window.faePageOf=pageOf;window.faePageUrl=url;
var h=decodeURIComponent(location.hash.slice(1)),pg=pageOf(h);if(pg&&pg!==ME&&!document.getElementById(h)){location.replace(url(pg,h));return}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.closest('.dos-l'))return; /* links inside «أين وصل الملف؟» open the post in place */
 var h=decodeURIComponent(a.getAttribute('href').slice(1));if(a.dataset.tab&&!document.getElementById(a.dataset.tab)){e.preventDefault();e.stopImmediatePropagation();location.href=url('khadamat',a.dataset.slug||'');return}
 if(!h||document.getElementById(h))return;var p=pageOf(h);if(p&&p!==ME){e.preventDefault();e.stopImmediatePropagation();location.href=url(p,h)}},true);
/* #tabXxx opens that tab (search results and tab links from other pages) */
document.addEventListener('DOMContentLoaded',function(){var h=decodeURIComponent(location.hash.slice(1)),b=h&&document.getElementById(h);if(b&&b.getAttribute('role')==='tab'){b.click();setTimeout(function(){(b.closest('section')||b).scrollIntoView()},80)}});
window.addEventListener('hashchange',function(){var h=decodeURIComponent(location.hash.slice(1)),p=pageOf(h);if(p&&p!==ME&&!document.getElementById(h))location.replace(url(p,h))});
})();</script>'''

for key, fn, keep, title, desc in PAGES:
    page = shared
    body = ''.join(SEC[k] for k in keep)
    a = page.index('>', page.index('<main')) + 1; b = page.index('</main>')
    if '<h1' not in body:   # every page has one main heading: the title of its first section
        body = re.sub(r'<h2\b([^>]*)>(.*?)</h2>', r'<h1\1>\2</h1>', body, count=1, flags=re.S)
    page = page[:a] + body + page[b:]
    on_page = set(re.findall(r'\bid="([A-Za-z][\w-]*)"', body))
    # head: title, description, canonical, og
    url_abs = SITE + ('' if key == 'home' else fn)
    page = page.replace('<meta name="robots" content="noindex">\n', '')
    if title:
        page = re.sub(r'<title>[^<]*</title>', f'<title>{title} · {BRAND}</title>', page, count=1)
        page = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + desc, page, count=1)
        page = re.sub(r'(<meta property="og:title" content=")[^"]*', lambda m: m.group(1) + f'{title} · {BRAND}', page, count=1)
        page = re.sub(r'(<meta property="og:description" content=")[^"]*', lambda m: m.group(1) + desc, page, count=1)
    page = re.sub(r'(<link rel="canonical" href=")[^"]*', lambda m: m.group(1) + url_abs, page, count=1)
    page = re.sub(r'(<link rel="alternate" hreflang="ar" href=")[^"]*', lambda m: m.group(1) + url_abs, page, count=1)
    page = re.sub(r'(<link rel="alternate" hreflang="fr" href=")[^"]*', lambda m: m.group(1) + url_abs + '?lang=fr', page, count=1)
    page = re.sub(r'(<meta property="og:url" content=")[^"]*', lambda m: m.group(1) + url_abs, page, count=1)
    page = page.replace('<body', f'<body data-page="{key}"', 1)
    # static links to sections/ids that live on another page
    head_end = page.index('</head>')
    def fix(m):
        h = m.group(1)
        if h in on_page or (h == 'top' and key == 'home'):
            return m.group(0)
        if h == 'top':
            return 'href="./"'
        pg = SEC_PAGE.get(h) or ID_PAGE.get(h)
        if not pg or pg == key:
            return m.group(0)
        f = PAGE_FILE[pg] if pg != 'home' else './'
        primary = pg != 'home' and h == dict((p[0], p[2][0]) for p in PAGES)[pg]
        return f'href="{f}"' if primary or (pg == 'home' and h in ('hero',)) else f'href="{f}#{h}"'
    hpart = page[head_end:]
    scripts = []
    def hold(m):
        scripts.append(m.group(0)); return f'\x00{len(scripts) - 1}\x00'
    hpart = re.sub(r'<script\b.*?</script>', hold, hpart, flags=re.S)
    hpart = re.sub(r'href="#([A-Za-z][\w-]*)"', fix, hpart)
    hpart = re.sub(r'\x00(\d+)\x00', lambda m: scripts[int(m.group(1))], hpart)
    page = page[:head_end] + hpart
    # menus (top nav + phone bottom bar): every section opens its own page; the item of this page is lit
    def menus(f):
        nonlocal_page = [page]
        for start in ('<nav class="main"', 'class="mbar"'):
            p = nonlocal_page[0]; a = p.index(start); b = p.index('</nav>', a)
            nonlocal_page[0] = p[:a] + f(p[a:b]) + p[b:]
        return nonlocal_page[0]
    def menu_fix(block):
        if key == 'home':
            for p in PAGES[1:]:
                block = block.replace(f'href="#{p[2][0]}"', f'href="{p[1]}"')
            return block
        block = block.replace(' class="on"', '')
        if 'class="mbar"' in block[:40] and f'href="#{keep[0]}"' not in block:   # page listed under «More»: light the More button
            return block.replace('id="mMenuBtn"', 'id="mMenuBtn" class="on"', 1)
        return re.sub(r'<a href="#' + re.escape(keep[0]) + r'"', lambda m: m.group(0) + ' class="on" aria-current="page"', block, count=1)
    page = menus(menu_fix)
    router = ROUTER % (json.dumps(keep), json.dumps({p[0]: (p[1] if p[0] != 'home' else './') for p in PAGES}),
                       json.dumps({i: p for i, p in ID_PAGE.items() if i not in on_page}, ensure_ascii=False, separators=(',', ':')),
                       json.dumps(HERO_DOC), json.dumps(key))
    if 'news' not in keep:
        router += '\n<script>window.FAE_ACTS=' + json.dumps(ACTS, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';</script>'
    page = page.replace('</title>', '</title>\n' + router, 1)
    page = page.replace('<html', f'<!-- built by tools/build-pages.py from site.html {SRC_HASH}: edit site.html, not this file -->\n<html', 1)
    open(os.path.join(ROOT, fn), 'w', encoding='utf-8').write(page)
    print(f'{fn:16} {len(page.encode()) // 1024:4} KB  sections: {", ".join(keep)}')
# «من نحن» moved to the home page (2026-12-22): the old page address keeps working
open(os.path.join(ROOT, 'man-nahnu.html'), 'w', encoding='utf-8').write(
    '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>من نحن · ' + BRAND + '</title>'
    '<meta name="robots" content="noindex"><link rel="canonical" href="' + SITE + '">'
    '<script>location.replace("./"+location.search+(location.hash||"#about"))</script>'
    '<meta http-equiv="refresh" content="0;url=./#about"></head><body><a href="./#about">من نحن</a></body></html>\n')
print('shared files in assets/site/:', ', '.join(sorted(os.listdir(outdir))))
# one readable page per post in p/ (for Google), and their lines in sitemap.xml
import subprocess
subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build-posts.py')], check=True)
# share page + picture of every guide card, and the calendar files phones subscribe to
subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'build-cards.py')], check=True)
