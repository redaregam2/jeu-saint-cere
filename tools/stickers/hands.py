# Les mains dessinées à la main : pierre, feuille, ciseaux, bravo. Même style que les visages (contour encre épais, aplats, ombre).
import json, math, sys
INK = '#1c1b3a'; SW = 3.2; SK = '#ffc98b'; SH = '#f2a764'; HI = '#ffe3c2'
class H:
    def __init__(s, sk=None): s.out, s.fill, s.det = [], [], []; s.sk = sk or SK
    def cap(s, x1, y1, x2, y2, w, det=False):
        s.out.append(f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{INK}" stroke-width="{w + 2 * SW}" stroke-linecap="round"/>')
        el = f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{s.sk}" stroke-width="{w}" stroke-linecap="round"/>'
        if det:   # un doigt posé devant : son propre contour fin par-dessus
            s.det.append(f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{INK}" stroke-width="{w + 2 * 2.4}" stroke-linecap="round"/>' + el)
        else: s.fill.append(el)
    def shape(s, d, det=False, fill=None):
        fill = fill or s.sk
        s.out.append(f'<path d="{d}" fill="{INK}" stroke="{INK}" stroke-width="{2 * SW}" stroke-linejoin="round"/>')
        if det: s.det.append(f'<path d="{d}" fill="{fill}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>')
        else: s.fill.append(f'<path d="{d}" fill="{fill}"/>')
    def raw(s, x): s.det.append(x)
    def svg(s, tf=''):
        g = ''.join(s.out) + ''.join(s.fill) + ''.join(s.det)
        return f'<g transform="{tf}">{g}</g>' if tf else g
def wrap(body): return f'<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round" stroke-linecap="round">{body}</svg>'

def palm_hand(sk=None):
    h = H(sk)
    h.cap(20, 30, 9, 21, 9.5)                    # pouce
    h.cap(24.5, 30, 21.5, 9, 8.6)                # index
    h.cap(31.5, 29, 31, 5.5, 8.6)                # majeur
    h.cap(38.5, 30, 40.5, 8.5, 8.6)              # annulaire
    h.cap(44.5, 34, 48.5, 17, 7.6)               # auriculaire
    h.shape('M18 33Q18 27 25 27H42Q49 27 49 34V44Q49 59 33.5 59Q18 59 18 44Z')
    h.raw(f'<path d="M45.5 36V44Q45.5 54 36 56.5Q47 56 48 44V35Z" fill="{SH}"/>')            # ombre côté droit
    h.raw(f'<path d="M23.5 45Q26 50.5 32 51.5" stroke="{SH}" stroke-width="2.4" fill="none"/>')  # pli de la paume
    h.raw(f'<path d="M30.4 9v9M21.7 12.5l1 7" stroke="{HI}" stroke-width="2.4"/>')            # reflets
    return h
def feuille(): return wrap(palm_hand().svg('translate(2.6 3.6) scale(.92)'))

def pierre():
    h = H()
    h.shape('M23 50h18v7Q41 61 37 61H27Q23 61 23 57Z')                            # poignet
    h.shape('M13 30Q13 20 23 20H42Q51 20 51 30V44Q51 55 39 55H25Q13 55 13 44Z')   # poing
    for x in (15, 24, 33, 42):                                                     # les 4 doigts repliés, vus de face
        h.shape(f'M{x} 22Q{x} 15 {x + 4.5} 15Q{x + 9} 15 {x + 9} 22V31Q{x + 9} 35 {x + 4.5} 35Q{x} 35 {x} 31Z', det=True)
    h.raw(f'<path d="M45 24v6" stroke="{HI}" stroke-width="2.2"/><path d="M36 24v6" stroke="{HI}" stroke-width="2.2"/><path d="M27 24v6" stroke="{HI}" stroke-width="2.2"/><path d="M18 24v6" stroke="{HI}" stroke-width="2.2"/>')
    h.cap(14.5, 41, 34, 38.5, 10.5, det=True)                                       # pouce par-dessus
    h.raw(f'<path d="M47 38V44Q47 51 40 52.5Q49 51 49.5 43V36Z" fill="{SH}"/>')
    h.raw(f'<path d="M30 37.5Q33 38 34 39" stroke="{SH}" stroke-width="2" fill="none"/>')
    return wrap(h.svg())

def ciseaux():
    h = H()
    h.cap(25, 32, 15.5, 7.5, 8.8)                                                   # index
    h.cap(33, 31, 42.5, 6.5, 8.8)                                                   # majeur
    h.shape('M17 36Q17 29 24 29H42Q49 29 49 36V45Q49 59 33.5 59Q17 59 17 45Z')
    h.shape('M35 33Q35 27 39.5 27Q44 27 44 33V38Q44 42 39.5 42Q35 42 35 38Z', det=True)   # annulaire replié
    h.shape('M42 36Q42 31 46 31Q50 31 50 36V40Q50 44 46 44Q42 44 42 40Z', det=True)       # auriculaire replié
    h.cap(18.5, 47, 36, 41.5, 9.5, det=True)                                         # pouce qui les tient
    h.raw(f'<path d="M46 47Q45.5 54 37 56.5Q47.5 56 48.5 46Z" fill="{SH}"/>')
    h.raw(f'<path d="M17.8 11.5l3.2 8.5M41 11l-2.6 8" stroke="{HI}" stroke-width="2.4"/>')
    return wrap(h.svg('translate(2.4 3) scale(.93)'))

def bravo():
    l = palm_hand('#f4b476').svg('translate(1 13) rotate(20 22 32) scale(.74)')
    r = palm_hand().svg('translate(63 13) scale(-1 1) rotate(20 22 32) scale(.74)')
    sp = (f'<path d="M32 2v6M22 4l3.5 5.5M42 4l-3.5 5.5" stroke="{INK}" stroke-width="6.4"/>'
          f'<path d="M32 2v6M22 4l3.5 5.5M42 4l-3.5 5.5" stroke="#ffd23f" stroke-width="3"/>')
    return wrap(l + r + sp)

S = json.load(open(sys.argv[1]))
S['pierre'], S['feuille'], S['ciseaux'], S['r-bravo'] = pierre(), feuille(), ciseaux(), bravo()
json.dump(S, open(sys.argv[1], 'w'), ensure_ascii=False)
print('ok')
