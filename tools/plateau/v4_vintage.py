# Plateau v4 — la case est une carte : dos du paquet à piocher (variante A) ou dos avec le dessin du lieu (variante B).
# Nom sur un bandeau penché à cheval sur le haut de la carte, numéro en pastille dans le coin. Contrôles géométriques avec shapely.
import os, sys, json, math, asyncio
os.environ['BOARD'] = os.environ.get('BOARD_OVERRIDE', '/home/claude/work/board/board4.json')
os.environ['VEC'] = '/home/claude/work/board/vec_board_d4.json'
os.environ['RELIEF'] = '/home/claude/work/board/relief_d4.npy'
VARIANT = os.environ.get('VARIANT', 'A'); os.environ['VARIANT'] = 'A'
import v3_vintage as V3
V = V3.V
from v2common import ALL, B, SP, path_d, contrast
import card4 as K4, tilekit as TK
from shapely.geometry import Polygon, Point, LineString, box
from shapely.ops import unary_union
INK, CREAM = V.INK, V.CREAM
T = V.T
DCOL = {k: v[0] for k, v in V3.DECKS.items()}
_uid = [0]
def back_face(deck, x, y, w, h, pic=None, clear=None):
    """dos de carte pleine taille ; si pic, le dessin du lieu remplace l'emblème du paquet dans l'ovale"""
    col, emb, _ = V3.DECKS[deck]; _uid[0] += 1; cid = f'bf{_uid[0]}'; cx = x + w / 2; rx = w * .11
    ry_ = w * (.42 if pic else .33); cy = y + h * .58 if clear is None else min(max(y + h * .58, clear + ry_ + 1.5), y + h - ry_ - 3.5)
    R = h * 1.2; rays = ''.join(f'<path d="M{cx:.2f} {cy:.2f}L{cx + R * math.cos(math.radians(a)):.2f} {cy + R * math.sin(math.radians(a)):.2f}L{cx + R * math.cos(math.radians(a + 11.25)):.2f} {cy + R * math.sin(math.radians(a + 11.25)):.2f}Z"/>' for a in range(0, 360, 22))
    o = (f'<rect x="{x + 2:.2f}" y="{y + 2.6:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{rx:.2f}" fill="#2a1d10" opacity=".55"/>'
         f'<clipPath id="{cid}"><rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{rx:.2f}"/></clipPath>'
         f'<g clip-path="url(#{cid})"><rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{col}"/><g fill="{V3.darker(col, .82)}">{rays}</g></g>'
         f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="{rx:.2f}" fill="none" stroke="{INK}" stroke-width="2"/>'
         f'<rect x="{x + 3:.2f}" y="{y + 3:.2f}" width="{w - 6:.2f}" height="{h - 6:.2f}" rx="{rx * .6:.2f}" fill="none" stroke="{CREAM}" stroke-width=".8" opacity=".9"/>')
    if pic:
        orx, ory = w * .42, w * .42; o += f'<ellipse cx="{cx:.2f}" cy="{cy:.2f}" rx="{orx:.2f}" ry="{ory:.2f}" fill="{CREAM}" stroke="{INK}" stroke-width="1.2"/>'
        e = w * .58; o += V3.icon('pic:' + pic, cx - e / 2, cy - e / 2, e)
    else:
        o += f'<ellipse cx="{cx:.2f}" cy="{cy:.2f}" rx="{w * .38:.2f}" ry="{w * .33:.2f}" fill="{CREAM}" stroke="{INK}" stroke-width="1.2"/>'
        e = w * .46
        if emb == 'excl': o += T('!', cx, cy + e * .36, e * 1.05, col, 'toon', 'middle', f'stroke="{INK}" stroke-width=".8" paint-order="stroke"')
        else: o += V3.icon(emb, cx - e / 2, cy - e / 2, e)
    return o
