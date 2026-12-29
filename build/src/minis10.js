// ================================================================ LES JEUX DU COMPTOIR, VERSION 2
// Les huit premiers mini-jeux (la tireuse, le quad, Dégaine !, la commande, Attrape-pintes, le beer pong, Tape-pinte, la pyramide)
// passent sur le même moteur que les jeux des lieux : un vrai décor, plusieurs manches, des règles en plus, les spectateurs en
// direct, la démo et l'entraînement de l'écran d'avant-partie. Toujours la même règle : tout sort de cfg.seed.

// ---------------------------------------------------------------- le décor commun : derrière le comptoir du Café Maury
function drawMauryBack(g, W, H, top = .44) {
  const yb = H * top;
  g.fillStyle = vgrad(g, 0, yb, ['#2a1710', '#3e2416', '#2c180f']); g.fillRect(0, 0, W, yb);
  // les boiseries et le grand miroir
  for (let i = 0; i < 7; i++) line(g, W * i / 6, 0, W * i / 6, yb, 'rgba(0,0,0,.25)', 2);
  rr(g, W * .06, H * .05, W * .88, yb - H * .1, 10, vgrad(g, H * .05, yb, ['#5d4a3c', '#3c2e25']), '#b8893a', 3);
  g.save(); rrect(g, W * .06, H * .05, W * .88, yb - H * .1, 10); g.clip();
  g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(W * .2, H * .05); g.lineTo(W * .32, H * .05); g.lineTo(W * .14, yb); g.lineTo(W * .02, yb); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(W * .5, H * .05); g.lineTo(W * .55, H * .05); g.lineTo(W * .37, yb); g.lineTo(W * .32, yb); g.closePath(); g.fill();
  // les étagères et les bouteilles
  const cols = ['#2e7d4f', '#7a1f1f', '#c9a227', '#3a5a8c', '#d8d0c0', '#5a2d6e', '#a85a1c', '#1f4d3a'];
  for (let s = 0; s < 2; s++) {
    const y = H * (.16 + s * .13); rr(g, W * .08, y, W * .84, H * .012, 2, '#8a5a32');
    for (let i = 0; i < 13; i++) {
      const x = W * (.11 + i * .062), h = H * (.055 + ((i * 7 + s * 3) % 5) * .008), c = cols[(i + s * 3) % cols.length];
      rr(g, x - W * .016, y - h, W * .032, h, 4, c); rr(g, x - W * .006, y - h - H * .025, W * .012, H * .028, 2, c);
      rr(g, x - W * .012, y - h * .62, W * .024, h * .3, 2, 'rgba(255,248,230,.75)'); line(g, x - W * .008, y - h + 3, x - W * .008, y - 4, 'rgba(255,255,255,.25)', 1.5);
    }
  }
  g.restore();
  // les lampes suspendues
  for (const x of [.22, .5, .78]) {
    line(g, W * x, 0, W * x, H * .03, '#1a100a', 2);
    const gl = g.createRadialGradient(W * x, H * .04, 2, W * x, H * .06, W * .22); gl.addColorStop(0, 'rgba(255,214,140,.55)'); gl.addColorStop(1, 'rgba(255,214,140,0)');
    g.fillStyle = gl; g.fillRect(W * x - W * .25, 0, W * .5, H * .3);
    g.beginPath(); g.moveTo(W * x - W * .045, H * .05); g.lineTo(W * x + W * .045, H * .05); g.lineTo(W * x + W * .02, H * .028); g.lineTo(W * x - W * .02, H * .028); g.closePath(); g.fillStyle = '#c98a2a'; g.fill();
    circ(g, W * x, H * .052, W * .014, '#fff1c8');
  }
}
// l'arrière du bar sous le miroir : le plan de travail, les placards à panneaux, les frigos vitrés
function drawMauryCabinet(g, W, H, y0, y1) {
  g.fillStyle = vgrad(g, y0, y1, ['#3a2215', '#2b190f']); g.fillRect(0, y0, W, y1 - y0);
  rr(g, -4, y0, W + 8, H * .018, 3, '#7a4a26'); line(g, 0, y0 + H * .018, W, y0 + H * .018, 'rgba(0,0,0,.4)', 2);
  for (let i = 0; i < 4; i++) {
    const x = W * (.03 + i * .245), w = W * .21, yy = y0 + H * .04, h = y1 - yy - H * .02;
    if (i === 0 || i === 3) { rr(g, x, yy, w, h, 6, vgrad(g, yy, yy + h, ['#16323a', '#0e2228']), '#9aa1a9', 2); for (let j = 0; j < 3; j++) { const sy = yy + h * (.28 + j * .28); line(g, x + 4, sy, x + w - 4, sy, 'rgba(200,230,240,.35)', 2); for (let k = 0; k < 5; k++) rr(g, x + w * (.1 + k * .17), sy - h * .16, w * .1, h * .15, 3, ['#c9a227', '#2e7d4f', '#7a1f1f', '#d8d0c0', '#3a5a8c'][(k + j + i) % 5]); } }
    else { rr(g, x, yy, w, h, 6, '#4a2c18', 'rgba(255,220,160,.18)', 2); rr(g, x + w * .12, yy + h * .12, w * .76, h * .76, 4, null, 'rgba(255,220,160,.12)', 2); circ(g, x + w * .85, yy + h * .5, 3, '#d9a84a'); }
  }
}
// le comptoir vu de face : plateau en bois verni, façade à panneaux, repose-pieds en laiton
function drawMauryCounter(g, W, H, y0) {
  g.fillStyle = vgrad(g, y0, H, ['#6b3d1e', '#4a2914', '#2e190c']); g.fillRect(0, y0, W, H - y0);
  for (let i = 0; i < 4; i++) rr(g, W * (.04 + i * .24), y0 + H * .05, W * .2, H - y0 - H * .1, 6, null, 'rgba(255,220,160,.16)', 2);
  rr(g, -4, y0 - H * .022, W + 8, H * .03, 6, vgrad(g, y0 - H * .022, y0 + H * .01, ['#c98a4a', '#8a5226']));
  line(g, 0, y0 - H * .02, W, y0 - H * .02, 'rgba(255,240,210,.45)', 2);
  line(g, 0, H - H * .035, W, H - H * .035, '#d9a84a', 5); line(g, 0, H - H * .035 - 2, W, H - H * .035 - 2, 'rgba(255,255,255,.35)', 1.5);
}

// ================================================================ 1. LA TIREUSE : les commandes des potes au comptoir du Maury
// Reda veut sa pinte pêche (à la tireuse, le sirop est déjà au fond), Nathan son maté (en bouteille, ça mousse énormément),
// Lucas V. son Perrier tranche (ça coule vite, presque pas de mousse), Quentin sa pinte de blonde (à la tireuse). Garde le doigt appuyé pour verser, lâche pour arrêter :
// la mousse monte encore un peu après. Le haut doit finir pile sur le trait. Ça déborde : raté.
const TIR = {
  peche: {sp: 1, w: .29, h: .31, os: .085, lo: 60, who: 'Reda', ask: 'Ma pinte pêche, comme d’hab !', nm: 'Pinte pêche', pr: '6,50 €'},
  mate: {sp: 1.12, w: .21, h: .33, os: .15, lo: 54, who: 'Nathan', ask: 'Un maté, s’il te plaît !', nm: 'Maté', pr: '4,50 €'},
  perrier: {sp: 1.38, w: .27, h: .22, os: .04, lo: 50, who: 'Lucas V.', ask: 'Un Perrier tranche !', nm: 'Perrier tranche', pr: '3 €'},
  blonde: {sp: 1.06, w: .29, h: .31, os: .1, lo: 58, who: 'Quentin', ask: 'Une pinte de blonde !', nm: 'Pinte blonde', pr: '5,50 €'},
};
const TIR_N = 4, TIR_K = [...Array(TIR_N).keys()], TIR_ARR = .9, TIR_SET = 1.6, TIR_MAX = 7, TIR_OVER = 500;   // 4 verres : un par pote
const tirLv = (k, u) => u <= 0 ? 0 : TIR[k].sp * (21 * u + 14 * u * u);            // le niveau (en %) après u secondes de versage
const tirOs = (k, u) => u <= 0 ? 0 : TIR[k].sp * (21 + 28 * u) * TIR[k].os;         // ce que la mousse monte encore après
const tirFin = (k, u) => tirLv(k, u) + tirOs(k, u);
function tirPlan(seed) {
  const r = mulberry((seed ^ 0x51ed27) >>> 0), ks = ['peche', 'mate', 'perrier', 'blonde'].sort(() => r() - .5);
  return {ks, line: ks.map(k => Math.round(TIR[k].lo + r() * 26)), who: ks.map(k => TIR[k].who)};
}
const tirPen = (fin, line) => fin > 100 ? TIR_OVER : Math.min(TIR_OVER, Math.round(Math.abs(fin - line) * 10));
// les versages d'un bot qui fait pile « v » (même résultat partout : tiré de la graine, pas du joueur)
function tirBot(cfg, v) {
  const P = tirPlan(cfg.seed), r = seedR(cfg, 31), nO = Math.min(TIR_N, Math.floor(v / TIR_OVER)), over = TIR_K.slice().sort(() => r() - .5).slice(0, nO);
  let rest = v - nO * TIR_OVER; const free = TIR_K.filter(i => !over.includes(i)), parts = TIR_K.map(() => 0);
  free.forEach((i, j) => { const p = j === free.length - 1 ? rest : Math.min(rest, Math.round(rest * (.2 + r() * .5))); parts[i] = p; rest -= p; });
  return TIR_K.map(i => {
    const k = P.ks[i], ln = P.line[i], start = .3 + r() * .45;
    let fin = over.includes(i) ? 103 + r() * 5 : ln + (ln + parts[i] / 10 > 99.5 || r() < .5 ? -1 : 1) * parts[i] / 10;
    let a = 0, b = TIR_MAX - start; for (let j = 0; j < 40; j++) { const m = (a + b) / 2; if (tirFin(k, m) < fin) a = m; else b = m; }
    return {start, u: (a + b) / 2};
  });
}
const TIR_COL = {
  peche: {liq: ['#ffc46a', '#f59b45', '#e0782f'], foam: ['#fffaf3', '#ffefdf', '#f9d6b4'], bub: 'rgba(255,240,215,.55)'},
  mate: {liq: ['#f0bd57', '#d18d2c', '#a5621b'], foam: ['#fffdf6', '#fff3d9', '#f0d7a3'], bub: 'rgba(255,245,215,.5)'},
  blonde: {liq: ['#ffe680', '#f7c63d', '#e3a01f'], foam: ['#fffdf6', '#fff6e2', '#f6e2b4'], bub: 'rgba(255,248,220,.55)'},
  perrier: {liq: ['rgba(214,240,255,.38)', 'rgba(196,230,248,.42)', 'rgba(176,218,240,.48)'], foam: ['rgba(255,255,255,.9)', 'rgba(240,250,255,.7)', 'rgba(220,240,252,.4)'], bub: 'rgba(255,255,255,.85)'},
};
function drawTirGlass(g, k, cx, by, W, H, lv, foam, ln, t) {
  const gw = W * TIR[k].w, gh = H * TIR[k].h, top = by - gh, base = k === 'perrier' ? .1 : .05, C = TIR_COL[k];
  const path = () => {
    g.beginPath();
    if (k === 'peche' || k === 'blonde') { g.moveTo(cx - gw * .38, by); g.lineTo(cx - gw * .5, by - gh * .82); g.quadraticCurveTo(cx - gw * .55, by - gh * .9, cx - gw * .5, top); g.lineTo(cx + gw * .5, top); g.quadraticCurveTo(cx + gw * .55, by - gh * .9, cx + gw * .5, by - gh * .82); g.lineTo(cx + gw * .38, by); }
    else if (k === 'mate') { g.moveTo(cx - gw * .42, by); g.lineTo(cx - gw * .48, top); g.lineTo(cx + gw * .48, top); g.lineTo(cx + gw * .42, by); }
    else { g.moveTo(cx - gw * .4, by); g.lineTo(cx - gw * .47, top); g.lineTo(cx + gw * .47, top); g.lineTo(cx + gw * .4, by); }
    g.closePath();
  };
  const ih = gh * (1 - base - .02), y = l => by - gh * base - ih * Math.min(1.06, l / 100);
  path(); g.fillStyle = 'rgba(220,235,245,.16)'; g.fill();
  g.save(); path(); g.clip();
  const L = k === 'peche' ? Math.max(lv, 7) : lv;                       // le sirop de pêche attend déjà au fond de la pinte
  if (L > 0) {
    const yl = y(L), yf = y(L + foam), yb = by - gh * base;
    g.fillStyle = vgrad(g, yl, yb, C.liq); g.fillRect(cx - gw, yl, gw * 2, yb - yl);
    if (k === 'peche') { const ys = y(Math.min(L, 12)); g.fillStyle = vgrad(g, ys, yb, ['rgba(255,120,110,0)', 'rgba(255,110,100,.75)', '#ff7f6e']); g.fillRect(cx - gw, ys, gw * 2, yb - ys); }
    const nb = k === 'perrier' ? 34 : 14;
    for (let i = 0; i < nb; i++) { const bx = cx + ((i * 37) % 100 / 100 - .5) * gw * .8, ph = (t * (.5 + (i % 4) * .2) * (k === 'perrier' ? 1.8 : 1) + i * .37) % 1, byy = yb - (yb - yl) * ph; if (byy > yl + 3) circ(g, bx, byy, (k === 'perrier' ? 1.1 : 1.4) + (i % 3) * .6, C.bub); }
    if (foam > 0) { g.fillStyle = vgrad(g, yf, yl + 4, C.foam); g.fillRect(cx - gw, yf, gw * 2, yl - yf + 4); if (k !== 'perrier') for (let i = 0; i < 9; i++) circ(g, cx + (i / 8 - .5) * gw * .9, yf + 2 + (i % 2) * 2, gw * .06, C.foam[0]); else for (let i = 0; i < 16; i++) circ(g, cx + ((i * 53) % 100 / 100 - .5) * gw * .85, yf + 1 + (i % 3) * 1.5, 1.6, 'rgba(255,255,255,.9)'); }
  }
  if (k === 'perrier') for (let i = 0; i < 2; i++) { const iy = Math.max(y(Math.max(L, 8)) + 4, top + gh * .2) + i * gh * .16, ix = cx + (i ? .12 : -.14) * gw; g.save(); g.translate(ix, iy); g.rotate(i ? .3 : -.2); rr(g, -gw * .13, -gw * .1, gw * .26, gw * .22, 5, 'rgba(235,248,255,.5)', 'rgba(255,255,255,.75)', 1.5); g.restore(); }
  g.restore();
  // le verre lui-même : reflets, bord, fond épais
  line(g, cx - gw * .3, top + gh * .12, cx - gw * .34, by - gh * .2, 'rgba(255,255,255,.5)', 5); line(g, cx - gw * .22, top + gh * .1, cx - gw * .24, top + gh * .3, 'rgba(255,255,255,.4)', 3);
  rr(g, cx - gw * .36, by - gh * base, gw * .72, gh * base, 3, 'rgba(230,240,250,.5)');
  path(); g.lineJoin = 'round'; g.strokeStyle = DS.ink; g.lineWidth = 3.5; g.stroke();
  ell(g, cx, top, gw * .5, gh * .018, 'rgba(255,255,255,.18)');
  if (k === 'perrier') {                                                // la tranche de citron, plantée sur le bord
    const lx = cx + gw * .42, ly = top + gh * .02, lr = gw * .24; g.save(); g.translate(lx, ly); g.rotate(-.35);
    g.beginPath(); g.arc(0, 0, lr, Math.PI * .05, Math.PI * .95); g.closePath(); g.fillStyle = '#f7d84a'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2.2; g.stroke();
    g.beginPath(); g.arc(0, 0, lr * .82, Math.PI * .08, Math.PI * .92); g.closePath(); g.fillStyle = '#fff2a6'; g.fill();
    for (let i = 1; i < 6; i++) { const a = Math.PI * (.08 + .84 * i / 6); line(g, 0, 0, Math.cos(a) * lr * .8, Math.sin(a) * lr * .8, '#f2c933', 1.5); }
    rr(g, -lr * .1, -lr * .14, lr * .2, lr * .22, 2, '#fff2a6'); g.restore();
  }
  // le trait
  if (ln !== null) {
    const yt = y(ln); g.setLineDash([10, 6]); g.lineCap = 'butt'; for (const [c, lw] of [[DS.ink, 6.5], [DS.bad, 3.5]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(cx - gw * .62, yt); g.lineTo(cx + gw * .6, yt); g.stroke(); } g.setLineDash([]);
    if (!window.__thumbClean) dsPill(g, cx + gw * .62 + 2, yt, H * .032, 'le trait', {a: 'left', fill: DS.bad, col: '#fff'});
  }
  return y;
}
function drawTirBottle(g, k, x, y, s, ang) {                            // la bouteille (centre x, y ; hauteur s), penchée de « ang »
  const w = s * (k === 'mate' ? .28 : .34), gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  (k === 'mate' ? ['#4a2a0e', '#8a5622', '#5a3412', '#3a2008'] : ['#1d5e27', '#4cab58', '#2a7a36', '#174d20']).forEach((c, i) => gr.addColorStop(i / 3, c));
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(-w / 2, s * .5); g.lineTo(-w / 2, -s * .02); g.quadraticCurveTo(-w / 2, -s * (k === 'mate' ? .2 : .14), -w * .17, -s * .3); g.lineTo(-w * .16, -s * .48); g.lineTo(w * .16, -s * .48); g.lineTo(w * .17, -s * .3); g.quadraticCurveTo(w / 2, -s * (k === 'mate' ? .2 : .14), w / 2, -s * .02); g.lineTo(w / 2, s * .5); g.closePath();
  g.fillStyle = gr; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2.4; g.lineJoin = 'round'; g.stroke();
  rr(g, -w * .2, -s * .53, w * .4, s * .055, 2, k === 'mate' ? '#e8b632' : '#d6dbe0', DS.ink, 1.6);
  line(g, -w * .3, -s * .05, -w * .3, s * .4, 'rgba(255,255,255,.35)', 3);
  if (k === 'mate') { rr(g, -w / 2, s * .02, w, s * .26, 2, '#f6e6ab', DS.ink, 1.4); dsText(g, 'MATÉ', 0, s * .15, s * .1, '#5a3412', {sh: false, mw: w * .9}); }
  else { rr(g, -w / 2, s * .08, w, s * .2, 2, '#f7f2e4', DS.ink, 1.4); for (let i = 0; i < 6; i++) circ(g, -w * .3 + (i % 3) * w * .3, s * (.14 + Math.floor(i / 3) * .08), s * .018, '#4cab58'); }
  g.restore();
  return [x + s * .5 * Math.sin(ang), y - s * .5 * Math.cos(ang)];       // le goulot
}
function tireuseScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const GY = () => H * .735;
  function start(t) { S.ph = 'pour'; S.phT = t; S.pourT = -1; S.u = -1; S.lv = 0; S.os = 0; }
  function release(t, u) {
    const k = P.ks[S.r], ln = P.line[S.r], fin = tirFin(k, u), pen = tirPen(fin, ln);
    S.u = u; S.lv = tirLv(k, u); S.os = tirOs(k, u); S.fin = fin; S.pens[S.r] = pen; S.ph = 'set'; S.phT = t;
    const d = Math.abs(fin - ln);
    const msg = fin > 100 ? 'Ça déborde !' : d <= 1.5 ? 'PILE AU TRAIT !' : d <= 5 ? (k === 'peche' || k === 'blonde' ? 'Bien tirée !' : 'Bien servi !') : fin < ln ? 'Pas assez…' : k === 'perrier' ? 'Trop plein !' : 'Trop de mousse !';
    S.say = fin > 100 ? 'Eh, ça coule partout !' : d <= 1.5 ? (k === 'peche' ? 'Ah, la pinte pêche parfaite !' : k === 'blonde' ? 'Ah, une blonde comme il faut !' : k === 'mate' ? 'Parfait, merci chef !' : 'Nickel, avec la tranche !') : d <= 5 ? 'Merci, nickel.' : fin < ln ? 'Tu radines ?' : k === 'mate' ? 'Ça mousse de partout !' : k === 'perrier' ? 'Tu l’as rempli à ras !' : 'C’est que de la mousse !';
    ban.show(msg, fin > 100 || d > 10 ? DS.bad : d <= 1.5 ? DS.gold : DS.good, fin > 100 ? 'raté' : `${nf(d, 1)} % du trait`, 1.3);
    if (d <= 1.5 && fin <= 100) { L.snd('fanfare'); fx.burst(W / 2, GY() - H * .2, 26, {cols: [DS.gold, '#ffffff', DS.good], sp: 230, life: .9}); fx.burst(W / 2, GY() - H * .2, 8, {kind: 'star', cols: [DS.gold], sp: 160, life: .8}); } else L.snd(fin > 100 ? 'splash' : d <= 5 ? 'ding' : 'quizKo');
    if (fin > 100) fx.burst(W / 2, GY() - H * TIR[k].h, 30, {kind: 'dot', cols: k === 'perrier' ? ['#e6f6ff', '#ffffff', '#bfe6f7'] : ['#ffe9a8', '#fffdf5', TIR_COL[k].liq[1]], sp: 200, life: .9, grav: 500, sz: 4});
    L.vib(fin > 100 ? 80 : 25);
  }
  return {
    skin: 'ds', dur: TIR_N * (TIR_ARR + TIR_MAX + TIR_SET) + .5, hint: 'Maintiens pour verser, lâche avant le trait : la mousse monte encore',
    bar: t => S.ph === 'pour' && S.pourT < 0 ? 1 - (t - S.phT) / TIR_MAX : S.r >= TIR_N ? 0 : 1 - S.r / TIR_N,
    init(w, h) { W = w; H = h; P = tirPlan(cfg.seed); S = {r: 0, ph: 'arr', phT: 0, pourT: -1, u: -1, lv: 0, os: 0, fin: 0, pens: [], say: ''}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) { if (this.mode || S.ph !== 'pour' || S.pourT >= 0) return; S.pourT = t; L.snd('click'); L.vib(10); },
    up(x, y, t) { if (this.mode || S.ph !== 'pour' || S.pourT < 0 || S.u >= 0) return; release(t, t - S.pourT); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv' || S.r >= TIR_N) return;
      if (S.ph === 'arr' && t - S.phT >= TIR_ARR) start(t);
      if (S.ph === 'pour') {
        const k = P.ks[S.r];
        if (this.mode === 'ai' && plan && S.pourT < 0 && t - S.phT >= plan[S.r].start) S.pourT = t;
        if (S.pourT >= 0 && S.u < 0) {
          const u = t - S.pourT; S.lv = tirLv(k, u); S.os = 0;
          if (this.mode === 'ai' && plan && u >= plan[S.r].u) release(t, plan[S.r].u);
          else if (tirLv(k, u) >= 106) release(t, u);
        } else if (S.pourT < 0 && t - S.phT >= TIR_MAX) release(t, 0);
      }
      if (S.ph === 'set' && t - S.phT >= TIR_SET) { S.r++; S.say = ''; if (S.r >= TIR_N) { this.over = true; S.ph = 'end'; } else { S.ph = 'arr'; S.phT = t; S.lv = 0; S.os = 0; S.u = -1; S.pourT = -1; } }
    },
    draw(g, t) {
      const dt = 1 / 60, gy = GY(), r = Math.min(TIR_N - 1, S.r), k = P.ks[r], who = P.who[r];
      bgLayer(g, W, H, BG, 'tir2' + (dsFonts() ? 'f' : ''), g => {    // (refonte) le même comptoir que La commande, avec la carte des potes et la grille de l'égouttoir
        cmdPaintBar(g, W, H, {yb: .46, yc: .79, noCard: 1, noTap: 1});
        const ink = DS.ink, ax = W * .03, ay = H * .335, aw = W * .3, ah = H * .14;
        line(g, ax + aw * .2, ay, ax + aw * .5, ay - H * .02, '#2a1a10', 1.4); line(g, ax + aw * .8, ay, ax + aw * .5, ay - H * .02, '#2a1a10', 1.4);
        rr(g, ax - 2, ay - 2, aw + 4, ah + 4, 7, ink); rr(g, ax, ay, aw, ah, 6, '#9a6a3a'); rr(g, ax + 5, ay + 5, aw - 10, ah - 10, 3, '#2c3833');
        dsText(g, 'La carte', ax + aw / 2, ay + ah * .17, ah * .15, '#f3efe2', {f: DS.hand, w: 400, sh: false});
        ['peche', 'blonde', 'mate', 'perrier'].forEach((k, i) => { const yy = ay + ah * (.38 + i * .155); dsText(g, TIR[k].nm, ax + aw * .08, yy, ah * .1, '#f3efe2', {f: DS.hand, w: 400, sh: false, a: 'left', mw: aw * .6}); dsText(g, TIR[k].pr, ax + aw * .93, yy, ah * .1, DS.gold, {f: DS.hand, w: 400, sh: false, a: 'right'}); });
        rr(g, W * .3, H * .755, W * .4, H * .026, 5, vgrad(g, H * .755, H * .781, ['#c9d0d6', '#8f979e']), ink, 2); for (let i = 0; i < 12; i++) line(g, W * (.315 + i * .0337), H * .76, W * (.315 + i * .0337), H * .776, '#5f666d', 2);
      });
      // la colonne de la tireuse, la poignée qui bascule quand ça coule
      const pouring = S.ph === 'pour' && S.pourT >= 0 && S.u < 0, cx = W / 2, sy = H * .415, tap = k === 'peche' || k === 'blonde';
      rr(g, cx - W * .055, H * .25, W * .11, H * .165, 9, vgrad(g, H * .25, H * .415, ['#f1f4f6', '#a3acb4', '#dfe4e8']), DS.ink, 2.5); line(g, cx - W * .03, H * .265, cx - W * .03, H * .4, 'rgba(255,255,255,.7)', 3);
      circ(g, cx, H * .315, W * .04 + 2, DS.ink); circ(g, cx, H * .315, W * .04, '#a32a2a'); circ(g, cx, H * .315, W * .03, '#c23a35'); dsText(g, 'M', cx, H * .317, W * .042, DS.gold, {out: DS.ink, ow: 2.5, sh: false});
      rr(g, cx - W * .016, sy - H * .005, W * .032, H * .045, 4, '#c3cad0', DS.ink, 2); rr(g, cx - W * .024, sy + H * .033, W * .048, H * .014, 3, '#8a939b', DS.ink, 1.8);
      g.save(); g.translate(cx, H * .25); g.rotate(!tap ? 0 : pouring ? .55 : S.ph === 'set' && t - S.phT < .2 ? .55 * (1 - (t - S.phT) / .2) : 0);
      rr(g, -W * .017, -H * .087, W * .034, H * .087, 6, vgrad(g, -H * .087, 0, ['#e0463a', '#8e2420']), DS.ink, 2); rr(g, -W * .024, -H * .104, W * .048, H * .027, 6, DS.gold, DS.ink, 2); g.restore();
      // le verre arrive, se remplit, puis repart vers le client
      let gx = cx;
      if (S.ph === 'arr') gx = cx + (1 - easeOut((t - S.phT) / TIR_ARR)) * W * .7;
      if (S.ph === 'set' && t - S.phT > TIR_SET - .45) gx = cx - easeOut((t - S.phT - (TIR_SET - .45)) / .45) * W * .75;
      // la mousse : pendant le versage on en voit une partie, le reste monte après qu'on a lâché (le haut final = le score)
      const foam = S.ph === 'set' ? Math.min(108 - S.lv, S.os * (.55 + .45 * easeOut((t - S.phT) / .5))) : S.lv > 0 ? Math.min(108 - S.lv, tirOs(k, t - S.pourT) * .55) : 0;
      if (S.ph !== 'end') {
        const yOf = drawTirGlass(g, k, gx, gy, W, H, S.lv, foam, S.ph === 'set' && t - S.phT > 1 ? null : P.line[r], t), C = TIR_COL[k];
        if (!tap && S.ph !== 'end') {                                  // la bouteille, tenue par le barman, qui se penche pour verser
          const tilt = pouring ? 1 : S.ph === 'set' ? 1 - clamp01((t - S.phT) / .25) : 0, ang = -.3 - tilt * 2.05 + (pouring ? Math.sin(t * 9) * .02 : 0);
          const enter = S.ph === 'arr' ? easeOut((t - S.phT) / TIR_ARR) : S.ph === 'set' && t - S.phT > TIR_SET - .45 ? 1 - easeOut((t - S.phT - (TIR_SET - .45)) / .45) : 1;
          const bx0 = cx + W * .19 + (1 - enter) * W * .5, by0 = H * .29, bs = H * .2;
          line(g, W * 1.1, H * .17, bx0 + W * .02, by0 + H * .01, DS.ink, W * .07 + 5); line(g, W * 1.1, H * .17, bx0 + W * .02, by0 + H * .01, '#f4f1ea', W * .07); line(g, W * 1.1, H * .16, bx0 + W * .04, by0 - H * .005, 'rgba(255,255,255,.5)', W * .012);
          const [mx, my] = drawTirBottle(g, k, bx0, by0, bs, ang);
          circ(g, bx0 + W * .015, by0 + H * .015, W * .04 + 2, DS.ink); circ(g, bx0 + W * .015, by0 + H * .015, W * .04, '#f2cba8'); for (let i = 0; i < 3; i++) rr(g, bx0 - W * .03 + i * W * .02, by0 - H * .005 + i * H * .01, W * .045, H * .014, 5, '#ebbf98', DS.ink, 1.4);
          if (pouring) { const ys = yOf(S.lv + foam); g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - W * .015, my + H * .02, gx, ys); g.strokeStyle = k === 'perrier' ? 'rgba(220,242,255,.85)' : C.liq[1]; g.lineWidth = 5; g.stroke(); fx.burst(gx, ys, 1, {kind: 'dot', cols: k === 'perrier' ? ['#ffffff', '#dff3ff'] : ['#fff8e0', '#ffe39a'], sp: 70, life: .25, grav: 200, sz: 2.5}); }
        }
        if (pouring && tap) { const ys = yOf(S.lv + foam); g.fillStyle = vgrad(g, sy + H * .045, ys, ['#ffd86b', '#f0a21b']); g.fillRect(cx - 3, sy + H * .045, 6, Math.max(0, ys - sy - H * .045)); fx.burst(cx, ys, 1, {kind: 'dot', cols: ['#fff8e0', '#ffe39a'], sp: 60, life: .25, grav: 200, sz: 2.5}); }
        if (S.ph === 'set' && S.fin > 100 && t - S.phT < 1.2) { const yt = yOf(100); g.fillStyle = 'rgba(255,248,225,.9)'; for (let i = 0; i < 3; i++) rr(g, gx + (i - 1) * W * .09 - 6, yt, 12, H * .05 * clamp01((t - S.phT) * 2), 6, '#fff6dc'); }
      }
      // le client et sa commande
      if (who && S.ph !== 'end') {
        const fxp = W * .13, fyp = H * .085, say = S.say || (S.ph === 'arr' || S.ph === 'pour' ? TIR[k].ask : '');
        dsPortrait(g, who, fxp, fyp, W * .07, {tag: who, tagCol: (PERSO[who] && PERSO[who].c) || DS.gold});
        if (say && !window.__thumbClean) { dsBubble(g, W * .26, H * .04, W * .6, H * .068, [W * .2, H * .085]); dsText(g, say, W * .56, H * .075, W * .038, DS.ink, {f: DS.body, w: 800, sh: false, mw: W * .54}); }
      }
      // les trois verres de la partie, en haut à droite
      for (let i = 0; i < TIR_N; i++) {                               // les quatre verres de la partie : un sous-bock chacun sur le comptoir
        const bx = W * (.66 + i * .09), byy = H * .79, p = S.pens[i];
        ell(g, bx, byy + 4, W * .043, H * .013, 'rgba(0,0,0,.35)'); ell(g, bx, byy, W * .043 + 2, H * .013 + 2, DS.ink); ell(g, bx, byy, W * .043, H * .013, p === undefined ? '#efe3c6' : p >= TIR_OVER ? DS.bad : p <= 15 ? DS.gold : p <= 50 ? DS.good : '#c79a63'); ell(g, bx, byy - H * .003, W * .03, H * .006, 'rgba(255,255,255,.35)');
        dsText(g, p === undefined ? String(i + 1) : p >= TIR_OVER ? '✗' : p <= 15 ? '★' : nf(p / 10, 1), bx, byy - H * .03, W * (p === undefined || p >= TIR_OVER || p <= 15 ? .04 : .033), p === undefined ? 'rgba(255,255,255,.7)' : p <= 15 ? DS.gold : '#fff', {out: DS.ink, ow: 3});
      }
      if (S.ph === 'pour' && S.pourT < 0 && !this.mode) { const k2 = (t * 1.5) % 1; g.globalAlpha = .9 - k2 * .6; g.beginPath(); g.arc(W * .5, H * .875, W * .05 + k2 * W * .05, 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke(); g.globalAlpha = 1; dsPill(g, W * .5, H * .875, H * .05, 'Maintiens le doigt', {fill: DS.gold, icon: (gg, x, y, sz) => { circ(gg, x, y, sz * .42 + 1.5, DS.ink); circ(gg, x, y, sz * .42, '#fff'); circ(gg, x, y, sz * .2, DS.bad); }}); txf(g, k === 'mate' ? 'attention, le maté mousse beaucoup !' : k === 'perrier' ? 'ça coule vite, presque pas de mousse' : k === 'blonde' ? 'à la tireuse, une belle blonde avec son col' : 'à la tireuse, le sirop est déjà au fond', W * .5, H * .935, W * .03, 'rgba(255,255,255,.8)', {w: 700}); }
      fx.draw(g); ban.draw(g, W, H * .89, dt, W * .08); drawPops(g, dt);
    },
    value: () => { let s = 0; for (let i = 0; i < TIR_N; i++) s += S.pens[i] === undefined ? TIR_OVER : S.pens[i]; return s; },
    live: () => S.pens.length, endT: () => plan ? plan.end : 0,
    scoreTxt: () => `${ic('beer-stein')} ${Math.min(TIR_N, S.pens.length)}/${TIR_N}`, endTxt: v => v === 0 ? 'Quatre verres parfaits !' : `${nf(v / 10, 1)} % d’écart au total`,
    snap: t => [t, S.r, ['arr', 'pour', 'set', 'end'].indexOf(S.ph), S.phT, S.pourT, S.u, ...TIR_K.map(i => S.pens[i] === undefined ? -1 : S.pens[i])],
    apply(a) {
      const [t, r, ph, phT, pourT, u] = a, ps = a.slice(6, 6 + TIR_N), was = S.ph, wasR = S.r;
      S.r = Math.min(TIR_N, r); S.ph = ['arr', 'pour', 'set', 'end'][ph] || 'arr'; S.phT = phT; S.pourT = pourT; S.u = u;
      const k = P.ks[Math.min(TIR_N - 1, S.r)];
      if (S.ph === 'pour' && pourT >= 0) S.lv = tirLv(k, t - pourT); else if (S.ph === 'set') { S.lv = tirLv(k, u); S.os = tirOs(k, u); S.fin = S.lv + S.os; } else { S.lv = 0; S.os = 0; }
      ps.forEach((p, i) => { if (p >= 0) S.pens[i] = p; });
      if (S.ph === 'set' && (was !== 'set' || wasR !== S.r)) { const d = Math.abs(S.fin - P.line[S.r]); ban.show(S.fin > 100 ? 'Ça déborde !' : d <= 1.5 ? 'PILE AU TRAIT !' : `${nf(d, 1)} %`, S.fin > 100 ? DS.bad : d <= 1.5 ? DS.gold : '#fff', null, 1.1); }
    },
    ai(v) {
      plan = tirBot(cfg, v); let e = 0; plan.forEach(p => { e += TIR_ARR + p.start + p.u + TIR_SET; }); plan.end = e;
    },
  };
}
PLACE_GAMES.tireuse = {
  name: 'La tireuse', rule: 'Quatre commandes au comptoir du Café Maury : la pinte pêche de Reda et la pinte blonde de Quentin (à la tireuse), le maté de Nathan et le Perrier tranche de Lucas V. (à la bouteille). Garde le doigt appuyé pour verser, lâche pour arrêter… mais la mousse monte encore après : beaucoup pour le maté, presque pas pour le Perrier. Le haut doit finir pile sur le trait rouge. Si ça déborde, le verre est raté. Le plus petit écart sur les trois verres gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, TIR_N * TIR_OVER, TIR_N * TIR_OVER)), key: v => -v,
  fmt: v => v === 0 ? 'Parfait !' : nf(v / 10, 1) + ' % d’écart', sub: v => { const o = Math.floor(v / TIR_OVER); return o ? `${o} verre${o > 1 ? 's' : ''} débordé${o > 1 ? 's' : ''}` : `sur les ${TIR_N} verres`; },
  bot: () => { let s = 0; for (let i = 0; i < TIR_N; i++) s += R() < .05 ? TIR_OVER : Math.min(150, Math.round(Math.abs(mgGauss()) * 32)); return s; },
  sim: (v, c, t) => { let e = 0; const end = tirBot(c, v).map(p => (e += TIR_ARR + p.start + p.u + TIR_SET)); const n = end.filter(x => x * 1000 <= t).length; return n >= TIR_N ? {fin: v} : {v: n}; },
  dur: (v, c) => { let e = 0; tirBot(c, v).forEach(p => { e += TIR_ARR + p.start + p.u + TIR_SET; }); return e * 1000 + 300; },
  viz: s => { const n = s.fin !== undefined ? TIR_N : s.v || 0; return `<span class="mv-txt">${ic('beer-stein')} ${n}/${TIR_N}</span>`; },
  scene: tireuseScene,
};

