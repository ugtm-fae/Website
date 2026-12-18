"""News picture n1218a (memo 121X26, transfers for health reasons), Pillow, 2400x1350 (2x).
Fallback for tools/news-image/mk.py when Chromium is not available."""
import math, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FD = '/home/claude/fonts/'
SITE = '/home/claude/website/'
S = 2
W, H = 1200 * S, 675 * S
BUR, BUR2, GOLD, GOLD2 = (122, 17, 69), (84, 10, 47), (226, 167, 43), (246, 207, 106)
INK = (58, 18, 40)


def font(name, size, weight):
    f = ImageFont.truetype(FD + name, size * S)
    f.set_variation_by_name(weight)
    return f


KUFI, MES = 'NotoKufiArabic[wght].ttf', 'ElMessiri[wght].ttf'


def T(d, xy, s, f, fill, anchor='ra'):
    d.text((xy[0] * S, xy[1] * S), s, font=f, fill=fill, anchor=anchor, direction='rtl', language='ar')


def tw(d, s, f):
    b = d.textbbox((0, 0), s, font=f, direction='rtl', language='ar')
    return (b[2] - b[0]) / S


def R(x1, y1, x2, y2):
    return (x1 * S, y1 * S, x2 * S, y2 * S)


def star(cx, cy, r):
    pts = []
    for k in range(10):
        rr = r if k % 2 == 0 else r * 0.42
        a = math.radians(-90 + k * 36)
        pts.append(((cx + rr * math.cos(a)) * S, (cy + rr * math.sin(a)) * S))
    return pts


