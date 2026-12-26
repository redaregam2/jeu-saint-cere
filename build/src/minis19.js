// ================================================================ 19. CACHE-CACHE AU MAURY (le « prop hunt » du Café Maury)
// Un pote se déguise en objet du Café Maury (une pinte, une bouteille, un tabouret, un fût, une plante, un cadre) et se cache
// dans la salle. Les autres ont 10 secondes pour retenir le décor… puis les lumières s'éteignent : à eux de trouver l'objet qui
// n'était pas là ! 3 essais. Celui qui se cache choisit son déguisement en bas, puis sa place ; pendant la fouille, il peut siffler
// pour gagner des points… mais son objet bouge un peu à chaque fois.
// En ligne, le caché publie son choix (son objet, sa place) ; les autres le lisent au moment où la lumière revient. Un bot caché
// (ou la salle d'arcade) se cache d'après la graine : la même place sur tous les téléphones. Les points du caché se calculent à la
// fin, d'après les fouilleurs (fix) : plus ils ont mis de temps à le trouver, plus il marque.
const CH_A0 = 1.6, CH_A1 = 11.6, CH_B0 = 13.2, CH_B1 = 33.2, CH_END = 35.4, CH_WAIT = 3, CH_LIVES = 3, CH_PTS = 45, CH_WH = 40, CH_WHMAX = 5, CH_WHCD = 2;
const CH_RW = 360, CH_RH = 600;                                 // la salle, en unités de dessin (mise à l'échelle de l'écran)
// les déguisements : [clé, nom, largeur, hauteur, ancrage ('b' : posé, base en bas ; 'c' : accroché, centré)]
const CH_T = [
  {k: 'chope', nm: 'Pinte', w: 20, h: 30, a: 'b'},
  {k: 'bouteille', nm: 'Bouteille', w: 13, h: 36, a: 'b'},
  {k: 'tabouret', nm: 'Tabouret', w: 38, h: 68, a: 'b'},
  {k: 'fut', nm: 'Fût', w: 42, h: 50, a: 'b'},
  {k: 'plante', nm: 'Plante', w: 40, h: 64, a: 'b'},
  {k: 'cadre', nm: 'Cadre', w: 48, h: 40, a: 'c'},
];
const CH_FILL = [4, 19, 4, 2, 2, 4];                             // combien de vrais objets de chaque sorte dans la salle
// toutes les places possibles : [sorte, x, y]
const CH_SPOTS = (() => {
  const S = [];
  for (const x of [34, 60, 86, 112, 248, 274, 300, 326]) S.push([0, x, 332]);                 // les pintes, sur le comptoir
  for (const y of [204, 262]) for (let i = 0; i < 13; i++) S.push([1, 99 + i * 13.5, y]);      // les bouteilles, sur les deux étagères
  for (let i = 0; i < 7; i++) S.push([2, 30 + i * 50, 478]);                                  // les tabourets, devant le comptoir
  for (const x of [26, 72, 288, 334]) S.push([3, x, 530]);                                    // les fûts, par terre
  for (const x of [128, 180, 232]) S.push([4, x, 532]);                                       // les plantes, par terre
  for (const x of [38, 322]) for (const y of [112, 186, 262]) S.push([5, x, y]);              // les cadres, aux murs
  return S;
})();
// la salle de cette partie : quelles places ont un vrai objet, et à quoi ressemble chaque objet (variante)
function chLayout(seed) {
  const r = mulberry(((seed || 1) ^ 0x6361636b) >>> 0), occ = new Set(), vr = CH_SPOTS.map(() => Math.floor(r() * 5));
  CH_T.forEach((T, k) => { const ids = CH_SPOTS.map((s, i) => s[0] === k ? i : -1).filter(i => i >= 0); for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids.slice(0, CH_FILL[k]).forEach(i => occ.add(i)); });
  return {occ, vr};
}
const chFree = (L, k) => CH_SPOTS.map((s, i) => s[0] === k && !L.occ.has(i) ? i : -1).filter(i => i >= 0);
// un caché qui n'a pas choisi (bot, arcade, ou trop lent) : sa sorte, sa place, ses coups de sifflet — tirés de la graine
function chAuto(seed) {
  const r = mulberry(((seed || 1) ^ 0x68696465) >>> 0), L = chLayout(seed), k = Math.floor(r() * CH_T.length), fr = chFree(L, k), spot = fr[Math.floor(r() * fr.length)];
  const n = 1 + Math.floor(r() * 3), wh = []; for (let i = 0; i < n; i++) wh.push(CH_B0 + 2.5 + (i + r() * .8) * (CH_B1 - CH_B0 - 5) / n);
  return {k, spot, wh};
}
// qui se cache : celui que la partie a tiré, sinon (arcade) un pote tiré de la graine
function chHid(cfg, q) {
  if (cfg.hid) return cfg.hid;
  const me = q && q.n, pool = Object.keys(PERSO).filter(n => n !== me).sort(), r = mulberry(((cfg.seed || 1) ^ 0x706f7465) >>> 0);
  return pool[Math.floor(r() * pool.length)] || 'Nathan';
}
// la boîte d'un objet (pour le toucher), en unités de dessin
function chBox(i) { const [k, x, y] = CH_SPOTS[i], T = CH_T[k]; return T.a === 'c' ? [x - T.w / 2 - 3, y - T.h / 2 - 3, T.w + 6, T.h + 6] : [x - T.w / 2 - 3, y - T.h - 3, T.w + 6, T.h + 6]; }
const chIn = (b, x, y) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];