// ================================================================ 2. LA COURSE DE QUAD : du chemin des Tours jusqu'à la ligne d'arrivée
// Tape pour mettre les gaz (en alternant gauche / droite, ça pousse plus fort). Trois bosses : pendant le saut, LÂCHE les gaz
// pour une réception parfaite (sinon tu te plantes à l'atterrissage). La flaque de boue freine. Le plus rapide à l'arrivée ; le
// fantôme de Garo montre son temps.
const QD_D = 540, QD_MAX = 48, QD_GARO = 31, QD_JUMPS = [44, 92, 146, 196, 250, 304, 356, 410, 466], QD_JL = 9, QD_MUD = [[112, 126], [222, 238], [326, 342], [432, 448]], QD_MID = 278;
const qdAir = x => QD_JUMPS.findIndex(j => x > j && x < j + QD_JL);
const qdMud = x => QD_MUD.some(([a, b]) => x > a && x < b);
function qdH(x) {                                         // la hauteur du terrain (en m) : petites bosses, tremplins, sauts
  let h = Math.sin(x * .09) * .5 + Math.sin(x * .23 + 1) * .25;
  for (const j of QD_JUMPS) { if (x > j - 7 && x <= j) h += 2.2 * (x - j + 7) / 7; else if (x > j && x < j + QD_JL) { const u = (x - j) / QD_JL; h += 2.2 * (1 - u) + 3.2 * u * (1 - u) * 4 * .5; } }
  return h;
}
const qdGround = x => { let h = Math.sin(x * .09) * .5 + Math.sin(x * .23 + 1) * .25; for (const j of QD_JUMPS) if (x > j - 7 && x <= j) h += 2.2 * (x - j + 7) / 7; return h; };
const qdGhost = t => QD_D * Math.min(1, (t / QD_GARO) * (.45 + .55 * t / QD_GARO));
// le quad à la couleur d'un joueur (la carrosserie prend sa teinte, les pneus restent noirs) : une image par couleur, gardée
const QD_TINT = {};
function qdTint(col) {
  if (!QUADIMG.complete || !QUADIMG.naturalWidth) return null;
  if (QD_TINT[col]) return QD_TINT[col];
  const c = document.createElement('canvas'); c.width = QUADIMG.naturalWidth; c.height = QUADIMG.naturalHeight; const g = c.getContext('2d');
  g.drawImage(QUADIMG, 0, 0); g.globalCompositeOperation = 'color'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(QUADIMG, 0, 0);
  return (QD_TINT[col] = c);
}
// le quad et son pilote (origine : entre les roues, au sol ; le quad regarde vers la droite) : sweat à sa couleur, casque, sa vraie photo
function qdRig(g, qw, col, nm, tinted, t, opt = {}) {
  const ink = DS.ink, qh = qw * (QUADIMG.naturalHeight / QUADIMG.naturalWidth || .75), lw = Math.max(1.6, qw * .014), air = opt.air, tap = opt.tap || 0;
  const hipX = -qw * .13, hipY = -qh * .74, lean = air ? -.05 : .14 + tap * .07, shX = hipX + Math.sin(lean) * qh * .42 + qw * .04, shY = hipY - Math.cos(lean) * qh * .4;
  const grip = [qw * .19, -qh * .84];
  // la jambe (derrière la carrosserie), le torse, les bras vers le guidon
  g.lineCap = 'round'; g.lineJoin = 'round';
  const seg = (pts, w, c) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = ink; g.lineWidth = w + lw * 1.6; g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  seg([[hipX, hipY], [qw * .02, -qh * .7], [qw * .0, -qh * .42]], qw * .075, '#34508a');
  seg([[hipX, hipY], [shX, shY]], qw * .17, col);
  // le quad
  const im = tinted ? qdTint(col) : (QUADIMG.complete && QUADIMG.naturalWidth ? QUADIMG : null);
  g.save(); g.scale(-1, 1);
  if (im) g.drawImage(im, -qw / 2, -qh, qw, qh); else rr(g, -qw / 2, -qh * .7, qw, qh * .5, 8, col, ink, 2);
  g.restore();
  seg([[shX, shY], [qw * .07, -qh * 1.02], grip], qw * .06, shade(col, -.08));
  circ(g, grip[0], grip[1], qw * .035 + lw * .6, ink); circ(g, grip[0], grip[1], qw * .035, '#2a2a33');
  // la tête : sa photo, et le casque à sa couleur par-dessus
  const r = qw * .125, hx = shX + qw * .02, hy = shY - r * 1.1;
  if (opt.face !== false) dsPortrait(g, nm, hx, hy, r, {col});
  else { circ(g, hx, hy, r + lw, ink); circ(g, hx, hy, r, '#f0c49e'); }
  g.beginPath(); g.arc(hx, hy, r * 1.2, Math.PI * 1.05, Math.PI * 1.95); g.lineTo(hx + r * 1.16, hy - r * .32); g.quadraticCurveTo(hx, hy - r * .82, hx - r * 1.16, hy - r * .32); g.closePath();
  g.fillStyle = vgrad(g, hy - r * 1.2, hy, [shade(col, .25), col]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.beginPath(); g.ellipse(hx - r * .45, hy - r * .95, r * .32, r * .12, -.3, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill();
  rr(g, hx + r * .55, hy - r * .78, r * .85, r * .2, r * .1, '#2a2946', ink, lw * .7);            // la visière relevée
}
function quadScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = null, this_ = null; const L = mkLoud(), BG = {}, bump = dsBump();
  // tout le monde sur la même piste : les autres pilotes roulent à côté (un peu plus loin dans le décor), chacun sur un quad à sa couleur
  const rivX = (R, t) => { if (R.sc) return R.sc.state().x; if (!R.a) return 0; const [, x, v, fin] = R.a; return fin >= 0 ? x : Math.min(QD_D, x + v * Math.max(0, Math.min(.6, t - R.got))); };
  const PX = () => W / 15, QX = () => W * .3, GY = () => H * .7;
  function land(t) {
    const bad = S.airBad; S.air = -1; S.airBad = false;
    if (bad) { S.v *= .5; ban.show('Mauvaise réception !', DS.bad, 'il fallait lâcher les gaz', 1); L.snd('crash'); L.vib(90); fx.burst(QX(), GY(), 18, {kind: 'dot', cols: ['#8a6a48', '#b89a72', '#5a4430'], sp: 180, life: .7, grav: 400, sz: 4}); }
    else { S.v = Math.min(27, S.v * 1.15); ban.show('Réception parfaite !', DS.gold, '+15 % de vitesse', .9); L.snd('land'); L.vib(25); fx.burst(QX(), GY(), 12, {kind: 'star', cols: [DS.gold, '#fff6b0'], sp: 160, life: .6, grav: 200, sz: 5}); fx.puff(QX(), GY(), 6, 'rgba(230,214,180,.9)', H * .012); }
  }
  // le décor du fond, en couches : collines (et ce qu'on y voit : les Tours, Montal, Saint-Céré au bout), la campagne, la piste
  function hills(g, p, base, amp, col, k) {
    g.beginPath(); g.moveTo(0, H); for (let i = 0; i <= 40; i++) { const sx = W * i / 40, u = (sx + p) / W; g.lineTo(sx, H * (base - amp * (Math.sin(u * 4.1 + k) * .6 + Math.sin(u * 9.3 + k * 2) * .25 + Math.sin(u * 1.7) * .4))); } g.lineTo(W, H); g.closePath();
    g.fillStyle = col; g.fill(); g.strokeStyle = 'rgba(28,27,58,.5)'; g.lineWidth = 1.6; g.stroke();
  }
  return {
    dur: QD_MAX + 1.4, hint: 'Tape vite (gauche-droite), et lâche les gaz pendant les sauts', skin: 'ds',
    bar: t => S.fin >= 0 ? 0 : Math.max(0, 1 - t / QD_MAX),
    init(w, h) { W = w; H = h; this_ = this; S = {x: 0, v: 0, fin: -1, air: -1, airBad: false, side: 0, taps: 0, last: -9, mud: 0}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; dsFonts(); },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    down(x, y, t) {
      if (this.mode || S.fin >= 0) return;
      const side = x < W / 2 ? 1 : 2; S.taps++; S.last = t;
      if (S.air >= 0) { S.airBad = true; return; }
      S.v += side !== S.side && S.side ? 1.75 : 1.3; S.side = side; S.tapSide = side; S.tapT = t; L.vib(6);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (rivals === null) rivals = mpRivals(this, q, quadScene, cfg, W, H, 7);
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) { R.a = a; R.got = t; } } }
      if (this.mode === 'tv') { if (S.fin < 0) S.x = Math.min(QD_D, S.x + S.v * dt); return; }
      if (this.mode === 'ai') {
        if (plan && S.fin < 0) { const u = Math.min(1, t / plan.T), x = QD_D * u * (.45 + .55 * u); S.v = (x - S.x) / Math.max(dt, 1e-3); S.x = x; if (u >= 1) { S.fin = plan.T; this.overAt = t + 1.2; } }
        if (S.fin >= 0 && t >= this.overAt) this.over = true;
        return;
      }
      if (S.fin >= 0) { if (t - S.fin > 1.2) this.over = true; return; }
      const inMud = qdMud(S.x), air = qdAir(S.x);
      if (air < 0) S.v = Math.max(0, S.v - (.9 + .03 * S.v * S.v) * (inMud ? 2.6 : 1) * dt);
      if (air >= 0 && S.air < 0) { S.air = air; S.airBad = t - S.last < .08; }
      S.x += S.v * dt;
      if (S.air >= 0 && qdAir(S.x) < 0) land(t);
      if (!S.midShown && S.x >= QD_MID) { S.midShown = 1; const ahead = qdGhost(t) < S.x; ban.show('Mi-course !', ahead ? DS.gold : '#fff', ahead ? 'devant Garo' : `Garo : ${Math.round(qdGhost(t) - S.x)} m devant`, 1.1); L.snd('ding'); }
      if (inMud && Math.random() < .5) fx.burst(QX() - W * .06, GY() - 4, 1, {kind: 'dot', cols: ['#5a3e22', '#7a5530'], sp: 120, life: .5, grav: 500, sz: 3.5, up: 60});
      else if (air < 0 && S.v > 3 && Math.random() < .35) fx.puff(QX() - W * .09, GY() - 3, 1, 'rgba(225,205,165,.75)', H * .007);
      if (S.x >= QD_D) { S.x = QD_D; S.fin = t; const garo = t < QD_GARO; ban.show(garo ? 'Tu bats Garo !' : 'Arrivé !', garo ? DS.gold : '#fff', `${nf(t, 2)} s`, 1.4); L.snd(garo ? 'fanfare' : 'whistle'); fx.burst(QX(), GY() - H * .1, 30, {kind: 'confetti', cols: [DS.gold, '#fff', '#ff7a1a', DS.good], sp: 260, up: 160, life: 1.1}); }
      if (t >= QD_MAX && S.fin < 0) { S.fin = t; S.dnf = true; ban.show('Temps écoulé !', DS.bad, `à ${Math.round(QD_D - S.x)} m de l’arrivée`, 1.2); }
    },
    draw(g, t) {
      const dt = 1 / 60, px = PX(), cam = S.x, gy = GY(), X = x => QX() + (x - cam) * px, Y = x => gy - qdGround(x) * px * .55, ink = DS.ink, clean = !!window.__thumbClean;
      // le ciel (fixe), les nuages qui passent, les collines et ce qu'on y voit au loin
      bgLayer(g, W, H, BG, 'qsky', b => {
        b.fillStyle = vgrad(b, 0, H * .6, ['#5fb0ea', '#a5d6f2', '#ffe4b0']); b.fillRect(0, 0, W, H);
        const gl = b.createRadialGradient(W * .8, H * .13, W * .06, W * .8, H * .13, W * .35); gl.addColorStop(0, 'rgba(255,240,190,.6)'); gl.addColorStop(1, 'rgba(255,240,190,0)'); b.fillStyle = gl; b.fillRect(0, 0, W, H * .5);
        circ(b, W * .8, H * .13, W * .065 + 2, 'rgba(28,27,58,.25)'); circ(b, W * .8, H * .13, W * .065, '#fff3c4');
      });
      for (let i = 0; i < 4; i++) { const cx = ((i * .31 + .1) * W * 1.4 - (t * W * .012 + cam * px * .02)) % (W * 1.4); const x = cx < -W * .2 ? cx + W * 1.4 : cx, y = H * (.09 + (i % 2) * .07), s = W * (.12 + (i % 3) * .03); g.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(x + (k - 1.5) * s * .45, y - Math.sin(k / 3 * Math.PI) * s * .2, s * (.26 + Math.sin(k / 3 * Math.PI) * .12), 0, Math.PI * 2); g.fill(); } }
      const p1 = cam * px * .06;
      hills(g, p1, .43, .03, '#9cc38a', 0);
      // ce qu'on voit sur les collines : les Tours de Saint-Laurent au départ, le château de Montal à mi-chemin, Saint-Céré à l'arrivée
      const towers = (x, y, s) => { for (const dx of [0, s * .9]) { rr(g, x + dx - s * .22, y - s * 1.3, s * .44, s * 1.3, 2, '#8a948e', ink, 1.4); g.beginPath(); g.moveTo(x + dx - s * .28, y - s * 1.3); g.lineTo(x + dx, y - s * 1.75); g.lineTo(x + dx + s * .28, y - s * 1.3); g.closePath(); g.fillStyle = '#6a7470'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); rr(g, x + dx - s * .06, y - s * 1.05, s * .12, s * .2, s * .06, '#2a2a33'); } };
      const montal = (x, y, s) => { rr(g, x - s * .9, y - s * .8, s * 1.8, s * .8, 2, '#e8dcc0', ink, 1.4); for (const dx of [-1, 1]) { rr(g, x + dx * s * .9 - s * .25, y - s * 1.25, s * .5, s * 1.25, s * .1, '#efe4c8', ink, 1.4); g.beginPath(); g.moveTo(x + dx * s * .9 - s * .32, y - s * 1.25); g.lineTo(x + dx * s * .9, y - s * 1.75); g.lineTo(x + dx * s * .9 + s * .32, y - s * 1.25); g.closePath(); g.fillStyle = '#5a5a66'; g.fill(); g.strokeStyle = ink; g.stroke(); } g.beginPath(); g.moveTo(x - s * .9, y - s * .8); g.lineTo(x, y - s * 1.25); g.lineTo(x + s * .9, y - s * .8); g.closePath(); g.fillStyle = '#6a6a76'; g.fill(); g.strokeStyle = ink; g.stroke(); };
      const village = (x, y, s) => { for (let i = 0; i < 6; i++) { const hx = x + (i - 2.5) * s * .55, hh = s * (.4 + (i % 3) * .1); rr(g, hx - s * .24, y - hh, s * .48, hh, 1, '#efe2c8', ink, 1.2); g.beginPath(); g.moveTo(hx - s * .3, y - hh); g.lineTo(hx, y - hh - s * .25); g.lineTo(hx + s * .3, y - hh); g.closePath(); g.fillStyle = '#c4613c'; g.fill(); g.strokeStyle = ink; g.stroke(); } rr(g, x - s * .12, y - s * 1.1, s * .24, s * 1.1, 1, '#e6d8bc', ink, 1.2); g.beginPath(); g.moveTo(x - s * .16, y - s * 1.1); g.lineTo(x, y - s * 1.6); g.lineTo(x + s * .16, y - s * 1.1); g.closePath(); g.fillStyle = '#5a5a66'; g.fill(); g.strokeStyle = ink; g.stroke(); };
      towers(W * .62 - p1, H * .4, W * .06); montal(W * 1.8 - p1, H * .405, W * .05); village(W * 2.62 - p1, H * .41, W * .07);
      const p2 = cam * px * .15; hills(g, p2, .5, .025, '#7fb06a', 2);
      // la campagne (à mi-distance) : la forêt au départ, puis des champs avec des bottes de foin, puis des vignes avant le village
      { const sc = cam * px * .3, sp = W / 7, i0 = Math.floor(sc / sp) - 1;
        g.fillStyle = vgrad(g, H * .5, H * .7, ['#5f9a48', '#4f8a3c']); g.fillRect(0, H * .52, W, H * .2);
        for (let i = i0; i < i0 + 10; i++) {
          const x = i * sp - sc + ((i * 37) % 11), wm = i * sp / (px * .3), k = ((i % 7) + 7) % 7, y = H * .535;
          if (wm < 170 || wm > 470) { const r = W * (.045 + (k % 3) * .012); line(g, x, y, x, y + H * .02, ink, W * .016); line(g, x, y, x, y + H * .02, '#7a5534', W * .01); circ(g, x, y - r * .6, r + 1.6, ink); circ(g, x, y - r * .6, r, k % 2 ? '#3f7a3a' : '#4f8a42'); circ(g, x - r * .3, y - r * .9, r * .35, 'rgba(255,255,255,.15)'); }
          else if (wm < 350) { if (k % 2) { ell(g, x, y + H * .012, W * .045 + 1.5, H * .016 + 1.5, ink); ell(g, x, y + H * .012, W * .045, H * .016, '#e8c45a'); for (let j = -1; j <= 1; j++) line(g, x + j * W * .018, y + H * .0, x + j * W * .018, y + H * .025, '#c9a238', 1.4); } else { line(g, x - sp * .4, y + H * .018, x + sp * .4, y + H * .018, '#8a6a48', 2); for (const dx of [-.35, 0, .35]) line(g, x + dx * sp, y + H * .004, x + dx * sp, y + H * .026, '#8a6a48', 3); } }
          else { for (let j = 0; j < 3; j++) { const vx = x + (j - 1) * sp * .3; line(g, vx, y + H * .025, vx, y + H * .005, '#6b4a2f', 2); circ(g, vx, y + H * .002, W * .016, '#5a8a3a'); circ(g, vx + W * .008, y + H * .008, W * .006, '#6a2a5a'); } }
        } }
      // la piste : terre battue, liseré d'herbe, ornières, cailloux ; les tremplins, la boue, les bornes, la mi-course, l'arrivée
      const x0 = cam - QX() / px - 2, x1 = cam + (W - QX()) / px + 2;
      g.beginPath(); g.moveTo(X(x0), H); for (let x = x0; x <= x1; x += .5) g.lineTo(X(x), Y(x)); g.lineTo(X(x1), H); g.closePath(); g.fillStyle = vgrad(g, gy - H * .1, H, ['#c09262', '#9a7046', '#74522f']); g.fill();
      for (let k = 1; k <= 3; k++) { g.beginPath(); for (let x = x0; x <= x1; x += 1) g[x === x0 ? 'moveTo' : 'lineTo'](X(x), Y(x) + H * (.05 + k * .055) + Math.sin(x * .3 + k) * 3); g.strokeStyle = 'rgba(70,45,20,.22)'; g.lineWidth = 2; g.stroke(); }
      for (let x = Math.floor(x0 / 4) * 4; x < x1; x += 4) { const r = mulberry(Math.floor(x) * 7 + 3), yy = Y(x) + H * (.06 + r() * .2), rs = W * (.008 + r() * .01); ell(g, X(x + r() * 3), yy, rs + 1.2, rs * .7 + 1.2, ink); ell(g, X(x + r() * 3), yy, rs, rs * .7, ['#a8a090', '#8a8070', '#c4b8a0'][Math.floor(r() * 3)]); }
      for (let x = Math.ceil(x0 / 3) * 3; x < x1; x += 3) line(g, X(x), Y(x) + 9, X(x) + px * 1.2, Y(x + 1.2) + 11, 'rgba(60,40,20,.25)', 2);
      g.beginPath(); for (let x = x0; x <= x1; x += .5) g[x === x0 ? 'moveTo' : 'lineTo'](X(x), Y(x)); g.strokeStyle = ink; g.lineWidth = 7.5; g.stroke(); g.strokeStyle = '#7ab24e'; g.lineWidth = 5; g.stroke();
      for (let x = Math.ceil(x0); x < x1; x += 1.3) { const r = mulberry(Math.floor(x * 10)), xx = X(x), yy = Y(x); line(g, xx, yy, xx - 2 + r() * 4, yy - 4 - r() * 6, '#6aa042', 1.6); }
      for (const j of QD_JUMPS) if (j > x0 - 10 && j - 7 < x1) {
        g.beginPath(); g.moveTo(X(j - 7), Y(j - 7)); g.lineTo(X(j), Y(j)); g.lineTo(X(j), Y(j) + px * .9); g.lineTo(X(j - 7), Y(j - 7) + 2); g.closePath(); g.fillStyle = vgrad(g, Y(j), Y(j - 7), ['#c08a4a', '#9a6a36']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
        for (let k = 1; k < 7; k++) line(g, X(j - 7 + k), Y(j - 7 + k), X(j - 7 + k), Y(j - 7 + k) + 5, 'rgba(70,40,15,.6)', 2);
        g.beginPath(); g.moveTo(X(j - 7), Y(j - 7)); g.lineTo(X(j), Y(j)); g.strokeStyle = '#e8b86e'; g.lineWidth = 3; g.stroke();
        const sx = X(j - 9), sy = Y(j - 9); line(g, sx, sy, sx, sy - H * .05, ink, 4); line(g, sx, sy, sx, sy - H * .05, '#8a6a48', 2.4); rr(g, sx - W * .03, sy - H * .075, W * .06, H * .03, 4, '#ffffff', ink, 1.6);
        for (let c = 0; c < 2; c++) { const cx = sx - W * .012 + c * W * .018; g.beginPath(); g.moveTo(cx - W * .006, sy - H * .068); g.lineTo(cx + W * .006, sy - H * .06); g.lineTo(cx - W * .006, sy - H * .052); g.strokeStyle = '#e8453c'; g.lineWidth = 3; g.stroke(); }
      }
      for (const [a, b] of QD_MUD) if (b > x0 && a < x1) {
        const cx = (X(a) + X(b)) / 2, cy = Y((a + b) / 2) + 3, rx = (b - a) * px / 2;
        ell(g, cx, cy, rx + 2, H * .019 + 2, ink); ell(g, cx, cy, rx, H * .019, '#5a3e22'); ell(g, cx - px, cy - 2, rx * .6, H * .006, 'rgba(255,255,255,.22)');
        for (let i = 0; i < 4; i++) { const k = (t * .7 + i * .25) % 1; circ(g, cx + (i - 1.5) * rx * .4, cy - 2, H * .004 * (1 - k) + 1, 'rgba(140,100,60,.8)'); }
        const sx = X(a - 3), sy = Y(a - 3); line(g, sx, sy, sx, sy - H * .055, ink, 4); line(g, sx, sy, sx, sy - H * .055, '#8a6a48', 2.4); rr(g, sx - W * .05, sy - H * .085, W * .1, H * .032, 4, '#c98a4a', ink, 1.6); dsText(g, 'BOUE', sx, sy - H * .068, H * .016, '#fff', {sh: false});
      }
      for (let m = 50; m < QD_D; m += 50) if (m > x0 && m < x1) { const xx = X(m), yy = Y(m); line(g, xx, yy, xx, yy - H * .045, ink, 4); line(g, xx, yy, xx, yy - H * .045, '#f4f1e6', 2.4); rr(g, xx - W * .045, yy - H * .07, W * .09, H * .026, 5, '#fffaf0', ink, 1.5); dsText(g, m + ' m', xx, yy - H * .057, H * .015, ink, {sh: false}); }
      if (QD_MID > x0 - 3 && QD_MID < x1 + 3) { const xx = X(QD_MID), yy = Y(QD_MID); for (const s of [-1, 1]) { line(g, xx + s * W * .1, yy, xx + s * W * .1, yy - H * .16, ink, 5); line(g, xx + s * W * .1, yy, xx + s * W * .1, yy - H * .16, '#e8e2d0', 3); } rr(g, xx - W * .13, yy - H * .185, W * .26, H * .04, 6, '#ff9a3d', ink, 2); dsText(g, 'MI-COURSE', xx, yy - H * .164, H * .02, '#fff', {sh: false}); }
      if (QD_D > x0 && QD_D - 3 < x1) { const fxx = X(QD_D), fy = Y(QD_D); for (const s of [-1, 1]) { line(g, fxx + s * W * .13, fy, fxx + s * W * .13, fy - H * .2, ink, 6); line(g, fxx + s * W * .13, fy, fxx + s * W * .13, fy - H * .2, '#e8e8e8', 4); }
        rr(g, fxx - W * .15 - 2, fy - H * .225 - 2, W * .3 + 4, H * .05 + 4, 4, ink); for (let i = 0; i < 10; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#222' : '#fff'; g.fillRect(fxx - W * .15 + i * W * .03, fy - H * .225 + j * H * .025, W * .03, H * .025); }
        dsPill(g, fxx, fy - H * .255, H * .036, 'ARRIVÉE', {fill: DS.gold}); }
      // le fantôme de Garo
      const gxg = X(qdGhost(t)); if (gxg > -W * .2 && gxg < W * 1.2) { const gh = qdH(qdGhost(t)), gyy = gy - gh * px * .55; g.save(); g.globalAlpha = .38; g.translate(gxg, gyy); qdRig(g, W * .22, '#ffffff', 'Garo', false, t, {face: false}); g.restore(); if (!clean) dsPill(g, gxg, gyy - W * .32, H * .028, 'Garo', {fill: 'rgba(255,255,255,.75)'}); }
      // les autres pilotes, dans les couloirs du fond (le plus loin en premier), avec leur nom
      if (rivals && rivals.length) {
        const n = rivals.length, step = Math.min(H * .068, H * .26 / n);
        for (let i = n - 1; i >= 0; i--) {
          const R = rivals[i], xr = rivX(R, t), sx = X(xr), k = Math.max(.5, .8 - i * .07), rw = W * .24 * k;
          if (sx < -rw * .3 || sx > W + rw * .3) {                // hors de l'écran : une bulle au bord, avec son visage et l'écart
            if (clean) continue;
            const rt = sx > 0, br = W * .045, bx = rt ? W - W * .075 : W * .075, by = H * .2 + i * br * 3.1;
            g.save(); g.globalAlpha = R.rec ? .6 : 1;
            g.beginPath(); g.moveTo(bx + (rt ? br * 1.6 : -br * 1.6), by); g.lineTo(bx + (rt ? br * .7 : -br * .7), by - br * .75); g.lineTo(bx + (rt ? br * .7 : -br * .7), by + br * .75); g.closePath(); g.fillStyle = R.col; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
            if (R.rec) { circ(g, bx, by, br + 2.4, ink); circ(g, bx, by, br, 'rgba(255,255,255,.85)'); } else dsPortrait(g, R.nm, bx, by, br, {col: R.col});
            const d = Math.round(Math.abs(xr - S.x)); dsPill(g, bx, by + br * 1.75, H * .026, `${rt ? '+' : '-'}${d} m`, {fill: DS.paper});
            g.restore(); continue;
          }
          const ry = gy - qdH(xr) * px * .55 - (i + 1) * step, sl = Math.atan2(-(qdH(xr + .6) - qdH(xr - .6)) * px * .55, 1.2 * px), rh = rw * (QUADIMG.naturalHeight / QUADIMG.naturalWidth || .75);
          g.save(); g.globalAlpha = R.rec ? .45 : .95; g.translate(sx, ry); g.rotate(qdAir(xr) >= 0 ? sl * .6 - .08 : sl);
          qdRig(g, rw, R.col, R.nm, true, t, {face: !R.rec, air: qdAir(xr) >= 0});
          g.restore();
          if (!clean) dsPill(g, sx, ry - rh * 1.95, H * .026, R.rec ? 'Ton record' : String(R.n).split(' ')[0], {fill: R.rec ? 'rgba(255,255,255,.7)' : R.col, col: R.rec ? ink : '#fff'});
        }
      }
      // le quad et son pilote (casque et carrosserie de sa couleur)
      const hq = qdH(S.x), yq = gy - hq * px * .55, slope = Math.atan2(-(qdH(S.x + .6) - qdH(S.x - .6)) * px * .55, 1.2 * px), qw = W * .26, inAir = qdAir(S.x) >= 0;
      dsShadow(g, QX(), gy - qdGround(S.x) * px * .55 + 2, qw * .5 * (inAir ? .7 : 1), H * .012, inAir ? .22 : .35);
      g.save(); g.translate(QX(), yq); g.rotate(inAir ? slope * .6 - .08 : slope); if (!inAir && S.v > 2) g.translate(0, Math.sin(t * 40) * 1.2);
      const col = pcol(q), tinted = !!(rivals && rivals.length);
      qdRig(g, qw, col, (q && q.n) || 'Reda', tinted, t, {air: inAir, tap: S.tapT !== undefined && t - S.tapT < .12 ? 1 : 0});
      g.restore();
      if (inAir && !this.mode && !clean) dsPill(g, QX(), yq - H * .2, H * .05, S.airBad ? 'Trop tard…' : 'LÂCHE !', {fill: S.airBad ? DS.bad : DS.gold, col: S.airBad ? '#fff' : ink, s: 1 + Math.sin(t * 14) * .05});
      if (clean) { fx.draw(g); return; }
      // la carte de la course : bosses, boue, mi-course, arrivée ; Garo, les autres, moi
      const mx0 = W * .06, mw = W * .88, my = H * .04, MX = x => mx0 + mw * Math.min(1, x / QD_D);
      rr(g, mx0 - 2, my - H * .011 - 2, mw + 4, H * .022 + 4, H * .013, ink); rr(g, mx0, my - H * .011, mw, H * .022, H * .011, '#c9a06a');
      for (const [a, b] of QD_MUD) rr(g, MX(a), my - H * .007, MX(b) - MX(a), H * .014, 3, '#5a3e22');
      for (const j of QD_JUMPS) { g.beginPath(); g.moveTo(MX(j) - 4, my + 4); g.lineTo(MX(j), my - 5); g.lineTo(MX(j) + 4, my + 4); g.closePath(); g.fillStyle = '#fff3d0'; g.fill(); }
      line(g, MX(QD_MID), my - H * .014, MX(QD_MID), my + H * .014, '#ff9a3d', 3);
      for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#222' : '#fff'; g.fillRect(mx0 + mw - 8 + (i % 2) * 4, my - 6 + Math.floor(i / 2) * 6, 4, 6); }
      circ(g, MX(qdGhost(t)), my, W * .016 + 1.5, ink); circ(g, MX(qdGhost(t)), my, W * .016, 'rgba(255,255,255,.75)');
      if (rivals) for (const R of rivals) { const xx = MX(rivX(R, t)); circ(g, xx, my, W * .016 + 1.8, ink); circ(g, xx, my, W * .016, R.rec ? 'rgba(255,255,255,.6)' : R.col); }
      circ(g, MX(S.x), my, W * .022 + 2.2, ink); circ(g, MX(S.x), my, W * .022 + .5, '#fff'); circ(g, MX(S.x), my, W * .018, pcol(q));
      // le chrono, et la place
      const tt = S.fin >= 0 ? S.fin : Math.min(t, QD_MAX);
      dsPill(g, W * .06, H * .085, H * .034, `${nf(tt, 1)} s`, {a: 'left', fill: DS.paper});
      if (rivals && rivals.some(R => !R.rec) && !this.mode) { const pos = 1 + rivals.filter(R => !R.rec && rivX(R, t) > S.x + .01).length; dsPill(g, W * .94, H * .085, H * .034, mpRank(pos), {a: 'right', fill: pos === 1 ? DS.gold : DS.paper, s: bump(pos, t)}); }
      // le compteur de vitesse, et les deux touches de gaz
      const kmh = Math.round(S.v * 3.6), sx0 = W * .17, sy0 = H * .925, sr = W * .12;
      g.beginPath(); g.arc(sx0, sy0, sr + 3, Math.PI, 0); g.closePath(); g.fillStyle = ink; g.fill();
      g.beginPath(); g.arc(sx0, sy0, sr, Math.PI, 0); g.closePath(); g.fillStyle = DS.paper; g.fill();
      g.beginPath(); g.arc(sx0, sy0, sr * .78, Math.PI, Math.PI + Math.PI * Math.min(1, kmh / 95)); g.strokeStyle = kmh > 70 ? '#ff7a1a' : DS.good; g.lineWidth = sr * .2; g.stroke();
      for (let i = 0; i <= 8; i++) { const a = Math.PI + Math.PI * i / 8; line(g, sx0 + Math.cos(a) * sr * .9, sy0 + Math.sin(a) * sr * .9, sx0 + Math.cos(a) * sr * .98, sy0 + Math.sin(a) * sr * .98, ink, 1.6); }
      { const a = Math.PI + Math.PI * Math.min(1, kmh / 95); line(g, sx0, sy0, sx0 + Math.cos(a) * sr * .72, sy0 + Math.sin(a) * sr * .72, '#d8323e', 3); circ(g, sx0, sy0, sr * .1, ink); }
      dsText(g, String(kmh), sx0, sy0 - sr * .38, sr * .36, ink, {sh: false}); dsText(g, 'km/h', sx0, sy0 - sr * .12, sr * .16, ink, {f: DS.body, w: 900, sh: false});
      if (!this.mode && S.fin < 0) for (const sd of [1, 2]) { const on = S.tapSide === sd && t - S.tapT < .12, x = W * (sd === 1 ? .52 : .8); dsButton(g, {x, y: H * .91, w: W * .24, h: H * .075}, 'GAZ', {kind: 'alt', down: on}); }
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .08); drawPops(g, dt);
    },
    value: () => S.fin >= 0 && !S.dnf ? Math.round(S.fin * 1000) : QD_MAX * 1000 + Math.round(Math.max(0, QD_D - S.x) * 10),
    live: () => Math.round(S.x), scoreTxt: () => `${ic('flag-checkered')} ${Math.round(S.x)} / ${QD_D} m`,
    endTxt: v => v < QD_MAX * 1000 ? `${nf(v / 1000, 2)} s${v < QD_GARO * 1000 ? ' · Garo battu !' : ''}` : 'Pas arrivé à temps',
    snap: t => [t, Math.round(S.x * 100) / 100, Math.round(S.v * 100) / 100, S.fin, S.dnf ? 1 : 0],
    apply(a) { const [, x, v, fin, dnf] = a; if (fin >= 0 && S.fin < 0) ban.show(dnf ? 'Temps écoulé !' : 'Arrivé !', dnf ? DS.bad : DS.gold, null, 1); S.x = x; S.v = v; S.fin = fin; S.dnf = !!dnf; },
    ai(v) { plan = {T: Math.min(QD_MAX, v / 1000)}; },
    endT: () => plan ? plan.T + 1.2 : 0,
  };
}
PLACE_GAMES.quad = {
  name: 'Course de quad', rule: 'La course du quad de Garo : 540 mètres de chemin, des Tours de Saint-Laurent jusqu’à Saint-Céré, neuf bosses et quatre flaques de boue. Tape l’écran pour mettre les gaz : en alternant gauche et droite, ça pousse plus fort. Pendant un saut, LÂCHE les gaz : réception parfaite, +15 % de vitesse ; si tu tapes en l’air, tu te plantes à l’atterrissage. Le fantôme de Garo montre son temps : bats-le !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 9000, QD_MAX * 1000 + QD_D * 10, QD_MAX * 1000 + QD_D * 10)), key: v => -v,
  fmt: v => v < QD_MAX * 1000 ? nf(v / 1000, 2) + ' s' : 'Pas arrivé', sub: v => v < QD_GARO * 1000 ? 'plus rapide que Garo !' : v < QD_MAX * 1000 ? 'chrono à l’arrivée' : `à ${Math.round((v - QD_MAX * 1000) / 10)} m de l’arrivée`,
  bot: () => Math.round(Math.min(44000, Math.max(26500, (33 + mgGauss() * 2.6) * 1000))),
  sim: (v, c, t) => { const T = Math.min(QD_MAX * 1000, v); if (t >= T) return {fin: v}; const u = t / T; return {v: Math.round(QD_D * u * (.45 + .55 * u))}; },
  dur: v => Math.min(QD_MAX * 1000, v) + 1300,
  viz: s => lanePts(QUAD, s.fin !== undefined ? {fin: QD_D} : s, QD_D), scene: quadScene,
  ghostRec: r => -r.k,                                      // en arcade : ton record roule à côté de toi (la clé, c'est -temps)
};

