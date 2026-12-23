"""Met le moteur du jeu en ligne (index.html) à jour avec les cartes du Google Sheet (9 déc. 2026).
usage : python3 rules_patch.py entree.html sortie.html [--sim]
--sim ajoute le journal complet des parties en mode #autotest (pour les simulations)."""
import json, re, sys

src, dst = sys.argv[1], sys.argv[2]
SIM = '--sim' in sys.argv
s = open(src).read()

def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:90])
    s = s.replace(a, b)

# ---- lieux et événements
rep("['none',0,'Super après-midi, aucun problème à l’horizon !']", "['p',2,'Super après-midi, aucun problème à l’horizon ! +2 pintes.']")
rep("['comico',0,'Tu entres par effraction dans la nuit, l’alarme sonne : direction le comico.'],['p',3,'Aucune alarme n’a sonné : +3 pintes.']",
    "['comico',0,'Tu entres par effraction dans la nuit, l’alarme sonne : direction le comico.'],['p',3,'Bac obtenu avec mention ! +3 pintes.']")
rep("'Maxime Musqua et Sismikazot font un tag : retourne au lycée.'", "'Maxime Musqua et Sismikazot ne sont pas là : retourne au lycée.'")
s = s.replace('RCBBV', 'Lacapelle')
rep("else if (c === 21) { p.skip++; log(p, `${p.n} goûte chez la grand-mère de Réda : il passe son prochain tour.`);",
    "else if (c === 21) { gain(p, 3); p.skip++; log(p, `${p.n} goûte chez mami : +3 pintes, mais il passe son prochain tour.`);")
rep('merca:3', 'merca:2')
rep("21:'Pause goûter : reprends des forces, passe ton prochain tour.'", "21:'Pause goûter : reprends des forces (+3 pintes), mais passe ton prochain tour.'")
s = re.sub(r"50:'Tu es d’humeur généreuse : tu paies \d pintes à chaque pote !'", "50:'Tu es d’humeur généreuse : tu paies 2 pintes à chaque pote !'", s)

# ---- objets : Le coup de fil (ex-Piston) ; la Marche arrière est retirée du jeu (9 déc.)
rep("platre:'Plâtre',piston:'Piston'};", "platre:'Plâtre',piston:'Le coup de fil'};")
s = s.replace("a du piston : pas de comico", "passe un coup de fil : pas de comico").replace("card('Piston !'", "card('Le coup de fil !'").replace("fx(p, 'Piston !', 'info')", "fx(p, 'Coup de fil !', 'info')")

# ---- Lucas l'intouchable n'évite plus son 1er comico (équilibre : 25 % de victoires chacun sur 10 000 parties)
rep("lc: n === 'Lucas', lh: n === 'Lucas'", "lc: false, lh: n === 'Lucas'")
rep("Il évite son 1er comico et son 1er hôpital, qui comptent quand même pour la crapule.", "Il évite son 1er hôpital, qui compte quand même pour le trophée crapule.")

# ---- fin de partie : on joue jusqu'à ce que tout le monde soit arrivé au Café Maury (9 déc.)
rep('tournee:3,extra:6,', 'tournee:3,extra:999,')
rep("Quand le 1er arrive au Café Maury, les autres jouent encore 6 tours.", "On joue jusqu’à ce que tout le monde soit arrivé au Café Maury.")
rep("' Les autres jouent encore ' + K.extra + ' tours.'", "' Les autres continuent jusqu’au Café Maury.'")

# ---- Stade : ×2 et ÷2 plafonnés à 10 pintes (9 déc.)
rep("else if (k === 'half') pay(p, Math.ceil(p.pintes / 2));\n  else if (k === 'x2') gain(p, p.pintes);", "else if (k === 'half') pay(p, Math.min(10, Math.ceil(p.pintes / 2)));\n  else if (k === 'x2') gain(p, Math.min(10, p.pintes));")
s = s.replace('tes pintes sont divisées par 2.', 'tes pintes sont divisées par 2 (10 pintes au maximum).').replace('tes pintes sont doublées.', 'tes pintes sont doublées (10 pintes au maximum).')

# ---- trophées : 8 au total (le caïd sort ; trouillard, radin, cancre entrent), 4 tirés au sort par partie
rep("  {k: 'caid', s: 'caïd', name: 'Le caïd', d: 'le plus de défis gagnés', ic: 'i-duel', n: p => p.defis || 0, u: 'défi'}];",
    "  {k: 'trouillard', s: 'trouillard', name: 'Le trouillard', d: 'acheté le plus de plâtres et de coups de fil (utilisés ou pas)', ic: 'i-cart', n: p => [...p.items, ...p.used].filter(it => SEC.includes(it)).length, u: 'carte secours'},\n"
    "  {k: 'radin', s: 'radin', name: 'Le radin', d: 'le moins de cartes objets devant soi (utilisées ou pas)', ic: 'i-cart', n: p => p.items.length + p.used.length, u: 'objet', low: true},\n"
    "  {k: 'cancre', s: 'cancre', name: 'Le cancre', d: 'le moins de cartes quiz gagnées', ic: 'i-quiz', n: p => p.quiz, u: 'quiz', low: true}];")
