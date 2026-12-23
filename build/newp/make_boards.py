"""Plateaux perso des nouveaux joueurs, dans le style des plateaux imprimés : on part de celui de Lucas V.,
on recolore le bleu dans la couleur du perso, puis on pose sa photo, son nom et son pouvoir."""
import colorsys, json, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
UI = '/home/claude/work/web3d/public/img/ui/'
NEW = '/home/claude/work/web3d/newp/'
T_TITAN, T_FRED = '/tmp/titan-one-latin-400-normal.ttf', '/tmp/fredoka-latin-600-normal.ttf'
P = json.load(open(NEW + 'powers.json'))          # {nom: [couleur, titre, [lignes du pouvoir]]}

base = Image.open(UI + 'pb_lucas.webp').convert('RGBA')
A = np.asarray(base).astype(np.float32) / 255
rgb = A[..., :3]
mx, mn = rgb.max(-1), rgb.min(-1)
v = mx; s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
d = np.maximum(mx - mn, 1e-6)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) / 6
blue = (h > 190 / 360) & (h < 235 / 360) & (s > .32) & (v > .12)
H0, S0, V0 = colorsys.rgb_to_hsv(*(np.array([0x2e, 0x7d, 0xd1]) / 255))

def hsv2rgb(hh, ss, vv):
    i = np.floor(hh * 6).astype(int) % 6; f = hh * 6 - np.floor(hh * 6)
    p, q, t = vv * (1 - ss), vv * (1 - f * ss), vv * (1 - (1 - f) * ss)
    out = np.zeros(hh.shape + (3,), np.float32)
    for k, (a, bb, c) in enumerate([(vv, t, p), (q, vv, p), (p, vv, t), (p, q, vv), (t, p, vv), (vv, p, q)]):
        m = i == k; out[m] = np.stack([a[m], bb[m], c[m]], -1)
    return out

def board(name, col, title, lines):
    th, ts, tv = colorsys.rgb_to_hsv(*(np.array([int(col[i:i + 2], 16) for i in (1, 3, 5)]) / 255))
    nh = (th + (h - H0) * .6) % 1
    ns = np.clip(s * (ts / S0), 0, 1)
    nv = np.clip(v * (tv / V0), 0, 1)
    out = rgb.copy(); out[blue] = hsv2rgb(nh[blue], ns[blue], nv[blue])
    im = Image.fromarray((np.dstack([out, A[..., 3:]]) * 255).astype(np.uint8), 'RGBA')
    dr = ImageDraw.Draw(im)
    # la photo dans le médaillon
    cx, cy, R = 148, 131, 87
    ph = Image.open(NEW + f'big_{name}.jpg').convert('RGB').resize((2 * R, 2 * R), Image.LANCZOS)
    mask = Image.new('L', (2 * R, 2 * R), 0); ImageDraw.Draw(mask).ellipse((0, 0, 2 * R - 1, 2 * R - 1), fill=255)
    im.paste(ph, (cx - R, cy - R), mask)
    # le nom sur le bandeau (on repeint le bandeau dans la couleur, puis le texte)
    bx0, by0, bx1, by1 = 286, 47, 518, 92
    dr.rectangle((bx0, by0, bx1, by1), fill=tuple(int(x * 255) for x in hsv2rgb(np.array([th]), np.array([min(1, ts)]), np.array([tv]))[0]) + (255,))
    fs = 44
    while True:
        f = ImageFont.truetype(T_TITAN, fs); w = dr.textlength(name.upper(), font=f)
        if w <= bx1 - bx0 - 16 or fs < 22: break
        fs -= 2
    dr.text(((bx0 + bx1) / 2, (by0 + by1) / 2 + 1), name.upper(), font=f, fill='white', anchor='mm', stroke_width=4, stroke_fill='#2a1a12')
    # le pouvoir dans le cadre crème
    dr.rectangle((288, 120, 528, 252), fill='#f6ecd6')
    fsz = 21
    while ImageDraw.Draw(im).textlength(title.upper(), font=ImageFont.truetype(T_TITAN, fsz)) > 228 and fsz > 13: fsz -= 1
    ft = ImageFont.truetype(T_TITAN, fsz)
    tcol = tuple(int(x * 255) for x in hsv2rgb(np.array([th]), np.array([min(1, ts)]), np.array([min(.75, tv)]))[0])
    dr.text((293, 133), title.upper(), font=ft, fill=tcol, anchor='lm', stroke_width=1, stroke_fill='#2a1a12')
    fb = ImageFont.truetype(T_FRED, 17)
    for i, ln in enumerate(lines): dr.text((293, 168 + i * 22), ln, font=fb, fill='#2a1a12', anchor='lm')
    return im

for name, (col, title, lines) in P.items():
    slug = ''.join(c for c in name if c.isalnum()).lower()
    im = board(name, col, title, lines)
    im.save(UI + f'pb_{slug}.webp', quality=88, method=5)
    print('pb_' + slug, im.size)
