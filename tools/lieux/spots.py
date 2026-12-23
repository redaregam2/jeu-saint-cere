# Trouve, pour chaque lieu important, une place libre collée à sa case (hors chemin, cases, étiquettes, rivière)
import json, math, numpy as np, cv2
from PIL import Image
SRC = '/home/claude/work/cadastre/board_4096_orig.webp'; TILES = '/home/claude/work/web3d/public/data/tiles.json'
im = np.array(Image.open(SRC).convert('RGB')); H, W = im.shape[:2]; S = W / 1000.0
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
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
pv = np.array(Image.open('/home/claude/work/web3d/public/img/board_4096.webp').convert('RGB')).astype(np.int16)
orange = ((pv[..., 0] > 215) & (pv[..., 1] > 112) & (pv[..., 1] < 165) & (pv[..., 2] < 70)).astype(np.uint8) * 255
orange = cv2.morphologyEx(orange, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
hard = cv2.bitwise_or(hard, orange)
block = ((cv2.dilate(hard, np.ones((13, 13), np.uint8)) > 0) | (cv2.dilate(water, np.ones((9, 9), np.uint8)) > 0)).astype(np.uint8)
blk = cv2.resize(block, (1000, 1000), interpolation=cv2.INTER_AREA) > 0          # 1 px = 1 unité de plateau (un seul pixel bloqué suffit)
np.save('/home/claude/work/lieux/block1000.npy', blk)
L = json.load(open('lieux.json'))
# lieu -> (case, empreinte w x d en unités, lieu réel)
WANT = {'eglise': (56, 30, 20, 'eglise'), 'halle': (35, 17, 13, 'halle'), 'mairie': (33, 27, 12, 'mairie'), 'piscine': (3, 32, 18, 'piscine'),
        'tennis': (2, 21, 19, 'tennis'), 'stade': (53, 46, 30, 'stade'), 'vgym': (1, 24, 17, 'gymnase'), 'ngym': (22, 26, 18, 'tuileries'),
        'lycee': (12, 28, 16, 'lycee'), 'college': (0, 28, 16, 'college'), 'shopi': (49, 16, 11, None), 'spar': (9, 15, 10, None)}
out = {}
for name, (ti, w, d, real) in WANT.items():
    t = tiles[str(ti)]; tc = np.array(t['c']); rc = np.array(L[real]['c']) if real and real in L else tc
    tm = np.zeros((1000, 1000), np.uint8); cv2.fillPoly(tm, [np.array(t['p'], np.int32)], 1)
    dt = cv2.distanceTransform(1 - tm, cv2.DIST_L2, 5)                  # distance au bord de la case
    best = None
    for cy in range(int(tc[1]) - 90, int(tc[1]) + 91, 2):
        for cx in range(int(tc[0]) - 90, int(tc[0]) + 91, 2):
            if not (0 <= cx < 1000 and 0 <= cy < 1000): continue
            for ang in (0, 30, 60, 90, 120, 150):
                box = cv2.boxPoints(((cx, cy), (w + 2, d + 2), ang)).astype(np.int32)
                if box.min() < 0 or box.max() >= 1000: continue
                m = np.zeros((1000, 1000), np.uint8); x0, y0 = box.min(0); x1, y1 = box.max(0) + 1
                sub = np.zeros((y1 - y0, x1 - x0), np.uint8); cv2.fillPoly(sub, [box - [x0, y0]], 1)
                if (sub.astype(bool) & blk[y0:y1, x0:x1]).any(): continue
                gap = (dt[y0:y1, x0:x1][sub > 0]).min()                    # écart entre le lieu et sa case
                score = gap * 1.0 + .25 * np.hypot(*(np.array([cx, cy]) - rc))
                if best is None or score < best[0]: best = (score, cx, cy, ang, float(gap))
    out[name] = {'tile': ti, 'w': w, 'd': d, 'at': None if best is None else [best[1], best[2], best[3]], 'gap': None if best is None else round(best[4], 1)}
    print(name, out[name])
json.dump(out, open('spots.json', 'w'))
