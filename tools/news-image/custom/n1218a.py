"""News picture n1218a (memo 121X26, transfers for health reasons), Pillow, 2400x1350 (2x).
Pillow copy of tools/news-image/mk.py's key-figures ("stats") layout, for when Chromium is not available.
Same spec as tools/news-image/specs/n1218a.json, so mk.py + shot.js give the same picture where Chromium works.
Fonts: Noto Kufi Arabic, El Messiri, Playfair Display (variable TTFs from github.com/google/fonts) in FD.
Usage: python3 -I tools/news-image/custom/n1218a.py "<out>.jpg"
"""
import base64, io, json, math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'infographic'))
from khatam import khatam_tile

FD = '/home/claude/fonts/'
S = 2
W, H = 1200, 675
B, B2, B3 = (122, 17, 69), (84, 10, 47), (61, 6, 33)
G, G2, INK = (226, 167, 43), (246, 207, 106), (58, 18, 40)
sp = json.load(open(os.path.join(HERE, '..', 'specs', 'n1218a.json'), encoding='utf-8'))


def font(name, size, weight):
    f = ImageFont.truetype(FD + name, round(size * S))
    f.set_variation_by_name(weight)
    return f


KUFI, MES, PF = 'NotoKufiArabic[wght].ttf', 'ElMessiri[wght].ttf', 'PlayfairDisplay[wght].ttf'
TILE = Image.open(io.BytesIO(base64.b64decode(khatam_tile().split(',', 1)[1]))).convert('RGBA')  # 72 CSS px


def tw(s, f, rtl=True):
    kw = dict(direction='rtl', language='ar') if rtl else {}
    b = ImageDraw.Draw(Image.new('L', (1, 1))).textbbox((0, 0), s, font=f, anchor='ls', **kw)
    return (b[2] - b[0]) / S


def text(im, x, y, s, f, fill, anchor='mm', rtl=True):
    kw = dict(direction='rtl', language='ar') if rtl else {}
    ImageDraw.Draw(im).text((x * S, y * S), s, font=f, fill=fill, anchor=anchor, **kw)


def tiled(w, h, css):
    """Pattern layer w x h (CSS px), tile `css` px, a tile centred on the box (CSS background-position:center)."""
    t = TILE.resize((round(css * S),) * 2, Image.LANCZOS)
    n = t.width; lay = Image.new('RGBA', (round(w * S), round(h * S)), (0, 0, 0, 0))
    ox = (lay.width // 2 - n // 2) % n - n; oy = (lay.height // 2 - n // 2) % n - n
    for y in range(oy, lay.height, n):
        for x in range(ox, lay.width, n):
            lay.alpha_composite(t, (x, y)) if x >= 0 and y >= 0 else lay.paste(t, (x, y), t)
    return lay


def fade(lay, k):
    a = lay.getchannel('A').point(lambda v: int(v * k)); lay.putalpha(a); return lay


def grad(w, h, c1, c2, deg=160):
    """CSS linear-gradient(deg, c1, c2) at device size."""
    w, h = round(w * S), round(h * S)
    a = math.radians(deg); dx, dy = math.sin(a), -math.cos(a)
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    p = (xx - w / 2) * dx + (yy - h / 2) * dy; L = abs(w * dx) + abs(h * dy)
    t = np.clip(p / L + .5, 0, 1)[..., None]
    arr = np.array(c1) * (1 - t) + np.array(c2) * t
    return Image.fromarray(arr.astype('uint8'), 'RGB').convert('RGBA')


def rmask(w, h, r):
    m = Image.new('L', (round(w * S), round(h * S)), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, m.width - 1, m.height - 1), radius=r * S, fill=255)
    return m


def shadow(im, box, r, off, blur, col, spread=0):
    x1, y1, x2, y2 = box
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(lay).rounded_rectangle(((x1 - spread) * S, (y1 - spread + off) * S, (x2 + spread) * S, (y2 + spread + off) * S),
                                          radius=(r + spread) * S, fill=col)
    if blur: lay = lay.filter(ImageFilter.GaussianBlur(blur * S / 2))
    im.alpha_composite(lay)


