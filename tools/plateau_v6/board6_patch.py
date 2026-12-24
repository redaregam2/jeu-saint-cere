# Plateau v6 (en ligne) : on remplace, dans l'image d'origine v5, la zone qui change autour de la case 5 (La Bave posée sur la rivière),
# puis on refait le pavé (comme houses_step3) et on sort les images du jeu. Le reste de l'image ne bouge pas d'un pixel.
#   entrée : /tmp/bave/r5.png et r6.png (rendus 4096 de board5 / board6), cadastre/board_4096_orig.webp
#   sortie : cadastre/board_4096_orig6.png, public/img/board_{4096,2048,1024,512}.webp
import json, numpy as np, cv2, os
from PIL import Image
D = '/home/claude/work/cadastre/'; PUB = '/home/claude/work/web3d/public/'
orig = np.array(Image.open(D + 'board_4096_orig.webp').convert('RGB'))
r5 = np.array(Image.open('/tmp/bave/r5.png').convert('RGB')); r6 = np.array(Image.open('/tmp/bave/r6.png').convert('RGB'))
H, W = orig.shape[:2]; S = W / 1000
# le petit bout de rivière qui apparaît à gauche du bandeau (caché jusqu'ici sous la case) : on le recouvre d'herbe
tiles = json.load(open(PUB + 'data/tiles.json'))
t5 = np.zeros((H, W), np.uint8); cv2.fillPoly(t5, [((np.array(tiles['5']['p']) + [18 if tiles['5']['c'][0] < 580 else 0, 0]) * S).astype(np.int32)], 1)   # la case à sa nouvelle place
fix = r6.copy(); R, G, B = [fix[..., i].astype(np.int16) for i in range(3)]
zone = np.zeros((H, W), bool); zone[int(643 * S):int(672 * S), int(550 * S):int(576 * S)] = True
blue = (B > 150) & (R < 120)
near = cv2.dilate(t5, np.ones((7, 7), np.uint8)) > 0
dark = (R < 90) & (G < 90) & (B < 90)
stub = zone & (blue | (dark & ~near))
stub = cv2.dilate(stub.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
stub &= zone & ~(t5 > 0) & ~(near & dark)
grass = np.median(fix[int(675 * S):int(690 * S), int(525 * S):int(545 * S)].reshape(-1, 3), 0)
fix[stub] = grass.astype(np.uint8)
print('herbe', grass, 'pixels repeints', int(stub.sum()))
# zone qui change : différence des deux rendus, élargie et adoucie
ch = (np.abs(r6.astype(np.int16) - r5.astype(np.int16)).max(2) > 12).astype(np.uint8)
ch = cv2.dilate(ch, np.ones((41, 41), np.uint8))
a = cv2.GaussianBlur(ch.astype(np.float32), (0, 0), 6)[..., None]
new = (orig * (1 - a) + fix * a).round().astype(np.uint8)
Image.fromarray(new).save(D + 'board_4096_orig6.png')
# ---- pavé (identique à houses_step3)
im = new; R, G, B = [im[..., i].astype(np.int16) for i in range(3)]
orange = ((R > 160) & (R < 225) & (G > 80) & (G < 135) & (B > 40) & (B < 100) & (R - G > 60)).astype(np.uint8)
pave = orange > 0
rng = np.random.default_rng(3)
base = np.array([196, 178, 146], np.float32)
noise = cv2.GaussianBlur(rng.normal(0, 1, (H // 4, W // 4)).astype(np.float32), (0, 0), 1.2)
noise = cv2.resize(noise, (W, H), interpolation=cv2.INTER_LINEAR)[..., None] * 7
out = im.astype(np.float32)
out[pave] = np.clip(base + noise[pave], 0, 255)
edge = (cv2.dilate(pave.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0) & ~pave & (R < 110) & (G < 90)
out[edge] = out[edge] * .45 + np.array([150, 132, 104]) * .55
out = out.astype(np.uint8)
img = Image.fromarray(out)
img.save('/tmp/bave/final6.png')
cur = np.array(Image.open(PUB + 'img/board_4096.webp').convert('RGB')).astype(np.int16)
dd = np.abs(out.astype(np.int16) - cur).max(2); m = ch > 0
print('écart hors zone (moy / max p99.99)', dd[~m].mean().round(3), np.percentile(dd[~m], 99.99), '· dans la zone', dd[m].mean().round(2))
if '--write' in os.sys.argv:
    img.save(PUB + 'img/board_4096.webp', quality=88, method=6)
    img.resize((2048, 2048), Image.LANCZOS).save(PUB + 'img/board_2048.webp', quality=88, method=6)
    img.resize((1024, 1024), Image.LANCZOS).save(PUB + 'img/board_1024.webp', quality=80, method=6)
    img.resize((512, 512), Image.LANCZOS).save(PUB + 'img/board_512.webp', quality=80, method=6)
    print('images écrites')