OVER = []
def info_face(s, x, y, w, h, clear=None):
    col = V.vc(s['col']); f = s['face']; o = []
    o.append(f'<rect x="{x + 2:.2f}" y="{y + 2.6:.2f}" width="{w:.2f}" height="{h:.2f}" rx="4" fill="#2a1d10" opacity=".55"/><rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" rx="4" fill="{col}" stroke="{INK}" stroke-width="2"/>'
             f'<rect x="{x + 3:.2f}" y="{y + 3:.2f}" width="{w - 6:.2f}" height="{h - 6:.2f}" rx="2.5" fill="{CREAM}" stroke="{INK}" stroke-width="1"/>')
    top, bot = (y + 12 if clear is None else max(y + 8, clear + 2)), y + h - 5; cx = x + w / 2; items = []
    big = s['id'] in ('0', '59'); kz = w / 46 if big else 1.0          # départ / arrivée : tout plus grand
    if f.get('title'):
        o.append(T(f['title'], cx, top + 6 * kz, (7.6 if len(f['title']) > 6 else 8.5) * kz, col, 'toon', 'middle')); top += 9 * kz
    if big:   # damier de ligne de départ / d'arrivée
        n = 10; cw_ = (w - 12) / n
        o.append(''.join(f'<rect x="{x + 6 + i * cw_:.2f}" y="{top + j * cw_ / 1.6:.2f}" width="{cw_:.2f}" height="{cw_ / 1.6:.2f}" fill="{INK if (i + j) % 2 == 0 else CREAM}"/>' for i in range(n) for j in range(2))
                 + f'<rect x="{x + 6:.2f}" y="{top:.2f}" width="{w - 12:.2f}" height="{2 * cw_ / 1.6:.2f}" fill="none" stroke="{INK}" stroke-width=".8"/>'); top += 2 * cw_ / 1.6 + 2
    if f.get('rows'):
        n = len(f['rows']); step = (bot - top) / n
        for k, (a, b) in enumerate(f['rows']):
            yy = top + step * (k + .5) + 2.6 * kz
            o.append(T(a, x + 7 * kz, yy, 7.5 * kz, V.MUTED, 'fred6') + T(b, x + w - 7 * kz, yy, 8.5 * kz, V.GOODC, 'toon', 'end'))
        return ''.join(o)
    its = f['items']; isz = min(w - 14, 20 * kz)
    if big and [it['t'] for it in its] == ['icon', 'num']:   # départ : « 5 [pinte] » côte à côte, plus lisible
        bot = y + h - 6.5 * kz; rh = min(bot - top - 4, 30); ns = rh * 1.05
        nw = TK.pil('toon', 200).getlength(its[1]['v']) * ns / 200; tw = nw + 3 + rh; x0 = cx - tw / 2; yc = top + (bot - top) / 2
        o.append(T(its[1]['v'], x0 + nw / 2, yc + ns * .36, ns, V.TONE.get(its[1].get('tone', 'ink'), INK), 'toon', 'middle'))
        o.append(V3.icon(its[0]['i'], x0 + nw + 3, yc - rh / 2, rh)); OVER.append((s['id'], round(bot - top - rh, 1)))
        return ''.join(o)
    bot = y + h - 6.5 * kz                                 # marge sous le nombre : il ne touche plus le cadre
    n_ic = sum(it['t'] in ('icon', 'coaster') for it in its)
    def fit(nh, g):
        rest = sum(nh for it in its if it['t'] not in ('icon', 'coaster')) + (7 if f.get('note') else 0) + g * (len(its) + bool(f.get('note')) - 1)
        return (bot - top - rest) / n_ic if n_ic else isz
    nh, ns, g = 12 * kz, 13 * kz, 3
    if n_ic and fit(nh, g) < 16: nh, ns, g = 11 * kz, 12 * kz, 2          # case serrée (bandeau sur 2 lignes)
    if n_ic: isz = max(11, min(isz, fit(nh, g)))   # l'icône rétrécit au lieu de pousser le nombre
    hs = [isz if it['t'] in ('icon', 'coaster') else nh for it in its] + ([7] if f.get('note') else [])
    tot = sum(hs) + g * (len(hs) - 1); yy = top + max(0, (bot - top - tot) / 2)
    OVER.append((s['id'], round(bot - top - tot, 1)))
    for it, hh in zip(its, hs):
        if it['t'] == 'icon': o.append(V3.icon(it['i'], cx - isz / 2, yy, isz))
        elif it['t'] == 'coaster':
            r = isz / 2; o.append(f'<circle cx="{cx:.2f}" cy="{yy + r:.2f}" r="{r - .5:.2f}" fill="{col}" stroke="{INK}" stroke-width="1.4"/><circle cx="{cx:.2f}" cy="{yy + r:.2f}" r="{r - 3:.2f}" fill="none" stroke="{CREAM}" stroke-width=".8" stroke-dasharray="2 1.6"/>' + T(it['v'], cx, yy + r + r * .4, r * 1.15, CREAM, 'toon', 'middle'))
        else: o.append(T(it['v'], cx, yy + nh - 1.5 * kz, ns, V.TONE.get(it.get('tone', 'ink'), INK), 'toon', 'middle'))
        yy += hh + g
    if f.get('note'): o.append(T(f['note'], cx, yy + 6, 7.2, INK, 'fred6', 'middle'))
    return ''.join(o)
