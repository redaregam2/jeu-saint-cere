# Étape 2 (v2) : chaque bâtiment garde SA VRAIE FORME (pas d'étirement), à une échelle presque partout la même,
# posé à sa place sur le plateau. Là où le plateau est très tassé, les maisons qui se chevauchent sont retirées.
import json, math, sys, numpy as np, cv2
from PIL import Image
from geo import m_of
S0 = float(sys.argv[1]) if len(sys.argv) > 1 else .8        # unités de plateau par mètre (au sol)
SV = float(sys.argv[3]) if len(sys.argv) > 3 else .42       # unités de plateau par mètre (en hauteur) : la même partout
BL = float(sys.argv[2]) if len(sys.argv) > 2 else .3        # 0 = échelle identique partout ; 1 = échelle locale du plateau
SRC = '/home/claude/work/cadastre/board_4096_orig.webp'; TILES = '/home/claude/work/web3d/public/data/tiles.json'
feats = json.load(open('/home/claude/work/cadastre/batiments_tous.json'))['features']
props = json.load(open('/home/claude/work/cadastre/props.json')); jac = {int(k): v for k, v in json.load(open('/home/claude/work/cadastre/jac.json')).items()}
im = np.array(Image.open(SRC).convert('RGB')); H, W = im.shape[:2]; S = W / 1000.0
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
# ---- zones interdites (cases, chemin, étiquettes, panneaux, rivière)
tiles = json.load(open(TILES)); tilemask = np.zeros((H, W), np.uint8)
for k, v in tiles.items():
    if not k.startswith('_'): cv2.fillPoly(tilemask, [(np.array(v['p'], np.float32) * S).astype(np.int32)], 255)
yellow = ((R > 225) & (G > 175) & (G < 230) & (B < 120)).astype(np.uint8) * 255
cream = ((R > 235) & (G > 225) & (B > 195)).astype(np.uint8) * 255
panel = np.zeros_like(tilemask)
cv2.rectangle(panel, (int(670 * S), int(40 * S)), (int(1000 * S), int(415 * S)), 255, -1)
cv2.rectangle(panel, (0, int(85 * S)), (int(52 * S), int(820 * S)), 255, -1)
road = cv2.morphologyEx(yellow, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
lab = cv2.bitwise_and(cv2.morphologyEx(cream, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)), cv2.dilate(tilemask, np.ones((61, 61), np.uint8)))
hard = cv2.bitwise_or(cv2.bitwise_or(tilemask, road), cv2.bitwise_or(lab, panel))
water = cv2.morphologyEx(((B > 170) & (B - R > 60) & (G > 120)).astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
block = (cv2.dilate(hard, np.ones((9, 9), np.uint8)) > 0) | (water > 0)
nearPath = cv2.dilate(hard, np.ones((61, 61), np.uint8)) > 0
taken = np.zeros((H, W), np.uint8)                                  # ce qui est déjà construit (pour éviter les chevauchements)
def hsh(k, s=0): return ((k * 2654435761 + s * 40503) % 4294967296) / 4294967296
def max_rect(m):
    h, w = m.shape; hist = np.zeros(w, np.int32); best = (0, 0, 0, 0, 0)
    for r in range(h):
        hist = np.where(m[r], hist + 1, 0); st = []
        for c in range(w + 1):
            cur = hist[c] if c < w else 0; start = c
            while st and st[-1][1] >= cur:
                s0, hh = st.pop(); a = hh * (c - s0)
                if a > best[0]: best = (a, r - hh + 1, s0, hh, c - s0)
                start = s0
            st.append((start, cur))
    return best
def real_poly(k):
    g = feats[k - 1]['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    best = None
    for poly in polys:
        r = np.array(poly[0]); x, y = m_of(r[:, 0], r[:, 1]); a = abs(np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1))) / 2
        if best is None or a > best[0]: best = (a, np.stack([x, y], -1))
    return best