// ---- les objets du Maury (dessin 2.5D, contour encre) ; (x, y) : la base (ou le centre pour un cadre), v : la variante
function chProp(g, k, x, y, v, s = 1) {
  const ink = DS.ink; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  const ol = (p, fill, lw = 1.8) => { p(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); };
  if (k === 0) {                                                // la pinte (blonde, brune, ou à moitié bue)
    const half = v % 3 === 2, dark = v % 3 === 1, top = half ? -15 : -26, liq = dark ? ['#7a3b14', '#4a2208'] : ['#ffd25a', '#e59a1f'];
    const glass = () => { g.beginPath(); g.moveTo(-9, -30); g.lineTo(9, -30); g.lineTo(6.5, 0); g.lineTo(-6.5, 0); g.closePath(); };
    g.save(); glass(); g.clip(); g.fillStyle = vgrad(g, top, 0, liq); g.fillRect(-10, top, 20, 30 + top + 30); g.fillStyle = '#fffaf2'; g.fillRect(-10, top - 4, 20, 5);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-6, -28, 3, 26); g.restore();
    glass(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
  } else if (k === 1) {                                         // la bouteille (vin, bière, eau-de-vie, sirop, curaçao)
    const C = [['#2f6b3a', '#1d4426'], ['#9a5418', '#5e300a'], ['#d7ecef', '#a9cdd3'], ['#c0303a', '#7d1820'], ['#2f73b8', '#1b4777']][v % 5];
    ol(() => { g.beginPath(); g.moveTo(-6, 0); g.lineTo(-6, -20); g.quadraticCurveTo(-6, -25, -2.4, -27); g.lineTo(-2.4, -34); g.lineTo(2.4, -34); g.lineTo(2.4, -27); g.quadraticCurveTo(6, -25, 6, -20); g.lineTo(6, 0); g.closePath(); }, vgrad(g, -34, 0, C));
    rr(g, -2.8, -36, 5.6, 3.5, 1, v % 2 ? '#d4a64a' : '#e8453c', ink, 1.2);
    rr(g, -5, -15, 10, 8, 1, '#f4ecd8', ink, 1); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-4.5, -24, 1.8, 20);
  } else if (k === 2) {                                         // le tabouret de bar (assise en cuir, pied chromé)
    const seat = v % 2 ? '#2c2a3a' : '#a3303b';
    ell(g, 0, -1, 17, 4, 'rgba(0,0,0,.22)');
    ol(() => { g.beginPath(); g.ellipse(0, -3, 14, 3.6, 0, 0, Math.PI * 2); }, '#9aa2ad');
    ol(() => { g.beginPath(); g.rect(-2.6, -60, 5.2, 57); }, vgrad(g, -60, 0, ['#e6eaef', '#9aa2ad']), 1.6);
    g.strokeStyle = ink; g.lineWidth = 3.4; g.beginPath(); g.ellipse(0, -26, 11, 2.8, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#c9cfd6'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, -26, 11, 2.8, 0, 0, Math.PI * 2); g.stroke();
    ol(() => { rrect(g, -18, -68, 36, 9, 4.5); }, vgrad(g, -68, -59, [shade(seat, .25), seat]));
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-12, -66, 14, 2);
  } else if (k === 3) {                                         // le fût de bière (inox, deux cerclages, la tête de soutirage)
    const body = () => { g.beginPath(); g.moveTo(-17, 0); g.quadraticCurveTo(-21, -22, -17, -44); g.lineTo(17, -44); g.quadraticCurveTo(21, -22, 17, 0); g.closePath(); };
    ell(g, 0, 0, 21, 4.5, 'rgba(0,0,0,.22)');
    ol(body, (() => { const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, '#8e97a3'); gr.addColorStop(.35, '#eef1f4'); gr.addColorStop(.7, '#b7bec8'); gr.addColorStop(1, '#7d8793'); return gr; })());
    for (const yy of [-12, -32]) { g.strokeStyle = v % 2 ? '#2f73b8' : '#6b7480'; g.lineWidth = 3; g.beginPath(); g.moveTo(-19.6, yy); g.lineTo(19.6, yy); g.stroke(); }
    rr(g, -12, -48, 24, 5, 2, '#9aa2ad', ink, 1.4); rr(g, -4, -54, 8, 7, 2, v % 2 ? '#e8453c' : '#2c2a3a', ink, 1.4);
  } else if (k === 4) {                                         // la plante verte (pot en terre cuite)
    const lv = v % 2 ? ['#3f8f4a', '#5ab055'] : ['#4c9a3f', '#78bf4f'];
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .42, len = v % 2 ? 34 + (i % 2) * 8 : 26 + (i % 3) * 5, ex = Math.cos(a) * len * .55, ey = -20 + Math.sin(a) * len;
      g.save(); g.translate(ex * .5, -20 + (ey + 20) * .5); g.rotate(a + Math.PI / 2); ol(() => { g.beginPath(); g.ellipse(0, 0, v % 2 ? 4.5 : 7, len * .5, 0, 0, Math.PI * 2); }, lv[i % 2], 1.4); g.restore(); }
    ol(() => { g.beginPath(); g.moveTo(-13, -22); g.lineTo(13, -22); g.lineTo(10, 0); g.lineTo(-10, 0); g.closePath(); }, vgrad(g, -22, 0, ['#d9774a', '#b3552c']));
    rr(g, -15, -25, 30, 5, 2, '#e0865a', ink, 1.4);
  } else {                                                      // le cadre au mur (les Tours, un ballon de rugby, une pinte, le coucher de soleil sur la Dordogne)
    rr(g, -24, -20, 48, 40, 3, v % 2 ? '#c9a14a' : '#6b4423', ink, 1.8); const ix = -19, iy = -15, iw = 38, ih = 30;
    g.save(); rrect(g, ix, iy, iw, ih, 1.5); g.clip();
    const p = v % 4;
    if (p === 0) { g.fillStyle = vgrad(g, iy, iy + ih, ['#9fd3f0', '#e8f4fa']); g.fillRect(ix, iy, iw, ih); ell(g, 0, iy + ih + 6, 26, 14, '#6aa84e'); rr(g, -9, iy + 7, 6, 16, 1, '#d9c39a', ink, 1); rr(g, 2, iy + 10, 6, 13, 1, '#d9c39a', ink, 1); }
    else if (p === 1) { g.fillStyle = '#4f9a45'; g.fillRect(ix, iy, iw, ih); g.save(); g.rotate(-.4); ell(g, 0, 0, 12, 7.5, '#8a4f24'); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-5, 0); g.lineTo(5, 0); g.stroke(); for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(j * 2, -1.6); g.lineTo(j * 2, 1.6); g.stroke(); } g.restore(); }
    else if (p === 2) { g.fillStyle = '#2b3846'; g.fillRect(ix, iy, iw, ih); g.fillStyle = '#ffd25a'; g.fillRect(-6, iy + 9, 12, 15); g.fillStyle = '#fffaf2'; g.fillRect(-6, iy + 6, 12, 4); }
    else { g.fillStyle = vgrad(g, iy, iy + ih, ['#f6a04a', '#f2d27a', '#7fb7d9']); g.fillRect(ix, iy, iw, ih); circ(g, 0, iy + 14, 6, '#ffe7a0'); g.fillStyle = '#3f7d9a'; g.fillRect(ix, iy + 20, iw, 10); }
    g.restore(); g.strokeStyle = ink; g.lineWidth = 1.4; g.strokeRect(ix, iy, iw, ih);
  }
  g.restore();
}
// ---- la salle du Café Maury (le fond, dessiné une fois) : lampes, papier peint, miroir, étagères, comptoir et tireuse, carrelage
function chRoom(g) {
  const ink = DS.ink;
  g.fillStyle = vgrad(g, 0, 250, ['#b9774a', '#cf9461']); g.fillRect(-300, -300, CH_RW + 600, 550);
  for (let x = -300; x < CH_RW + 300; x += 18) { g.fillStyle = 'rgba(120,60,25,.12)'; g.fillRect(x, 0, 6, 250); }
  g.fillStyle = vgrad(g, 250, 332, ['#7a4a26', '#5e3519']); g.fillRect(-300, 250, CH_RW + 600, 82);
  for (let x = -300; x < CH_RW + 300; x += 45) { rr(g, x + 5, 258, 35, 66, 2, 'rgba(255,220,170,.06)', 'rgba(30,15,5,.35)', 1.4); }
  line(g, -300, 250, CH_RW + 300, 250, ink, 2.5); rr(g, -300, 244, CH_RW + 600, 7, 0, '#8a5a32'); line(g, -300, 244, CH_RW + 300, 244, ink, 1.6);
  // la poutre et les trois suspensions
  g.fillStyle = vgrad(g, 0, 20, ['#3e2412', '#5a3519']); g.fillRect(-300, -300, CH_RW + 600, 320); line(g, -300, 20, CH_RW + 300, 20, ink, 2.5);
  for (const lx of [64, 180, 296]) {
    const gl = g.createRadialGradient(lx, 60, 4, lx, 60, 90); gl.addColorStop(0, 'rgba(255,226,150,.5)'); gl.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = gl; g.fillRect(lx - 90, 0, 180, 170);
    line(g, lx, 20, lx, 40, ink, 2); g.beginPath(); g.moveTo(lx - 16, 56); g.lineTo(lx - 7, 40); g.lineTo(lx + 7, 40); g.lineTo(lx + 16, 56); g.closePath(); g.fillStyle = '#2f6b3a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
    circ(g, lx, 58, 5, '#fff3c0');
  }
  // le miroir « CAFÉ MAURY »
  rr(g, 110, 64, 140, 76, 8, '#c9a14a', ink, 2.4); rr(g, 117, 71, 126, 62, 5, vgrad(g, 71, 133, ['#9cc3cf', '#e2f1f4']), ink, 1.4);
  g.save(); rrect(g, 117, 71, 126, 62, 5); g.clip(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(150, 71); g.lineTo(175, 71); g.lineTo(140, 133); g.lineTo(115, 133); g.fill(); g.restore();
  dsText(g, 'CAFÉ', 180, 89, 17, '#7a4a1a', {sh: 'rgba(255,255,255,.6)'}); dsText(g, 'MAURY', 180, 113, 24, '#7a4a1a', {sh: 'rgba(255,255,255,.6)'});
  // les deux étagères
  for (const y of [204, 262]) { rr(g, 88, y, 184, 7, 2, '#8a5a32', ink, 1.8); for (const bx of [96, 264]) { g.beginPath(); g.moveTo(bx, y + 7); g.lineTo(bx, y + 18); g.lineTo(bx + (bx < 180 ? 9 : -9), y + 7); g.fillStyle = '#6b4423'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); } }
  // le comptoir, la barre de cuivre, la tireuse
  g.fillStyle = 'rgba(20,10,5,.25)'; g.fillRect(-300, 420, CH_RW + 600, 14);
  rr(g, -300, 344, CH_RW + 600, 76, 0, vgrad(g, 344, 420, ['#6b4423', '#55331a'])); line(g, -300, 420, CH_RW + 300, 420, ink, 2.5);
  for (let x = -280; x < CH_RW + 300; x += 60) rr(g, x, 352, 50, 52, 3, 'rgba(255,220,170,.05)', 'rgba(30,15,5,.45)', 1.6);
  line(g, -300, 408, CH_RW + 300, 408, '#d4a64a', 3.5); line(g, -300, 410.5, CH_RW + 300, 410.5, 'rgba(90,50,10,.6)', 1);
  rr(g, -300, 330, CH_RW + 600, 14, 0, vgrad(g, 330, 344, ['#c08a52', '#8a5a32'])); line(g, -300, 330, CH_RW + 300, 330, ink, 2.4); line(g, -300, 344, CH_RW + 300, 344, ink, 2);
  rr(g, 158, 324, 44, 7, 2, '#9aa2ad', ink, 1.4);
  rr(g, 170, 288, 20, 38, 4, vgrad(g, 288, 326, ['#eef1f4', '#9aa2ad']), ink, 1.8); rr(g, 164, 284, 32, 8, 3, '#c9cfd6', ink, 1.6);
  for (const [i, c] of [[-1, '#e8453c'], [0, '#ffd23f'], [1, '#2f73b8']]) { const tx0 = 180 + i * 11; line(g, tx0, 296, tx0, 306, '#7d8793', 3); rr(g, tx0 - 3, 272, 6, 16, 2.5, c, ink, 1.3); }
  // le carrelage
  g.fillStyle = '#d9cbb0'; g.fillRect(-300, 434, CH_RW + 600, CH_RH - 434 + 200);
  for (let r = 0, y = 434; y < CH_RH + 40; r++) { const h = 16 + r * 3; for (let x = -300 + (r % 2) * 24; x < CH_RW + 300; x += 48) { g.fillStyle = '#c4b393'; g.fillRect(x, y, 24, h); } y += h; }
  g.fillStyle = vgrad(g, 420, 470, ['rgba(40,20,5,.3)', 'rgba(40,20,5,0)']); g.fillRect(-300, 420, CH_RW + 600, 50);
}

function cacheScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, L, BG = null, BGk = '', sc = 1, ox = 0, oy = 0, auto = null, hidBot = false;
  const L0 = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  const hid = chHid(cfg, q), role = cfg.hid && q && q.n === cfg.hid ? 'hide' : 'seek';
  const X = x => ox + x * sc, Y = y => oy + y * sc, DX = x => (x - ox) / sc, DY = y => (y - oy) / sc;
  const phase = t => t < CH_A0 ? 'intro' : t < CH_A1 ? 'look' : t < S.b0 ? 'dark' : t < CH_B1 ? 'seek' : 'end';
  // le caché : un bot de la partie, ou personne (arcade) → la graine ; un joueur en ligne → ce que son téléphone publie
  function hiderIsHuman() { const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx; if (!cfg.hid || !CTX) return false; const e = CTX.list.find(x => !x.rec && x.q && x.q.n === cfg.hid); return !!(e && !e.q.bot); }
  function resolve(t) {                                         // où est le caché ? (une fois trouvé, ça ne change plus)
    if (S.res) return S.res;
    if (role === 'hide') { if (S.lock && S.spot >= 0) S.res = {spot: S.spot}; return S.res; }
    if (!hidBot) {
      const Lv = typeof LIVE !== 'undefined' && LIVE[hid], gk = (typeof MG_CTX !== 'undefined' && MG_CTX && MG_CTX.gk) || 0;
      if (Lv && Lv.s && (!gk || Lv.k === gk)) { const a = Lv.s.split(',').map(Number); if (a[1] === 1 && a[3] === 1 && a[2] >= 0 && CH_SPOTS[a[2]] && !L.occ.has(a[2])) { S.res = {spot: a[2]}; S.resT = t; return S.res; } }
      if (t < CH_B0 + CH_WAIT) return null;                     // on lui laisse un peu de temps (le réseau)
    }
    S.res = {spot: auto.spot}; S.resT = t; return S.res;
  }
  function hiderWobble(t) {                                     // un coup de sifflet : l'objet bouge un peu
    let wt = -9;
    if (role === 'hide') wt = S.whT;
    else if (hidBot) { for (const w of auto.wh) if (w <= t) wt = w; }
    else { const Lv = typeof LIVE !== 'undefined' && LIVE[hid]; if (Lv && Lv.s) { const a = Lv.s.split(',').map(Number); if (a[1] === 1 && a[4] > S.seenWh) { S.seenWh = a[4]; S.wobT = t; if (!this_.mode && !this_._ghost) L0.snd('whistle'); } } wt = S.wobT; }
    if (role !== 'hide' && hidBot && wt > S.lastWob) { S.lastWob = wt; if (!this_.mode && !this_._ghost && phase(t) === 'seek') L0.snd('whistle'); }
    const k = t - wt; return k >= 0 && k < .7 ? Math.sin(k * 34) * .13 * (1 - k / .7) : 0;
  }
  function rivalState(R) {                                      // [role (1 : caché), trouvé, essais ratés, fini, dernier essai (place), son heure]
    if (R.sc) { const s = R.sc.state(); return [s.role === 'hide' ? 1 : 0, s.found, s.miss, s.found || s.out ? 1 : 0, s.lastTap, s.lastTapT]; }
    if (R.a) { const a = R.a; return a[1] === 1 ? [1, 0, 0, 1, -1, -9] : [0, a[2], a[4], a[2] || a[7] ? 1 : 0, a[5], a[6]]; }
    return [0, 0, 0, 0, -1, -9];
  }
  function tap(t, i) {                                          // un essai sur la place i (un objet de la salle, ou le caché)
    const R0 = resolve(t);
    S.lastTap = i; S.lastTapT = Math.round(t * 1000) / 1000; this_.urgent = true;
    if (R0 && i === R0.spot) { S.found = 1; S.foundT = plan && this_.mode === 'ai' ? plan.tf : Math.round(t * 1000) / 1000;
      if (!this_._ghost && !this_.mode) { L0.snd('fanfare'); L0.vib(60); const b = chBox(i); fx.puff(X(b[0] + b[2] / 2), Y(b[1] + b[3] / 2), 10, 'rgba(255,248,230,.95)', 10 * sc); fx.burst(X(b[0] + b[2] / 2), Y(b[1] + b[3] / 2), 26, {kind: 'star', cols: [DS.gold, '#ffffff', mcol], sp: 240}); ban.show('Trouvé !', DS.gold, `${hid} était déguisé en ${CH_T[CH_SPOTS[i][0]].nm.toLowerCase()} · +${value(t)}`, 1.6); }
      return; }
    S.miss++; S.marks.push({i, t});
    if (S.miss >= CH_LIVES) S.out = 1;
    if (!this_._ghost && !this_.mode) { L0.snd('buzz'); L0.vib(90); const b = chBox(i); popTxt(X(b[0] + b[2] / 2), Y(b[1]) - 8, S.out ? 'Plus d’essais !' : 'Raté !', DS.bad); if (S.out) ban.show('Plus d’essais…', DS.bad, `${hid} reste caché`, 1.4); }
  }
  const value = t => role === 'hide' ? (this_ && this_.mode === 'ai' && plan && plan.hv !== undefined ? plan.hv : 2000 + S.wh * CH_WH) : S.found ? 100 + Math.round((CH_B1 - S.foundT) * CH_PTS) : 0;
  // les boutons du bas (le caché) : les six déguisements, puis le sifflet
  const trayBtn = i => [8 + i * 57.5, 542, 53, 52];
  const whBtn = () => [105, 546, 150, 44];
  return {
    dur: CH_END, hint: role === 'hide' ? 'Choisis ton déguisement en bas, puis ta place dans la salle' : 'Retiens le décor… puis touche l’objet qui n’était pas là !', skin: 'ds',
    bar: t => { const p = S ? phase(t) : 'intro'; return p === 'look' ? 1 - (t - CH_A0) / (CH_A1 - CH_A0) : p === 'seek' ? 1 - (t - S.b0) / (CH_B1 - S.b0) : p === 'end' ? 0 : 1; },
    init(w, h) {
      W = w; H = h; this_ = this; L = chLayout(cfg.seed); auto = chAuto(cfg.seed);
      sc = Math.min(W / CH_RW, H / CH_RH); ox = (W - CH_RW * sc) / 2; oy = (H - CH_RH * sc) / 2;
      S = {role, k: -1, spot: -1, lock: 0, wh: 0, whT: -9, found: 0, foundT: 0, miss: 0, out: 0, marks: [], lastTap: -1, lastTapT: -9, res: null, resT: 0, b0: CH_B0, seenWh: 0, wobT: -9, lastWob: -9, said: {}, rv: {}};
      fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0;
      rivals = mpRivals(this, q, cacheScene, cfg, W, H, 7);
      hidBot = !cfg.hid || !hiderIsHuman();
      dsFonts();
    },
    down(x, y, t) {
      if (this.mode || !S) return; const p = phase(t), dx = DX(x), dy = DY(y);
      if (role === 'hide') {
        if (p === 'look') {
          for (let i = 0; i < CH_T.length; i++) if (chIn(trayBtn(i), dx, dy)) { if (S.k !== i) { S.k = i; S.spot = -1; L0.snd('tok'); } return; }
          if (S.k >= 0) { let best = -1, bd = 1e9; for (const i of chFree(L, S.k)) { const b = chBox(i), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, d = Math.hypot(dx - cx, dy - cy); if ((chIn(b, dx, dy) || d < 26) && d < bd) { bd = d; best = i; } } if (best >= 0) { S.spot = best; L0.snd('pop'); this.urgent = true; } }
        } else if (p === 'seek' && chIn(whBtn(), dx, dy) && S.wh < CH_WHMAX && t - S.whT >= CH_WHCD) { S.wh++; S.whT = Math.round(t * 1000) / 1000; this.urgent = true; L0.snd('whistle'); popTxt(x, y - 30, `+${CH_WH}`, DS.gold); }
        return;
      }
      if (p !== 'seek' || S.found || S.out) return;
      const R0 = resolve(t); if (!R0) return;
      let best = -1, bd = 1e9; for (const i of [...L.occ, R0.spot]) { const b = chBox(i); if (!chIn(b, dx, dy)) continue; const d = Math.hypot(dx - b[0] - b[2] / 2, (dy - b[1] - b[3] / 2) * .7); if (d < bd) { bd = d; best = i; } }   // l'objet le plus proche du doigt
      if (best === R0.spot) { tap(t, best); return; }
      if (best >= 0) { if (S.marks.some(m => m.i === best)) { popTxt(x, y - 20, 'Déjà essayé', '#fff'); return; } tap(t, best); }
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L0.quiet = !!this.mode; S.now = t;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') { if (role !== 'hide' && t >= CH_A1) resolve(t); return; }
      const p = phase(t);
      if (role === 'hide') {
        if (t >= CH_A1 && !S.lock) {                            // la lumière s'éteint : son choix est fait (sinon on choisit pour lui)
          if (S.k < 0) S.k = auto.k; if (S.spot < 0 || CH_SPOTS[S.spot][0] !== S.k) { const fr = chFree(L, S.k); S.spot = fr.includes(auto.spot) ? auto.spot : fr[0]; }
          S.lock = 1; S.res = {spot: S.spot}; this.urgent = true;
          if (!this.mode && !this._ghost) L0.snd('thump');
        }
        if (this.mode === 'ai' && plan && plan.hv !== undefined && t >= CH_B0) { while (S.wh < auto.wh.length && auto.wh[S.wh] <= t) { S.whT = auto.wh[S.wh]; S.wh++; } }
        if (this.mode === 'ai' && t < CH_A1) { S.k = auto.k; if (t > CH_A0 + 3) S.spot = auto.spot; }
      } else {
        if (t >= CH_A1 && !S.res) { if (resolve(t)) S.b0 = Math.max(CH_B0, S.resT); else S.b0 = Math.max(CH_B0, t + dt + .01); }   // la lumière revient quand on sait où il est
        if (this.mode === 'ai' && plan && !S.found && !S.out) { while (plan.ev.length && plan.ev[0].t <= t) { const e = plan.ev.shift(); if (e.find) { const R0 = resolve(t); S.lastTap = R0 ? R0.spot : -1; S.lastTapT = e.t; S.found = 1; S.foundT = plan.tf; } else { S.miss++; S.marks.push({i: e.i, t: e.t}); S.lastTap = e.i; S.lastTapT = e.t; if (S.miss >= CH_LIVES) S.out = 1; } } }
      }
      if (!this.mode && !this._ghost) {                         // les annonces : le début, la fouille, les autres qui trouvent
        if (p === 'look' && !S.said.look) { S.said.look = 1; ban.show(role === 'hide' ? 'À toi de te cacher !' : `${hid} va se cacher…`, DS.gold, role === 'hide' ? 'choisis ton déguisement en bas' : 'retiens bien le décor !', 1.6); L0.snd('ding'); }
        if (p === 'dark' && role !== 'hide' && !S.said.dark) { S.said.dark = 1; L0.snd('thump'); }
        if (p === 'seek' && !S.said.seek) { S.said.seek = 1; if (role !== 'hide') { ban.show(`Trouve ${hid} !`, DS.good, 'touche l’objet qui n’était pas là · 3 essais', 1.5); L0.snd('whistle'); } else ban.show('Ils te cherchent !', DS.bad, 'siffle pour gagner des points… mais tu bouges !', 1.6); }
        if (p === 'end' && !S.said.end) { S.said.end = 1; if (role !== 'hide' && !S.found) { ban.show('Le voilà !', DS.ink, `${hid} était là`, 1.6); L0.snd('quizKo'); } else if (role === 'hide') { const n = rivals.filter(R => !R.rec && rivalState(R)[1]).length; ban.show(n ? `Trouvé par ${n} pote${n > 1 ? 's' : ''}` : 'Personne ne t’a trouvé !', n ? '#fff' : DS.gold, null, 1.6); L0.snd(n ? 'ding' : 'fanfare'); } }
        for (const R of rivals) { if (R.rec) continue; const st = rivalState(R); if (st[0] || !st[1] || S.rv[R.n]) continue; S.rv[R.n] = 1; if (phase(t) === 'seek') { ban.show(role === 'hide' ? `${R.nm} t’a trouvé !` : `${R.nm} a trouvé !`, role === 'hide' ? DS.bad : '#fff', null, 1.1); L0.snd(role === 'hide' ? 'buzz' : 'tok'); } }
      }
      // la fin : tout le monde a fini de chercher (ou le temps est écoulé)
      const seekers = rivals.filter(R => !R.rec && !rivalState(R)[0]), allDone = seekers.every(R => rivalState(R)[3]);
      if (role === 'hide') { if (p === 'seek' && seekers.length && allDone) { if (!S.doneT) S.doneT = t; if (t - S.doneT > 2) this.over = true; } }
      else if ((S.found || S.out) && p === 'seek') { if (!S.doneT) S.doneT = t; if (allDone && t - S.doneT > 1.6) this.over = true; }
      if (t >= CH_END) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, p = phase(t), k = dsK(g), bk = W + 'x' + H + '@' + k + (dsFonts() ? 'f' : '');
      if (BGk !== bk) { BGk = bk; BG = document.createElement('canvas'); BG.width = Math.ceil(W * k); BG.height = Math.ceil(H * k); const bg = BG.getContext('2d'); bg.scale(k, k); bg.save(); bg.translate(ox, oy); bg.scale(sc, sc); chRoom(bg); bg.restore(); }
      g.drawImage(BG, 0, 0, W, H);
      const R0 = S.res, showHider = role === 'hide' ? S.spot >= 0 : (p === 'seek' || p === 'end') && R0, hs = role === 'hide' ? S.spot : R0 ? R0.spot : -1, wob = showHider ? hiderWobble(t) : 0;
      // les objets, du fond vers l'avant (le caché parmi eux, dessiné exactement pareil)
      g.save(); g.translate(ox, oy); g.scale(sc, sc);
      const list = [...L.occ]; if (showHider && hs >= 0 && !list.includes(hs)) list.push(hs);
      list.sort((a, b) => CH_SPOTS[a][2] - CH_SPOTS[b][2] || CH_SPOTS[a][1] - CH_SPOTS[b][1]);
      const revealed = (p === 'end' || (role !== 'hide' && S.found));
      for (const i of list) {
        const [kk, x, y] = CH_SPOTS[i], isH = i === hs && showHider;
        if (isH && revealed && role !== 'hide') continue;       // trouvé : le pote apparaît à sa place (plus bas)
        if (isH && wob) { const T = CH_T[kk], py = T.a === 'c' ? y : y - 2; g.save(); g.translate(x, py); g.rotate(wob); g.translate(-x, -py); chProp(g, kk, x, y, L.vr[i]); g.restore(); }
        else chProp(g, kk, x, y, L.vr[i]);
        if (isH && role === 'hide' && !clean) { const b = chBox(i), pu = .6 + Math.sin(t * 6) * .4; g.strokeStyle = hexA('#ffd23f', .5 + pu * .5); g.lineWidth = 3; g.setLineDash([6, 4]); g.strokeRect(b[0] - 2, b[1] - 2, b[2] + 4, b[3] + 4); g.setLineDash([]); }
      }
      // le caché : les places libres (en pointillés) pour son déguisement
      if (role === 'hide' && p === 'look' && S.k >= 0 && !clean) for (const i of chFree(L, S.k)) { if (i === S.spot) continue; const b = chBox(i), pu = .5 + Math.sin(t * 5 + i) * .5; g.fillStyle = `rgba(255,255,255,${.12 + pu * .12})`; g.fillRect(b[0], b[1], b[2], b[3]); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeRect(b[0], b[1], b[2], b[3]); g.setLineDash([]); }
      // mes essais ratés (une croix sur l'objet), et ceux des autres (une croix à leur couleur, un instant)
      const cross = (i, col, a, s0) => { const b = chBox(i), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, s = s0; g.save(); g.globalAlpha = a; g.lineCap = 'round'; for (const [c, w] of [[ink, 7], [col, 4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx - s, cy - s); g.lineTo(cx + s, cy + s); g.moveTo(cx + s, cy - s); g.lineTo(cx - s, cy + s); g.stroke(); } g.restore(); };
      if (!clean) {
        for (const m of S.marks) cross(m.i, DS.bad, 1, 7 + Math.max(0, .25 - (t - m.t)) * 20);
        if (p === 'seek' || p === 'end') for (const R of rivals) { if (R.rec) continue; const st = rivalState(R); if (st[0] || st[4] < 0 || st[1] && !revealed) continue; const age = t - st[5]; if (age >= 0 && age < 2.2 && st[4] !== hs) cross(st[4], R.col, 1 - age / 2.2, 6); }
      }
      // trouvé (ou la fin) : le pote apparaît à sa place
      if (showHider && hs >= 0 && revealed && role !== 'hide') { const b = chBox(hs), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, r = Math.max(16, Math.min(26, b[3] * .45)), k2 = Math.min(1, (t - (S.found ? S.foundT : CH_B1)) / .3);
        g.save(); g.translate(cx, cy); g.scale(.4 + .6 * easeOut(Math.max(0, k2)), .4 + .6 * easeOut(Math.max(0, k2))); dsPortrait(g, hid, 0, 0, r, {col: (PERSO[hid] && PERSO[hid].c) || DS.paper}); g.restore();
        if (!clean) dsPill(g, cx, b[1] - 12, 18, `Coucou ! (${CH_T[CH_SPOTS[hs][0]].nm.toLowerCase()})`, {fill: DS.gold}); }
      g.restore();
      // le noir : les lumières s'éteignent pendant qu'il se cache
      if (p === 'dark' || (p === 'look' && t > CH_A1 - .4) || (p === 'seek' && t - S.b0 < .5)) {
        const a = p === 'dark' ? Math.min(1, (t - CH_A1) / .35) : p === 'look' ? (t - (CH_A1 - .4)) / .4 * .3 : 1 - (t - S.b0) / .5;
        g.fillStyle = `rgba(8,6,18,${(role === 'hide' ? .55 : .96) * Math.max(0, Math.min(1, a))})`; g.fillRect(0, 0, W, H);
        if (p === 'dark' && !clean) { dsText(g, role === 'hide' ? 'Chut… ne bouge plus !' : 'Les lumières s’éteignent…', W / 2, H * .42, W * .07, '#fff', {out: ink, ow: 5}); dsText(g, role === 'hide' ? 'ils vont te chercher' : t > CH_B0 + .2 ? `${hid} finit de se cacher…` : `${hid} se cache !`, W / 2, H * .5, W * .045, '#ffd23f', {f: DS.body, w: 900}); }
      }
      if (clean) { fx.draw(g); return; }
      // en haut : qui se cache, la phase, mes essais
      const hy = H * .035;
      if (p === 'look' || p === 'intro') dsPill(g, W * .04, hy, H * .042, role === 'hide' ? (S.k < 0 ? '1. Choisis ton déguisement en bas' : S.spot < 0 ? '2. Touche une place en pointillés' : 'Caché ! (tu peux encore changer)') : 'Retiens bien le décor !', {a: 'left', fill: role === 'hide' ? DS.gold : DS.paper});
      else if (p === 'seek' && role !== 'hide') dsPill(g, W * .04, hy, H * .042, S.found ? 'Trouvé !' : S.out ? 'Plus d’essais' : `Trouve ${hid} !`, {a: 'left', fill: S.found ? DS.gold : S.out ? DS.bad : DS.paper, col: S.out ? '#fff' : DS.ink});
      else if (p === 'seek') dsPill(g, W * .04, hy, H * .042, 'Ne bouge plus…', {a: 'left', fill: DS.paper});
      if (role !== 'hide' && (p === 'seek' || p === 'end')) for (let i = 0; i < CH_LIVES; i++) { const on = i < CH_LIVES - S.miss; mpHeart(g, W * (.92 - i * .075), hy, W * .06, on ? '#e8453c' : 'rgba(255,255,255,.35)'); }
      if (p === 'look') { const left = Math.max(0, Math.ceil(CH_A1 - t)); dsText(g, String(left), W * .9, hy + 1, H * .05, '#fff', {out: ink, ow: 5}); }
      // les autres fouilleurs : leur photo, et s'ils ont trouvé
      { const others = rivals.filter(R => !R.rec && !rivalState(R)[0]); others.forEach((R, i) => { const st = rivalState(R), x = W * .06 + i * W * .085, y = H * .09; dsPortrait(g, R.nm, x, y, W * .03, {col: R.col}); if (st[1] || st[3]) { circ(g, x + W * .025, y + W * .022, W * .014 + 1.5, ink); circ(g, x + W * .025, y + W * .022, W * .014, st[1] ? DS.good : DS.bad); } }); }
      // en bas (le caché) : les déguisements, puis le sifflet
      if (role === 'hide' && !this.mode) {
        g.save(); g.translate(ox, oy); g.scale(sc, sc);
        if (p === 'look' || p === 'intro') {
          rr(g, 2, 536, CH_RW - 4, 62, 14, 'rgba(28,27,58,.78)', ink, 2);
          CH_T.forEach((T, i) => { const [bx, by, bw, bh] = trayBtn(i), on = S.k === i; rr(g, bx, by, bw, bh, 9, on ? DS.gold : '#f6f1e4', ink, 1.8);
            const s = Math.min(34 / T.w, 30 / T.h, 1), cy = T.a === 'c' ? by + 20 : by + 34; chProp(g, i, bx + bw / 2, cy, 0, s);
            dsText(g, T.nm, bx + bw / 2, by + bh - 7, 9.5, ink, {f: DS.body, w: 900, sh: false, mw: bw - 4}); });
        } else if (p === 'seek') {
          const [bx, by, bw, bh] = whBtn(), ok = S.wh < CH_WHMAX && t - S.whT >= CH_WHCD;
          rr(g, bx, by + 3, bw, bh, 12, ink); rr(g, bx, by, bw, bh, 12, ok ? '#22a447' : '#8d8a86', ink, 2);
          dsText(g, S.wh >= CH_WHMAX ? 'Plus de sifflet' : `Siffler · +${CH_WH} pts`, bx + bw / 2, by + bh / 2 - 4, 15, '#fff', {sh: 'rgba(0,0,0,.3)'});
          dsText(g, `${S.wh}/${CH_WHMAX} · ton objet bouge !`, bx + bw / 2, by + bh / 2 + 11, 9, 'rgba(255,255,255,.85)', {f: DS.body, w: 800, sh: false});
        }
        g.restore();
      }
      if (role === 'hide' && p === 'seek' && hs >= 0) { const b = chBox(hs), ay = Y(b[1]) - 16 - Math.sin(t * 5) * 3; mpToi(g, X(b[0] + b[2] / 2), ay, W * .1, t); }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .08); drawPops(g, dt);
    },
    value,
    live: () => value(S.now || 0),
    scoreTxt: () => role === 'hide' ? `${ic('eye')} Caché · ${S.wh} coup${S.wh > 1 ? 's' : ''} de sifflet` : S.found ? `${ic('eye')} Trouvé · ${value(0)} pts` : `${ic('eye')} ${CH_LIVES - S.miss} essai${CH_LIVES - S.miss > 1 ? 's' : ''}`,
    endTxt: v => v >= 2000 ? 'Les points arrivent…' : v >= 100 ? `${v} points` : 'Pas trouvé…',
    snap: t => role === 'hide' ? [t, 1, S.spot, S.lock, S.wh, S.whT, S.k] : [t, 0, S.found, S.foundT, S.miss, S.lastTap, S.lastTapT, S.out],
    apply(a) {
      if (a[1] === 1) { S.spot = a[2]; S.lock = a[3]; S.wh = a[4]; S.whT = a[5]; S.k = a[6]; if (S.lock && S.spot >= 0) S.res = {spot: S.spot}; return; }
      S.found = a[2]; S.foundT = a[3]; S.miss = a[4]; S.out = a[7];
      if (a[6] !== S.lastTapT) { S.lastTap = a[5]; S.lastTapT = a[6]; if (a[5] >= 0 && !(S.res && a[5] === S.res.spot) && !S.marks.some(m => m.i === a[5])) S.marks.push({i: a[5], t: a[6]}); }
    },
    ai(v, salt = 1) {                                          // un bot : caché (ses coups de sifflet) ou fouilleur (ses essais, et quand il trouve)
      if (role === 'hide') { plan = {hv: v}; return; }
      const r = seedR(cfg, 919 + salt), occ = [...L ? L.occ : chLayout(cfg.seed).occ], ev = [];
      const pick = () => { for (let n = 0; n < 40; n++) { const i = occ[Math.floor(r() * occ.length)]; if (!ev.some(e => e.i === i)) return i; } return occ[0]; };
      if (v >= 100) { const tf = CH_B1 - Math.min(900, v - 100) / CH_PTS, m = tf - CH_B0 > 4 ? (r() < .45 ? 0 : r() < .6 ? 1 : 2) : 0;
        for (let j = 0; j < m; j++) ev.push({t: CH_B0 + 1 + (tf - CH_B0 - 1.5) * (j + .3 + r() * .4) / m, i: pick()});
        ev.push({t: tf, find: 1}); plan = {tf, ev};
      } else { for (let j = 0; j < CH_LIVES; j++) ev.push({t: CH_B0 + 1.5 + (CH_B1 - CH_B0 - 3) * (j + .2 + r() * .6) / CH_LIVES, i: pick()}); plan = {tf: CH_B1, ev}; }
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => role === 'hide' ? CH_B1 + .5 : plan ? Math.min(CH_END, plan.tf + 1.6) : CH_END,
  };
}
PLACE_GAMES.cache = {
  ghostRec: r => r.k,
  name: 'Cache-cache au Maury', rule: 'Un pote se déguise en objet du Café Maury (une pinte, une bouteille, un tabouret, un fût, une plante ou un cadre) et se cache dans la salle. Les autres ont 10 secondes pour retenir le décor… puis les lumières s’éteignent. Quand elles reviennent, touche l’objet qui n’était pas là ! 3 essais : plus tu le trouves vite, plus tu marques. Celui qui se cache choisit son déguisement en bas, puis sa place ; pendant la fouille, il peut siffler pour gagner des points… mais son objet bouge un peu à chaque fois. Plus ils mettent de temps à le trouver, plus il marque.',
  cfg: duo => {                                             // à plusieurs : un des joueurs se cache (tiré au sort) ; en arcade, c'est un pote (un bot)
    const c = {seed: Math.floor(R() * 2e9)};
    if (Array.isArray(duo) && duo.length >= 2) { c.ord = duo.map(q => q.n); c.hid = duo[Math.floor(R() * duo.length)].n; }
    return c;
  },
  ok: v => Math.round(mgNum(v, 0, 3200, 0)), key: v => v >= 2000 ? v - 2000 : v,
  fmt: v => v >= 2000 ? `${v - 2000} pts (caché)` : v >= 100 ? `${v} pts` : 'pas trouvé',
  sub: v => v >= 2000 ? 'il s’est caché' : v >= 100 ? `trouvé en ${nf(Math.max(0, (CH_B1 - CH_B0) - (v - 100) / CH_PTS), 1)} s` : 'pas trouvé',
  // les points du caché : d'après les fouilleurs (pas trouvé : 1000 ; trouvé tout de suite : 100), plus ses coups de sifflet
  fix: (c, vals) => {
    if (!c.hid || !c.ord || vals.length !== c.ord.length) return vals;
    const h = c.ord.indexOf(c.hid); if (h < 0) return vals;
    const sk = vals.filter((v, i) => i !== h); if (!sk.length) return vals;
    const hidden = sk.reduce((s, v) => s + (v >= 100 && v < 2000 ? 1100 - Math.min(1000, v) : 1000), 0) / sk.length;
    const out = vals.slice(); out[h] = 2000 + Math.min(1150, Math.round(hidden) + Math.max(0, Math.min(CH_WHMAX * CH_WH, vals[h] - 2000)));
    return out;
  },
  bot: (c, q) => {
    if (c.hid && q && q.n === c.hid) return 2000 + chAuto(c.seed).wh.length * CH_WH;    // un bot caché : ses coups de sifflet (le reste vient des autres)
    if (R() < .3) return 0;                                                            // il n'a pas trouvé
    const tf = Math.min(CH_B1 - CH_B0 - .3, 1.5 + Math.pow(R(), 1.3) * 17);           // le temps qu'il a mis
    return 100 + Math.round((CH_B1 - CH_B0 - tf) * CH_PTS);
  },
  sim: (v, c, t) => t >= PLACE_GAMES.cache.dur(v, c) ? {fin: v} : {v: 0},
  dur: v => v >= 2000 ? (CH_B1 + .5) * 1000 : v >= 100 ? (CH_B1 - (v - 100) / CH_PTS + 1.6) * 1000 : CH_B1 * 1000,
  viz: s => `<span class="mv-txt">${ic('eye')} ${s.fin !== undefined ? esc(PLACE_GAMES.cache.fmt(s.fin)) : '…'}</span>`,
  scene: cacheScene,
};
// (les tests : la salle, et un caché en ligne simulé)
window.__chT = {chLayout, chFree, chAuto, chBox, CH_SPOTS, chLive: (n, o) => { if (o) LIVE[n] = o; else delete LIVE[n]; }, chCtx: c => { MG_CTX = c; }};