def round_face(s):
    x, y, r = s['x'], s['y'], s['cw'] / 2; col = V.vc(s['col']); f = s['face']; o = []
    o.append(f'<circle cx="{x + 2}" cy="{y + 2.6}" r="{r}" fill="#2a1d10" opacity=".55"/><circle cx="{x}" cy="{y}" r="{r - .4}" fill="{col}" stroke="{INK}" stroke-width="2.2"/>'
             f'<circle cx="{x}" cy="{y}" r="{r - 4.2}" fill="{"#efe2c2" if s["t"] == "rue" else CREAM}" stroke="{INK}" stroke-width="1"/>')
    it = f['items']
    if s['t'] == 'rue': o.append(T(s['id'], x, y + 6.5, 18, INK, 'toon', 'middle')); return ''.join(o)
    o.append(V3.icon(it[0]['i'], x - 8, y - 12.5, 16))
    o.append(T(it[1]['v'], x, y + 11.5, 9.5, V.TONE.get(it[1].get('tone', 'ink'), INK), 'toon', 'middle'))
    return ''.join(o)
def banner_svg(s):
    b = K4.banner(s['name']); cx, cy = K4.banner_center(s['x'], s['y'], s['cw'], s['ch'], b['h'])
    o = [f'<g transform="rotate({K4.ANG} {cx:.2f} {cy:.2f})"><rect x="{cx - b["w"] / 2 + 1.5:.2f}" y="{cy - b["h"] / 2 + 2:.2f}" width="{b["w"]:.2f}" height="{b["h"]:.2f}" rx="3" fill="#2a1d10" opacity=".55"/>'
         f'<rect x="{cx - b["w"] / 2:.2f}" y="{cy - b["h"] / 2:.2f}" width="{b["w"]:.2f}" height="{b["h"]:.2f}" rx="3" fill="{CREAM}" stroke="{INK}" stroke-width="1.5"/>']
    base0 = cy - b['span'] / 2 - b['inks'][0][0]
    for k, l in enumerate(b['lines']): o.append(T(l, cx, base0 + k * b['lh'], b['size'], INK, 'fred6', 'middle'))
    return ''.join(o) + '</g>', b, (cx, cy)