// ================================================================ 3. DÉGAINE ! : quatre duels au soleil de midi, place du Mercadial
// Les deux cow-boys se font face, la main sur la pinte. Au signal « SANTÉ ! », dégaine le premier. Mais le crieur s'amuse :
// « SAUCISSE ! », « SAMEDI ! »… touche sur un faux signal et c'est le faux départ. Le temps total sur les quatre duels compte.
const DG_N = 4, DG_K = [...Array(DG_N).keys()], DG_IN = 1.5, DG_RES = 1.8, DG_SLOW = 1500, DG_FALSE = 900, DG_FAKE = ['SAUCISSE !', 'SAMEDI !', 'SALADE !', 'SANGRIA !', 'SALUT !', 'SAINT-CÉRÉ !', 'SARDINE !'];
function dgPlan(seed) {
  const r = mulberry((seed ^ 0x2d9a5c) >>> 0), r2 = mulberry((seed ^ 0x7e11d) >>> 0), who = Object.keys(PERSO).sort(() => r2() - .5);
  return DG_K.map(i => {
    const delay = 1.7 + r() * 2.4, fakes = [];
    for (let f = 0; f < i; f++) fakes.push({t: .5 + (delay - 1.1) * (f + .5 + r() * .3) / i, w: DG_FAKE[Math.floor(r() * DG_FAKE.length)]});
    return {delay, fakes, riv: who[i], rivMs: Math.round(250 + r() * 170)};
  });
}
function dgSplit(cfg, v) {                                // les quatre temps d'un bot qui fait pile « v » au total
  const r = seedR(cfg, 41); let nF = 0;
  for (let k = 0; k <= DG_N; k++) { const n = DG_N - k, rest = v - k * DG_FALSE; if (n === 0 ? rest === 0 : rest >= n * 240 && rest <= n * 900) { nF = k; break; } }
  const fr = DG_K.slice().sort(() => r() - .5).slice(0, nF); let rest = v - nF * DG_FALSE; const free = DG_K.filter(i => !fr.includes(i)), out = DG_K.map(() => 0);
  fr.forEach(i => { out[i] = -1; });
  free.forEach((i, j) => { const n = free.length - j, p = j === free.length - 1 ? rest : Math.max(240, Math.min(rest - 240 * (n - 1), Math.round(rest / n * (.85 + r() * .3)))); out[i] = p; rest -= p; });
  return out;                                              // -1 : faux départ
}
function drawCowboy(g, x, y, s, n, dir, pose, t) {         // pose : 0 main sur la pinte, 1 pinte levée (santé !), 2 touché (la pinte tombe)
  const col = (PERSO[n] && PERSO[n].c) || '#888';
  ell(g, x, y + s * .02, s * .2, s * .035, 'rgba(0,0,0,.25)');
  rr(g, x - s * .07, y - s * .38, s * .06, s * .38, 4, '#3b3f5c'); rr(g, x + s * .01, y - s * .38, s * .06, s * .38, 4, '#33374f');
  rr(g, x - s * .085, y - s * .04, s * .09, s * .05, 3, '#4a2c18'); rr(g, x + s * .0, y - s * .04, s * .09, s * .05, 3, '#4a2c18');
  rr(g, x - s * .1, y - s * .72, s * .2, s * .36, 10, col); rr(g, x - s * .1, y - s * .42, s * .2, s * .04, 2, '#5a3a20');
  line(g, x - s * .03, y - s * .7, x - s * .05, y - s * .45, 'rgba(255,255,255,.25)', 3);
  const ax = x + dir * s * .08, ay = y - s * .64;
  if (pose === 1) { line(g, ax, ay, ax + dir * s * .3, ay - s * .12, col, s * .07); circ(g, ax + dir * s * .31, ay - s * .13, s * .04, '#f1c9a5'); emo(g, 'pinte', ax + dir * s * .33, ay - s * .21, s * .2); }
  else { line(g, ax, ay, ax + dir * s * .07, ay + s * .22, col, s * .07); circ(g, ax + dir * s * .08, ay + s * .24, s * .04, '#f1c9a5'); if (pose === 0) emo(g, 'pinte', ax + dir * s * .12, ay + s * .26, s * .15); }
  line(g, x - dir * s * .08, y - s * .64, x - dir * s * .12, y - s * .42, col, s * .07);
  face(g, n, x, y - s * .84, s * .11, 2.5);
  ell(g, x, y - s * .93, s * .2, s * .045, '#6b4423'); rr(g, x - s * .1, y - s * 1.06, s * .2, s * .13, 8, '#7a4f2a'); rr(g, x - s * .1, y - s * .96, s * .2, s * .025, 2, '#3a2614');
}
// ---- la refonte « Maury 2.5D » de Dégaine : la place du Mercadial à midi, deux cow-boys en autocollant, la pancarte du crieur
// un cow-boy : bottes, jean, chemise à sa couleur, gilet, foulard, la chope dans son étui à la ceinture, chapeau sur sa vraie photo
// pose : 0 la main près de l'étui, 1 chope levée (santé !), 2 touché (la chope s'envole, il vacille)
function dgCowboy(g, x, y, s, n, dir, pose, t, k = 0) {
  const ink = DS.ink, col = (PERSO[n] && PERSO[n].c) || '#888', lw = Math.max(1.6, s * .012), skin = '#f0c49e', sway = pose === 2 ? -dir * Math.sin(Math.min(1, k * 3) * Math.PI / 2) * .14 : Math.sin(t * 1.6 + dir) * .01;
  dsShadow(g, x - dir * s * .18, y + s * .01, s * .32, s * .04, .35);
  g.save(); g.translate(x, y); g.rotate(sway); g.lineCap = 'round'; g.lineJoin = 'round';
  const seg = (pts, w, c) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.strokeStyle = ink; g.lineWidth = w + lw * 2; g.stroke(); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
  for (const lg of [-1, 1]) { seg([[lg * s * .045, -s * .4], [lg * s * .055, -s * .2], [lg * s * .05, -s * .05]], s * .062, '#3e5a8c'); rr(g, lg * s * .05 - s * .045 + dir * s * .012, -s * .07, s * .09, s * .07, s * .02, '#6b4423', ink, lw); rr(g, lg * s * .05 - s * .05 + dir * s * .018, -s * .012, s * .1, s * .014, 2, '#3a2614'); }
  const arm = (side, up) => { const sx = side * s * .085, sy = -s * .66;
    if (up) return [[sx, sy], [sx + dir * s * .14, sy - s * .02], [sx + dir * s * .24, sy - s * .14]];
    return [[sx, sy], [sx + side * s * .04, sy + s * .12], [sx + side * s * .05 + dir * s * .02, sy + s * .23]]; };
  const back = arm(-dir, false), front = arm(dir, pose === 1);
  seg(back, s * .055, shade(col, -.12)); circ(g, back[2][0], back[2][1], s * .028 + lw, ink); circ(g, back[2][0], back[2][1], s * .028, skin);
  // le torse : chemise, gilet de cuir, ceinture à boucle dorée, l'étui de la chope
  rrect(g, -s * .1, -s * .72, s * .2, s * .34, s * .05); g.fillStyle = vgrad(g, -s * .72, -s * .38, [shade(col, .15), col, shade(col, -.2)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * .1, -s * .7); g.lineTo(sd * s * .03, -s * .62); g.lineTo(sd * s * .04, -s * .39); g.lineTo(sd * s * .1, -s * .39); g.closePath(); g.fillStyle = '#7a4f2a'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); }
  rr(g, -s * .105, -s * .42, s * .21, s * .04, 2, '#4a2c18', ink, lw * .8); rr(g, -s * .022, -s * .425, s * .044, s * .05, 2, '#f0c46a', ink, lw * .7);
  g.beginPath(); g.moveTo(-s * .06, -s * .72); g.lineTo(0, -s * .64); g.lineTo(s * .06, -s * .72); g.closePath(); g.fillStyle = '#d23a44'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke();
  const hx = dir * s * .14; rr(g, hx - s * .035, -s * .44, s * .07, s * .1, s * .015, '#6b4423', ink, lw * .8);
  if (pose === 0) cmdDrink(g, 'pinte', hx, -s * .36, s * .1, t);                  // la chope dans l'étui
  seg(front, s * .055, col); const fh = front[2]; circ(g, fh[0], fh[1], s * .028 + lw, ink); circ(g, fh[0], fh[1], s * .028, skin);
  if (pose === 1) cmdDrink(g, 'pinte', fh[0] + dir * s * .01, fh[1] + s * .02, s * .12, t);
  // la tête : sa vraie photo, et le chapeau par-dessus
  const hy = -s * .83, r = s * .105, hb = hy - r * .92;
  dsPortrait(g, n, 0, hy, r, {col});
  ell(g, 0, hb, r * 2 + lw, r * .38 + lw, ink); ell(g, 0, hb, r * 2, r * .38, '#8a5a2e');
  g.beginPath(); g.moveTo(-r * 1.0, hb - r * .06); g.quadraticCurveTo(-r * 1.05, hb - r * 1.1, -r * .3, hb - r * .98); g.quadraticCurveTo(0, hb - r * .8, r * .3, hb - r * .98); g.quadraticCurveTo(r * 1.05, hb - r * 1.1, r * 1.0, hb - r * .06); g.closePath();
  g.fillStyle = vgrad(g, hb - r * 1.1, hb, ['#a8703a', '#7a4f2a']); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  rr(g, -r * .99, hb - r * .3, r * 1.98, r * .22, 2, '#3a2614'); g.beginPath(); g.ellipse(-r * .45, hb - r * .72, r * .25, r * .11, -.4, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.25)'; g.fill();
  g.restore();
}
function dgPaint(g, W, H) {                                     // midi sur la place du Mercadial : chaleur, maisons à colombages, la statue, les pavés
  const ink = DS.ink;
  g.fillStyle = vgrad(g, 0, H * .52, ['#f9c96a', '#fbe0a0', '#fff2d4']); g.fillRect(0, 0, W, H * .52);
  g.save(); g.translate(W / 2, H * .06); for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.fillStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(255,220,140,.12)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(W * 1.2, -W * .12); g.lineTo(W * 1.2, W * .12); g.closePath(); g.fill(); } g.restore();
  circ(g, W / 2, H * .06, W * .1 + 3, 'rgba(28,27,58,.2)'); circ(g, W / 2, H * .06, W * .1, '#fffbe8');
  const hs = [['#efe6d4', '#a85d40'], ['#d9bd88', '#5d646f'], ['#cf8f66', '#a85d40'], ['#ebdfc8', '#8c5a43'], ['#d6c4a2', '#a85d40']];
  hs.forEach(([wc, rc], i) => {
    const x = W * (-.04 + i * .22), w = W * .24, top = H * (.2 + (i % 2) * .04), bot = H * .52;
    rr(g, x - 1.5, top - 1.5, w + 3, bot - top + 3, 2, ink); rr(g, x, top, w, bot - top, 1, wc);
    if (i % 2 === 0) { for (let k = 0; k <= 3; k++) line(g, x + w * k / 3, top, x + w * k / 3, bot, '#5a3a24', 3); for (const fy of [.33, .66]) line(g, x, top + (bot - top) * fy, x + w, top + (bot - top) * fy, '#5a3a24', 3); line(g, x, top, x + w / 3, top + (bot - top) * .33, '#5a3a24', 2.4); line(g, x + w, top, x + w * .66, top + (bot - top) * .33, '#5a3a24', 2.4); }
    g.beginPath(); g.moveTo(x - 5, top); g.lineTo(x + w / 2, top - H * .075); g.lineTo(x + w + 5, top); g.closePath(); g.fillStyle = rc; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
    for (let rw = 0; rw < 3; rw++) for (let c = 0; c < 2; c++) { const wx = x + w * (.2 + c * .4), wy = top + H * (.04 + rw * .085); rr(g, wx, wy, w * .2, H * .05, 2, '#2b3846', ink, 1.2); rr(g, wx - w * .075, wy, w * .07, H * .05, 1, '#f3f0ea', ink, 1); rr(g, wx + w * .205, wy, w * .07, H * .05, 1, '#f3f0ea', ink, 1); if (rw === 1) for (let f = 0; f < 4; f++) { circ(g, wx + w * (.02 + f * .055), wy + H * .052, W * .009 + 1, ink); circ(g, wx + w * (.02 + f * .055), wy + H * .052, W * .009, f % 2 ? '#e8283f' : '#3c8a39'); } }
  });
  // la statue du brasseur et la fontaine, au fond
  rr(g, W * .45 - 1.5, H * .4 - 1.5, W * .1 + 3, H * .1 + 3, 3, ink); rr(g, W * .45, H * .4, W * .1, H * .1, 3, '#e7decb'); rr(g, W * .43, H * .49, W * .14, H * .016, 2, '#cec3ad', ink, 1.2);
  rr(g, W * .484, H * .31, W * .032, H * .09, 5, '#7a5a34', ink, 1.4); circ(g, W * .5, H * .298, W * .02 + 1.4, ink); circ(g, W * .5, H * .298, W * .02, '#7a5a34'); line(g, W * .512, H * .33, W * .545, H * .272, ink, 6); line(g, W * .512, H * .33, W * .545, H * .272, '#7a5a34', 3.6); rr(g, W * .53, H * .243, W * .036, H * .036, 3, '#a8803a', ink, 1.4);
  ell(g, W * .84, H * .505, W * .1 + 1.5, H * .02 + 1.5, ink); ell(g, W * .84, H * .505, W * .1, H * .02, '#cdbb98'); ell(g, W * .84, H * .498, W * .08, H * .012, '#8fc8e8'); rr(g, W * .83, H * .42, W * .02, H * .08, 3, '#b3a07f', ink, 1.2); ell(g, W * .84, H * .42, W * .03, H * .01, '#b3a07f');
  // les pavés de la place, en perspective
  g.fillStyle = vgrad(g, H * .52, H, ['#ddcfb2', '#cdbb98', '#b9a37e']); g.fillRect(0, H * .52, W, H * .48);
  line(g, 0, H * .52, W, H * .52, ink, 1.6);
  const rows = 16, ry = i => H * .52 + H * .48 * Math.pow(i / rows, 1.5);
  for (let i = 0; i < rows; i++) { const y0 = ry(i), y1 = ry(i + 1), cw = W * (.03 + .09 * i / rows); line(g, 0, y1, W, y1, 'rgba(110,85,55,.3)', 1.2); for (let x = (i % 2) * cw / 2 - cw; x < W + cw; x += cw) { line(g, x, y0, x - (x - W / 2) * .03, y1, 'rgba(110,85,55,.25)', 1.1); g.fillStyle = 'rgba(255,250,235,.12)'; g.fillRect(x + 2, y0 + 1, cw * .5, (y1 - y0) * .3); } }
  g.fillStyle = vgrad(g, H * .52, H * .6, ['rgba(80,50,20,.22)', 'rgba(80,50,20,0)']); g.fillRect(0, H * .52, W, H * .08);
  dsGrain(g, W, H, .045); dsVignette(g, W, H, .26);
}
function degaineScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, foes = null; const L = mkLoud(), BG = {};
  const me = () => (q && PERSO[q.n] ? q.n : 'Reda'), fake = r => { const n = P[r].riv; return n === me() ? P[(r + 1) % DG_N].riv === me() ? 'Lucas V.' : P[(r + 1) % DG_N].riv : n; };
  // en face : ton vrai adversaire (en duel, l'autre joueur ; à plusieurs, un autre à chaque duel). Sans adversaire (arcade), un
  // cow-boy du coin avec son temps à lui, comme avant. Le temps d'un bot sort de son vrai plan ; celui d'un pote, de son téléphone.
  function setupFoes() {
    foes = [];
    if (typeof MG_CTX === 'undefined' || !MG_CTX || !q) return;
    const gk = MG_CTX.gk, pair = cfg.pairs && cfg.pairs.find(p => p.includes(q.n)), mate = pair && pair.find(n => n !== q.n);
    for (const e of MG_CTX.list) {
      if (e.rec || e.q === q || e.q.n === q.n || !PERSO[e.q.n]) continue;
      if (mate && e.q.n !== mate) continue;                 // par deux : seulement mon adversaire
      if (e.q.bot && e.v !== undefined) { const sp = dgSplit(cfg, e.v); foes.push({n: e.q.n, ms: r => sp[r]}); }
      else foes.push({n: e.q.n, ms: r => { const Lv = LIVE[e.q.n]; if (!Lv || Lv.k !== gk || !Lv.s) return undefined; const a = Lv.s.split(',').map(Number); const v = a[6 + r]; return isFinite(v) && v !== -2 ? v : undefined; }});
    }
  }
  const foe = r => (foes === null && setupFoes(), foes.length ? foes[r % foes.length] : null);
  const riv = r => foe(r) ? foe(r).n : fake(r);
  const rivMs = r => foe(r) ? foe(r).ms(r) : P[r].rivMs;            // undefined : pas encore reçu ; -1 : faux départ
  function shoot(t, ms, fs) {
    S.res[S.r] = fs ? -1 : ms; S.ph = 'res'; S.phT = t; S.shotT = t;
    if (fs) { ban.show('Faux départ !', DS.bad, `+${DG_FALSE} ms`, 1.3); L.snd('buzz'); L.vib(120); S.win = false; S.won[S.r] = false; return; }
    if (rivMs(S.r) === undefined) { S.pend = true; ban.show(`${ms} ms`, '#fff', `en attente de ${riv(S.r)}…`, 9); L.snd('thump'); return; }
    verdict(t);
  }
  function verdict(t) {                                    // qui a dégainé le premier ? (o : le temps de l'adversaire, s'il est connu)
    const r = S.r, ms = S.res[r], o = rivMs(r), n = riv(r); S.pend = false;
    const oOk = o !== undefined && o >= 0 && o < DG_SLOW, win = ms >= 0 && ms < DG_SLOW && (!oOk || ms < o);
    S.win = win; S.won[r] = win; S.oMs[r] = o === undefined ? -2 : o;
    if (ms >= DG_SLOW) { ban.show('Trop lent…', DS.bad, oOk ? `${n} a dégainé (${o} ms)` : `${n} a dégainé`, 1.3); L.snd('quizKo'); }
    else if (o === undefined) { ban.show(`${ms} ms`, '#fff', `pas de nouvelles de ${n}`, 1.3); L.snd('thump'); }
    else { ban.show(win ? 'Plus rapide !' : `${ms} ms`, win ? DS.gold : '#fff', win ? `${ms} ms · ${n} : ${o === -1 ? 'faux départ' : o >= DG_SLOW ? 'trop lent' : o + ' ms'}` : `${n} était plus rapide (${o} ms)`, 1.5); L.snd(win ? 'bar' : 'thump'); if (win) { fx.burst(W * .78, H * .55, 16, {kind: 'dot', cols: ['#ffd84d', '#fff8e0', '#f0a21b'], sp: 220, life: .7, grav: 400, sz: 4}); fx.burst(W * .22, H * .45, 12, {kind: 'star', cols: [DS.gold, '#fff6b0'], sp: 180, life: .8, grav: 160, sz: 6}); } L.vib(win ? 30 : 15); }
    S.phT = t;                                              // le verdict reste affiché le temps habituel
  }
  return {
    dur: DG_N * (DG_IN + 4.3 + DG_SLOW / 1000 + DG_RES) + .5, hint: 'Touche l’écran au signal « SANTÉ ! », pas avant', skin: 'ds',
    bar: t => 1 - Math.min(DG_N, S.r) / DG_N,
    init(w, h) { W = w; H = h; P = dgPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, sigT: -1, res: [], win: false, shotT: -9, pend: false, won: [], oMs: []}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.r >= DG_N) return;
      if (S.ph === 'wait') shoot(t, 0, true);
      else if (S.ph === 'sig') shoot(t, Math.round((t - S.sigT) * 1000), false);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv' || S.r >= DG_N) return;
      const R0 = P[S.r], u = t - S.phT;
      if (S.ph === 'in' && u >= DG_IN) { S.ph = 'wait'; S.phT = t; }
      else if (S.ph === 'wait') {
        if (this.mode === 'ai' && plan && plan[S.r] < 0 && u >= R0.delay * .6) shoot(t, 0, true);
        else if (u >= R0.delay) { S.ph = 'sig'; S.phT = t; S.sigT = t; L.snd('bell'); }
      } else if (S.ph === 'sig') {
        if (this.mode === 'ai' && plan && plan[S.r] >= 0 && u * 1000 >= plan[S.r]) shoot(t, plan[S.r], false);
        else if (u * 1000 >= DG_SLOW) shoot(t, DG_SLOW, false);
      } else if (S.ph === 'res' && S.pend) { if (rivMs(S.r) !== undefined || t - S.shotT > 3) verdict(t); }
      else if (S.ph === 'res' && u >= DG_RES) { S.r++; S.win = false; if (S.r >= DG_N) { S.ph = 'end'; this.over = true; } else { S.ph = 'in'; S.phT = t; S.sigT = -1; } }
    },
    draw(g, t) {
      const dt = 1 / 60, r = Math.min(DG_N - 1, S.r), R0 = P[r], u = t - S.phT, ink = DS.ink, clean = !!window.__thumbClean;
      const bk = 'dg2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => dgPaint(x, W, H));
      // la pancarte du crieur, accrochée par deux chaînes : le vrai signal (rouge), ou un faux (bois)
      let word = null, real = false;
      if (S.ph === 'wait') { for (const f of R0.fakes) if (u >= f.t && u < f.t + .75) word = f.w; }
      if (S.ph === 'sig' || (S.ph === 'res' && S.sigT >= 0)) { word = 'SANTÉ !'; real = true; }
      if (S.ph === 'res' && S.res[r] === -1) word = null;
      const sx = W * .16, sy = H * .08, sw = W * .68, sh = H * .105, wig = word ? Math.sin(t * 18) * Math.max(0, .5 - (real ? t - S.sigT : .2)) * .06 : 0;
      for (const cx of [.3, .7]) for (let i = 0; i < 5; i++) { const yy = sy * i / 5; g.beginPath(); g.ellipse(W * cx, yy + sy * .1, W * .008, sy * .1, 0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 2.4; g.stroke(); g.strokeStyle = '#b8bec6'; g.lineWidth = 1.2; g.stroke(); }
      g.save(); g.translate(W / 2, sy); g.rotate(wig); g.translate(-W / 2, -sy);
      if (real) { const gl = g.createRadialGradient(W / 2, sy + sh / 2, sh * .3, W / 2, sy + sh / 2, sw * .7); gl.addColorStop(0, 'rgba(255,90,78,.45)'); gl.addColorStop(1, 'rgba(255,90,78,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, sy + sh * 2); }
      rr(g, sx - 3, sy - 3, sw + 6, sh + 6, 12, ink); rr(g, sx, sy, sw, sh, 10, real ? vgrad(g, sy, sy + sh, ['#e8453c', '#b8262e']) : vgrad(g, sy, sy + sh, ['#8a5a32', '#6b4423']));
      if (!real) for (let i = 1; i < 3; i++) line(g, sx + 6, sy + sh * i / 3, sx + sw - 6, sy + sh * i / 3, 'rgba(40,20,8,.35)', 1.6);
      rr(g, sx + 4, sy + 3, sw - 8, sh * .22, 8, 'rgba(255,255,255,.15)'); for (const [a, b] of [[.04, .2], [.96, .2], [.04, .8], [.96, .8]]) circ(g, sx + sw * a, sy + sh * b, 3, '#c9b45a');
      if (word) { const k = real ? 1 + Math.max(0, .3 - (t - S.sigT)) * 1.4 : 1; g.save(); g.translate(W / 2, sy + sh * .52); g.scale(k, k); dsText(g, word, 0, 0, W * .085, real ? '#fff' : '#ffe066', {out: ink, ow: W * .014, sh: 'rgba(20,14,50,.4)', mw: sw * .88}); g.restore(); }
      else dsText(g, S.ph === 'in' ? `Duel ${r + 1} / ${DG_N}` : S.ph === 'wait' ? 'Attends…' : '', W / 2, sy + sh * .52, W * .06, '#f6e8c8', {sh: 'rgba(20,14,50,.4)'});
      g.restore();
      // les quatre duels
      if (!clean) for (let i = 0; i < DG_N; i++) { const v = S.res[i], won = S.won[i] !== undefined ? S.won[i] : v !== undefined && v >= 0 && v < P[i].rivMs, txt = v === undefined ? `duel ${i + 1}` : v === -1 ? 'faux dép.' : v >= DG_SLOW ? 'trop lent' : `${v} ms`;
        dsPill(g, W * (.19 + i * .207), H * .225, H * .034, txt, {fill: v === undefined ? (i === r ? '#fff3c0' : DS.paper) : v === -1 || v >= DG_SLOW ? DS.bad : won ? DS.good : '#e8b07a', col: v !== undefined && (v === -1 || v >= DG_SLOW || won) ? '#fff' : ink}); }
      // les deux cow-boys face à face
      const s = H * .36, py = H * .82, inK = S.ph === 'in' ? easeOut(u / DG_IN) : 1;
      const shotHit = S.ph === 'res' && S.res[r] !== undefined && !S.pend, mineWin = shotHit && S.win, fs = shotHit && S.res[r] === -1, hk = t - S.shotT;
      const o = rivMs(r), oDrawn = o !== undefined && o >= 0 && S.sigT >= 0 && (S.ph === 'sig' || S.ph === 'res') && t - S.sigT >= o / 1000;   // il dégaine à SON temps
      const myPose = (shotHit || S.pend) && !fs && S.res[r] < DG_SLOW ? 1 : shotHit && !mineWin ? 2 : 0, rvPose = shotHit ? (mineWin ? 2 : 1) : oDrawn ? 1 : 0;
      dgCowboy(g, W * (.22 - (1 - inK) * .3), py, s, me(), 1, myPose, t, hk);
      dgCowboy(g, W * (.78 + (1 - inK) * .3), py, s, riv(r), -1, rvPose, t, hk);
      if (!clean) { dsPill(g, W * (.22 - (1 - inK) * .3), py + H * .035, H * .03, 'TOI', {fill: DS.gold});
        const nm = riv(r); dsPill(g, W * (.78 + (1 - inK) * .3), py + H * .035, H * .03, nm, {fill: (PERSO[nm] && PERSO[nm].c) || DS.paper, col: '#fff'});
        if (foe(r) && o === -1 && S.ph !== 'in') dsPill(g, W * .78, py - s * 1.22, H * .028, 'faux départ !', {fill: DS.bad, col: '#fff'}); }
      if (shotHit && mineWin && hk < 1.2) { const k = clamp01(hk / .9); g.save(); g.translate(W * (.8 + k * .08), py - s * .45 + k * s * .45 - Math.sin(k * Math.PI) * s * .2); g.rotate(k * 5); cmdDrink(g, 'pinte', 0, s * .06, s * .12, t); g.restore(); }
      if (shotHit && myPose === 2 && hk < 1.2) { const k = clamp01(hk / .9); g.save(); g.translate(W * (.2 - k * .08), py - s * .45 + k * s * .45 - Math.sin(k * Math.PI) * s * .2); g.rotate(-k * 5); cmdDrink(g, 'pinte', 0, s * .06, s * .12, t); g.restore(); }
      // la boule d'herbe sèche qui roule pendant l'attente
      if (S.ph === 'wait') { const k = (u * .22) % 1.4 - .2, x = W * k, y = py - s * .05 - Math.abs(Math.sin(u * 5)) * H * .03, rr0 = W * .04; dsShadow(g, x, py, rr0, rr0 * .25, .25); g.save(); g.translate(x, y); g.rotate(u * 6); for (let i = 0; i < 7; i++) { g.beginPath(); g.arc(0, 0, rr0 * (.6 + (i % 3) * .2), i, i + 2.4); g.strokeStyle = ink; g.lineWidth = 3.6; g.stroke(); g.strokeStyle = '#c8a462'; g.lineWidth = 2; g.stroke(); } g.restore(); }
      // l'éclair du signal, le rouge du faux départ
      if (S.sigT >= 0 && t - S.sigT < .14 && (S.ph === 'sig' || S.ph === 'res')) { g.fillStyle = `rgba(255,255,255,${.5 * (1 - (t - S.sigT) / .14)})`; g.fillRect(0, 0, W, H); }
      if (fs && hk < .3) { g.fillStyle = `rgba(232,69,60,${.35 * (1 - hk / .3)})`; g.fillRect(0, 0, W, H); }
      if (!window.__thumbClean) dsLegend(g, W / 2, H * .945, H * .055, [[(gg, sz) => dsMark(gg, 0, 0, sz * .36, true), '« SANTÉ ! » : dégaine', '#1f6b37'], [(gg, sz) => dsMark(gg, 0, 0, sz * .36, false), '« SAUCISSE ! »… : faux départ', '#9b2a22']], t, W * .94);   // le vrai signal, et les faux
      fx.draw(g); ban.draw(g, W, H * .38, dt, W * .085); drawPops(g, dt);
    },
    value: () => { let s = 0; for (let i = 0; i < DG_N; i++) { const v = S.res[i]; s += v === undefined ? DG_SLOW : v === -1 ? DG_FALSE : v; } return s; },
    live: () => S.res.length, scoreTxt: () => `${ic('crosshair')} duel ${Math.min(DG_N, S.r + 1)}/${DG_N}`,
    endTxt: v => `${v} ms au total`,
    snap: t => [t, S.r, ['in', 'wait', 'sig', 'res', 'end'].indexOf(S.ph), S.phT, S.sigT, S.win ? 1 : 0, ...DG_K.map(i => S.res[i] === undefined ? -2 : S.res[i]), ...DG_K.map(i => S.won[i] === undefined ? -1 : S.won[i] ? 1 : 0)],
    apply(a) {
      const [, r, ph, phT, sigT, win] = a, rs = a.slice(6, 6 + DG_N), ws = a.slice(6 + DG_N, 6 + 2 * DG_N), was = S.ph + S.r;
      S.r = r; S.ph = ['in', 'wait', 'sig', 'res', 'end'][ph] || 'in'; S.phT = phT; S.sigT = sigT; S.win = !!win; S.pend = false; rs.forEach((v, i) => { if (v !== -2) S.res[i] = v; }); ws.forEach((v, i) => { if (v === 0 || v === 1) S.won[i] = v === 1; });
      if (S.ph === 'res' && was !== S.ph + S.r) { const v = S.res[S.r]; ban.show(v === -1 ? 'Faux départ !' : `${v} ms`, v === -1 ? MBAD : S.win ? MGOLD : '#fff', null, 1.2); }
    },
    ai(v) { plan = dgSplit(cfg, v); },
    endT: () => { if (!plan) return 0; const P2 = dgPlan(cfg.seed); let e = 0; plan.forEach((p, i) => { e += DG_IN + (p < 0 ? P2[i].delay * .6 : P2[i].delay + p / 1000) + DG_RES; }); return e; },
  };
}
PLACE_GAMES.degaine = {
  name: 'Dégaine !', rule: 'Quatre duels au soleil de midi, place du Mercadial, contre ton vrai adversaire. Les deux cow-boys se font face, la main sur la pinte. Au signal « SANTÉ ! », touche l’écran le plus vite possible pour dégainer. Mais le crieur s’amuse : « SAUCISSE ! », « SAMEDI ! »… Touche sur un faux signal ou trop tôt, c’est le faux départ (+0,9 s). Le plus petit temps total sur les trois duels gagne.',
  cfg: duo => {                                             // tout le monde joue, en nombre pair : par deux, toujours contre le même (les humains entre eux d'abord)
    const c = {seed: Math.floor(R() * 2e9)};
    if (Array.isArray(duo) && duo.length >= 2 && duo.length % 2 === 0) {
      const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const ord = [...mix(duo.filter(q => !q.bot)), ...mix(duo.filter(q => q.bot))].map(q => q.n);
      c.pairs = []; for (let i = 0; i < ord.length; i += 2) c.pairs.push([ord[i], ord[i + 1]]);
    }
    return c;
  }, ok: v => Math.round(mgNum(v, 0, DG_N * DG_SLOW, DG_N * DG_SLOW)), key: v => -v,
  fmt: v => v + ' ms', sub: (v, c) => { const f = dgSplit(c, v).filter(x => x < 0).length; return f ? `dont ${f} faux départ${f > 1 ? 's' : ''}` : `sur les ${DG_N} duels`; },
  bot: () => { let s = 0; for (let i = 0; i < DG_N; i++) s += R() < .05 ? DG_FALSE : Math.round(Math.min(800, 290 + Math.abs(mgGauss()) * 90)); return s; },
  sim: (v, c, t) => { const P = dgPlan(c.seed), sp = dgSplit(c, v); let e = 0, n = 0; sp.forEach((p, i) => { e += DG_IN + (p < 0 ? P[i].delay * .6 : P[i].delay + p / 1000) + DG_RES; if (e * 1000 <= t) n++; }); return n >= DG_N ? {fin: v} : {v: n}; },
  dur: (v, c) => { const P = dgPlan(c.seed); let e = 0; dgSplit(c, v).forEach((p, i) => { e += DG_IN + (p < 0 ? P[i].delay * .6 : P[i].delay + p / 1000) + DG_RES; }); return e * 1000 + 300; },
  viz: s => { const n = s.fin !== undefined ? DG_N : s.v || 0; return `<span class="mv-txt">${ic('crosshair')} ${n}/${DG_N}</span>`; },
  scene: degaineScene,
};

// ================================================================ 4. LA COMMANDE : le carnet du serveur, au Café Maury
// Un pote passe commande pour sa table. Le carnet reste ouvert quelques secondes : retiens tout. Puis sers les bonnes boissons
// (dans n'importe quel ordre) avant la fin du temps. Manche 2 : une commande plus longue. Manche 3 : coup de feu,
// 5 boissons et l'étagère rangée autrement. Une boisson qui n'était pas commandée, et la manche s'arrête là.
const CMD_D = [
  {id: 'pinte', nm: 'Pinte', un: 'une pinte'}, {id: 'peche', nm: 'Pinte pêche', un: 'une pinte pêche'}, {id: 'mate', nm: 'Maté', un: 'un maté'},
  {id: 'perrier', nm: 'Perrier tranche', un: 'un Perrier tranche'}, {id: 'rouge', nm: 'Verre de rouge', un: 'un verre de rouge'}, {id: 'cafe', nm: 'Café', un: 'un café'},
];
const CMD_N = [3, 4, 5, 5, 6], CMD_SERVE = 8, CMD_ARR = .8, CMD_CHG = 2.4, CMD_RES = 1.5, CMD_CAP = [62, 58, 54, 50, 46], CMD_TOT = 23;
const cmdMem = m => 1.4 + .6 * m;
function cmdPlan(seed) {
  const r = mulberry((seed ^ 0x6c0a3d) >>> 0), r2 = mulberry((seed ^ 0x51a7e) >>> 0), who = Object.keys(PERSO).sort(() => r2() - .5);
  const rounds = CMD_N.map((m, i) => {
    const ord = []; while (ord.length < m) { const d = Math.floor(r() * 6); if (ord.filter(x => x === d).length < 2) ord.push(d); }
    const fin = ord.slice(); let chg = null;
    return {ord, fin, chg};
  });
  const shelf = [0, 1, 2, 3, 4, 5].sort(() => r() - .5); if (shelf.every((d, i) => d === i)) shelf.reverse();
  return {rounds, who, shelf};
}
const cmdArr = r => r === 0 ? 3.8 : r === 2 ? 2.8 : CMD_ARR;                 // la 1re manche et le coup de feu s'annoncent en images
const cmdPhases = r => [cmdArr(r), cmdMem(CMD_N[r]), 0];                        // avant le service : arrivée, carnet (plus de changement d'avis)
// ce que fait un bot pour obtenir pile « v » : manches réussies d'abord (les plus courtes), puis une erreur
function cmdBot(cfg, v) {
  const P = cmdPlan(cfg.seed), r = seedR(cfg, 53); let n = Math.floor(v / 1000), b = v % 1000;
  return CMD_N.map((m, i) => {
    const fin = P.rounds[i].fin, ok = n >= m, k = ok ? m : n; n -= k;
    const rem = ok ? Math.min(CMD_CAP[i], b) : 0; if (ok) b -= rem;
    const order = fin.slice().sort(() => r() - .5).slice(0, k), taps = [];
    if (ok) { const f = CMD_SERVE - (rem + .5) / 10; order.forEach((d, j) => taps.push([.55 + (f - .55) * (j + 1) / m, d])); }
    else { order.forEach((d, j) => taps.push([.6 + j * .6, d])); const left = fin.slice(); order.forEach(d => left.splice(left.indexOf(d), 1)); const bad = [0, 1, 2, 3, 4, 5].filter(d => !left.includes(d)); taps.push([.6 + k * .6, bad[Math.floor(r() * bad.length)]]); }
    return {taps, end: taps[taps.length - 1][0]};
  });
}
function drawDrink(g, id, x, by, s, t = 0, dark = false) {      // une boisson (centre x, posée en by, hauteur s) ; dark : sur du papier clair
  const OL = dark ? 'rgba(70,85,100,.75)' : 'rgba(245,250,255,.9)';
  const glass = (wt, wb, h, fill, lv, foam) => {
    const path = () => { g.beginPath(); g.moveTo(x - wb / 2, by); g.lineTo(x - wt / 2, by - h); g.lineTo(x + wt / 2, by - h); g.lineTo(x + wb / 2, by); g.closePath(); };
    path(); g.fillStyle = 'rgba(220,235,245,.18)'; g.fill();
    g.save(); path(); g.clip(); const yl = by - h * lv; g.fillStyle = vgrad(g, yl, by, fill); g.fillRect(x - wt, yl, wt * 2, h * lv);
    if (foam) { g.fillStyle = foam; g.fillRect(x - wt, yl - h * .12, wt * 2, h * .12 + 1); } g.restore();
    path(); g.strokeStyle = OL; g.lineWidth = Math.max(1.5, s * .03); g.stroke();
    line(g, x - wt * .28, by - h * .85, x - wb * .3, by - h * .15, 'rgba(255,255,255,.45)', Math.max(1.5, s * .04));
  };
  if (id === 'pinte') glass(s * .62, s * .48, s, ['#ffcf4d', '#f0a21b', '#c9700c'], .84, '#fffaf0');
  else if (id === 'peche') glass(s * .62, s * .48, s, ['#ffc46a', '#f59b45', '#ff7f6e'], .84, '#fff1e4');
  else if (id === 'mate') drawTirBottle(g, 'mate', x, by - s * .55, s * 1.08, 0);
  else if (id === 'perrier') {
    glass(s * .62, s * .54, s * .7, ['rgba(214,240,255,.45)', 'rgba(176,218,240,.55)'], .78, null);
    for (let i = 0; i < 6; i++) circ(g, x + (i % 3 - 1) * s * .14, by - s * (.1 + ((i * .17 + t * .6) % .5)), s * .025, 'rgba(255,255,255,.9)');
    g.save(); g.translate(x + s * .26, by - s * .7); g.rotate(-.35); g.beginPath(); g.arc(0, 0, s * .17, .15, Math.PI - .15); g.closePath(); g.fillStyle = '#f7d84a'; g.fill();
    g.beginPath(); g.arc(0, 0, s * .13, .2, Math.PI - .2); g.closePath(); g.fillStyle = '#fff2a6'; g.fill(); g.restore();
  } else if (id === 'rouge') {
    const cy = by - s * .68; ell(g, x, by - s * .02, s * .2, s * .05, OL); line(g, x, by - s * .03, x, cy + s * .2, OL, Math.max(2, s * .04));
    g.beginPath(); g.moveTo(x - s * .26, cy - s * .2); g.quadraticCurveTo(x - s * .28, cy + s * .22, x, cy + s * .22); g.quadraticCurveTo(x + s * .28, cy + s * .22, x + s * .26, cy - s * .2); g.closePath();
    g.fillStyle = 'rgba(220,235,245,.2)'; g.fill(); g.save(); g.clip(); g.fillStyle = vgrad(g, cy - s * .02, cy + s * .22, ['#b3203a', '#6e0f22']); g.fillRect(x - s * .3, cy - s * .02, s * .6, s * .3); g.restore();
    g.strokeStyle = OL; g.lineWidth = Math.max(1.5, s * .03); g.stroke();
  } else if (id === 'cafe') {
    ell(g, x, by - s * .04, s * .36, s * .08, dark ? '#d8d2c6' : '#f4f1ea'); ell(g, x, by - s * .06, s * .24, s * .05, dark ? '#bdb6a8' : '#d9d3c8');
    rr(g, x - s * .22, by - s * .44, s * .44, s * .38, s * .1, '#ffffff', '#cfc8bc', 1.5); ell(g, x, by - s * .43, s * .2, s * .05, '#4a2a14');
    g.beginPath(); g.arc(x + s * .26, by - s * .27, s * .09, -1.3, 1.3); g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(2, s * .05); g.stroke();
    for (let i = 0; i < 2; i++) { const k = (t * .8 + i * .5) % 1; g.globalAlpha = .7 * (1 - k); g.beginPath(); g.moveTo(x - s * .06 + i * s * .12, by - s * .5); g.quadraticCurveTo(x - s * .12 + i * s * .12, by - s * (.6 + k * .15), x - s * .04 + i * s * .12, by - s * (.7 + k * .2)); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.stroke(); g.globalAlpha = 1; }
  }
}
// ---- la refonte « Maury 2.5D » de la commande : les boissons en autocollant, le bar en couches, le pote au comptoir, le carnet du serveur
function cmdDrink(g, id, x, by, s, t = 0) {                    // une boisson (centre x, posée en by, hauteur s), contour encre
  const ink = DS.ink, lw = Math.max(1.6, s * .045);
  const glass = (wt, wb, h, cols, lv, foam) => {
    const path = () => { g.beginPath(); g.moveTo(x - wb / 2, by); g.lineTo(x - wt / 2, by - h); g.lineTo(x + wt / 2, by - h); g.lineTo(x + wb / 2, by); g.closePath(); };
    path(); g.fillStyle = 'rgba(234,245,252,.85)'; g.fill();
    g.save(); path(); g.clip(); const yl = by - h * lv; g.fillStyle = vgrad(g, yl, by, cols); g.fillRect(x - wt, yl, wt * 2, h * lv + 1);
    for (let i = 0; i < 4; i++) circ(g, x + (i % 2 ? .14 : -.12) * wt + (i - 1.5) * wt * .05, by - h * lv * ((i * .23 + t * .5) % 1), Math.max(1, s * .018), 'rgba(255,255,255,.55)');
    if (foam) { g.fillStyle = foam; g.fillRect(x - wt, yl - h * .02, wt * 2, h * .16); }
    g.restore();
    path(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
    line(g, x - wt * .3, by - h * .8, x - wb * .3, by - h * .14, 'rgba(255,255,255,.7)', Math.max(1.4, s * .05));
    if (foam) {
      const ry = by - h * lv - h * .02, B = [[-.27, .2], [0, .25], [.27, .2]];
      for (const [dx, r] of B) circ(g, x + dx * wt, ry, wt * r + lw, ink);
      for (const [dx, r] of B) circ(g, x + dx * wt, ry, wt * r, foam);
      g.fillStyle = foam; g.fillRect(x - wt * .5 + lw, ry, wt - lw * 2, h * .06);
      circ(g, x - wt * .08, ry - wt * .08, wt * .07, '#ffffff');
    }
  };
  if (id === 'pinte') glass(s * .62, s * .48, s, ['#ffd65e', '#f3a71f', '#cf760c'], .82, '#fffaf0');
  else if (id === 'peche') { glass(s * .62, s * .48, s, ['#ffd0a4', '#ff9d68', '#ff6f7c'], .82, '#fff1e6'); }
  else if (id === 'mate') {
    const bw = s * .36, bh = s * .62, nk = s * .13;
    rr(g, x - bw / 2, by - bh, bw, bh, bw * .28, vgrad(g, by - bh, by, ['#e19a36', '#b8681a', '#7c430c']), ink, lw);
    g.beginPath(); g.moveTo(x - bw / 2 + lw, by - bh + bw * .2); g.quadraticCurveTo(x - nk * .5, by - bh - s * .06, x - nk * .5, by - bh - s * .2); g.lineTo(x + nk * .5, by - bh - s * .2); g.quadraticCurveTo(x + nk * .5, by - bh - s * .06, x + bw / 2 - lw, by - bh + bw * .2); g.closePath();
    g.fillStyle = '#c47a22'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    rr(g, x - nk * .7, by - bh - s * .3, nk * 1.4, s * .1, s * .025, '#3f6fd0', ink, lw * .9);
    rr(g, x - bw / 2 + lw * .5, by - bh * .7, bw - lw, bh * .34, 2, '#ffe064'); rr(g, x - bw / 2 + lw * .5, by - bh * .58, bw - lw, bh * .1, 1, '#3f6fd0');
    line(g, x - bw * .3, by - bh * .9, x - bw * .3, by - bh * .1, 'rgba(255,255,255,.45)', Math.max(1.4, s * .04));
  } else if (id === 'perrier') {
    glass(s * .6, s * .52, s * .72, ['#d9f1fd', '#a6d8f0'], .8, null);
    g.save(); g.translate(x + s * .25, by - s * .72); g.rotate(-.35);
    g.beginPath(); g.arc(0, 0, s * .18, .1, Math.PI - .1); g.closePath(); g.fillStyle = '#f7d84a'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .9; g.stroke();
    g.beginPath(); g.arc(0, 0, s * .13, .2, Math.PI - .2); g.closePath(); g.fillStyle = '#fff4b0'; g.fill();
    for (let i = 1; i < 4; i++) { const a = .2 + i * (Math.PI - .4) / 4; line(g, 0, 0, Math.cos(a) * s * .12, Math.sin(a) * s * .12, '#f7d84a', 1); }
    g.restore();
  } else if (id === 'rouge') {
    const cy = by - s * .66;
    ell(g, x, by - s * .02, s * .2 + lw * .6, s * .05 + lw * .6, ink); ell(g, x, by - s * .02, s * .2, s * .05, '#e6f2f8');
    line(g, x, by - s * .04, x, cy + s * .2, ink, Math.max(3, s * .07)); line(g, x, by - s * .04, x, cy + s * .2, '#e6f2f8', Math.max(1.4, s * .035));
    const bowl = () => { g.beginPath(); g.moveTo(x - s * .27, cy - s * .22); g.quadraticCurveTo(x - s * .3, cy + s * .24, x, cy + s * .24); g.quadraticCurveTo(x + s * .3, cy + s * .24, x + s * .27, cy - s * .22); g.closePath(); };
    bowl(); g.fillStyle = 'rgba(234,245,252,.85)'; g.fill();
    g.save(); bowl(); g.clip(); g.fillStyle = vgrad(g, cy - s * .02, cy + s * .24, ['#c8263f', '#7a0f24']); g.fillRect(x - s * .32, cy - s * .02, s * .64, s * .3); ell(g, x, cy - s * .02, s * .26, s * .04, '#e0485e'); g.restore();
    bowl(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    line(g, x - s * .17, cy - s * .14, x - s * .16, cy + s * .08, 'rgba(255,255,255,.7)', Math.max(1.4, s * .045));
  } else if (id === 'cafe') {
    ell(g, x, by - s * .05, s * .38 + lw * .7, s * .09 + lw * .7, ink); ell(g, x, by - s * .05, s * .38, s * .09, '#f7f4ee'); ell(g, x, by - s * .07, s * .24, s * .05, '#dcd6cb');
    g.beginPath(); g.arc(x + s * .25, by - s * .28, s * .1, -1.3, 1.3); g.strokeStyle = ink; g.lineWidth = Math.max(4, s * .1); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(2, s * .05); g.stroke();
    rr(g, x - s * .23, by - s * .46, s * .46, s * .4, s * .1, vgrad(g, by - s * .46, by - s * .06, ['#ffffff', '#e8e2d8']), ink, lw);
    ell(g, x, by - s * .45, s * .2, s * .05, '#5b3018'); ell(g, x - s * .05, by - s * .46, s * .07, s * .015, '#a0683e');
    for (let i = 0; i < 2; i++) { const k = (t * .8 + i * .5) % 1; g.globalAlpha = .75 * (1 - k); g.beginPath(); g.moveTo(x - s * .06 + i * s * .12, by - s * .52); g.quadraticCurveTo(x - s * .13 + i * s * .12, by - s * (.62 + k * .15), x - s * .04 + i * s * .12, by - s * (.72 + k * .2)); g.strokeStyle = '#ffffff'; g.lineWidth = Math.max(2, s * .04); g.lineCap = 'round'; g.stroke(); g.globalAlpha = 1; }
  }
}
// le bar du Café Maury, version 2.5D : boiseries, grand miroir cerclé de laiton, étagères éclairées, lampes, frigos, tireuse, comptoir verni
function cmdPaintBar(g, W, H, o = {}) {
  const ink = DS.ink, yb = H * (o.yb || .44), yc = H * (o.yc || .62);
  g.fillStyle = vgrad(g, 0, yb, ['#341c11', '#4d2c19', '#371e12']); g.fillRect(0, 0, W, yb);
  for (let i = 0; i <= 8; i++) { line(g, W * i / 8, 0, W * i / 8, yb, 'rgba(0,0,0,.28)', 2); line(g, W * i / 8 + 2, 0, W * i / 8 + 2, yb, 'rgba(255,214,160,.05)', 1); }
  const mx = W * .05, my = H * .04, mw = W * .9, mh = yb - H * .08;
  rr(g, mx - 5, my - 5, mw + 10, mh + 10, 16, ink); rr(g, mx - 3.5, my - 3.5, mw + 7, mh + 7, 15, vgrad(g, my, my + mh, ['#f0c46a', '#b98232', '#e2ad55']));
  rr(g, mx, my, mw, mh, 12, vgrad(g, my, my + mh, ['#6e5b4d', '#4b3b31', '#3a2d25']), ink, 1.6);
  g.save(); rrect(g, mx, my, mw, mh, 12); g.clip();
  g.fillStyle = 'rgba(255,255,255,.07)'; for (const [a, b] of [[.18, .3], [.5, .55], [.78, .82]]) { g.beginPath(); g.moveTo(W * a, my); g.lineTo(W * b, my); g.lineTo(W * (b - .2), my + mh); g.lineTo(W * (a - .2), my + mh); g.closePath(); g.fill(); }
  const cols = ['#2e8a55', '#8a2424', '#d8ad2c', '#3f63a0', '#e9e2d0', '#6a3a80', '#b8662a', '#23604a'];
  for (let s = 0; s < 2; s++) {
    const y = H * (.17 + s * .135);
    const glow = g.createLinearGradient(0, y - H * .09, 0, y); glow.addColorStop(0, 'rgba(255,190,110,0)'); glow.addColorStop(1, 'rgba(255,190,110,.28)'); g.fillStyle = glow; g.fillRect(mx, y - H * .09, mw, H * .09);
    for (let i = 0; i < 12; i++) {
      const x = W * (.115 + i * .068) + (s ? W * .02 : 0), kind = (i * 5 + s * 3) % 4, c = cols[(i + s * 3) % cols.length], h = H * (kind === 2 ? .045 : kind === 1 ? .068 : .058 + ((i * 7) % 3) * .006), bw = W * (kind === 2 ? .04 : .03);
      if (kind === 3 && i % 2) { rr(g, x - W * .016, y - H * .028, W * .032, H * .028, 3, 'rgba(220,235,245,.35)', ink, 1.2); continue; }   // un verre retourné
      rr(g, x - bw / 2, y - h, bw, h, bw * .3, c, ink, 1.4); rr(g, x - W * .006, y - h - H * .022, W * .012, H * .026, 2, shade(c, -.15), ink, 1.2);
      rr(g, x - bw * .38, y - h * .62, bw * .76, h * .28, 2, i % 3 ? '#fff4dc' : '#f2d27a'); line(g, x - bw * .24, y - h + 4, x - bw * .24, y - 4, 'rgba(255,255,255,.35)', 1.6);
    }
    rr(g, mx + W * .015, y, mw - W * .03, H * .013, 3, '#a86a38', ink, 1.4); g.fillStyle = 'rgba(255,230,190,.35)'; g.fillRect(mx + W * .02, y + 1, mw - W * .04, 1.5);
  }
  g.restore();
  // l'ardoise « La carte » accrochée au miroir
  if (!o.noCard) {
  const ax = W * .66, ay = H * .345, aw = W * .25, ah = H * .075;
  line(g, ax + aw * .2, ay, ax + aw * .5, ay - H * .02, '#2a1a10', 1.4); line(g, ax + aw * .8, ay, ax + aw * .5, ay - H * .02, '#2a1a10', 1.4);
  rr(g, ax - 2, ay - 2, aw + 4, ah + 4, 6, ink); rr(g, ax, ay, aw, ah, 5, '#9a6a3a'); rr(g, ax + 4, ay + 4, aw - 8, ah - 8, 3, '#2c3833');
  dsText(g, 'La carte', ax + aw / 2, ay + ah * .36, ah * .3, '#f3efe2', {f: DS.hand, w: 400, sh: false});
  dsText(g, 'pinte 4€ · maté 3€', ax + aw / 2, ay + ah * .7, ah * .2, 'rgba(243,239,226,.75)', {f: DS.hand, w: 400, sh: false, mw: aw * .85});
  }
  // les lampes suspendues (abat-jour laiton, halo chaud)
  for (const x of [.22, .5, .78]) {
    const gl = g.createRadialGradient(W * x, H * .05, 2, W * x, H * .08, W * .26); gl.addColorStop(0, 'rgba(255,214,140,.5)'); gl.addColorStop(1, 'rgba(255,214,140,0)');
    g.fillStyle = gl; g.fillRect(W * x - W * .28, 0, W * .56, H * .32);
    line(g, W * x, 0, W * x, H * .028, ink, 2.4);
    g.beginPath(); g.moveTo(W * x - W * .05, H * .052); g.lineTo(W * x + W * .05, H * .052); g.lineTo(W * x + W * .022, H * .027); g.lineTo(W * x - W * .022, H * .027); g.closePath();
    g.fillStyle = vgrad(g, H * .027, H * .052, ['#f0be5c', '#b9802a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
    ell(g, W * x, H * .053, W * .035, H * .006, '#fff1c8'); circ(g, W * x, H * .056, W * .012, '#fffbe8');
  }
  // le plan de travail du fond : frigos vitrés, placards, la tireuse en laiton
  g.fillStyle = vgrad(g, yb, yc, ['#3a2215', '#29170e']); g.fillRect(0, yb, W, yc - yb);
  rr(g, -4, yb, W + 8, H * .018, 3, '#8a5530', ink, 1.6); g.fillStyle = 'rgba(255,230,190,.3)'; g.fillRect(0, yb + 2, W, 1.5);
  for (let i = 0; i < 4; i++) {
    const x = W * (.03 + i * .245), w = W * .21, yy = yb + H * .04, h = yc - yy - H * .025;
    if (i === 0 || i === 3) {
      rr(g, x - 1.5, yy - 1.5, w + 3, h + 3, 7, ink); rr(g, x, yy, w, h, 6, vgrad(g, yy, yy + h, ['#1d4550', '#0f2830']), '#a9b2ba', 2);
      const gl = g.createRadialGradient(x + w / 2, yy + h * .3, 2, x + w / 2, yy + h * .5, w * .8); gl.addColorStop(0, 'rgba(170,230,255,.25)'); gl.addColorStop(1, 'rgba(170,230,255,0)'); g.fillStyle = gl; g.fillRect(x, yy, w, h);
      for (let j = 0; j < 3; j++) { const sy = yy + h * (.3 + j * .29); line(g, x + 4, sy, x + w - 4, sy, 'rgba(210,240,250,.45)', 2); for (let k = 0; k < 5; k++) rr(g, x + w * (.08 + k * .175), sy - h * .17, w * .11, h * .16, 3, ['#d8ad2c', '#2e8a55', '#8a2424', '#e9e2d0', '#3f63a0'][(k + j + i) % 5], 'rgba(28,27,58,.7)', 1); }
      g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(x + w * .15, yy); g.lineTo(x + w * .35, yy); g.lineTo(x + w * .1, yy + h); g.lineTo(x - w * .1, yy + h); g.closePath(); g.fill();
    } else { rr(g, x, yy, w, h, 6, '#4f2f1a', ink, 1.6); rr(g, x + w * .12, yy + h * .14, w * .76, h * .72, 4, null, 'rgba(255,220,160,.18)', 2); circ(g, x + w * .84, yy + h * .5, 3.5, '#e0b050'); }
  }
  // la tireuse (trois becs) posée au milieu du plan de travail
  const tx0 = W * .5, ty0 = yb;
  if (!o.noTap) {
  rr(g, tx0 - W * .13, ty0 - H * .055, W * .26, H * .022, 5, vgrad(g, ty0 - H * .055, ty0 - H * .033, ['#f3cf7a', '#b9822e']), ink, 1.6);
  for (const [k, c] of [[-1, '#e0363f'], [0, '#2a6fd0'], [1, '#f2b230']]) { const x = tx0 + k * W * .08; rr(g, x - W * .008, ty0 - H * .036, W * .016, H * .03, 3, '#d9a64a', ink, 1.2); rr(g, x - W * .011, ty0 - H * .1, W * .022, H * .048, W * .008, c, ink, 1.4); rr(g, x - W * .006, ty0 - H * .095, W * .006, H * .03, 2, 'rgba(255,255,255,.35)'); }
  }
  // le comptoir verni
  g.fillStyle = vgrad(g, yc, H, ['#74421f', '#512c15', '#33190c']); g.fillRect(0, yc, W, H - yc);
  for (let i = 0; i < 4; i++) { rr(g, W * (.04 + i * .24), yc + H * .05, W * .2, H - yc - H * .1, 6, 'rgba(0,0,0,.08)', 'rgba(255,220,160,.16)', 2); }
  rr(g, -4, yc - H * .024, W + 8, H * .032, 6, vgrad(g, yc - H * .024, yc + H * .008, ['#d9995a', '#93582a']), ink, 2);
  line(g, 0, yc - H * .021, W, yc - H * .021, 'rgba(255,244,220,.55)', 2);
  g.fillStyle = vgrad(g, yc + H * .008, yc + H * .03, ['rgba(0,0,0,.35)', 'rgba(0,0,0,0)']); g.fillRect(0, yc + H * .008, W, H * .022);
  line(g, 0, H - H * .035, W, H - H * .035, ink, 8); line(g, 0, H - H * .035, W, H - H * .035, '#e0b050', 5); line(g, 0, H - H * .035 - 1.5, W, H - H * .035 - 1.5, 'rgba(255,255,255,.45)', 1.5);
  dsGrain(g, W, H, .045); dsVignette(g, W, H, .3);
}
// le pote qui commande : un buste dessiné à sa couleur, et sa vraie photo en tête (avec son prénom)
function cmdCustomer(g, nm, x, y, s, t, mood) {
  const c = (PERSO[nm] && PERSO[nm].c) || '#888', ink = DS.ink, lw = Math.max(1.8, s * .06);
  const hop = mood === 'happy' ? Math.abs(Math.sin(t * 8)) * s * .22 : 0, sh = mood === 'angry' ? Math.sin(t * 40) * s * .06 : mood === 'wait' ? Math.sin(t * 6) * s * .02 : 0, br = Math.sin(t * 2.3) * .014;
  const bw = s * 2.7, bh = s * 1.35, X = x + sh, Y = y - hop;
  g.save(); g.translate(X, Y); g.scale(1 + br * .5, 1 - br);
  g.beginPath(); g.moveTo(-bw / 2, 0); g.bezierCurveTo(-bw / 2, -bh * .75, -bw * .36, -bh, -s * .55, -bh); g.lineTo(s * .55, -bh); g.bezierCurveTo(bw * .36, -bh, bw / 2, -bh * .75, bw / 2, 0); g.closePath();
  g.fillStyle = vgrad(g, -bh, 0, [shade(c, .2), c, shade(c, -.25)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.ellipse(-bw * .22, -bh * .65, bw * .15, bh * .5, -.4, 0, Math.PI * 2); g.fill(); g.restore();
  g.beginPath(); g.moveTo(-s * .5, -bh); g.quadraticCurveTo(0, -bh * .62, s * .5, -bh); g.strokeStyle = shade(c, -.4); g.lineWidth = lw; g.stroke();
  if (mood === 'happy') for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * bw * .38, -bh * .55); g.quadraticCurveTo(sd * bw * .62, -bh * 1.1, sd * bw * .55, -bh * 1.55); g.strokeStyle = ink; g.lineWidth = s * .34; g.lineCap = 'round'; g.stroke(); g.strokeStyle = c; g.lineWidth = s * .24; g.stroke(); circ(g, sd * bw * .55, -bh * 1.6, s * .2 + lw * .5, ink); circ(g, sd * bw * .55, -bh * 1.6, s * .2, '#f0c49e'); }
  g.restore();
  const hy = Y - bh - s * .88;
  dsPortrait(g, nm, X, hy, s, {col: c});
  if (mood === 'angry') for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i * .5) % 1, sd = i ? 1 : -1; g.globalAlpha = 1 - k; circ(g, X + sd * s * 1.15, hy - s * .7 - k * s * 1.1, s * (.16 + k * .22), 'rgba(255,255,255,.9)'); g.globalAlpha = 1; }
  if (mood === 'happy') { const k = (t * 1.4) % 1; g.globalAlpha = 1 - k; g.fillStyle = '#ff5a7a'; g.save(); g.translate(X + s * 1.2, hy - s * .6 - k * s); const r = s * .2; g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.4, -r * .1, -r * .6, -r * 1.1, 0, -r * .35); g.bezierCurveTo(r * .6, -r * 1.1, r * 1.4, -r * .1, 0, r * .9); g.fill(); g.restore(); g.globalAlpha = 1; }
  g.font = `400 ${s * .5}px ${DS.title}`; const tw = g.measureText(nm).width + s * .6, th = s * .62;
  dsPanel(g, X - tw / 2, Y - bh * .62, tw, th, {fill: DS.gold, r: th / 2, lip: 2, gloss: false, ew: 1.8}); dsText(g, nm, X, Y - bh * .62 + th * .52, s * .46, DS.ink, {sh: false, mw: tw * .9});
}
// le carnet du serveur : spirale, bandeau rouge MAURY, lignes bleues, la commande au stylo
function cmdNotepad(g, x0, y0, w, h, nm, ord, t) {
  const ink = DS.ink;
  dsShadow(g, x0 + w * .55, y0 + h + 6, w * .55, 10, .4);
  rr(g, x0 + 7, y0 + 7, w, h, 10, '#8a6a44', ink, 1.6);
  rr(g, x0 + 3.5, y0 + 3.5, w, h, 10, '#f1ead6', ink, 1.4);
  rr(g, x0, y0, w, h, 10, '#fffdf3', ink, 2);
  g.save(); rrect(g, x0, y0, w, h, 10); g.clip();
  g.fillStyle = '#c8323e'; g.fillRect(x0, y0, w, cmdH0(h)); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x0, y0, w, cmdH0(h) * .35);
  line(g, x0 + w * .12, y0 + cmdH0(h), x0 + w * .12, y0 + h, 'rgba(220,60,70,.45)', 1.6);
  g.restore();
  line(g, x0, y0 + cmdH0(h), x0 + w, y0 + cmdH0(h), ink, 1.6);
  for (let i = 0; i < 9; i++) { const rx = x0 + w * (.1 + i * .1); rr(g, rx - 3, y0 - 9, 6, 16, 3, '#b8bec6', ink, 1.3); }
  dsText(g, 'MAURY', x0 + w * .2, y0 + cmdH0(h) * .56, cmdH0(h) * .5, '#fff', {sh: 'rgba(80,0,10,.4)'});
  dsText(g, `Table de ${nm}`, x0 + w * .67, y0 + cmdH0(h) * .56, cmdH0(h) * .42, '#fff3c0', {f: DS.hand, w: 400, sh: false, mw: w * .5});
  const lh = (h - cmdH0(h) - h * .04) / Math.max(1, ord.length);
  ord.forEach((d, i) => {
    const yy = y0 + cmdH0(h) + lh * (i + .5) + h * .02;
    line(g, x0 + w * .03, yy + lh * .42, x0 + w * .97, yy + lh * .42, 'rgba(80,130,200,.35)', 1.2);
    cmdDrink(g, CMD_D[d].id, x0 + w * .22, yy + lh * .36, lh * .72, t);
    dsText(g, CMD_D[d].nm, x0 + w * .34, yy + lh * .02, lh * .4, '#2a3a8e', {f: DS.hand, w: 400, a: 'left', sh: false, mw: w * .6});
  });
}
const cmdH0 = h => Math.min(h * .2, 46);                        // la hauteur du bandeau rouge du carnet
function cmdRing(g, x, y, r, fr, txt, hot, t) {                // un petit chrono en anneau
  circ(g, x, y + 3, r + 3, 'rgba(20,14,50,.28)'); circ(g, x, y, r + 2.4, DS.ink); circ(g, x, y, r, DS.paper);
  g.beginPath(); g.arc(x, y, r * .76, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp01(fr)); g.strokeStyle = hot ? DS.bad : DS.good; g.lineWidth = r * .26; g.lineCap = 'round'; g.stroke();
  dsText(g, txt, x, y + 1, r * (hot ? .82 + Math.sin(t * 14) * .05 : .78), hot ? '#d8323e' : DS.ink, {sh: false});
}
function commandeScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {}, FLY = [], DROP = {}; let seen = 0, seenR = -1, lastD = -9;
  const who = r => { const w = P.who.filter(n => n !== (q && q.n)); return w[r % w.length]; };
  const slot = (i, r, k) => {                                   // la place du bouton i (manche 3 : l'étagère est rangée autrement)
    const pos = j => [W * (.18 + (j % 3) * .32), H * (.745 + Math.floor(j / 3) * .135)];
    if (r < 2) return pos(i); const a = pos(i), b = pos(P.shelf.indexOf(i)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  };
  // l'étagère rangée autrement à partir de la manche 3 (elle s'y déplace au début du service), et elle le reste ensuite :
  // l'affichage ET les touches lisent la même position (avant, aux manches 4 et 5, l'étagère était redessinée dans l'ordre
  // d'origine alors que les touches restaient mélangées : une bonne commande comptait faux)
  const mvAt = (r, t) => r < 2 ? 0 : r > 2 ? 1 : S.ph === 'serve' ? easeOut(Math.min(1, (t - S.serveT) / .6)) : S.ph === 'res' ? 1 : 0;
  const TY = () => H * .598, slotX = (i, m) => W / 2 + (i - (m - 1) / 2) * W * .135;
  const left = () => { const l = P.rounds[S.r].fin.slice(); S.served.forEach(d => { const j = l.indexOf(d); if (j >= 0) l.splice(j, 1); }); return l; };
  function verdict(how, rem) {
    if (how === 'ok') ban.show('Commande parfaite !', DS.gold, rem != null ? `+${nf(rem / 10, 1)} s de bonus` : null, 1.4);
    else ban.show(how === 'bad' ? 'Pas commandé !' : 'Trop lent…', DS.bad, how === 'bad' ? 'la manche s’arrête là' : null, 1.4);
  }
  function endRound(t, how) {
    S.ph = 'res'; S.phT = t; S.how = how;
    if (how === 'ok') { const rem = Math.max(0, Math.min(CMD_CAP[S.r], Math.floor((CMD_SERVE - (t - S.serveT)) * 10 + 1e-6))); S.bonus += rem; S.res[S.r] = 1; verdict(how, rem); L.snd('fanfare'); fx.burst(W / 2, H * .55, 26, {kind: 'confetti', cols: [DS.gold, '#fff', DS.good, '#ff7aa8'], sp: 260, up: 150, life: 1.1}); }
    else { S.res[S.r] = 0; verdict(how); L.snd(how === 'bad' ? 'buzz' : 'quizKo'); L.vib(90); }
  }
  function serve(t, d) {
    if (S.ph !== 'serve' || S.served.length >= 6) return;
    const l = left(); S.served.push(d);
    if (!l.includes(d)) { S.bad = d; endRound(t, 'bad'); return; }
    S.nOk++; S.lastT = t; L.snd('pop'); L.vib(10); pops.push({x: slotX(S.served.length - 1, CMD_N[S.r]), y: TY() - H * .1, txt: '+1', col: DS.good, t: 0});
    if (S.served.length === P.rounds[S.r].fin.length) endRound(t, 'ok');
  }
  return {
    dur: CMD_N.reduce((a, m, i) => a + cmdPhases(i).reduce((x, y) => x + y, 0) + CMD_SERVE + CMD_RES, 0) + .5, hint: 'Retiens la commande, puis sers les bonnes boissons', skin: 'ds',
    bar: t => S.ph === 'serve' ? 1 - (t - S.serveT) / CMD_SERVE : S.ph === 'mem' ? 1 - (t - S.phT) / cmdMem(CMD_N[S.r]) : 0,
    init(w, h) { W = w; H = h; P = cmdPlan(cfg.seed); S = {r: 0, ph: 'arr', phT: 0, serveT: 0, served: [], nOk: 0, bonus: 0, res: [], bad: -1, how: '', press: -1, pressT: -9, ti: 0}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.ph !== 'serve') return;
      for (let i = 0; i < 6; i++) { const [bx, by] = slot(i, S.r, mvAt(S.r, t)); if (Math.abs(x - bx) < W * .15 && Math.abs(y - by) < H * .065) { S.press = i; S.pressT = t; serve(t, i); return; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv' || S.r >= CMD_N.length) return;
      const u = t - S.phT, ph = cmdPhases(S.r);
      if (S.ph === 'arr' && u >= ph[0]) { S.ph = 'mem'; S.phT = t; L.snd('swish'); }
      else if (S.ph === 'mem' && u >= ph[1]) { if (ph[2]) { S.ph = 'chg'; S.phT = t; L.snd('ooh'); } else { S.ph = 'serve'; S.phT = t; S.serveT = t; S.ti = 0; if (S.r === 2) { ban.show('Coup de feu !', '#ff9a3d', 'l’étagère a été rangée autrement', 1.4); L.snd('whoosh'); fx.burst(W / 2, H * .8, 18, {kind: 'star', cols: ['#ff9a3d', DS.gold, '#fff3b0'], sp: 240, life: .8, grav: 120, sz: 6}); } } }
      else if (S.ph === 'chg' && u >= ph[2]) { S.ph = 'serve'; S.phT = t; S.serveT = t; S.ti = 0; }
      else if (S.ph === 'serve') {
        if (this.mode === 'ai' && plan) { const tp = plan[S.r].taps; while (S.ti < tp.length && u >= tp[S.ti][0]) { const [at, d] = tp[S.ti++]; S.press = d; S.pressT = t; serve(S.serveT + at, d); if (S.ph !== 'serve') break; } }
        if (S.ph === 'serve' && t - S.serveT >= CMD_SERVE) endRound(t, 'late');
      } else if (S.ph === 'res' && u >= CMD_RES) { S.r++; S.served = []; S.bad = -1; if (S.r >= CMD_N.length) { S.ph = 'end'; this.over = true; } else { S.ph = 'arr'; S.phT = t; } }
    },
    draw(g, t) {
      const dt = 1 / 60, r = Math.min(CMD_N.length - 1, S.r), R0 = P.rounds[r], u = t - S.phT, m = CMD_N[r], ink = DS.ink, clean = !!window.__thumbClean;
      const bk = 'cmd2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => cmdPaintBar(x, W, H));
      const mv = mvAt(r, t);
      // les boissons qui volent de l'étagère au plateau (repérées ici : marche aussi chez les spectateurs)
      if (seenR !== S.r || S.served.length < seen) { seen = 0; seenR = S.r; FLY.length = 0; for (const k in DROP) delete DROP[k]; }
      const live = t - lastD < .25; lastD = t;                  // après un trou (onglet en veille, rendu ponctuel) : pas d'envol, la boisson est déjà posée
      while (seen < S.served.length) { const d = S.served[seen], [fx0, fy0] = slot(d, r, mv); if (live) { FLY.push({d, i: seen, x0: fx0, y0: fy0 - H * .02, t0: t}); DROP[seen] = t + .24; } seen++; }
      // le pote qui commande, et sa bulle
      const nm = who(r);
      if (S.ph !== 'end') {
        const inK = S.ph === 'arr' ? easeOut(Math.min(1, u / CMD_ARR)) : 1, cx = W * (.15 - (1 - inK) * .35), cs = W * .084;
        const mood = S.ph === 'res' ? (S.how === 'ok' ? 'happy' : 'angry') : S.ph === 'serve' ? (CMD_SERVE - (t - S.serveT) < 3 ? 'wait' : 'idle') : 'talk';
        cmdCustomer(g, nm, cx, H * .262, cs, t, mood);
        const say = S.ph === 'arr' ? 'Je peux commander ?' : S.ph === 'mem' ? (r === 2 ? 'Vite, on a soif à la table !' : 'Note bien, hein !') : S.ph === 'chg' ? `Ah non ! Pas ${CMD_D[R0.chg[0]].un.replace(/^une? /, 'de ')}… plutôt ${CMD_D[R0.chg[1]].un} !` : S.ph === 'serve' ? `${m} boissons, s’il te plaît !` : S.how === 'ok' ? 'Parfait, merci !' : S.how === 'bad' ? 'J’ai pas commandé ça !' : 'Bon, on attend encore…';
        if (inK > .6) { dsBubble(g, W * .32, H * .028, W * .64, H * .076, [cx + cs * 1.1, H * .085], {fill: S.ph === 'res' && S.how !== 'ok' ? '#ffe3df' : DS.paper}); dsText(g, say, W * .64, H * .066, W * .044, ink, {f: DS.body, w: 900, sh: false, mw: W * .58}); }
      }
      // le carnet : il s'ouvre pendant que le pote commande, se referme ensuite
      if (S.ph === 'mem' || (S.ph === 'arr' && u > cmdArr(r) - CMD_ARR * .5)) {
        const k = S.ph === 'mem' ? easeOut(Math.min(1, u / .28)) : 0, x0 = W * .32, y0 = H * .135, w = W * .62, h = H * (.07 + m * .056);
        if (k > .02) { g.save(); g.translate(x0 + w / 2, y0); g.scale(1, k); g.rotate((1 - k) * -.08); g.translate(-x0 - w / 2, -y0); cmdNotepad(g, x0, y0, w, h, nm, R0.ord, t); g.restore(); }
        if (S.ph === 'mem' && !clean) { const lt = cmdMem(m) - u; cmdRing(g, x0 + w - W * .02, y0 + h - W * .01, W * .055, lt / cmdMem(m), String(Math.ceil(lt)), lt < 1, t); }
      } else if (S.ph === 'chg' || S.ph === 'serve' || S.ph === 'res') {      // le carnet refermé, posé dans un coin
        const x0 = W * .8, y0 = H * .15, w = W * .15, h = H * .09;
        rr(g, x0 + 3, y0 + 4, w, h, 7, 'rgba(20,14,50,.3)'); rr(g, x0, y0, w, h, 7, '#c8323e', ink, 2); rr(g, x0 + 3, y0 + 3, w - 6, h * .25, 5, 'rgba(255,255,255,.18)');
        dsText(g, 'MAURY', x0 + w * .44, y0 + h * .55, w * .17, '#ffe9b0', {sh: false, mw: w * .7}); rr(g, x0 + w * .86, y0 - 2, w * .06, h + 4, 2, '#2a2946');
        for (let i = 0; i < 5; i++) rr(g, x0 + w * (.12 + i * .16) - 2, y0 - 6, 4, 10, 2, '#b8bec6', ink, 1);
      }
      // les trois manches (3, 4, 5 boissons)
      if (!(S.ph === 'mem' || (S.ph === 'arr' && u > cmdArr(r) - CMD_ARR * .5)) && S.ph !== 'end') for (let i = 0; i < CMD_N.length; i++) {
        const x = W * (.4 + i * .095), y = H * .155, v = S.res[i], rr0 = W * .033 * (i === r && v === undefined ? 1 + Math.sin(t * 7) * .07 : 1);
        circ(g, x, y + 3, rr0 + 2, 'rgba(20,14,50,.3)'); circ(g, x, y, rr0 + 2.2, ink); circ(g, x, y, rr0, v === undefined ? (i === r ? '#fff3c0' : '#e6dfd0') : v ? DS.good : DS.bad);
        if (v === undefined) dsText(g, String(CMD_N[i]), x, y + 1, rr0 * 1.05, ink, {sh: false});
        else if (v) DS_ICO.check(g, x, y, rr0 * 1.2, '#fff'); else { line(g, x - rr0 * .38, y - rr0 * .38, x + rr0 * .38, y + rr0 * .38, '#fff', rr0 * .24); line(g, x + rr0 * .38, y - rr0 * .38, x - rr0 * .38, y + rr0 * .38, '#fff', rr0 * .24); }
      }
      // le plateau sur le comptoir : une place par boisson commandée
      if (S.ph === 'serve' || S.ph === 'res') {
        const ty = TY(), tw = W * .43;
        dsShadow(g, W / 2, ty + H * .012, tw * 1.02, H * .022, .45);
        ell(g, W / 2, ty + 2, tw + 2.4, H * .03 + 2.4, ink); ell(g, W / 2, ty + 2, tw, H * .03, '#8d97a2');
        const tg = g.createLinearGradient(0, ty - H * .025, 0, ty + H * .02); tg.addColorStop(0, '#f2f5f8'); tg.addColorStop(1, '#b4bdc7'); g.beginPath(); g.ellipse(W / 2, ty - 1, tw * .94, H * .024, 0, 0, Math.PI * 2); g.fillStyle = tg; g.fill(); g.strokeStyle = 'rgba(28,27,58,.45)'; g.lineWidth = 1.2; g.stroke();
        g.beginPath(); g.ellipse(W / 2, ty - 1, tw * .86, H * .019, 0, Math.PI * 1.1, Math.PI * 1.55); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.stroke();
        const n = Math.max(m, S.served.length);
        for (let i = 0; i < n; i++) {
          const x = slotX(i, m), d = S.served[i];
          if (d === undefined) { g.setLineDash([5, 4]); g.strokeStyle = 'rgba(28,27,58,.45)'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, ty - 2, W * .05, H * .011, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); continue; }
          const dk = DROP[i] === undefined ? 1 : clamp01((t - DROP[i]) / .22); if (DROP[i] !== undefined && t < DROP[i]) continue;
          const sq = dk < 1 ? 1 + Math.sin(dk * Math.PI) * .14 : 1;
          g.save(); g.translate(x, ty - 2); g.scale(sq, 2 - sq); dsShadow(g, 0, 0, W * .05, H * .008, .3); cmdDrink(g, CMD_D[d].id, 0, 0, H * .075, t); g.restore();
          if (d === S.bad && i === S.served.length - 1) { const bx = x, by = ty - H * .065, br = W * .042; circ(g, bx, by + 2, br + 2.4, 'rgba(20,14,50,.3)'); circ(g, bx, by, br + 2.4, ink); circ(g, bx, by, br, DS.bad); line(g, bx - br * .4, by - br * .4, bx + br * .4, by + br * .4, '#fff', br * .26); line(g, bx + br * .4, by - br * .4, bx - br * .4, by + br * .4, '#fff', br * .26); }
        }
        if (S.ph === 'serve' && !clean) { const lt = CMD_SERVE - (t - S.serveT); cmdRing(g, W * .9, H * .53, W * .055, lt / CMD_SERVE, String(Math.max(0, Math.ceil(lt))), lt < 3, t); }
      }
      // l'étagère des boissons : six touches façon accueil (manche 3 : elles changent de place)
      for (let i = 0; i < 6; i++) {
        const [x, y] = slot(i, r, mv), on = S.press === i && t - S.pressT < .15, act = S.ph === 'serve', bw = W * .29, bh = H * .118, rot = mv > 0 && mv < 1 ? Math.sin(mv * Math.PI) * (i % 2 ? .12 : -.12) : 0;
        g.save(); g.translate(x, y); if (rot) g.rotate(rot);
        dsButton(g, {x: 0, y: 0, w: bw, h: bh}, '', {kind: 'sec', on: act || S.ph === 'res', down: on});
        const dy = on ? Math.max(3, Math.round(bh * .09)) - 1 : 0;
        g.save(); if (!act && S.ph !== 'res') g.globalAlpha *= .6;
        cmdDrink(g, CMD_D[i].id, 0, dy + bh * .14, bh * .52, t);
        dsText(g, CMD_D[i].nm, 0, dy + bh * .32, bh * .17, ink, {f: DS.body, w: 900, sh: false, mw: bw * .86});
        g.restore(); g.restore();
      }
      // les boissons en vol
      for (let i = FLY.length - 1; i >= 0; i--) {
        const f = FLY[i], k = (t - f.t0) / .24; if (k >= 1 || k < 0) { if (k >= 1) FLY.splice(i, 1); continue; }
        const x1 = slotX(f.i, m), y1 = TY() - 2, e = easeIO(k), x = lerp(f.x0, x1, e), y = lerp(f.y0, y1, e) - Math.sin(k * Math.PI) * H * .08;
        g.save(); g.translate(x, y); g.rotate(Math.sin(k * Math.PI) * .3); cmdDrink(g, CMD_D[f.d].id, 0, 0, H * (.065 + .01 * e), t); g.restore();
      }
      if (S.ph === 'arr' && (r === 0 || r === 2) && u < cmdArr(r) - .45) {   // la règle en images
        const pad = (gg, sz) => { rr(gg, -sz * .32, -sz * .42, sz * .64, sz * .8, 6, '#fbfaf4', DS.ink, 2); rr(gg, -sz * .32, -sz * .42, sz * .64, sz * .18, 5, '#c8323e', DS.ink, 2); for (let k = 0; k < 3; k++) { line(gg, -sz * .2, -sz * .1 + k * sz * .15, sz * .22, -sz * .1 + k * sz * .15, '#2a3a8e', 2); } };
        const drinks = (gg, sz) => { cmdDrink(gg, 'peche', -sz * .25, sz * .3, sz * .5, t); cmdDrink(gg, 'mate', 0, sz * .3, sz * .5, t); cmdDrink(gg, 'cafe', sz * .27, sz * .3, sz * .45, t); };
        const shelf = (gg, sz) => { rr(gg, -sz * .5, sz * .2, sz, sz * .08, 3, '#8a5a2e', DS.ink, 2); cmdDrink(gg, 'rouge', -sz * .28, sz * .2, sz * .45, t); cmdDrink(gg, 'pinte', sz * .28, sz * .2, sz * .45, t);
          for (const sd of [-1, 1]) { gg.beginPath(); gg.arc(0, -sz * .05, sz * .3, sd > 0 ? Math.PI * 1.15 : Math.PI * .15, sd > 0 ? Math.PI * 1.85 : Math.PI * .85); gg.strokeStyle = '#f08a24'; gg.lineWidth = 4; gg.stroke(); } };
        if (r === 0) dsRules(g, W, H, t, u, {title: 'La commande', txt: 'Retiens tout, puis sers les boissons, dans n’importe quel ordre', y: .56, left: cmdArr(r) - .45 - u, cards: [
          {ico: pad, cap: 'retiens le carnet'}, {ico: drinks, ok: true, cap: 'les bonnes boissons'}, {ico: (gg, sz) => cmdDrink(gg, 'rouge', 0, sz * .35, sz * .75, t), ok: false, cap: 'pas commandée : perdu'}]});
        else dsRules(g, W, H, t, u, {title: 'Coup de feu !', txt: 'Pendant le service, l’étagère va changer de place', y: .56, left: cmdArr(r) - .45 - u, cards: [
          {ico: shelf, cap: 'les boissons bougent'}, {ico: (gg, sz) => DS_ICO.check(gg, 0, 0, sz * .7, DS.good), ok: true, cap: 'regarde avant de toucher'}]});
      }
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .08); drawPops(g, dt);
    },
    value: () => S.nOk * 1000 + S.bonus,
    live: () => S.nOk, scoreTxt: () => `${ic('beer-stein')} ${S.nOk}/12`,
    endTxt: v => `${Math.floor(v / 1000)}/12 boissons${v % 1000 ? ` · bonus ${nf((v % 1000) / 10, 1)} s` : ''}`,
    snap: t => [t, S.r, ['arr', 'mem', 'chg', 'serve', 'res', 'end'].indexOf(S.ph), S.phT, S.serveT, S.nOk, S.bonus, S.served.reduce((a, d) => a * 7 + d + 1, 0), S.bad, ['', 'ok', 'bad', 'late'].indexOf(S.how), S.press, S.pressT, ...[0, 1, 2].map(i => S.res[i] === undefined ? -1 : S.res[i])],
    apply(a) {
      const [, r, ph, phT, serveT, nOk, bonus, code, bad, how, press, pressT, r0, r1, r2] = a, was = S.ph + S.r;
      S.r = r; S.ph = ['arr', 'mem', 'chg', 'serve', 'res', 'end'][ph] || 'arr'; S.phT = phT; S.serveT = serveT; S.nOk = nOk; S.bonus = bonus; S.bad = bad; S.how = ['', 'ok', 'bad', 'late'][how] || ''; S.press = press; S.pressT = pressT;
      const sv = []; let c = code; while (c > 0) { sv.unshift(c % 7 - 1); c = Math.floor(c / 7); } S.served = sv;
      [r0, r1, r2].forEach((v, i) => { if (v >= 0) S.res[i] = v; else delete S.res[i]; });
      if (S.ph === 'res' && was !== S.ph + S.r) verdict(S.how);
    },
    ai(v) { plan = cmdBot(cfg, v); },
    endT: () => plan ? plan.reduce((a, p, i) => a + cmdPhases(i).reduce((x, y) => x + y, 0) + p.end + CMD_RES, 0) : 0,
  };
}
const cmdEnds = (c, v) => { let e = 0; return cmdBot(c, v).map((p, i) => (e += cmdPhases(i).reduce((x, y) => x + y, 0) + p.end + CMD_RES)); };
PLACE_GAMES.commande = {
  name: 'La commande', rule: 'Au Café Maury, un pote passe commande pour sa table. Le carnet reste ouvert quelques secondes : retiens tout ! Puis touche les bonnes boissons sur l’étagère (dans n’importe quel ordre) avant la fin du temps. Cinq manches : trois boissons, puis quatre, puis cinq au coup de feu de la manche 3 (avec l’étagère rangée autrement !), encore cinq, et six pour finir. Une boisson qui n’était pas commandée, et la manche s’arrête là. Chaque bonne boisson compte, et le temps gagné sur les commandes parfaites départage.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 24999, 0)), key: v => v,
  fmt: v => `${Math.floor(v / 1000)}/${CMD_TOT}`, sub: v => v % 1000 ? `bonus rapidité : ${nf((v % 1000) / 10, 1)} s` : Math.floor(v / 1000) === CMD_TOT ? 'toutes les boissons' : 'boissons bien servies',
  bot: () => { let n = 0, b = 0; CMD_N.forEach((m, i) => { if (R() < [.8, .66, .52, .46, .38][i]) { n += m; const tm = Math.min(7.9, Math.max(.61 + m * .4, .6 + m * .55 + mgGauss() * .35)); b += Math.min(CMD_CAP[i], Math.floor((CMD_SERVE - tm) * 10)); } else n += Math.floor(R() * m); }); return n * 1000 + b; },
  sim: (v, c, t) => { const e = cmdEnds(c, v), k = e.filter(x => x * 1000 <= t).length; return k >= CMD_N.length ? {fin: v} : {v: k}; },
  dur: (v, c) => cmdEnds(c, v)[CMD_N.length - 1] * 1000 + 300,
  viz: s => { const n = s.fin !== undefined ? CMD_N.length : s.v || 0; return `<span class="mv-txt">${ic('beer-stein')} manche ${Math.min(CMD_N.length, n + 1)}/${CMD_N.length}</span>`; },
  scene: commandeScene,
};

