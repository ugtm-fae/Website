"""Small SVG figures for the maths cards. A figure is written in a spec as "name:args" (see F)."""
import html
B, G, R, U, GR = '#7A1145', '#E2A72B', '#C62839', '#1F5F8B', '#2E7D3A'
FT = "font-family='Noto Kufi Arabic' font-weight='800'"
def svg(w, h, s, k=1.0): return f'<svg viewBox="0 0 {w} {h}" style="width:{w * k:.0f}px;max-width:100%;height:auto;direction:ltr">{s}</svg>'
def tx(x, y, t, s=28, c=B, a='middle'): return f"<text x='{x}' y='{y}' font-size='{s}' fill='{c}' text-anchor='{a}' {FT}>{html.escape(str(t))}</text>"
def ln(x1, y1, x2, y2, c=B, w=4, x=''): return f"<line x1='{x1}' y1='{y1}' x2='{x2}' y2='{y2}' stroke='{c}' stroke-width='{w}' stroke-linecap='round' {x}/>"
def ci(x, y, r, f, st='none', w=0): return f"<circle cx='{x}' cy='{y}' r='{r}' fill='{f}' stroke='{st}' stroke-width='{w}'/>"
def rc(x, y, w, h, f, st=B, sw=3, rx=4): return f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='{rx}' fill='{f}' stroke='{st}' stroke-width='{sw}'/>"