def boxes_of(P):                                                   # corps de bâtiment (en mètres) : rectangles
    (cx, cy), (rw, rh), ang = cv2.minAreaRect(P.astype(np.float32))
    A = abs(np.dot(P[:, 0], np.roll(P[:, 1], 1)) - np.dot(P[:, 1], np.roll(P[:, 0], 1))) / 2
    rect = A / max(rw * rh, 1e-6)
    if rect >= .8 or A < 45: f = math.sqrt(min(1, rect)); return [(cx, cy, rw * f, rh * f, ang)]
    Z = 4.0                                                        # 25 cm par pixel, dans le repère du rectangle
    a = math.radians(ang); ca, sa = math.cos(a), math.sin(a)
    loc = np.stack([(P[:, 0] - cx) * ca + (P[:, 1] - cy) * sa, -(P[:, 0] - cx) * sa + (P[:, 1] - cy) * ca], -1)
    w2, h2 = int(rw * Z) + 6, int(rh * Z) + 6
    m = np.zeros((h2, w2), np.uint8); cv2.fillPoly(m, [np.round((loc * Z + [w2 / 2, h2 / 2]) * 4).astype(np.int32)], 1, shift=2)
    out, left, tot = [], m.astype(bool), m.sum()
    for _ in range(4):
        ar, r0, c0, hh, ww = max_rect(left)
        if ar < max(.12 * tot, 20 * Z * Z): break
        left[r0:r0 + hh, c0:c0 + ww] = False
        lx, ly = (c0 + ww / 2 - w2 / 2) / Z, (r0 + hh / 2 - h2 / 2) / Z
        out.append((cx + lx * ca - ly * sa, cy + lx * sa + ly * ca, ww / Z, hh / Z, ang))
        if left.sum() < .15 * tot: break
    return out or [(cx, cy, rw * math.sqrt(rect), rh * math.sqrt(rect), ang)]
order = sorted(jac, key=lambda k: -props[k - 1]['a'])             # les grands bâtiments d'abord, les cabanons en dernier
parts, stats = [], {'bat': 0, 'parts': 0, 'chevauche': 0, 'interdit': 0, 'petit': 0}
for k in order:
    p, J = props[k - 1], jac[k]
    rp = real_poly(k)
    if rp is None or rp[0] < 12: stats['petit'] += 1; continue
    area, Pm = rp
    F = np.array(J['F']); U_, sv, Vt = np.linalg.svd(F); Rm = U_ @ Vt          # rotation (+ miroir nord/bas) locale du plateau, sans étirement
    sl = J['s']; sh = S0 * (sl / S0) ** BL                                      # échelle de CETTE maison : presque la même partout
    c0 = Pm.mean(0); bu, bv = J['u'], J['v']
    def to_board(x, y): d = Rm @ (np.array([x, y]) - c0) * sh; return bu + d[0], bv + d[1]
    bxs = boxes_of(Pm)
    # ---- genre de maison (densité réelle du quartier, type cadastral, taille)
    dn, typ = p['dn'], p['t']; hr = hsh(k)
    if typ == '02': kind = 'annexe'
    elif area > 650: kind = 'grand'
    elif dn > .34: kind = 'ville'
    elif dn > .17: kind = 'faubourg'
    else: kind = 'pavillon' if hsh(k, 3) < .55 else 'quercy'
    if kind == 'ville': floors = 3 + (hr > .7) - (hr < .2); sty = 1 if hsh(k, 5) < .42 else (2 if hsh(k, 6) < .6 else 3); roof = 0; rs = 1 if hsh(k, 7) < .12 else 0; pitch = 50
    elif kind == 'faubourg': floors = 2 + (hr > .78) - (hr < .12); sty = 2 if hr < .55 else 3; roof = 0 if hsh(k, 8) < .55 else 1; rs = 1 if hsh(k, 7) < .12 else 0; pitch = 45
    elif kind == 'quercy': floors = 1 + (hr > .45); sty = 2; roof = 1; rs = 0; pitch = 48
    elif kind == 'pavillon': floors = 1 + (hr > .65); sty = 4; roof = 1 if hsh(k, 9) < .6 else 0; rs = 2; pitch = 30
    elif kind == 'grand': floors = 2 + (hr > .6); sty = 3 if hsh(k, 4) < .7 else 5; roof = 2 if hsh(k, 4) < .55 else 0; rs = 3 if roof == 2 else (1 if hr < .4 else 0); pitch = 25
    else: floors = 1; sty = 5; roof = 0; rs = 3 if hr < .55 else 0; pitch = 24
    storey = 3.0 if kind != 'annexe' else 2.6
    cx0, cy0 = int(bu * S), int(bv * S)
    near = nearPath[min(max(cy0, 0), H - 1), min(max(cx0, 0), W - 1)]
    if near: floors = min(floors, 2)                                           # près du chemin : moins d'étages (on voit le jeu), sans écraser la maison
    cand = []
    for (mx, my, mw, md, ma) in bxs:
        if min(mw, md) < 2.2: continue
        u, v = to_board(mx, my); ax = Rm @ np.array([math.cos(math.radians(ma)), math.sin(math.radians(ma))])
        w, d, a = mw * sh, md * sh, math.degrees(math.atan2(ax[1], ax[0]))
        if w < d: w, d, a = d, w, a + 90
        cand.append([u, v, w, d, a])
    if not cand: stats['petit'] += 1; continue
    # ---- la maison tient-elle sans toucher le chemin, les cases, ni une maison déjà posée ?
    ok = False; bad = over = 1.
    # on essaie en place, puis un peu plus petit, puis légèrement poussée (jusqu'à ~2 unités) loin de l'obstacle
    xs = [c[0] for c in cand]; ys = [c[1] for c in cand]; ext = max(max(c[2], c[3]) for c in cand) * .6 + 2
    x0b, x1b = int((min(xs) - ext - 3) * S), int((max(xs) + ext + 3) * S); y0b, y1b = int((min(ys) - ext - 3) * S), int((max(ys) + ext + 3) * S)
    x0b, y0b = max(x0b, 0), max(y0b, 0); x1b, y1b = min(x1b, W), min(y1b, H)
    if x1b <= x0b or y1b <= y0b: stats['interdit'] += 1; continue
    blk, tk = block[y0b:y1b, x0b:x1b], taken[y0b:y1b, x0b:x1b]
    for shrink in (1., .9, .8, .7):
        for (dx, dy) in [(0, 0)] + [(r * math.cos(t), r * math.sin(t)) for r in (.8, 1.6, 2.4) for t in np.linspace(0, 2 * math.pi, 8, endpoint=False)]:
            m = np.zeros(blk.shape, np.uint8)
            for (u, v, w, d, a) in cand:
                cv2.fillPoly(m, [cv2.boxPoints((((u + dx) * S - x0b, (v + dy) * S - y0b), (w * S * shrink, d * S * shrink), a)).astype(np.int32)], 1)
            tot = m.sum()
            if tot == 0: continue
            bad = (m.astype(bool) & blk).sum() / tot; over = (m & tk).sum() / tot
            if bad < .02 and over < .08: ok = True; break
        if ok: break
    if not ok:
        stats['interdit' if bad >= .02 else 'chevauche'] += 1; continue
    taken[y0b:y1b, x0b:x1b] |= m
    cand = [[u + dx, v + dy, w, d, a] for (u, v, w, d, a) in cand]
    for (u, v, w, d, a) in cand:
        w, d = w * shrink, d * shrink
        roofU = 0 if roof == 2 else min(d / 2 * math.tan(math.radians(pitch)) * (.8 if roof == 1 else 1), 5.5 * SV * 1.6)   # toit : même pente partout, pas de clocher
        parts.append([round(u * 10), round(v * 10), round(w * 10), round(d * 10), round(a % 180 * 10),
                      round(floors * storey * SV * 100), round(roofU * 100), roof, sty, rs, round(storey * SV * 100), k % 997])
        stats['parts'] += 1
    stats['bat'] += 1
    if kind == 'ville' and 110 < area < 700 and hsh(k, 12) < .16:              # quelques tourelles d'escalier dans le vieux centre
        u, v, w, d, a = cand[0]; ar = math.radians(a)
        ox, oy = (w / 2 * .78) * math.cos(ar) - (d / 2 * .72) * math.sin(ar), (w / 2 * .78) * math.sin(ar) + (d / 2 * .72) * math.cos(ar)
        r = min(w, d) * .2 * shrink
        parts.append([round((u + ox) * 10), round((v + oy) * 10), round(r * 10), round(r * 10), 0,
                      round(floors * storey * SV * 1.2 * 100), round(r * 2.4 * 100), 3, 2, 1, round(storey * SV * 100), k % 997])
        stats['parts'] += 1