// ================================================================ 5. ATTRAPE-PINTES : le serveur du jardin public
// Il pleut des pintes sur le jardin public ! Glisse le doigt pour déplacer le serveur et son plateau. Pinte : +1, pinte dorée : +3,
// la tournée (un plateau entier) : +5. Le lait : −2. Les pigeons lâchent des fientes : −1. Le plateau XXL double la largeur 4 s.
const atCl = (v, a, b) => Math.max(a, Math.min(b, v));
const AT_DUR = 30, AT_Y = .79, AT_PTS = {pinte: 1, gold: 3, tour: 5, lait: -2, fiente: -1, xxl: 0};
function atPlan(seed) {
  const r = mulberry((seed ^ 0x3a7f11) >>> 0), it = []; let t = .6, nx = 0;
  while (t < AT_DUR - 1.2) {
    const u = r(), k = t > 5 && u < .045 ? 'tour' : u < .12 ? 'gold' : u < .29 ? 'lait' : t > 3.5 && t < 25 && nx < 3 && u < .32 ? 'xxl' : 'pinte';
    if (k === 'xxl') nx++;
    it.push({t, x: .08 + r() * .84, k, vy: (k === 'gold' ? .62 : k === 'tour' ? .4 : .45) + t * .012 + r() * .08});
    t += .32 + r() * .3 - Math.min(.12, t * .007);
  }
  const birds = [3, 7.5, 11.5, 15.5, 19.5, 23.5].map(t0 => ({t0, dir: r() < .5 ? 1 : -1, y: .1 + r() * .06, drops: [.25 + r() * .2, .6 + r() * .25]}));
  birds.forEach(b => b.drops.forEach(f => { const t2 = b.t0 + f * 3.2; it.push({t: t2, x: b.dir > 0 ? f : 1 - f, k: 'fiente', vy: .5, y0: b.y}); }));
  it.sort((a, b) => a.t - b.t); it.forEach((o, i) => { o.i = i; o.y0 = o.y0 || -.06; o.land = o.t + (AT_Y - o.y0) / o.vy; });
  return {it, birds};
}
function atBot(cfg, v) {                                        // les objets à attraper pour faire pile v (les plus gros d'abord)
  const P = atPlan(cfg.seed), pos = P.it.filter(o => AT_PTS[o.k] > 0 && o.land < AT_DUR - .1).sort((a, b) => AT_PTS[b.k] - AT_PTS[a.k] || a.t - b.t), take = new Set(); let rest = v;
  for (const o of pos) if (AT_PTS[o.k] <= rest) { take.add(o.i); rest -= AT_PTS[o.k]; }
  return take;
}
// ---- le décor du jardin public, en couches (dessiné une fois) : le ciel, la colline et les tours, la Bave et son pont de pierre,
// les platanes, la pelouse, les massifs de fleurs, le banc, le vieux lampadaire, l'allée de gravier
function atPaintJardin(x, W, H) {
  const ink = DS.ink;
  x.fillStyle = vgrad(x, 0, H * .44, ['#5cb6ec', '#a6dbf7', '#eef9ff']); x.fillRect(0, 0, W, H * .5);
  { const sg = x.createRadialGradient(W * .14, H * .07, 4, W * .14, H * .07, W * .5); sg.addColorStop(0, 'rgba(255,250,215,.95)'); sg.addColorStop(.12, 'rgba(255,244,190,.55)'); sg.addColorStop(1, 'rgba(255,244,190,0)'); x.fillStyle = sg; x.fillRect(0, 0, W, H * .4); }
  x.fillStyle = '#9cc7b4'; x.beginPath(); x.moveTo(0, H * .4); for (let i = 0; i <= 24; i++) x.lineTo(W * i / 24, H * (.33 - .035 * Math.sin(i / 24 * Math.PI * 1.3 + .5) - (i > 16 && i < 23 ? .025 * Math.sin((i - 16) / 7 * Math.PI) : 0))); x.lineTo(W, H * .4); x.closePath(); x.fill();
  { const tX = W * .8, tY = H * .272; x.fillStyle = '#b4c9c4'; x.fillRect(tX, tY - H * .04, W * .024, H * .042); x.fillRect(tX + W * .04, tY - H * .03, W * .02, H * .032); for (let i = 0; i < 3; i++) { x.fillRect(tX + i * W * .009, tY - H * .045, W * .005, H * .006); x.fillRect(tX + W * .04 + i * W * .007, tY - H * .035, W * .004, H * .006); } }
  x.fillStyle = '#7fb592'; for (let i = 0; i < 16; i++) { const px = W * i / 15, r = W * (.05 + (i % 3) * .015); x.beginPath(); x.arc(px, H * .395 - (i % 2) * H * .008, r, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = 'rgba(230,244,250,.35)'; x.fillRect(0, H * .24, W, H * .17);
  // la Bave : l'eau, ses berges de pierre, et le vieux pont
  x.fillStyle = vgrad(x, H * .425, H * .5, ['#6ab8e2', '#3f8fc4', '#2f78ad']); x.fillRect(0, H * .43, W, H * .07);
  x.fillStyle = 'rgba(255,255,255,.22)'; for (let i = 0; i < 14; i++) x.fillRect(W * ((i * 37 % 100) / 100), H * (.445 + (i % 4) * .012), W * .06, 2);
  x.fillStyle = '#b9ab8e'; x.fillRect(0, H * .425, W, H * .009); x.fillStyle = '#9a8c70'; x.fillRect(0, H * .497, W, H * .01);
  for (let i = 0; i < 22; i++) { x.strokeStyle = 'rgba(80,70,50,.35)'; x.lineWidth = 1; x.beginPath(); x.moveTo(W * i / 22, H * .497); x.lineTo(W * i / 22, H * .507); x.stroke(); }
  { const b0 = W * .02, b1 = W * .34, by = H * .405, bh = H * .1;                       // le pont de pierre, une arche
    x.fillStyle = vgrad(x, by, by + bh, ['#d6c7a6', '#b8a684']); x.beginPath(); x.moveTo(b0, by); x.lineTo(b1, by); x.lineTo(b1, by + bh); x.lineTo((b0 + b1) / 2 + W * .1, by + bh); x.arc((b0 + b1) / 2, by + bh, W * .1, 0, Math.PI, true); x.lineTo(b0, by + bh); x.closePath(); x.fill(); x.strokeStyle = ink; x.lineWidth = 1.6; x.stroke();
    x.fillStyle = 'rgba(20,40,70,.35)'; x.beginPath(); x.arc((b0 + b1) / 2, by + bh, W * .1, Math.PI, 0); x.lineTo((b0 + b1) / 2 + W * .1, by + bh); x.closePath(); x.fill();
    for (let i = 0; i < 9; i++) { const a = Math.PI + (i + .5) / 9 * Math.PI; line(x, (b0 + b1) / 2 + Math.cos(a) * W * .1, by + bh + Math.sin(a) * W * .1, (b0 + b1) / 2 + Math.cos(a) * W * .125, by + bh + Math.sin(a) * W * .125, 'rgba(90,76,52,.45)', 1); }
    rr(x, b0 - 2, by - H * .014, b1 - b0 + 4, H * .016, 2, '#cdbd9b', ink, 1.4); }
  // les platanes : troncs tachetés (écorce qui pèle), grosses frondaisons avec ombre et lumière
  for (const [tx0, tr, th] of [[.1, .15, .2], [.46, .17, .22], [.86, .16, .2]]) {
    const cx = W * tx0, base = H * .505, top = base - H * th;
    dsShadow(x, cx + W * .02, base + H * .004, W * .1, H * .01, .35);
    x.fillStyle = vgrad(x, top, base, ['#b9b08e', '#8f8668']); x.beginPath(); x.moveTo(cx - W * .022, base); x.lineTo(cx - W * .014, top); x.lineTo(cx + W * .014, top); x.lineTo(cx + W * .022, base); x.closePath(); x.fill(); x.strokeStyle = ink; x.lineWidth = 1.4; x.stroke();
    for (let k = 0; k < 7; k++) { x.fillStyle = ['#d8d2b4', '#7d8a5e', '#a39a76'][k % 3]; x.beginPath(); x.ellipse(cx + ((k * 7) % 5 - 2) * W * .006, top + (base - top) * (.15 + k * .11), W * .007, H * .008, 0, 0, Math.PI * 2); x.fill(); }
    const blobs = [[0, -1, 1], [-.7, -.55, .78], [.72, -.5, .8], [-.35, -1.35, .72], [.4, -1.3, .74], [0, -.4, .7]];
    for (const [bx, byy, br] of blobs) { x.beginPath(); x.arc(cx + bx * W * tr, top + byy * W * tr * .55, br * W * tr * .62, 0, Math.PI * 2); x.fillStyle = '#3c7a34'; x.fill(); }
    for (const [bx, byy, br] of blobs) { x.beginPath(); x.arc(cx + bx * W * tr - W * .012, top + byy * W * tr * .55 - H * .008, br * W * tr * .5, 0, Math.PI * 2); x.fillStyle = '#58a046'; x.fill(); }
    for (const [bx, byy, br] of blobs.slice(0, 4)) { x.beginPath(); x.arc(cx + bx * W * tr - W * .025, top + byy * W * tr * .55 - H * .016, br * W * tr * .24, 0, Math.PI * 2); x.fillStyle = 'rgba(190,235,140,.5)'; x.fill(); }
  }
  // la pelouse : dégradé, bandes de tonte, touffes, pâquerettes
  x.fillStyle = vgrad(x, H * .505, H, ['#8ccc5e', '#6db248', '#579a3a']); x.fillRect(0, H * .505, W, H * .5);
  for (let i = -6; i < 12; i += 2) { x.fillStyle = 'rgba(255,255,255,.05)'; x.beginPath(); x.moveTo(W * i / 8, H * .505); x.lineTo(W * (i + 1) / 8, H * .505); x.lineTo(W * (i + 1) / 8 + W * .35, H); x.lineTo(W * i / 8 + W * .35, H); x.closePath(); x.fill(); }
  for (let i = 0; i < 70; i++) { const px = (i * 97) % W, py = H * (.52 + ((i * 37) % 42) / 100); line(x, px, py, px + 2, py - 5, 'rgba(40,90,30,.35)', 1.5); if (i % 5 === 0) { circ(x, px + 6, py + 3, 2.2, '#fffef8'); circ(x, px + 6, py + 3, .9, '#ffd23f'); } }
  // les massifs de fleurs
  for (const [fx0, cA, cB] of [[.13, '#e8463c', '#ffd23f'], [.87, '#b36ae0', '#ff8fb0']]) { const cx = W * fx0, cy = H * .605;
    dsShadow(x, cx, cy + H * .012, W * .11, H * .016, .3); x.beginPath(); x.ellipse(cx, cy, W * .1, H * .027, 0, 0, Math.PI * 2); x.fillStyle = '#6b4a2e'; x.fill(); x.strokeStyle = ink; x.lineWidth = 1.4; x.stroke();
    for (let i = 0; i < 16; i++) { const a = i * 2.4, rr0 = (i % 4) / 4; const px = cx + Math.cos(a) * W * .08 * rr0, py = cy + Math.sin(a) * H * .018 * rr0 - H * .006; circ(x, px, py - 2, W * .009, '#3f8a34'); circ(x, px, py - 5, W * .011, i % 2 ? cA : cB); circ(x, px, py - 5, W * .004, '#fff4c0'); } }
  // le banc (lattes de bois, pieds en fonte) et son ombre
  { const b0 = W * .6, bw = W * .22, by = H * .55; dsShadow(x, b0 + bw / 2, by + H * .03, bw * .6, H * .012, .35);
    for (const lx of [b0 + W * .02, b0 + bw - W * .02]) { line(x, lx, by + H * .005, lx - W * .008, by + H * .032, '#2c2f3a', 3); line(x, lx, by - H * .02, lx, by + H * .005, '#2c2f3a', 3); }
    for (let k = 0; k < 2; k++) rr(x, b0, by - H * .02 + k * H * .01, bw, H * .008, 2, k ? '#9a6a3c' : '#b47e48', ink, 1.2);
    for (let k = 0; k < 2; k++) rr(x, b0, by + k * H * .009, bw, H * .008, 2, '#a87444', ink, 1.2); }
  // le vieux lampadaire
  { const lx = W * .34, l0 = H * .47, l1 = H * .62; line(x, lx, l0, lx, l1, ink, 5); line(x, lx, l0, lx, l1, '#2f4a3a', 3); rr(x, lx - W * .012, l1 - H * .01, W * .024, H * .012, 2, '#2f4a3a', ink, 1.2);
    x.beginPath(); x.moveTo(lx - W * .02, l0); x.lineTo(lx + W * .02, l0); x.lineTo(lx + W * .013, l0 - H * .026); x.lineTo(lx - W * .013, l0 - H * .026); x.closePath(); x.fillStyle = '#fff3c4'; x.fill(); x.strokeStyle = ink; x.lineWidth = 1.4; x.stroke();
    x.beginPath(); x.moveTo(lx - W * .022, l0 - H * .026); x.lineTo(lx, l0 - H * .04); x.lineTo(lx + W * .022, l0 - H * .026); x.closePath(); x.fillStyle = '#2f4a3a'; x.fill(); x.stroke(); }
  // l'allée de gravier, avec sa bordure
  x.beginPath(); x.moveTo(0, H * .875); x.quadraticCurveTo(W * .5, H * .82, W, H * .875); x.lineTo(W, H); x.lineTo(0, H); x.closePath(); x.fillStyle = vgrad(x, H * .83, H, ['#e4d3ad', '#cdb98d']); x.fill();
  x.save(); x.clip(); const r = mulberry(9); for (let i = 0; i < 260; i++) { x.fillStyle = r() < .5 ? 'rgba(120,96,60,.22)' : 'rgba(255,255,255,.35)'; x.beginPath(); x.ellipse(r() * W, H * (.83 + r() * .17), 1 + r() * 2, .8 + r(), 0, 0, Math.PI * 2); x.fill(); } x.restore();
  x.beginPath(); x.moveTo(0, H * .875); x.quadraticCurveTo(W * .5, H * .82, W, H * .875); x.strokeStyle = '#9b8a66'; x.lineWidth = 4; x.stroke(); x.strokeStyle = ink; x.lineWidth = 1.2; x.stroke();
  dsGrain(x, W, H, .045); dsVignette(x, W, H, .22);
}
// une boisson en sprite « autocollant »
function atDrinkSpr(id, s, g) { s = Math.max(6, Math.round(s * 2) / 2); return dsSprite('atd:' + id + ':' + s, s * .72, s * 1.08, g, x => drawDrink(x, id, s * .36, s * 1.04, s, 0), {ow: Math.max(1.2, s * .045), col: 'rgba(28,27,58,.85)', pad: 2}); }
function atItemSpr(k, s, g) {
  s = Math.max(6, Math.round(s * 2) / 2);
  if (k === 'lait') return dsSprite('atl:' + s, s * .6, s * 1.05, g, x => { const cx = s * .3;
    x.beginPath(); x.moveTo(cx - s * .12, s * .06); x.lineTo(cx + s * .12, s * .06); x.lineTo(cx + s * .12, s * .2); x.quadraticCurveTo(cx + s * .27, s * .28, cx + s * .27, s * .45); x.lineTo(cx + s * .27, s * .95); x.quadraticCurveTo(cx + s * .27, s * 1.02, cx + s * .2, s * 1.02); x.lineTo(cx - s * .2, s * 1.02); x.quadraticCurveTo(cx - s * .27, s * 1.02, cx - s * .27, s * .95); x.lineTo(cx - s * .27, s * .45); x.quadraticCurveTo(cx - s * .27, s * .28, cx - s * .12, s * .2); x.closePath();
    x.fillStyle = vgrad(x, 0, s, ['#ffffff', '#eef3f8']); x.fill(); rr(x, cx - s * .13, 0, s * .26, s * .1, 3, '#2f6fd6');
    rr(x, cx - s * .27, s * .52, s * .54, s * .3, 3, '#2f6fd6'); dsText(x, 'LAIT', cx, s * .67, s * .17, '#fff', {sh: false});
    for (const [a, b, c] of [[-.15, .38, .06], [.12, .42, .045], [.1, .9, .05]]) { x.beginPath(); x.ellipse(cx + a * s, b * s, c * s, c * s * .7, .4, 0, Math.PI * 2); x.fillStyle = '#1c1b3a'; x.fill(); }
    x.fillStyle = 'rgba(255,255,255,.7)'; x.fillRect(cx - s * .2, s * .3, s * .05, s * .55); }, {ow: Math.max(1.2, s * .045), col: 'rgba(28,27,58,.9)', pad: 2});
  if (k === 'fiente') return dsSprite('atf:' + s, s * .6, s * .5, g, x => { const cx = s * .3, cy = s * .27;
    x.beginPath(); x.moveTo(cx, cy - s * .2); x.bezierCurveTo(cx + s * .06, cy - s * .1, cx + s * .26, cy - s * .04, cx + s * .25, cy + s * .08); x.bezierCurveTo(cx + s * .24, cy + s * .2, cx - s * .24, cy + s * .2, cx - s * .25, cy + s * .08); x.bezierCurveTo(cx - s * .26, cy - s * .04, cx - s * .06, cy - s * .1, cx, cy - s * .2); x.fillStyle = '#f6f5ee'; x.fill();
    circ(x, cx + s * .04, cy + s * .04, s * .06, '#8c8b80'); circ(x, cx - s * .08, cy - s * .02, s * .035, '#b9b8ad'); x.fillStyle = 'rgba(255,255,255,.8)'; circ(x, cx - s * .1, cy - s * .08, s * .03, '#fff'); }, {ow: Math.max(1, s * .04), col: 'rgba(28,27,58,.85)', pad: 2});
  if (k === 'tour') return dsSprite('att:' + s, s * 1.6, s * .9, g, x => { const cx = s * .8;
    x.beginPath(); x.ellipse(cx, s * .78, s * .74, s * .1, 0, 0, Math.PI * 2); x.fillStyle = '#9aa2ad'; x.fill(); x.beginPath(); x.ellipse(cx, s * .75, s * .72, s * .09, 0, 0, Math.PI * 2); x.fillStyle = vgrad(x, s * .66, s * .84, ['#f2f5f8', '#c4cad2']); x.fill();
    for (let i = 0; i < 4; i++) drawDrink(x, i % 2 ? 'peche' : 'pinte', cx + (i - 1.5) * s * .34, s * .76, s * .62, 0); }, {ow: Math.max(1.2, s * .04), col: 'rgba(28,27,58,.85)', pad: 2});
  return null;
}
// le serveur, en tenue de garçon de café : gilet noir, tablier blanc, nœud papillon à ta couleur, ta vraie photo en guise de tête,
// et le plateau à bout de bras (le plateau à hauteur y). Il se penche quand il court, ses jambes trottinent, il respire.
function drawWaiter(g, x, y, s, col, xxl, t, mv, nm, hit) {
  const ink = DS.ink, lw = Math.max(1.4, s * .012), lean = clamp01(Math.abs(mv) / 3) * Math.sign(mv) * .12, run = Math.min(1, Math.abs(mv) * .3), br = Math.sin(t * 2.6) * .008, shake = hit ? Math.sin(t * 50) * s * .02 : 0;
  dsShadow(g, x, y + s * 1.05, s * .34, s * .06, .38);
  g.save(); g.translate(x + shake, y + s * 1.05); g.rotate(lean); g.scale(1 + br, 1 - br);
  const P = (pts, fill) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a * s, b * s) : g.moveTo(a * s, b * s)); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); };
  // les jambes qui trottinent, les chaussures vernies
  const st = Math.sin(t * 14) * run;
  for (const sd of [-1, 1]) { const k = sd * st * .07; P([[sd * .02, -.36], [sd * .11, -.36], [sd * .1 + k, -.03], [sd * .035 + k, -.03]], '#22252e');
    g.beginPath(); g.ellipse((sd * .07 + k + sd * .02) * s, -.02 * s, .065 * s, .028 * s, 0, 0, Math.PI * 2); g.fillStyle = '#111318'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); circ(g, (sd * .07 + k) * s, -.03 * s, .012 * s, 'rgba(255,255,255,.6)'); }
  // le tablier blanc (long, un pli), puis le gilet noir sur la chemise blanche
  P([[-.15, -.5], [.15, -.5], [.17, -.14], [-.17, -.14]], vgrad(g, -.5 * s, -.14 * s, ['#ffffff', '#e8e8e2']));
  line(g, -.04 * s, -.48 * s, -.05 * s, -.16 * s, 'rgba(28,27,58,.12)', 1.4); line(g, .06 * s, -.48 * s, .07 * s, -.16 * s, 'rgba(28,27,58,.1)', 1.2);
  P([[-.15, -.74], [.15, -.74], [.16, -.48], [-.16, -.48]], '#f7f6f0');
  P([[-.15, -.73], [-.03, -.73], [0, -.6], [.03, -.73], [.15, -.73], [.15, -.49], [-.15, -.49]], vgrad(g, -.74 * s, -.48 * s, ['#3a3e4c', '#20232c']));
  for (let i = 0; i < 3; i++) circ(g, .015 * s, (-.58 + i * .035) * s, .009 * s, '#d8c48a');
  rr(g, -.16 * s, -.51 * s, .32 * s, .035 * s, 2, '#f2f2ec', ink, lw * .8);
  // le nœud papillon, à ta couleur
  g.fillStyle = col; g.strokeStyle = ink; g.lineWidth = lw * .8; for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, -.735 * s); g.lineTo(sd * .055 * s, -.765 * s); g.lineTo(sd * .055 * s, -.705 * s); g.closePath(); g.fill(); g.stroke(); } circ(g, 0, -.735 * s, .016 * s, shade(col, -.25));
  // les bras levés qui tiennent le plateau (manches retroussées)
  for (const sd of [-1, 1]) {
    const sx = sd * .14, sy = -.71, ex = sd * .24, ey = -.86, hx = sd * .2, hy = -1.0;
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(sx * s, sy * s); g.lineTo(ex * s, ey * s); g.lineTo(hx * s, hy * s); g.strokeStyle = ink; g.lineWidth = .075 * s + lw * 2; g.stroke();
    g.beginPath(); g.moveTo(sx * s, sy * s); g.lineTo(ex * s, ey * s); g.strokeStyle = '#f7f6f0'; g.lineWidth = .075 * s; g.stroke();
    g.beginPath(); g.moveTo(ex * s, ey * s); g.lineTo(hx * s, hy * s); g.strokeStyle = '#e8b48e'; g.lineWidth = .06 * s; g.stroke();
    circ(g, hx * s, (hy - .01) * s, .03 * s, '#e8b48e');
  }
  g.restore();
  // la tête : ta photo, cerclée à ta couleur
  const hx = x + shake + Math.sin(lean) * s * .86, hy = y + s * 1.05 - Math.cos(lean) * s * .86;
  if (nm && PERSO[nm]) dsPortrait(g, nm, hx, hy, s * .125, {col});
  else { circ(g, hx, hy, s * .12 + 1.5, ink); circ(g, hx, hy, s * .12, '#f1c9a5'); }
  // le plateau (argenté, doré en XXL)
  const tw = s * (xxl ? 1.3 : .65);
  dsShadow(g, x, y + s * .06, tw * .45, s * .04, .25);
  g.beginPath(); g.ellipse(x, y + 2, tw / 2, s * .055, 0, 0, Math.PI * 2); g.fillStyle = xxl ? '#b8860b' : '#8d96a2'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  const tg = g.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0); if (xxl) { tg.addColorStop(0, '#f0c24a'); tg.addColorStop(.4, '#fff0a8'); tg.addColorStop(1, '#d9a21f'); } else { tg.addColorStop(0, '#c4cbd4'); tg.addColorStop(.4, '#ffffff'); tg.addColorStop(1, '#aeb6c1'); }
  g.beginPath(); g.ellipse(x, y - 1, tw / 2 - 2, s * .042, 0, 0, Math.PI * 2); g.fillStyle = tg; g.fill();
  g.beginPath(); g.ellipse(x - tw * .12, y - s * .018, tw * .18, s * .008, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
  return tw / 2;
}
function drawAtItem(g, k, x, y, s, t, i) {
  const wob = Math.sin(t * 3 + (i || 0) * 1.7) * .14;
  if (k === 'pinte') dsPut(g, atDrinkSpr('pinte', s, g), x, y, {ay: .49, r: wob});
  else if (k === 'gold') { const gl = g.createRadialGradient(x, y, 2, x, y, s * 1.1); gl.addColorStop(0, 'rgba(255,220,90,.75)'); gl.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = gl; g.fillRect(x - s * 1.1, y - s * 1.1, s * 2.2, s * 2.2);
    for (let j = 0; j < 3; j++) { const a = t * 3 + j * 2.1; g.save(); g.translate(x + Math.cos(a) * s * .62, y + Math.sin(a) * s * .5); g.rotate(a); g.fillStyle = j % 2 ? '#fff6b0' : DS.gold; g.beginPath(); for (let q = 0; q < 10; q++) { const aa = q * Math.PI / 5, rr0 = q % 2 ? s * .05 : s * .12; g.lineTo(Math.cos(aa) * rr0, Math.sin(aa) * rr0); } g.closePath(); g.fill(); g.restore(); }
    dsPut(g, atDrinkSpr('pinte', s, g), x, y, {ay: .49, r: wob}); dsPill(g, x + s * .45, y - s * .42, s * .34, '+3', {fill: DS.gold}); }
  else if (k === 'tour') { dsPut(g, atItemSpr('tour', s * .9, g), x, y, {ay: .6, r: wob * .4}); dsPill(g, x, y - s * .55, s * .36, '+5', {fill: DS.gold}); }
  else if (k === 'lait') dsPut(g, atItemSpr('lait', s, g), x, y, {r: wob * 1.4});
  else if (k === 'fiente') dsPut(g, atItemSpr('fiente', s, g), x, y, {r: wob});
  else if (k === 'xxl') { const p = 1 + Math.sin(t * 8) * .08; g.save(); g.translate(x, y); g.rotate(t * .8); g.fillStyle = 'rgba(255,200,60,.35)'; for (let j = 0; j < 8; j++) { g.rotate(Math.PI / 4); g.beginPath(); g.moveTo(0, 0); g.lineTo(s * .7, -s * .1); g.lineTo(s * .7, s * .1); g.closePath(); g.fill(); } g.restore();
    circ(g, x, y, s * .46 * p + 1.5, DS.ink); circ(g, x, y, s * .46 * p, '#ff8a1e'); circ(g, x, y, s * .37 * p, DS.gold); dsText(g, 'XXL', x, y + 1, s * .3, '#7a3a00', {sh: false}); }
}
// un pigeon du jardin, ailes qui battent
function atPigeon(g, x, y, sz, dir, t) {
  const f = Math.sin(t * 18), ink = DS.ink;
  g.save(); g.translate(x, y); g.scale(dir, 1);
  g.beginPath(); g.moveTo(-sz * 1.2, sz * .05); g.lineTo(-sz * 1.6, -sz * .15); g.lineTo(-sz * 1.6, sz * .3); g.closePath(); g.fillStyle = '#7a808c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
  g.beginPath(); g.ellipse(0, 0, sz * 1.2, sz * .45, 0, 0, Math.PI * 2); g.fillStyle = '#9aa0ab'; g.fill(); g.stroke();
  circ(g, sz * 1.05, -sz * .2, sz * .36 + 1.2, ink); circ(g, sz * 1.05, -sz * .2, sz * .36, '#6f7582'); circ(g, sz * .85, -sz * .02, sz * .2, 'rgba(110,200,160,.6)');
  g.beginPath(); g.moveTo(sz * 1.38, -sz * .22); g.lineTo(sz * 1.6, -sz * .14); g.lineTo(sz * 1.38, -sz * .08); g.closePath(); g.fillStyle = '#e8a35a'; g.fill(); circ(g, sz * 1.13, -sz * .28, sz * .07, ink);
  g.beginPath(); g.moveTo(-sz * .3, -sz * .1); g.quadraticCurveTo(-sz * .1, -sz * (.3 + f * .9), sz * .5, -sz * (.15 + f * 1.1)); g.lineTo(sz * .35, 0); g.closePath(); g.fillStyle = '#b4b9c2'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
  line(g, -sz * .1, -sz * (.18 + f * .4), sz * .25, -sz * (.15 + f * .7), 'rgba(40,40,60,.45)', 1.5);
  g.restore();
}
function attrapeScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, lastT = 0; const L = mkLoud(), BG = {}, bump = dsBump();
  const ty = () => H * AT_Y, SZ = () => H * .072;
  function grab(o, t) {
    const p = AT_PTS[o.k]; S.got.add(o.i); S.score += p; S.last = t;
    if (o.k === 'xxl') { S.xxl = t + 4; ban.show('Plateau XXL !', '#ff9a3d', '4 secondes', 1); L.snd('scale'); fx.burst(o.cx, ty() - H * .03, 14, {kind: 'star', cols: ['#ffd23f', '#ff9a3d', '#fff6b0'], sp: 200, life: .8, grav: 200, sz: 6}); }
    else if (p > 0) { S.stack = Math.min(7, S.stack + (o.k === 'tour' ? 3 : 1)); pops.push({x: o.cx, y: ty() - H * .06, txt: '+' + p, col: p >= 3 ? MGOLD : MGOOD, t: 0}); L.snd(p >= 3 ? 'ding' : 'pop'); S.land = t;
      if (p >= 3) { fx.burst(o.cx, ty() - H * .03, 18, {cols: ['#ffd84d', '#ffffff', '#7cf08a'], sp: 220, life: .8, grav: 300, sz: 5}); fx.burst(o.cx, ty() - H * .04, 6, {kind: 'star', cols: ['#ffd23f', '#fff6b0'], sp: 160, life: .7, grav: 120, sz: 6}); }
      else fx.burst(o.cx, ty() - H * .02, 5, {kind: 'dot', cols: ['#fffaf0', '#ffe9a8'], sp: 90, life: .4, grav: 200, sz: 3});
      L.vib(12); }
    else { S.stack = Math.max(0, S.stack - 2); S.hit = t; pops.push({x: o.cx, y: ty() - H * .06, txt: String(p), col: MBAD, t: 0}); L.snd(o.k === 'lait' ? 'boing' : 'splash'); L.vib(60); fx.burst(o.cx, ty() - H * .02, 14, {kind: 'dot', cols: o.k === 'lait' ? ['#ffffff', '#dfe8f0'] : ['#f4f4ef', '#9a9a90'], sp: 160, life: .5, grav: 400, sz: 3.5}); if (o.k === 'lait') ban.show('Du lait ?!', DS.bad, '−2', .9); }
  }
  return {
    dur: AT_DUR + 1.2, hint: 'Glisse le doigt pour déplacer le serveur', skin: 'ds',
    bar: t => Math.max(0, 1 - t / AT_DUR),
    init(w, h) { W = w; H = h; P = atPlan(cfg.seed); S = {x: W / 2, tx: W / 2, v: 0, score: 0, got: new Set(), gone: new Set(), xxl: -9, stack: 0, last: -9, end: false, hit: -9, land: -9}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x) { if (!this.mode) S.tx = x; }, move(x) { if (!this.mode) S.tx = x; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (t >= AT_DUR) { if (!S.end) { S.end = true; ban.show('Fini !', MGOLD, `${Math.max(0, S.score)} points`, 1.2); L.snd('whistle'); if (S.score > 0) fx.burst(W / 2, H * .3, 26, {cols: ['#ffd84d', '#ffffff', '#7cf08a', '#ff7a8a', '#6fc3ff'], sp: 260, up: 100, life: 1.1, sz: 6}); } if (t >= AT_DUR + 1.1) this.over = true; if (this.mode !== 'tv') return; }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) {                         // le bot file sous le prochain objet choisi
        const nx = P.it.find(o => plan.has(o.i) && !S.got.has(o.i) && o.land >= t - .05);
        if (nx) { const lead = nx.land - t; S.tx = lead < 1.4 ? nx.x * W : S.tx; }
      }
      // 1re image : aucun temps écoulé (sur iPhone ça arrive), donc pas de division par zéro pour la vitesse
      const mx = W * 2.6 * dt, d = atCl(S.tx - S.x, -mx, mx); S.v = dt > 0 ? d / dt / W : 0; S.x = atCl(S.x + d, W * .05, W * .95);
      const half = H * (t < S.xxl ? .13 : .065);
      for (const o of P.it) {
        if (S.got.has(o.i) || S.gone.has(o.i) || t < o.t) continue;
        const y = (o.y0 + o.vy * (t - o.t)) * H; o.cx = o.x * W;
        if (t >= o.land) {
          const caught = this.mode === 'ai' ? plan && plan.has(o.i) : Math.abs(o.x * W - S.x) < half + SZ() * .35;
          if (caught && t - o.land < .2) { if (this.mode === 'ai') S.x = o.x * W; grab(o, t); } else S.gone.add(o.i);
        }
        if (y > H) S.gone.add(o.i);
      }
    },
    draw(g, t) {
      const dt = Math.max(0, Math.min(.1, t - lastT)), s = SZ(); lastT = t;
      bgLayer(g, W, H, BG, 'jardin' + (dsFonts() ? 1 : 0), x => atPaintJardin(x, W, H));
      // la vie du jardin : les nuages, les reflets sur la Bave, un papillon
      for (let i = 0; i < 3; i++) { const cw = W * (.3 + i * .08), sp = 5 + i * 3; g.save(); g.globalAlpha = .85; dsPut(g, blCloud(g, i, cw), ((t * sp + i * W * .6) % (W * 1.5)) - W * .4, H * (.05 + i * .045), {ax: 0, ay: 0}); g.restore(); }
      for (let i = 0; i < 9; i++) { const u = ((t * .08 + i * .113) % 1); g.globalAlpha = .55 * Math.sin(u * Math.PI); g.fillStyle = '#ffffff'; g.fillRect(u * W * 1.2 - W * .1, H * (.44 + (i % 4) * .013), W * .05, 1.6); g.globalAlpha = 1; }
      { const bx = W * (.5 + .38 * Math.sin(t * .23)), by = H * (.62 + .04 * Math.sin(t * .9)), fl = Math.abs(Math.sin(t * 16)); g.save(); g.translate(bx, by); for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * W * .012 * fl, -2, W * .012 * fl, W * .009, sd * .4, 0, Math.PI * 2); g.fillStyle = '#ffb3d1'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1; g.stroke(); } line(g, 0, -4, 0, 3, DS.ink, 1.6); g.restore(); }
      // les pigeons qui traversent
      for (const b of P.birds) { const k = (t - b.t0) / 3.2; if (k < 0 || k > 1) continue; atPigeon(g, (b.dir > 0 ? k : 1 - k) * W, b.y * H + Math.sin(t * 5) * 3, W * .026, b.dir, t); }
      // les ombres des objets qui tombent (elles grossissent en approchant : ça aide à viser), puis les objets
      for (const o of P.it) { if (S.got.has(o.i) || t < o.t || S.gone.has(o.i)) continue; const y = (o.y0 + o.vy * (t - o.t)) * H, k = clamp01(y / ty()); if (k > .15) dsShadow(g, o.x * W, H * .975, s * (.2 + .25 * k), s * (.05 + .05 * k), .3 * k); }
      for (const o of P.it) { if (S.got.has(o.i) || t < o.t || (S.gone.has(o.i) && t > o.land + .4)) continue; const y = (o.y0 + o.vy * (t - o.t)) * H; if (y > H + s) continue; drawAtItem(g, o.k, o.x * W, y, s * (o.k === 'tour' ? 1.1 : 1), t, o.i); }
      // le serveur et son plateau (ce qu'on a attrapé tient dessus, ça tangue un peu)
      const xxl = t < S.xxl, half = drawWaiter(g, S.x, ty(), H * .2, pcol(q), xxl, t, S.v, q && q.n, t - S.hit < .35);
      const sw = Math.sin(t * 6) * Math.min(1, Math.abs(S.v) * .4) * .06, lk = clamp01((t - S.land) / .18);
      for (let i = 0; i < S.stack; i++) { const bx = S.x + ((i % 4) - 1.5) * Math.min(half * .5, W * .045), by = ty() - 2 - Math.floor(i / 4) * s * .55; dsPut(g, atDrinkSpr(i % 3 === 2 ? 'peche' : 'pinte', s * .55, g), bx, by, {ay: .963, r: sw, sy: i === S.stack - 1 && lk < 1 ? 1 - Math.sin(lk * Math.PI) * .15 : 1}); }
      if (xxl) { const k = clamp01((S.xxl - t) / 4), bw = half * 1.6; rr(g, S.x - bw / 2, ty() + H * .022, bw, H * .012, H * .006, 'rgba(28,27,58,.55)'); rr(g, S.x - bw / 2, ty() + H * .022, bw * k, H * .012, H * .006, '#ff9a3d'); if (S.xxl - t < 1 && (t * 6) % 1 < .5) dsText(g, 'XXL', S.x, ty() + H * .05, W * .04, '#ff9a3d', {out: DS.ink, ow: 3}); }
      // le score (il rebondit), le petit mode d'emploi du début
      if (!window.__thumbClean) {
        const sc = Math.max(0, S.score); dsPill(g, W * .97, H * .055, H * .05, `${sc} pt${sc > 1 ? 's' : ''}`, {a: 'right', s: bump(sc, t), fill: DS.paper, icon: (gg, x, y, sz) => dsPut(gg, atDrinkSpr('pinte', sz * 1.1, gg), x, y, {ay: .5})});
        if (!this.mode && t < 2.6) { g.save(); g.globalAlpha = 1 - clamp01((t - 1.9) / .7); dsPill(g, W / 2, H * .955, H * .046, '← glisse le doigt →', {fill: DS.gold}); g.restore(); }
      }
      fx.draw(g); ban.draw(g, W, H * .25, dt, W * .08); drawPops(g, dt);
    },
    value: () => Math.max(0, S.score), live: () => Math.max(0, S.score),
    scoreTxt: () => `${ic('beer-stein')} ${Math.max(0, S.score)} pt${S.score > 1 ? 's' : ''}`, endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, Math.round(S.x / W * 1000) / 1000, S.score, S.xxl, S.stack, ...S.got],
    apply(a) { const [, x, sc, xxl, stack, ...got] = a; S.x = x * W; S.score = sc; S.xxl = xxl; S.stack = stack; const before = S.got.size; S.got = new Set(got); if (S.got.size > before) L.snd('pop'); },
    ai(v) { plan = atBot(cfg, v); },
  };
}
PLACE_GAMES.attrape = {
  name: 'Attrape-pintes', rule: 'Il pleut des pintes sur le jardin public ! Glisse le doigt pour déplacer le serveur et son plateau. Pinte : +1, pinte dorée : +3, la tournée (un plateau entier) : +5. Attention au lait (−2) et aux fientes des pigeons (−1). Le plateau XXL double la largeur pendant 4 secondes. 30 secondes, le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 300, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en 30 secondes',
  bot: c => { const P = atPlan(c.seed); let s = 0; for (const o of P.it) { if (o.land >= AT_DUR - .1) continue; const p = AT_PTS[o.k]; if (p > 0 && R() < (p === 1 ? .66 : .55)) s += p; else if (p < 0 && R() < .14) s += p; } return Math.max(0, s); },
  sim: (v, c, t) => t >= AT_DUR * 1000 ? {fin: v} : {v: Math.round(v * Math.min(1, t / (AT_DUR * 1000)))},
  dur: () => AT_DUR * 1000 + 1300,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: attrapeScene,
};

