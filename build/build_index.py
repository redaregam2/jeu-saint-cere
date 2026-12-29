import os
"""Construit public/index.html : moteur aux règles finales + table 3D + vraies cartes + galerie."""
import json, re, sys
sys.path.insert(0, '/home/claude/work/board')
import cards_v2 as C2

W = '/home/claude/work/web3d/'
s = open(W + 'base_rules.html').read()
def rep(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, (c, a[:100])
    s = s.replace(a, b)

# ---------------------------------------------------------------- en-tête, polices, CSS
rep('<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<meta name="theme-color" content="#1b0f08">\n<meta name="apple-mobile-web-app-capable" content="yes">\n'
    '<meta name="description" content="Tous chez Maury ! — le jeu de la soirée à Saint-Céré, en ligne.">\n<link rel="icon" href="img/ui/icon.png">\n<link rel="apple-touch-icon" href="img/ui/app-180.png">\n<meta property="og:type" content="website">\n<meta property="og:site_name" content="Tous chez Maury !">\n<meta property="og:title" content="Tous chez Maury ! — la soirée à Saint-Céré">\n<meta property="og:description" content="Le jeu de plateau de la bande, en 3D et en ligne : de 2 à 8 potes, des mini-jeux, une seule monnaie… la pinte. Rejoins la partie !">\n<meta property="og:url" content="https://jeu.aderabi.fr/">\n<meta property="og:image" content="https://jeu.aderabi.fr/img/og.jpg">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n<meta property="og:image:alt" content="Les figurines des potes sur le plateau 3D de Saint-Céré">\n<meta property="og:locale" content="fr_FR">\n<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="https://jeu.aderabi.fr/img/og.jpg">\n'
    '<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Maury !">\n<link rel="manifest" href="manifest.webmanifest">')
rep('<title>Jeu de Saint-Céré</title>', '<title>Tous chez Maury ! — en ligne</title>')
i0 = s.index('<link rel="preconnect" href="https://fonts.googleapis.com">'); j0 = s.index('rel="stylesheet">', i0) + len('rel="stylesheet">')
LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
ff = ''.join(f"@font-face{{font-family:Nunito;font-weight:{w};font-display:swap;src:url(fonts/nunito-{sub}-{w}-normal.woff2) format('woff2');unicode-range:{r}}}" for w in (600, 700, 800, 900) for sub, r in (('latin', LAT), ('latin-ext', EXT)))
ff += ''.join(f"@font-face{{font-family:'Lilita One';font-weight:400;font-display:swap;src:url(fonts/lilita-one-{sub}-400-normal.woff2) format('woff2');unicode-range:{r}}}" for sub, r in (('latin', LAT), ('latin-ext', EXT)))
ff += "@font-face{font-family:'Permanent Marker';font-weight:400;font-display:swap;src:url(fonts/permanent-marker-latin-400-normal.woff2) format('woff2')}"   # l'écriture au marqueur (la banderole du lycée)
s = s[:i0] + '<link rel="preload" href="fonts/lilita-one-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="fonts/nunito-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>\n<style>' + ff + '</style>' + s[j0:]
k = s.rindex('</style>'); s = s[:k] + open(W + 'src/extra.css').read() + '\n' + open(W + 'src/minis.css').read() + '\n' + open(W + 'src/roster.css').read() + '\n' + open(W + 'src/theme.css').read() + '\n' + s[k:]

# ---------------------------------------------------------------- corps de page
i = s.index('<header>'); j = s.index('<script>', i)
s = s[:i] + open(W + 'src/body.html').read() + '\n' + s[j:]

# ---------------------------------------------------------------- paquet quiz : les 151 cartes imprimées
cards = json.load(open(W + 'public/data/cards.json'))
def num(a):
    m = re.search(r'\d[\d\s ]*(?:,\d+)?', a); return float(m.group(0).replace(' ', '').replace(' ', '').replace(',', '.'))
rows = []
for c in cards:
    if c['fam'] not in ('quiz', 'quizpote'): continue
    typ, ch = c['typ'], c['ch']
    if typ == 'qcm': good = c['ok']
    elif typ == 'vf': ch, good = ['Vrai', 'Faux'], 0 if c['ans'].lower().startswith('vrai') else 1
    elif typ == 'est': ch, good = None, num(c['ans'])
    else: ch, good = [], None
    rows.append([typ, c['text'], ch, good, c['ans'], c['pts'], c['ref'], c['pak']])
i = s.index('const Q = ['); j = s.index('\n', i)
assert s[j - 1] == ';', s[j - 40:j]
s = s[:i] + 'const Q = ' + json.dumps(rows, ensure_ascii=False) + ';' + s[j:]

# ---------------------------------------------------------------- cartes affichées : la vraie carte quand on la connaît
rep("const card = (title, col, body, tag, extra) => `<div class=\"lcard reveal\" style=\"--c:${col}\"><div class=\"band\"><span>${esc(title)}</span>${tag ? `<small>${esc(tag)}</small>` : ''}</div>${extra || ''}${body ? `<div class=\"body\">${body}</div>` : ''}</div>`;",
    "const card = (title, col, body, tag, extra, ref) => {\n"
    "  if (ref === undefined) { const m = /^Case (\\d+)$/.exec(tag || ''); ref = m ? cref(+m[1]) : null; }\n"
    "  if (ref) return `<div class=\"lcard bigc reveal\" style=\"--c:${col}\">${bigCard(ref)}${body ? `<p class=\"cnar\">${body}</p>` : ''}${extra || ''}</div>`;   // la vraie carte, en grand, sans cadre ni texte en double\n"
    "  return `<div class=\"lcard reveal\" style=\"--c:${col}\"><div class=\"band\"><span>${esc(title)}</span>${tag ? `<small>${esc(tag)}</small>` : ''}</div>${extra || ''}${body ? `<div class=\"body\">${body}</div>` : ''}</div>`;\n};")

# ---------------------------------------------------------------- affichage : 3D si possible, sinon le plateau SVG
rep("function render(hop) { if (auto) return; renderPawns(hop); renderMarks(); renderMats(); save(); }",
    "function render(hop) { if (auto) return; if (HAS3D) B3.sync(S, hop); else { renderPawns(hop); renderMarks(); } renderMats(); renderHud(); save(); }")
rep("function follow(p) {\n", "function follow(p) {\n  if (HAS3D) { if (!auto && !behind()) B3.follow(p.n); return; }\n")
rep("function fx(p, txt, kind) {\n  if (auto || !S) return;\n", "function fx(p, txt, kind) {\n  if (auto || !S) return;\n  if (HAS3D) { if (!behind()) B3.fx(p.n, txt, kind); return; }\n")
rep("function drawBoard() {\n", "function drawBoard() {\n  if (HAS3D) return;\n")
rep("async function rollAnim(p, vals, caption, faces) {\n  if (auto || behind()) return;\n  faces = faces || 6;\n",
    "async function rollAnim(p, vals, caption, faces) {\n  if (auto || behind()) return;\n  faces = faces || 6;\n"
    "  if (HAS3D) { closeT(); toast(caption, 1600); await B3.roll(vals, faces, p.n); toast(`${caption} : ${vals.join(' et ')}`, 1300); await wait(.35); return; }\n")

# ---------------------------------------------------------------- cases Lieu : la carte, puis le marqueur lancé comme une pièce
rep("  const front = s => card(C[c][1], colc, esc(L[c][s][2]), 'Case ' + c,\n",
    "  const front = s => HAS3D || true ? `<div class=\"lcard reveal\" style=\"--c:${colc}\"><div class=\"band\"><span>${esc(C[c][1])}</span><small>Case ${c}</small></div>${bigCard(cref(c), s ? 'p' : 'v')}`\n"
    "    + (s ? `<div class=\"res good\"><svg><use href=\"#i-full\"/></svg>Pinte pleine : l’effet du bas</div>` : `<div class=\"res bad\"><svg><use href=\"#i-empty\"/></svg>Pinte vide : l’effet du haut</div>`) + `</div><p class=\"cap\" style=\"color:${colc}\">${esc(pic(L[c][s]))}</p>` : card(C[c][1], colc, esc(L[c][s][2]), 'Case ' + c,\n")
rep("    const back = who(p) + card(C[c][1], colc, '', 'Case ' + c) + coin + `<p class=\"cap\">Pinte pleine ou pinte vide ?</p>`;\n"
    "    if (p.bot) { openT(back); await wait(.5); } else { await askP(p, back, [['Tirer la pinte', 1, 'main']]); tbl.querySelector('.btns')?.remove(); }\n"
    "    const el = $('coin');\n",
    "    const back = who(p) + `<div class=\"lcard\" style=\"--c:${colc}\"><div class=\"band\"><span>${esc(C[c][1])}</span><small>Case ${c}</small></div>${bigCard(cref(c))}</div>` + (HAS3D ? '' : coin) + `<p class=\"cap\">Pinte pleine ou pinte vide ? On lance le marqueur.</p>`;\n"
    "    if (p.bot) { openT(back); await wait(.7); } else { await askP(p, back, [['Lancer le marqueur', 1, 'main']]); tbl.querySelector('.btns')?.remove(); }\n"
    "    if (HAS3D && !behind()) { closeT(); toast(full ? 'Pinte pleine !' : 'Pinte vide…', 1500); await B3.coin(full, p.n); await wait(.25); }\n"
    "    const el = HAS3D ? null : $('coin');\n")
# textes de la Piscine (carte imprimée)
rep("await rollAnim(p, [r], '1-3 : comico · 4-6 : Moussette');", "await rollAnim(p, [r], '1-3 : comico · 4-6 : retour au Tennis');")
rep("log(p, `${r} : Moussette t’attrape, retour au Tennis.`);", "log(p, `${r} : tu as oublié ton slip de bain, retour au Tennis.`);")
s = s.replace("`${r} : Moussette t’attrape en train de te baigner de nuit. Retour au Tennis.`", "`${r} : tu as oublié ton slip de bain. Retour au Tennis.`")

# ---------------------------------------------------------------- quiz : pioche sans remise, extension « entre potes », la vraie carte
rep("const [type, text, ch, good, ans, pts] = Q[Math.floor(R() * Q.length)];", "const qi = drawQ(); let [type, text, ch, good, ans, pts, qref] = Q[qi]; if (type === 'cite') type = 'open';")
rep("const head = (extra) => who(p) + card(`Quiz · ${ptxt}`, TCOL.quiz, esc(text), tag, extra);", "const head = (extra) => who(p) + card(`Quiz · ${ptxt}`, TCOL.quiz, esc(text), tag, extra, qref);")
rep("keep(w, k === 0 ? pts : Q[Math.floor(R() * Q.length)][5])", "keep(w, k === 0 ? pts : Q[drawQ()][5])")
rep("  S.troph = shuffle(TROPH.map(t => t.k)).slice(0, 4);", "  S.troph = shuffle(TROPH.map(t => t.k)).slice(0, 4);\n  S.potes = !!OPTS.potes;")

# ---------------------------------------------------------------- vraies cartes : maisons, tournées, missions, boutique, trophées
rep("'Maison', `<div class=\"stamp good\">+${K.house} pintes</div>`)", "'Maison', `<div class=\"stamp good\">+${K.house} pintes</div>`, 'M' + c)")
rep("'Maison', `<div class=\"stamp bad\">-${n} pintes</div>`)", "'Maison', `<div class=\"stamp bad\">-${n} pintes</div>`, 'M' + c)")
rep("`Personne ${lieu} : tournée économisée.`), '', `<div class=\"stamp ${n ? 'bad\">-' + n : 'good\">+' + K.tournee} pintes</div>`)",
    "`Personne ${lieu} : tournée économisée.`), '', `<div class=\"stamp ${n ? 'bad\">-' + n : 'good\">+' + K.tournee} pintes</div>`, 'E' + pad2(c))")
rep("const head = who(p) + card(MNAME[m], TCOL.mission, esc(MLORE[m]), 'Mission');", "const head = who(p) + card(MNAME[m], TCOL.mission, esc(MLORE[m]), 'Mission', '', 'MI' + c);")
rep("<p>Combien tu mises ? À la Cabane, tu lances le dé : 1 ou 2, mise perdue. 3 à 6, mise doublée.</p>",
    "<p>Combien tu mises ? Livrée à la Cabane, ta mise est doublée. Si tu t’arrêtes pile sur le contrôle de police : comico, mise perdue.</p>")
rep("card('Mission réussie !', TCOL.mission, `${esc(MNAME[m])} : livrée à ${esc(C[MDEST[m]][1])}.`, '', `<div class=\"stamp good\">+${won} pintes</div>`)",
    "card('Mission réussie !', TCOL.mission, `${esc(MNAME[m])} : livrée à ${esc(C[MDEST[m]][1])}.`, '', `<div class=\"stamp good\">+${won} pintes</div>`, MREF[m])")
rep("`<div class=\"item\"><b>${INAME[it]} · ${PRICE[it]}</b>", "`<div class=\"item\"><img src=\"${cardSrc(OREF[it])}\" alt=\"\" data-zoom=\"${OREF[it]}\"><b>${INAME[it]} · ${PRICE[it]}</b>")
rep("<div class=\"tico\"><svg><use href=\"#${t.ic}\"/></svg></div>", "<div class=\"tico\"><img src=\"${cardSrc(TREF[t.k])}\" alt=\"\" data-zoom=\"${TREF[t.k]}\"></div>")
rep("return '<div class=\"tr\"><svg><use href=\"#i-quiz\"/></svg><div><b>Trophée caché</b>", "return '<div class=\"tr\"><img src=\"img/cards/DOS_trophee.webp\" alt=\"\"><div><b>Trophée caché</b>")
rep("return `<div class=\"tr\"><svg><use href=\"#${t.ic}\"/></svg><div><b>${esc(t.name)}</b>", "return `<div class=\"tr\"><img src=\"${cardSrc(TREF[t.k])}\" alt=\"\" data-zoom=\"${TREF[t.k]}\"><div><b>${esc(t.name)}</b>")
# Lucas : un seul pouvoir (le 1er hôpital)
rep("if (p.n === 'Lucas') return `<span class=\"uses\"><i class=\"${p.lc ? '' : 'used'}\" title=\"comico\"></i><i class=\"${p.lh ? '' : 'used'}\" title=\"hôpital\"></i></span>`;",
    "if (p.n === 'Lucas') return `<span class=\"uses\"><i class=\"${p.lh ? '' : 'used'}\" title=\"hôpital\"></i></span>`;")

# ---------------------------------------------------------------- partie en ligne : option « entre potes », nouvelle version
BUILD_ID = 'maury3d-2026-12-29-blindtest-son'
rep("const BUILD = '3fceebeb2c';", "const BUILD = '" + BUILD_ID + "';")
rep('<meta property="og:type"', '<link rel="modulepreload" href="js/board3d.js?v=' + BUILD_ID + '">\n<link rel="preload" as="fetch" href="data/terrain.bin?v=3" crossorigin>\n<link rel="preload" as="fetch" href="data/relief.json?v=22" crossorigin>\n<meta property="og:type"')
rep("R = mulberry(d.game.seed); me = mine;", "R = mulberry(d.game.seed); me = mine; OPTS.potes = !!(d.game.opts && d.game.opts.potes);")
rep("api(`/room/${code}/start`, {ver: BUILD})", "api(`/room/${code}/start`, {ver: BUILD, opts: {potes: !!$('potesNet')?.checked, tn: TN_N, pool: tnMyPool()}})")
rep("else actions.push(mySeat || ROOM.host ? `<div class=\"btns\"><button type=\"button\" class=\"main\" id=\"go\">Lancer la partie</button></div>",
    "else actions.push(mySeat || ROOM.host ? `<label class=\"opt\"><input type=\"checkbox\" id=\"potesNet\"> Ajouter les questions « entre potes »</label><div class=\"btns\"><button type=\"button\" class=\"main\" id=\"go\">Lancer la partie</button></div>")
rep("  drawBoard(); render(); renderLog();\n  loop(id);\n}\nfunction renderOnline()", "  drawBoard(); render(); renderLog(); on3DGame();\n  introThen(!Object.keys(d.inputs || {}).length, () => loop(id), id);\n}\nfunction renderOnline()")
rep("  drawBoard(); render(); renderLog();\n  if (S.over) { showResult(false); return; }", "  drawBoard(); render(); renderLog(); on3DGame();\n  if (S.over) { showResult(false); return; }")
rep("  if (S.over) { showResult(false); return; }\n  loop(id);\n}", "  if (S.over) { showResult(false); return; }\n  introThen(!saved, () => loop(id), id);\n}")
rep("function openSetup() {\n", "function openSetup() {\n  if (HAS3D) B3.idleSpin(true);\n  closeDrawer();\n")
rep("$('startBtn').addEventListener('click', () => start(null));", "$('startBtn').addEventListener('click', () => { OPTS.potes = $('potesOpt').checked; start(null); });")
rep("  probeApi();\n};", "  probeApi();\n  boot3D();\n};")

# ---------------------------------------------------------------- rencontres (Maurice, vol de mission) aussi après un déplacement forcé
i = s.index('async function land(p) {\n  const c = p.pos, t = C[c][0];\n'); i0 = s.index('  if (S.maurice === c) {', i); i1 = s.index('  if (L[c]) return lieu(p, c);', i)
seg = s[i0:i1]
seg = seg.replace("p.mission = q.mission; p.stake = q.stake; q.mission = null; q.stake = 0;", "p.mission = q.mission; p.stake = q.stake; q.mission = null; q.stake = 0; S.stat.steal++;")
s = s[:i0] + '  await meet(p);\n  if (K.drop) await pickup(p);\n' + s[i1:]
s = s.replace('async function land(p) {\n', '// deux pions sur la même case : Maurice change de mains, une mission peut être volée (après un déplacement normal ou forcé)\nasync function meet(p) {\n  const c = p.pos;\n  if (c >= 60 || p.hosp || p.jail || p.rank) return;\n' + seg + '}\n'
    '// une mission perdue reste sur la case où elle est tombée : le premier qui s’y arrête peut la ramasser\nasync function pickup(p) {\n  if (p.mission || p.hosp || p.jail || p.rank) return;\n'
    '  for (const m of Object.keys(S.mcard)) if (S.mcard[m] === p.pos && MSTART[p.pos] !== m) { S.stat.pick++; await missionStart(p, p.pos, m); return; }\n}\nasync function land(p) {\n', 1)
rep("async function missionStart(p, c) {\n  const m = MSTART[c];", "async function missionStart(p, c, mm) {\n  const m = mm || MSTART[c];")
rep("    p.pos = RACC[c]; render(p.n); follow(p); await wait(.5); await passing(p);", "    p.pos = RACC[c]; render(p.n); follow(p); await wait(.5); await passing(p); await meet(p);")
rep("    p.pos = 52; render(p.n); follow(p); await wait(.5); await club(p);", "    p.pos = 52; render(p.n); follow(p); await wait(.5); await meet(p); await club(p);")
rep("  else if (k === 'goto') { p.pos = v; render(p.n); follow(p); if (v === 37) { await wait(.4); await passing(p); } }", "  else if (k === 'goto') { p.pos = v; render(p.n); follow(p); if (v === 37) { await wait(.4); await passing(p); } await meet(p); }")
i = s.index("    else { log(p, `${r} : tu as oublié ton slip de bain, retour au Tennis.`); p.pos = 2; render(p.n); follow(p);"); j = s.index('\n', i)
s = s[:j] + ' await meet(p);' + s[j:]
rep("    closeT(); render(p.n); follow(p);\n    if (c === 10 && !good) {", "    closeT(); render(p.n); follow(p);\n    if (c === 5 || c === 30) await meet(p);\n    if (c === 10 && !good) {")
# mission perdue : là où elle tombe (option K.drop), sinon retour à sa case de départ
rep("  S.mcard[p.mission] = {M2: 28, Bexor: 35, Quad: 47}[p.mission]; p.mission = null; p.stake = 0;",
    "  S.stat.drop++;\n  S.mcard[p.mission] = K.drop && why !== 'arrivée' && p.pos < 60 ? p.pos : {M2: 28, Bexor: 35, Quad: 47}[p.mission]; p.mission = null; p.stake = 0;")
rep("const K = {start:5,", "const K = {drop:false,start:5,")
rep("  S.potes = !!OPTS.potes;", "  S.potes = !!OPTS.potes;\n  S.stat = {deliv: 0, steal: 0, drop: 0, pick: 0};")
rep("async function deliver(p) {\n  const m = p.mission;", "async function deliver(p) {\n  const m = p.mission; S.stat.deliv++;")
# Mercadial : on voit le total payé
rep("  else if (c === 50) { await seen(p, head, 1.4); let n = 0; for (const q of S.players) if (q !== p) n += pay(p, K.merca, q); log(p, `${p.n} paie sa tournée générale au Mercadial (${n} pintes).`); }",
    "  else if (c === 50) { let n = 0; for (const q of S.players) if (q !== p) n += pay(p, K.merca, q); render(); log(p, `${p.n} paie sa tournée générale au Mercadial (${n} pintes).`); await seen(p, who(p) + card(C[c][1], col(c), esc(UTXT[c]), 'Case ' + c, `<div class=\"stamp bad\">-${n} pintes</div>`), 1.8); }")
# simulations : résultats + statistiques des missions
rep("window.__results.push(S.result)", "window.__results.push({r: S.result, round: S.round, st: S.stat})")

# ---------------------------------------------------------------- ordre du tour fixe (équilibre : Quentin, Lucas, Nathan, Reda)
rep("const H = [].concat(human || []), order = shuffle(NAMES.slice());", "const H = [].concat(human || []), order = ['Quentin', 'Lucas', 'Nathan', 'Reda'];")

# ---------------------------------------------------------------- effets visuels de la table 3D (version « jeu vidéo »)
rep("dropMission(p, 'hôpital'); p.hosp = K.hosp; p.stays++; fx(p, 'Hôpital', 'bad'); render();", "dropMission(p, 'hôpital'); p.hosp = K.hosp; p.stays++; fx(p, 'Hôpital', 'bad'); render(); vfx('hosp', p);")
rep("dropMission(p, 'comico'); p.jail = 1; p.jailFrom = p.pos; p.stays++; fx(p, 'Comico', 'bad'); render();", "dropMission(p, 'comico'); p.jail = 1; p.jailFrom = p.pos; p.stays++; fx(p, 'Comico', 'bad'); render(); vfx('jail', p);")
rep("S.arrived++; p.rank = S.arrived; const b = K.rank[p.rank - 1];", "S.arrived++; p.rank = S.arrived; const b = K.rank[p.rank - 1]; vfx('arrive', p, p.rank);")
rep("const m = p.mission; S.stat.deliv++;", "const m = p.mission; S.stat.deliv++; vfx('deliver', p);")
rep("S.stat.steal++; log(p, `${p.n} vole", "S.stat.steal++; vfx('steal', p, q.n); log(p, `${p.n} vole")
rep("from.maurice = false; to.maurice = true;", "from.maurice = false; to.maurice = true; vfx('maurice', to, from.n);")
rep("S.maurice = 0; p.maurice = true;", "S.maurice = 0; p.maurice = true; vfx('mauriceup', p);")
rep("if (ok) { gain(p, K.quiz); if (!bar) keep(p, pts); } render();", "if (ok) { gain(p, K.quiz); if (!bar) keep(p, pts); vfx('quizok', p); } else vfx('quizko', p); render();", 3)
rep("win.forEach((w, k) => { gain(w, K.quiz); keep(w, k === 0 ? pts : Q[drawQ()][5]); });", "win.forEach((w, k) => { gain(w, K.quiz); keep(w, k === 0 ? pts : Q[drawQ()][5]); vfx('quizok', w); });")
rep("pay(p, PRICE[it]); p.items.push(it); S.stock[it]--;", "pay(p, PRICE[it]); p.items.push(it); S.stock[it]--; vfx('buy', p, it);", 2)
rep("pay(p, K.bar); p.bars.push(c);", "pay(p, K.bar); p.bars.push(c); vfx('bar', p, c);", 2)
rep("pay(p, K.bar); p.bars.push(LAST);", "pay(p, K.bar); p.bars.push(LAST); vfx('bar', p, LAST);")
rep("log(p, `${w.n} gagne le défi", "vfx('defi', w); log(p, `${w.n} gagne le défi")
rep("async function move(p, k) {\n  follow(p);", "async function move(p, k) {\n  follow(p);\n  if (HAS3D && !auto && !behind() && B3.target) B3.target(p.n, target(p, k));")

# ---------------------------------------------------------------- « jus » : sons, cut-ins, podium, réactions, sélection des persos
rep("function fx(p, txt, kind) {\n  if (auto || !S) return;", "function fx(p, txt, kind) {\n  if (auto || !S) return;\n  try { juiceFx(p, txt, kind); } catch (e) { /* jamais bloquant */ }")
rep("  tbl.querySelector('button').addEventListener('click', () => { if (NET && ROOM) {", "  try { juicePodium(r, fresh); } catch (e) { /* jamais bloquant */ }\n  tbl.querySelector('button').addEventListener('click', () => { if (NET && ROOM) {")
rep("  ES.addEventListener('gone', () => {", "  ES.addEventListener('emote', e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } juiceEmote(d.n, d.e); });\n  ES.addEventListener('gone', () => {")
rep("""  $('pick').innerHTML = NAMES.map(n => `<button type="button" data-n="${n}" class="${n === me ? 'on' : ''}">${faceHTML(n)}<b style="color:${PERSO[n].c}">${n}</b><span>${PERSO[n].pw} : ${esc(PERSO[n].d)}</span></button>`).join('');
  $('pick').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { me = b.dataset.n; openSetup(); }));""",
"""  $('pick').innerHTML = NAMES.map(n => `<button type="button" data-n="${n}" class="pk${n === me ? ' on' : ''}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<i class="toi">TOI</i><b>${n}</b><em>${PERSO[n].pw}</em><span>${esc(PERSO[n].d)}</span></button>`).join('');
  $('pick').querySelectorAll('button').forEach(b => b.addEventListener('click', () => { if (me !== b.dataset.n) SND.select(b.dataset.n); me = b.dataset.n; openSetup(); }));""")

# ---------------------------------------------------------------- le code ajouté (avant la salle en ligne)
LT = {str(int(k)): [v['vide'], v['pleine']] for k, v in C2.LTX.items()}
rep("// ---------- la salle en ligne", 'const LTXT = ' + json.dumps(LT, ensure_ascii=False) + ';\n' + open(W + 'src/ui.js').read() + '\n' + open(W + 'src/extra.js').read() + '\n' + open(W + 'src/juice.js').read() + '\n' + open(W + 'src/boot.js').read() + '\n' + open(W + 'src/intro.js').read() + '\n' + open(W + 'src/book.js').read() + '\n' + open(W + 'src/album.js').read() + '\n' + open(W + 'src/admin.js').read() + '\n' + open(W + 'src/quizprop.js').read() + '\n' + open(W + 'src/minis.js').read() + '\n' + open(W + 'src/minis2.js').read() + '\n' + open(W + 'src/minitv.js').read() + '\n' + open(W + 'src/minis3.js').read() + '\n' + open(W + 'src/ds.js').read() + '\n' + open(W + 'src/minis4.js').read() + '\n' + open(W + 'src/minis5.js').read() + '\n' + open(W + 'src/minis6.js').read() + '\n' + open(W + 'src/minis7.js').read() + '\n' + open(W + 'src/minis8.js').read() + '\n' + open(W + 'src/minis10.js').read() + '\n' + open(W + 'src/minis11.js').read() + '\n' + open(W + 'src/minis12.js').read() + '\n' + open(W + 'src/minis13.js').read() + '\n' + open(W + 'src/minis14.js').read() + '\n' + open(W + 'src/minis15.js').read() + '\n' + open(W + 'src/minis16.js').read() + '\n' + open(W + 'src/minis17.js').read() + '\n' + open(W + 'src/minis18.js').read() + '\n' + open(W + 'src/minis19.js').read() + '\n' + open(W + 'src/minis20.js').read() + '\n' + open(W + 'src/minis21.js').read() + '\n' + open(W + 'src/minis22.js').read() + '\n' + open(W + 'src/minis23.js').read() + '\n' + open(W + 'src/minis24.js').read() + '\n' + open(W + 'src/minis9.js').read() + '\n' + open(W + 'src/prep.js').read() + '\n' + open(W + 'src/pwa.js').read() + "\n// ---------- la salle en ligne")

# ---------------------------------------------------------------- en ligne : chacun attend le joueur dont c'est le tour (comme autour d'une vraie table)
rep("const behind = () => FAST || (!!NET && NET.k in NET.got);",
    "// on ne saute les animations que si on a vraiment du retard (3 choix d'avance déjà reçus : reconnexion, téléphone lent)\nconst behind = () => FAST || (!!NET && NET.k in NET.got && (NET.k + 1) in NET.got && (NET.k + 2) in NET.got);")
rep("async function seen(p, html, sec) { if (auto) return; if (p.bot || (NET && p.n !== NET.mine)) await flash(html, sec); else await askP(p, html, [['OK', 1, 'main']]); }",
    "async function seen(p, html, sec) { if (auto) return; if (p.bot) await flash(html, sec); else await askP(p, html, [['OK', 1, 'main']]); }")
rep("""  // un simple « OK » ne change rien au jeu : pas besoin de l'attendre chez les autres
  if (buttons.length === 1 && buttons[0][1] !== '#input') {
    if (q.n !== NET.mine) { openT(html); return buttons[0][1]; }
    return behind() ? buttons[0][1] : ask(html, buttons, extra);
  }
  const k = NET.k;""", """  // même un simple « OK » ou « Lancer le dé » est attendu chez tout le monde : personne ne joue en avance
  const k = NET.k;""")
rep("""  openT(html + `<p class="cap waitfor">${esc(q.n)} ${NET.away(q.n) ? 'n’est plus connecté… on l’attend' : 'réfléchit…'}</p>`);""",
    """  const one = buttons.length === 1 && buttons[0][1] !== '#input', doing = one ? (/lancer/i.test(buttons[0][0]) ? 'va lancer…' : 'lit…') : 'réfléchit…';
  // chez les autres, la même fiche, mais vue de l'extérieur : « Au tour de Lucas », « Lucas est case 12 »
  const seenBy = html.replace('<h3>À toi de jouer</h3>', `<h3>Au tour de ${esc(q.n)}</h3>`).replace('<p>Tu es case', `<p>${esc(q.n)} est case`).replace('<p>Tu es ', `<p>${esc(q.n)} est `);
  openT(seenBy + `<p class="cap waitfor">${esc(q.n)} ${NET.away(q.n) ? 'n’est plus connecté… on l’attend' : doing}</p>`);""")

# ---------------------------------------------------------------- les questions proposées par les visiteurs (validées par l'admin) entrent dans la pioche quiz
rep("function drawQ() {\n  if (!S.qdeck || !S.qdeck.length) S.qdeck = shuffle(Q.map((q, i) => i).filter(i => Q[i][7] !== 'P' || S.potes));\n  return S.qdeck.pop();\n}",
"""const QBASE = Q.length; let CQ = [];
const cqRow = c => [c.type, c.text, c.choices || (c.type === 'open' ? [] : null), c.good, c.ans, c.pts, c.photo ? 'U:qphoto/' + c.id + '.jpg' : null, c.aud === 'P' ? 'P' : 'T', c.author || 'un visiteur'];
function useCQ(list) { Q.length = QBASE; for (const c of list || []) Q.push(cqRow(c)); }
function drawQ() {
  for (let t = 0; t < 3; t++) {
    if (!S.qdeck || !S.qdeck.length) S.qdeck = shuffle(Q.map((q, i) => i).filter(i => Q[i][7] !== 'P' || S.potes));
    const qi = S.qdeck.pop(); if (qi < Q.length) return qi;
  }
  return 0;
}""")
rep("function newGame(human) {\n", "function newGame(human) {\n  const CQL = NET ? (NET.cq || []) : auto ? [] : CQ; useCQ(CQL);\n")
rep("  S.potes = !!OPTS.potes;\n  S.stat = {deliv: 0, steal: 0, drop: 0, pick: 0};", "  S.potes = !!OPTS.potes; S.cq = CQL; S.t0 = NET && NET.at ? NET.at : Date.now();\n  S.stat = {deliv: 0, steal: 0, drop: 0, pick: 0};")
rep("if (saved) S = saved; else newGame(me);", "if (saved) { S = saved; useCQ(S.cq || []); } else newGame(me);")
rep("NET = {gid: d.game.gid, mine,", "NET = {gid: d.game.gid, cq: d.game.cq || [], at: d.game.at, mine,")
rep("const cardSrc = ref => 'img/cards/' + ref + '.webp';", "const cardSrc = ref => ref.startsWith('U:') ? ref.slice(2) : 'img/cards/' + ref + '.webp';")
# (les questions des visiteurs avec photo : gérées dans bigCard, plus bas)
rep("  const tag = {qcm: 'QCM', vf: 'Vrai ou faux', open: 'Question', est: 'Estimation : tout le monde joue'}[type];",
    "  const tag = {qcm: 'QCM', vf: 'Vrai ou faux', open: 'Question', est: 'Estimation : tout le monde joue'}[type] + (Q[qi][8] ? ' · proposée par ' + Q[qi][8] : '');")

# ---------------------------------------------------------------- en ligne : on rejoint surtout avec un CODE ; le lien reste là, discret
rep("""    box.innerHTML = `<h3>Jouer en ligne avec les potes</h3><p class="cap">Crée une salle et envoie le lien : chacun prend son perso sur son téléphone ou son ordi. Les places libres sont jouées par des bots.</p><div class="btns"><button type="button" class="main" id="mkRoom">Créer une salle en ligne</button></div>`;""",
"""    box.innerHTML = `<h3>Jouer en ligne avec les potes</h3>
      <form class="joinrow" id="joinForm" autocomplete="off"><input id="joinCode" maxlength="5" placeholder="CODE" aria-label="Code de la partie" autocapitalize="characters" spellcheck="false"><button type="submit" class="main">Rejoindre</button></form>
      <p class="cap joinerr" id="joinErr"></p>
      <div class="ortxt"><span>ou</span></div>
      <div class="btns"><button type="button" id="mkRoom">Créer une partie</button></div>
      <p class="cap">Celui qui crée la partie donne le code aux autres : chacun prend son perso sur son téléphone. Les places libres sont jouées par des bots.</p>`;
    const jc = $('joinCode');
    jc.addEventListener('input', () => { jc.value = jc.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); $('joinErr').textContent = ''; });
    $('joinForm').addEventListener('submit', e => { e.preventDefault(); const c = jc.value.trim().toUpperCase(); if (!/^[A-Z0-9]{5}$/.test(c)) { $('joinErr').textContent = 'Le code fait 5 caractères.'; jc.focus(); return; } location.hash = 'salle=' + c; });""")
rep("""  box.innerHTML = `<h3>Salle ${esc(code)}</h3>
    <div class="share"><input type="text" readonly value="${esc(link)}" aria-label="Lien de la salle"><button type="button" id="copy">Copier le lien</button></div>""",
"""  box.innerHTML = `<h3>Partie en ligne</h3>
    <div class="bigcode"><span>Code de la partie</span><b>${esc(code)}</b><small>Donne ce code à tes potes : ils le tapent sur l’accueil, dans « Rejoindre ».</small></div>
    <div class="share"><input type="text" readonly value="${esc(link)}" aria-label="Lien de la salle"><button type="button" id="copy">Copier le lien</button></div>""")
# ---------------------------------------------------------------- mini-jeux de défi (duel + paris des spectateurs), événements de manche
i = s.index('// ---------- défi au chifoumi (case rue Défi)'); j = s.index('async function quiz(p) {', i)
s = s[:i] + s[j:]                                   # l'ancien défi au chifoumi : remplacé par src/minis.js (le chifoumi y reste un des mini-jeux)
rep("'défi : chifoumi, mise 1 à ' + K.defi", "'défi : mini-jeu, mise 1 à ' + K.defi")
rep("function gain(p, n) { if (n <= 0) return; p.pintes += n;", "function gain(p, n, raw) { if (n <= 0) return; if (!raw && S && S.ev === 'happy') n *= 2; p.pintes += n;")
rep("gain(p, b); log(p, `${p.n} arrive au Café Maury", "gain(p, b, true); log(p, `${p.n} arrive au Café Maury")
i = s.index('async function shop(p, c) {'); j = s.index('async function arrive(p) {', i)
seg = s[i:j]; assert seg.count('PRICE[it]') >= 5, seg.count('PRICE[it]')
seg = seg.replace('PRICE[it]', 'mgPrice(it)')
assert seg.count("`Tu passes devant avec ${p.pintes} pintes.") == 1
seg = seg.replace("`Tu passes devant avec ${p.pintes} pintes.", "`${S.ev === 'marche' ? ic('shopping-cart') + ' Marché du dimanche : tout à moitié prix ! ' : ''}Tu passes devant avec ${p.pintes} pintes.")
s = s[:i] + seg + s[j:]
rep("  if (p.bot && p.items.includes('coupbas')) await useCoupbas(p);", "  if (p.bot && p.items.includes('coupbas') && S.ev !== 'patrouille') await useCoupbas(p);")
rep("      if (p.items.includes('coupbas')) opts.push(['Coup bas', 'cb']);", "      if (p.items.includes('coupbas') && S.ev !== 'patrouille') opts.push(['Coup bas', 'cb']);")
rep("    if (q.mission && !p.mission && !home(q)) {", "    if (q.mission && !p.mission && !home(q) && S.ev !== 'patrouille') {")
rep("async function land(p) {\n  const c = p.pos, t = C[c][0];\n", "async function land(p) {\n  const c = p.pos, t = C[c][0];\n  if (S.gold && S.gold.c === c && !p.rank) await goldHit(p);\n")
rep("const rollVal = (p, k) => { const t = target(p, k); return val(p, t) + K.W * (ord(t) - ord(p.pos)); };",
    "const rollVal = (p, k) => { const t = target(p, k); return val(p, t) + K.W * (ord(t) - ord(p.pos)) + (S.gold && S.gold.c === t ? 8 : 0); };")
rep("S.round++; if (S.round > 150) break; }", "S.round++; if (S.round > 150) break; await roundStart(); if (id !== runId) return; }")
# Ultra : le mini-jeu de fin de tour, quand tout le monde a joué. On passe d'abord au tour suivant (S.cur reste un vrai joueur pour l'affichage),
# puis on joue le mini-jeu du tour qui vient de finir : une page rechargée pendant ce mini-jeu repart au tour suivant, sans rejouer de tour.
# La partie finit aussi sur un dernier mini-jeu : S.fin le retient (rechargée pendant ce dernier mini-jeu, la partie se termine).
rep("""    const p = S.players[S.cur];
    if (!p.rank) { render(); follow(p); await turn(p); if (id !== runId) return; }
    if (S.players.every(q => q.rank)) break;
    S.cur++;
    if (S.cur >= S.players.length) { S.cur = 0; if (S.endRound && S.round >= S.endRound) break; S.round++; if (S.round > 150) break; await roundStart(); if (id !== runId) return; }""",
"""    if (S.fin) break;
    const p = S.players[S.cur];
    if (!p.rank) { render(); follow(p); await turn(p); if (id !== runId) return; }
    if (S.players.every(q => q.rank)) { S.fin = true; await roundMini(S.round, true); break; }
    S.cur++;
    if (S.cur >= S.players.length) { S.cur = 0; if (S.endRound && S.round >= S.endRound) { S.fin = true; await roundMini(S.round, true); break; } S.round++; if (S.round > 150) break; await roundMini(S.round - 1); if (id !== runId) return; await roundStart(); if (id !== runId) return; }""")
rep("  ES.addEventListener('emote', e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } juiceEmote(d.n, d.e); });",
    "  ES.addEventListener('emote', e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } juiceEmote(d.n, d.e); });\n  ES.addEventListener('live', e => { let d; try { d = JSON.parse(e.data); } catch (x) { return; } liveIn(d); });")
# ---------------------------------------------------------------- les nouveaux persos (src/roster.js) : de 2 à 8 joueurs, pouvoirs, maisons
NEWPH = open(W + 'newp/photos.json').read()
rep("// ---------- la salle en ligne", open(W + 'src/roster.js').read().replace('__NEWPHOTOS__', NEWPH) + '\n' + open(W + 'src/accounts.js').read() + '\n' + open(W + 'src/succes.js').read() + '\n' + open(W + 'src/tournoi.js').read() + "\n// ---------- la salle en ligne")
rep("function newGame(human) {", "function newGame(human, roster) {")
rep("const H = [].concat(human || []), order = ['Quentin', 'Lucas', 'Nathan', 'Reda'];", "const H = [].concat(human || []), order = rosterOrder(roster, H);")
rep("  if (me) S.open[me] = true;\n", "  S.roster = order.slice(); syncHouses(order); S.players.forEach(initPower);\n  if (me) S.open[me] = true;\n")
rep("if (saved) { S = saved; useCQ(S.cq || []); }", "if (saved) { S = saved; useCQ(S.cq || []); syncHouses(S.players.map(p => p.n)); }")
rep("  newGame(d.game.humans);\n", "  newGame(d.game.humans, d.game.roster);\n")
# maisons : celle d'un absent ne coûte rien
rep("if (t === 'house') return HOUSE[c] === p.n ? K.house + 1 : -K.friend;", "if (t === 'house') return HOUSE[c] === p.n ? K.house + 1 : P(HOUSE[c]) ? -K.friend : 0;")
rep("    else { const n = pay(p, K.friend, P(HOUSE[c]));", "    else if (!P(HOUSE[c])) { log(p, `${p.n} passe chez ${HOUSE[c]}, qui n’est pas de la soirée : rien à payer.`); render(); await wait(.5); }\n    else { const n = pay(p, K.friend, P(HOUSE[c]));")
rep("'Maison', `<div class=\"stamp good\">+${K.house} pintes</div>`, 'M' + c)", "'Maison', `<div class=\"stamp good\">+${K.house} pintes</div>`, hRef(c))")
rep("'Maison', `<div class=\"stamp bad\">-${n} pintes</div>`, 'M' + c)", "'Maison', `<div class=\"stamp bad\">-${n} pintes</div>`, hRef(c))")
# Quentin absent : la banque prend son rôle sur ses cartes
rep("if (k === 'take') return p.n === 'Quentin' ? 0 : Math.min(v, P('Quentin').pintes);", "if (k === 'take') return p.n === 'Quentin' ? 0 : P('Quentin') ? Math.min(v, P('Quentin').pintes) : v;")
rep("else if (k === 'take') { if (p.n !== 'Quentin') { const n = pay(P('Quentin'), v, p); log(p, `${p.n} fait les poches de Quentin : +${n} pintes.`); }",
    "else if (k === 'take') { if (p.n !== 'Quentin') { const qq = P('Quentin'), n = qq ? pay(qq, v, p) : (gain(p, v, true), v); log(p, qq ? `${p.n} fait les poches de Quentin : +${n} pintes.` : `Quentin n’est pas de la soirée : c’est la banque qui paie, +${n} pintes.`); }")
# arrivée : pas de bonus après le 4e
rep("const b = K.rank[p.rank - 1]; vfx('arrive', p, p.rank);", "const b = K.rank[p.rank - 1] || 0; vfx('arrive', p, p.rank);")
# Barathon par joueur (Paul : 7 par sous-bock)
s = s.replace("K.scale[Math.min(4, p.bars.length)]", "barPts(p)")
rep("const reach = n => K.scale[Math.min(4, n)], fan = p.barfan ? .9 : .45;", "const reach = n => barPer(p) * Math.min(4, n), fan = p.barfan || p.n === 'Paul' ? .9 : .45;")
rep("il en vaudra ${K.scale[1]} à la fin)", "il en vaudra ${barPer(p)} à la fin)")
rep("chaque sous-bock vaut ${K.scale[1]} pintes (tu l’as payé ${K.bar})", "chaque sous-bock vaut ${barPer(p)} pintes (tu l’as payé ${K.bar})")
rep("const yes = p.bot ? (p.barfan || c === 37)", "const yes = p.bot ? (p.barfan || c === 37 || p.n === 'Paul')")
rep("(p.bot ? p.barfan : await askP(p, who(p) + card('Café Maury'", "(p.bot ? (p.barfan || p.n === 'Paul') : await askP(p, who(p) + card('Café Maury'")
# Flo le pilote
rep("const ev = (p, faces) => { let s = 0; for (let k = 1; k <= faces; k++) s += rollVal(p, k); return s / faces; };", "const ev = (p, faces) => { let s = 0; for (let k = 1; k <= faces; k++) s += rollVal(p, fk(p, k)); return s / faces; };")
rep("if (p.bot) { if (rollVal(p, k) < ev(p, faces) - 1.5 * K.f)", "if (p.bot) { if (rollVal(p, fk(p, k)) < ev(p, faces) - 1.5 * K.f)")
rep("const t = target(p, Math.max(1, p.mission === 'Bexor' ? k - 1 : k));\n        const forks", "const t = target(p, Math.max(1, p.mission === 'Bexor' ? fk(p, k) - 1 : fk(p, k)));\n        const forks")
rep("  if (p.mission === 'Bexor') k = Math.max(1, k - 1);\n  log(p, `${p.n} avance de ${k}.`);", "  if (die !== 'truque' && fk(p, k) !== k) { log(p, `${p.n} le pilote fait ${k} : il appuie sur le champignon, +${KP.flo} cases.`); fx(p, 'Pilote ! +' + KP.flo, 'info'); k = fk(p, k); }\n  if (p.mission === 'Bexor') k = Math.max(1, k - 1);\n  log(p, `${p.n} avance de ${k}.`);")
# Momo le filou
rep("async function move(p, k) {\n  follow(p);\n", "async function move(p, k) {\n  follow(p); const from0 = p.pos;\n")
rep("    if (p.pos === LAST) return arrive(p);\n", "    if (p.pos === LAST) { await filou(p, from0); return arrive(p); }\n")
rep("  await land(p);\n}\nasync function passing(p) {", "  await filou(p, from0);\n  await land(p);\n}\nasync function passing(p) {")
# Lucas M. le commissaire
rep("async function toComico(p, by) {\n", "async function toComico(p, by) {\n  if (commissaire(p)) return;\n")
rep("dropMission(p, 'comico'); p.jail = 1; p.jailFrom = p.pos; p.stays++;", "dropMission(p, 'comico'); p.jail = 1; p.jailFrom = p.pos; p.stays++; amende(p);")
rep("if (k === 'comico') return p.items.includes('piston') ? -1 :", "if (k === 'comico') return p.items.includes('piston') || p.n === 'Lucas M.' ? -1 :")
rep("(q.items.includes('piston') ? -99 : 0)", "(q.items.includes('piston') || q.n === 'Lucas M.' ? -99 : 0)")
# Lilian le cerveau
rep("const keep = (q, v) => { q.quiz++; q.qpts = (q.qpts || 0) + v; };", "const keep = (q, v) => { q.quiz++; q.qpts = (q.qpts || 0) + v + (q.n === 'Lilian' ? KP.lil : 0); };")
# Kilian le compétiteur
rep("  if (S.gold && S.gold.c === c && !p.rank) await goldHit(p);\n  await meet(p);\n", "  if (S.gold && S.gold.c === c && !p.rank) await goldHit(p);\n  await meet(p);\n  await rival(p);\n")
# Isma l'ambianceur
rep("function gain(p, n, raw) { if (n <= 0) return; if (!raw && S && S.ev === 'happy') n *= 2;", "function gain(p, n, raw) { if (n <= 0) return; if (!raw && S) n *= hhMul(p);")
rep("      if (p.items.includes('coupbas') && S.ev !== 'patrouille') opts.push(['Coup bas', 'cb']);", "      if (p.items.includes('coupbas') && S.ev !== 'patrouille') opts.push(['Coup bas', 'cb']);\n      if (p.hh > 0) opts.push(['Happy hour (pouvoir)', 'hh', '', ic('beer-stein')]);")
rep("      if (die !== 'cb') break;\n      await useCoupbas(p);", "      if (die === 'hh') { await ismaHH(p); continue; }\n      if (die !== 'cb') break;\n      await useCoupbas(p);")
rep("  if (p.bot && p.items.includes('coupbas') && S.ev !== 'patrouille') await useCoupbas(p);", "  if (p.bot && p.items.includes('coupbas') && S.ev !== 'patrouille') await useCoupbas(p);\n  if (p.bot && p.hh > 0 && botHH(p)) await ismaHH(p);")
# pastilles des pouvoirs à nombre d'utilisations limité
rep("function uses(p) {\n", "function uses(p) {\n  if (p.n === 'Kilian') return `<span class=\"uses\">${'<i></i>'.repeat(p.kc || 0)}${'<i class=\"used\"></i>'.repeat(KP.kc - (p.kc || 0))}</span>`;\n  if (p.n === 'Isma') return `<span class=\"uses\"><i class=\"${p.hh ? '' : 'used'}\"></i></span>`;\n")
# identifiants SVG : pas d'espace ni de point dans les noms
rep('${NAMES.map(n => `<clipPath id="cp-${n}">', '${NAMES.map(n => `<clipPath id="cp-${slug(n)}">')
rep('clip-path="url(#cp-${p.n})"', 'clip-path="url(#cp-${slug(p.n)})"')
# simulations : composition des parties au choix
rep("const go = () => { newGame('Reda'); runId++;", "const go = () => { newGame('Reda', window.__roster ? window.__roster() : null); runId++;")
rep("window.__results.push({r: S.result, round: S.round, st: S.stat})", "window.__results.push({r: S.result, round: S.round, st: S.stat, ro: S.players.map(p => p.n)})")
# ---------------------------------------------------------------- les deux Lucas : Lucas V. (l'intouchable, depuis le début) et Lucas M. (le commissaire)
rep("const HOUSE = {17:'Reda',24:'Nathan',31:'Quentin',46:'Lucas'};", "const HOUSE = {17:'Reda',24:'Nathan',31:'Quentin',46:'Lucas V.'};")
rep("  Lucas:{c:'#2e7dd1',pw:'L’intouchable',", "  'Lucas V.':{c:'#2e7dd1',pw:'L’intouchable',")
rep("const NAMES = ['Reda','Lucas','Quentin','Nathan'];", "const NAMES = ['Reda','Lucas V.','Quentin','Nathan'];")
rep("lh: n === 'Lucas', untouch: n === 'Lucas',", "lh: n === 'Lucas V.', untouch: n === 'Lucas V.',")
rep("  if (p.n === 'Lucas') return `<span class=\"uses\">", "  if (p.n === 'Lucas V.') return `<span class=\"uses\">")
rep("log(p, 'Lucas l’intouchable évite l’hôpital (pouvoir), mais ça compte pour la crapule.');", "log(p, `${p.n} l’intouchable évite l’hôpital (pouvoir), mais ça compte pour la crapule.`);")
rep("log(p, 'Lucas l’intouchable évite le comico (pouvoir), mais ça compte pour la crapule.');", "log(p, `${p.n} l’intouchable évite le comico (pouvoir), mais ça compte pour la crapule.`);")
rep('"Lucas": "data:image', '"Lucas V.": "data:image')
# ---------------------------------------------------------------- 3D : tous les persos, maisons des nouveaux
rep("const ok = await B3.init({container: $('stage'), colors,", "const ok = await B3.init({container: $('stage'), names: NAMES, colors,")
rep("B3.setMe(me || 'Reda', S.players.map(p => p.n)); B3.sync(S);", "B3.setMe(me || 'Reda', S.players.map(p => p.n)); if (B3.houses) B3.houses(Object.entries(NEWH).map(([c, n]) => [+c, n])); B3.sync(S);", 2)
rep("'<i class=\"used\"></i>'.repeat(2 - p.qc)", "'<i class=\"used\"></i>'.repeat(Math.max(0, (p.qmax || 2) - p.qc))")
# ---------------------------------------------------------------- accueil : 11 persos, on choisit qui joue
i = s.index("  $('pick').innerHTML = NAMES.map(n =>"); j = s.index("\n", s.index("  $('pick').querySelectorAll('button')", i))
s = s[:i] + "  renderPick();" + s[j:]
rep("if (saved) { S = saved; useCQ(S.cq || []); syncHouses(S.players.map(p => p.n)); } else newGame(me);", "if (saved) { S = saved; useCQ(S.cq || []); syncHouses(S.players.map(p => p.n)); } else newGame(me, soloRoster());")
# ---------------------------------------------------------------- salle en ligne : qui joue (2 à 8), on ajoute / retire des persos
rep("""    return `<div class="seat${v === 'me' ? ' mine' : ''}">${faceHTML(n)}<b style="color:${PERSO[n].c}">${n}</b><span>${status}</span>${btn}</div>`;""",
    """    const rm = st === 'lobby' && !v && (ROOM.roster || CLASSIC).length > 2 ? `<button type="button" class="rm" data-rm="${esc(n)}" title="Retirer de la partie">${ic('x')}</button>` : '';
    return `<div class="seat${v === 'me' ? ' mine' : ''}">${faceHTML(n)}<b style="color:color-mix(in srgb,${PERSO[n].c} 62%,#fff)">${esc(n)}</b><span>${status}</span>${btn}${rm}</div>`;""")
rep("""<div class="seats">${NAMES.map(seat).join('')}</div>${actions.join('')}""",
    """<p class="cap">${(ROOM.roster || CLASSIC).length} joueurs dans la partie, dans l’ordre du tour :</p><div class="seats">${(ROOM.roster || CLASSIC).map(seat).join('')}</div>${st === 'lobby' && (ROOM.roster || CLASSIC).length < MAXP ? `<div class="addp"><span class="lbl">Ajouter un pote (joué par un bot si personne ne le prend) :</span>${ORDER.filter(n => !(ROOM.roster || CLASSIC).includes(n)).map(n => `<button type="button" class="rc" data-add="${esc(n)}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<b>${esc(n)}</b></button>`).join('')}</div>` : ''}${actions.join('')}""")
rep("""  box.querySelectorAll('[data-leave]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/seat`, {n: b.dataset.leave, take: false}).catch(x => netBar(x.message))));""",
    """  box.querySelectorAll('[data-leave]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/seat`, {n: b.dataset.leave, take: false}).catch(x => netBar(x.message))));
  box.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/roster`, {n: b.dataset.rm, on: false}).catch(x => netBar(x.message))));
  box.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => { SND.select(b.dataset.add); api(`/room/${code}/roster`, {n: b.dataset.add, on: true}).catch(x => netBar(x.message)); }));""")
rep("(playing ? 'bot' : 'libre : bot si personne')", "(playing ? 'bot' : 'libre (bot)')")
rep("(on ? 'un pote (connecté)' : 'un pote (pas connecté)')", "(on ? 'un pote, connecté' : 'un pote, pas connecté')")
# ---------------------------------------------------------------- plein écran : appli installable, aide iPhone à l'arrivée
rep("  probeApi();\n  boot3D();\n};", "  const apiP = probeApi();\n  SPL.start(boot3D, apiP).then(() => setTimeout(() => PWA.guide(), 1200));\n  if ($('installBtn')) { $('installBtn').hidden = !(PWA.iphone && !PWA.standalone()); $('installBtn').addEventListener('click', () => PWA.install()); }\n};")
# ---------------------------------------------------------------- comptes : fin de partie comptée, siège relié au compte, barre du compte
rep("  render(); showResult(true);\n}", "  render(); showResult(true);\n  try { reportGame(); } catch (e) { /* jamais bloquant */ }\n}")
rep("function renderOnline() {\n", "function renderOnline() {\n  try { renderAccBar(); } catch (e) { /* rien */ }\n")
rep("api(`/room/${code}/seat`, {n: b.dataset.take, take: true})", "api(`/room/${code}/seat`, {n: b.dataset.take, take: true, atok: ACCT && ACCT.tok})")
rep("    const status = v === 'me' ? 'toi' : v ? (on ? 'un pote, connecté' : 'un pote, pas connecté') : (playing ? 'bot' : 'libre (bot)');",
    "    const pn = ROOM.who && ROOM.who[n];\n    const status = v === 'me' ? (pn ? `toi (${esc(pn)})` : 'toi') : v ? `${pn ? esc(pn) : 'un pote'}, ${on ? 'connecté' : 'pas connecté'}` : (playing ? 'bot' : 'libre (bot)');")
# ---------------------------------------------------------------- deux versions : Classique (le plateau, tel quel) et Ultra (tout le reste)
rep("OPTS.potes = !!(d.game.opts && d.game.opts.potes);", "OPTS.potes = !!(d.game.opts && d.game.opts.potes); OPTS.mode = modeOk(d.game.mode); OPTS.tn = d.game.opts && d.game.opts.tn; OPTS.pool = d.game.opts && Array.isArray(d.game.opts.pool) ? d.game.opts.pool : null;")
rep("{ OPTS.potes = $('potesOpt').checked; start(null); }", "{ OPTS.potes = $('potesOpt').checked; OPTS.mode = MODE; start(null); }")
rep("const CQL = NET ? (NET.cq || []) : auto ? [] : CQ;", "const CQL = modeOk(OPTS.mode) === 'classique' ? [] : NET ? (NET.cq || []) : auto ? [] : CQ;")
rep("  S.roster = order.slice(); syncHouses(order);", "  S.mode = modeOk(OPTS.mode); S.roster = order.slice(); syncHouses(order);")
rep("plus 2 trophées cachés jusqu’au décompte.`);\n", "plus 2 trophées cachés jusqu’au décompte.`);\n  log(null, S.mode === 'classique' ? 'Version Classique : les règles du jeu de plateau, telles quelles.' : 'Version Ultra : mini-jeux, paris et événements de manche.');\n")
rep("const go = () => { newGame('Reda', window.__roster ? window.__roster() : null);", "const go = () => { OPTS.mode = modeOk(window.__MODE); newGame('Reda', window.__roster ? window.__roster() : null);")
rep("'défi : mini-jeu, mise 1 à ' + K.defi", "'défi : duel, mise 1 à ' + K.defi")
rep("(ROOM.roster || CLASSIC).length < MAXP ? `<div class=\"addp\">", "(ROOM.roster || CLASSIC).length < maxOf(ROOM.mode) ? `<div class=\"addp\">")
rep("${ORDER.filter(n => !(ROOM.roster || CLASSIC).includes(n))", "${poolOf(ROOM.mode).filter(n => !(ROOM.roster || CLASSIC).includes(n))")
rep("<p class=\"cap\">${(ROOM.roster || CLASSIC).length} joueurs dans la partie, dans l’ordre du tour :</p>", "${lobbyModeHTML(st, mySeat)}<p class=\"cap\">${(ROOM.roster || CLASSIC).length} joueurs dans la partie, dans l’ordre du tour :</p>")
rep("  box.querySelectorAll('[data-rm]').forEach(", "  box.querySelectorAll('.tnopt.net').forEach(t => bindTnOpt(t, renderOnline));\n  box.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => { if (!b.classList.contains('on')) api(`/room/${code}/mode`, {mode: b.dataset.rmode}).catch(x => netBar(x.message)); }));\n  box.querySelectorAll('[data-rm]').forEach(")
rep("const d = await api('/room');", "const d = await api('/room', {mode: MODE});")
# ---------------------------------------------------------------- accueil style C : deux écrans (accueil / nouvelle partie), carte « en ligne »
rep("  $('solo').hidden = !!code;", "  { const st = $('setup'); if (code) st.dataset.v = 'room'; else if (st.dataset.v === 'room') st.dataset.v = 'home'; }")
rep("function openSetup() {", "function openSetup(v) {")
rep("  $('setup').hidden = false;\n  renderPick();\n", "  $('setup').hidden = false;\n  renderPick(); homeView(v || 'home');\n")
rep("else openSetup(); });\n}\nasync function loop(id) {", "else openSetup('solo'); });\n}\nasync function loop(id) {")
# le Tournoi : que des mini-jeux, une autre boucle de jeu (tournoi.js)
rep("async function loop(id) {\n  while (S && !S.over && id === runId) {", "async function loop(id) {\n  document.body.classList.toggle('tournoi', !!S && S.mode === 'tournoi');\n  if (S && S.mode === 'tournoi') return tnLoop(id);\n  while (S && !S.over && id === runId) {")
i = s.index("    box.innerHTML = `<h3>Jouer en ligne avec les potes</h3>"); j = s.index("`;", i) + 2
s = s[:i] + """    box.innerHTML = `<div class="hcard honline"><div class="hch"><span class="bdg bdg-pu">${ic('users-three')}</span><span class="ht"><b>En ligne avec les potes</b><em>Chacun sur son téléphone</em></span></div>
      <form class="joinrow" id="joinForm" autocomplete="off"><input id="joinCode" maxlength="5" placeholder="CODE" aria-label="Code de la partie" autocapitalize="characters" spellcheck="false"><button type="submit" class="alt">Rejoindre</button></form>
      <p class="cap joinerr" id="joinErr"></p>
      <button type="button" id="mkRoom" class="linkbtn">ou créer une salle</button></div>`;""" + s[j:]
rep("""    const b = $(id); if (!b) continue; b.textContent = SND.st[k] ? on : off; b.classList.toggle('off', !SND.st[k]);""",
    """    const b = $(id); if (!b) continue; b.innerHTML = ic(k === 'sfx' ? (SND.st[k] ? 'speaker-high' : 'speaker-slash') : 'music-notes') + `<span>${SND.st[k] ? on : off}</span>`; b.classList.toggle('off', !SND.st[k]);""")
rep("const who = p => `<p class=\"cap\" style=\"color:${PERSO[p.n].c}\">${esc(p.n)}${p.n === me ? ' (toi)' : p.bot ? '' : ' (en ligne)'}</p>`;",
    "const who = p => `<div class=\"whohd\" style=\"--pc:${PERSO[p.n].c}\">${faceHTML(p.n)}<b>${esc(p.n)}</b>${p.n === me ? '<em>toi</em>' : p.bot ? '<em class=\"bot\">bot</em>' : '<em class=\"net\">en ligne</em>'}</div>`;")
rep("$('speedBtn').addEventListener('click', () => { speed = (speed + 1) % SPEEDS.length; $('speedBtn').textContent = 'Bots : vitesse ' + SPEEDS[speed][0]; });",
    "$('speedBtn').addEventListener('click', () => { speed = (speed + 1) % SPEEDS.length; $('speedBtn').innerHTML = ic('gauge') + '<span>Bots : ' + SPEEDS[speed][0] + '</span>'; });")
rep("$('newBtn').addEventListener('click', openSetup);", "$('newBtn').addEventListener('click', () => openSetup('solo'));")
rep("[['sndBtn', 'sfx', 'Sons : oui', 'Sons : non'], ['musBtn', 'mus', 'Musique : oui', 'Musique : non'], ['sndBtn2', 'sfx', 'Sons : oui', 'Sons : non'], ['musBtn2', 'mus', 'Musique : oui', 'Musique : non']]",
    "[['sndBtn', 'sfx', 'Sons', 'Sons coupés'], ['musBtn', 'mus', 'Musique', 'Musique coupée'], ['sndBtn2', 'sfx', 'Sons', 'Sons coupés'], ['musBtn2', 'mus', 'Musique', 'Musique coupée']]")
# ---------------------------------------------------------------- boutons avec icône (4e élément : du HTML avant le libellé)
rep("const btnsHTML = b => '<div class=\"btns\">' + b.map((x, i) => `<button type=\"button\" data-i=\"${i}\" class=\"${x[2] || ''}\">${esc(x[0])}</button>`).join('') + '</div>';",
    "const btnsHTML = b => '<div class=\"btns\">' + b.map((x, i) => `<button type=\"button\" data-i=\"${i}\" class=\"${x[2] || ''}\">${x[3] || ''}${esc(x[0])}</button>`).join('') + '</div>';")
# ---------------------------------------------------------------- cartes quiz : chaque compte débloque la réponse des cartes auxquelles il a répondu juste
rep("  const keep = (q, v) => { q.quiz++; q.qpts = (q.qpts || 0) + v + (q.n === 'Lilian' ? KP.lil : 0); };",
    "  const keep = (q, v) => { q.quiz++; q.qpts = (q.qpts || 0) + v + (q.n === 'Lilian' ? KP.lil : 0); };\n  const mark = (q, v) => { if (!auto && q && !q.bot && q.n === me) { try { qzRecord(qref, !!v); } catch (e) { /* jamais bloquant */ } } };   // seulement le joueur de ce téléphone")
rep("    const win = guesses.filter(g => Math.abs(g[1] - good) === best).map(g => g[0]);",
    "    const win = guesses.filter(g => Math.abs(g[1] - good) === best).map(g => g[0]);\n    S.players.forEach(q => mark(q, win.includes(q)));")
rep("    ok = await askP(p, head(`<div class=\"body\">Réponse : <b>${esc(ans)}</b></div>`), [['J’avais bon', true, 'main'], ['J’avais faux', false]]);",
    "    ok = await askP(p, head(`<div class=\"body\">Réponse : <b>${esc(ans)}</b></div>`), [['J’avais bon', true, 'main'], ['J’avais faux', false]]); mark(p, ok);")
rep("    ok = r === good;\n", "    ok = r === good; mark(p, ok);\n")
# ---------------------------------------------------------------- salle en ligne : le bouton dit « Lancer le tournoi » en tournoi
rep("<button type=\"button\" class=\"main\" id=\"go\">Lancer la partie</button>",
    "<button type=\"button\" class=\"main\" id=\"go\">${ROOM.mode === 'tournoi' ? 'Lancer le tournoi' : 'Lancer la partie'}</button>")
# ---------------------------------------------------------------- menu, onglet Joueurs : en tournoi, on parle de manches, pas de tours
rep("  $('turnbox').innerHTML = S.over ? '<b>Partie terminée</b><span></span>' : `<b style=\"color:${PERSO[cur.n].c}\">",
    "  $('turnbox').innerHTML = S.over ? '<b>Partie terminée</b><span></span>' : S.mode === 'tournoi' ? `<b>Le tournoi</b><span>Manche ${Math.min(S.tnR || 1, S.tnN || 1)} / ${S.tnN || '?'}</span>` : `<b style=\"color:${PERSO[cur.n].c}\">")
# ---------------------------------------------------------------- embranchement : « tu perds la case qui te reste » au singulier
rep("mais tu t’y arrêtes${rem > 1 ? ' : tu perds les ' + (rem - 1) + ' case' + (rem > 2 ? 's' : '') + ' qui te restent' : ''}.",
    "mais tu t’y arrêtes${rem > 2 ? ' : tu perds les ' + (rem - 1) + ' cases qui te restent' : rem === 2 ? ' : tu perds la case qui te reste' : ''}.")
# ---------------------------------------------------------------- estimation : des réponses lisibles (entiers quand la réponse est grande, virgule à la française, classées du plus proche au plus loin)
rep("      if (q.bot) guesses.push([q, Math.round(good * Math.exp((R() * 2 - 1) * .8) * 10) / 10]);",
    "      if (q.bot) { const yr = good >= 1000 && good <= 2100 && Number.isInteger(good), r = R() * 2 - 1, v = yr ? Math.min(2026, good + r * 45) : good * Math.exp(r * .8); guesses.push([q, yr || Math.abs(good) >= 20 ? Math.round(v) : Math.round(v * 10) / 10]); }")   # une date : le bot se trompe de quelques décennies, pas de siècles
rep("    await seen(human || p, head(`<div class=\"body\"><b>Réponse : ${esc(ans)}</b><br>${guesses.map(g => esc(g[0].n) + ' : ' + g[1]).join(' · ')}</div>`) + `<div class=\"stamp good\">${esc(win.map(w => w.n).join(' et '))} +${K.quiz}</div>`, 2.2);",
    "    const fN = v => Math.abs(v) >= 10000 ? Number(v).toLocaleString('fr-FR', {maximumFractionDigits: 1}) : String(v).replace('.', ',');\n"
    "    const estL = guesses.slice().sort((a, b) => Math.abs(a[1] - good) - Math.abs(b[1] - good)).map(g => `<li class=\"${win.includes(g[0]) ? 'w' : ''}\">${PERSO[g[0].n] ? faceHTML(g[0].n) : ''}<b>${esc(g[0].n)}</b><span>${fN(g[1])}</span></li>`).join('');\n"
    "    await seen(human || p, head(`<div class=\"body\"><p class=\"est-a\">Réponse : <b>${esc(ans)}</b></p><ol class=\"estl\">${estL}</ol></div>`) + `<div class=\"stamp good\">${esc(win.map(w => w.n).join(' et '))} +${K.quiz}</div>`, 2.2);")
# ---------------------------------------------------------------- fluidité : rien de lourd à chaque saut de pion
# le tiroir des joueurs (fermé presque tout le temps) n'est reconstruit que s'il est ouvert ; la sauvegarde est regroupée
rep("function render(hop) { if (auto) return; if (HAS3D) B3.sync(S, hop); else { renderPawns(hop); renderMarks(); } renderMats(); renderHud(); save(); }",
    "let matsDirty = true;\nconst drawerOpen = () => { const d = $('drawer'); return !!(d && d.classList.contains('open')); };\nfunction render(hop) { if (auto) return; if (HAS3D) B3.sync(S, hop); else { renderPawns(hop); renderMarks(); } if (!HAS3D || drawerOpen()) renderMats(); else matsDirty = true; renderHud(); save(); }")
rep("function save() { try { if (S && !auto && !NET) localStorage.setItem('jeuSC3', JSON.stringify({S, me})); } catch (e) {} }",
    "let saveT = 0;\nfunction save() { if (!S || auto || NET) return; if (!saveT) saveT = setTimeout(saveNow, 900); }   // une écriture au plus toutes les 0,9 s\nfunction saveNow() { clearTimeout(saveT); saveT = 0; try { if (S && !auto && !NET) localStorage.setItem('jeuSC3', JSON.stringify({S, me})); } catch (e) {} }\naddEventListener('pagehide', saveNow); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); });")
rep("function renderMats() {\n  renderTrophies();", "function renderMats() {\n  matsDirty = false;\n  renderTrophies();")
rep("  let s = null; try { s = JSON.parse(localStorage.getItem('jeuSC3') || 'null'); } catch (e) {}", "  if (saveT) saveNow();\n  let s = null; try { s = JSON.parse(localStorage.getItem('jeuSC3') || 'null'); } catch (e) {}")
# ---------------------------------------------------------------- cartes en grand : on ne répète pas ce qui est imprimé dessus
rep("const head = (extra) => who(p) + card(`Quiz · ${ptxt}`, TCOL.quiz, esc(text), tag, extra, qref);", "const head = (extra) => who(p) + card(`Quiz · ${ptxt}`, TCOL.quiz, qref && !String(qref).startsWith('U:') ? '' : esc(text), tag, extra, qref);")
rep("const rules = `<p class=\"cap\">Bonne réponse : +${K.quiz} pintes et tu gardes la carte : trophée de l’intello, et ses ${ptxt} comptent à la fin. Mauvaise : rien.</p>`;",
    "const rules = `<p class=\"cap\">Bonne réponse : +${K.quiz} pintes, et tu gardes la carte (${ptxt} à la fin).</p>`;")
rep("const head = who(p) + card(C[c][1], col(c), esc(UTXT[c]), 'Case ' + c);", "const head = who(p) + card(C[c][1], col(c), cref(c) ? '' : esc(UTXT[c]), 'Case ' + c);")
rep("card(C[c][1], col(c), esc(UTXT[c]), 'Case ' + c, `<div class=\"stamp bad\">-${n} pintes</div>`)", "card(C[c][1], col(c), cref(c) ? '' : esc(UTXT[c]), 'Case ' + c, `<div class=\"stamp bad\">-${n} pintes</div>`)")
rep("const head = who(p) + card('Club house', col(52), esc(UTXT[52]), 'Case 52');", "const head = who(p) + card('Club house', col(52), cref(52) ? '' : esc(UTXT[52]), 'Case 52');")
rep("card(C[c][1], colc, esc(L[c][0][2]), 'Case ' + c, '<div class=\"stamp good\">Excuse en béton : annulé !</div>')", "card(C[c][1], colc, '', 'Case ' + c, '<div class=\"stamp good\">Excuse en béton : annulé !</div>')")
rep("const head = who(p) + card(MNAME[m], TCOL.mission, esc(MLORE[m]), 'Mission', '', 'MI' + c);", "const head = who(p) + card(MNAME[m], TCOL.mission, '', 'Mission', '', 'MI' + c);")
rep("card('Tournée', TCOL.tournee, lore + '<br>' + (n ?", "card('Tournée', TCOL.tournee, (n ?")
rep("const front = s => HAS3D || true ? `<div class=\"lcard reveal\" style=\"--c:${colc}\"><div class=\"band\"><span>${esc(C[c][1])}</span><small>Case ${c}</small></div>${bigCard(cref(c), s ? 'p' : 'v')}`",
    "const front = s => HAS3D || true ? `<div class=\"lcard bigc reveal\" style=\"--c:${colc}\">${bigCard(cref(c), s ? 'p' : 'v')}`")
rep("const back = who(p) + `<div class=\"lcard\" style=\"--c:${colc}\"><div class=\"band\"><span>${esc(C[c][1])}</span><small>Case ${c}</small></div>${bigCard(cref(c))}</div>`",
    "const back = who(p) + `<div class=\"lcard bigc\" style=\"--c:${colc}\">${bigCard(cref(c))}</div>`")
rep("<div class=\"lcard reveal trophy\" style=\"--c:#b8860b\"><div class=\"band\"><span>${esc(t.name)}</span><small>Trophée ${k + 1}/4</small></div><div class=\"tico\"><img src=\"${cardSrc(TREF[t.k])}\" alt=\"\" data-zoom=\"${TREF[t.k]}\"></div><div class=\"body\">${esc(t.d[0].toUpperCase() + t.d.slice(1))}.<br><span class=\"counts\">${counts}</span></div>${stamp}</div>",
    "<div class=\"lcard bigc reveal trophy\" style=\"--c:#b8860b\"><p class=\"ceye\">Trophée ${k + 1} sur 4</p>${bigCard(TREF[t.k])}<p class=\"cnar\"><span class=\"counts\">${counts}</span></p>${stamp}</div>")
# carte quiz : le bas (la réponse imprimée) reste caché, comme avant
rep("function bigCard(ref, hl) {\n  return `<div class=\"rbig\" data-zoom=\"${ref}\"><img src=\"${cardSrc(ref)}\" alt=\"\">",
    "function bigCard(ref, hl) {\n  if (String(ref).startsWith('U:')) return `<div class=\"rbig uph\"><img src=\"${esc(cardSrc(ref))}\" alt=\"\"></div>`;\n  if (ref[0] === 'Q' && !hl) return `<div class=\"rbig qbig\" data-zoom=\"${ref}\"><div class=\"qcrop\"><img src=\"${cardSrc(ref)}\" alt=\"\"></div></div>`;\n  return `<div class=\"rbig\" data-zoom=\"${ref}\"><img src=\"${cardSrc(ref)}\" alt=\"\">")
# ---------------------------------------------------------------- style C (jeu mobile premium) : polices, couleurs, icônes
s = s.replace('"Titan One"', '"Lilita One"').replace("'Titan One'", "'Lilita One'").replace('Titan One', 'Lilita One').replace('Fredoka', 'Nunito')
PAL = {  # l'ancienne palette brune de l'interface → la palette bleue du style C (les couleurs du jeu, des persos et des cartes ne bougent pas)
    '#1b0f08': '#1a2160', '#0d0704': '#10164a', '#140a06': '#141b55', '#120905': '#141b55', '#2a170c': '#243088', '#2c1a11': '#26338e',
    '#2a1a12': '#1c1b3a', '#2a1a14': '#1c1b3a', '#f6ecd6': '#ffffff', '#fbf4e4': '#ffffff', '#fffaf0': '#ffffff', '#fff8e6': '#f3f5ff',
    '#ffd34a': '#ffd23f', '#f2b01e': '#ffc928', '#f2a81e': '#ffb81c', '#ffe07a': '#ffe680', '#7a4c00': '#1c1b3a', '#8a5200': '#1c1b3a',
    '#8a5a08': '#1c1b3a', '#d8c7a4': '#c9cfe6', '#f1e8d6': '#eef2ff', '#f7ecdc': '#ffffff', '#22130b': '#1a2160', '#4a2a14': '#2a62d4', '#120904': '#141b55', '#3a2414': '#26338e', '#1d0f07': '#1a2160'}
# ---------------------------------------------------------------- le mode télé (la télé montre la partie, les téléphones sont les manettes)
rep("function renderOnline() {\n  try { renderAccBar(); } catch (e) { /* rien */ }\n  const box = $('online'); if (!box) return;",
    "function renderOnline() {\n  try { renderAccBar(); } catch (e) { /* rien */ }\n  if (teleLobby()) return;\n  const box = $('online'); if (!box) return;")
rep("function onRoom(d) {\n  ROOM = d; ROOM.lost = false; netBar();\n", "function onRoom(d) {\n  ROOM = d; ROOM.lost = false; netBar(); queueMicrotask(teleRoom);\n")
rep("  const c = roomCode(); if (c) connect(c); else renderOnline();\n}", "  if (teleBoot() && !roomCode()) return;\n  const c = roomCode(); if (c) connect(c); else renderOnline();\n}")
rep("async function probeApi() {", "// ---------- mode télé\nvar QRGEN = " + open(W + 'vendor/qrcode.min.js').read().strip().removeprefix('var QRGEN=').rstrip(';') + ";\n" + open(W + 'src/tele.js').read() + "\nasync function probeApi() {")
# ---------------------------------------------------------------- le salon en ligne : un chef de salle (src/lobby.js remplace le bas de renderOnline)
i = s.index('function renderOnline() {'); i = s.index("  const link = location.origin + location.pathname + '#salle=' + code;\n  const mySeat", i)
j = s.index("api(`/room/${code}/lobby`).catch(x => netBar(x.message)); });\n}", i) + len("api(`/room/${code}/lobby`).catch(x => netBar(x.message)); });\n}")
s = s[:i] + "  lobbyRender(box, code, st);\n}" + s[j:]
rep("async function probeApi() {", open(W + 'src/lobby.js').read() + "\nasync function probeApi() {")
k = s.rindex('</style>'); s = s[:k] + open(W + 'src/tele.css').read() + '\n' + open(W + 'src/boot.css').read() + '\n' + s[k:]
for a, b in PAL.items():
    s = s.replace(a, b).replace(a.upper(), b)
s = s.replace("'__LOGOANIM__'", json.dumps(open(W + 'src/logo_anim.svg').read()))   # après les couleurs : le logo garde les siennes
# l'écran de chargement : en tout premier dans la page, pour être là dès la première image (le logo y attend son générique)
_blogo = re.sub(r'(id="|#)lg(?=[A-Z])', r'\1blg', open(W + 'src/logo_anim.svg').read())
rep('<body>\n', '<body>\n<div id="boot" class="wait" role="progressbar" aria-label="Chargement de Tous chez Maury !"><div class="bt-in">'
    '<div class="bt-logo"><div class="alogo" role="img" aria-label="Tous chez Maury !">' + _blogo + '</div></div>'
    '<div class="bt-load" aria-hidden="true"><div class="bt-pint"><div class="bt-beer"><b></b><i><s></s><s></s><s></s></i></div></div><div class="bt-txt"></div></div>'
    '</div></div>\n<script>setTimeout(function(){var b=document.getElementById("boot");if(b&&!b.dataset.live)b.remove()},10000)</script>\n')
ICONS = json.load(open(W + 'src/icons.json'))
used = set(re.findall(r"""(?:\bic|\bbdg)\(['"]([a-z0-9-]+)['"]""", s)) | set(re.findall(r'data-ic="([a-z0-9-]+)"', s)) | set(ICONS['always'])
missing = sorted(n for n in used if n not in ICONS['set'])
assert not missing, missing
s = s.replace('__STICKERS__', json.dumps(json.load(open(W + 'src/stickers.json')), ensure_ascii=False, separators=(',', ':')))
_aud = sorted(os.listdir(W + 'public/audio')) if os.path.isdir(W + 'public/audio') else []
s = s.replace('__MUSIC__', json.dumps({k: ['audio/' + f for f in _aud if f.startswith(k + '_') and f.endswith('.mp3')] for k in ('jour', 'nuit')}))
s = s.replace('__ICONS__', json.dumps({n: ICONS['set'][n] for n in sorted(used)}, separators=(',', ':')))
s = re.sub(r'<i data-ic="([a-z0-9-]+)"></i>', lambda m: '<svg class="icn" viewBox="0 0 256 256" aria-hidden="true" focusable="false">' + ICONS['set'][m.group(1)] + '</svg>', s)
print('icônes :', len(used))
open(W + 'public/index.html', 'w').write(s)
print('ok', len(s) // 1024, 'Ko,', len(rows), 'questions')
