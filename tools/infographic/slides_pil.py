"""One picture per item (phone 9:16, 1620x2880 by default) drawn with Pillow: the no-browser twin of slides.py + slides.js.

Same look as slides.py (burgundy header with emblem ring, kind/place pills, bulletin title, gold 8-point star with the
number, «المستجد الأول...», item title, white card, progress dots, Ruqaa slogan footer, tricolour strip).

Usage:
  python3 -I tools/infographic/slides_pil.py spec.json "docs/<العنوان> - المستجد" ["docs/<العنوان>.jpg" "docs/<العنوان> - كل الصور.pdf"]
       → docs/<العنوان> - المستجد 1.jpg ... N.jpg (+ PDF: the full infographic first, then the item pictures;
         PDF Title = spec "file" + " - كل الصور")
spec.json = the mk.py / html.py spec (uses kind, place_date, title, items, optional slide_label / slide_labels, file).
Fonts as mk.py ($FAE_FONTS, default /home/claude/fonts).
"""
import json, os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mk import F, width, wrap, rtext, lattice, khatam, ROOT, FD

ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر',
       'الحادي عشر', 'الثاني عشر', 'الثالث عشر', 'الرابع عشر', 'الخامس عشر', 'السادس عشر', 'السابع عشر', 'الثامن عشر', 'التاسع عشر', 'العشرون']
BUR, BUR2, BUR3, BURL = (122, 17, 69), (84, 10, 47), (61, 6, 33), (142, 23, 82)
GOLD, GOLD2, INK, LINE, CREAM = (226, 167, 43), (246, 207, 106), (45, 20, 33), (235, 205, 218), (251, 246, 241)
LABC = (180, 122, 18)
S = float(os.environ.get('FAE_SLIDE_SCALE', '2.25'))  # 2.25 -> 1620x2880 (sharp on phones; 1.5 -> 1080x1920)
W, H = int(720 * S), int(1280 * S)
px = lambda v: int(round(v * S))
K = 'NotoKufiArabic[wght].ttf'
N = 'NotoNaskhArabic[wght].ttf'


def grad(d, box, c1, c2):
    x0, y0, x1, y1 = box
    for y in range(y0, y1):
        t = (y - y0) / max(1, y1 - y0 - 1)
        d.line((x0, y, x1, y), fill=tuple(int(c1[k] * (1 - t) + c2[k] * t) for k in range(3)))


def ctext(d, cx, y, s, f, fill):
    d.text((cx, y), s, font=f, fill=fill, anchor='ma', direction='rtl', language='ar')


