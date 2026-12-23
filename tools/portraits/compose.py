# Portrait façon cartes du jeu : la personne détourée sur un fond de rayons à sa couleur
import cv2, numpy as np, json, math
from PIL import Image
COL = {'Flo': '#14a3a8', 'Paul': '#9a5b2e', 'Momo': '#7d4cc9', 'Lucas M.': '#2a3f8f', 'Lilian': '#c99a14', 'Kilian': '#3a3a42', 'Isma': '#e0559a'}
EXTRA = {'Lucas M.': [(.89, .5, 1., .7), (.88, .7, 1., .84)], 'Isma': [(0, 0, .2, .62)]}
FACE = {}     # photos très serrées : on zoome un peu pour que le buste remplisse le bas
N = 576                                                     # on dessine grand, puis on réduit
casc = cv2.CascadeClassifier('haar_face.xml')
def burst(hexc):
    c = np.array([int(hexc[i:i + 2], 16) for i in (1, 3, 5)], np.float32)
    y, x = np.mgrid[0:N, 0:N].astype(np.float32); cx = cy = N / 2
    a = np.arctan2(y - cy, x - cx); rr = np.hypot(x - cx, y - cy) / (N / 2)
    ray = (np.floor((a + math.pi) / (2 * math.pi) * 36) % 2)[..., None]          # 18 rayons clairs, 18 foncés (comme sur les cartes)
    col = c * (1 - .16 * ray)
    col = col * (1.08 - .16 * np.clip(rr, 0, 1))[..., None]                       # un peu plus clair au centre
    return np.clip(col, 0, 255)
out = {}
for n, hexc in COL.items():
    cut = Image.open(f'cut/{n}.png').convert('RGBA'); A = np.array(cut).astype(np.float32)
    rgb, al = A[..., :3], A[..., 3:] / 255
    # à côté de la tête (au-dessus des épaules), rien d'autre que la personne : on efface ce qui traîne (voisin, filet, coussin…)
    g0 = cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY); f0 = casc.detectMultiScale(g0, 1.1, 6, minSize=(60, 60))
    if len(f0):
        fx0, fy0, fw0, fh0 = max(f0, key=lambda bb: bb[2] * bb[3]); cxf = fx0 + fw0 / 2
        yy, xx = np.mgrid[0:al.shape[0], 0:al.shape[1]].astype(np.float32)
        side = (yy < fy0 + fh0 * .95) & (np.abs(xx - cxf) > fw0 * .8)
        al = al * (1 - cv2.GaussianBlur(side.astype(np.float32), (0, 0), fw0 * .03))[..., None]
    H0, W0 = al.shape[:2]
    if n in EXTRA:                                                 # retouches à la main sur une ou deux photos (gomme aux bords doux)
        er = np.zeros((H0, W0), np.float32)
        for (x0, y0, x1, y1) in EXTRA[n]: er[int(y0 * H0):int(y1 * H0), int(x0 * W0):int(x1 * W0)] = 1
        al = al * (1 - cv2.GaussianBlur(er, (0, 0), W0 * .015))[..., None]
    # là où la photo s'arrête (bords gauche, droit, bas), le buste s'efface en douceur au lieu d'un trait net
    yy2, xx2 = np.mgrid[0:H0, 0:W0].astype(np.float32); bw_ = W0 * .07
    edge = np.clip(xx2 / bw_, 0, 1) * np.clip((W0 - 1 - xx2) / bw_, 0, 1) * np.clip((H0 - 1 - yy2) / (H0 * .06), 0, 1)
    al = al * edge[..., None]
    # on ne garde que la personne principale (pas un bout de voisin ou de coussin à côté)
    k = max(5, int(min(al.shape[:2]) * .018)) | 1                     # on coupe les fils fins qui relient la personne à un voisin
    core = cv2.morphologyEx((al[..., 0] > .6).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k)))
    nlab, lab, st, _ = cv2.connectedComponentsWithStats(core)
    if nlab > 1:
        main = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
        keep = cv2.GaussianBlur(cv2.dilate((lab == main).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * k + 1, 2 * k + 1))).astype(np.float32), (0, 0), k * .4)
        al = al * keep[..., None]
    g = cv2.cvtColor(rgb.astype(np.uint8), cv2.COLOR_RGB2GRAY)
    f = casc.detectMultiScale(g, 1.1, 6, minSize=(60, 60))
    if len(f) == 0: print('pas de visage', n); continue
    fx, fy, fw, fh = max(f, key=lambda b: b[2] * b[3])
    fz, fyc = FACE.get(n, (.40, .48))                                              # le visage occupe ~40 % du cercle, comme sur les cartes
    s = (fz * N) / fh
    # le buste doit descendre jusqu'en bas du cercle (comme sur les cartes) : si la photo est trop courte, on zoome un peu
    s = max(s, N * (1.03 - fyc) / max(1, A.shape[0] * .97 - (fy + fh / 2)))
    tx, ty = N * .5 - (fx + fw / 2) * s, N * fyc - (fy + fh / 2) * s
    M = np.float32([[s, 0, tx], [0, s, ty]])
    prgb = cv2.warpAffine(rgb, M, (N, N), flags=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    pal = cv2.warpAffine(al, M, (N, N), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)[..., None]
    # si la photo s'arrête avant le bas du cercle, on prolonge le buste (la photo est souvent coupée au niveau des épaules)
    bot = int(min(N, (A.shape[0]) * s + ty))
    if bot < N:                                              # la photo s'arrête avant le bas : le buste se fond doucement dans le fond
        ramp = np.clip((bot - 2 - np.arange(N, dtype=np.float32)) / (N * .1), 0, 1)[:, None, None]
        pal = pal * ramp
    bg = burst(hexc)
    img = prgb * pal + bg * (1 - pal)
    # une fine ombre derrière la personne, pour la détacher du fond
    sh = cv2.GaussianBlur(pal, (0, 0), N * .012)[..., None] if pal.ndim == 2 else cv2.GaussianBlur(pal[..., 0], (0, 0), N * .012)[..., None]
    img = np.where(pal > .5, img, img * (1 - .25 * np.clip(sh - pal, 0, 1)))
    small = cv2.resize(np.clip(img, 0, 255).astype(np.uint8), (192, 192), interpolation=cv2.INTER_AREA)
    Image.fromarray(small).save(f'out_{n}.jpg', quality=86)
    out[n] = f'out_{n}.jpg'; print(n, 'visage', fw, fh, 'échelle', round(s, 2))
sheet = Image.new('RGB', (7 * 200, 200), 'white')
for i, n in enumerate(COL):
    if n in out: sheet.paste(Image.open(out[n]).resize((196, 196)), (i * 200, 2))
sheet.save('/tmp/faces/ultra_new.png')