// ================================================================ 6. LE BEER PONG : l'arrière-salle du Maury, en 3D
// Dix gobelets en triangle (4-3-2-1), dont un doré qui compte double. 8 balles : pose le doigt sur la balle, glisse vers le haut,
// la ligne pointillée montre où elle va tomber… sans le vent. Le drapeau dit d'où il souffle : corrige ton tir. Lâche pour lancer.
// Deux paniers d'affilée : une balle en plus. Une balle qui tape le bord tourne sur le gobelet et peut ressortir.
// La scène est en vraie 3D (three.js, le même que le plateau) ; sans WebGL, le même monde est dessiné en 2D.
const PG_BALLS = 8, PG_FLY = .9, PG_RES = .9;
// le monde, en mètres : la table part du joueur (z = 0) vers le fond ; le gobelet de pointe est le plus proche
const PG = {CR: .048, CB: .033, CH: .12, BR: .02, SP: .099, ZB: 1.38, WIND: .075, TW: .78, TL: 1.64, SX: -1};   // SX : la droite de l'écran, c'est x négatif
const PG_CUPS = (() => { const c = [], dz = PG.SP * Math.sqrt(3) / 2; [4, 3, 2, 1].forEach((n, r) => { for (let i = 0; i < n; i++) c.push({x: (i - (n - 1) / 2) * PG.SP, z: PG.ZB - r * dz}); }); return c; })();
const PG_ZN = PG_CUPS[9].z - .34, PG_ZF = PG.ZB + .3;
function pgPlan(seed) {
  const r = mulberry((seed ^ 0x4b1d07) >>> 0);
  return {gold: Math.floor(r() * 10), wind: Array.from({length: 16}, () => Math.round((r() * 2 - 1) * 100) / 100), rim: Array.from({length: 16}, () => r())};
}
const PG_MEMO = new Map();
function pgPattern(c, un) {                                     // une suite paniers / ratés qui finit pile : c gobelets, « un » balles en trop
  for (let T = c; T <= 16; T++) for (let mask = 0; mask < 1 << T; mask++) {
    let h = 0; for (let i = 0; i < T; i++) if (mask >> i & 1) h++; if (h !== c) continue;
    let balls = PG_BALLS, th = 0, st = 0, left = 10, ok = true;
    for (let i = 0; i < T; i++) { if (th >= balls || left === 0) { ok = false; break; } th++; if (mask >> i & 1) { left--; st++; if (st % 2 === 0) balls++; } else st = 0; }
    if (!ok) continue;
    if (left === 0 ? balls - th === un : th >= balls && un === 0) return [...Array(T).keys()].map(i => mask >> i & 1);
  }
  return null;
}
function pgBot(cfg, v) {                                        // les lancers d'un bot qui fait pile v
  const key = cfg.seed + ':' + v; if (PG_MEMO.has(key)) return PG_MEMO.get(key);
  const P = pgPlan(cfg.seed), r = seedR(cfg, 61), pts = Math.floor(v / 10), un = v % 10;
  const gold = pts >= 10 ? 1 : pts >= 2 && r() < .35 ? 1 : 0, c = Math.min(10, pts - gold);
  const pat = pgPattern(c, c === 10 ? un : 0) || [...Array(c).fill(1)];
  const others = [...Array(10).keys()].filter(i => i !== P.gold).sort(() => r() - .5), cups = (gold ? [P.gold] : []).concat(others.slice(0, c - gold)).sort(() => r() - .5);
  const throws = pat.map(h => h ? {cup: cups.shift()} : {cup: -1, u: (r() * 2 - 1) * .5, w: r() < .5 ? .5 + r() * .1 : .97 + r() * .05});
  if (PG_MEMO.size > 200) PG_MEMO.clear(); PG_MEMO.set(key, throws);
  return throws;
}
// ---------- la caméra (la même pour la 3D et pour le dessin de secours) : derrière le joueur, un peu en hauteur
const pgC = (v, a, b) => Math.max(a, Math.min(b, v));
const v3 = {sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }};
function pgCam(W, H) {
  const a = W / H, fov = pgC(41 + (.58 - a) * 26, 30, 52), P = [0, .6, -.3], T = [0, .17, 1.1];
  const f = v3.nrm(v3.sub(T, P)), r = v3.nrm(v3.cross(f, [0, 1, 0])), u = v3.cross(r, f), F = H / 2 / Math.tan(fov * Math.PI / 360);
  const C = {W, H, fov, P, T, F};
  C.proj = (x, y, z) => { const d = [x - P[0], y - P[1], z - P[2]], zc = Math.max(.01, v3.dot(d, f)); return [W / 2 + v3.dot(d, r) / zc * F, H / 2 - v3.dot(d, u) / zc * F, zc]; };
  C.ray = (sx, sy, dist) => { const kx = (sx - W / 2) / F, ky = -(sy - H / 2) / F, d = v3.nrm([f[0] + r[0] * kx + u[0] * ky, f[1] + r[1] * kx + u[1] * ky, f[2] + r[2] * kx + u[2] * ky]); return [P[0] + d[0] * dist, P[1] + d[1] * dist, P[2] + d[2] * dist]; };
  { const d0 = C.ray(W / 2, H * .86, 1), dy = d0[1] - P[1]; C.A = C.ray(W / 2, H * .86, dy < -.01 ? pgC((.15 - P[1]) / dy, .4, 1.2) : .8); }   // la balle dans la main : en bas au milieu de l'écran, juste au-dessus de la table
  return C;
}
// le geste → le point visé, sans le vent (x de côté, z en profondeur) ; p : la force (0 → 1,12)
function pgAimOf(d, W, H) {
  const L = d.y0 - d.y; if (L < H * .045) return null;
  const p = Math.min(1.12, (L - H * .045) / (H * .4));
  return {x: pgC(PG.SX * (d.x - d.x0) * .82 / W, -.62, .62), z: PG_ZN + p * (PG_ZF - PG_ZN), p};
}
// la trajectoire : une cloche jusqu'au plan du haut des gobelets, le vent la fait dériver de plus en plus (k²)
function pgPos(A, f, k) {
  const h = .3 + .1 * clamp01((f.zn - .8) / .7);
  return [lerp(A[0], f.xn, k) + (f.xf - f.xn) * k * k, lerp(A[1], PG.CH + PG.BR, k) + 4 * h * k * (1 - k), lerp(A[2], f.zn, k) + (f.zf - f.zn) * k * k];
}
function pgNear(alive, x, z) { let best = 9, bi = -1; PG_CUPS.forEach((c, i) => { if (alive && !alive[i]) return; const d = Math.hypot(x - c.x, z - c.z); if (d < best) { best = d; bi = i; } }); return [bi, best]; }
// après l'impact : rebonds simples (la table s'arrête à ses bords, au-delà la balle tombe)
function pgBounce(p0, v0, T) {
  const p = [...p0], v = [...v0], dt = 1 / 120;
  for (let t = 0; t < T; t += dt) {
    v[1] -= 5.4 * dt; p[0] += v[0] * dt; p[1] += v[1] * dt; p[2] += v[2] * dt;
    const fl = Math.abs(p[0]) < PG.TW / 2 && p[2] > -.05 && p[2] < PG.TL - .05 ? PG.BR : -3;
    if (p[1] < fl && v[1] < 0 && p[1] > fl - .05) { p[1] = fl; v[1] = -v[1] * .5; v[0] *= .8; v[2] *= .8; }
  }
  return p;
}

