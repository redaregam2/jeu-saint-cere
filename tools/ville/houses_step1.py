# Étape 1 : carte des bâtiments réels (cadastre) vue sur le plateau, au pixel près (même déformation que le dessin du plateau)
import json, numpy as np, cv2, time
import mesh as M1
from warpmap import inverse_map
from geo import m_of
t0 = time.time()
d = json.load(open('/home/claude/work/cadastre/batiments_tous.json'))
XR, YR = M1.XR2, M1.YR2; RES = .5
RW, RH = int((XR[1] - XR[0]) / RES), int((YR[1] - YR[0]) / RES)
lab = np.zeros((RH, RW), np.int32); props = []
for k, f in enumerate(d['features']):
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    area = 0.
    for poly in polys:
        r = np.array(poly[0]); x, y = m_of(r[:, 0], r[:, 1])
        area += abs(np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1))) / 2
        pts = np.stack([(x - XR[0]) / RES, (YR[1] - y) / RES], -1)
        cv2.fillPoly(lab, [np.round(pts * 4).astype(np.int32)], k + 1, shift=2)
        for hole in poly[1:]:
            h = np.array(hole); hx, hy = m_of(h[:, 0], h[:, 1])
            cv2.fillPoly(lab, [np.round(np.stack([(hx - XR[0]) / RES, (YR[1] - hy) / RES], -1) * 4).astype(np.int32)], 0, shift=2)
    cx, cy = m_of(np.mean([c[0] for poly in polys for c in poly[0]]), np.mean([c[1] for poly in polys for c in poly[0]]))
    props.append({'t': f['properties'].get('type'), 'a': round(area, 1), 'x': round(float(cx), 1), 'y': round(float(cy), 1), 'c': f['properties'].get('commune')})
print('raster réel', lab.shape, round(time.time() - t0, 1), 's')
# densité bâtie autour de chaque point (rayon ~40 m) : vieille ville / faubourg / pavillons
dens = cv2.blur((lab > 0).astype(np.float32), (161, 161))
for k, p in enumerate(props):
    i = int((p['x'] - XR[0]) / RES); j = int((YR[1] - p['y']) / RES)
    p['dn'] = round(float(dens[min(max(j, 0), RH - 1), min(max(i, 0), RW - 1)]), 3)
N = 4096
z = np.load('layout_z_d43.npy'); q, P = M1.positions(z)
X, Y = inverse_map(q, N)
print('carte inverse', round(time.time() - t0, 1), 's')
ok = np.isfinite(X)
i = np.clip(((np.nan_to_num(X) - XR[0]) / RES).astype(np.int32), 0, RW - 1); j = np.clip(((YR[1] - np.nan_to_num(Y)) / RES).astype(np.int32), 0, RH - 1)
L = np.where(ok, lab[j, i], 0).astype(np.int32)
# échelle locale (unités de plateau par mètre) : dérivée de la carte inverse
gx = np.gradient(np.nan_to_num(X), axis=1); gy = np.gradient(np.nan_to_num(Y), axis=0)
np.save('/home/claude/work/cadastre/L4096.npy', L)
np.save('/home/claude/work/cadastre/scale4096.npy', (np.sqrt(np.abs(gx * gy)) + 1e-6).astype(np.float32))     # mètres par pixel
json.dump(props, open('/home/claude/work/cadastre/props.json', 'w'))
print('labels visibles', len(np.unique(L)) - 1, 'sur', len(props), round(time.time() - t0, 1), 's')