def slide(spec, i):
    items = spec['items']
    t, body = items[i - 1]
    im = Image.new('RGB', (W, H), CREAM)
    d = ImageDraw.Draw(im)
    # soft centre glow like the radial gradient of slides.py
    glow = Image.new('L', (W, H), 0)
    gd = ImageDraw.Draw(glow)
    for r in range(60, 0, -1):
        a = int(255 * (1 - r / 60) ** 1.3)
        gd.ellipse((W / 2 - r * px(10.7), H * .55 - r * px(12.7), W / 2 + r * px(10.7), H * .55 + r * px(12.7)), fill=a)
    im.paste((255, 255, 255), (0, 0), glow)
    d = ImageDraw.Draw(im)

    # header
    f_on1, f_on2 = F(K, px(28), 'ExtraBold'), F(K, px(18), 'Bold')
    f_pill, f_bt = F(K, px(15), 'Bold'), F(K, px(19), 'Bold')
    title = ' '.join(spec['title'])
    bt_lines = wrap(d, title, f_bt, W - px(68))
    hh = px(30) + px(96) + px(18) + px(34) + px(10) + len(bt_lines) * px(30) + px(26)
    grad(d, (0, 0, W, hh), BURL, BUR2)
    lattice(im, (0, 0, W, hh), (255, 190, 215, 30), px(64), px(17), max(2, px(1.4)))
    d.rectangle((0, hh - px(6), W, hh), fill=GOLD)
    # emblem ring + org lines, centred as a group (ring on the right in RTL)
    R = px(43)
    tw = max(width(d, 'الجامعة الحرة للتعليم', f_on1), width(d, 'المكتب الإقليمي بتاونات', f_on2))
    gw = 2 * R + px(16) + tw
    gx1 = (W + gw) // 2
    cx, cy = gx1 - R, px(30) + R + px(5)
    d.ellipse((cx - R - px(5), cy - R - px(5), cx + R + px(5), cy + R + px(5)), fill=GOLD)
    d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=(255, 255, 255))
    em = Image.open(os.path.join(ROOT, 'assets', 'emblem.png')).convert('RGBA')
    em.thumbnail((px(62), px(62)), Image.LANCZOS)
    im.paste(em, (cx - em.width // 2, cy - em.height // 2), em)
    xr = cx - R - px(16)
    rtext(d, xr, cy - px(38), 'الجامعة الحرة للتعليم', f_on1, (255, 255, 255))
    rtext(d, xr, cy + px(6), 'المكتب الإقليمي بتاونات', f_on2, GOLD2)
    # pills
    py = px(30) + px(96) + px(18)
    pills = [(spec.get('kind', 'بلاغ'), True), (spec['place_date'], False)]
    pw = [width(d, p, f_pill) + px(28) for p, _ in pills]
    gap = px(8)
    x = (W + sum(pw) + gap) // 2
    for (p, k), w_ in zip(pills, pw):
        box = (x - w_, py, x, py + px(30))
        if k:
            d.rounded_rectangle(box, radius=px(15), fill=GOLD)
        else:
            d.rounded_rectangle(box, radius=px(15), fill=(78, 12, 44), outline=GOLD, width=max(2, px(1.4)))
        d.text(((box[0] + box[2]) // 2, py + px(15)), p, font=f_pill, fill=BUR3 if k else GOLD2, anchor='mm', direction='rtl', language='ar')
        x -= w_ + gap
    by = py + px(34) + px(10)
    for l_ in bt_lines:
        ctext(d, W // 2, by, l_, f_bt, (255, 230, 241)); by += px(30)

    # footer + tricolour
    tri = px(8)
    f_slo, f_u = F('ArefRuqaa-Bold.ttf', px(23)), F(K, px(15), 'SemiBold')
    fh = px(16) + px(36) + px(26) + px(18)
    fy = H - tri - fh
    grad(d, (0, fy, W, H - tri), BUR2, BUR3)
    lattice(im, (0, fy, W, H - tri), (255, 190, 215, 26), px(64), px(17), max(2, px(1.4)))
    d.rectangle((0, fy, W, fy + px(6)), fill=GOLD)
    ctext(d, W // 2, fy + px(18), 'معا من أجل مدرسة عمومية ذات جودة، ومن أجل كرامة نساء ورجال التعليم', f_slo, GOLD2)
    d.text((W // 2, fy + px(16) + px(40)), 'ugtm-fae-taounate.org', font=f_u, fill=(255, 255, 255, 217), anchor='ma')
    for k, c in enumerate([(46, 125, 58), GOLD, BUR]):
        d.rectangle((k * W // 3, H - tri, (k + 1) * W // 3, H), fill=c)

    # dots (first item on the right)
    n = len(items)
    dw = [px(26) if j == i else px(11) for j in range(1, n + 1)]
    tot = sum(dw) + (n - 1) * px(9)
    dy = fy - px(22) - px(11)
    x = (W + tot) // 2
    for j, w_ in zip(range(1, n + 1), dw):
        if j == i:
            d.rounded_rectangle((x - w_ - px(4), dy - px(4), x + px(4), dy + px(11) + px(4)), radius=px(9), fill=(247, 230, 196))
            d.rounded_rectangle((x - w_, dy, x, dy + px(11)), radius=px(6), fill=GOLD)
        else:
            d.ellipse((x - w_, dy, x, dy + px(11)), fill=(228, 195, 210))
        x -= w_ + px(9)

    # middle block, centred between header and dots
    labs = spec.get('slide_labels') or []
    lab = labs[i - 1] if i <= len(labs) else spec.get('slide_label', 'المستجد') + ' ' + (ORD[i - 1] if i <= len(ORD) else str(i))
    f_num, f_lab = F(K, px(50), 'Black'), F(K, px(26), 'ExtraBold')
    f_h2 = F(K, px(44 if len(t) < 26 else 38), 'ExtraBold')
    nch = len(body)
    fs = 34 if nch < 160 else 31 if nch < 260 else 28 if nch < 380 else 25
    f_p = F(N, px(fs), 'Medium')
    cw = W - 2 * px(40)
    h2_lines = wrap(d, t, f_h2, cw)
    p_lines = wrap(d, body, f_p, cw - 2 * px(30))
    lh_h2, lh_p = int(f_h2.size * 1.5), int(f_p.size * 1.9)
    card_h = px(5) + px(28) + len(p_lines) * lh_p + px(30)
    gapm = px(26)
    blk = px(150) + gapm + px(26) - px(8) + gapm + len(h2_lines) * lh_h2 + gapm + card_h
    top = hh + px(26) + (dy - px(6) - hh - px(26) - px(10) - blk) // 2
    # number star
    ncx, ncy = W // 2, top + px(75)
    sq = px(45) * 1.414
    star = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(star)
    for poly in khatam(ncx, ncy + px(6), sq):
        sd.polygon(poly, fill=(84, 10, 47, 40))
    from PIL import ImageFilter
    star = star.filter(ImageFilter.GaussianBlur(px(8)))
    im.paste(star, (0, 0), star)
    d = ImageDraw.Draw(im)
    for poly in khatam(ncx, ncy, sq):
        d.polygon(poly, fill=GOLD)
    r = px(48)
    d.ellipse((ncx - r, ncy - r, ncx + r, ncy + r), fill=GOLD2)
    r2 = r - px(3)
    circ = Image.new('RGB', (2 * r2, 2 * r2))
    cd = ImageDraw.Draw(circ)
    for k in range(2 * r2):
        tt = k / (2 * r2)
        cd.line((0, k, 2 * r2, k), fill=tuple(int((154, 29, 92)[c] * (1 - tt) + BUR2[c] * tt) for c in range(3)))
    mask = Image.new('L', (2 * r2, 2 * r2), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 2 * r2 - 1, 2 * r2 - 1), fill=255)
    im.paste(circ, (ncx - r2, ncy - r2), mask)
    d = ImageDraw.Draw(im)
    d.text((ncx, ncy + px(2)), str(i), font=f_num, fill=(255, 255, 255), anchor='mm')
    y = top + px(150) + gapm - px(8)
    ctext(d, W // 2, y, lab, f_lab, LABC)
    y += px(26) + gapm + px(4)
    for l_ in h2_lines:
        ctext(d, W // 2, y, l_, f_h2, BUR); y += lh_h2
    y += gapm - px(6)
    # card with shadow
    x0, x1 = px(40), W - px(40)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x0, y + px(10), x1, y + card_h + px(10)), radius=px(22), fill=(122, 17, 69, 26))
    sh = sh.filter(ImageFilter.GaussianBlur(px(14)))
    im.paste(sh, (0, 0), sh)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((x0, y, x1, y + card_h), radius=px(22), fill=GOLD)
    d.rounded_rectangle((x0, y + px(5), x1, y + card_h), radius=px(22), fill=LINE)
    d.rounded_rectangle((x0 + px(2), y + px(6), x1 - px(2), y + card_h - px(2)), radius=px(20), fill=(255, 255, 255))
    ty = y + px(5) + px(28) + (lh_p - f_p.size) // 2 - px(4)
    for l_ in p_lines:
        ctext(d, W // 2, ty, l_, f_p, INK); ty += lh_p
    return im


if __name__ == '__main__':
    spec = json.load(open(sys.argv[1], encoding='utf-8'))
    base = sys.argv[2]
    pics = []
    for i in range(1, len(spec['items']) + 1):
        im = slide(spec, i)
        im.save(f'{base} {i}.jpg', quality=88, optimize=True, progressive=True)
        pics.append(im)
    if len(sys.argv) > 4:
        full = Image.open(sys.argv[3]).convert('RGB')
        full.save(sys.argv[4], 'PDF', resolution=full.width / 7.5, save_all=True,
                  append_images=[p.convert('RGB') for p in pics],
                  title=spec.get('file', ' '.join(spec['title'])) + ' - كل الصور')
    print(len(pics), 'slides →', base)