print('échelle', S0, 'mélange', BL, stats)
json.dump(parts, open('/home/claude/work/cadastre/parts.json', 'w'), separators=(',', ':'))
vis = cv2.cvtColor(im, cv2.COLOR_RGB2BGR) // 2 + 100
for q in parts:
    cx, cy, w, d, a = q[0] / 10 * S, q[1] / 10 * S, q[2] / 10 * S, q[3] / 10 * S, q[4] / 10
    if q[7] == 3: cv2.circle(vis, (int(cx), int(cy)), max(1, int(w)), (30, 30, 30), -1); continue
    box = cv2.boxPoints(((cx, cy), (w, d), a)).astype(np.int32)
    cv2.fillPoly(vis, [box], (40, 80, 170) if q[9] == 0 else (90, 90, 100) if q[9] == 1 else (60, 120, 230) if q[9] == 2 else (150, 150, 150)); cv2.polylines(vis, [box], True, (20, 20, 20), 1)
cv2.imwrite('/tmp/parts_v2.jpg', cv2.resize(vis, (1600, 1600), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 85])
z = vis[int(.33 * H):int(.6 * H), int(.15 * W):int(.45 * W)]; cv2.imwrite('/tmp/parts_v2_zoom.jpg', cv2.resize(z, (1300, int(1300 * z.shape[0] / z.shape[1]))), [cv2.IMWRITE_JPEG_QUALITY, 85])