def base():
    w, h = 1200, 675
    small = Image.new('RGB', (w, h)); px = small.load()
    for y in range(h):
        for x in range(w):
            t = (x / w) * .55 + (y / h) * .45
            px[x, y] = (int(253 - 8 * t), int(243 - 22 * t), int(248 - 14 * t))
    im = small.resize((W, H))
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    for gy in range(-1, h // 96 + 2):
        for gx in range(-1, w // 96 + 2):
            for (ox, oy) in ((24, 24), (72, 72)):
                d.polygon(star(gx * 96 + ox, gy * 96 + oy, 15), outline=(122, 17, 69, 22), width=S)
    im.paste(lay, (0, 0), lay)
    hl = Image.new('RGBA', (W, H), (0, 0, 0, 0)); hd = ImageDraw.Draw(hl)
    for k, (amp, off, al) in enumerate(((26, 0, 34), (18, 1.7, 26))):
        pts = [(x * S, (h - 96 - k * 10 + amp * math.sin(x / 150 + off)) * S) for x in range(0, w + 10, 10)]
        hd.polygon(pts + [(W, H), (0, H)], fill=BUR + (al,))
    im.paste(hl, (0, 0), hl)
    return im


def main(out):
    im = base(); d = ImageDraw.Draw(im)
    # header
    em = Image.open(SITE + 'tools/pink-statement/emblem.png').convert('RGBA')
    em.thumbnail((74 * S, 74 * S), Image.LANCZOS)
    d.ellipse(R(1200 - 128, 22, 1200 - 34, 116), fill=(255, 255, 255), outline=GOLD, width=3 * S)
    im.paste(em, ((1200 - 81) * S - em.width // 2, 69 * S - em.height // 2), em)
    T(d, (1200 - 146, 36), 'الجامعة الحرة للتعليم', font(MES, 30, 'Bold'), BUR)
    T(d, (1200 - 146, 76), 'المكتب الإقليمي بتاونات', font(MES, 22, 'Medium'), INK)
    f = font(KUFI, 24, 'Bold'); s = 'مذكرة وزارية'
    w = tw(d, s, f) + 70
    d.rounded_rectangle(R(34, 38, 34 + w, 94), 28 * S, fill=BUR)
    d.rounded_rectangle(R(40, 44, 28 + w, 88), 22 * S, outline=GOLD, width=2 * S)
    T(d, (34 + w - 34, 46), s, f, GOLD2)
    d.ellipse(R(46, 60, 58, 72), fill=GOLD)
    # headline
    T(d, (600, 128), 'الانتقال لأسباب مرضية: آجال 2027', font(MES, 46, 'Bold'), BUR, anchor='ma')
    # three date cards, right to left (timeline)
    cards = [('20', 'يناير 2027', 'آخر أجل لإيداع الطلب', 'لدى المديرية الإقليمية'),
             ('27', 'يناير 2027', 'إحالة الطلبات من المديرية', 'على الأكاديمية الجهوية'),
             ('3', 'فبراير 2027', 'إرسال الأكاديمية لوائح', 'المعنيين إلى الوزارة')]
    cw, ch, gap, top = 330, 214, 34, 214
    xs = [600 + cw + gap, 600, 600 - cw - gap]
    for i, ((num, mon, l1, l2), cx) in enumerate(zip(cards, xs)):
        hi = i == 0
        sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(sh).rounded_rectangle(R(cx - cw / 2 + 4, top + 10, cx + cw / 2 + 4, top + ch + 10), 26 * S, fill=(84, 10, 47, 55))
        sh = sh.filter(ImageFilter.GaussianBlur(10 * S)); im.paste(sh, (0, 0), sh)
        d.rounded_rectangle(R(cx - cw / 2, top, cx + cw / 2, top + ch), 26 * S,
                            fill=BUR if hi else (255, 255, 255), outline=GOLD if hi else BUR, width=4 * S)
        c1, c2, c3 = (GOLD2, (255, 235, 244), (255, 255, 255)) if hi else (BUR, INK, BUR2)
        d.text((cx * S, (top + 66) * S), num, font=font(MES, 78, 'Bold'), fill=c1, anchor='mm')
        T(d, (cx, top + 112), mon, font(KUFI, 22, 'Bold'), c2, anchor='ma')
        T(d, (cx, top + 150), l1, font(KUFI, 17, 'Medium'), c3, anchor='ma')
        T(d, (cx, top + 176), l2, font(KUFI, 17, 'Medium'), c3, anchor='ma')
        if i < 2:  # arrow to the next card (leftwards)
            ax = cx - cw / 2 - gap / 2; ay = top + ch / 2
            d.polygon([((ax - 10) * S, ay * S), ((ax + 8) * S, (ay - 13) * S), ((ax + 8) * S, (ay + 13) * S)], fill=GOLD)
    # chips
    items = ['مرض المعني أو زوجه أو ابنه أو أحد والديه', 'ملف صحي وتقرير اللجنة الطبية', 'الالتحاق مع الدخول المدرسي المقبل']
    f = font(KUFI, 18, 'SemiBold')
    ws = [tw(d, s, f) + 60 for s in items]; g = 14
    x = 600 + (sum(ws) + g * (len(ws) - 1)) / 2; y = 470
    for s, w in zip(items, ws):
        d.rounded_rectangle(R(x - w, y, x, y + 46), 23 * S, fill=(255, 255, 255), outline=BUR, width=2 * S)
        d.ellipse(R(x - 28, y + 17, x - 16, y + 29), fill=GOLD)
        T(d, (x - 38, y + 8), s, f, BUR2)
        x -= w + g
    # footer
    d.rectangle(R(0, 675 - 58, 1200, 675), fill=BUR2)
    d.rectangle(R(0, 675 - 62, 1200, 675 - 58), fill=GOLD)
    T(d, (1200 - 34, 675 - 44), 'مذكرة وزارية رقم 121X26 بتاريخ 17 دجنبر 2026', font(KUFI, 19, 'Medium'), (255, 236, 245))
    d.text((34 * S, (675 - 41) * S), 'ugtm-fae-taounate.org', font=font(MES, 21, 'SemiBold'), fill=GOLD2, anchor='la')
    im.save(out, quality=88, optimize=True, progressive=True)


if __name__ == '__main__':
    main(sys.argv[1])
