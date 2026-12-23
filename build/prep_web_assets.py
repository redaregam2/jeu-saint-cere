"""Assets du jeu en ligne : plateau, cartes, plateaux perso, marqueurs, boîte, photos des quiz, données des cartes."""
import json, os, sys, re
import numpy as np
from PIL import Image
sys.path.insert(0, '/home/claude/work/board')
import quiz_v3 as Q, quiz_v3_build as QB, cards_v2 as C2

PUB = '/home/claude/work/web3d/public/'
IMG = PUB + 'img/'
for d in ('cards', 'cards/hd', 'photos', 'ui'): os.makedirs(IMG + d, exist_ok=True)
os.makedirs(PUB + 'data', exist_ok=True)
def webp(im, path, q=82, w=None):
    if w and im.width != w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=q, method=6)

# ---- plateau (format fini, texte des trophées corrigé)
B = Image.open('/home/claude/work/board/out_v3/plateau_print/plateau_RVB_300dpi_format_fini.png').convert('RGB')
for n, q in ((4096, 84), (2048, 84), (1024, 80)):
    webp(B.resize((n, n), Image.LANCZOS), IMG + f'board_{n}.webp', q)

# ---- cartes (210 faces) : SD pour le jeu, HD pour la galerie
CP = '/home/claude/work/web3d/cards_png/'
for f in sorted(os.listdir(CP)):
    im = Image.open(CP + f).convert('RGBA'); k = f[:-4]
    webp(im, IMG + f'cards/{k}.webp', 80, 520)
    webp(im, IMG + f'cards/hd/{k}.webp', 84, 1100)

# ---- plateaux perso, marqueurs, boîte, logos
L = '/home/claude/work/board/livret/img/'
for n in ('reda', 'lucas', 'quentin', 'nathan'):
    webp(Image.open(L + f'pb_{n}.png').convert('RGBA'), IMG + f'ui/pb_{n}.webp', 84, 1400)
for n in ('pleine', 'vide'):
    webp(Image.open(L + f'marker_{n}.png').convert('RGBA'), IMG + f'ui/marker_{n}.webp', 88, 512)
webp(Image.open('/home/claude/work/front/patron/face_finale_2048.png').convert('RGB'), IMG + 'ui/boite.webp', 84, 1024)
webp(Image.open('/home/claude/work/front/diorama/face_7_de_finale.jpg').convert('RGB'), IMG + 'ui/boite_logo.webp', 84, 1200)
webp(Image.open(L + 'logo.png').convert('RGBA'), IMG + 'ui/logo.webp', 90, 900)
webp(Image.open(L + 'aderabi.png').convert('RGBA'), IMG + 'ui/aderabi.webp', 90, 400)
for side in ('village', 'riviere', 'collines', 'cafe'):
    p = f'/home/claude/work/front/patron/tranche_{side}.png'
    if os.path.exists(p): webp(Image.open(p).convert('RGB'), IMG + f'ui/tranche_{side}.webp', 80, 1024)

# ---- données des cartes pour la galerie et le moteur
cards = []
qs = QB.cards()
for c in qs:
    ref = f'Q{c["row"]:03d}'
    e = dict(ref=ref, fam='quizpote' if c['pak'] == 'P' else 'quiz', typ=c['typ'], text=c['text'], ch=c['ch'], ok=c['ok'], ans=c['ans'], pts=c['pts'], pak=c['pak'], theme=c['theme'])
    if c.get('photo'):
        src = np.array(Image.open(c['photo']).convert('RGB'))
        im = Image.fromarray(Q.SP.kodachrome(src)) if hasattr(Q, 'SP') else Image.fromarray(src)
        if max(im.size) > 1800: im.thumbnail((1800, 1800), Image.LANCZOS)
        im.save(IMG + f'photos/{ref}.jpg', quality=86, optimize=False); e['photo'] = True
    cards.append(e)
for k, v in sorted(C2.LTX.items(), key=lambda x: int(x[0])):
    cards.append(dict(ref=f'L{int(k):02d}', fam='lieu', title=v['name'], text=v['vide'] + ' / ' + v['pleine'], case=int(k)))
for k, v in sorted(C2.ETX.items()):
    cards.append(dict(ref=f'E{k:02d}', fam='evenement', title=v[0].title() if v[0].isupper() else v[0], text=v[1], case=k))
for k in sorted(C2.MTX): cards.append(dict(ref=f'M{k}', fam='maison', title='Maison', text='', case=k))
for k in sorted(C2.MIS2): cards.append(dict(ref=f'MI{k}', fam='mission', title='Mission', text='', case=k))
for k in C2.OBJ: cards.append(dict(ref=k, fam='objet', title='Objet', text=''))
for k, n in enumerate(['Reda', 'Lucas', 'Quentin', 'Nathan']): cards.append(dict(ref=f'P{k + 1}', fam='perso', title=n, text=''))
for k in C2.TRO: cards.append(dict(ref=k, fam='trophee', title='Trophée', text=''))
json.dump(cards, open(PUB + 'data/cards.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# ---- positions des cases sur le vrai plateau (espace 0-1000) dans l'ordre du moteur
d = json.load(open('/home/claude/work/board/board4.json'))
pos = {s['n']: (s['x'], s['y']) for s in d['spaces'] if s['n'] is not None}
named = {s['t']: (s['x'], s['y']) for s in d['spaces'] if s['n'] is None}
P = [pos[i] for i in range(60)] + [named['bar'] if False else None] * 0
extra = {}
for s in d['spaces']:
    if s['n'] is None: extra[s['name']] = (s['x'], s['y'])
P += [extra['Saro’s bar'], extra['O’sam Pub'], extra['Cabane des bois'], extra['Contrôle de police']]
box = {b['id']: (b['x'], b['y']) for b in d['boxes']}
json.dump({'pos': [[round(x, 1), round(y, 1)] for x, y in P], 'hosp': box['hosp'], 'comico': box['comico']}, open(PUB + 'data/board.json', 'w'))
print('ok', len(cards), 'cartes,', len(P), 'positions')
