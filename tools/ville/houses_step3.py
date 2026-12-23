# Étape 3 : sol pavé sous les nouvelles maisons (fini les grands aplats orange entre elles), et relief.json mis à jour
import json, numpy as np, cv2
from PIL import Image
D = '/home/claude/work/cadastre/'; PUB = '/home/claude/work/web3d/public/'
parts = json.load(open(D + 'parts.json'))
im = np.array(Image.open(D + 'board_4096_orig.webp').convert('RGB')); H, W = im.shape[:2]; S = W / 1000
R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
orange = ((R > 160) & (R < 225) & (G > 80) & (G < 135) & (B > 40) & (B < 100) & (R - G > 60)).astype(np.uint8)
foot = np.zeros((H, W), np.uint8)
for q in parts:
    cx, cy, w, d, a = q[0] / 10 * S, q[1] / 10 * S, q[2] / 10 * S, q[3] / 10 * S, q[4] / 10
    if q[7] == 3: cv2.circle(foot, (int(cx), int(cy)), max(1, int(w)), 255, -1); continue
    cv2.fillPoly(foot, [cv2.boxPoints(((cx, cy), (w + 2, d + 2), a)).astype(np.int32)], 255)
zone = cv2.dilate(foot, np.ones((25, 25), np.uint8)) > 0                      # autour des maisons : ruelles, cours
n, cc, st, _ = cv2.connectedComponentsWithStats(orange)
keep = np.zeros(n, bool); hit = np.bincount(cc[zone & (orange > 0)].ravel(), minlength=n); keep[hit > 0] = True; keep[0] = False
pave = orange > 0                                                             # tous les toits dessinés (déformés par le plateau) deviennent du pavé : seules les vraies maisons 3D restent
rng = np.random.default_rng(3)
base = np.array([196, 178, 146], np.float32)
noise = cv2.GaussianBlur(rng.normal(0, 1, (H // 4, W // 4)).astype(np.float32), (0, 0), 1.2)
noise = cv2.resize(noise, (W, H), interpolation=cv2.INTER_LINEAR)[..., None] * 7
out = im.astype(np.float32)
out[pave] = np.clip(base + noise[pave], 0, 255)
# le trait sombre du dessin autour des îlots s'adoucit un peu (bordure de trottoir)
edge = (cv2.dilate(pave.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & ~pave & (R < 110) & (G < 90)
out[edge] = out[edge] * .45 + np.array([150, 132, 104]) * .55
out = out.astype(np.uint8)
print('pixels pavés', int(pave.sum()), 'orange restant', int((orange > 0).sum() - pave.sum()))
img = Image.fromarray(out)
img.save(PUB + 'img/board_4096.webp', quality=88, method=6)
img.resize((2048, 2048), Image.LANCZOS).save(PUB + 'img/board_2048.webp', quality=88, method=6)
img.resize((512, 512), Image.LANCZOS).save(PUB + 'img/board_512.webp', quality=80, method=6)
rel = json.load(open(D + 'relief_orig.json'))
rel['b'] = []; rel['h'] = parts
json.dump(rel, open(PUB + 'data/relief.json', 'w'), separators=(',', ':'))
cv2.imwrite('/tmp/pave_zoom.jpg', cv2.cvtColor(out[int(.33 * H):int(.6 * H), int(.15 * W):int(.45 * W)], cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 80])
