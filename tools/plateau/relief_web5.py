# Relief du plateau pour la version en ligne : maisons, arbres et chemin en volume.
# Lit l'image du plateau (4096 px = 1000 unités de plan) et sort data/relief.json pour board3d.js.
#   b : bâtiments  [[h, x0, y0, x1, y1, ...], ...]        (h en dixièmes de mm, points en dixièmes d'unité de plan)
#   t : arbres     [[x, y, r, couleur], ...]
#   r : chemin     [[[contour], [trou], ...], ...]
import json, sys, cv2, numpy as np
from PIL import Image

SRC = '/home/claude/work/cadastre/board_4096_orig.webp'
TILES = '/home/claude/work/web3d/public/data/tiles.json'
OUT = '/tmp/relief_web5.json'
DBG = '/tmp/relief_dbg.png'

im = np.array(Image.open(SRC).convert('RGB'))
H, W = im.shape[:2]
S = W / 1000.0                       # pixels par unité de plan
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]

# ---------------------------------------------------------------- zones interdites (rien ne doit gêner les cases et le chemin)
tiles = json.load(open(TILES))
ban = np.zeros((H, W), np.uint8)
for k, v in tiles.items():
    if k.startswith('_'): continue
    pts = (np.array(v['p'], np.float32) * S).astype(np.int32)
    cv2.fillPoly(ban, [pts], 255)
tilemask = ban.copy()
yellow = ((R > 225) & (G > 175) & (G < 230) & (B < 120)).astype(np.uint8) * 255          # le chemin jaune
cream = ((R > 235) & (G > 225) & (B > 195)).astype(np.uint8) * 255                        # étiquettes, rues claires
# panneaux : légende (en haut à droite), bandeau trophées (à gauche), logo
panel = np.zeros_like(ban)
cv2.rectangle(panel, (int(670 * S), int(40 * S)), (int(1000 * S), int(415 * S)), 255, -1)    # logo + « À la carte »
cv2.rectangle(panel, (0, int(85 * S)), (int(52 * S), int(820 * S)), 255, -1)               # bandeau trophées
road = cv2.morphologyEx(yellow, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
# les étiquettes blanches au-dessus des cases (rectangles crème proches d'une case)
lab = cv2.morphologyEx(cream, cv2.MORPH_OPEN, np.ones((9, 9), np.uint8))
lab = cv2.bitwise_and(lab, cv2.dilate(tilemask, np.ones((61, 61), np.uint8)))
hard = cv2.bitwise_or(cv2.bitwise_or(tilemask, road), cv2.bitwise_or(lab, panel))

# ---------------------------------------------------------------- bâtiments : les toits rouges deviennent des pâtés de maisons
bmask = ((R > 160) & (R < 225) & (G > 80) & (G < 135) & (B > 40) & (B < 100) & (R - G > 60)).astype(np.uint8) * 255
bmask = cv2.morphologyEx(bmask, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
bmask[cv2.dilate(hard, np.ones((13, 13), np.uint8)) > 0] = 0
bmask = cv2.erode(bmask, np.ones((3, 3), np.uint8))           # un liseré sombre reste visible autour (le trait du dessin)
cnts, _ = cv2.findContours(bmask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
rng = np.random.default_rng(7)
blds = []
for c in cnts:
    a = cv2.contourArea(c)
    if a < 90: continue                                         # miettes
    eps = 1.6 if a < 2000 else 2.6
    p = cv2.approxPolyDP(c, eps, True).reshape(-1, 2)
    if len(p) < 3: continue
    # hauteur : petites maisons 1,6-2,4 mm, gros îlots du centre plus bas (pour ne pas cacher le jeu)
    mm = (1.7 + rng.random() * .8) if a < 6000 else (1.1 + rng.random() * .5)
    flat = [int(round(mm * 10))]
    for x, y in p: flat += [int(round(x / S * 10)), int(round(y / S * 10))]
    blds.append(flat)

# ---------------------------------------------------------------- forêts : un vrai arbre sur chaque rond dessiné
forest = ((G > 95) & (G < 160) & (R < 118) & (B < 70) & (G - R > 28)).astype(np.uint8) * 255
forest = cv2.morphologyEx(forest, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
forest = cv2.morphologyEx(forest, cv2.MORPH_OPEN, np.ones((25, 25), np.uint8))
dark = ((R < 70) & (G < 70) & (B < 60)).astype(np.uint8) * 255
gray = cv2.GaussianBlur(dark, (5, 5), 0)
circ = cv2.HoughCircles(gray, cv2.HOUGH_GRADIENT, dp=1.2, minDist=28, param1=80, param2=16, minRadius=15, maxRadius=24)
trees = []
banT = cv2.dilate(hard, np.ones((25, 25), np.uint8))
if circ is not None:
    for x, y, r in circ[0]:
        xi, yi = int(x), int(y)
        if not (0 <= xi < W and 0 <= yi < H): continue
        if forest[yi, xi] == 0 or banT[yi, xi]: continue
        col = im[max(0, yi - 4):yi + 5, max(0, xi - 4):xi + 5].reshape(-1, 3).mean(0)
        trees.append([int(round(x / S * 10)), int(round(y / S * 10)), int(round(r / S * 10)), '%02x%02x%02x' % tuple(int(v) for v in col)])

# ---------------------------------------------------------------- le chemin jaune, légèrement surélevé
rmask = road.copy(); rmask[cv2.dilate(panel, np.ones((5, 5), np.uint8)) > 0] = 0
rmask = cv2.morphologyEx(rmask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
cnts, hier = cv2.findContours(rmask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
roads = []
if hier is not None:
    hier = hier[0]
    for i, c in enumerate(cnts):
        if hier[i][3] != -1: continue
        if cv2.contourArea(c) < 400: continue
        poly = [cv2.approxPolyDP(c, 2.2, True).reshape(-1, 2)]
        j = hier[i][2]
        while j != -1:
            if cv2.contourArea(cnts[j]) > 150: poly.append(cv2.approxPolyDP(cnts[j], 2.2, True).reshape(-1, 2))
            j = hier[j][0]
        roads.append([[v for x, y in p for v in (int(round(x / S * 10)), int(round(y / S * 10)))] for p in poly])

json.dump({'b': blds, 't': trees, 'r': roads}, open(OUT, 'w'), separators=(',', ':'))
print('bâtiments', len(blds), 'arbres', len(trees), 'chemins', len(roads), 'poids', round(len(open(OUT).read()) / 1024), 'Ko')

# ---------------------------------------------------------------- image de contrôle
if '--dbg' in sys.argv:
    d = (im * .45).astype(np.uint8)
    for b in blds:
        pts = (np.array(b[1:]).reshape(-1, 2) / 10 * S).astype(np.int32)
        cv2.fillPoly(d, [pts], (255, 120, 60))
    for r in roads:
        for k, p in enumerate(r):
            pts = (np.array(p).reshape(-1, 2) / 10 * S).astype(np.int32)
            cv2.polylines(d, [pts], True, (255, 230, 0) if k == 0 else (255, 0, 255), 3)
    for x, y, r, c in trees:
        cv2.circle(d, (int(x / 10 * S), int(y / 10 * S)), int(r / 10 * S), (60, 255, 60), 2)
    Image.fromarray(d).resize((2048, 2048)).save(DBG)