def dots(a):
    """dots:3,2 -> 3 red + 2 blue discs, five a row, then the total"""
    n = [int(x) for x in a.split(',')]; c = [R] * n[0] + [U] * (n[1] if len(n) > 1 else 0); rows = max(1, -(-len(c) // 5)); w = 330
    s = ''.join(ci(26 + (i % 5) * 44, 28 + (i // 5) * 46, 17, k) for i, k in enumerate(c))
    return svg(w, rows * 46 + 8, s + tx(w - 45, rows * 23 + 24, sum(n), 58))
def bond(a):
    """bond:5,2,3 -> number tree"""
    t, x, y = a.split(',')
    return svg(260, 176, ln(130, 44, 62, 130) + ln(130, 44, 198, 130) + ci(130, 40, 36, '#fff', B, 5) + ci(62, 136, 34, R) + ci(198, 136, 34, U) + tx(130, 53, t, 36) + tx(62, 148, x, 34, '#fff') + tx(198, 148, y, 34, '#fff'))
def eq(a):
    w = len(a) * 24 + 40; return svg(w, 74, rc(2, 2, w - 4, 70, '#FBEFF5', G, 3, 16) + tx(w / 2, 51, a, 38))
def nl(a):
    """nl:from,jumps -> number line 0..10 with jumps (+4 forward, -3 back)"""
    f, j = (int(x) for x in a.split(',')); X = lambda v: 24 + v * 45; s = ln(12, 80, 486, 80, B, 4)
    for v in range(11): s += ln(X(v), 72, X(v), 88, B, 3) + tx(X(v), 116, v, 22, R if v in (f, f + j) else B)
    d = 1 if j > 0 else -1; c = GR if j > 0 else R
    for i in range(abs(j)): x, y = X(f + i * d), X(f + (i + 1) * d); s += f"<path d='M{x} 70 Q{(x + y) / 2} 22 {y} 70' fill='none' stroke='{c}' stroke-width='4'/>"
    e = X(f + j); s += f"<path d='M{e} 72 l{-11 * d} -4 l{4 * d} -11z' fill='{c}'/>"
    return svg(500, 124, s)
def shape(a):
    q = {'circle': ci(45, 48, 36, '#FBEFF5', B, 5), 'square': rc(10, 12, 72, 72, '#FBEFF5', B, 5, 0), 'rect': rc(4, 22, 112, 58, '#FBEFF5', B, 5, 0), 'tri': f"<path d='M50 12 L92 84 H8Z' fill='#FBEFF5' stroke='{B}' stroke-width='5' stroke-linejoin='round'/>"}
    s = ''; x = 0
    for n in a.split(','): w = 128 if n == 'rect' else 108; s += f"<g transform='translate({x},0)'>{q[n]}</g>"; x += w
    return svg(x, 96, s)
def seq(a):
    """seq:sscssc? -> square, circle, triangle, star pattern; ? = missing one"""
    s = ''
    for i, k in enumerate(a):
        x = i * 52 + 26
        s += {'s': rc(x - 18, 10, 36, 36, B, B, 0, 3), 'c': ci(x, 28, 19, G), 't': f"<path d='M{x} 8 l21 38 h-42z' fill='{GR}'/>", '?': f"<rect x='{x - 19}' y='9' width='38' height='38' rx='6' fill='#fff' stroke='{B}' stroke-width='3' stroke-dasharray='6 5'/>" + tx(x, 38, '?', 26)}[k]
    return svg(len(a) * 52, 56, s)
def frac(a):
    """frac:4,7 -> strip with coloured parts and the written fraction"""
    n, d = (int(x) for x in a.split(',')); w = min(56, 330 / d); s = ''.join(rc(4 + i * w, 22, w, 62, G if i < n else '#fff', B, 4, 0) for i in range(d)); x = d * w + 56
    return svg(x + 34, 108, s + tx(x, 46, n, 38, R) + ln(x - 24, 56, x + 24, 56, B, 5) + tx(x, 98, d, 38))
def groups(a):
    n, d, m = (int(x) for x in a.split(',')); s = ''
    for i in range(d):
        s += rc(4 + i * 78, 8, 68, 92, '#FBF1DC' if i < n else '#fff', B, 3, 14) + ''.join(ci(24 + i * 78 + (j % 2) * 28, 34 + (j // 2) * 38, 11, R if i < n else '#C9B4BF') for j in range(m))
    x = d * 78 + 40; return svg(x + 34, 108, s + tx(x, 46, n, 38, R) + ln(x - 24, 56, x + 24, 56, B, 5) + tx(x, 98, d, 38))
def bar(a):
    """bar:whole,part1,part2 -> bar model"""
    t, x, y = a.split(','); f = lambda v: R if v == '?' else B
    return svg(440, 132, rc(4, 4, 432, 54, '#FBF1DC', B, 4, 6) + tx(220, 42, t, 30, f(t)) + rc(4, 70, 200, 54, '#F9D9E4', B, 4, 6) + rc(204, 70, 232, 54, '#DCEAF4', B, 4, 6) + tx(104, 108, x, 30, f(x)) + tx(320, 108, y, 30, f(y)))
def grid(a):
    """grid:cell,3,m / grid:node,4,b -> position on a grid; columns 1-5, rows are Arabic letters"""
    k, c, r = a.split(','); L = 'برمد'; c = int(c); i = L.index(r); s = ''; q = 40; n = 5 if k == 'cell' else 4; m = 4 if k == 'cell' else 3; o = 20 if k == 'cell' else 0
    if k == 'cell': s += f"<rect x='{44 + (c - 1) * q}' y='{6 + i * q}' width='{q}' height='{q}' fill='{G}'/>"
    for v in range(n + 1): s += ln(44 + v * q, 6, 44 + v * q, 6 + m * q, B, 3)
    for v in range(m + 1): s += ln(44, 6 + v * q, 44 + n * q, 6 + v * q, B, 3)
    s += ''.join(tx(44 + v * q + o, 6 + m * q + 32, v + 1, 22, R if v + 1 == c else B) for v in range(5)) + ''.join(tx(18, 14 + v * q + o, L[v], 22, R if v == i else B) for v in range(4))
    if k == 'node': s += ci(44 + (c - 1) * q, 6 + i * q, 10, G, B, 3)
    return svg(44 + n * q + 16, 6 + m * q + 54, f"<g transform='translate(0,12)'>{s}</g>")
def pv(a):
    """pv:7,9,3 -> hundreds, tens, units table; six digits add the thousands class"""
    d = a.split(','); h = ['وحدات', 'عشرات', 'مئات', 'آلاف', 'ع. آلاف', 'م. آلاف'][:len(d)][::-1]; w = 92; s = ''
    for i, (x, t) in enumerate(zip(d, h)): s += rc(4 + i * w, 4, w, 36, B if t in ('وحدات', 'عشرات', 'مئات') else U, '#fff', 3, 0) + tx(4 + i * w + w / 2, 29, t, 16, '#fff') + rc(4 + i * w, 40, w, 58, '#fff', B, 3, 0) + tx(4 + i * w + w / 2, 83, x, 38)
    return svg(len(d) * w + 8, 102, s)
def col(a):
    """col:46,+,7,53 -> column operation"""
    x, o, y, r = a.split(','); n = max(len(x), len(y), len(r)); q = 34; W = 60 + n * q; s = ''
    for v, t, c in ((44, x, B), (92, y, B), (150, r, GR)): s += ''.join(tx(W - 24 - (len(t) - 1 - i) * q, v, ch, 40, c) for i, ch in enumerate(t))
    return svg(W, 166, s + tx(20, 74, {'-': '−'}.get(o, o), 38, R) + ln(8, 106, W - 4, 106, B, 5))
def table(a):
    """table:4 -> multiplication table of 4 in two columns"""
    n = int(a); s = rc(2, 2, 436, 216, '#fff', B, 3, 14) + ln(220, 14, 220, 206, '#EBCDDA', 3)
    for i in range(1, 11): x = 112 if i < 6 else 328; s += tx(x, 40 + ((i - 1) % 5) * 40, f'{i} × {n} = {i * n}', 25, B)
    return svg(440, 220, s)
def angle(a):
    return svg(230, 160, ln(30, 20, 30, 130, B, 6) + ln(30, 130, 200, 130, B, 6) + f"<path d='M30 104 H56 V130' fill='none' stroke='{R}' stroke-width='4'/>" + ci(30, 130, 7, G))
def points(a):
    return svg(420, 80, ln(20, 60, 400, 20, G, 5) + ''.join(ci(x, y, 9, B) for x, y in ((60, 55.8), (210, 40), (350, 25.3))) + ''.join(tx(x, y, t, 22) for x, y, t in ((60, 36, 'A'), (210, 22, 'B'), (350, 62, 'C'))))
def rods(a):
    n = int(a); t, u = divmod(n, 10); s = ''
    for i in range(t): s += ''.join(rc(6 + i * 34, 6 + j * 13, 22, 13, G, B, 2, 0) for j in range(10))
    x = 6 + t * 34 + 14
    for i in range(u): s += rc(x + (i % 3) * 30, 110 - (i // 3) * 30, 22, 22, '#F9D9E4', B, 2, 0)
    return svg(x + 190, 142, s + tx(x + 145, 96, n, 62))
def lengths(a):
    return svg(420, 104, ln(20, 12, 20, 92, G, 4) + f"<rect x='22' y='18' width='300' height='26' rx='13' fill='{R}'/><rect x='22' y='60' width='210' height='26' rx='13' fill='{U}'/>" + tx(350, 40, 'أطول', 22, R, 'start') + tx(260, 82, 'أقصر', 22, U, 'start'))
def units(a):
    x, y = (int(v) for v in a.split(',')); s = ''
    for r, (n, c) in enumerate(((x, R), (y, U))): s += ''.join(rc(6 + i * 52, 8 + r * 52, 50, 32, c, '#fff', 3, 10) for i in range(n)) + tx(30 + max(x, y) * 52 + 10, 35 + r * 52, n, 32, c)
    return svg(max(x, y) * 52 + 70, 104, s)
def line(a): return svg(360, 90, ln(40, 40, 320, 40, B, 6) + ci(40, 40, 9, G) + ci(320, 40, 9, G) + rc(20, 48, 320, 34, '#FBF1DC', G, 3, 4) + ''.join(ln(36 + i * 16, 50, 36 + i * 16, 60 if i % 5 else 66, B, 2) for i in range(19)))
def ngrad(a):
    """ngrad:430,435 -> graduated line between two tens, with the number marked"""
    f, v = (int(x) for x in a.split(',')); s = ln(10, 50, 490, 50, B, 4)
    for i in range(11): s += ln(25 + i * 45, 34 if i % 10 == 0 else 42, 25 + i * 45, 66 if i % 10 == 0 else 58, B, 4 if i % 10 == 0 else 3)
    x = 25 + (v - f) * 45; return svg(500, 104, s + tx(38, 96, f, 24) + tx(462, 96, f + 10, 24) + f"<path d='M{x} 40 l-9 -16 h18z' fill='{R}'/>" + tx(x, 18, v, 22, R))
def fx(a):
    """fx:7/9 + 5/3 = 66/27 -> written calculation with stacked fractions"""
    x = 26; s = ''
    for t in a.split():
        if '/' in t:
            n, d = t.split('/'); w = max(len(n), len(d)) * 21 + 10; s += tx(x + w / 2, 44, n, 34, R) + ln(x + 2, 56, x + w - 2, 56, B, 4) + tx(x + w / 2, 94, d, 34); x += w + 14
        else: w = len(t) * 21 + 4; s += tx(x + w / 2, 69, t, 34, B if t[0].isdigit() else GR); x += w + 14
    return svg(x + 12, 112, rc(2, 2, x + 8, 108, '#FBEFF5', G, 3, 16) + s)
def mul(a):
    """mul:26,34,104,780,884 -> long multiplication with the partial products"""
    v = a.split(','); q = 32; n = max(map(len, v)); W = 56 + n * q; s = ''; y = 40
    for i, t in enumerate(v):
        s += ''.join(tx(W - 22 - (len(t) - 1 - j) * q, y, c, 36, GR if i == len(v) - 1 else U if i > 1 else B) for j, c in enumerate(t))
        if i in (1, len(v) - 2): s += ln(8, y + 12, W - 4, y + 12, B, 4); y += 12
        y += 44
    return svg(W, y - 26, s + tx(18, 84, '×', 34, R) + (tx(18, 184, '+', 34, R) if len(v) == 5 else ''))
def div(a):
    """div:648,15,43,3 -> dividend, divisor, quotient, remainder"""
    D, d, q, r = a.split(','); w = len(D) * 26 + 24; x = w + max(len(d), len(q)) * 26 + 26
    return svg(x + 4, 122, tx(w - 12, 42, D, 38, B, 'end') + ln(w, 8, w, 114, B, 5) + ln(w, 56, x, 56, B, 5) + tx(w + 14, 42, d, 38, U, 'start') + tx(w + 14, 102, q, 38, GR, 'start') + tx(w - 12, 102, r, 38, R, 'end'))
def geo(a):
    """geo:perp|paral|para|rhomb|trap|tri|rect|square -> labelled geometry sketch"""
    f = lambda d: f"<path d='{d}' fill='#FBEFF5' stroke='{B}' stroke-width='5' stroke-linejoin='round'/>"; h = lambda x, y, y2: ln(x, y, x, y2, R, 4, "stroke-dasharray='8 8'") + f"<path d='M{x} {y2 - 15} h15 v15' fill='none' stroke='{R}' stroke-width='3'/>"
    if a == 'perp': return svg(210, 150, ln(20, 76, 190, 76, B, 5) + ln(105, 8, 105, 142, U, 5) + f"<path d='M105 58 h18 v18' fill='none' stroke='{R}' stroke-width='4'/>")
    if a == 'paral': return svg(230, 120, ln(16, 36, 214, 36, B, 5) + ln(16, 88, 214, 88, U, 5) + ln(115, 36, 115, 88, R, 3, "stroke-dasharray='7 7'"))
    if a == 'para': return svg(290, 150, f('M70 14 H276 L216 112 H10 Z') + h(110, 14, 112) + tx(94, 74, 'h', 26, R) + tx(120, 143, 'b', 26, U))
    if a == 'tri': return svg(250, 150, f('M96 12 L236 112 H12 Z') + h(96, 12, 112) + tx(80, 82, 'h', 26, R) + tx(150, 143, 'b', 26, U))
    if a == 'trap': return svg(280, 172, f('M80 36 H200 L262 134 H14 Z') + h(110, 36, 134) + tx(94, 98, 'h', 26, R) + tx(140, 25, 'b', 26, U) + tx(140, 165, 'B', 26, U))
    if a == 'rhomb': return svg(260, 160, f('M130 8 L250 80 L130 152 L10 80 Z') + ln(130, 8, 130, 152, R, 4, "stroke-dasharray='8 8'") + ln(10, 80, 250, 80, U, 4, "stroke-dasharray='8 8'") + tx(144, 52, 'd', 26, R) + tx(196, 72, 'D', 26, U))
    w, hh = (200, 110) if a == 'rect' else (120, 120); k = f"<path d='M{{}} {{}} h{{}} v{{}}' fill='none' stroke='{R}' stroke-width='3'/>"
    return svg(w + 20, hh + 20, rc(10, 10, w, hh, '#FBEFF5', B, 5, 0) + ''.join(f"<rect x='{x}' y='{y}' width='15' height='15' fill='none' stroke='{R}' stroke-width='3'/>" for x in (10, w - 5) for y in (10, hh - 5)))
def ang3(a):
    """ang3:1 -> acute, right and obtuse angle"""
    s = ''
    for i, (x, y, t, c) in enumerate(((66, 30, 'حادة', U), (0, 14, 'قائمة', R), (-44, 30, 'منفرجة', GR))):
        o = 26 + i * 150 + (44 if i == 2 else 0); s += ln(o, 104, o + x, y, c, 6) + ln(o, 104, o + 92, 104, c, 6) + ci(o, 104, 7, G) + tx(o + 40, 138, t, 22, c) + (f"<path d='M{o} 84 h20 v20' fill='none' stroke='{c}' stroke-width='3'/>" if i == 1 else '')
    return svg(480, 148, s)
def bars(a):
    """bars:14,8,12,16 -> bar chart; broken:... -> line chart of the same values"""
    return chart(a, 0)
def broken(a): return chart(a, 1)
def chart(a, k):
    v = [int(x) for x in a.split(',')]; t = max(v); X = lambda i: 62 + i * 62; Y = lambda z: 150 - z * 118 / t; s = ln(30, 12, 30, 150, B, 4) + ln(30, 150, 62 * len(v) + 50, 150, B, 4)
    if k: s += f"<polyline points='{' '.join(f'{X(i)},{Y(z):.0f}' for i, z in enumerate(v))}' fill='none' stroke='{U}' stroke-width='5'/>" + ''.join(ci(X(i), Y(z), 7, R) for i, z in enumerate(v))
    else: s += ''.join(rc(X(i) - 18, Y(z), 36, 150 - Y(z), (R, G, U, GR)[i % 4], B, 2, 3) for i, z in enumerate(v))
    return svg(62 * len(v) + 60, 160, s + ''.join(tx(X(i), Y(z) - 11, z, 20) for i, z in enumerate(v)))
def pvd(a):
    """pvd:17,283 -> decimal place table"""
    x, y = a.split(','); h = ['مئات', 'عشرات', 'وحدات'][-len(x):] + ['أعشار', 'أج. المئة', 'أج. الألف'][:len(y)]; w = 92; s = ''
    for i, (c, t) in enumerate(zip(x + y, h)): s += rc(4 + i * w, 4, w, 36, B if i < len(x) else U, '#fff', 3, 0) + tx(4 + i * w + w / 2, 29, t, 16, '#fff') + rc(4 + i * w, 40, w, 58, '#fff', B, 3, 0) + tx(4 + i * w + w / 2, 83, c, 38, B if i < len(x) else U)
    return svg(len(x + y) * w + 8, 112, s + tx(4 + len(x) * w, 96, ',', 54, R))
def rep(a):
    """rep:12,8,96 -> n equal parts and the whole (? allowed)"""
    n, p, t = a.split(','); k = min(int(n), 6); w = 432 / k; f = lambda v: R if v == '?' else B; s = rc(4, 4, 432, 50, '#FBF1DC', B, 4, 6) + tx(220, 40, t, 28, f(t))
    for i in range(k): s += rc(4 + i * w, 66, w, 50, '#F9D9E4', B, 3, 4) + tx(4 + i * w + w / 2, 100, '…' if int(n) > 6 and i == 4 else p, 24, f(p))
    return svg(440, 152, s + tx(220, 146, f'{n} ×', 24, U))
def cmp(a):
    """cmp:175,138,37 -> comparison bars: big, small, difference"""
    x, y, d = a.split(','); f = lambda v, c: R if v == '?' else c
    return svg(440, 124, rc(4, 4, 432, 52, '#FBF1DC', B, 4, 6) + tx(220, 40, x, 28, f(x, B)) + rc(4, 68, 280, 52, '#DCEAF4', B, 4, 6) + tx(144, 104, y, 28, f(y, B)) + f"<rect x='288' y='70' width='146' height='48' rx='6' fill='none' stroke='{R}' stroke-width='3' stroke-dasharray='8 7'/>" + tx(361, 104, d, 26, R))
def nlf(a):
    """nlf:7,4,2 -> number line 0..2 cut in quarters, 7/4 marked"""
    n, d, u = (int(x) for x in a.split(',')); q = 440 / (d * u); s = ln(14, 66, 486, 66, B, 4)
    for i in range(d * u + 1): k = i % d == 0; s += ln(30 + i * q, 48 if k else 57, 30 + i * q, 84 if k else 75, B, 5 if k else 3) + (tx(30 + i * q, 112, i // d, 24) if k else '')
    x = 30 + n * q; return svg(500, 118, s + f"<path d='M{x} 60 l-9 -15 h18z' fill='{R}'/>" + tx(x, 36, f'{n}/{d}', 24, R))
def prop(a):
    """prop:3,6,9;12,24,36 -> proportionality table"""
    r = [x.split(',') for x in a.split(';')]; w = 78; return svg(len(r[0]) * w + 8, 112, ''.join(rc(4 + i * w, 4 + j * 52, w, 52, '#FBF1DC' if j == 0 else '#fff', B, 3, 0) + tx(4 + i * w + w / 2, 41 + j * 52, v, 28, R if v == '?' else B if j == 0 else U) for j, q in enumerate(r) for i, v in enumerate(q)))
def kid(a):
    """kid:lines|open|order|by2 -> level 1 pictures: line directions, open/closed line, ordering by length, counting by 2"""
    if a == 'lines': return svg(420, 130, ln(20, 60, 130, 60, R, 7) + ln(215, 12, 215, 92, U, 7) + ln(300, 92, 390, 16, GR, 7) + tx(75, 122, 'أفقي', 22) + tx(215, 122, 'عمودي', 22) + tx(345, 122, 'مائل', 22))
    if a == 'open': c = "fill='none' stroke-width='7' stroke-linecap='round'"; return svg(400, 140, f"<ellipse cx='100' cy='55' rx='78' ry='42' stroke='{R}' {c}/><path d='M345 30 A78 42 0 1 0 345 82' stroke='{U}' {c}/>" + tx(100, 130, 'مغلق', 22) + tx(290, 130, 'مفتوح', 22))
    if a == 'order': return svg(360, 128, ''.join(rc(12, 8 + i * 40, w, 28, c, '#fff', 0, 14) + tx(w + 34, 30 + i * 40, i + 1, 24, c) for i, (w, c) in enumerate(((120, GR), (200, U), (290, R)))))
    s = ln(10, 76, 440, 76, B, 4)
    for v in range(10): s += ln(24 + v * 44, 68, 24 + v * 44, 84, B, 3) + tx(24 + v * 44, 110, v, 22, R if v % 2 == 0 and v else B)
    return svg(450, 118, s + ''.join(f"<path d='M{24 + v * 44} 66 Q{68 + v * 44} 8 {112 + v * 44} 66' fill='none' stroke='{GR}' stroke-width='4'/>" for v in (0, 2, 4, 6)))
F = {k: v for k, v in list(globals().items()) if callable(v) and k not in ('svg', 'tx', 'ln', 'ci', 'rc')}
def fig(s): n, _, a = s.partition(':'); return F[n](a)