# --- background: radial gradient + khatam lattice faded in at the edges
yy, xx = np.mgrid[0:H * S, 0:W * S].astype(float) / S
r = np.sqrt(((xx - W * .5) / (W * .70)) ** 2 + ((yy - H * .38) / (H * .90)) ** 2)
stops = [(0, (255, 247, 251)), (.55, (250, 235, 242)), (1, (242, 214, 228))]
bg = np.zeros((H * S, W * S, 3)) + np.array(stops[-1][1])
for (p0, c0), (p1, c1) in reversed(list(zip(stops, stops[1:]))):
    t = np.clip((r - p0) / (p1 - p0), 0, 1)[..., None]
    bg = np.where((r < p1)[..., None], np.array(c0) * (1 - t) + np.array(c1) * t, bg)
im = Image.fromarray(bg.astype('uint8'), 'RGB').convert('RGBA')
pat = tiled(W, H, 84)
r2 = np.sqrt(((xx - W * .5) / (W * .75)) ** 2 + ((yy - H * .40) / (H * .80)) ** 2)
mk = np.clip((r2 - .35) / .65, 0, 1) * .5
a = np.array(pat.getchannel('A')).astype(float) * mk
pat.putalpha(Image.fromarray(a.astype('uint8'))); im.alpha_composite(pat)

# --- header: emblem ring + name (right), badge (left)
cx, cy = W - 34 - 41, 26 + 41
shadow(im, (cx - 41, cy - 41, cx + 41, cy + 41), 41, 6, 16, (84, 10, 47, 56))
d = ImageDraw.Draw(im)
d.ellipse(((cx - 45) * S, (cy - 45) * S, (cx + 45) * S, (cy + 45) * S), fill=G)
d.ellipse(((cx - 41) * S, (cy - 41) * S, (cx + 41) * S, (cy + 41) * S), fill='white')
em = Image.open(os.path.join(ROOT, 'tools/pink-statement/emblem.png')).convert('RGBA')
em = em.resize((58 * S, round(58 * S * em.height / em.width)), Image.LANCZOS)
im.alpha_composite(em, (round(cx * S - em.width / 2), round(cy * S - em.height / 2)))
xr = W - 34 - 82 - 14
text(im, xr, cy - 15, 'الجامعة الحرة للتعليم', font(MES, 29, 'Bold'), B, 'rm')
text(im, xr, cy + 20, 'المكتب الإقليمي بتاونات', font(MES, 19, 'SemiBold'), INK, 'rm')

ft = font(KUFI, 21, 'ExtraBold'); tag = sp['tag']
w = tw(tag, ft) + 48 + 2 * 19; h = 44; x1, y1 = 34, cy - h / 2
shadow(im, (x1, y1, x1 + w, y1 + h), h / 2, 6, 14, (84, 10, 47, 64))
pill = grad(w, h, B, B2); pill.putalpha(rmask(w, h, h / 2)); im.alpha_composite(pill, (round(x1 * S), round(y1 * S)))
d = ImageDraw.Draw(im)
d.rounded_rectangle((x1 * S, y1 * S, (x1 + w) * S, (y1 + h) * S), radius=h / 2 * S, outline=G, width=2 * S)
text(im, x1 + w / 2, cy + 1, tag, ft, G2)
for dx in (24 + 4.5, w - 24 - 4.5):
    px, py = x1 + dx, cy
    d.polygon([(px * S, (py - 6.4) * S), ((px + 6.4) * S, py * S), (px * S, (py + 6.4) * S), ((px - 6.4) * S, py * S)], fill=G2)

