# Chemin jaune en relief pour le plateau v6 : on recalcule les tronçons sur l'image v6 et on ne remplace que ceux qui ont changé.
import json, numpy as np, cv2, sys
from PIL import Image
SRC = '/home/claude/work/cadastre/board_4096_orig6.png'; REL = '/home/claude/work/web3d/public/data/relief.json'
im = np.array(Image.open(SRC).convert('RGB')); H, W = im.shape[:2]; S = W / 1000.0
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
yellow = ((R > 225) & (G > 175) & (G < 230) & (B < 120)).astype(np.uint8) * 255
panel = np.zeros((H, W), np.uint8)
cv2.rectangle(panel, (int(670 * S), int(40 * S)), (int(1000 * S), int(415 * S)), 255, -1)
cv2.rectangle(panel, (0, int(85 * S)), (int(52 * S), int(820 * S)), 255, -1)
road = cv2.morphologyEx(yellow, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
rmask = road.copy(); rmask[cv2.dilate(panel, np.ones((5, 5), np.uint8)) > 0] = 0
rmask = cv2.morphologyEx(rmask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
cnts, hier = cv2.findContours(rmask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
roads = []
hier = hier[0]
for i, c in enumerate(cnts):
    if hier[i][3] != -1 or cv2.contourArea(c) < 400: continue
    poly = [cv2.approxPolyDP(c, 2.2, True).reshape(-1, 2)]
    j = hier[i][2]
    while j != -1:
        if cv2.contourArea(cnts[j]) > 150: poly.append(cv2.approxPolyDP(cnts[j], 2.2, True).reshape(-1, 2))
        j = hier[j][0]
    roads.append([[v for x, y in p for v in (int(round(x / S * 10)), int(round(y / S * 10)))] for p in poly])
rel = json.load(open(REL)); old = rel['r']
key = lambda r: json.dumps(r)
ok = {key(r) for r in old}; nk = {key(r) for r in roads}
gone = [r for r in old if key(r) not in nk]; added = [r for r in roads if key(r) not in ok]
bb = lambda r: (min(r[0][0::2]) / 10, min(r[0][1::2]) / 10, max(r[0][0::2]) / 10, max(r[0][1::2]) / 10)
print('anciens', len(old), 'nouveaux', len(roads), 'retirés', [bb(r) for r in gone], 'ajoutés', [bb(r) for r in added])
if '--write' in sys.argv:
    inz = lambda r: bb(r)[0] > 530 and bb(r)[2] < 640 and bb(r)[1] > 580 and bb(r)[3] < 780
    assert all(inz(r) for r in gone + added), 'un tronçon hors zone a changé'
    rel['r'] = [r for r in old if key(r) in nk] + added
    json.dump(rel, open(REL, 'w'), separators=(',', ':')); print('relief.json : chemin mis à jour')
