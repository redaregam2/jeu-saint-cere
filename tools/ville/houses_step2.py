# Étape 2 : chaque bâtiment réel visible sur le plateau devient une petite maison (ou 2-4 corps de bâtiment), avec un style du coin.
import json, math, numpy as np, cv2
from PIL import Image
from scipy import ndimage
SRC = '/home/claude/work/web3d/public/img/board_4096.webp'
TILES = '/home/claude/work/web3d/public/data/tiles.json'
L = np.load('/home/claude/work/cadastre/L4096.npy'); MPP = np.load('/home/claude/work/cadastre/scale4096.npy')
props = json.load(open('/home/claude/work/cadastre/props.json'))
im = np.array(Image.open(SRC).convert('RGB')); H, W = im.shape[:2]; S = W / 1000.0
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
# ---- zones interdites (cases, chemin, étiquettes, panneaux), comme pour l'ancien relief
tiles = json.load(open(TILES)); ban = np.zeros((H, W), np.uint8)
for k, v in tiles.items():
    if k.startswith('_'): continue
    cv2.fillPoly(ban, [(np.array(v['p'], np.float32) * S).astype(np.int32)], 255)
tilemask = ban.copy()
yellow = ((R > 225) & (G > 175) & (G < 230) & (B < 120)).astype(np.uint8) * 255
cream = ((R > 235) & (G > 225) & (B > 195)).astype(np.uint8) * 255
panel = np.zeros_like(ban)
cv2.rectangle(panel, (int(670 * S), int(40 * S)), (int(1000 * S), int(415 * S)), 255, -1)
cv2.rectangle(panel, (0, int(85 * S)), (int(52 * S), int(820 * S)), 255, -1)
road = cv2.morphologyEx(yellow, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
lab = cv2.morphologyEx(cream, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
lab = cv2.bitwise_and(lab, cv2.dilate(tilemask, np.ones((61, 61), np.uint8)))
hard = cv2.bitwise_or(cv2.bitwise_or(tilemask, road), cv2.bitwise_or(lab, panel))
hardD = cv2.dilate(hard, np.ones((11, 11), np.uint8)) > 0
nearPath = cv2.dilate(hard, np.ones((61, 61), np.uint8)) > 0          # près du chemin : maisons un peu plus basses (on voit le jeu)
water = ((B > 170) & (B - R > 60) & (G > 120)).astype(np.uint8)
water = cv2.morphologyEx(water, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)) > 0
Lm = L.copy(); Lm[hardD | water] = 0
rng = np.random.default_rng(11)
def hsh(k, s=0): return ((k * 2654435761 + s * 40503) % 4294967296) / 4294967296
# ---- plus grand rectangle de 1 dans une matrice (histogrammes)
def max_rect(m):
    h, w = m.shape; hist = np.zeros(w, np.int32); best = (0, 0, 0, 0, 0)
    for r in range(h):
        hist = np.where(m[r], hist + 1, 0); st = []
        for c in range(w + 1):
            cur = hist[c] if c < w else 0
            start = c
            while st and st[-1][1] >= cur:
                s0, hh = st.pop(); a = hh * (c - s0)
                if a > best[0]: best = (a, r - hh + 1, s0, hh, c - s0)
                start = s0
            st.append((start, cur))
    return best          # aire, ligne haut, colonne gauche, hauteur, largeur
parts = []; stats = {'bat': 0, 'parts': 0, 'skip': 0}
objs = ndimage.find_objects(Lm)
for k0, sl in enumerate(objs):
    if sl is None: continue
    k = k0 + 1; p = props[k0]
    y0, y1 = max(sl[0].start - 3, 0), min(sl[0].stop + 3, H); x0, x1 = max(sl[1].start - 3, 0), min(sl[1].stop + 3, W)
    m = (Lm[y0:y1, x0:x1] == k).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    n, cc, st, _ = cv2.connectedComponentsWithStats(m)
    if n < 2: stats['skip'] += 1; continue
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA])); m = (cc == big).astype(np.uint8); A = int(m.sum())
    if A < 14: stats['skip'] += 1; continue
    cnt, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    (rcx, rcy), (rw, rh), ang = cv2.minAreaRect(cnt[0])
    if min(rw, rh) < 2.2 or max(rw, rh) / max(min(rw, rh), 1e-3) > 7: stats['skip'] += 1; continue      # aiguilles des bords du plateau : on oublie
    rect = A / max(rw * rh, 1)
    yy, xx = np.nonzero(m); mpp = float(np.median(MPP[y0 + yy, x0 + xx]))       # mètres par pixel ici
    upm = 1 / (mpp * S)                                                         # unités de plateau par mètre
    boxes = []
    if rect >= .8 or A < 60:
        f = math.sqrt(min(1, rect)); boxes.append((rcx, rcy, rw * f, rh * f, ang))
    else:                                                                       # forme en L, en U… : 2 à 4 corps de bâtiment
        Z = 3; mu = cv2.resize(m.astype(np.float32), None, fx=Z, fy=Z, interpolation=cv2.INTER_LINEAR)
        hh, ww = mu.shape; cxu, cyu = rcx * Z, rcy * Z
        side = int(math.hypot(hh, ww)) + 4
        M = cv2.getRotationMatrix2D((cxu, cyu), ang, 1.); M[0, 2] += side / 2 - cxu; M[1, 2] += side / 2 - cyu
        rot = cv2.warpAffine(mu, M, (side, side), flags=cv2.INTER_LINEAR) > .5
        Mi = cv2.invertAffineTransform(M); left = rot.copy(); tot = rot.sum()
        for _ in range(4):
            a, r0, c0, h2, w2 = max_rect(left)
            if a < max(.12 * tot, 30 * Z * Z / 9): break
            left[r0:r0 + h2, c0:c0 + w2] = False
            ccx, ccy = c0 + w2 / 2, r0 + h2 / 2
            ox, oy = Mi @ np.array([ccx, ccy, 1.])
            boxes.append((ox / Z, oy / Z, w2 / Z, h2 / Z, ang))
            if left.sum() < .15 * tot: break
        if not boxes: f = math.sqrt(rect); boxes.append((rcx, rcy, rw * f, rh * f, ang))
    # ---- quel genre de maison ? (densité du quartier, type cadastral, taille)
    dn, area, typ = p['dn'], p['a'], p['t']; hr = hsh(k)
    if typ == '02': kind = 'annexe'
    elif area > 650: kind = 'grand'
    elif dn > .34: kind = 'ville'
    elif dn > .17: kind = 'faubourg'
    else: kind = 'pavillon' if hsh(k, 3) < .55 else 'quercy'
    if kind == 'ville': floors = 3 + (hr > .7) - (hr < .2); sty = 1 if hsh(k, 5) < .42 else (2 if hsh(k, 6) < .6 else 3); roof = 0; rs = 1 if hsh(k, 7) < .12 else 0; pitch = 52
    elif kind == 'faubourg': floors = 2 + (hr > .78) - (hr < .12); sty = 2 if hr < .55 else 3; roof = 0 if hsh(k, 8) < .55 else 1; rs = 1 if hsh(k, 7) < .12 else 0; pitch = 46
    elif kind == 'quercy': floors = 1 + (hr > .45); sty = 2; roof = 1; rs = 0; pitch = 50
    elif kind == 'pavillon': floors = 1 + (hr > .65); sty = 4; roof = 1 if hsh(k, 9) < .6 else 0; rs = 2; pitch = 30
    elif kind == 'grand': floors = 2 + (hr > .6); sty = 3 if hsh(k, 4) < .7 else 5; roof = 2 if hsh(k, 4) < .55 else 0; rs = 3 if roof == 2 else (1 if hr < .4 else 0); pitch = 25
    else: floors = 1; sty = 5; roof = 0; rs = 3 if hr < .55 else 0; pitch = 24
    storey = 3.0 if kind != 'annexe' else 2.6
    EX = 1.15                                                                   # un poil d'exagération façon maquette
    wallU = floors * storey * upm * EX
    near = nearPath[int(rcy) + y0 if 0 <= int(rcy) + y0 < H else 0, min(max(int(rcx) + x0, 0), W - 1)]
    cap = (1.7 if near else 2.6) * 1000 / 425                                   # en unités : 1,7 mm près du chemin, 2,6 mm ailleurs
    for bi, (bx, by, bw, bd, ba) in enumerate(boxes):
        w, d = bw / S, bd / S                                                   # en unités de plateau
        if min(w, d) < .45: continue
        a = ba
        if w < d: w, d, a = d, w, ba + 90                                       # w = côté long, faîtage dans sa direction
        half = d / 2; roofU = 0 if roof == 2 else half * math.tan(math.radians(pitch)) * (.8 if roof == 1 else 1)
        tot = wallU + roofU
        if tot > cap: s = cap / tot; wallU2, roofU2 = wallU * s, roofU * s
        else: wallU2, roofU2 = wallU, roofU
        wallU2 = max(wallU2, .55)
        parts.append([round((bx + x0) / S * 10), round((by + y0) / S * 10), round(w * 10), round(d * 10), round(a % 180 * 10),
                      round(wallU2 * 100), round(roofU2 * 100), roof, sty, rs, round(storey * upm * EX * 100), k % 997])
        stats['parts'] += 1
    stats['bat'] += 1
    # ---- une tourelle d'escalier sur quelques belles maisons du centre
    if kind == 'ville' and 110 < area < 700 and hsh(k, 12) < .16 and boxes:
        bx, by, bw, bd, ba = boxes[0]; ar = math.radians(ba)
        ox = (bw / 2 * .78) * math.cos(ar) - (bd / 2 * .72) * math.sin(ar); oy = (bw / 2 * .78) * math.sin(ar) + (bd / 2 * .72) * math.cos(ar)
        r = min(bw, bd) / S * .22
        parts.append([round((bx + x0 + ox) / S * 10), round((by + y0 + oy) / S * 10), round(r * 10), round(r * 10), 0,
                      round(min(cap * .85, wallU * 1.25 + .3) * 100), round(r * 2.4 * 100), 3, 2, 1, round(storey * upm * EX * 100), k % 997])
        stats['parts'] += 1