// ---------- la 3D : un seul contexte WebGL pour toutes les parties de beer pong (le plateau garde le sien)
let PG3 = null;
function pg3Kit() {
  if (PG3) return PG3; if (PG3 === false) return null;
  const T = window.B3 && B3.THREE; if (!T || /[?&]no3d\b/.test(location.search)) return null;
  try {
    const r = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
    r.setPixelRatio(1); r.setSize(8, 8, false);
    r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const ctex = (w, h, paint, col = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (col) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    // la table : bleue, liserés blancs, ligne du milieu, « Café Maury » au centre
    const tabT = ctex(512, 1024, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2c74b4'); gr.addColorStop(1, '#1d548a'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * .04})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
      x.strokeStyle = '#f4f2ea'; x.lineWidth = 14; x.strokeRect(10, 10, w - 20, h - 20); x.lineWidth = 6; x.beginPath(); x.moveTo(w / 2, 10); x.lineTo(w / 2, h - 10); x.stroke();
      x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI); x.fillStyle = '#1b4a78'; x.beginPath(); x.arc(0, 0, 118, 0, 7); x.fill(); x.strokeStyle = '#f4f2ea'; x.lineWidth = 6; x.stroke();
      x.fillStyle = '#ffd23f'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 54px "Titan One"'; x.fillText('MAURY', 0, 10); x.fillStyle = '#f4f2ea'; x.font = '700 24px Fredoka'; x.fillText('CAFÉ', 0, -40); x.fillText('SAINT-CÉRÉ', 0, 56); x.restore();
    });
    tabT.wrapS = tabT.wrapT = T.ClampToEdgeWrapping;
    // le mur du fond : lambris, la cible de fléchettes, l'affiche du tournoi, l'enseigne au néon, et le « mur des champions » :
    // les vraies photos des potes, encadrées (le mur est repeint quand les photos arrivent)
    const champs = (() => { const want = ['Reda', 'Lucas V.', 'Quentin', 'Nathan'], L0 = want.filter(n => typeof PERSO !== 'undefined' && PERSO[n]); return L0.length ? L0 : (typeof NAMES !== 'undefined' ? NAMES.slice(0, 4) : []); })();
    const paintWall = (x, w, h) => {                                 // 3,2 m × 1,6 m ; la caméra en voit la bande du milieu
      const top = x.createLinearGradient(0, 0, 0, h * .71); top.addColorStop(0, '#3e2617'); top.addColorStop(1, '#6b4a2e'); x.fillStyle = top; x.fillRect(0, 0, w, h * .71);
      for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? 'rgba(255,220,170,.035)' : 'rgba(0,0,0,.06)'; x.fillRect(i * w / 24, 0, w / 24, h * .71); }
      for (let i = 0; i < 34; i++) { const px = i * w / 34; x.fillStyle = i % 2 ? '#4a2c1a' : '#432716'; x.fillRect(px, h * .71, w / 34 - 2, h * .29); x.fillStyle = '#2a170d'; x.fillRect(px + w / 34 - 2, h * .71, 2, h * .29); }
      x.fillStyle = '#2a170d'; x.fillRect(0, h * .7, w, 9); x.fillStyle = '#a8743f'; x.fillRect(0, h * .7, w, 3);
      const dart = (cx, cy, R) => { x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.arc(cx + 4, cy + 5, R, 0, 7); x.fill(); [['#1d1d1d', 1], ['#e8dcc0', .86], ['#c0392b', .62], ['#e8dcc0', .5], ['#2e7d4f', .26], ['#c0392b', .1]].forEach(([c, k]) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy, R * k, 0, 7); x.fill(); }); x.strokeStyle = '#0006'; x.lineWidth = 1.5; for (let a = 0; a < 20; a++) { x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a * Math.PI / 10) * R * .86, cy + Math.sin(a * Math.PI / 10) * R * .86); x.stroke(); }
        for (const [dx, dy, a] of [[.2, -.3, -.6], [-.15, .1, -.9]]) { x.save(); x.translate(cx + dx * R, cy + dy * R); x.rotate(a); x.fillStyle = '#ddd'; x.fillRect(0, -1.5, R * .5, 3); x.fillStyle = '#e63946'; x.beginPath(); x.moveTo(R * .5, 0); x.lineTo(R * .7, -6); x.lineTo(R * .7, 6); x.closePath(); x.fill(); x.restore(); } };
      dart(w * .33, h * .52, 30);
      x.save(); x.translate(w * .565, h * .53); x.rotate(-.03); x.scale(.7, .7); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(-80, -50, 168, 112); x.fillStyle = '#efe3c6'; x.fillRect(-84, -56, 168, 112); x.strokeStyle = '#5a3420'; x.lineWidth = 5; x.strokeRect(-84, -56, 168, 112);
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#a02c2c'; x.font = '400 30px "Lilita One"'; x.fillText('SOIRÉE', 0, -28); x.fillStyle = '#3a2414'; x.font = '400 26px "Lilita One"'; x.fillText('CAPTAIN', 0, 3); x.font = '800 18px Nunito'; x.fillText('ce samedi', 0, 32); x.restore();
      // le mur des champions : 2 × 2 cadres dorés, les vraies photos, la plaque en laiton
      const fs = 42, gap = 6, gx = w * .395, gy = h * .48;
      champs.slice(0, 4).forEach((n, i) => { const fx0 = gx + (i % 2) * (fs + gap), fy0 = gy + Math.floor(i / 2) * (fs + gap);
        x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(fx0 + 3, fy0 + 4, fs, fs); x.fillStyle = '#c9a03c'; x.fillRect(fx0, fy0, fs, fs); x.fillStyle = '#8a6414'; x.fillRect(fx0 + 3, fy0 + 3, fs - 6, fs - 6);
        const im = typeof faceI === 'function' ? faceI(n) : null;
        if (im && im.complete && im.naturalWidth) { const sq = Math.min(im.naturalWidth, im.naturalHeight); x.drawImage(im, (im.naturalWidth - sq) / 2, (im.naturalHeight - sq) / 2, sq, sq, fx0 + 5, fy0 + 5, fs - 10, fs - 10); }
        else { x.fillStyle = (PERSO[n] && PERSO[n].c) || '#888'; x.fillRect(fx0 + 5, fy0 + 5, fs - 10, fs - 10); }
        const gl = x.createLinearGradient(fx0, fy0, fx0 + fs, fy0 + fs); gl.addColorStop(0, 'rgba(255,255,255,.28)'); gl.addColorStop(.4, 'rgba(255,255,255,0)'); x.fillStyle = gl; x.fillRect(fx0 + 5, fy0 + 5, fs - 10, fs - 10); });
      { const pw = fs * 2 + gap, py = gy + 2 * (fs + gap) + 2; x.fillStyle = '#c9a03c'; x.fillRect(gx, py, pw, 15); x.fillStyle = '#5a3a10'; x.font = '800 11px Nunito'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LES CHAMPIONS', gx + pw / 2, py + 8); }
      // l'enseigne au néon
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 32px "Lilita One"'; x.shadowColor = '#ff6a9a'; x.shadowBlur = 22; x.fillStyle = '#ffe0ea'; x.fillText('Café Maury', w * .5, h * .28); x.fillText('Café Maury', w * .5, h * .28); x.shadowBlur = 0;
    };
    const wallC = document.createElement('canvas'); wallC.width = 1024; wallC.height = 512; paintWall(wallC.getContext('2d'), 1024, 512);
    const wallT = new T.CanvasTexture(wallC); wallT.colorSpace = T.SRGBColorSpace; wallT.anisotropy = 4;
    champs.forEach(n => { const im = typeof faceI === 'function' ? faceI(n) : null; if (im && !(im.complete && im.naturalWidth)) im.addEventListener('load', () => { paintWall(wallC.getContext('2d'), 1024, 512); wallT.needsUpdate = true; }); });
    const cupT = (top, mid, bot) => ctex(64, 256, (x, w, h) => {      // sur le tour du gobelet : v monte du fond vers le bord
      const gr = x.createLinearGradient(0, h, 0, 0); gr.addColorStop(0, bot); gr.addColorStop(.6, mid); gr.addColorStop(1, top); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      [.42, .62].forEach(v => { x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(0, h * (1 - v), w, 3); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(0, h * (1 - v) + 3, w, 2); });
    });
    const beerT = ctex(128, 128, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, '#f6b638'); gr.addColorStop(.62, '#e89a1e'); gr.addColorStop(.8, '#fff0c8'); gr.addColorStop(1, '#fff7e2'); x.fillStyle = gr; x.fillRect(0, 0, w, w); for (let i = 0; i < 40; i++) { x.fillStyle = 'rgba(255,250,230,.55)'; x.beginPath(); x.arc(w / 2 + (Math.random() - .5) * w * .6, w / 2 + (Math.random() - .5) * w * .6, Math.random() * 2.2, 0, 7); x.fill(); } });
    const glowT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
    // le profil d'un gobelet rouge (tourné), avec ses deux petites nervures
    const prof = [[0, .002], [.031, .002], [.033, .006], [.0345, .03], [.0362, .045], [.0355, .047], [.0385, .062], [.0405, .074], [.0398, .076], [.0445, .1], [.0475, .117], [.0482, .12]].map(([r0, y]) => new T.Vector2(r0, y));
    const K = {T, r, cw: 8, ch: 8, glowT,
      g: {cup: new T.LatheGeometry(prof, 40), rim: new T.TorusGeometry(.0478, .0027, 8, 40), beer: new T.CircleGeometry(.0418, 32), ball: new T.SphereGeometry(PG.BR, 28, 18), dot: new T.SphereGeometry(.0065, 10, 8),
        ring: new T.RingGeometry(.03, .043, 40), halo: new T.RingGeometry(.052, .062, 48), table: new T.BoxGeometry(PG.TW, .045, PG.TL), floor: new T.PlaneGeometry(9, 9), wall: new T.PlaneGeometry(3.2, 1.6),
        shade: new T.CylinderGeometry(.055, .2, .17, 32, 1, true), bulb: new T.SphereGeometry(.035, 16, 12), lamp: new T.SphereGeometry(.012, 8, 6), cone: new T.ConeGeometry(.46, .86, 40, 1, true)},
      m: {red: new (T.MeshPhysicalMaterial || T.MeshStandardMaterial)({map: cupT('#ff6150', '#e02a1f', '#9a1610'), roughness: .34, metalness: 0, clearcoat: .7, clearcoatRoughness: .25}),
        gold: new T.MeshStandardMaterial({map: cupT('#fff1a8', '#e6b422', '#a87a10'), roughness: .28, metalness: .35, emissive: 0x3a2600}),
        inner: new T.MeshStandardMaterial({color: 0xf4efe6, roughness: .55, side: T.BackSide}), rim: new T.MeshStandardMaterial({color: 0xfaf8f2, roughness: .35}),
        beer: new T.MeshStandardMaterial({map: beerT, roughness: .25, emissive: 0x3a2000, emissiveIntensity: .6}), ball: new T.MeshStandardMaterial({color: 0xfbfbf6, roughness: .3, emissive: 0x6a6660}),
        dot: new T.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .9, depthWrite: false}), ring: new T.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: .9, depthWrite: false, side: T.DoubleSide}),
        halo: new T.MeshBasicMaterial({color: 0xffd84d, transparent: true, opacity: .6, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide}),
        table: [0, 1, 2, 3, 4, 5].map(i => i === 2 ? new T.MeshStandardMaterial({map: tabT, roughness: .36, metalness: .05}) : new T.MeshStandardMaterial({color: 0x7a4a28, roughness: .55})),
        floor: new T.MeshStandardMaterial({color: 0x24150c, roughness: .9}), wall: new T.MeshStandardMaterial({map: wallT, roughness: .92}),
        shade: new T.MeshStandardMaterial({color: 0x1f4d36, roughness: .45, metalness: .3, side: T.DoubleSide}), bulb: new T.MeshBasicMaterial({color: 0xfff1c8}),
        cone: new T.MeshBasicMaterial({color: 0xffd9a0, transparent: true, opacity: .055, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide})}};
    PG3 = K;
  } catch (e) { PG3 = false; return null; }
  return PG3;
}
function pg3Make(K, C, gold) {
  const {T, g, m} = K, sc = new T.Scene();
  sc.background = new T.Color(0x150c07); sc.fog = new T.Fog(0x150c07, 3.4, 7);
  const cam = new T.PerspectiveCamera(C.fov, C.W / C.H, .04, 20); cam.position.set(...C.P); cam.lookAt(...C.T);
  sc.add(new T.HemisphereLight(0xffe0b8, 0x2a170c, .55));
  const spot = new T.SpotLight(0xffd8a0, 6, 4, .8, .7, 1.2); spot.position.set(0, 1.25, 1.05); spot.target.position.set(0, 0, 1.12);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.0004; spot.shadow.radius = 3; spot.shadow.camera.near = .3; spot.shadow.camera.far = 3; sc.add(spot, spot.target);
  const fill = new T.DirectionalLight(0xfff0dc, .5); fill.position.set(.4, 1.4, -1.2); fill.target.position.set(0, 0, 1.2); sc.add(fill, fill.target);
  const wash = new T.PointLight(0xffa860, 1.6, 3, 1.4); wash.position.set(0, .95, PG.TL + .1); sc.add(wash);
  const tab = new T.Mesh(g.table, m.table); tab.position.set(0, -.0225, PG.TL / 2 - .05); tab.receiveShadow = true; sc.add(tab);
  const fl = new T.Mesh(g.floor, m.floor); fl.rotation.x = -Math.PI / 2; fl.position.set(0, -.76, 2); fl.receiveShadow = true; sc.add(fl);
  const wl = new T.Mesh(g.wall, m.wall); wl.position.set(0, .55, PG.TL + .32); wl.rotation.y = Math.PI; sc.add(wl);
  const sh = new T.Mesh(g.shade, m.shade); sh.position.set(0, .98, 1.2); const bu = new T.Mesh(g.bulb, m.bulb); bu.position.set(0, .91, 1.2); sc.add(sh, bu);
  const cone = new T.Mesh(g.cone, m.cone); cone.position.set(0, .91 - .43, 1.2); sc.add(cone);                     // le cône de lumière de la lampe
  { const gs = new T.Sprite(new T.SpriteMaterial({map: K.glowT, color: 0xffe2a8, transparent: true, depthWrite: false, blending: T.AdditiveBlending, opacity: .8})); gs.position.copy(bu.position); gs.scale.setScalar(.36); sc.add(gs); }
  // la guirlande, devant le mur
  const glowM = new T.SpriteMaterial({map: K.glowT, transparent: true, depthWrite: false, blending: T.AdditiveBlending});
  ['#ffd84d', '#ff7a5c', '#7ce0ff', '#a6f07a'].forEach((c, ci) => {
    const lm = new T.MeshBasicMaterial({color: c}), gm = glowM.clone(); gm.color = new T.Color(c); gm.opacity = .75;
    for (let i = ci; i < 20; i += 4) { const x = -1.2 + i * .126, y = .86 - .07 * Math.sin(((i % 5) / 5 + .1) * Math.PI); const b = new T.Mesh(g.lamp, lm); b.position.set(x, y, PG.TL + .26); const s = new T.Sprite(gm); s.position.copy(b.position); s.scale.setScalar(.14); sc.add(b, s); }
  });
  const cups = PG_CUPS.map((c, i) => {
    const gr = new T.Group(), out = new T.Mesh(g.cup, (i === gold ? m.gold : m.red).clone()), inn = new T.Mesh(g.cup, m.inner), rim = new T.Mesh(g.rim, m.rim), beer = new T.Mesh(g.beer, m.beer);
    inn.scale.set(.95, 1, .95); inn.position.y = .003; rim.rotation.x = Math.PI / 2; rim.position.y = PG.CH; beer.rotation.x = -Math.PI / 2; beer.position.y = .086;
    out.castShadow = true; out.receiveShadow = true; gr.add(out, inn, rim, beer); gr.position.set(c.x, 0, c.z); gr.userData.mat = out.material; sc.add(gr); return gr;
  });
  const halo = new T.Mesh(g.halo, m.halo.clone()); halo.rotation.x = -Math.PI / 2; sc.add(halo);
  const ball = new T.Mesh(g.ball, m.ball); ball.castShadow = true; sc.add(ball);
  const dots = Array.from({length: 18}, () => { const d = new T.Mesh(g.dot, m.dot.clone()); d.renderOrder = 5; sc.add(d); return d; });
  const ring = new T.Mesh(g.ring, m.ring.clone()); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 6; sc.add(ring);
  return {sc, cam, cups, ball, dots, ring, halo, base: cam.position.clone()};
}
function pg3Draw(K, V, g, W, H) {
  const k = Math.min(2, (g.getTransform ? g.getTransform().a : 1) || 1); let w = Math.round(W * k), h = Math.round(H * k);
  const s = Math.sqrt(1.4e6 / (w * h)); if (s < 1) { w = Math.round(w * s); h = Math.round(h * s); }
  if (w > K.cw || h > K.ch) { K.cw = Math.max(K.cw, w); K.ch = Math.max(K.ch, h); K.r.setSize(K.cw, K.ch, false); }
  K.r.setViewport(0, 0, w, h); K.r.setScissor(0, 0, w, h); K.r.setScissorTest(true);
  K.r.render(V.sc, V.cam);
  g.drawImage(K.r.domElement, 0, K.ch - h, w, h, 0, 0, W, H);
}

