// ================================================================ LE COUVENT (2) : « La nuit au couvent » (l'autre jeu du couvent : dans le couloir des cellules)
// Minuit au couvent de la Visitation. La bande est entrée avec des lampes torches, dans le long couloir des cellules…
// et les sœurs n'ont jamais vraiment quitté les lieux. Le doigt promène la lampe (le faisceau éclaire juste au-dessus du doigt,
// pour qu'on voie ce qu'on vise). Une nonne fantôme qu'on garde dans la lumière s'arrête, hurle et se dissout : plus elle était
// loin, plus ça rapporte (10 points, + jusqu'à 10 de bonus ; la Mère supérieure compte double et tient plus longtemps).
// Une nonne qui t'atteint souffle une de tes trois bougies : à la troisième, tu t'enfuis en courant (tu gardes tes points).
// Tout le monde joue la même nuit (même graine : mêmes nonnes, mêmes portes, mêmes pannes de lampe) et voit les lampes des autres.
const NU_DUR = 36, NU_NEED = [.5, .34, 1], NU_TV = [3.4, 1.8, 4.6], NU_ZN = .95, NU_ZE = 8.2;
const NU_DOORS = [1.55, 2.55, 3.55, 4.6, 5.65, 6.7];
function nunPlan(seed) {
  // elles arrivent de partout : des portes (et restent de leur côté), du plafond (en haut), du sol (en bas), et du fond du couloir
  // en filant sur un côté ; aucune ne passe tranquillement au milieu : une lampe immobile ne suffit pas
  const r = mulberry(seed), G = [];
  let tr = 3.6, b1 = false, b2 = false;
  while (tr < NU_DUR - 1.2) {
    let k;
    if (!b1 && tr > 16.5) { k = 2; b1 = true; }
    else if (!b2 && tr > NU_DUR - 5.3) { k = 2; b2 = true; }
    else k = G.length > 1 && r() < .26 + tr / 90 ? 1 : 0;
    let tv = k === 2 ? NU_TV[2] : k === 1 ? NU_TV[1] + r() * .35 : Math.max(2.3, NU_TV[0] + r() * .6 - tr * .03);
    tv = Math.min(tv, tr - .6);
    const side = r() < .5 ? -1 : 1, u = r(), o = k === 1 ? (u < .5 ? 3 : u < .75 ? 1 : 2) : u < .38 ? 0 : u < .6 ? 1 : u < .8 ? 2 : 3;
    let x0, y0, z0, x1, y1;
    if (o === 0) { z0 = NU_DOORS[Math.floor(r() * 4)]; x0 = side * 1.02; y0 = .85 + r() * .2; x1 = side * (.4 + r() * .3); y1 = .7 + r() * .5; }          // d'une porte, de son côté
    else if (o === 1) { z0 = 1.8 + r() * 2.6; x0 = (r() - .5) * 1.5; y0 = 2.05; x1 = (r() < .5 ? -1 : 1) * (.2 + r() * .45); y1 = 1.4 + r() * .25; }   // du plafond, en haut
    else if (o === 2) { z0 = 1.8 + r() * 2.6; x0 = (r() - .5) * 1.5; y0 = -.35; x1 = (r() < .5 ? -1 : 1) * (.2 + r() * .45); y1 = .32 + r() * .2; }   // du sol, en bas
    else { z0 = 6.2; x0 = side * (.25 + r() * .35); y0 = .95; x1 = side * (.42 + r() * .25); y1 = .45 + r() * .9; }                                    // du fond, en filant sur un côté
    G.push({k, o, a: tr - tv, r: tr, tv, need: NU_NEED[k], mul: k === 2 ? 2 : 1, x0, y0, z0, x1, y1, ph: r() * 6.28});
    tr += Math.max(.82, 1.25 - tr * .01 + r() * .45) + (k === 2 ? .55 : 0);       // au moins 0,82 s entre deux arrivées (les bots en ont besoin)
  }
  const flick = [10 + r() * 3, 20 + r() * 2.5, 28.5 + r() * 2].map(t => ({t, d: .62}));
  return {G, flick};
}
const nuBonus = p => Math.max(0, Math.min(10, Math.floor(11 * (1 - p))));
// une nonne fantôme : (x, y) le milieu du corps, s sa hauteur ; o = {a, lit (0..1), k (0 sœur, 1 pressée, 2 Mère supérieure), t, scream}
function nuNun(g, x, y, s, o) {
  const ink = DS.ink, k = o.k || 0, lit = o.lit || 0, t = o.t || 0, lw = Math.max(1.2, s * .012), boss = k === 2;
  g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.translate(x, y);
  if (k === 1) g.rotate(-.12);
  // l'aura
  const au = g.createRadialGradient(0, -s * .1, s * .05, 0, -s * .05, s * .8);
  au.addColorStop(0, boss ? 'rgba(255,140,140,.5)' : 'rgba(170,225,255,.5)'); au.addColorStop(1, 'rgba(170,225,255,0)');
  g.fillStyle = au; g.beginPath(); g.arc(0, -s * .05, s * .8, 0, Math.PI * 2); g.fill();
  const wv = Math.sin(t * 5 + (o.ph || 0));
  // la robe : elle s'évase et finit en volutes (pas de pieds, elle flotte)
  const robe = g.createLinearGradient(0, -s * .2, 0, s * .5);
  robe.addColorStop(0, lit > .5 ? '#4a5378' : '#2c3352'); robe.addColorStop(.75, lit > .5 ? '#3a4266' : '#222842'); robe.addColorStop(1, 'rgba(34,40,66,0)');
  g.beginPath(); g.moveTo(-s * .2, -s * .16);
  g.bezierCurveTo(-s * .3, s * .05, -s * .36, s * .25, -s * .4, s * .42);
  for (let i = 0; i < 4; i++) { const x0 = -s * .4 + i * s * .2, x1 = x0 + s * .2; g.quadraticCurveTo((x0 + x1) / 2, s * (.5 + (i % 2 ? .06 : -.03) + wv * .03), x1, s * (.42 + (i === 3 ? 0 : .02))); }
  g.bezierCurveTo(s * .36, s * .25, s * .3, s * .05, s * .2, -s * .16); g.closePath();
  g.fillStyle = robe; g.fill(); g.strokeStyle = hexA(ink, .8); g.lineWidth = lw; g.stroke();
  if (boss) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = lw * 1.4; g.beginPath(); g.moveTo(0, -s * .1); g.lineTo(0, s * .38); g.stroke(); }
  // les bras : les manches tendues vers toi, les mains pâles
  for (const sd of [-1, 1]) {
    const hx = sd * s * (.3 + wv * .015), hy = -s * (.02 + (sd > 0 ? .03 : 0)) + Math.sin(t * 3 + sd) * s * .02;
    g.beginPath(); g.moveTo(sd * s * .16, -s * .14); g.quadraticCurveTo(sd * s * .3, -s * .14, hx, hy - s * .04); g.lineTo(hx + sd * s * .01, hy + s * .05); g.quadraticCurveTo(sd * s * .24, -s * .02, sd * s * .16, -s * .0); g.closePath();
    g.fillStyle = lit > .5 ? '#40496e' : '#262c48'; g.fill(); g.strokeStyle = hexA(ink, .8); g.lineWidth = lw; g.stroke();
    g.beginPath(); g.ellipse(hx + sd * s * .03, hy + s * .005, s * .04, s * .03, sd * .4, 0, Math.PI * 2); g.fillStyle = '#dfe8f6'; g.fill(); g.stroke();
    for (let f = 0; f < 3; f++) line(g, hx + sd * s * (.05 + f * .012), hy - s * .01 + f * s * .012, hx + sd * s * (.09 + f * .01), hy + f * s * .016, '#dfe8f6', s * .014);
  }
  // la guimpe blanche sous le menton
  g.beginPath(); g.ellipse(0, -s * .17, s * .2, s * .09, 0, 0, Math.PI); g.lineTo(-s * .2, -s * .17); g.fillStyle = '#eef3fb'; g.fill(); g.strokeStyle = hexA(ink, .8); g.lineWidth = lw; g.stroke();
  if (boss) { g.fillStyle = '#ffd23f'; g.strokeStyle = ink; g.lineWidth = lw; g.beginPath(); g.rect(-s * .012, -s * .15, s * .024, s * .12); g.rect(-s * .042, -s * .12, s * .084, s * .022); g.fill(); g.stroke(); }
  // le voile noir
  g.beginPath(); g.moveTo(-s * .25, -s * .12);
  g.bezierCurveTo(-s * .3, -s * .4, -s * .2, -s * .58, 0, -s * .58); g.bezierCurveTo(s * .2, -s * .58, s * .3, -s * .4, s * .25, -s * .12);
  g.quadraticCurveTo(s * .18, -s * .2, s * .15, -s * .24); g.lineTo(-s * .15, -s * .24); g.quadraticCurveTo(-s * .18, -s * .2, -s * .25, -s * .12); g.closePath();
  g.fillStyle = vgrad(g, -s * .58, -s * .12, [boss ? '#2a2236' : '#1d2236', '#10131f']); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  // la cornette blanche qui encadre le visage
  g.beginPath(); g.ellipse(0, -s * .33, s * .155, s * .175, 0, 0, Math.PI * 2); g.fillStyle = '#f2f6fc'; g.fill(); g.strokeStyle = hexA(ink, .7); g.lineWidth = lw; g.stroke();
  // le visage, les yeux creux, la bouche qui hurle
  const scr = o.scream || lit;
  g.beginPath(); g.ellipse(0, -s * .32, s * .11, s * .135, 0, 0, Math.PI * 2); g.fillStyle = lit > .3 ? '#e9f0fb' : '#c6d2ea'; g.fill();
  const eyc = boss ? '#ff3b3b' : '#9ff3ff';
  for (const sd of [-1, 1]) {
    if (lit > .55) { g.strokeStyle = ink; g.lineWidth = s * .014; g.lineCap = 'round'; g.beginPath(); g.moveTo(sd * s * .025, -s * .36); g.lineTo(sd * s * .07, -s * .335); g.moveTo(sd * s * .025, -s * .335); g.lineTo(sd * s * .07, -s * .36); g.stroke(); }
    else { g.beginPath(); g.ellipse(sd * s * .048, -s * .345, s * .03, s * .045, 0, 0, Math.PI * 2); g.fillStyle = '#0b0d18'; g.fill();
      g.save(); g.shadowColor = eyc; g.shadowBlur = s * .05; circ(g, sd * s * .046, -s * .35, s * .012, eyc); g.restore(); }
  }
  g.beginPath(); g.ellipse(0, -s * .265, s * (.022 + scr * .018), s * (.03 + scr * .03), 0, 0, Math.PI * 2); g.fillStyle = '#14101f'; g.fill();
  // brûlée par la lumière : elle blanchit
  if (lit > 0) { g.globalCompositeOperation = 'lighter'; const w = g.createRadialGradient(0, -s * .2, 0, 0, -s * .1, s * .6); w.addColorStop(0, `rgba(255,250,225,${(.55 * lit).toFixed(3)})`); w.addColorStop(1, 'rgba(255,250,225,0)'); g.fillStyle = w; g.beginPath(); g.arc(0, -s * .1, s * .6, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = 'source-over'; }
  g.restore();
}
// une bougie (les trois « courages ») : allumée, ou soufflée avec son filet de fumée
function nuCandle(g, x, y, h, on, t, i) {
  const w = h * .34, ink = DS.ink;
  dsShadow(g, x, y + 1, w * 1.1, 3, .35);
  rrect(g, x - w / 2, y - h, w, h, w * .25); g.fillStyle = vgrad(g, y - h, y, ['#fff6dc', '#ead7a8']); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
  g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x - w * .3, y - h * .9, w * .14, h * .7);
  line(g, x, y - h, x, y - h - h * .14, '#3a3030', 1.6);
  if (on) {
    const fl = 1 + Math.sin(t * 17 + i * 2) * .08 + Math.sin(t * 7.3 + i) * .06, fy = y - h - h * .16;
    g.save(); g.shadowColor = '#ffb238'; g.shadowBlur = h * .6;
    g.beginPath(); g.moveTo(x, fy - h * .42 * fl); g.quadraticCurveTo(x + w * .55, fy - h * .08, x, fy + h * .04); g.quadraticCurveTo(x - w * .55, fy - h * .08, x, fy - h * .42 * fl); g.fillStyle = '#ffb238'; g.fill(); g.restore();
    g.beginPath(); g.moveTo(x, fy - h * .26 * fl); g.quadraticCurveTo(x + w * .28, fy - h * .05, x, fy + h * .02); g.quadraticCurveTo(x - w * .28, fy - h * .05, x, fy - h * .26 * fl); g.fillStyle = '#fff3b0'; g.fill();
  } else {
    g.strokeStyle = 'rgba(200,205,220,.55)'; g.lineWidth = 1.5; g.beginPath(); const fy = y - h - h * .16;
    for (let j = 0; j < 8; j++) { const yy = fy - j * h * .09, xx = x + Math.sin(t * 3 + j * .9 + i) * w * .25 * (j / 8); j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke();
  }
}
function nunScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, rivals = [], shake = 0, pp = [], dark = null, dk = null, this_ = null, f, vy, BR, motes = [], nl = null, nlx = null, mk = null, mkx = null;
  const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const pr = (X, Y, z) => [W / 2 + X * f / z, vy + (.95 - Y) * f / z];
  const pop = (x, y, txt, col, big) => pp.push({x, y, txt, col, big, t: 0});
  // où est une nonne (son milieu à l'écran, sa taille) selon où elle en est
  function gpos(G, p, t) {
    const z = lerp(G.z0, NU_ZN, p), k = Math.min(1, p / (G.o === 3 ? .5 : .3)), e = k * k * (3 - 2 * k);
    const X = lerp(G.x0, G.x1, e), Y = lerp(G.y0, G.y1, e) + Math.sin(t * 2.1 + G.ph) * .05;
    const [x, y] = pr(X + Math.sin(t * 1.3 + G.ph) * .12 * Math.min(1, p * 3), Y, z);
    return {x, y, s: (G.k === 2 ? 1.42 : G.k === 1 ? 1.1 : 1.25) * f / z, z};
  }
  const lampAt = t => { for (const F of P.flick) { if (t >= F.t && t < F.t + F.d) return ((t - F.t) * 13) % 1 < .22 ? .55 : .04; if (t >= F.t - .4 && t < F.t) return ((t - F.t) * 21) % 1 < .3 ? .7 : 1; } return 1; };
  const inFlick = t => P.flick.some(F => t >= F.t && t < F.t + F.d);
  function banish(i, t) {
    const G = P.G[i], st = S.g[i], p = Math.max(0, (t - G.a - st.fz) / G.tv), b = nuBonus(p), pts = G.mul * (10 + b);
    st.st = 2; st.tB = t; st.b = b; S.tot += pts; S.nb++; S.ban.push(i);
    if (!S.ghost) {
      const o = gpos(G, p, t);
      fx.burst(o.x, o.y - o.s * .1, 26, {kind: 'puff', cols: ['rgba(210,240,255,.9)', 'rgba(255,255,255,.95)'], sp: 160, life: .9, grav: -60, sz: Math.max(5, o.s * .05)});
      fx.burst(o.x, o.y - o.s * .2, 14, {kind: 'star', cols: [DS.gold, '#fff', '#bdf1ff'], sp: 220, life: .7, grav: 120, sz: 5});
      fx.ring(o.x, o.y - o.s * .1, '#bdf1ff', o.s * .55, .5, 4);
      if (G.k === 2) { ban.show('Mère supérieure chassée !', DS.gold, `+${pts}`, 1.5); shake = .6; }
      else pop(o.x, o.y - o.s * .55, b >= 8 ? `De loin ! +${pts}` : `+${pts}`, b >= 8 ? DS.gold : '#fff', b >= 8);
      if (!this_.mode) { L.snd('ding', Math.min(7, b)); L.snd('pop'); L.vib(20); }
    }
    this_.urgent = true;
  }
  function reach(i, t) {
    const st = S.g[i]; st.st = 3; st.tR = t; S.fr++;
    if (!S.ghost) { S.scare = {t0: t, k: P.G[i].k}; shake = 1.2; const cx = W * .07 + (S.fr - 1) * W * .07; fx.puff(cx, H * .055, 6, 'rgba(210,214,226,.85)', 5);
      if (!this_.mode) { L.snd('boom'); L.snd('crash'); L.vib([60, 40, 90]); } }
    if (S.fr >= 3 && !S.end) { S.end = t; S.fled = true; if (!S.ghost && !this_.mode) { ban.show('Tu t’enfuis en courant !', DS.bad, `${S.tot} points`, 2); L.snd('dun'); } }
    this_.urgent = true;
  }
  // le bot : la lampe va vers la nonne qu'il chasse (ou celle qu'il va chasser), sinon elle traîne dans le couloir
  function aiAim(t) {
    let best = -1, bs = -1, nx = -1, ns = 1e9;
    for (let i = 0; i < P.G.length; i++) { const w = plan && plan[i], st = S.g[i]; if (!w || st.st !== 1) continue; if (t >= w.s) { if (w.s > bs) { bs = w.s; best = i; } } else if (w.s < ns) { ns = w.s; nx = i; } }
    const j = best >= 0 ? best : nx;
    if (j >= 0) { const G = P.G[j], st = S.g[j], o = gpos(G, Math.max(0, (t - G.a - st.fz) / G.tv), t); return [o.x, o.y - o.s * .1]; }
    return [W / 2 + Math.sin(t * .7 + (cfg.seed % 7)) * W * .22, H * .46 + Math.sin(t * 1.1) * H * .06];
  }
  function paintBg(g) {
    const ink = DS.ink, zE = NU_ZE, zN = .35;
    g.fillStyle = '#20242c'; g.fillRect(0, 0, W, H);
    const C = (X, Y, z) => pr(X, Y, z);
    const quad = (a, b, c, d, fill, stroke, lw) => { g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 1.5; g.stroke(); } };
    // le plafond, le sol, les murs
    const [ex0, ey0] = C(-1, 1.9, zE), [ex1, ey1] = C(1, 0, zE);
    quad(C(-1, 1.9, zN), C(1, 1.9, zN), C(1, 1.9, zE), C(-1, 1.9, zE), vgrad(g, 0, ey0, ['#cfd3da', '#b9bec7', '#a3a9b4']));
    quad(C(-1, 0, zN), C(1, 0, zN), C(1, 0, zE), C(-1, 0, zE), vgrad(g, ey1, H, ['#6f7378', '#8a8d90', '#a3a4a4']));
    for (const sd of [-1, 1]) {
      const wg = g.createLinearGradient(W / 2 + sd * W * .5, 0, (ex0 + ex1) / 2, 0); wg.addColorStop(0, '#f1f0ea'); wg.addColorStop(.7, '#d9d9d3'); wg.addColorStop(1, '#c4c5c2');
      quad(C(sd, 1.9, zN), C(sd, 1.9, zE), C(sd, 0, zE), C(sd, 0, zN), wg);
      quad(C(sd, .1, zN), C(sd, .1, zE), C(sd, 0, zE), C(sd, 0, zN), '#8b8378');                            // la plinthe
      quad(C(sd, 1.9, zN), C(sd, 1.9, zE), C(sd, 1.8, zE), C(sd, 1.8, zN), 'rgba(0,0,0,.06)');           // la corniche
      line(g, ...C(sd, 1.9, zN), ...C(sd, 1.9, zE), 'rgba(60,62,70,.35)', 1.5);
    }
    // le reflet de la fenêtre sur le sol, au milieu
    { const [a0, a1] = C(-.28, 0, zE), [b0, b1] = C(.28, 0, zE), [c0, c1] = C(.5, 0, 1.2), [d0, d1] = C(-.5, 0, 1.2), gr = g.createLinearGradient(0, a1, 0, c1);
      gr.addColorStop(0, 'rgba(235,242,255,.55)'); gr.addColorStop(1, 'rgba(235,242,255,0)'); quad([a0, a1], [b0, b1], [c0, c1], [d0, d1], gr); }
    // la marche de béton, les fissures
    quad(C(-1, 0, 2.15), C(1, 0, 2.15), C(1, 0, 2.3), C(-1, 0, 2.3), 'rgba(255,255,255,.18)');
    g.strokeStyle = 'rgba(40,40,44,.45)'; g.lineWidth = 1.3; g.beginPath();
    for (const [x0, z0, pts] of [[-.6, .9, [[-.35, 1.05], [-.4, 1.2], [-.2, 1.35]]], [.3, 1.3, [[.45, 1.5], [.4, 1.8]]], [-.1, 3.1, [[.05, 3.4], [-.05, 3.8]]]]) { g.moveTo(...C(x0, 0, z0)); for (const [x, z] of pts) g.lineTo(...C(x, 0, z)); }
    g.stroke();
    // le mur du fond et sa fenêtre (la nuit dehors, la lune)
    g.fillStyle = '#cdd1d6'; g.fillRect(ex0, ey0, ex1 - ex0, ey1 - ey0);
    { const [wx0, wy0] = C(-.42, 1.55, zE), [wx1, wy1] = C(.42, .42, zE);
      g.fillStyle = vgrad(g, wy0, wy1, ['#2b3f78', '#4c6aa8', '#8aa7d8']); g.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
      circ(g, wx0 + (wx1 - wx0) * .7, wy0 + (wy1 - wy0) * .25, (wx1 - wx0) * .09, '#f4f1dc');
      g.strokeStyle = '#e9ecf0'; g.lineWidth = Math.max(1.5, (wx1 - wx0) * .07); g.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
      line(g, (wx0 + wx1) / 2, wy0, (wx0 + wx1) / 2, wy1, '#e9ecf0', Math.max(1, (wx1 - wx0) * .05)); line(g, wx0, wy0 + (wy1 - wy0) * .38, wx1, wy0 + (wy1 - wy0) * .38, '#e9ecf0', Math.max(1, (wx1 - wx0) * .05)); }
    // les lampes du plafond (éteintes depuis longtemps)
    for (const z of [1.25, 2.4, 3.6, 4.8, 6, 7.2]) { const [x, y] = C(0, 1.9, z), rx = .13 * f / z; ell(g, x, y + rx * .12, rx * 1.1, rx * .36, 'rgba(0,0,0,.12)'); ell(g, x, y, rx, rx * .32, '#e7e9ec'); g.strokeStyle = 'rgba(40,42,50,.45)'; g.lineWidth = 1; g.stroke(); ell(g, x, y + rx * .06, rx * .55, rx * .16, '#c9ccd2'); }
    // les portes des cellules, en bois, de chaque côté
    const bil = (A, B, Cc, D, u, v) => [A[0] + (B[0] - A[0]) * u + (D[0] - A[0]) * v + (A[0] - B[0] + Cc[0] - D[0]) * u * v, A[1] + (B[1] - A[1]) * u + (D[1] - A[1]) * v + (A[1] - B[1] + Cc[1] - D[1]) * u * v];
    for (const sd of [-1, 1]) NU_DOORS.forEach((zc, di) => {
      const z0 = zc - .26 + (sd > 0 ? .18 : 0), z1 = z0 + .52, h = 1.32;
      quad(C(sd, 0, z0 - .05), C(sd, 0, z1 + .05), C(sd, h + .07, z1 + .05), C(sd, h + .07, z0 - .05), '#4a2f1d');
      const A = C(sd, h, z0), B = C(sd, h, z1), Cc = C(sd, 0, z1), D = C(sd, 0, z0);
      g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...Cc); g.lineTo(...D); g.closePath();
      const dg = g.createLinearGradient(A[0], 0, B[0], 0); dg.addColorStop(0, '#b7772f'); dg.addColorStop(1, '#8c541f'); g.fillStyle = dg; g.fill(); g.strokeStyle = 'rgba(28,27,58,.6)'; g.lineWidth = 1.2; g.stroke();
      for (const [v0, v1] of [[.08, .42], [.52, .92]]) { const a = bil(A, B, Cc, D, .2, v0), b = bil(A, B, Cc, D, .8, v0), c = bil(A, B, Cc, D, .8, v1), d = bil(A, B, Cc, D, .2, v1); quad(a, b, c, d, 'rgba(255,214,150,.16)', 'rgba(70,38,14,.45)', 1); }
      const hk = bil(A, B, Cc, D, sd < 0 ? .82 : .18, .55); circ(g, hk[0], hk[1], Math.max(1.2, .025 * f / zc), '#d9c38a');
    });
    // le tuyau le long du mur de gauche, le petit panneau de sortie rouge à droite
    { g.strokeStyle = '#9a9ea6'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(...C(-1, 1.62, .5)); g.lineTo(...C(-1, 1.15, 3.2)); g.lineTo(...C(-1, 1.15, zE)); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 1; g.stroke(); }
    { const A = C(1, 1.35, 5.25), B = C(1, 1.35, 5.45), Cc = C(1, 1.2, 5.45), D = C(1, 1.2, 5.25); quad(A, B, Cc, D, '#d8342e', 'rgba(28,27,58,.6)', 1); }
    dsGrain(g, W, H, .08);
  }
  return {
    dur: NU_DUR, skin: 'ds', hint: 'Dans le noir, on ne voit rien : balaie le couloir avec ta lampe, et garde les nonnes dans la lumière !',
    init(w, h) {
      W = w; H = h; this_ = this; f = W * .62; vy = H * .42; BR = Math.min(W, H) * .15; P = nunPlan(cfg.seed);
      S = {tot: 0, nb: 0, fr: 0, end: 0, fled: false, ban: [], g: P.G.map(() => ({st: 0, fz: 0, burn: 0, lit: 0, b: 0})), bx: W / 2, by: H * .72, tx: W / 2, ty: H * .72, ghost: !!this._ghost, scare: null, litAny: false};
      fx = mkFx2(); ban = dsBanner(); pp = []; if (!this._ghost) pops.length = 0; this._bump = dsBump();
      rivals = mpRivals(this, q, nunScene, cfg, W, H);
      motes = [...Array(26)].map((_, i) => ({u: (i * .618) % 1, v: (i * .37) % 1, s: .6 + (i % 5) * .3, ph: i * 1.7}));
      if (!this._ghost) { dark = document.createElement('canvas'); dark.width = Math.max(1, Math.round(W / 2)); dark.height = Math.max(1, Math.round(H / 2)); dk = dark.getContext('2d'); }
      if (!this._ghost && !this.mode) ban.show('Minuit au couvent…', '#5b4bc4', 'Chasse les nonnes avec ta lampe', 2.2);
    },
    down(x, y) { if (this.mode || S.end) return; S.tx = x; S.ty = Math.max(H * .08, y - H * .11); },
    move(x, y) { if (this.mode || S.end) return; S.tx = x; S.ty = Math.max(H * .08, y - H * .11); },
    step(dt, t) {                                               // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
      const lt = this._lt === undefined ? 0 : this._lt;
      if (this.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) this._step(1 / 30, tt);
      this._lt = t; this._step(dt, t);
    },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'ai') { const [ax, ay] = aiAim(t); S.tx = ax; S.ty = ay; }
      const kk = 1 - Math.exp(-dt * (this.mode === 'ai' ? 9 : 26)); S.bx += (S.tx - S.bx) * kk; S.by += (S.ty - S.by) * kk;
      if (S.end) { if (t - S.end > (S.fled ? 2.2 : 1.4)) this.over = true; return; }
      const tv = this.mode === 'tv', ai = this.mode === 'ai', dead = !ai && !tv && inFlick(t);
      S.litAny = false;
      for (let i = 0; i < P.G.length; i++) {
        const G = P.G[i], st = S.g[i];
        if (st.st === 0 && t >= G.a) { st.st = 1; if (!S.ghost && !this.mode) { L.snd('whoosh'); if (G.k === 2) ban.show('La Mère supérieure !', '#b8323a', 'Elle tient plus longtemps', 1.6); } }
        if (st.st !== 1) continue;
        let lit;
        if (ai) { const w = plan && plan[i]; lit = !!w && t >= w.s; }
        else if (dead) lit = false;
        else { const o = gpos(G, Math.max(0, (t - G.a - st.fz) / G.tv), t); lit = Math.hypot(S.bx - o.x, S.by - (o.y - o.s * .1)) < BR * .55 + o.s * .22; }
        if (lit) { if (!st.lit && !S.ghost && !this.mode) L.snd('ooh'); st.fz += dt; S.litAny = true; if (!tv) st.burn += dt; }
        else st.burn = Math.max(0, st.burn - dt * 1.6);
        st.lit = lit ? 1 : 0;
        if (!tv && st.burn >= G.need) { banish(i, t); continue; }
        if ((t - G.a - st.fz) / G.tv >= 1) { if (tv) st.st = 3; else reach(i, t); if (S.end) return; }
      }
      if (!tv && t >= NU_DUR - .05 && !S.end) { S.end = t; if (!S.ghost && !this.mode) { ban.show('Tu as tenu toute la nuit !', DS.gold, `${S.tot} points`, 1.6); L.snd('cheer'); } }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, lamp = this.mode ? 1 : lampAt(t);
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 9 * shake, (Math.random() - .5) * 7 * shake); shake = Math.max(0, shake - .04); }
      const bk = 'nun' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, paintBg);
      // les nonnes encore là, de la plus loin à la plus proche
      const vis = [];
      for (let i = 0; i < P.G.length; i++) { const G = P.G[i], st = S.g[i];
        if (st.st === 1) { const p = Math.max(0, Math.min(1, (t - G.a - st.fz) / G.tv)); vis.push({i, G, st, p, o: gpos(G, p, t)}); } }
      vis.sort((a, b) => b.o.z - a.o.z);
      // le noir : on n'y voit rien, sauf la fenêtre du fond (la lune), ma lampe, les lampes des autres et la lueur des fantômes
      const hb = 0.5, hole = (x, y, r, a, r0 = 0) => { const gr = dk.createRadialGradient(x * hb, y * hb, r0 * hb, x * hb, y * hb, r * hb); gr.addColorStop(0, `rgba(0,0,0,${a})`); gr.addColorStop(.55, `rgba(0,0,0,${a * .78})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); dk.fillStyle = gr; dk.beginPath(); dk.arc(x * hb, y * hb, r * hb, 0, Math.PI * 2); dk.fill(); };
      const hx = W / 2 + (S.bx - W / 2) * .3, hy = H * 1.02, rcol = [];
      if (dk) {
        dk.globalCompositeOperation = 'source-over'; dk.clearRect(0, 0, dark.width, dark.height); dk.fillStyle = 'rgba(3,6,18,.87)'; dk.fillRect(0, 0, dark.width, dark.height);
        dk.globalCompositeOperation = 'destination-out';
        const [mx, my] = pr(0, 1, NU_ZE); hole(mx, my, f * 1.6 / NU_ZE, .55); hole(W / 2, H * .62, W * .32, .12);
        for (const v of vis) if (v.st.lit) hole(v.o.x, v.o.y, v.o.s * .7, .35);      // une nonne dans le noir ne se voit pas : seule celle qu'on éclaire luit
        for (const R of rivals) { let bx, by; if (R.sc) { const st = R.sc.state(); bx = st.bx; by = st.by; } else if (R.a) { bx = R.a[3] / 1000 * W; by = R.a[4] / 1000 * H; } else continue; R.bx = bx; R.by = by; hole(bx, by, BR * .8, .5); rcol.push(R); }
        if (!S.end || !S.fled) {
          hole(S.bx, S.by, BR * 2.3, .28 * lamp); hole(S.bx, S.by, BR * 1.05, lamp, BR * .2);
          const ang = Math.atan2(S.by - hy, S.bx - hx), nx = -Math.sin(ang), ny = Math.cos(ang), wd = BR * .95;
          const cg = dk.createLinearGradient(hx * hb, hy * hb, S.bx * hb, S.by * hb); cg.addColorStop(0, `rgba(0,0,0,${.5 * lamp})`); cg.addColorStop(1, `rgba(0,0,0,${.18 * lamp})`);
          dk.fillStyle = cg; dk.beginPath(); dk.moveTo((hx + nx * 8) * hb, (hy + ny * 8) * hb); dk.lineTo((S.bx + nx * wd) * hb, (S.by + ny * wd) * hb); dk.lineTo((S.bx - nx * wd) * hb, (S.by - ny * wd) * hb); dk.lineTo((hx - nx * 8) * hb, (hy - ny * 8) * hb); dk.closePath(); dk.fill();
        }
        g.drawImage(dark, 0, 0, W, H);
        // la lumière chaude de ma lampe, la teinte des lampes des autres
        g.save(); g.globalCompositeOperation = 'lighter';
        if (!S.fled) { const wl = g.createRadialGradient(S.bx, S.by, 0, S.bx, S.by, BR * 1.1); wl.addColorStop(0, `rgba(255,226,160,${.2 * lamp})`); wl.addColorStop(1, 'rgba(255,226,160,0)'); g.fillStyle = wl; g.fillRect(S.bx - BR * 1.2, S.by - BR * 1.2, BR * 2.4, BR * 2.4); }
        for (const R of rcol) { const rl = g.createRadialGradient(R.bx, R.by, 0, R.bx, R.by, BR * .8); rl.addColorStop(0, hexA(R.col, .22)); rl.addColorStop(1, hexA(R.col, 0)); g.fillStyle = rl; g.fillRect(R.bx - BR, R.by - BR, BR * 2, BR * 2); }
        g.restore();
        // la poussière qui danse dans le faisceau
        if (lamp > .5 && !S.fled) for (const m of motes) { const a = m.u * 6.283 + t * .2 * m.s, rr = BR * .9 * Math.sqrt(m.v), x = S.bx + Math.cos(a) * rr + Math.sin(t * .9 + m.ph) * 6, y = S.by + Math.sin(a) * rr + ((t * 9 * m.s + m.ph * 10) % 30) - 15;
          circ(g, x, y, m.s, `rgba(255,244,215,${(.35 * lamp * (1 - Math.sqrt(m.v) * .6)).toFixed(3)})`); }
      }
      // les autres : un petit portrait au bord de leur lumière (sous les nonnes, pour ne pas les cacher)
      for (const R of rcol) { g.beginPath(); g.arc(R.bx, R.by, BR * .62, 0, Math.PI * 2); g.strokeStyle = hexA(R.col, .45); g.lineWidth = 2; g.stroke(); dsPortrait(g, R.nm || R.n, R.bx + BR * .45, R.by + BR * .45, Math.min(W, H) * .022, {col: R.col}); }
      // les nonnes : invisibles dans le noir ; on ne les voit que dans le faisceau de sa lampe (là où elle éclaire)
      if (vis.length && !S.ghost) {
        const k2 = dsK(g), cw = Math.max(1, Math.round(W * k2)), chh = Math.max(1, Math.round(H * k2));
        if (!nl || nl.width !== cw || nl.height !== chh) { nl = document.createElement('canvas'); nl.width = cw; nl.height = chh; nlx = nl.getContext('2d'); mk = document.createElement('canvas'); mk.width = Math.max(1, Math.round(W / 2)); mk.height = Math.max(1, Math.round(H / 2)); mkx = mk.getContext('2d'); }
        nlx.setTransform(1, 0, 0, 1, 0, 0); nlx.globalCompositeOperation = 'source-over'; nlx.clearRect(0, 0, cw, chh); nlx.setTransform(k2, 0, 0, k2, 0, 0);
        for (const v of vis) { const {G, st, o} = v, burn = clamp01(st.burn / G.need), sh = st.lit ? Math.sin(t * 60) * o.s * .02 * (.4 + burn) : 0, ap = Math.min(1, (t - G.a) / .4);
          nuNun(nlx, o.x + sh, o.y, o.s * (st.lit ? 1 - burn * .08 : 1), {a: ap, lit: st.lit ? .4 + burn * .6 : 0, k: G.k, t: t + G.ph, ph: G.ph, scream: st.lit ? 1 : v.p > .7 ? .6 : 0}); }
        // le masque : le rond de la lampe et le cône du faisceau (rien quand la lampe a lâché, ou qu'on s'est enfui)
        const hb = .5; mkx.setTransform(1, 0, 0, 1, 0, 0); mkx.globalCompositeOperation = 'source-over'; mkx.clearRect(0, 0, mk.width, mk.height);
        if (!S.fled && lamp > .1) {
          const mg = mkx.createRadialGradient(S.bx * hb, S.by * hb, BR * .25 * hb, S.bx * hb, S.by * hb, BR * 1.2 * hb); mg.addColorStop(0, `rgba(0,0,0,${lamp})`); mg.addColorStop(.65, `rgba(0,0,0,${.8 * lamp})`); mg.addColorStop(1, 'rgba(0,0,0,0)'); mkx.fillStyle = mg; mkx.beginPath(); mkx.arc(S.bx * hb, S.by * hb, BR * 1.2 * hb, 0, Math.PI * 2); mkx.fill();
          const ang = Math.atan2(S.by - hy, S.bx - hx), nx = -Math.sin(ang), ny = Math.cos(ang), wd = BR * .9, cg = mkx.createLinearGradient(hx * hb, hy * hb, S.bx * hb, S.by * hb); cg.addColorStop(0, `rgba(0,0,0,${.3 * lamp})`); cg.addColorStop(1, `rgba(0,0,0,${.12 * lamp})`);
          mkx.fillStyle = cg; mkx.beginPath(); mkx.moveTo((hx + nx * 8) * hb, (hy + ny * 8) * hb); mkx.lineTo((S.bx + nx * wd) * hb, (S.by + ny * wd) * hb); mkx.lineTo((S.bx - nx * wd) * hb, (S.by - ny * wd) * hb); mkx.lineTo((hx - nx * 8) * hb, (hy - ny * 8) * hb); mkx.closePath(); mkx.fill();
        }
        nlx.setTransform(1, 0, 0, 1, 0, 0); nlx.globalCompositeOperation = 'destination-in'; nlx.drawImage(mk, 0, 0, cw, chh); nlx.globalCompositeOperation = 'source-over';
        g.drawImage(nl, 0, 0, W, H);
      }
      for (const v of vis) {
        const {G, st, o} = v, burn = clamp01(st.burn / G.need);
        if (st.burn > 0 && st.lit && !clean) { const r = Math.min(o.s * .62, W * .4); g.save(); g.lineCap = 'round'; g.strokeStyle = 'rgba(28,27,58,.6)'; g.lineWidth = 6; g.beginPath(); g.arc(o.x, o.y - o.s * .12, r, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = G.k === 2 ? '#ff7a7a' : DS.gold; g.lineWidth = 4; g.beginPath(); g.arc(o.x, o.y - o.s * .12, r, -Math.PI / 2, -Math.PI / 2 + burn * Math.PI * 2); g.stroke(); g.restore(); }
        if (!st.lit && v.p > .62 && !clean) { const k = (v.p - .62) / .38; g.save(); g.globalAlpha = .55 * k * (.6 + .4 * Math.sin(t * 9)); const rv = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .7); rv.addColorStop(0, 'rgba(180,20,30,0)'); rv.addColorStop(1, 'rgba(180,20,30,.55)'); g.fillStyle = rv; g.fillRect(0, 0, W, H); g.restore(); }
      }
      // ma main et la lampe torche, qui suit le faisceau
      if (!S.fled && !S.ghost) {
        const ang = Math.atan2(S.by - hy, S.bx - hx) + Math.PI / 2, Ls = H * .2;
        g.save(); g.translate(hx, hy); g.rotate(ang);
        rrect(g, -W * .07, -H * .02, W * .14, H * .12, 10); g.fillStyle = mcol; g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.stroke();
        rrect(g, -W * .028, -Ls, W * .056, Ls * .78, 5); g.fillStyle = vgrad(g, -Ls, 0, ['#4b5563', '#2c3340']); g.fill(); g.stroke();
        rrect(g, -W * .04, -Ls - H * .03, W * .08, H * .045, 6); g.fillStyle = '#9aa3b0'; g.fill(); g.stroke();
        ell(g, 0, -Ls - H * .03, W * .036, H * .008, lamp > .5 ? '#fff6d0' : '#59606b');
        g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-W * .02, -Ls * .95, W * .01, Ls * .65);
        rrect(g, -W * .045, -Ls * .52, W * .09, H * .07, 12); g.fillStyle = '#e9b48c'; g.fill(); g.stroke();
        for (let j = 0; j < 3; j++) line(g, -W * .03, -Ls * .52 + H * (.016 + j * .017), W * .03, -Ls * .52 + H * (.016 + j * .017), 'rgba(28,27,58,.35)', 1.2);
        g.restore();
      }
      g.restore();
      // la frayeur : la nonne te fonce dessus
      if (S.scare && !S.ghost) { const k = (t - S.scare.t0) / .55;
        if (k >= 0 && k < 1) { g.save(); g.globalAlpha = k < .15 ? k / .15 : 1 - (k - .15) / .85; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, 0, W, H);
          nuNun(g, W / 2, H * (.62 + k * .1), H * (1.1 + k * .7), {k: S.scare.k, t, scream: 1}); g.restore();
          if (!clean) dsText(g, 'BOUH !', W / 2, H * .2, W * .16 * (1 + Math.sin(k * Math.PI) * .2), '#fff', {out: '#b8323a', ow: 6}); } }
      if (S.fled && !S.ghost) { g.fillStyle = `rgba(3,6,18,${Math.min(.6, (t - S.end) * .5).toFixed(3)})`; g.fillRect(0, 0, W, H); }
      // les bougies (mes trois « courages »), le score, les autres
      for (let i = 0; i < 3; i++) nuCandle(g, W * .07 + i * W * .07, H * .075, H * .042, i >= S.fr, t, i);
      if (!clean) {
        dsPill(g, W * .955, H * .045, H * .044, `${S.tot} pt${S.tot > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.tot, t) : 1});
        const rows = [{n: me, col: mcol, tot: S.tot, fr: S.fr, me: true}, ...rivals.map(R => ({n: R.n, nm: R.nm, col: R.col, tot: R.sc ? R.sc.state().tot : R.a ? R.a[1] : 0, fr: R.sc ? R.sc.state().fr : R.a ? R.a[2] : 0}))].sort((a, b) => b.tot - a.tot);
        if (rows.length > 1) { const per = Math.min(5, rows.length), cw = W * .92 / per;
          rows.forEach((r2, i) => { const x = W * .04 + (i % per) * cw + cw / 2, y = H * .125 + Math.floor(i / per) * H * .05, pr2 = Math.min(W, H) * .022;
            g.globalAlpha = r2.fr >= 3 ? .5 : 1; dsPortrait(g, r2.nm || r2.n, x - cw * .2, y, pr2, {col: r2.col}); dsText(g, String(r2.tot), x + cw * .12, y + 1, pr2 * 1.15, r2.me ? DS.gold : '#fff', {out: ink, ow: 3, sh: false}); g.globalAlpha = 1; }); }
        const first = !this.mode && !S.end && !S.nb;
        if (first && t < 4.6 && t > 2.2) dsPill(g, W / 2, H * .9, H * .038, 'Balaie le noir avec ta lampe !', {fill: DS.paper});
        else if (first && vis.some(v => v.st.lit)) dsPill(g, W / 2, H * .9, H * .038, 'Garde-la dans la lumière !', {fill: DS.paper}); else if (first && vis.length) dsPill(g, W / 2, H * .9, H * .038, 'Elles sont là, quelque part… cherche !', {fill: DS.paper});
        if (!this.mode && !S.end && lamp < 1) dsPill(g, W / 2, H * .2, H * .036, 'Ta lampe faiblit !', {fill: '#ffb4ac'});
      }
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, (p.big ? W * .06 : W * .055) * (p.t < .12 ? .6 + p.t / .12 * .4 : 1), p.col, {out: ink, ow: 4, sh: false}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .3, dt, W * .075);
    },
    value: () => S.tot,
    live: () => S.tot, scoreTxt: () => `${ic('ghost')} ${S.tot} pts`,
    endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, S.tot, S.fr, Math.round(S.bx / W * 1000), Math.round(S.by / H * 1000), ...S.ban],
    apply(a) {
      const [, tot, fr, bx, by] = a; S.tot = tot; S.tx = bx / 1000 * W; S.ty = by / 1000 * H;
      if (fr > S.fr) { S.fr = fr; S.scare = {t0: this._lt || 0, k: 0}; shake = 1; }
      for (const i of a.slice(5)) { const st = S.g[i]; if (st && st.st !== 2) { st.st = 2; S.nb++; S.ban.push(i); const G = P.G[i]; const o = gpos(G, Math.max(0, Math.min(1, ((this._lt || 0) - G.a - st.fz) / G.tv)), this._lt || 0); fx.burst(o.x, o.y, 18, {kind: 'puff', cols: ['rgba(210,240,255,.9)', '#fff'], sp: 140, life: .8, grav: -60, sz: 6}); } }
      if (fr >= 3) S.fled = true;
    },
    ai(v, salt = 1) {                                           // un bot : quelles nonnes il chasse, et quand, pour finir pile à v
      const r = seedR(cfg, 977 + salt), G = P.G, n = G.length, MX = G.reduce((s, x) => s + x.mul * 20, 0) + 1;
      const A = [...Array(n + 1)].map(() => [0, 1, 2].map(() => new Uint8Array(MX))); A[0][0][0] = 1;
      for (let i = 0; i < n; i++) for (let m = 0; m < 3; m++) { const src = A[i][m];
        for (let s = 0; s < MX; s++) { if (!src[s]) continue; for (let b = 0; b <= 10; b++) { const s2 = s + G[i].mul * (10 + b); if (s2 < MX) A[i + 1][m][s2] = 1; } if (m < 2) A[i + 1][m + 1][s] = 1; } }
      const ends = (val) => { const o = []; for (let m = 0; m < 3; m++) if (val < MX && A[n][m][val]) o.push({i: n, m, flee: false}); for (let i = 0; i < n; i++) if (val < MX && A[i][2][val]) o.push({i, m: 2, flee: true}); return o; };
      let E = ends(v); if (!E.length) { for (let d = 1; d < MX && !E.length; d++) { E = ends(v - d >= 0 ? v - d : -1).concat(ends(v + d)); if (E.length) v = ends(v - d).length ? v - d : v + d; } }
      plan = {}; if (!E.length) return;
      const surv = E.filter(e => !e.flee), e = surv.length && r() < .8 ? surv[Math.floor(r() * surv.length)] : E[Math.floor(r() * E.length)];
      const ctr = 3 + r() * 6; let s = v, m = e.m;
      for (let j = e.i - 1; j >= 0; j--) {
        const opts = []; if (m >= 1 && A[j][m - 1][s]) opts.push({miss: true, w: .5});
        for (let b = 0; b <= 10; b++) { const val = G[j].mul * (10 + b); if (s - val >= 0 && A[j][m][s - val]) opts.push({b, w: Math.exp(-Math.pow((b - ctr) / 3, 2)) + .05}); }
        let tw = opts.reduce((x, o) => x + o.w, 0) * r(), o = opts[0]; for (const c of opts) { tw -= c.w; if (tw <= 0) { o = c; break; } }
        if (o.miss) m--; else { s -= G[j].mul * (10 + o.b); plan[j] = {b: o.b, s: G[j].a + (1 - (o.b + .65) / 11) * G[j].tv}; }
      }
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    near(t, pmin = 0) { let o = null, bp = pmin; for (let i = 0; i < P.G.length; i++) { const G = P.G[i], st = S.g[i]; if (st.st !== 1) continue; const p = Math.max(0, (t - G.a - st.fz) / G.tv); if (p > bp) { bp = p; o = gpos(G, p, t); } } return o && [o.x, o.y - o.s * .1]; },   // (tests, démo) la nonne la plus proche
    endT: () => NU_DUR,
  };
}
PLACE_GAMES.nuit = {
  name: 'La nuit au couvent', rule: 'Minuit au couvent de la Visitation : toute la bande entre avec des lampes torches dans le long couloir des cellules… et les sœurs n’ont jamais vraiment quitté les lieux. Dans le noir, on ne les voit pas : elles n’apparaissent que dans le faisceau de ta lampe. Glisse le doigt pour balayer le couloir (la lampe éclaire juste au-dessus de ton doigt). Garde une nonne dans la lumière : elle s’arrête, hurle et disparaît. 10 points par nonne, plus un bonus jusqu’à 10 si elle était encore loin. La Mère supérieure tient plus longtemps mais compte double. Quand l’écran rougit, l’une d’elles est tout près ! Ta lampe a des ratés, et si une nonne t’atteint, elle souffle une de tes trois bougies : à la troisième, tu t’enfuis en courant (tu gardes tes points).',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 700, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en une nuit',
  bot: c => { const P = nunPlan(c.seed), sk = .55 + R() * .4, acc = 3 + R() * 5; let v = 0, m = 0;
    for (const G of P.G) { const ph = sk * (G.k === 1 ? .82 : G.k === 2 ? .9 : 1); if (R() < ph) v += G.mul * (10 + Math.max(0, Math.min(10, Math.round(acc + (R() - .5) * 5)))); else if (++m >= 3) break; }
    return v; },
  sim: progSim(v => v, NU_DUR * 1000), dur: () => NU_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('ghost')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: nunScene,
};