rep("const trophyWinners = t => { const v = S.players.map(t.n), mx = Math.max(...v); return mx > 0 ? S.players.filter((p, i) => v[i] === mx) : []; };",
    "const trophyWinners = t => { const v = S.players.map(t.n); if (t.low) { const mn = Math.min(...v); return S.players.filter((p, i) => v[i] === mn); } const mx = Math.max(...v); return mx > 0 ? S.players.filter((p, i) => v[i] === mx) : []; };")

# ---- trophées à 10 pintes ; 4 tirés sur 8 : 2 face visible, 2 face cachée jusqu'au décompte (9 déc.)
rep('troph:5,', 'troph:10,')
rep("Trophées de la soirée (4 tirés sur 6) · ${K.troph} pintes", "Trophées de la soirée (2 visibles, 2 cachés) · ${K.troph} pintes")
rep("const t = tl[k], x = 10 + k * 77;", "const hid = tl[k] && k >= 2 && !S.over, t = hid ? null : tl[k], x = 10 + k * 77;")
rep('fill="#a8977a">trophée</text>`;', 'fill="#a8977a">${hid ? \'caché\' : \'trophée\'}</text>`;')
rep('<p class="tsub">4 tirés au sort sur 6 pour cette partie</p>` + inPlay().map(t => {', '<p class="tsub">4 tirés sur 8 : 2 visibles, 2 cachés jusqu’au décompte</p>` + inPlay().map((t, k) => {\n    if (k >= 2 && !S.over) return \'<div class="tr"><svg><use href="#i-quiz"/></svg><div><b>Trophée caché</b><small>révélé au décompte</small></div><div class="who"></div></div>\';')
rep("log(null, `Trophées tirés au sort pour cette partie : ${inPlay().map(t => t.name).join(', ')}.`);", "log(null, `Trophées de la soirée : ${inPlay().slice(0, 2).map(t => t.name).join(' et ')}, plus 2 trophées cachés jusqu’au décompte.`);")

# ---- paquet quiz : les cartes prêtes du Sheet (points compris)
QZ = json.load(open('/home/claude/work/board/quiz_ready.json'))
def num(a):
    m = re.search(r'\d[\d\s ]*(?:,\d+)?', a); return float(m.group(0).replace(' ', '').replace(' ', '').replace(',', '.'))
def norm(x):
    import unicodedata
    return ''.join(c for c in unicodedata.normalize('NFD', x.lower()) if unicodedata.category(c) != 'Mn')
rows = []
for typ, text, ch, ans, pts, pak, theme in QZ:
    if pak == 'P': continue                      # paquet « entre potes » : extension, hors simulation de base
    if typ == 'qcm':
        a = norm(ans); hit = [k for k, c in enumerate(ch) if a.startswith(norm(c).split(' (')[0])] or [k for k, c in enumerate(ch) if norm(c) in a]
        good = hit[0]
    elif typ == 'vf': ch, good = ['Vrai', 'Faux'], 0 if ans.lower().startswith('vrai') else 1
    elif typ == 'est': ch, good = None, num(ans)
    else: ch, good = [], None
    rows.append([typ, text, ch, good, ans, pts])
i = s.index('const Q = ['); j = s.index('Q.forEach((q, k) => { q[5] = QPTS[k] || 3; });') + len('Q.forEach((q, k) => { q[5] = QPTS[k] || 3; });')
s = s[:i] + 'const Q = ' + json.dumps(rows, ensure_ascii=False) + ';' + s[j:]

if SIM:
    rep("function log(p, msg) { S.log.unshift([p ? p.n : '', msg]);", "function log(p, msg) { if (auto) (S.full || (S.full = [])).push([p ? p.n : '', msg]); S.log.unshift([p ? p.n : '', msg]);")
    rep("window.__results.push(S.result)",
        "window.__results.push({r: S.result, round: S.round, end: S.endRound, tr: S.trophRes, pl: S.players.map(p => ({n: p.n, stays: p.stays, deliv: p.deliv, quiz: p.quiz, qpts: p.qpts || 0, bars: p.bars.length, items: p.items.slice(), used: p.used.slice(), defis: p.defis, rank: p.rank, pos: p.pos, pintes: p.pintes, maurice: p.maurice})), log: S.full})")
open(dst, 'w').write(s)
print('ok', len(rows), 'questions')