def number_badge(s):
    if s['n'] is None or s['t'] == 'rue': return '', None
    t = str(s['n'])
    if s['kind'] == 'round':
        w = max(TK.pil('toon', 200).getlength(t) * 9 / 200 + 6, 13); x, y = s['x'], s['y'] - s['cw'] / 2
        return (f'<rect x="{x - w / 2:.2f}" y="{y - 5.5:.2f}" width="{w:.2f}" height="11" rx="5.5" fill="{INK}"/>' + T(t, x, y + 3.3, 9, CREAM, 'toon', 'middle')), box(x - w / 2, y - 5.5, x + w / 2, y + 5.5)
    cx, cy = s['x'] + s['cw'] / 2 - 1.5, s['y'] + s['ch'] / 2 - 1.5; r = 7.8
    return (f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{r}" fill="{INK}" stroke="{CREAM}" stroke-width="1"/>' + T(t, cx, cy + 3.5, 9.5 if len(t) < 2 else 9, CREAM, 'toon', 'middle')), Point(cx, cy).buffer(r)
def badges_svg(s):
    o = []; geo = []
    for k, bd in enumerate(s['badges']):
        bx, by = s['x'] - s['cw'] / 2 + 1.5, s['y'] + s['ch'] / 2 - 1.5 - k * 15
        if bd['t'] == 'coaster': o.append(f'<circle cx="{bx}" cy="{by}" r="7" fill="{V.vc(bd["c"])}" stroke="{INK}" stroke-width="1.3"/><circle cx="{bx}" cy="{by}" r="4.6" fill="none" stroke="{CREAM}" stroke-width=".7" stroke-dasharray="1.6 1.3"/>' + T('3', bx, by + 3.2, 8.5, CREAM, 'toon', 'middle'))
        else: o.append(f'<circle cx="{bx}" cy="{by}" r="7.5" fill="#b8402e" stroke="{INK}" stroke-width="1.3"/>' + V3.icon('bottle', bx - 5.5, by - 5.5, 11))
        geo.append(Point(bx, by).buffer(7.5))
    return ''.join(o), geo
def tile(s):
    o, geo = [], []
    x0, y0 = s['x'] - s['cw'] / 2, s['y'] - s['ch'] / 2
    clear = None
    if s['name']:      # bas du bandeau (penché) au-dessus de la carte : le contenu commence en dessous
        b = K4.banner(s['name']); c = K4.banner_center(s['x'], s['y'], s['cw'], s['ch'], b['h'])
        P_ = K4.banner_poly(c[0], c[1], b['w'], b['h']); clear = max(p[1] for p in P_ if abs(p[0] - s['x']) <= s['cw'] / 2 + b['w']) 
        clear = max(clear, max(min(p[1], max(q[1] for q in P_)) for p in P_))
        if not s['face'].get('title'):   # sans titre, seul compte le bas du bandeau au-dessus de la colonne icône + nombre
            (x2, y2), (x3, y3) = P_[2], P_[3]; yat = lambda xx: y3 + (y2 - y3) * (xx - x3) / (x2 - x3)
            clear = max(yat(s['x'] - 9), yat(s['x'] + 9))
    if s['kind'] == 'round': o.append(round_face(s)); geo.append(Point(s['x'], s['y']).buffer(s['cw'] / 2))
    else:
        f = s['face']
        o.append(back_face(f['deck'], x0, y0, s['cw'], s['ch'], f.get('pic') if VARIANT == 'B' else None, clear) if f['kind'] == 'deck' else info_face(s, x0, y0, s['cw'], s['ch'], clear))
        geo.append(box(x0, y0, x0 + s['cw'], y0 + s['ch']))
    bo, bg = badges_svg(s); o.append(bo); geo += bg
    nb, ng = number_badge(s); o.append(nb)
    if ng is not None: geo.append(ng)
    ban = None
    if s['name']:
        bs, b, c = banner_svg(s); o.append(bs); ban = Polygon(K4.banner_poly(c[0], c[1], b['w'], b['h'])); geo.append(ban)
        for l in b['lines']: TK.check_glyphs('fred6', l)
    return ''.join(o), dict(card=geo[0], all=unary_union(geo), banner=ban)
def qa(G):
    err, note = [], []
    ids = list(G)
    cons = {frozenset(l) for l in B['links']} | {frozenset((d[k], d[k + 1])) for d in B['detours'] for k in range(len(d) - 1)}
    for i, a in enumerate(ids):
        for b in ids[i + 1:]:
            d = G[a]['all'].distance(G[b]['all'])
            if d < 2.5: err.append(f'{a} et {b} se touchent ({d:.1f} u)')
    for a in ids:
        g = G[a]['all']; x0, y0, x1, y1 = g.bounds
        if x0 < 6 or y0 < 6 or x1 > 994 or y1 > 994: err.append(f'{a} sort du plateau')
        for p in B['panels'].values():
            if g.distance(box(*p)) < 4: err.append(f'{a} touche un encadré')
    for a, b in B['links'] + [[d[k], d[k + 1]] for d in B['detours'] for k in range(len(d) - 1)]:
        road = LineString([(SP[a]['x'], SP[a]['y']), (SP[b]['x'], SP[b]['y'])]).buffer(13)
        for c in ids:
            if c in (a, b): continue
            if road.intersects(G[c]['card']): err.append(f'la route {a}→{b} passe sur la carte {c}')
            elif G[c]['banner'] is not None and road.intersects(G[c]['banner']): note.append(f'bandeau {c} au-dessus de la route {a}→{b}')
    return err, note
def svg():
    o = [V.background(), V.paths()]; G = {}
    for s in ALL: t, g = tile(s); o.append(t); G[s['id']] = g
    err, note = qa(G)
    if err: raise SystemExit('QA : ' + ' ; '.join(err))
    V.LEGEND = V3.V.LEGEND
    o.append(V.panels())
    return '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">' + ''.join(o) + '</svg>', note
async def render(out, scale=3):
    from playwright.async_api import async_playwright
    sv, note = svg(); open('/tmp/v4.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{V.FONTCSS}html,body{{margin:0}}svg{{display:block}}</style></head><body>{sv}</body></html>')
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1000, 'height': 1000}, device_scale_factor=scale)
        await pg.goto('file:///tmp/v4.html'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=out); await b.close()
    return note
if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else f'/home/claude/work/board/out_v3/plateau_cartes_{VARIANT}.png'
    note = asyncio.run(render(out)); print('QA OK ·', len(note), 'bandeau(x) au-dessus de la route', note[:6])
