# Lieux importants : contour OpenStreetMap (lat/lon) -> coordonnées du plateau (0..1000)
import json, sys, os, numpy as np
sys.path.insert(0, '/home/claude/work/board'); os.chdir('/home/claude/work/board')
from geo import m_of
from scipy.spatial import cKDTree
C = '/home/claude/work/lieux/XY4096.npz'
if not os.path.exists(C):
    import mesh as M1
    from warpmap import inverse_map
    z = np.load('layout_z_d43.npy'); q, P = M1.positions(z); X, Y = inverse_map(q, 4096); np.savez_compressed(C, X=X.astype(np.float32), Y=Y.astype(np.float32))
d = np.load(C); X, Y = d['X'], d['Y']; N = X.shape[0]; S = N / 1000
ok = np.isfinite(X) & np.isfinite(Y); jj, ii = np.nonzero(ok)
tree = cKDTree(np.stack([X[ok], Y[ok]], -1))
def to_board(lon, lat):
    x, y = m_of(lon, lat); dist, k = tree.query(np.stack([np.atleast_1d(x), np.atleast_1d(y)], -1))
    return ii[k] / S, jj[k] / S, dist
nom = json.load(open('/home/claude/work/lieux/nominatim.json'))
pick = {'eglise': ('eglise', 'place_of_worship'), 'recollets': ('recollets', 'place_of_worship'), 'halle': ('halle', 'marketplace'), 'mairie': ('mairie', 'townhall'),
        'piscine': ('piscine', 'sports_centre'), 'stade': ('stade', 'pitch'), 'tuileries': ('stade', 'sports_centre'), 'lycee': ('lycee', 'school'), 'college': ('college', 'school'),
        'gymnase': ('gymnase', 'sports_centre'), 'tennis': ('tennis', 'sports_centre'), 'mercadial': ('mercadial', 'square')}
out = {}
for k, (q, typ) in pick.items():
    cands = [x for x in nom.get(q, []) if x.get('type') == typ]
    if not cands: print(k, 'introuvable'); continue
    x = cands[0]; g = x['geojson']
    if g['type'] == 'Polygon': ring = np.array(g['coordinates'][0])
    elif g['type'] == 'MultiPolygon': ring = np.array(max(g['coordinates'], key=lambda p: len(p[0]))[0])
    else: ring = np.array([[float(x['lon']), float(x['lat'])]])
    u, v, dist = to_board(ring[:, 0], ring[:, 1])
    mx, my = m_of(ring[:, 0], ring[:, 1])
    out[k] = {'name': x['name'], 'ring': np.stack([u, v], -1).round(2).tolist(), 'ringm': np.stack([mx, my], -1).round(2).tolist(), 'c': [float(u.mean()), float(v.mean())], 'miss_m': float(dist.max())}
    print(f"{k:10s} {x['name'][:28]:28s} centre plateau ({u.mean():6.1f},{v.mean():6.1f}) taille plateau {np.ptp(u):5.1f}x{np.ptp(v):5.1f} réel {np.ptp(mx):5.0f}x{np.ptp(my):5.0f} m  écart {dist.max():.0f} m")
json.dump(out, open('/home/claude/work/lieux/lieux.json', 'w'))
