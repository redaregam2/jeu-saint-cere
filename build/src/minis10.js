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
// Lucas V. son Perrier tranche (ça coule vite, presque pas de mousse). Garde le doigt appuyé pour verser, lâche pour arrêter :
// la mousse monte encore un peu après. Le haut doit finir pile sur le trait. Ça déborde : raté.
const TIR = {
  peche: {sp: 1, w: .29, h: .31, os: .085, lo: 60, who: 'Reda', ask: 'Ma pinte pêche, comme d’hab !', nm: 'Pinte pêche', pr: '6,50 €'},
  mate: {sp: 1.12, w: .21, h: .33, os: .15, lo: 54, who: 'Nathan', ask: 'Un maté, s’il te plaît !', nm: 'Maté', pr: '4,50 €'},
  perrier: {sp: 1.38, w: .27, h: .22, os: .04, lo: 50, who: 'Lucas V.', ask: 'Un Perrier tranche !', nm: 'Perrier tranche', pr: '3 €'},
};
const TIR_ARR = .9, TIR_SET = 1.6, TIR_MAX = 7, TIR_OVER = 500;
const tirLv = (k, u) => u <= 0 ? 0 : TIR[k].sp * (21 * u + 14 * u * u);            // le niveau (en %) après u secondes de versage
const tirOs = (k, u) => u <= 0 ? 0 : TIR[k].sp * (21 + 28 * u) * TIR[k].os;         // ce que la mousse monte encore après
const tirFin = (k, u) => tirLv(k, u) + tirOs(k, u);
function tirPlan(seed) {
  const r = mulberry((seed ^ 0x51ed27) >>> 0), ks = ['peche', 'mate', 'perrier'].sort(() => r() - .5);
  return {ks, line: ks.map(k => Math.round(TIR[k].lo + r() * 26)), who: ks.map(k => TIR[k].who)};
}
const tirPen = (fin, line) => fin > 100 ? TIR_OVER : Math.min(TIR_OVER, Math.round(Math.abs(fin - line) * 10));
// les versages d'un bot qui fait pile « v » (même résultat partout : tiré de la graine, pas du joueur)
function tirBot(cfg, v) {
  const P = tirPlan(cfg.seed), r = seedR(cfg, 31), nO = Math.min(3, Math.floor(v / TIR_OVER)), over = [0, 1, 2].sort(() => r() - .5).slice(0, nO);
  let rest = v - nO * TIR_OVER; const free = [0, 1, 2].filter(i => !over.includes(i)), parts = [0, 0, 0];
  free.forEach((i, j) => { const p = j === free.length - 1 ? rest : Math.min(rest, Math.round(rest * (.2 + r() * .5))); parts[i] = p; rest -= p; });
  return [0, 1, 2].map(i => {
    const k = P.ks[i], ln = P.line[i], start = .3 + r() * .45;
    let fin = over.includes(i) ? 103 + r() * 5 : ln + (ln + parts[i] / 10 > 99.5 || r() < .5 ? -1 : 1) * parts[i] / 10;
    let a = 0, b = TIR_MAX - start; for (let j = 0; j < 40; j++) { const m = (a + b) / 2; if (tirFin(k, m) < fin) a = m; else b = m; }
    return {start, u: (a + b) / 2};
  });
}
const TIR_COL = {
  peche: {liq: ['#ffc46a', '#f59b45', '#e0782f'], foam: ['#fffaf3', '#ffefdf', '#f9d6b4'], bub: 'rgba(255,240,215,.55)'},
  mate: {liq: ['#f0bd57', '#d18d2c', '#a5621b'], foam: ['#fffdf6', '#fff3d9', '#f0d7a3'], bub: 'rgba(255,245,215,.5)'},
  perrier: {liq: ['rgba(214,240,255,.38)', 'rgba(196,230,248,.42)', 'rgba(176,218,240,.48)'], foam: ['rgba(255,255,255,.9)', 'rgba(240,250,255,.7)', 'rgba(220,240,252,.4)'], bub: 'rgba(255,255,255,.85)'},
};
function drawTirGlass(g, k, cx, by, W, H, lv, foam, ln, t) {
  const gw = W * TIR[k].w, gh = H * TIR[k].h, top = by - gh, base = k === 'perrier' ? .1 : .05, C = TIR_COL[k];
  const path = () => {
    g.beginPath();
    if (k === 'peche') { g.moveTo(cx - gw * .38, by); g.lineTo(cx - gw * .5, by - gh * .82); g.quadraticCurveTo(cx - gw * .55, by - gh * .9, cx - gw * .5, top); g.lineTo(cx + gw * .5, top); g.quadraticCurveTo(cx + gw * .55, by - gh * .9, cx + gw * .5, by - gh * .82); g.lineTo(cx + gw * .38, by); }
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
  path(); g.strokeStyle = 'rgba(240,250,255,.85)'; g.lineWidth = 3; g.stroke();
  line(g, cx - gw * .3, top + gh * .12, cx - gw * .34, by - gh * .2, 'rgba(255,255,255,.45)', 4);
  rr(g, cx - gw * .36, by - gh * base, gw * .72, gh * base, 3, 'rgba(230,240,250,.45)');
  if (k === 'perrier') {                                                // la tranche de citron, plantée sur le bord
    const lx = cx + gw * .42, ly = top + gh * .02, lr = gw * .24; g.save(); g.translate(lx, ly); g.rotate(-.35);
    g.beginPath(); g.arc(0, 0, lr, Math.PI * .05, Math.PI * .95); g.closePath(); g.fillStyle = '#f7d84a'; g.fill();
    g.beginPath(); g.arc(0, 0, lr * .82, Math.PI * .08, Math.PI * .92); g.closePath(); g.fillStyle = '#fff2a6'; g.fill();
    for (let i = 1; i < 6; i++) { const a = Math.PI * (.08 + .84 * i / 6); line(g, 0, 0, Math.cos(a) * lr * .8, Math.sin(a) * lr * .8, '#f2c933', 1.5); }
    rr(g, -lr * .1, -lr * .14, lr * .2, lr * .22, 2, '#fff2a6'); g.restore();
  }
  // le trait
  if (ln !== null) {
    const yt = y(ln); g.setLineDash([8, 6]); g.strokeStyle = '#ff4d3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - gw * .62, yt); g.lineTo(cx + gw * .62, yt); g.stroke(); g.setLineDash([]);
    tx(g, 'le trait', cx + gw * .62 + 4, yt, W * .03, '#ff8f7a', {a: 'left', sw: 3});
  }
  return y;
}
function drawTirBottle(g, k, x, y, s, ang) {                            // la bouteille (centre x, y ; hauteur s), penchée de « ang »
  const w = s * (k === 'mate' ? .28 : .34), gr = g.createLinearGradient(-w / 2, 0, w / 2, 0);
  (k === 'mate' ? ['#4a2a0e', '#8a5622', '#5a3412', '#3a2008'] : ['#1d5e27', '#4cab58', '#2a7a36', '#174d20']).forEach((c, i) => gr.addColorStop(i / 3, c));
  g.save(); g.translate(x, y); g.rotate(ang);
  g.beginPath(); g.moveTo(-w / 2, s * .5); g.lineTo(-w / 2, -s * .02); g.quadraticCurveTo(-w / 2, -s * (k === 'mate' ? .2 : .14), -w * .17, -s * .3); g.lineTo(-w * .16, -s * .48); g.lineTo(w * .16, -s * .48); g.lineTo(w * .17, -s * .3); g.quadraticCurveTo(w / 2, -s * (k === 'mate' ? .2 : .14), w / 2, -s * .02); g.lineTo(w / 2, s * .5); g.closePath();
  g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1.5; g.stroke();
  rr(g, -w * .2, -s * .52, w * .4, s * .05, 2, k === 'mate' ? '#d9a62a' : '#c9ced3');
  line(g, -w * .3, -s * .05, -w * .3, s * .4, 'rgba(255,255,255,.35)', 3);
  if (k === 'mate') { rr(g, -w / 2, s * .02, w, s * .26, 2, '#f3e3a8'); tx(g, 'MATÉ', 0, s * .15, s * .1, '#5a3412', {sw: 0, mw: w * .9}); }
  else { rr(g, -w / 2, s * .08, w, s * .2, 2, '#f4efe2'); for (let i = 0; i < 6; i++) circ(g, -w * .3 + (i % 3) * w * .3, s * (.14 + Math.floor(i / 3) * .08), s * .018, '#4cab58'); }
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
    const msg = fin > 100 ? 'Ça déborde !' : d <= 1.5 ? 'PILE AU TRAIT !' : d <= 5 ? (k === 'peche' ? 'Bien tirée !' : 'Bien servi !') : fin < ln ? 'Pas assez…' : k === 'perrier' ? 'Trop plein !' : 'Trop de mousse !';
    S.say = fin > 100 ? 'Eh, ça coule partout !' : d <= 1.5 ? (k === 'peche' ? 'Ah, la pinte pêche parfaite !' : k === 'mate' ? 'Parfait, merci chef !' : 'Nickel, avec la tranche !') : d <= 5 ? 'Merci, nickel.' : fin < ln ? 'Tu radines ?' : k === 'mate' ? 'Ça mousse de partout !' : k === 'perrier' ? 'Tu l’as rempli à ras !' : 'C’est que de la mousse !';
    ban.show(msg, fin > 100 || d > 10 ? MBAD : d <= 1.5 ? MGOLD : MGOOD, fin > 100 ? 'raté' : `${nf(d, 1)} % du trait`, 1.3);
    if (d <= 1.5 && fin <= 100) { L.snd('fanfare'); fx.burst(W / 2, GY() - H * .2, 24, ['#ffd84d', '#ffffff', '#7cf08a'], 220, .8, 260, 4); } else L.snd(fin > 100 ? 'splash' : d <= 5 ? 'ding' : 'quizKo');
    if (fin > 100) fx.burst(W / 2, GY() - H * TIR[k].h, 30, k === 'perrier' ? ['#e6f6ff', '#ffffff', '#bfe6f7'] : ['#ffe9a8', '#fffdf5', TIR_COL[k].liq[1]], 200, .9, 500, 4);
    L.vib(fin > 100 ? 80 : 25);
  }
  return {
    dur: 3 * (TIR_ARR + TIR_MAX + TIR_SET) + .5, hint: 'Maintiens pour verser, lâche avant le trait : la mousse monte encore',
    bar: t => S.ph === 'pour' && S.pourT < 0 ? 1 - (t - S.phT) / TIR_MAX : S.r >= 3 ? 0 : 1 - S.r / 3,
    init(w, h) { W = w; H = h; P = tirPlan(cfg.seed); S = {r: 0, ph: 'arr', phT: 0, pourT: -1, u: -1, lv: 0, os: 0, fin: 0, pens: [], say: ''}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode || S.ph !== 'pour' || S.pourT >= 0) return; S.pourT = t; L.snd('click'); L.vib(10); },
    up(x, y, t) { if (this.mode || S.ph !== 'pour' || S.pourT < 0 || S.u >= 0) return; release(t, t - S.pourT); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv' || S.r >= 3) return;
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
      if (S.ph === 'set' && t - S.phT >= TIR_SET) { S.r++; S.say = ''; if (S.r >= 3) { this.over = true; S.ph = 'end'; } else { S.ph = 'arr'; S.phT = t; S.lv = 0; S.os = 0; S.u = -1; S.pourT = -1; } }
    },
    draw(g, t) {
      const dt = 1 / 60, gy = GY(), r = Math.min(2, S.r), k = P.ks[r], who = P.who[r];
      bgLayer(g, W, H, BG, 'tir', g => { drawMauryBack(g, W, H, .46); drawMauryCabinet(g, W, H, H * .46, H * .79); drawMauryCounter(g, W, H, H * .79);
        // l'ardoise des prix
        rr(g, W * .68, H * .335, W * .29, H * .12, 6, '#22281f', '#8a5a32', 3); txf(g, 'LA CARTE', W * .825, H * .357, W * .032, '#f4f1e6', {w: 700});
        ['peche', 'mate', 'perrier'].forEach((k, i) => { txf(g, TIR[k].nm, W * .7, H * (.383 + i * .021), W * .026, '#f4f1e6', {a: 'left', mw: W * .19}); txf(g, TIR[k].pr, W * .955, H * (.383 + i * .021), W * .026, '#ffd98a', {a: 'right'}); });
        // la grille de l'égouttoir
        rr(g, W * .3, H * .755, W * .4, H * .025, 4, '#9aa1a9'); for (let i = 0; i < 12; i++) line(g, W * (.31 + i * .033), H * .758, W * (.31 + i * .033), H * .777, '#6b7178', 2);
      });
      // la colonne de la tireuse, la poignée qui bascule quand ça coule
      const pouring = S.ph === 'pour' && S.pourT >= 0 && S.u < 0, cx = W / 2, sy = H * .415, tap = k === 'peche';
      rr(g, cx - W * .05, H * .25, W * .1, H * .165, 8, vgrad(g, H * .25, H * .415, ['#e8ecef', '#9aa3ab', '#d9dee2']), '#6b7178', 2);
      circ(g, cx, H * .31, W * .035, '#7a1f1f'); tx(g, 'M', cx, H * .312, W * .04, MGOLD, {sw: 2});
      rr(g, cx - W * .015, sy - H * .005, W * .03, H * .045, 4, '#b8c0c7'); rr(g, cx - W * .022, sy + H * .035, W * .044, H * .012, 3, '#8a939b');
      g.save(); g.translate(cx, H * .25); g.rotate(!tap ? 0 : pouring ? .55 : S.ph === 'set' && t - S.phT < .2 ? .55 * (1 - (t - S.phT) / .2) : 0);
      rr(g, -W * .016, -H * .085, W * .032, H * .085, 6, vgrad(g, -H * .085, 0, ['#c0392b', '#7a1f1f'])); rr(g, -W * .022, -H * .1, W * .044, H * .025, 6, MGOLD); g.restore();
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
          line(g, W * 1.1, H * .17, bx0 + W * .02, by0 + H * .01, '#f4f1ea', W * .07); line(g, W * 1.1, H * .17, bx0 + W * .02, by0 + H * .01, 'rgba(0,0,0,.08)', W * .02);
          const [mx, my] = drawTirBottle(g, k, bx0, by0, bs, ang);
          circ(g, bx0 + W * .015, by0 + H * .015, W * .04, '#f1c9a5'); for (let i = 0; i < 3; i++) rr(g, bx0 - W * .03 + i * W * .02, by0 - H * .005 + i * H * .01, W * .045, H * .014, 5, '#e9bc94');
          if (pouring) { const ys = yOf(S.lv + foam); g.beginPath(); g.moveTo(mx, my); g.quadraticCurveTo(mx - W * .015, my + H * .02, gx, ys); g.strokeStyle = k === 'perrier' ? 'rgba(220,242,255,.85)' : C.liq[1]; g.lineWidth = 5; g.stroke(); fx.burst(gx, ys, 1, k === 'perrier' ? ['#ffffff', '#dff3ff'] : ['#fff8e0', '#ffe39a'], 70, .25, 200, 2.5); }
        }
        if (pouring && tap) { const ys = yOf(S.lv + foam); g.fillStyle = vgrad(g, sy + H * .045, ys, ['#ffd86b', '#f0a21b']); g.fillRect(cx - 3, sy + H * .045, 6, Math.max(0, ys - sy - H * .045)); fx.burst(cx, ys, 1, ['#fff8e0', '#ffe39a'], 60, .25, 200, 2.5); }
        if (S.ph === 'set' && S.fin > 100 && t - S.phT < 1.2) { const yt = yOf(100); g.fillStyle = 'rgba(255,248,225,.9)'; for (let i = 0; i < 3; i++) rr(g, gx + (i - 1) * W * .09 - 6, yt, 12, H * .05 * clamp01((t - S.phT) * 2), 6, '#fff6dc'); }
      }
      // le client et sa commande
      if (who && S.ph !== 'end') {
        const fxp = W * .13, fyp = H * .09; face(g, who, fxp, fyp, W * .075, 3);
        const say = S.say || (S.ph === 'arr' || S.ph === 'pour' ? TIR[k].ask : '');
        if (say) { rr(g, W * .25, H * .045, W * .5, H * .07, 14, 'rgba(255,253,245,.96)', PERSO[who] ? PERSO[who].c : '#888', 2.5); txf(g, say, W * .5, H * .08, W * .036, '#2a1c14', {w: 700, mw: W * .46}); }
        txf(g, who, fxp, fyp + W * .1, W * .028, '#fff', {w: 700});
      }
      // les trois verres de la partie, en haut à droite
      for (let i = 0; i < 3; i++) {                                   // les trois verres de la partie : un sous-bock chacun sur le comptoir
        const bx = W * (.75 + i * .09), byy = H * .79, p = S.pens[i];
        ell(g, bx, byy + 3, W * .042, H * .012, 'rgba(0,0,0,.35)'); ell(g, bx, byy, W * .042, H * .012, p === undefined ? '#e9dcc0' : p >= TIR_OVER ? '#c0392b' : p <= 15 ? '#e6b422' : p <= 50 ? '#2fb36a' : '#b08a5a');
        tx(g, p === undefined ? String(i + 1) : p >= TIR_OVER ? '✕' : p <= 15 ? '★' : nf(p / 10, 1), bx, byy - H * .028, W * (p === undefined || p >= TIR_OVER || p <= 15 ? .036 : .03), p === undefined ? 'rgba(255,255,255,.55)' : '#fff', {sw: 3});
      }
      if (S.ph === 'pour' && S.pourT < 0 && !this.mode) { const k2 = (t * 1.5) % 1; g.globalAlpha = .9 - k2 * .5; circ(g, W * .5, H * .89, W * .05 + k2 * W * .03, 'rgba(255,255,255,.35)'); g.globalAlpha = 1; tx(g, 'Maintiens le doigt', W * .5, H * .89, W * .045, '#fff'); txf(g, k === 'mate' ? 'attention, le maté mousse beaucoup !' : k === 'perrier' ? 'ça coule vite, presque pas de mousse' : 'à la tireuse, le sirop est déjà au fond', W * .5, H * .935, W * .03, 'rgba(255,255,255,.8)', {w: 700}); }
      fx.draw(g); ban.draw(g, W, H * .89, dt, W * .08); drawPops(g, dt);
    },
    value: () => { let s = 0; for (let i = 0; i < 3; i++) s += S.pens[i] === undefined ? TIR_OVER : S.pens[i]; return s; },
    live: () => S.pens.length, endT: () => plan ? plan.end : 0,
    scoreTxt: () => `${ic('beer-stein')} ${Math.min(3, S.pens.length)}/3`, endTxt: v => v === 0 ? 'Trois verres parfaits !' : `${nf(v / 10, 1)} % d’écart au total`,
    snap: t => [t, S.r, ['arr', 'pour', 'set', 'end'].indexOf(S.ph), S.phT, S.pourT, S.u, ...[0, 1, 2].map(i => S.pens[i] === undefined ? -1 : S.pens[i])],
    apply(a) {
      const [t, r, ph, phT, pourT, u, p0, p1, p2] = a, was = S.ph, wasR = S.r;
      S.r = Math.min(3, r); S.ph = ['arr', 'pour', 'set', 'end'][ph] || 'arr'; S.phT = phT; S.pourT = pourT; S.u = u;
      const k = P.ks[Math.min(2, S.r)];
      if (S.ph === 'pour' && pourT >= 0) S.lv = tirLv(k, t - pourT); else if (S.ph === 'set') { S.lv = tirLv(k, u); S.os = tirOs(k, u); S.fin = S.lv + S.os; } else { S.lv = 0; S.os = 0; }
      [p0, p1, p2].forEach((p, i) => { if (p >= 0) S.pens[i] = p; });
      if (S.ph === 'set' && (was !== 'set' || wasR !== S.r)) { const d = Math.abs(S.fin - P.line[S.r]); ban.show(S.fin > 100 ? 'Ça déborde !' : d <= 1.5 ? 'PILE AU TRAIT !' : `${nf(d, 1)} %`, S.fin > 100 ? MBAD : d <= 1.5 ? MGOLD : '#fff', null, 1.1); }
    },
    ai(v) {
      plan = tirBot(cfg, v); let e = 0; plan.forEach(p => { e += TIR_ARR + p.start + p.u + TIR_SET; }); plan.end = e;
    },
  };
}
PLACE_GAMES.tireuse = {
  name: 'La tireuse', rule: 'Trois commandes au comptoir du Café Maury : la pinte pêche de Reda (à la tireuse), le maté de Nathan et le Perrier tranche de Lucas V. (à la bouteille). Garde le doigt appuyé pour verser, lâche pour arrêter… mais la mousse monte encore après : beaucoup pour le maté, presque pas pour le Perrier. Le haut doit finir pile sur le trait rouge. Si ça déborde, le verre est raté. Le plus petit écart sur les trois verres gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 3 * TIR_OVER, 3 * TIR_OVER)), key: v => -v,
  fmt: v => v === 0 ? 'Parfait !' : nf(v / 10, 1) + ' % d’écart', sub: v => { const o = Math.floor(v / TIR_OVER); return o ? `${o} verre${o > 1 ? 's' : ''} débordé${o > 1 ? 's' : ''}` : 'sur les 3 verres'; },
  bot: () => { let s = 0; for (let i = 0; i < 3; i++) s += R() < .05 ? TIR_OVER : Math.min(150, Math.round(Math.abs(mgGauss()) * 32)); return s; },
  sim: (v, c, t) => { let e = 0; const end = tirBot(c, v).map(p => (e += TIR_ARR + p.start + p.u + TIR_SET)); const n = end.filter(x => x * 1000 <= t).length; return n >= 3 ? {fin: v} : {v: n}; },
  dur: (v, c) => { let e = 0; tirBot(c, v).forEach(p => { e += TIR_ARR + p.start + p.u + TIR_SET; }); return e * 1000 + 300; },
  viz: s => { const n = s.fin !== undefined ? 3 : s.v || 0; return `<span class="mv-txt">${ic('beer-stein')} ${n}/3</span>`; },
  scene: tireuseScene,
};

