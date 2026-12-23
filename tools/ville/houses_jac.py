# Déformation locale du plateau (réel en mètres -> plateau) : échelle et étirement autour de chaque bâtiment visible
import json, numpy as np
import mesh as M1
from warpmap import inverse_map
from scipy import ndimage
N = 4096; S = N / 1000
z = np.load('layout_z_d43.npy'); q, P = M1.positions(z)
X, Y = inverse_map(q, N)
L = np.load('/home/claude/work/cadastre/L4096.npy')
props = json.load(open('/home/claude/work/cadastre/props.json'))
Xn, Yn = np.nan_to_num(X), np.nan_to_num(Y)
dXu, dXv = np.gradient(Xn, axis=1), np.gradient(Xn, axis=0); dYu, dYv = np.gradient(Yn, axis=1), np.gradient(Yn, axis=0)
out = {}
for k0, sl in enumerate(ndimage.find_objects(L)):
    if sl is None: continue
    m = L[sl] == k0 + 1; yy, xx = np.nonzero(m)
    if len(yy) < 6: continue
    j, i = yy + sl[0].start, xx + sl[1].start
    # jacobienne inverse (pixels -> mètres), médiane sur le bâtiment
    A = np.array([[np.median(dXu[j, i]), np.median(dXv[j, i])], [np.median(dYu[j, i]), np.median(dYv[j, i])]])
    if not np.isfinite(A).all() or abs(np.linalg.det(A)) < 1e-9: continue
    F = np.linalg.inv(A) / S                         # mètres -> unités de plateau
    sv = np.linalg.svd(F, compute_uv=False)
    out[k0 + 1] = {'u': float(i.mean() / S), 'v': float(j.mean() / S), 'F': F.round(6).tolist(), 's': float(np.sqrt(abs(np.linalg.det(F)))), 'an': float(sv[0] / sv[1])}
json.dump(out, open('/home/claude/work/cadastre/jac.json', 'w'))
s = np.array([o['s'] for o in out.values()]); an = np.array([o['an'] for o in out.values()])
print(len(out), 'bâtiments ; échelle (unités/m) quantiles', np.percentile(s, [5, 25, 50, 75, 95]).round(3))
print('étirement (rapport des axes) quantiles', np.percentile(an, [50, 75, 90, 95, 99]).round(2), '; > 1,5 :', int((an > 1.5).sum()))