# --- stat cards (RTL: first spec item on the right)
cw, ch, gap, top = 340, 186, 26, 142
n = len(sp['stats']); x0 = (W - (n * cw + (n - 1) * gap)) / 2
for i, (big, unit, lab) in enumerate(sp['stats']):
    x1 = x0 + (n - 1 - i) * (cw + gap); y1 = top; x2, y2 = x1 + cw, y1 + ch
    shadow(im, (x1, y1, x2, y2), 24, 16, 30, (84, 10, 47, 82))
    shadow(im, (x1, y1, x2, y2), 24, 0, 0, (226, 167, 43, 64), 6)
    card = grad(cw, ch, B, B2); card.alpha_composite(fade(tiled(cw, ch, 64), .45))
    card.putalpha(rmask(cw, ch, 24)); im.alpha_composite(card, (round(x1 * S), round(y1 * S)))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((x1 * S, y1 * S, x2 * S - 1, y2 * S - 1), radius=24 * S, outline=G, width=3 * S)
    mx = (x1 + x2) / 2
    text(im, mx, y1 + 58, big, font(PF, 64, 'Bold'), G2, 'mm', rtl=False)
    text(im, mx, y1 + 108, unit, font(KUFI, 19, 'Bold'), (255, 227, 239))
    fl = font(KUFI, 18, 'ExtraBold'); lw = tw(lab, fl) + 32; lh = 32
    d.rounded_rectangle(((mx - lw / 2) * S, (y1 + 132) * S, (mx + lw / 2) * S, (y1 + 132 + lh) * S), radius=lh / 2 * S, fill=G2)
    text(im, mx, y1 + 132 + lh / 2 + 1, lab, fl, B2)

# --- headline
text(im, W / 2, 372 + 42 * 1.45 / 2, sp['title'][0], font(KUFI, 42, 'Black'), B)

# --- chips (wrap into centred lines, RTL order)
fc = font(KUFI, 18.5, 'Bold'); chips = [(c, tw(c, fc) + 40 + 20) for c in sp['chips']]
lines, cur, cw_ = [], [], 0
for c, w in chips:
    if cur and cw_ + 14 + w > W - 60: lines.append(cur); cur, cw_ = [], 0
    cur.append((c, w)); cw_ += (14 if cw_ else 0) + w
lines.append(cur)
y = 488
for ln in lines:
    tot = sum(w for _, w in ln) + 14 * (len(ln) - 1); xr = W / 2 + tot / 2
    for c, w in ln:
        x1, x2, hh = xr - w, xr, 42
        shadow(im, (x1, y, x2, y + hh), hh / 2, 4, 10, (122, 17, 69, 20))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle((x1 * S, y * S, x2 * S, (y + hh) * S), radius=hh / 2 * S, fill='white', outline=(222, 194, 208), width=2 * S)
        dx, dy = x2 - 20 - 5, y + hh / 2
        d.ellipse(((dx - 8) * S, (dy - 8) * S, (dx + 8) * S, (dy + 8) * S), fill=(249, 233, 202))
        d.ellipse(((dx - 5) * S, (dy - 5) * S, (dx + 5) * S, (dy + 5) * S), fill=G)
        text(im, x2 - 20 - 10 - 10, dy + 1, c, fc, B2, 'rm')
        xr = x1 - 14
    y += 42 + 14

# --- footer band with the lattice, gold top line, url, tricolour stripe
fh = 62; fy = H - fh
band = grad(W, fh, B2, B3); band.alpha_composite(tiled(W, fh, 72)); im.alpha_composite(band, (0, fy * S))
d = ImageDraw.Draw(im)
d.rectangle((0, fy * S, W * S, (fy + 4) * S), fill=G)
text(im, W - 34, fy + 4 + (fh - 4 - 6) / 2, sp['foot'], font(KUFI, 18, 'SemiBold'), (255, 234, 243), 'rm')
text(im, 34, fy + 4 + (fh - 4 - 6) / 2, 'ugtm-fae-taounate.org', font(MES, 20, 'Bold'), G2, 'lm', rtl=False)
for k, c in enumerate([(46, 125, 58), G, B]):  # left to right: green, gold, burgundy
    d.rectangle((round(k * W / 3 * S), (H - 6) * S, round((k + 1) * W / 3 * S), H * S), fill=c)

im.convert('RGB').save(sys.argv[1], quality=90, optimize=True)