// ================================================================ 2. LA COURSE DE QUAD : du chemin des Tours jusqu'à la ligne d'arrivée
// Tape pour mettre les gaz (en alternant gauche / droite, ça pousse plus fort). Trois bosses : pendant le saut, LÂCHE les gaz
// pour une réception parfaite (sinon tu te plantes à l'atterrissage). La flaque de boue freine. Le plus rapide à l'arrivée ; le
// fantôme de Garo montre son temps.
const QD_D = 180, QD_MAX = 16, QD_GARO = 10.2, QD_JUMPS = [44, 92, 146], QD_JL = 9, QD_MUD = [112, 126];
const qdAir = x => QD_JUMPS.findIndex(j => x > j && x < j + QD_JL);
function qdH(x) {                                         // la hauteur du terrain (en m) : petites bosses, tremplins, sauts
  let h = Math.sin(x * .09) * .5 + Math.sin(x * .23 + 1) * .25;
  for (const j of QD_JUMPS) { if (x > j - 7 && x <= j) h += 2.2 * (x - j + 7) / 7; else if (x > j && x < j + QD_JL) { const u = (x - j) / QD_JL; h += 2.2 * (1 - u) + 3.2 * u * (1 - u) * 4 * .5; } }
  return h;
}
const qdGround = x => { let h = Math.sin(x * .09) * .5 + Math.sin(x * .23 + 1) * .25; for (const j of QD_JUMPS) if (x > j - 7 && x <= j) h += 2.2 * (x - j + 7) / 7; return h; };
const qdGhost = t => QD_D * Math.min(1, (t / QD_GARO) * (.45 + .55 * t / QD_GARO));
function quadScene(cfg, q) {
  let W, H, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const PX = () => W / 15, QX = () => W * .3, GY = () => H * .7;
  function land(t) {
    const bad = S.airBad; S.air = -1; S.airBad = false;
    if (bad) { S.v *= .5; ban.show('Mauvaise réception !', MBAD, 'il fallait lâcher les gaz', 1); L.snd('crash'); L.vib(90); fx.burst(QX(), GY(), 18, ['#8a6a48', '#b89a72', '#5a4430'], 180, .7, 400, 4); }
    else { S.v = Math.min(27, S.v * 1.15); ban.show('Réception parfaite !', MGOLD, '+15 % de vitesse', .9); L.snd('land'); L.vib(25); fx.burst(QX(), GY(), 10, ['#c9b08a', '#ffffff'], 140, .5, 300, 3); }
  }
  return {
    dur: QD_MAX + 1.4, hint: 'Tape vite (gauche-droite), et lâche les gaz pendant les sauts',
    bar: t => S.fin >= 0 ? 0 : Math.max(0, 1 - t / QD_MAX),
    init(w, h) { W = w; H = h; S = {x: 0, v: 0, fin: -1, air: -1, airBad: false, side: 0, taps: 0, last: -9, mud: 0}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.fin >= 0) return;
      const side = x < W / 2 ? 1 : 2; S.taps++; S.last = t;
      if (S.air >= 0) { S.airBad = true; return; }
      S.v += side !== S.side && S.side ? 1.75 : 1.3; S.side = side; S.tapSide = side; S.tapT = t; L.vib(6);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') { if (S.fin < 0) S.x = Math.min(QD_D, S.x + S.v * dt); return; }
      if (this.mode === 'ai') {
        if (plan && S.fin < 0) { const u = Math.min(1, t / plan.T), x = QD_D * u * (.45 + .55 * u); S.v = (x - S.x) / Math.max(dt, 1e-3); S.x = x; if (u >= 1) { S.fin = plan.T; this.overAt = t + 1.2; } }
        if (S.fin >= 0 && t >= this.overAt) this.over = true;
        return;
      }
      if (S.fin >= 0) { if (t - S.fin > 1.2) this.over = true; return; }
      const inMud = S.x > QD_MUD[0] && S.x < QD_MUD[1], air = qdAir(S.x);
      if (air < 0) S.v = Math.max(0, S.v - (.9 + .03 * S.v * S.v) * (inMud ? 2.6 : 1) * dt);
      if (air >= 0 && S.air < 0) { S.air = air; S.airBad = t - S.last < .08; }
      S.x += S.v * dt;
      if (S.air >= 0 && qdAir(S.x) < 0) land(t);
      if (inMud && Math.random() < .5) fx.burst(QX() - W * .06, GY() - 4, 1, ['#5a3e22', '#7a5530'], 120, .5, 500, 3.5, 60);
      else if (air < 0 && S.v > 3 && Math.random() < .4) fx.burst(QX() - W * .08, GY() - 2, 1, ['#d9c39a', '#c2a676'], 60, .6, -20, 4);
      if (S.x >= QD_D) { S.x = QD_D; S.fin = t; const garo = t < QD_GARO; ban.show(garo ? 'Tu bats Garo !' : 'Arrivé !', garo ? MGOLD : '#fff', `${nf(t, 2)} s`, 1.2); L.snd(garo ? 'fanfare' : 'whistle'); fx.burst(QX(), GY() - H * .1, 26, ['#ffd84d', '#ffffff', '#ff7a1a'], 240, .9, 300, 4); }
      if (t >= QD_MAX && S.fin < 0) { S.fin = t; S.dnf = true; ban.show('Temps écoulé !', MBAD, `à ${Math.round(QD_D - S.x)} m de l’arrivée`, 1.2); }
    },
    draw(g, t) {
      const dt = 1 / 60, px = PX(), cam = S.x, gy = GY(), X = x => QX() + (x - cam) * px, Y = x => gy - qdGround(x) * px * .55;
      // le ciel de fin d'après-midi, les collines, les tours de Saint-Laurent au loin
      bgLayer(g, W, H, BG, 'quadsky', g => {
        g.fillStyle = vgrad(g, 0, H * .6, ['#6fbbe8', '#a9d8ef', '#ffe2ad']); g.fillRect(0, 0, W, H);
        circ(g, W * .78, H * .14, W * .07, '#fff3c4'); const gl = g.createRadialGradient(W * .78, H * .14, W * .07, W * .78, H * .14, W * .3); gl.addColorStop(0, 'rgba(255,240,190,.5)'); gl.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H * .5);
      });
      const par = (k, cb) => { const off = -(cam * px * k) % W; for (const o of [off, off + W]) cb(o); };
      par(.06, o => {
        g.fillStyle = '#8fb87a'; g.beginPath(); g.moveTo(o, H * .5); for (let i = 0; i <= 12; i++) g.lineTo(o + W * i / 12, H * (.4 - Math.sin(i / 12 * Math.PI * 4) * .04 - (i % 3) * .01)); g.lineTo(o + W, H * .6); g.lineTo(o, H * .6); g.closePath(); g.fill();
        const tx0 = o + W * .62; for (const dx of [0, W * .07]) { rr(g, tx0 + dx, H * .3, W * .035, H * .09, 2, '#7d8a86'); g.beginPath(); g.moveTo(tx0 + dx - 2, H * .3); g.lineTo(tx0 + dx + W * .0175, H * .27); g.lineTo(tx0 + dx + W * .037, H * .3); g.fillStyle = '#6a7470'; g.fill(); }
      });
      { const sp = W / 8, sc = cam * px * .3, i0 = Math.floor(sc / sp) - 1;            // la forêt : des arbres placés « dans le monde », sans couture
        g.fillStyle = '#4c7f3c'; g.fillRect(0, H * .5, W, H * .2);
        for (let i = i0; i < i0 + 11; i++) { const x = i * sp - sc + ((i * 37) % 11), k = ((i % 7) + 7) % 7, r = W * (.05 + (k % 3) * .015); circ(g, x, H * .5, r, k % 2 ? '#3f7a3a' : '#4f8a42'); circ(g, x + r * .6, H * .49, r * .8, '#5a9a4a'); } }
      // le terrain : terre battue, herbe, tremplins, boue, bornes, arrivée
      const x0 = cam - QX() / px - 2, x1 = cam + (W - QX()) / px + 2;
      g.beginPath(); g.moveTo(X(x0), H); for (let x = x0; x <= x1; x += .5) g.lineTo(X(x), Y(x)); g.lineTo(X(x1), H); g.closePath(); g.fillStyle = vgrad(g, gy - H * .1, H, ['#b48a5a', '#8e6a42', '#6a4e30']); g.fill();
      g.beginPath(); for (let x = x0; x <= x1; x += .5) g[x === x0 ? 'moveTo' : 'lineTo'](X(x), Y(x)); g.strokeStyle = '#6fa04a'; g.lineWidth = 5; g.stroke();
      for (let x = Math.ceil(x0 / 3) * 3; x < x1; x += 3) line(g, X(x), Y(x) + 10, X(x) + px * 1.2, Y(x + 1.2) + 12, 'rgba(60,40,20,.25)', 2);
      for (const j of QD_JUMPS) if (j > x0 - 10 && j - 7 < x1) { g.beginPath(); g.moveTo(X(j - 7), Y(j - 7)); g.lineTo(X(j), Y(j)); g.lineTo(X(j), Y(j) + px * .9); g.lineTo(X(j - 7), Y(j - 7) + 2); g.closePath(); g.fillStyle = '#a0723e'; g.fill(); for (let k = 1; k < 7; k++) line(g, X(j - 7 + k), Y(j - 7 + k), X(j - 7 + k), Y(j - 7 + k) + 4, '#6b4a26', 2); g.beginPath(); g.moveTo(X(j - 7), Y(j - 7)); g.lineTo(X(j), Y(j)); g.strokeStyle = '#d4a463'; g.lineWidth = 3; g.stroke(); }
      if (QD_MUD[1] > x0 && QD_MUD[0] < x1) { ell(g, (X(QD_MUD[0]) + X(QD_MUD[1])) / 2, Y((QD_MUD[0] + QD_MUD[1]) / 2) + 3, (QD_MUD[1] - QD_MUD[0]) * px / 2, H * .018, '#5a3e22'); ell(g, (X(QD_MUD[0]) + X(QD_MUD[1])) / 2 - px, Y((QD_MUD[0] + QD_MUD[1]) / 2) + 1, (QD_MUD[1] - QD_MUD[0]) * px / 3, H * .006, 'rgba(255,255,255,.25)'); txf(g, 'BOUE', (X(QD_MUD[0]) + X(QD_MUD[1])) / 2, Y(QD_MUD[0]) - H * .05, W * .03, '#fff', {w: 700}); }
      for (let m = 20; m < QD_D; m += 20) if (m > x0 && m < x1) { line(g, X(m), Y(m), X(m), Y(m) - H * .05, '#f4f1e6', 3); rr(g, X(m) - W * .03, Y(m) - H * .07, W * .06, H * .025, 4, '#f4f1e6'); txf(g, m + ' m', X(m), Y(m) - H * .057, W * .026, '#333', {w: 700}); }
      if (QD_D > x0 && QD_D - 3 < x1) { const fxx = X(QD_D); for (const s of [-1, 1]) line(g, fxx + s * W * .02, Y(QD_D), fxx + s * W * .02, Y(QD_D) - H * .2, '#e8e8e8', 4); for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) g.fillStyle = (i + j) % 2 ? '#222' : '#fff', g.fillRect(fxx - W * .12 + i * W * .03, Y(QD_D) - H * .2 + j * H * .02, W * .03, H * .02); txf(g, 'ARRIVÉE', fxx, Y(QD_D) - H * .225, W * .04, '#fff', {w: 800}); }
      // le fantôme de Garo
      const gxg = X(qdGhost(t)); if (gxg > -W * .2 && gxg < W * 1.2) { g.globalAlpha = .35; const gh = qdH(qdGhost(t)); if (QUADIMG.complete && QUADIMG.naturalWidth) g.drawImage(QUADIMG, gxg - W * .1, gy - gh * px * .55 - W * .17, W * .2, W * .2 * QUADIMG.naturalHeight / QUADIMG.naturalWidth); g.globalAlpha = 1; txf(g, 'Garo', gxg, gy - gh * px * .55 - W * .2, W * .03, '#fff', {w: 700}); }
      // le quad et son pilote (casque de sa couleur)
      const hq = qdH(S.x), yq = gy - hq * px * .55, slope = Math.atan2(-(qdH(S.x + .6) - qdH(S.x - .6)) * px * .55, 1.2 * px), qw = W * .24, qh = qw * (QUADIMG.naturalHeight / QUADIMG.naturalWidth || .7);
      g.save(); g.translate(QX(), yq); g.rotate(qdAir(S.x) >= 0 ? slope * .6 - .08 : slope); if (qdAir(S.x) < 0 && S.v > 2) g.translate(0, Math.sin(t * 40) * 1.2);
      const col = pcol(q); rr(g, -qw * .12, -qh * 1.05, qw * .2, qh * .4, 6, shade(col, -.2)); circ(g, -qw * .02, -qh * 1.15, qw * .1, col); rr(g, qw * .0, -qh * 1.2, qw * .09, qh * .1, 3, '#1d2b3a');
      if (QUADIMG.complete && QUADIMG.naturalWidth) g.drawImage(QUADIMG, -qw / 2, -qh, qw, qh); else rr(g, -qw / 2, -qh, qw, qh, 8, '#c0392b');
      g.restore();
      if (qdAir(S.x) >= 0 && !this.mode) tx(g, S.airBad ? 'Trop tard…' : 'LÂCHE !', QX(), yq - H * .17, W * .06, S.airBad ? MBAD : MGOLD);
      // la petite carte de la course, le compteur de vitesse, les deux zones où taper
      rr(g, W * .06, H * .035, W * .88, H * .018, 6, 'rgba(0,0,0,.3)'); for (const j of QD_JUMPS) circ(g, W * (.06 + .88 * j / QD_D), H * .044, 3, '#d4a463');
      circ(g, W * (.06 + .88 * Math.min(1, qdGhost(t) / QD_D)), H * .044, W * .018, 'rgba(255,255,255,.55)'); circ(g, W * (.06 + .88 * S.x / QD_D), H * .044, W * .022, pcol(q));
      const kmh = Math.round(S.v * 3.6), gx0 = W * .16, gy0 = H * .9;
      g.beginPath(); g.arc(gx0, gy0, W * .1, Math.PI, 0); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = W * .025; g.stroke();
      g.beginPath(); g.arc(gx0, gy0, W * .1, Math.PI, Math.PI + Math.PI * Math.min(1, kmh / 95)); g.strokeStyle = kmh > 70 ? '#ff7a1a' : MGOLD; g.stroke();
      tx(g, String(kmh), gx0, gy0 - H * .015, W * .06, '#fff'); txf(g, 'km/h', gx0, gy0 + H * .018, W * .028, '#fff', {w: 700});
      if (!this.mode && S.fin < 0) for (const sd of [1, 2]) { const on = S.tapSide === sd && t - S.tapT < .12, x = W * (sd === 1 ? .5 : .8); rr(g, x - W * .12, H * .86, W * .24, H * .09, 16, on ? 'rgba(255,210,63,.75)' : 'rgba(255,255,255,.18)', 'rgba(255,255,255,.5)', 2); tx(g, 'GAZ', x, H * .905, W * .045, '#fff'); }
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .08); drawPops(g, dt);
    },
    value: () => S.fin >= 0 && !S.dnf ? Math.round(S.fin * 1000) : QD_MAX * 1000 + Math.round(Math.max(0, QD_D - S.x) * 10),
    live: () => Math.round(S.x), scoreTxt: () => `${ic('flag-checkered')} ${Math.round(S.x)} / ${QD_D} m`,
    endTxt: v => v < QD_MAX * 1000 ? `${nf(v / 1000, 2)} s${v < QD_GARO * 1000 ? ' · Garo battu !' : ''}` : 'Pas arrivé à temps',
    snap: t => [t, Math.round(S.x * 100) / 100, Math.round(S.v * 100) / 100, S.fin, S.dnf ? 1 : 0],
    apply(a) { const [, x, v, fin, dnf] = a; if (fin >= 0 && S.fin < 0) ban.show(dnf ? 'Temps écoulé !' : 'Arrivé !', dnf ? MBAD : MGOLD, null, 1); S.x = x; S.v = v; S.fin = fin; S.dnf = !!dnf; },
    ai(v) { plan = {T: Math.min(QD_MAX, v / 1000)}; },
    endT: () => plan ? plan.T + 1.2 : 0,
  };
}
PLACE_GAMES.quad = {
  name: 'Course de quad', rule: 'La course du quad de Garo : 180 mètres de chemin, trois bosses et une flaque de boue. Tape l’écran pour mettre les gaz : en alternant gauche et droite, ça pousse plus fort. Pendant un saut, LÂCHE les gaz : réception parfaite, +15 % de vitesse ; si tu tapes en l’air, tu te plantes à l’atterrissage. Le fantôme de Garo montre son temps : bats-le !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 3000, QD_MAX * 1000 + QD_D * 10, QD_MAX * 1000 + QD_D * 10)), key: v => -v,
  fmt: v => v < QD_MAX * 1000 ? nf(v / 1000, 2) + ' s' : 'Pas arrivé', sub: v => v < QD_GARO * 1000 ? 'plus rapide que Garo !' : v < QD_MAX * 1000 ? 'chrono à l’arrivée' : `à ${Math.round((v - QD_MAX * 1000) / 10)} m de l’arrivée`,
  bot: () => Math.round(Math.min(14800, Math.max(8200, (10.4 + mgGauss() * .8) * 1000))),
  sim: (v, c, t) => { const T = Math.min(QD_MAX * 1000, v); if (t >= T) return {fin: v}; const u = t / T; return {v: Math.round(QD_D * u * (.45 + .55 * u))}; },
  dur: v => Math.min(QD_MAX * 1000, v) + 1300,
  viz: s => lanePts(QUAD, s.fin !== undefined ? {fin: QD_D} : s, QD_D), scene: quadScene,
};

