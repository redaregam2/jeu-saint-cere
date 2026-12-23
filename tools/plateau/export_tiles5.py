# contour de chaque case du plateau (carte + bandeau + pastilles), pour la version en ligne en relief
import json, sys
sys.argv = ['x']
import os; os.environ['BOARD_OVERRIDE'] = '/home/claude/work/board/board5.json'
import v4_vintage as V
from shapely.geometry import Polygon, MultiPolygon
b = json.load(open('/home/claude/work/board/board5.json'))
IDX = {'saro': 60, 'osam': 61, 'cabane': 62, 'police': 63}
out = {}
for s in b['spaces'] + b['boxes']:
    _, g = V.tile(s)
    geo = g['all'].buffer(.6).buffer(-.6).simplify(.25)
    if isinstance(geo, MultiPolygon): geo = max(geo.geoms, key=lambda p: p.area)
    key = s['id'] if s['id'] in ('hosp', 'comico') else str(IDX.get(s['id'], s['id']))
    out[key] = dict(p=[[round(x, 1), round(y, 1)] for x, y in list(geo.exterior.coords)[:-1]], c=[s['x'], s['y']], cw=s['cw'], ch=s['ch'], k=s['kind'])
json.dump(out, open('/home/claude/work/web3d/public/data/tiles.json', 'w'), separators=(',', ':'))
print(len(out), 'cases', sum(len(v['p']) for v in out.values()), 'points')
