# détourage : on enlève seulement le fond relié au bord de l'image (le blanc à l'intérieur du produit reste)
import sys, json
import numpy as np, cv2
from PIL import Image
SRC = '/mnt/user-data/uploads/'
L = [("curly","2045b174-image.webp",None),("3d","747e455a-image.jpg",14),("limonade","c0737723-image.jpg",7),("sucettes","8688690c-image.png",14),
     ("tetes","617cbdf9-image.jpg",14),("croco","16557911-image.webp",None),("hubba","aab0eefa-image.png",None),("gaufcacao","33ab4540-image.jpg",14),
     ("gaufvanille","da121e46-image.webp",14),("barqfraise","a6c2dcd3-image.png",14),("barqchoco","e8d819ee-image.jpg",14),("oeufs","2a8ad9fe-image.png",14),
     ("icetea","30c5bbb3-image.webp",14),("coca","eda6108f-image.webp",None),("crevette","b67fdeba-image.jpg",30),("bubblizz","a8e5a2ac-image.png",14)]
only = sys.argv[1:]
for key, f, tol in L:
    if only and key not in only: continue
    im = Image.open(SRC + f).convert('RGBA'); a = np.array(im)
    if tol is not None:
        rgb = a[..., :3].astype(np.int16)
        bg = np.median(np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]]), axis=0)
        d = np.abs(rgb - bg).max(axis=2)
        near = (d <= tol).astype(np.uint8)
        n, lab = cv2.connectedComponents(near, connectivity=4)
        border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
        bgm = np.isin(lab, list(border))
        fg = (~bgm).astype(np.uint8) * 255
        fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))          # poussières
        fg = cv2.erode(fg, np.ones((3, 3), np.uint8), 1)                                # pas de liseré blanc
        alpha = cv2.GaussianBlur(fg, (0, 0), .8)
        a[..., 3] = np.minimum(a[..., 3], alpha)
    ys, xs = np.where(a[..., 3] > 12)
    a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    out = Image.fromarray(a); s = 300 / max(out.size)
    if s < 1: out = out.resize((round(out.width * s), round(out.height * s)), Image.LANCZOS)
    out.save(f'/tmp/courses_out/{key}.png')
    print(key, out.size)