// ================================================================ 3. DÉGAINE ! : trois duels au soleil de midi, place du Mercadial
// Les deux cow-boys se font face, la main sur la pinte. Au signal « SANTÉ ! », dégaine le premier. Mais le crieur s'amuse :
// « SAUCISSE ! », « SAMEDI ! »… touche sur un faux signal et c'est le faux départ. Le temps total sur les trois duels compte.
const DG_IN = 1.5, DG_RES = 1.8, DG_SLOW = 1500, DG_FALSE = 900, DG_FAKE = ['SAUCISSE !', 'SAMEDI !', 'SALADE !', 'SANGRIA !', 'SALUT !', 'SAINT-CÉRÉ !', 'SARDINE !'];
function dgPlan(seed) {
  const r = mulberry((seed ^ 0x2d9a5c) >>> 0), who = Object.keys(PERSO).sort(() => r() - .5);
  return [0, 1, 2].map(i => {
    const delay = 1.7 + r() * 2.4, fakes = [];
    for (let f = 0; f < i; f++) fakes.push({t: .5 + (delay - 1.1) * (f + .5 + r() * .3) / i, w: DG_FAKE[Math.floor(r() * DG_FAKE.length)]});
    return {delay, fakes, riv: who[i], rivMs: Math.round(250 + r() * 170)};
  });
}
function dgSplit(cfg, v) {                                // les trois temps d'un bot qui fait pile « v » au total
  const r = seedR(cfg, 41); let nF = 0;
  for (let k = 0; k <= 3; k++) { const n = 3 - k, rest = v - k * DG_FALSE; if (n === 0 ? rest === 0 : rest >= n * 240 && rest <= n * 900) { nF = k; break; } }
  const fr = [0, 1, 2].sort(() => r() - .5).slice(0, nF); let rest = v - nF * DG_FALSE; const free = [0, 1, 2].filter(i => !fr.includes(i)), out = [0, 0, 0];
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
function degaineScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const me = () => (q && PERSO[q.n] ? q.n : 'Reda'), riv = r => { const n = P[r].riv; return n === me() ? P[(r + 1) % 3].riv === me() ? 'Lucas V.' : P[(r + 1) % 3].riv : n; };
  function shoot(t, ms, fs) {
    const R0 = P[S.r]; S.res[S.r] = fs ? -1 : ms; S.ph = 'res'; S.phT = t; S.shotT = t;
    const win = !fs && ms < R0.rivMs;
    if (fs) { ban.show('Faux départ !', MBAD, `+${DG_FALSE} ms`, 1.3); L.snd('buzz'); L.vib(120); }
    else if (ms >= DG_SLOW) { ban.show('Trop lent…', MBAD, `${riv(S.r)} a dégainé`, 1.3); L.snd('quizKo'); }
    else { ban.show(win ? 'Plus rapide !' : `${ms} ms`, win ? MGOLD : '#fff', win ? `${ms} ms · ${riv(S.r)} : ${R0.rivMs} ms` : `${riv(S.r)} était plus rapide (${R0.rivMs} ms)`, 1.5); L.snd(win ? 'bar' : 'thump'); if (win) fx.burst(W * .72, H * .48, 16, ['#ffd84d', '#fff8e0', '#f0a21b'], 200, .7, 400, 4); L.vib(win ? 30 : 15); }
    S.win = win;
  }
  return {
    dur: 3 * (DG_IN + 4.3 + DG_SLOW / 1000 + DG_RES) + .5, hint: 'Touche l’écran au signal « SANTÉ ! », pas avant',
    bar: t => 1 - Math.min(3, S.r) / 3,
    init(w, h) { W = w; H = h; P = dgPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, sigT: -1, res: [], win: false, shotT: -9}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.r >= 3) return;
      if (S.ph === 'wait') shoot(t, 0, true);
      else if (S.ph === 'sig') shoot(t, Math.round((t - S.sigT) * 1000), false);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv' || S.r >= 3) return;
      const R0 = P[S.r], u = t - S.phT;
      if (S.ph === 'in' && u >= DG_IN) { S.ph = 'wait'; S.phT = t; }
      else if (S.ph === 'wait') {
        if (this.mode === 'ai' && plan && plan[S.r] < 0 && u >= R0.delay * .6) shoot(t, 0, true);
        else if (u >= R0.delay) { S.ph = 'sig'; S.phT = t; S.sigT = t; L.snd('bell'); }
      } else if (S.ph === 'sig') {
        if (this.mode === 'ai' && plan && plan[S.r] >= 0 && u * 1000 >= plan[S.r]) shoot(t, plan[S.r], false);
        else if (u * 1000 >= DG_SLOW) shoot(t, DG_SLOW, false);
      } else if (S.ph === 'res' && u >= DG_RES) { S.r++; S.win = false; if (S.r >= 3) { S.ph = 'end'; this.over = true; } else { S.ph = 'in'; S.phT = t; S.sigT = -1; } }
    },
    draw(g, t) {
      const dt = 1 / 60, r = Math.min(2, S.r), R0 = P[r], u = t - S.phT;
      bgLayer(g, W, H, BG, 'dg', g => {
        // midi sur la place du Mercadial : ciel blanc de chaleur, maisons à colombages, la statue du brasseur, les pavés
        g.fillStyle = vgrad(g, 0, H * .5, ['#f7d98a', '#fbe8b8', '#fff4d8']); g.fillRect(0, 0, W, H * .5);
        circ(g, W * .5, H * .07, W * .09, '#fffbe8');
        const hs = [['#efe6d4', '#9a5d45'], ['#d6bb88', '#5d646f'], ['#c98a63', '#9a5d45'], ['#e8dcc6', '#8c5a43'], ['#d2c0a0', '#9a5d45']];
        hs.forEach(([wc, rc], i) => { const x = W * (-.04 + i * .22), w = W * .24, top = H * (.2 + (i % 2) * .04);
          rr(g, x, top, w, H * .3, 2, wc); g.beginPath(); g.moveTo(x - 4, top); g.lineTo(x + w / 2, top - H * .07); g.lineTo(x + w + 4, top); g.closePath(); g.fillStyle = rc; g.fill();
          for (let rw = 0; rw < 3; rw++) for (let c = 0; c < 2; c++) { rr(g, x + w * (.2 + c * .4), top + H * (.04 + rw * .08), w * .2, H * .05, 2, '#2b3846'); rr(g, x + w * (.12 + c * .4), top + H * (.04 + rw * .08), w * .07, H * .05, 1, '#f3f0ea'); rr(g, x + w * (.4 + c * .4), top + H * (.04 + rw * .08), w * .07, H * .05, 1, '#f3f0ea'); }
          if (i % 2 === 0) for (let k = 0; k < 4; k++) line(g, x + w * k / 3, top, x + w * k / 3, top + H * .3, '#4a3324', 2); });
        g.fillStyle = vgrad(g, H * .5, H, ['#d9cbb0', '#cbb998', '#b8a37f']); g.fillRect(0, H * .5, W, H * .5);
        for (let y = H * .52, k = 0; y < H; y += H * (.012 + k * .003), k++) line(g, 0, y, W, y, 'rgba(120,95,60,.25)', 1);
        for (let i = -10; i <= 10; i++) line(g, W / 2 + i * W * .05, H * .5, W / 2 + i * W * .2, H, 'rgba(120,95,60,.18)', 1);
        // la statue du brasseur et la fontaine, au fond
        rr(g, W * .45, H * .4, W * .1, H * .1, 3, '#e7decb'); rr(g, W * .43, H * .49, W * .14, H * .015, 2, '#cec3ad');
        g.fillStyle = '#6a5034'; rr(g, W * .485, H * .31, W * .03, H * .09, 4, '#6a5034'); circ(g, W * .5, H * .3, W * .018, '#6a5034'); line(g, W * .51, H * .33, W * .54, H * .27, '#6a5034', 4); rr(g, W * .53, H * .245, W * .035, H * .035, 3, '#8a6a3a');
        ell(g, W * .82, H * .5, W * .1, H * .02, '#cdbb98'); rr(g, W * .81, H * .41, W * .02, H * .09, 3, '#b3a07f'); ell(g, W * .82, H * .41, W * .03, H * .01, '#b3a07f');
      });
      // le crieur et sa pancarte : le vrai signal, ou un faux
      let word = null, real = false;
      if (S.ph === 'wait') { for (const f of R0.fakes) if (u >= f.t && u < f.t + .75) word = f.w; }
      if (S.ph === 'sig' || (S.ph === 'res' && S.sigT >= 0 && !S.res[r] !== -1)) { word = 'SANTÉ !'; real = true; }
      if (S.ph === 'res' && S.res[r] === -1) word = null;
      rr(g, W * .2, H * .09, W * .6, H * .1, 10, word ? (real ? '#c0392b' : '#7a4f2a') : '#5a3a20', '#2a1a0c', 3);
      line(g, W * .3, H * .04, W * .3, H * .09, '#2a1a0c', 3); line(g, W * .7, H * .04, W * .7, H * .09, '#2a1a0c', 3);
      if (word) { const k = real ? 1 + Math.max(0, .25 - (t - S.sigT)) : 1; g.save(); g.translate(W / 2, H * .14); g.scale(k, k); tx(g, word, 0, 0, W * .075, '#ffe066', {mw: W * .56}); g.restore(); }
      else tx(g, S.ph === 'in' ? `Duel ${r + 1} / 3` : S.ph === 'wait' ? 'Attends…' : '', W / 2, H * .14, W * .055, '#f4e3c0', {sw: 3});
      // les deux cow-boys
      const s = H * .36, py = H * .82, inK = S.ph === 'in' ? easeOut(u / DG_IN) : 1;
      const shotHit = S.ph === 'res' && S.res[r] !== undefined, mineWin = shotHit && S.win, fs = shotHit && S.res[r] === -1;
      drawCowboy(g, W * (.22 - (1 - inK) * .3), py, s, me(), 1, shotHit && !fs && S.res[r] < DG_SLOW ? 1 : shotHit && !mineWin ? 2 : 0, t);
      drawCowboy(g, W * (.78 + (1 - inK) * .3), py, s, riv(r), -1, shotHit && !mineWin ? 1 : shotHit ? 2 : 0, t);
      if (shotHit && mineWin && u < 1.2) { const k = clamp01(u / .8); emo(g, 'pinte', W * (.82 + k * .05), py - s * .3 + k * s * .3, s * .14); }
      // la boule d'herbe qui roule pendant l'attente
      if (S.ph === 'wait') { const k = (u * .22) % 1.4 - .2, x = W * k, y = py - s * .05 - Math.abs(Math.sin(u * 5)) * H * .03; g.save(); g.translate(x, y); g.rotate(u * 6); g.strokeStyle = '#a88a52'; g.lineWidth = 2; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(0, 0, W * .035, i, i + 2.4); g.stroke(); } g.restore(); }
      // les trois duels
      for (let i = 0; i < 3; i++) { const x = W * (.38 + i * .12), y = H * .23, v = S.res[i]; rr(g, x - W * .055, y - H * .018, W * .11, H * .036, 8, v === undefined ? 'rgba(0,0,0,.22)' : v === -1 || v >= DG_SLOW ? '#c0392b' : v < P[i].rivMs ? '#2fb36a' : '#8a6a3a'); txf(g, v === undefined ? `duel ${i + 1}` : v === -1 ? 'faux départ' : v >= DG_SLOW ? 'trop lent' : `${v} ms`, x, y, W * .028, '#fff', {w: 700}); }
      fx.draw(g); ban.draw(g, W, H * .38, dt, W * .085); drawPops(g, dt);
    },
    value: () => { let s = 0; for (let i = 0; i < 3; i++) { const v = S.res[i]; s += v === undefined ? DG_SLOW : v === -1 ? DG_FALSE : v; } return s; },
    live: () => S.res.length, scoreTxt: () => `${ic('crosshair')} duel ${Math.min(3, S.r + 1)}/3`,
    endTxt: v => `${v} ms au total`,
    snap: t => [t, S.r, ['in', 'wait', 'sig', 'res', 'end'].indexOf(S.ph), S.phT, S.sigT, S.win ? 1 : 0, ...[0, 1, 2].map(i => S.res[i] === undefined ? -2 : S.res[i])],
    apply(a) {
      const [, r, ph, phT, sigT, win, a0, a1, a2] = a, was = S.ph + S.r;
      S.r = r; S.ph = ['in', 'wait', 'sig', 'res', 'end'][ph] || 'in'; S.phT = phT; S.sigT = sigT; S.win = !!win; [a0, a1, a2].forEach((v, i) => { if (v !== -2) S.res[i] = v; });
      if (S.ph === 'res' && was !== S.ph + S.r) { const v = S.res[S.r]; ban.show(v === -1 ? 'Faux départ !' : `${v} ms`, v === -1 ? MBAD : S.win ? MGOLD : '#fff', null, 1.2); }
    },
    ai(v) { plan = dgSplit(cfg, v); },
    endT: () => { if (!plan) return 0; const P2 = dgPlan(cfg.seed); let e = 0; plan.forEach((p, i) => { e += DG_IN + (p < 0 ? P2[i].delay * .6 : P2[i].delay + p / 1000) + DG_RES; }); return e; },
  };
}
PLACE_GAMES.degaine = {
  name: 'Dégaine !', rule: 'Trois duels au soleil de midi, place du Mercadial. Les deux cow-boys se font face, la main sur la pinte. Au signal « SANTÉ ! », touche l’écran le plus vite possible pour dégainer. Mais le crieur s’amuse : « SAUCISSE ! », « SAMEDI ! »… Touche sur un faux signal ou trop tôt, c’est le faux départ (+0,9 s). Le plus petit temps total sur les trois duels gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 3 * DG_SLOW, 3 * DG_SLOW)), key: v => -v,
  fmt: v => v + ' ms', sub: (v, c) => { const f = dgSplit(c, v).filter(x => x < 0).length; return f ? `dont ${f} faux départ${f > 1 ? 's' : ''}` : 'sur les 3 duels'; },
  bot: () => { let s = 0; for (let i = 0; i < 3; i++) s += R() < .05 ? DG_FALSE : Math.round(Math.min(800, 290 + Math.abs(mgGauss()) * 90)); return s; },
  sim: (v, c, t) => { const P = dgPlan(c.seed), sp = dgSplit(c, v); let e = 0, n = 0; sp.forEach((p, i) => { e += DG_IN + (p < 0 ? P[i].delay * .6 : P[i].delay + p / 1000) + DG_RES; if (e * 1000 <= t) n++; }); return n >= 3 ? {fin: v} : {v: n}; },
  dur: (v, c) => { const P = dgPlan(c.seed); let e = 0; dgSplit(c, v).forEach((p, i) => { e += DG_IN + (p < 0 ? P[i].delay * .6 : P[i].delay + p / 1000) + DG_RES; }); return e * 1000 + 300; },
  viz: s => { const n = s.fin !== undefined ? 3 : s.v || 0; return `<span class="mv-txt">${ic('crosshair')} ${n}/3</span>`; },
  scene: degaineScene,
};
