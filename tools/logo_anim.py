"""Découpe le logo « Tous chez Maury ! » (SVG du sticker) en calques animables : les 3 traits de vitesse, chaque lettre de
MAURY!, et « Tous chez ». Écrit src/logo_anim.svg (inséré dans l'intro de partie)."""
import re
from svgpathtools import parse_path
SRC = '/home/claude/work/board/logo/logo_vitesse_sticker.svg'
s = open(SRC).read()
vb = re.search(r'viewBox="([^"]+)"', s).group(1)
els = re.findall(r'<path\b([^>]*)/>', s)
def attrs(a): return dict(re.findall(r'([a-z-]+)="([^"]*)"', a))
P = [attrs(a) for a in els]
def subpaths(d):
    parts = re.split(r'(?=M)', d.strip()); return [p for p in parts if p.strip()]
def bbox(d):
    try:
        x0, x1, y0, y1 = parse_path(d).bbox(); return x0, y0, x1, y1
    except Exception: return None
# les lettres de MAURY! : les contours du visage rouge (chemin 19), les trous (A, R) rangés dans leur lettre
face = P[19]['d']; sps = subpaths(face); boxes = [bbox(p) for p in sps]
order = sorted(range(len(sps)), key=lambda i: -((boxes[i][2] - boxes[i][0]) * (boxes[i][3] - boxes[i][1])))
outer = []
for i in order:
    b = boxes[i]; host = next((o for o in outer if boxes[o[0]][0] - 1 <= b[0] and b[2] <= boxes[o[0]][2] + 1 and boxes[o[0]][1] - 1 <= b[1] and b[3] <= boxes[o[0]][3] + 1), None)
    if host: host.append(i)
    else: outer.append([i])
outer.sort(key=lambda g: boxes[g[0]][0])
# le « ! » : la barre et le point ensemble
merged = []
for g in outer:
    if merged and boxes[g[0]][1] > boxes[merged[-1][0]][3] - 25: merged[-1] += g      # le point sous la barre du « ! »
    else: merged.append(g)
letters = merged
print('lettres :', len(letters), [round(boxes[g[0]][0]) for g in letters])
rnd = lambda d: re.sub(r'-?\d+\.\d+', lambda m: f'{float(m.group()):.1f}'.rstrip('0').rstrip('.'), d)
def piece(pidx, members):            # la même lettre dans un autre calque (mêmes sous-chemins, même ordre)
    sp = subpaths(P[pidx]['d']); assert len(sp) == len(sps), (pidx, len(sp), len(sps))
    return ''.join(sp[i] for i in members)
def use(pidx, ref):                  # un calque = la forme commune, avec la couleur et le décalage de ce calque
    a = {k: v for k, v in P[pidx].items() if k != 'd'}
    return f'<use href="#{ref}" ' + ' '.join(f'{k}="{v}"' for k, v in a.items()) + '/>'
defs, cream, color = [], [], []
for i in range(3):                    # les traits de vitesse
    defs.append(f'<path id="lgL{i}" d="{rnd(P[i]["d"])}"/>')
    cream.append(f'<g class="lg-ln" style="--i:{i}">{use(i, f"lgL{i}")}</g>')
    color.append(f'<g class="lg-ln" style="--i:{i}">{use(11 + i, f"lgL{i}")}</g>')
for k, g in enumerate(letters):
    for j in list(range(3, 9)) + list(range(14, 20)): assert piece(j, g) == piece(19, g), 'les calques doivent avoir la même forme'
    defs.append(f'<path id="lgM{k}" d="{rnd(piece(19, g))}"/>')
    cream.append(f'<g class="lg-lt" style="--i:{k}">' + ''.join(use(j, f'lgM{k}') for j in range(3, 9)) + '</g>')
    color.append(f'<g class="lg-lt" style="--i:{k}">' + ''.join(use(j, f'lgM{k}') for j in range(14, 20)) + '</g>')