function pongScene(cfg, q) {
  let W, H, P, S, C, K, V, fx, ban, plan = null, shake = 0; const L = mkLoud(), BG = {};
  const windOf = () => P.wind[S.thrown % 16];
  const lvlOf = w => { const a = Math.abs(w); return a < .15 ? 0 : a < .45 ? 1 : a < .75 ? 2 : 3; };
  const goldOf = i => i === P.gold;
  const sp = (x, y, z) => C.proj(x, y, z);
  function scored(cup, t, rimIn) {
    S.alive[cup] = 0; S.gone[cup] = t + (rimIn ? .55 : .2); S.splash = {t: S.gone[cup], cup};
    const g2 = goldOf(cup); S.pts += g2 ? 2 : 1; S.streak++;
    if (S.streak % 2 === 0) { S.balls++; ban.show(g2 ? 'Gobelet doré !' : 'Deux d’affilée !', MGOLD, g2 ? '+2 et une balle en plus' : 'une balle en plus', 1.3); }
    else ban.show(g2 ? 'Gobelet doré !' : rimIn ? 'Sur le bord… DEDANS !' : 'Dedans !', g2 ? MGOLD : MGOOD, g2 ? '+2' : null, 1);
  }
  function land(t) {
    const f = S.fly; let res = 'miss';
    if (f.cup >= 0) { res = 'in'; scored(f.cup, t, false); }
    else if (f.cup === undefined) {
      const [bi, d] = pgNear(S.alive, f.xf, f.zf);
      if (d < PG.CR - PG.BR * .3) { res = 'in'; f.cup = bi; scored(bi, t, false); }
      else if (d < PG.CR + PG.BR * .85) { f.rimCup = bi; f.rimIn = P.rim[S.thrown % 16] < .45; if (f.rimIn) { res = 'in'; f.cup = bi; scored(bi, t, true); } else { res = 'rim'; ban.show('Sur le bord…', '#fff', 'elle ressort !', 1); } L.snd('boing'); }
    }
    if (res !== 'in') S.streak = 0;
    if (res === 'miss') L.snd('bounce');
    S.thrown++; S.res = res; S.ph = 'res'; S.phT = t;
  }
  // où est la balle (dans le monde) ; null : pas de balle à montrer
  function ballAt(t) {
    if (S.ph === 'aim') { if (S.end >= 0) return null; const a = S.drag && pgAimOf(S.drag, W, H); return [C.A[0] + (a ? a.x * .08 : 0), C.A[1] + (a ? a.p * .035 : 0), C.A[2] - (a ? a.p * .03 : 0)]; }
    const f = S.fly; if (!f) return null;
    if (S.ph === 'fly') return pgPos(C.A, f, clamp01((t - S.phT) / PG_FLY));
    const kr = t - S.phT, top = PG.CH + PG.BR * .7;
    if (S.res === 'in' || S.res === 'rim') {
      const ci = S.res === 'in' ? (f.cup >= 0 ? f.cup : pgNear(null, f.xf, f.zf)[0]) : (f.rimCup >= 0 ? f.rimCup : pgNear(null, f.xf, f.zf)[0]), c = PG_CUPS[ci];
      const spin = f.rimIn || S.res === 'rim', a0 = Math.atan2(f.zf - c.z, f.xf - c.x), R = PG.CR;
      if (spin && kr < .42) { const a = a0 + kr * 13; return [c.x + Math.cos(a) * R, top + Math.sin(kr * 40) * .002, c.z + Math.sin(a) * R]; }
      if (S.res === 'in') { const k0 = spin ? .42 : 0, e = clamp01((kr - k0) / .16); if (e >= 1) return null; const ax = spin ? c.x + Math.cos(a0 + .42 * 13) * R : f.xf, az = spin ? c.z + Math.sin(a0 + .42 * 13) * R : f.zf; return [lerp(ax, c.x, e), lerp(top, PG.CH * .68, e * e), lerp(az, c.z, e)]; }
      const a = a0 + .42 * 13, dx = Math.cos(a), dz = Math.sin(a);
      return pgBounce([c.x + dx * R * 1.3, top, c.z + dz * R * 1.3], [dx * .55, .75, dz * .55 + .1], kr - .42);
    }
    const vx = (f.xf - C.A[0]) / PG_FLY * .45, vz = (f.zf - C.A[2]) / PG_FLY * .45;
    return pgBounce([f.xf, PG.CH + PG.BR, f.zf], [vx, -.7, vz], kr);
  }
  // l'état d'un gobelet : 1 posé, 0 parti ; entre les deux il se lève et s'efface (« bu »)
  const cupK = (i, t) => S.alive[i] ? 0 : S.gone[i] === undefined ? 1 : clamp01((t - S.gone[i] - .12) / .55);
  function draw3(t) {
    const T = K.T;
    V.cups.forEach((gr, i) => {
      const e = cupK(i, t); gr.visible = e < 1; if (!gr.visible) return;
      gr.position.y = .26 * easeOut(e); gr.scale.setScalar(1 - .35 * e); gr.rotation.z = .5 * e * (i % 2 ? 1 : -1);
      const mt = gr.userData.mat; mt.transparent = e > 0; mt.opacity = 1 - e;
    });
    const gi = P.gold, ge = cupK(gi, t); V.halo.visible = ge === 0;
    if (V.halo.visible) { const k = (t * .8) % 1; V.halo.position.set(PG_CUPS[gi].x, PG.CH + .004, PG_CUPS[gi].z); V.halo.scale.setScalar(1 + k * .3); V.halo.material.opacity = .55 * (1 - k); }
    const b = ballAt(t); V.ball.visible = !!b; if (b) { V.ball.position.set(...b); V.ball.rotation.x += .25; V.ball.scale.setScalar(S.ph === 'aim' ? 1.5 : S.ph === 'fly' ? lerp(1.5, 1, clamp01((t - S.phT) / PG_FLY * 2.5)) : 1); }   // dans la main, elle paraît plus grosse
    // la visée : les pointillés de la cloche, et un anneau où elle tombe (sans le vent)
    const a = S.ph === 'aim' && S.drag && !this_mode() ? pgAimOf(S.drag, W, H) : null;
    V.ring.visible = !!a; V.dots.forEach(d => { d.visible = false; });
    if (a) {
      const f = {xn: a.x, zn: a.z, xf: a.x, zf: a.z}, A = ballAt(t) || C.A;
      V.dots.forEach((d, i) => { const k = (i + 1) / (V.dots.length + 1), p = pgPos(A, f, k); d.visible = true; d.position.set(...p); d.material.opacity = .85 * (1 - k * .55); d.scale.setScalar(1 - k * .3); });
      const [bi, dd] = pgNear(S.alive, a.x, a.z), on = dd < PG.CR + PG.BR * .85;
      V.ring.position.set(a.x, on ? PG.CH + .004 : .003, a.z); V.ring.material.color.set(on ? (dd < PG.CR - PG.BR * .3 ? 0x7cf08a : 0xffd23f) : 0xffffff);
    }
    if (shake > 0) { V.cam.position.set(V.base.x + (Math.random() - .5) * .012 * shake, V.base.y + (Math.random() - .5) * .012 * shake, V.base.z); shake = Math.max(0, shake - .06); } else V.cam.position.copy(V.base);
  }
  let modeRef = null; const this_mode = () => modeRef && modeRef.mode;
  // le dessin de secours (sans WebGL) : le même monde, à plat
  function draw2(g, t) {
    bgLayer(g, W, H, BG, 'pong2', g => {
      g.fillStyle = vgrad(g, 0, H, ['#3b2214', '#150c07']); g.fillRect(0, 0, W, H);
      const q = [[PG.TW / 2, 0, -.05], [-PG.TW / 2, 0, -.05], [-PG.TW / 2, 0, PG.TL - .05], [PG.TW / 2, 0, PG.TL - .05]].map(p => sp(...p));
      g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = vgrad(g, H * .3, H, ['#1d548a', '#2c74b4']); g.fill(); g.strokeStyle = '#f4f2ea'; g.lineWidth = 3; g.stroke();
      const m1 = sp(0, 0, -.05), m2 = sp(0, 0, PG.TL - .05); line(g, m1[0], m1[1], m2[0], m2[1], 'rgba(255,255,255,.5)', 2);
    });
    PG_CUPS.map((c, i) => [c, i]).sort((a, b) => b[0].z - a[0].z).forEach(([c, i]) => {
      const e = cupK(i, t); if (e >= 1) return; const lift = .26 * easeOut(e);
      const [x, y, zc] = sp(c.x, PG.CH + lift, c.z), [, yb] = sp(c.x, lift, c.z), r = PG.CR * C.F / zc, rb = PG.CB * C.F / zc;
      g.globalAlpha = 1 - e; g.beginPath(); g.moveTo(x - r, y); g.lineTo(x - rb, yb); g.quadraticCurveTo(x, yb + r * .3, x + rb, yb); g.lineTo(x + r, y); g.closePath();
      g.fillStyle = goldOf(i) ? vgrad(g, y, yb, ['#fff1a8', '#e6b422', '#a87a10']) : vgrad(g, y, yb, ['#ff5a4a', '#d0281e', '#8a1610']); g.fill();
      ell(g, x, y, r, r * .32, '#f4f4f0'); ell(g, x, y + r * .03, r * .86, r * .25, '#f0b43a'); g.globalAlpha = 1;
    });
    const b = ballAt(t);
    if (b) { const [sx, sy, zc] = sp(...b), [hx, hy] = sp(b[0], 0, b[2]), r = PG.BR * C.F / zc * (S.ph === 'aim' ? 1.5 : 1); if (b[1] > .01) ell(g, hx, hy, r, r * .3, 'rgba(0,0,0,.25)'); circ(g, sx, sy, r, '#fbfbf7'); circ(g, sx - r * .3, sy - r * .3, r * .3, '#fff'); }
    const a = S.ph === 'aim' && S.drag && !this_mode() ? pgAimOf(S.drag, W, H) : null;
    if (a) { const f = {xn: a.x, zn: a.z, xf: a.x, zf: a.z}; for (let i = 1; i <= 16; i++) { const k = i / 17, p = sp(...pgPos(b || C.A, f, k)); g.globalAlpha = .85 * (1 - k * .5); circ(g, p[0], p[1], 2.6, '#fff'); } g.globalAlpha = 1; const [, dd] = pgNear(S.alive, a.x, a.z), on = dd < PG.CR + PG.BR * .85, rp = sp(a.x, on ? PG.CH : 0, a.z), rr2 = .03 * C.F / rp[2]; g.beginPath(); g.ellipse(rp[0], rp[1], rr2, rr2 * .35, 0, 0, 7); g.strokeStyle = on ? MGOOD : '#fff'; g.lineWidth = 2.5; g.stroke(); }
  }
  // par-dessus : le vent (un petit drapeau qui flotte), tes balles, ta photo, les points, la jauge de force, les messages
  const bumpP = dsBump(); let lastHT = 0;
  function hud(g, t) {
    const dt = Math.max(0, Math.min(.1, t - lastHT)), wind = windOf(), lv = lvlOf(wind), dir = wind > 0 ? 1 : -1, ink = DS.ink; lastHT = t;
    if (lv > 0 && S.end < 0) { g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 1.5; g.lineCap = 'round'; for (let i = 0; i < 3 + lv * 2; i++) { const y = H * (.1 + ((i * .137) % .45)), sp0 = W * (.35 + lv * .22), x = ((t * sp0 * dir + i * W * .37) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - dir * W * .04, y - 3, x - dir * W * (.07 + lv * .03), y); g.stroke(); } }
    if (!window.__thumbClean) {
      // la pastille du vent : le drapeau sur son mât, et des flèches à la couleur de la force
      const bx = W * .035, by = H * .022, bh = Math.min(H * .066, W * .12), bw = bh * 3.5;
      dsPanel(g, bx, by, bw, bh, {fill: DS.paper, r: bh / 2, lip: 3});
      { const fl = lv === 0 ? .15 : .4 + lv * .2, fw = bh * (lv === 0 ? .26 : .42), side = lv === 0 ? 1 : dir, mx = bx + bh * (side < 0 ? .82 : .38), my0 = by + bh * .18, my1 = by + bh * .84;
        line(g, mx, my0, mx, my1, '#5a4a3a', 2); g.beginPath(); g.moveTo(mx, my0); for (let i = 0; i <= 6; i++) { const u = i / 6; g.lineTo(mx + side * fw * u, my0 + bh * .08 * u + Math.sin(t * (4 + lv * 3) - u * 4) * bh * .04 * fl); } for (let i = 6; i >= 0; i--) { const u = i / 6; g.lineTo(mx + side * fw * u, my0 + bh * .3 - bh * .06 * u + Math.sin(t * (4 + lv * 3) - u * 4) * bh * .04 * fl); } g.closePath(); g.fillStyle = '#e63946'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); }
      dsText(g, 'VENT', bx + bh * 1.02, by + bh * .5 + 1, bh * .3, DS.ink2, {f: DS.body, w: 900, a: 'left', sh: false});
      if (lv === 0) dsText(g, 'calme', bx + bw * .73, by + bh / 2 + 1, bh * .36, ink, {sh: false});
      else { const col = lv === 3 ? '#e5484d' : lv === 2 ? '#ff8a1e' : '#e0a800', cx = bx + bw * .74; for (let i = 0; i < lv; i++) { const ox = cx + (i - (lv - 1) / 2) * bh * .4 * dir; g.beginPath(); g.moveTo(ox - dir * bh * .14, by + bh * .27); g.lineTo(ox + dir * bh * .14, by + bh / 2); g.lineTo(ox - dir * bh * .14, by + bh * .73); g.strokeStyle = ink; g.lineWidth = bh * .13 + 2.5; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); g.strokeStyle = col; g.lineWidth = bh * .13; g.stroke(); } }
      // en bas : ta photo, tes balles qui restent, la série, les points
      const left = Math.max(0, S.balls - S.thrown - (S.ph === 'fly' ? 1 : 0)), ph = H * .05, py = H * .962, rb = Math.min(ph * .3, (W * .5) / Math.max(8, left) / 2.6);
      dsPortrait(g, (q && q.n) || 'Reda', W * .075, py, ph * .42);
      if (left > 0) { const pw = left * rb * 2.6 + ph * .5; dsPanel(g, W * .14, py - ph / 2, pw, ph, {fill: 'rgba(28,27,58,.72)', r: ph / 2, lip: 0, gloss: false, edge: ink});
        for (let i = 0; i < left; i++) { const x = W * .14 + ph * .25 + rb * 1.3 + i * rb * 2.6; circ(g, x, py, rb + 1.2, ink); circ(g, x, py, rb, '#fbfbf6'); circ(g, x - rb * .32, py - rb * .32, rb * .32, '#fff'); } }
      if (S.streak % 2 === 1 && S.end < 0) { const pu = 1 + Math.sin(t * 6) * .04; dsPill(g, W * .14, H * .908, H * .036, 'encore un : balle en plus !', {a: 'left', fill: DS.gold, s: pu}); }
      dsPill(g, W * .965, py, H * .05, `${S.pts} pt${S.pts > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: bumpP(S.pts, t)});
    }
    // la jauge de force, à gauche, pendant la visée
    if (S.ph === 'aim' && S.drag && !this_mode()) { const a = pgAimOf(S.drag, W, H), p = a ? a.p / 1.12 : 0, gx = W * .04, gy = H * .45, gw = W * .05, gh = H * .32;
      dsPanel(g, gx, gy, gw, gh, {fill: 'rgba(28,27,58,.6)', r: gw / 2, lip: 0, gloss: false, edge: ink});
      if (p > 0) { g.save(); rrect(g, gx + 3, gy + 3, gw - 6, gh - 6, gw / 2 - 3); g.clip(); g.fillStyle = vgrad(g, gy + gh, gy, ['#33c46c', '#ffd23f', '#ff5a4e']); g.fillRect(gx, gy + gh * (1 - p), gw, gh * p); g.restore(); }
      dsText(g, 'force', gx + gw / 2, gy + gh + H * .018, H * .016, '#fff', {f: DS.body, w: 900, sh: 'rgba(0,0,0,.5)'}); }
    else if (S.ph === 'aim' && !this_mode() && S.thrown === 0 && S.end < 0) { const k = (t * .8) % 1, [ax, ay] = sp(...C.A), fy = ay - k * H * .16;
      g.save(); g.globalAlpha = k < .8 ? 1 : (1 - k) * 5; circ(g, ax, fy, W * .035 + 1.5, ink); circ(g, ax, fy, W * .035, 'rgba(255,255,255,.9)'); g.setLineDash([5, 6]); line(g, ax, ay, ax, fy, 'rgba(255,255,255,.75)', 2.5); g.setLineDash([]); g.restore();
      dsPill(g, W / 2, ay - H * .22, H * .04, 'glisse vers le haut', {fill: DS.gold}); }
    // l'éclaboussure quand la balle touche la bière
    if (S.splash && t >= S.splash.t) { const c = PG_CUPS[S.splash.cup], [x, y] = sp(c.x, PG.CH, c.z), g2 = goldOf(S.splash.cup);
      fx.burst(x, y, 22, {kind: 'dot', cols: g2 ? ['#ffd84d', '#ffffff'] : ['#ffe39a', '#ffffff', '#f0a21b'], sp: 190, life: .65, grav: 420, sz: 3.6, up: 120}); fx.ring(x, y, '#fff', W * .09, .45, 3, .35);
      if (g2) fx.burst(x, y - H * .02, 10, {kind: 'star', cols: ['#ffd23f', '#fff6b0'], sp: 170, life: .8, grav: 150, sz: 6});
      L.snd(g2 ? 'fanfare' : 'splash'); L.vib(30); shake = 1; S.splash = null; }
    fx.step(dt); fx.draw(g); ban.draw(g, W, H * .2, dt, W * .08); drawPops(g, dt);
  }
  return {
    dur: 16 * (PG_FLY + PG_RES + 1.6) + 1, hint: 'Glisse vers le haut : les pointillés montrent où elle tombe… sans le vent !', skin: 'ds',
    bar: () => Math.max(0, 1 - S.thrown / Math.max(1, S.balls)),
    init(w, h) {
      W = w; H = h; P = pgPlan(cfg.seed); C = pgCam(W, H); modeRef = this;
      S = {alive: PG_CUPS.map(() => 1), gone: {}, balls: PG_BALLS, thrown: 0, pts: 0, streak: 0, ph: 'aim', phT: 0, fly: null, drag: null, res: '', end: -1, splash: null};
      fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts();
      K = pg3Kit(); V = K ? pg3Make(K, C, P.gold) : null;
    },
    down(x, y, t) { if (this.mode || S.ph !== 'aim' || S.end >= 0) return; S.drag = {x0: x, y0: y, x, y}; },
    move(x, y) { if (S.drag) { S.drag.x = x; S.drag.y = y; } },
    up(x, y, t) {
      if (this.mode || !S.drag || S.ph !== 'aim') return; const d = S.drag; S.drag = null; d.x = x; d.y = y;
      const a = pgAimOf(d, W, H); if (!a) return;                              // trop court : on garde la balle
      const wo = PG.SX * windOf() * PG.WIND;
      S.fly = {xn: a.x, zn: a.z, xf: a.x + wo, zf: a.z}; S.ph = 'fly'; S.phT = t; L.snd('whoosh'); this.urgent = true;
    },
    step(dt, t) {
      L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (S.end >= 0) { if (t - S.end > 1.3) this.over = true; return; }
      if (S.ph === 'aim' && this.mode === 'ai' && plan && t - S.phT > 1.1) {
        const p = plan[S.thrown];
        if (p) {
          const r = seedR(cfg, 900 + S.thrown), wo = PG.SX * windOf() * PG.WIND;
          if (p.cup >= 0) { const c = PG_CUPS[p.cup], xf = c.x + (r() - .5) * .02, zf = c.z + (r() - .5) * .02; S.fly = {xn: xf - wo, zn: zf, xf, zf, cup: p.cup}; }
          else { const xf = PG.SX * p.u * .3, zf = p.w < .8 ? PG_ZN + .03 + (p.w - .5) * .3 : PG_ZF - .06 + (p.w - .97) * .8; S.fly = {xn: xf - wo, zn: zf, xf, zf, cup: -1}; }
          S.ph = 'fly'; S.phT = t;
        }
      }
      if (S.ph === 'fly' && t - S.phT >= PG_FLY) land(t);
      else if (S.ph === 'res' && t - S.phT >= PG_RES) {
        if (S.alive.every(a => !a)) { S.end = t; ban.show('Tout vidé !', MGOLD, `${S.balls - S.thrown} balle${S.balls - S.thrown > 1 ? 's' : ''} en trop`, 1.4); L.snd('cheer'); }
        else if (S.thrown >= S.balls) { S.end = t; ban.show('Plus de balles !', '#fff', `${S.pts} point${S.pts > 1 ? 's' : ''}`, 1.4); L.snd('whistle'); }
        S.ph = 'aim'; S.phT = t;
      }
    },
    draw(g, t) {
      if (K && V) { try { draw3(t); pg3Draw(K, V, g, W, H); } catch (e) { K = null; V = null; } }
      if (!K || !V) draw2(g, t);
      hud(g, t);
    },
    value: () => S.pts * 10 + (S.alive.every(a => !a) ? Math.min(9, S.balls - S.thrown) : 0),
    live: () => S.pts, scoreTxt: () => `${ic('beer-stein')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`,
    endTxt: v => `${Math.floor(v / 10)} point${Math.floor(v / 10) > 1 ? 's' : ''}${v % 10 ? ` · ${v % 10} balle${v % 10 > 1 ? 's' : ''} en trop` : ''}`,
    snap: t => [t, S.thrown, S.balls, S.pts, S.streak, S.alive.reduce((a, x, i) => a + (x ? 1 << i : 0), 0), ['aim', 'fly', 'res'].indexOf(S.ph), S.phT, S.fly ? Math.round(S.fly.xf * 1000) / 1000 : 0, S.fly ? Math.round(S.fly.zf * 1000) / 1000 : 0, ['', 'in', 'miss', 'rim'].indexOf(S.res), S.end],
    apply(a) {
      const [, th, balls, pts, streak, mask, ph, phT, x, z, res, end] = a, was = S.ph + S.thrown, prev = S.alive;
      S.thrown = th; S.balls = balls; S.pts = pts; S.streak = streak; S.alive = PG_CUPS.map((c, i) => (mask >> i) & 1); S.ph = ['aim', 'fly', 'res'][ph] || 'aim'; S.phT = phT; S.res = ['', 'in', 'miss', 'rim'][res] || ''; S.end = end;
      if (!S.fly || S.fly.xf !== x || S.fly.zf !== z) S.fly = {xn: x, zn: z, xf: x, zf: z};
      PG_CUPS.forEach((c, i) => { if (prev[i] && !S.alive[i]) { S.gone[i] = phT + .2; S.fly.cup = i; S.splash = {t: phT + .2, cup: i}; } });
      if (S.res === 'rim') S.fly.rimCup = pgNear(null, x, z)[0];
      if (S.ph === 'res' && was !== S.ph + S.thrown) { ban.show(S.res === 'in' ? 'Dedans !' : S.res === 'rim' ? 'Sur le bord…' : 'Raté', S.res === 'in' ? MGOOD : '#fff', null, .8); L.snd(S.res === 'in' ? 'splash' : 'bounce'); }
    },
    ai(v) { plan = pgBot(cfg, v); },
    endT: () => plan ? plan.length * (1.1 + PG_FLY + PG_RES) + 1.4 : 0,
  };
}
PLACE_GAMES.pong = {
  name: 'Le beer pong', rule: 'Dans l’arrière-salle du Maury : dix gobelets en triangle, dont un doré qui compte double. Tu as 8 balles. Pose le doigt sur la balle et glisse vers le haut : les pointillés montrent où elle va tomber, mais sans le vent. Le drapeau en haut dit d’où il souffle et à quelle force : vise un peu à côté pour compenser, puis lâche. Deux paniers d’affilée : une balle en plus. Une balle qui tape le bord tourne sur le gobelet et peut ressortir. Le plus de points gagne ; si tu vides tout, les balles en trop départagent.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 119, 0)), key: v => v,
  fmt: v => `${Math.floor(v / 10)} pt${Math.floor(v / 10) > 1 ? 's' : ''}`, sub: v => v % 10 ? `tout vidé, ${v % 10} balle${v % 10 > 1 ? 's' : ''} en trop` : Math.floor(v / 10) >= 11 ? 'tout vidé !' : 'gobelets touchés',
  bot: c => { const P = pgPlan(c.seed); let balls = PG_BALLS, th = 0, st = 0, pts = 0; const alive = PG_CUPS.map(() => 1); while (th < balls && alive.some(x => x)) { th++; if (R() < .42) { const l = alive.map((x, i) => x ? i : -1).filter(i => i >= 0), i = l[Math.floor(R() * l.length)]; alive[i] = 0; pts += i === P.gold ? 2 : 1; st++; if (st % 2 === 0) balls++; } else st = 0; } return pts * 10 + (alive.every(x => !x) ? Math.min(9, balls - th) : 0); },
  sim: (v, c, t) => { const n = pgBot(c, v).length, k = Math.floor(t / 1000 / (1.1 + PG_FLY + PG_RES)); return k >= n ? {fin: v} : {v: k}; },
  dur: (v, c) => pgBot(c, v).length * (1.1 + PG_FLY + PG_RES) * 1000 + 1500,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.fin !== undefined ? Math.floor(s.fin / 10) + ' pts' : 'lancer ' + ((s.v || 0) + 1)}</span>`,
  scene: pongScene,
};

// ================================================================ 7. TAPE-PINTE : la façade du Café Maury, la nuit
// Les volets s'ouvrent : un pote lève sa pinte, tape-le vite (+1) ; une pinte dorée vaut +3. Mais si c'est un gendarme : −2 !
// Vers le milieu de la partie, « Tournée générale ! » : toutes les fenêtres s'ouvrent en même temps.
const TP_DUR = 30, TP_FRZ = 16, TP_FRZD = 2.4, TP_PTS = {pote: 1, gold: 3, flic: -2};
const TP_SPOTS = [[.2, .27], [.5, .27], [.8, .27], [.2, .5], [.5, .5], [.8, .5], [.2, .74], [.5, .76], [.8, .74]];
function tpPlan(seed) {
  const r = mulberry((seed ^ 0x2b8e5f) >>> 0), r2 = mulberry((seed ^ 0x3c09b) >>> 0), who = Object.keys(PERSO).sort(() => r2() - .5), ev = [], busy = TP_SPOTS.map(() => 0); let t = .8, wi = 0;
  while (t < TP_DUR - .9) {
    if (t > TP_FRZ - .9 && t < TP_FRZ + TP_FRZD + .2) { t = TP_FRZ + TP_FRZD + .3; continue; }
    const free = TP_SPOTS.map((s, i) => i).filter(i => busy[i] < t); if (!free.length) { t += .1; continue; }
    const sp = free[Math.floor(r() * free.length)], u = r(), k = u < .22 ? 'flic' : u < .3 ? 'gold' : 'pote', d = Math.max(.75, 1.35 - t * .024) + r() * .2;
    ev.push({t, sp, k, d, n: who[(wi++) % who.length]}); busy[sp] = t + d + .25;
    t += Math.max(.32, .72 - t * .016) + r() * .25;
  }
  TP_SPOTS.forEach((s, i) => ev.push({t: TP_FRZ + i * .05, sp: i, k: 'pote', d: TP_FRZD - i * .05, n: who[(wi++) % who.length], frz: 1}));
  ev.sort((a, b) => a.t - b.t); ev.forEach((e, i) => { e.i = i; });
  return ev;
}
function tpBot(cfg, v) {
  const E = tpPlan(cfg.seed), r = seedR(cfg, 71), pos = E.filter(e => e.k !== 'flic').sort((a, b) => TP_PTS[b.k] - TP_PTS[a.k] || a.t - b.t), take = new Map(); let rest = v;
  for (const e of pos) if (TP_PTS[e.k] <= rest) { take.set(e.i, e.t + Math.min(e.d * .7, .3 + r() * .35)); rest -= TP_PTS[e.k]; }
  return take;
}
function drawTpChar(g, e, x, y, s, t, open) {                    // le personnage dans l'encadrement (y = bas de la fenêtre) — en autocollant, contour encre
  const ink = DS.ink, lw = Math.max(1.6, s * .035);
  g.save(); g.translate(x, y + (1 - open) * s * .9); g.lineJoin = 'round';
  if (e.k === 'flic') {
    rr(g, -s * .36, -s * .42, s * .72, s * .54, s * .16, '#24457e', ink, lw); for (const xx of [-.12, .12]) { circ(g, s * xx, -s * .28, s * .035 + 1, ink); circ(g, s * xx, -s * .28, s * .035, '#f0cd5a'); }
    line(g, s * .28, -s * .3, s * .4, -s * .62, ink, s * .12 + lw); line(g, s * .28, -s * .3, s * .4, -s * .62, '#24457e', s * .12); rr(g, s * .33, -s * .8, s * .14, s * .2, 3, '#fbfaf4', ink, lw * .8);   // le carnet de PV
    circ(g, 0, -s * .62, s * .23 + lw * .6, ink); circ(g, 0, -s * .62, s * .23, '#f2cba8');
    g.beginPath(); g.moveTo(-s * .14, -s * .55); g.quadraticCurveTo(0, -s * .6, s * .14, -s * .55); g.quadraticCurveTo(0, -s * .5, -s * .14, -s * .55); g.fillStyle = '#5a3a20'; g.fill();
    circ(g, -s * .08, -s * .67, s * .028, ink); circ(g, s * .08, -s * .67, s * .028, ink); line(g, -s * .13, -s * .74, -s * .04, -s * .72, ink, lw * .8); line(g, s * .04, -s * .72, s * .13, -s * .74, ink, lw * .8);
    rr(g, -s * .25, -s * .95, s * .5, s * .22, s * .06, '#1f2f55', ink, lw); rr(g, -s * .29, -s * .78, s * .58, s * .06, 3, '#121b33', ink, lw * .8); rr(g, -s * .25, -s * .88, s * .5, s * .045, 2, '#f0cd5a');
    circ(g, 0, -s * .9, s * .045, '#f0cd5a');
  } else {
    const col = (PERSO[e.n] && PERSO[e.n].c) || '#888', wave = Math.sin(t * 8) * .06;
    if (e.k === 'gold') { const gl = g.createRadialGradient(0, -s * .5, 2, 0, -s * .5, s * .95); gl.addColorStop(0, 'rgba(255,220,90,.65)'); gl.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = gl; g.fillRect(-s, -s * 1.4, s * 2, s * 1.5); }
    rr(g, -s * .36, -s * .42, s * .72, s * .54, s * .16, col, ink, lw);
    line(g, s * .26, -s * .3, s * .33, -s * (.6 + wave), ink, s * .12 + lw); line(g, s * .26, -s * .3, s * .33, -s * (.6 + wave), col, s * .12);
    dsPortrait(g, e.n, 0, -s * .63, s * .25, {col: e.k === 'gold' ? DS.gold : col});
    cmdDrink(g, 'pinte', s * .33, -s * (.5 + wave), s * .34, t);
    if (e.k === 'gold') dsText(g, '★', -s * .32, -s * .92, s * .32, DS.gold, {out: ink, ow: 2.5});
  }
  g.restore();
}
function tapeScene(cfg, q) {
  let W, H, E, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const rect = sp => { const [cx, cy] = TP_SPOTS[sp], door = sp === 7, w = W * (door ? .22 : .2), h = H * (door ? .2 : .15); return [W * cx - w / 2, H * cy - h / 2, w, h]; };
  const vis = (e, t) => t >= e.t && t < e.t + e.d && !S.hit.has(e.i);
  function hit(e, t) {
    S.hit.set(e.i, t); const p = TP_PTS[e.k], [x, y, w] = rect(e.sp); S.score += p;
    if (p > 0) { S.combo++; pops.push({x: x + w / 2, y: y, txt: '+' + p, col: p > 1 ? DS.gold : DS.good, t: 0}); L.snd(p > 1 ? 'ding' : 'bar'); L.vib(12); fx.burst(x + w / 2, y + H * .05, p > 1 ? 20 : 10, {kind: 'star', cols: p > 1 ? [DS.gold, '#ffffff'] : ['#ffe39a', '#ffffff'], sp: 180, life: .55});
      if (S.combo % 5 === 0) { ban.show(`Combo ×${S.combo} !`, DS.gold, null, .8); L.snd('scale'); } }
    else { S.combo = 0; S.flash = t; pops.push({x: x + w / 2, y: y, txt: String(p), col: DS.bad, t: 0}); ban.show('Le gendarme !', DS.bad, '−2', .9); L.snd('buzz'); L.vib(100); }
  }
  return {
    skin: 'ds', dur: TP_DUR + 1.2, hint: 'Tape les potes qui lèvent leur pinte, jamais les gendarmes',
    bar: t => Math.max(0, 1 - t / TP_DUR),
    init(w, h) { W = w; H = h; E = tpPlan(cfg.seed); S = {score: 0, combo: 0, hit: new Map(), flash: -9, frz: false, end: false, miss: new Set()}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || t >= TP_DUR) return;
      for (const e of E) { if (!vis(e, t)) continue; const [rx, ry, rw, rh] = rect(e.sp); if (x > rx - 6 && x < rx + rw + 6 && y > ry - 6 && y < ry + rh + 6) { hit(e, t); return; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (!S.frz && t >= TP_FRZ) { S.frz = true; ban.show('Tournée générale !', DS.gold, 'tape tout le monde !', 1.4); L.snd('fanfare'); }
      if (t >= TP_DUR) { if (!S.end) { S.end = true; ban.show('Fermeture !', '#fff', `${Math.max(0, S.score)} points`, 1.2); L.snd('whistle'); } if (t >= TP_DUR + 1.1) this.over = true; return; }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) for (const [i, at] of plan) if (!S.hit.has(i) && t >= at) hit(E[i], at);
      for (const e of E) if (!S.hit.has(e.i) && !S.miss.has(e.i) && t >= e.t + e.d) { S.miss.add(e.i); if (e.k !== 'flic' && !this.mode) S.combo = 0; }
    },
    draw(g, t) {
      const dt = 1 / 60;
      bgLayer(g, W, H, BG, 'tape2' + (dsFonts() ? 'f' : ''), g => {    // (refonte) la nuit sur la façade du Café Maury : pierre ocre, corniche, toit de tuiles, enseigne, lampadaires
        const ink = DS.ink;
        g.fillStyle = vgrad(g, 0, H * .2, ['#0d1636', '#24336a']); g.fillRect(0, 0, W, H * .2);
        for (let i = 0; i < 46; i++) circ(g, (i * 113) % W, ((i * 71) % 100) / 100 * H * .14, (i % 3) * .5 + .6, `rgba(255,255,255,${.5 + (i % 4) * .12})`);
        circ(g, W * .86, H * .058, W * .05 + 2, ink); circ(g, W * .86, H * .058, W * .05, '#fff3cf'); circ(g, W * .885, H * .05, W * .043, '#24336a'); g.beginPath(); g.arc(W * .885, H * .05, W * .043, 0, 7); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
        // le toit de tuiles et la corniche
        g.beginPath(); g.moveTo(-4, H * .135); g.lineTo(W * .04, H * .085); g.lineTo(W * .96, H * .085); g.lineTo(W + 4, H * .135); g.closePath(); g.fillStyle = '#b8563a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.stroke();
        for (let x = W * .05; x < W * .96; x += W * .045) line(g, x, H * .088, x - W * .01, H * .132, 'rgba(60,20,10,.35)', 1.5);
        // la façade en pierre ocre (joints), une bande au-dessus de l'enseigne
        rr(g, -3, H * .13, W + 6, H * .78, 0, '#e4cf9f', ink, 3);
        for (let y = H * .16, j = 0; y < H * .9; y += H * .03, j++) { line(g, 0, y, W, y, 'rgba(140,105,60,.22)', 1); for (let x = (j % 2) * W * .06; x < W; x += W * .12) line(g, x, y, x, y + H * .03, 'rgba(140,105,60,.16)', 1); }
        rr(g, -3, H * .125, W + 6, H * .018, 2, '#c9a86e', ink, 2.5);
        rr(g, -3, H * .6, W + 6, H * .02, 2, '#8a5a32', ink, 2.5);
        dsPanel(g, W * .22, H * .605, W * .56, H * .056, {fill: '#2a1a10', r: 10, lip: 4}); dsText(g, 'CAFÉ MAURY', W / 2, H * .634, W * .062, DS.gold, {out: ink, ow: 3});
        // le trottoir, la rue
        g.fillStyle = vgrad(g, H * .9, H, ['#4a4a55', '#33333d']); g.fillRect(0, H * .9, W, H * .1); rr(g, -3, H * .895, W + 6, H * .014, 2, '#9a9aa4', ink, 2);
        for (let x = 0; x < W; x += W * .1) line(g, x, H * .91, x + W * .03, H, 'rgba(255,255,255,.06)', 2);
        // les lampadaires
        for (const x of [.08, .92]) { line(g, W * x, H * .9, W * x, H * .7, ink, 7); line(g, W * x, H * .9, W * x, H * .7, '#2c2c36', 4); rr(g, W * x - W * .03, H * .665, W * .06, H * .03, 4, '#2c2c36', ink, 2); circ(g, W * x, H * .695, W * .02 + 1.5, ink); circ(g, W * x, H * .695, W * .02, '#fff3c4'); }
        dsGrain(g, W, H, .04);
      });
      for (const x of [.08, .92]) { const gl = g.createRadialGradient(W * x, H * .69, 4, W * x, H * .69, W * .35); gl.addColorStop(0, 'rgba(255,226,150,.35)'); gl.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = gl; g.fillRect(W * x - W * .35, H * .69 - W * .35, W * .7, W * .7); }
      // les fenêtres (encadrement de pierre, vitre, volets verts à lames), et les jardinières de géraniums
      const ink = DS.ink;
      TP_SPOTS.forEach((sp, i) => {
        const [x, y, w, h] = rect(i), e = E.find(e2 => t >= e2.t - .25 && t < e2.t + e2.d + .3 && (!S.hit.has(e2.i) || t < S.hit.get(e2.i) + .3) && e2.sp === i);
        rr(g, x - 7, y - 7, w + 14, h + 14, 5, '#efe2c2', ink, 2.5);
        let open = 0; if (e) { const a = clamp01((t - (e.t - .25)) / .25), endT = S.hit.has(e.i) ? S.hit.get(e.i) + .05 : e.t + e.d, b = clamp01((endT + .25 - t) / .25); open = Math.min(a, b); }
        rr(g, x, y, w, h, 3, open > 0 ? vgrad(g, y, y + h, ['#ffe2a0', '#f3a54e']) : vgrad(g, y, y + h, ['#2c2a48', '#1c1a30']), ink, 2);
        if (!open) { g.save(); rrect(g, x, y, w, h, 3); g.clip(); g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(x, y + h * .6); g.lineTo(x + w * .5, y); g.lineTo(x + w * .7, y); g.lineTo(x, y + h); g.fill(); g.restore(); }
        if (e && open > 0) { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); drawTpChar(g, e, x + w / 2, y + h, h * .95, t, open); g.restore(); if (S.hit.has(e.i)) { const k = clamp01((t - S.hit.get(e.i)) / .3); g.globalAlpha = 1 - k; dsText(g, TP_PTS[e.k] > 0 ? '✓' : '✗', x + w / 2, y + h / 2, h * .5, TP_PTS[e.k] > 0 ? DS.good : DS.bad, {out: ink, ow: 3}); g.globalAlpha = 1; } }
        if (i === 7) line(g, x + w * .5, y, x + w * .5, y + h, 'rgba(0,0,0,.3)', 3);
        const sw = w / 2 * (1 - open * .92), col = i === 7 ? '#6a3c22' : '#3f7a62';
        for (const side of [0, 1]) { const sx = side ? x + w - sw : x; rr(g, sx, y, sw, h, 2, col, ink, 2); if (sw > 6) for (let k = 1; k < 6; k++) line(g, sx + 3, y + h * k / 6, sx + sw - 3, y + h * k / 6, 'rgba(10,30,20,.4)', 1.5); }
        if (i !== 7 && TP_SPOTS[i][1] < .7) { rr(g, x - 4, y + h + 6, w + 8, H * .016, 3, '#8a5a32', ink, 2); for (let k = 0; k < 5; k++) { const fx2 = x + w * (.1 + k * .2); circ(g, fx2, y + h + 5, W * .011 + 1, ink); circ(g, fx2, y + h + 5, W * .011, k % 2 ? '#e8453c' : '#ff7aa8'); } }
      });
      if (t - S.flash < .5) { g.fillStyle = `rgba(${Math.floor(t * 8) % 2 ? '255,40,40' : '40,80,255'},${(.25 * (1 - (t - S.flash) / .5)).toFixed(2)})`; g.fillRect(0, 0, W, H); }
      if (!window.__thumbClean) { dsPill(g, W * .04, H * .035, H * .042, `${Math.max(0, S.score)} pts`, {a: 'left', fill: DS.gold}); if (S.combo >= 2) dsPill(g, W / 2, H * .035, H * .038, `combo ×${S.combo}`, {fill: DS.paper}); }
      if (!window.__thumbClean) dsLegend(g, W / 2, H * .935, H * .058, [                       // la règle, toujours sous les yeux : les potes oui, les gendarmes non
        [(gg, sz) => dsPortrait(gg, 'Nathan', 0, 0, sz * .42), 'un pote +1', '#1f6b37'],
        [(gg, sz) => { cmdDrink(gg, 'pinte', 0, sz * .42, sz * .8, t); dsText(gg, '★', sz * .3, -sz * .3, sz * .4, DS.gold, {out: DS.ink, ow: 2}); }, 'dorée +3', '#a8770c'],
        [(gg, sz) => drawTpChar(gg, {k: 'flic'}, 0, sz * .55, sz * .62, t, 1), 'gendarme −2', '#9b2a22']], t, W * .94);
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .08); drawPops(g, dt);
    },
    value: () => Math.max(0, S.score), live: () => Math.max(0, S.score),
    scoreTxt: () => `${ic('beer-stein')} ${Math.max(0, S.score)} pt${S.score > 1 ? 's' : ''}`, endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, S.score, S.combo, S.flash, ...[...S.hit].flatMap(([i, at]) => [i, Math.round(at * 100) / 100])],
    apply(a) { const [, sc, combo, flash, ...h] = a, n0 = S.hit.size; S.score = sc; S.combo = combo; S.flash = flash; S.hit = new Map(); for (let i = 0; i < h.length; i += 2) S.hit.set(h[i], h[i + 1]); if (S.hit.size > n0) L.snd('bar'); },
    ai(v) { plan = tpBot(cfg, v); },
  };
}
PLACE_GAMES.tape = {
  name: 'Tape-pinte', rule: 'La nuit, sur la façade du Café Maury, les volets s’ouvrent. Un pote lève sa pinte : tape-le vite (+1) ; la pinte dorée vaut +3. Mais si c’est un gendarme, n’y touche pas (−2) ! Au milieu de la partie, « Tournée générale ! » : toutes les fenêtres s’ouvrent en même temps. 30 secondes, le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 300, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en 30 secondes',
  bot: c => { let s = 0; for (const e of tpPlan(c.seed)) { const p = TP_PTS[e.k]; if (p > 0 && R() < (e.frz ? .55 : p > 1 ? .62 : .68)) s += p; else if (p < 0 && R() < .08) s += p; } return Math.max(0, s); },
  sim: (v, c, t) => t >= TP_DUR * 1000 ? {fin: v} : {v: Math.round(v * Math.min(1, t / (TP_DUR * 1000)))},
  dur: () => TP_DUR * 1000 + 1300,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: tapeScene,
};

