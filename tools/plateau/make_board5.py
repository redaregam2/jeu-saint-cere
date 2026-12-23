# Plateau v5 (en ligne) : les bâtiments 3D à leur vraie place.
#  - Café Maury : la grande ardoise d'arrivée devient une case normale ; République glisse ; le café prend la place de l'ardoise.
#  - Mairie : la case glisse vers la droite, la mairie se pose là où était la case.
#  - Vieux gymnase : la case et le départ descendent un peu, le gymnase prend le coin.
import json, copy, os, sys
os.environ['BOARD_OVERRIDE'] = '/home/claude/work/board/board4.json'
B = json.load(open('/home/claude/work/board/board4.json')); SP = {s['id']: s for s in B['spaces']}
MOVE = {'58': (442, 546), '59': (391, 574), '33': (520, 512), '1': (749, 684.3), '0': (727.7, 785.7)}
for k, (x, y) in MOVE.items(): SP[k]['x'], SP[k]['y'] = x, y
s = SP['59']; s['cw'], s['ch'] = 36.0, 50.0
s['face'] = {'kind': 'info', 'title': 'ARRIVÉE', 'items': [{'t': 'icon', 'i': 'pleine'}]}; s['name'] = 'Maury'
json.dump(B, open('/home/claude/work/board/board5.json', 'w'), ensure_ascii=False, indent=0)
# encombrement réel des cases redimensionnées (carte + bandeau + pastilles), pour que le chemin s'arrête à leur bord
os.environ['BOARD_OVERRIDE'] = '/home/claude/work/board/board5.json'
sys.path.insert(0, '/home/claude/work/board')
import v4_vintage as V
B = json.load(open('/home/claude/work/board/board5.json')); SP = {s['id']: s for s in B['spaces']}
for k in ('59',):
    _, g = V.tile(SP[k]); x0, y0, x1, y1 = g['all'].bounds
    print(k, 'avant', round(SP[k]['w'], 1), round(SP[k]['h'], 1), '→', round(x1 - x0, 1), round(y1 - y0, 1), 'centre décalé', round((x0 + x1) / 2 - SP[k]['x'], 1), round((y0 + y1) / 2 - SP[k]['y'], 1))
    SP[k]['w'], SP[k]['h'] = x1 - x0, y1 - y0
json.dump(B, open('/home/claude/work/board/board5.json', 'w'), ensure_ascii=False, indent=0)