assert P[9]['d'] == P[10]['d'] == P[20]['d'] == P[21]['d']
defs.append(f'<path id="lgT" d="{rnd(P[21]["d"])}"/>')
cream.append('<g class="lg-tc">' + use(9, 'lgT') + use(10, 'lgT') + '</g>')
color.append('<g class="lg-tc">' + use(20, 'lgT') + use(21, 'lgT') + '</g>')
x0, y0, w, h = map(float, vb.split())
tb = bbox(P[21]['d'])
fb = [bbox(sp) for sp in sps]; mx0 = min(b[0] for b in fb); my0 = min(b[1] for b in fb); mx1 = max(b[2] for b in fb); my1 = max(b[3] for b in fb)
star = lambda x, y, r, i: f'<path class="lg-st" style="--i:{i}" transform="translate({x:.0f} {y:.0f})" d="M0 {-r}C{r*.12:.1f} {-r*.12:.1f} {r*.12:.1f} {-r*.12:.1f} {r} 0C{r*.12:.1f} {r*.12:.1f} {r*.12:.1f} {r*.12:.1f} 0 {r}C{-r*.12:.1f} {r*.12:.1f} {-r*.12:.1f} {r*.12:.1f} {-r} 0C{-r*.12:.1f} {-r*.12:.1f} {-r*.12:.1f} {-r*.12:.1f} 0 {-r}Z" fill="#fff8d0"/>'
import math
cx, cy, R = x0 + w / 2, y0 + h / 2 + 10, 620
def ray(k, n=18):
    a0 = 2 * math.pi * k / n; d = math.pi / n * .55
    return f'M0 0L{R*math.cos(a0-d):.0f} {R*math.sin(a0-d):.0f}L{R*math.cos(a0+d):.0f} {R*math.sin(a0+d):.0f}Z'
rays = f'<path d="{"".join(ray(k) for k in range(18))}" fill="url(#lgRay)"/>'
svg = f'''<svg class="lg" xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" aria-label="Tous chez Maury !" role="img">
<defs>{"".join(defs)}<clipPath id="lgWipe"><rect class="lg-wipe" x="{tb[0] - 40:.0f}" y="{tb[1] - 40:.0f}" width="{tb[2] - tb[0] + 80:.0f}" height="{tb[3] - tb[1] + 80:.0f}"/></clipPath>
<clipPath id="lgFace"><path d="{rnd(face)}"/></clipPath>
<radialGradient id="lgRay" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="{R}"><stop offset=".15" stop-color="#fff1c4" stop-opacity=".2"/><stop offset="1" stop-color="#fff1c4" stop-opacity="0"/></radialGradient><linearGradient id="lgShine" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
<g class="lg-all"><g class="lg-burst" transform="translate({cx:.0f} {cy:.0f})"><g class="lg-spin">{rays}</g></g><g class="lg-cream">{"".join(cream[:3])}{"".join(cream[3:-1])}<g clip-path="url(#lgWipe)">{cream[-1]}</g></g>
<g class="lg-color">{"".join(color[:3])}{"".join(color[3:-1])}<g clip-path="url(#lgWipe)">{color[-1]}</g></g>
<g clip-path="url(#lgFace)"><rect class="lg-shine" x="{mx0 - 160:.0f}" y="{my0 - 40:.0f}" width="120" height="{my1 - my0 + 80:.0f}" fill="url(#lgShine)" transform="skewX(-18)"/></g>
{star(mx1 + 10, my0 + 8, 34, 0)}{star(tb[0] - 30, tb[1] + 30, 24, 1)}{star(mx0 + 60, my1 + 26, 20, 2)}</g></svg>'''
open('/home/claude/work/web3d/src/logo_anim.svg', 'w').write(svg)
print('écrit', len(svg), 'octets ; lettres en x :', [round(fb[g[0]][0]) for g in letters], 'tous chez', [round(v) for v in tb])