// ================================================================ 8. LA PYRAMIDE : la tour de plateaux au comptoir du Maury
// Un plateau de pintes glisse au-dessus de la pile : touche pour le lâcher. Ce qui dépasse tombe (et le plateau rétrécit). Pile
// dessus (« Parfait ! ») : rien ne tombe ; trois parfaits d'affilée et le plateau regrandit. 15 étages pour toucher le plafond.
const PY_MAX = 15, PY_W0 = .5, PY_TOL = .012, PY_GROW = .04;
function pyBot(cfg, v) {                                        // les décalages d'un bot qui fait pile v (étages, parfaits)
  const f = Math.min(PY_MAX, Math.floor(v / 100)), p = Math.min(f, v % 100), r = seedR(cfg, 83), offs = [];
  const perf = new Set([...Array(f).keys()].sort(() => r() - .5).slice(0, p));
  let w = PY_W0, st = 0;
  for (let i = 0; i < f; i++) { if (perf.has(i)) { offs.push(0); st++; if (st % 3 === 0) w = Math.min(PY_W0, w + PY_GROW); } else { const o = .02 * (r() < .5 ? -1 : 1); offs.push(o); w -= .02; st = 0; } }
  if (f < PY_MAX) offs.push((w + .03) * (r() < .5 ? -1 : 1));
  return offs;
}
function pyramideScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, shake = 0; const L = mkLoud(), BG = {};
  const FH = () => H * .058, BASE = () => H * .86;
  const spd = n => .38 + n * .045;                               // la vitesse du plateau (en largeurs d'écran par seconde)
  function spawn(t) { const top = S.stack[S.stack.length - 1]; S.cur = {w: top.w, x: S.stack.length % 2 ? -.05 : 1.05, dir: S.stack.length % 2 ? 1 : -1, t0: t}; }
  function drop(t, xForced) {
    const c = S.cur, top = S.stack[S.stack.length - 1]; if (xForced !== undefined) c.x = xForced;
    let off = c.x - top.x;
    if (Math.abs(off) < PY_TOL) { off = 0; c.x = top.x; S.perf++; S.streak++; let grow = false; if (S.streak % 3 === 0 && c.w < PY_W0) { c.w = Math.min(PY_W0, c.w + PY_GROW); grow = true; }
      ban.show(grow ? 'Ça regrandit !' : 'Parfait !', DS.gold, S.streak > 1 ? `${S.streak} d’affilée` : null, .8); L.snd(grow ? 'scale' : 'ding'); fx.burst(W * c.x, S.yTop - FH(), 16, {kind: 'star', cols: [DS.gold, '#ffffff'], sp: 190, life: .6, grav: 260, sz: 5}); fx.ring(W * c.x, S.yTop - FH() * .5, DS.gold, W * c.w * .6, .45, 3, .3); }
    else {
      S.streak = 0; const nw = c.w - Math.abs(off);
      if (nw <= 0) { S.falls.push({x: c.x, w: c.w, y: S.stack.length, t}); S.dead = t; S.cur = null; ban.show('Raté !', DS.bad, `${S.stack.length - 1} étage${S.stack.length - 1 > 1 ? 's' : ''}`, 1.2); L.snd('crash'); L.vib(120); shake = 1; return; }
      const nx = top.x + off / 2, cut = off > 0 ? {x: nx + nw / 2 + Math.abs(off) / 2, w: Math.abs(off)} : {x: nx - nw / 2 - Math.abs(off) / 2, w: Math.abs(off)};
      S.falls.push({...cut, y: S.stack.length, t}); c.x = nx; c.w = nw; L.snd('thump'); L.vib(15); shake = .3;
    }
    S.stack.push({x: c.x, w: c.w}); S.cur = null; S.lastDrop = t;
    if (S.stack.length - 1 >= PY_MAX) { S.dead = t; ban.show('Jusqu’au plafond !', DS.gold, '15 étages', 1.4); L.snd('fanfare'); fx.burst(W / 2, H * .3, 40, {kind: 'confetti', cols: [DS.gold, '#ffffff', '#ff7a1a'], sp: 280, life: 1.2, grav: 300}); }
  }
  return {
    skin: 'ds', dur: 60, hint: 'Touche pour lâcher le plateau pile sur la pile',
    bar: () => 1 - (S.stack.length - 1) / PY_MAX,
    init(w, h) { W = w; H = h; S = {stack: [{x: .5, w: PY_W0}], cur: null, falls: [], perf: 0, streak: 0, dead: -1, lastDrop: 0, cam: 0, yTop: 0}; spawn(.6); fx = mkFx2(); ban = dsBanner(); pops.length = 0; this._bump = dsBump(); },
    down(x, y, t) { if (this.mode || S.dead >= 0 || !S.cur || t - S.cur.t0 < .15) return; drop(t); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.cam += (Math.max(0, (S.stack.length - 8) * FH()) - S.cam) * Math.min(1, dt * 4);
      if (S.dead >= 0) { if (t - S.dead > 1.3) this.over = true; if (this.mode !== 'tv') return; }
      if (this.mode === 'tv') return;
      if (!S.cur && t - S.lastDrop > .35) spawn(t);
      const c = S.cur; if (!c) return;
      c.x += c.dir * spd(S.stack.length) * dt; if (c.x > 1.05) { c.x = 1.05; c.dir = -1; } if (c.x < -.05) { c.x = -.05; c.dir = 1; }
      if (this.mode === 'ai' && plan) { const top = S.stack[S.stack.length - 1], tg = top.x + plan[S.stack.length - 1]; if (t - c.t0 > .6 && Math.abs(c.x - tg) < spd(S.stack.length) * dt * 1.5 + .002) drop(t, tg); }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, fh = FH(), n = S.stack.length;
      const Y = i => BASE() - i * fh + S.cam;                     // le haut du plateau de l'étage i (0 = le comptoir)
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 6 * shake, (Math.random() - .5) * 5 * shake); shake = Math.max(0, shake - .05); }
      // le mur derrière le bar : boiseries chaudes, le miroir « CAFÉ MAURY », les étagères de bouteilles qui défilent en montant
      const bk = 'pyr2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, b => {
        b.fillStyle = vgrad(b, 0, H, ['#3d2416', '#5a3420', '#4a2a18']); b.fillRect(0, 0, W, H);
        for (let i = 0; i < 10; i++) { b.fillStyle = i % 2 ? 'rgba(255,220,170,.04)' : 'rgba(0,0,0,.08)'; b.fillRect(W * i / 10, 0, W / 10, H); line(b, W * i / 10, 0, W * i / 10, H, 'rgba(20,10,4,.25)', 1.5); }
        dsGrain(b, W, H, .07);
      });
      const par = S.cam * .55;
      for (let k = 0; k < 7; k++) {
        const yy = H * .64 - k * H * .36 + par; if (yy < -H * .3 || yy > H * 1.1) continue;
        if (k % 2 === 0) {                                        // une étagère de bouteilles
          rr(g, W * .04, yy, W * .92, H * .016, 3, '#a8703f', ink, 2); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(W * .04, yy + H * .016, W * .92, H * .008);
          for (let j = 0; j < 9; j++) { const bx = W * (.09 + j * .102), bh = H * (.07 + ((j * 7 + k) % 3) * .012), cl = ['#2f6b3a', '#7a2a22', '#c8902a', '#3a4a7a', '#e8e0c8'][(j + k) % 5];
            g.beginPath(); g.moveTo(bx - W * .022, yy); g.lineTo(bx - W * .022, yy - bh * .62); g.quadraticCurveTo(bx - W * .022, yy - bh * .72, bx - W * .008, yy - bh * .78); g.lineTo(bx - W * .008, yy - bh); g.lineTo(bx + W * .008, yy - bh); g.lineTo(bx + W * .008, yy - bh * .78); g.quadraticCurveTo(bx + W * .022, yy - bh * .72, bx + W * .022, yy - bh * .62); g.lineTo(bx + W * .022, yy); g.closePath();
            g.fillStyle = cl; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); rr(g, bx - W * .016, yy - bh * .45, W * .032, bh * .2, 2, '#f4ead2'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(bx - W * .016, yy - bh * .6, W * .006, bh * .5); }
        } else {                                                  // le miroir du bar, ou un cadre (les tours de Saint-Laurent)
          if (k === 1) { rr(g, W * .14, yy - H * .2, W * .72, H * .16, 10, null); g.fillStyle = vgrad(g, yy - H * .2, yy - H * .04, ['#8fa6b8', '#5d7487']); g.fill(); g.strokeStyle = '#c9a24a'; g.lineWidth = 5; g.stroke(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
            g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.moveTo(W * .2, yy - H * .19); g.lineTo(W * .36, yy - H * .19); g.lineTo(W * .24, yy - H * .05); g.lineTo(W * .16, yy - H * .05); g.closePath(); g.fill();
            dsText(g, 'CAFÉ MAURY', W / 2, yy - H * .12, W * .085, '#ffe3a0', {sh: 'rgba(0,0,0,.25)'}); }
          else { const fx0 = k % 4 === 3 ? W * .2 : W * .58, fw = W * .22, fh2 = H * .12; rr(g, fx0, yy - fh2 - H * .05, fw, fh2, 4, '#f4ead2', '#8a5a2a', 5); rr(g, fx0, yy - fh2 - H * .05, fw, fh2, 4, null, ink, 1.5);
            g.fillStyle = '#7a9a5a'; g.beginPath(); g.moveTo(fx0 + 4, yy - H * .055); g.quadraticCurveTo(fx0 + fw * .5, yy - fh2 * .85 - H * .05, fx0 + fw - 4, yy - H * .055); g.closePath(); g.fill();
            for (const [dx, h] of [[.44, .35], [.6, .22]]) { g.fillStyle = '#d8c69c'; g.fillRect(fx0 + fw * dx, yy - H * .055 - fh2 * (.45 + h), fw * .07, fh2 * h); } }
        }
      }
      // les lampes suspendues : la lumière chaude du bar
      { const gl = g.createRadialGradient(W / 2, H * .25, 10, W / 2, H * .35, W * .9); gl.addColorStop(0, 'rgba(255,200,120,.16)'); gl.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H); }
      // le plafond et ses poutres, qu'on découvre en montant
      const ceil = Y(PY_MAX + 1.2); if (ceil > -H * .2) { g.fillStyle = vgrad(g, ceil - H * .3, ceil, ['#1d100a', '#2e1a0e']); g.fillRect(0, 0, W, Math.max(0, ceil)); rr(g, -4, ceil - H * .02, W + 8, H * .025, 2, '#7a4a26', ink, 2);
        for (const x of [.25, .75]) { line(g, W * x, ceil, W * x, ceil + H * .035, ink, 2); const lg = g.createRadialGradient(W * x, ceil + H * .05, 2, W * x, ceil + H * .05, W * .15); lg.addColorStop(0, 'rgba(255,230,160,.6)'); lg.addColorStop(1, 'rgba(255,230,160,0)'); g.fillStyle = lg; g.fillRect(W * x - W * .15, ceil, W * .3, W * .3); circ(g, W * x, ceil + H * .045, W * .03 + 1.5, ink); circ(g, W * x, ceil + H * .045, W * .03, '#fff1c8'); }
        if (!clean) dsPill(g, W / 2, ceil + H * .03, H * .034, 'Le plafond !', {fill: DS.gold}); }
      // le comptoir en bas
      const cy = Y(0); if (cy < H + H * .05) { g.save(); g.translate(0, 0); drawMauryCounter(g, W, H + S.cam * 0 + Math.max(0, H - cy) * 0 + H * .0, cy); g.restore(); line(g, 0, cy - H * .022, W, cy - H * .022, ink, 2); }
      // la toise sur le côté : un trait par étage, les numéros tous les cinq
      for (let i = 1; i <= PY_MAX; i++) { const y = Y(i); if (y < -fh || y > H) continue; const big = i % 5 === 0 || i === PY_MAX;
        line(g, W * .015, y, W * (big ? .085 : .05), y, ink, big ? 4 : 3); line(g, W * .015, y, W * (big ? .085 : .05), y, big ? DS.gold : 'rgba(255,240,210,.6)', big ? 2.4 : 1.6);
        if (big) dsText(g, String(i), W * .055, y - H * .017, W * .04, DS.gold, {out: ink, ow: 3, sh: false}); }
      const tray = (x, w, y, a = 1) => {
        g.globalAlpha = a; const px = W * (x - w / 2), pw = W * w, np = Math.max(1, Math.round(w / .07));
        for (let k = 0; k < np; k++) drawDrink(g, k % 3 === 1 ? 'peche' : 'pinte', px + pw * (k + .5) / np, y - fh * .12, fh * .78, t);
        rr(g, px - 1.5, y - fh * .14 - 1.5, pw + 3, fh * .14 + 3, 5, ink); rr(g, px, y - fh * .14, pw, fh * .14, 4, vgrad(g, y - fh * .14, y, ['#f2f4f6', '#a9b0b8'])); line(g, px + 3, y - fh * .12, px + pw - 3, y - fh * .12, 'rgba(255,255,255,.8)', 1.2); g.globalAlpha = 1;
      };
      for (let i = 1; i < n; i++) { const y = Y(i); if (y > -fh && y < H + fh) tray(S.stack[i].x, S.stack[i].w, y); }
      S.yTop = Y(n - 1);
      for (const f of S.falls) { const k = t - f.t; if (k > 1.5) continue; g.save(); const y = Y(f.y) + k * k * H * .9; g.translate(W * f.x, y); g.rotate(k * (f.x > .5 ? 1.5 : -1.5)); g.translate(-W * f.x, -y); tray(f.x, f.w, y, 1 - k / 1.5); g.restore(); }
      if (S.cur) { const y = Y(n); tray(S.cur.x, S.cur.w, y); const top = S.stack[n - 1]; g.save(); g.setLineDash([5, 6]); for (const e of [-1, 1]) line(g, W * (top.x + e * top.w / 2), y + 2, W * (top.x + e * top.w / 2), y - fh * .9, 'rgba(255,230,160,.5)', 2); g.restore(); }
      g.restore();
      if (!clean) {
        dsPill(g, W * .96, H * .045, H * .044, `${n - 1} / ${PY_MAX} étages`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(n, t) : 1});
        if (S.streak >= 2) dsPill(g, W * .04, H * .045, H * .038, `${S.streak} parfaits d’affilée`, {a: 'left', fill: DS.paper});
        if (!this.mode && n === 1 && S.cur) dsPill(g, W / 2, H * .5, H * .042, 'Touche pour lâcher le plateau !', {fill: DS.paper});
      }
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .08); drawPops(g, dt);
    },
    value: () => (S.stack.length - 1) * 100 + Math.min(99, S.perf),
    live: () => S.stack.length - 1, scoreTxt: () => `${ic('beer-stein')} ${S.stack.length - 1} étages`,
    endTxt: v => `${Math.floor(v / 100)} étage${Math.floor(v / 100) > 1 ? 's' : ''}${v % 100 ? ` · ${v % 100} parfait${v % 100 > 1 ? 's' : ''}` : ''}`,
    snap: t => [t, S.perf, S.streak, S.dead, S.cur ? Math.round(S.cur.x * 1000) / 1000 : -9, S.cur ? Math.round(S.cur.w * 1000) / 1000 : 0, ...S.stack.slice(1).flatMap(b => [Math.round(b.x * 1000) / 1000, Math.round(b.w * 1000) / 1000])],
    apply(a) {
      const [, perf, streak, dead, cx, cw, ...st] = a, n0 = S.stack.length; S.perf = perf; S.streak = streak; S.dead = dead; S.cur = cx > -9 ? {x: cx, w: cw, dir: 1, t0: 0} : null;
      S.stack = [{x: .5, w: PY_W0}]; for (let i = 0; i < st.length; i += 2) S.stack.push({x: st[i], w: st[i + 1]});
      if (S.stack.length > n0) L.snd('thump');
    },
    ai(v) { plan = pyBot(cfg, v); },
  };
}
PLACE_GAMES.pyramide = {
  name: 'La pyramide', rule: 'Au comptoir du Maury, un plateau de pintes glisse au-dessus de la pile : touche pour le lâcher. Ce qui dépasse tombe, et le plateau suivant est plus petit. Pile dessus, c’est « Parfait ! » : rien ne tombe, et trois parfaits d’affilée font regrandir le plateau. Ça va de plus en plus vite : monte jusqu’au plafond (15 étages) ! À égalité d’étages, le plus de parfaits gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, PY_MAX * 100 + 99, 0)), key: v => v,
  fmt: v => `${Math.floor(v / 100)} étage${Math.floor(v / 100) > 1 ? 's' : ''}`, sub: v => `${v % 100} parfait${v % 100 > 1 ? 's' : ''}`,
  bot: () => { let w = PY_W0, f = 0, p = 0, st = 0; while (f < PY_MAX) { if (R() < .3) { p++; st++; if (st % 3 === 0) w = Math.min(PY_W0, w + PY_GROW); f++; continue; } st = 0; const o = Math.abs(mgGauss()) * (.035 + f * .004) + .013; if (o >= w) break; w -= o; f++; } return f * 100 + Math.min(99, p); },
  sim: (v, c, t) => { const n = Math.floor(v / 100), k = Math.floor((t / 1000 - .6) / 1.5); return k > n ? {fin: v} : {v: Math.max(0, Math.min(n, k))}; },
  dur: v => (Math.floor(v / 100) + 1) * 1500 + 2500,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.fin !== undefined ? Math.floor(s.fin / 100) : s.v || 0} étages</span>`,
  scene: pyramideScene,
};