print(stats)
json.dump(parts, open('/home/claude/work/cadastre/parts.json', 'w'), separators=(',', ':'))
# ---- contrôle visuel : les corps de bâtiment dessinés sur le plateau
vis = cv2.cvtColor(im, cv2.COLOR_RGB2BGR) // 2 + 100
col = {0: (60, 90, 200), 1: (90, 140, 90), 2: (200, 200, 220), 3: (80, 80, 160)}
for q in parts:
    cx, cy, w, d, a = q[0] / 10 * S, q[1] / 10 * S, q[2] / 10 * S, q[3] / 10 * S, q[4] / 10
    if q[7] == 3: cv2.circle(vis, (int(cx), int(cy)), max(1, int(w)), (30, 30, 30), -1); continue
    box = cv2.boxPoints(((cx, cy), (w, d), a)).astype(np.int32)
    cv2.fillPoly(vis, [box], (40, 80, 170) if q[9] == 0 else (90, 90, 100) if q[9] == 1 else (60, 120, 230) if q[9] == 2 else (150, 150, 150))
    cv2.polylines(vis, [box], True, (20, 20, 20), 1)
cv2.imwrite('/tmp/parts_vis.jpg', cv2.resize(vis, (1600, 1600), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 85])
z = vis[int(.33 * H):int(.6 * H), int(.15 * W):int(.45 * W)]; cv2.imwrite('/tmp/parts_zoom.jpg', cv2.resize(z, (1300, int(1300 * z.shape[0] / z.shape[1]))), [cv2.IMWRITE_JPEG_QUALITY, 85])
