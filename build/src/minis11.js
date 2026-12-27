// ================================================================ LES JEUX « TOUS SUR LE MÊME ÉCRAN » (à la Mario Party)
// Tout le monde joue en même temps, et chacun voit les autres à côté de lui, en direct : la corde à sauter dans la cour du collège,
// la course en sac à la fête, les fléchettes du Dyonisos (une seule cible pour tous). Chaque téléphone joue SA partie, tirée de la même
// graine : mêmes passages de corde, mêmes balayages de cible. Le score se mesure sur place, sans attendre le réseau ; les autres ne
// sont qu'affichés (les bots rejoués pour de vrai, les joueurs en ligne d'après ce que leur téléphone publie) : zéro latence, zéro biais.

// ---------- les adversaires à l'écran
function mpRivals(self, q, mk, cfg, W, H, max = 8) {
  const out = [];
  const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx;   // (__thumbCtx : seulement pour fabriquer les vignettes de la salle d'arcade)
  if (self.mode || self._ghost || !CTX || (q && !mgMine(q))) return out;   // seulement dans MA partie (pas sur les mini-écrans des spectateurs)
  const gk = CTX.gk;
  CTX.list.map((e, ord) => ({e, ord})).filter(({e}) => e.rec || (e.q !== q && !(q && e.q.n === q.n))).slice(0, max).forEach(({e, ord}, i) => {
    const R = {n: e.rec ? 'Ton record' : e.q.n, nm: e.q.n, col: e.rec ? '#d9dee8' : pcol(e.q), rec: !!e.rec, gk, sc: null, a: null, at: 0, i, ord};
    if (e.q.bot && e.v !== undefined) { const sc = mk(cfg, e.q); sc.ghostly(); sc.init(W, H); sc.ai(e.v, i + 1); R.sc = sc; }
    out.push(R);
  });
  return out;
}
function mpLive(R) {                                          // la dernière nouvelle d'un joueur en ligne (null : rien de neuf)
  const Lv = typeof LIVE !== 'undefined' && LIVE[R.nm]; if (!Lv || Lv.k !== R.gk || !Lv.s || Lv === R.lastL) return null;
  R.lastL = Lv; R.at = Lv.at; const a = Lv.s.split(',').map(Number); return a.every(isFinite) ? a : null;
}
// un pote en dessin : son visage (sa photo) sur un petit corps à sa couleur. pose : stand, jump, fall, out, cheer
function mpKid(g, x, y, s, n, col, pose = 'stand', k = 0, alpha = 1) {
  g.save(); g.globalAlpha = alpha; g.translate(x, y);
  const ink = DS.ink, skin = '#f2c49e', dk = shade(col, -.3), lw = Math.max(1.5, s * .05); g.lineCap = 'round'; g.lineJoin = 'round';
  if (pose === 'fall') g.rotate(-.5 * Math.sin(Math.min(1, k) * Math.PI));
  if (pose === 'out') { g.translate(0, s * .55); }
  // les jambes et les baskets
  const tuck = pose === 'jump' ? .55 : 0, sit = pose === 'out';
  for (const sd of [-1, 1]) {
    g.beginPath();
    if (sit) { g.moveTo(sd * s * .16, -s * .62); g.lineTo(sd * s * .5, -s * .48); g.lineTo(sd * s * .55, -s * .05); }
    else { g.moveTo(sd * s * .16, -s * .62); g.quadraticCurveTo(sd * s * (.22 + tuck * .3), -s * (.32 + tuck * .1), sd * s * (.14 + tuck * .1), -s * tuck * .3); }
    g.strokeStyle = ink; g.lineWidth = s * .2 + lw * 2; g.stroke(); g.strokeStyle = '#34406a'; g.lineWidth = s * .2; g.stroke();
    const fx2 = sd * s * (sit ? .6 : .16 + tuck * .12), fy2 = -s * (sit ? .03 : tuck * .3); ell(g, fx2, fy2, s * .14 + lw, s * .075 + lw, ink); ell(g, fx2, fy2, s * .14, s * .075, '#fbfbf7');
  }
  // le corps
  rr(g, -s * .35, -s * 1.39, s * .7, s * .81, s * .21, col, ink, lw); rr(g, -s * .35, -s * .72, s * .7, s * .1, s * .04, dk, ink, lw * .8);
  g.save(); rrect(g, -s * .35, -s * 1.39, s * .7, s * .81, s * .21); g.clip(); g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(-s * .16, -s * 1.15, s * .11, s * .3, -.3, 0, 7); g.fill(); g.restore();
  // les bras
  const up = pose === 'jump' || pose === 'cheer', wav = pose === 'cheer' ? Math.sin(k * 14) * .25 : 0;
  for (const sd of [-1, 1]) {
    const ex = sd * s * (up ? .62 : .44), ey = up ? -s * (1.85 + wav * sd) : -s * .75, arm = () => { g.beginPath(); g.moveTo(sd * s * .3, -s * 1.25); g.quadraticCurveTo(sd * s * .55, -s * (up ? 1.45 : 1.05), ex, ey); };
    arm(); g.strokeStyle = ink; g.lineWidth = s * .17 + lw * 2; g.stroke(); arm(); g.strokeStyle = col; g.lineWidth = s * .17; g.stroke();
    circ(g, ex, ey, s * .1 + lw, ink); circ(g, ex, ey, s * .1, skin);
  }
  // la tête : la vraie photo, en portrait du kit
  dsPortrait(g, n, 0, -s * 1.74, s * .38, {col});
  if (pose === 'fall' || pose === 'out') for (let i = 0; i < 3; i++) { const a = k * 6 + i * 2.1; dsText(g, '✦', Math.cos(a) * s * .45, -s * 2.24 + Math.sin(a) * s * .12, s * .32, DS.gold, {out: ink, ow: 2, sh: false}); }
  g.restore();
}
const mpRank = n => n === 1 ? '1er' : n + 'e';

// ================================================================ 1. LA CORDE À SAUTER : la cour du collège Jean Lurçat
// Deux surveillants font tourner la grande corde, de plus en plus vite (et parfois en turbo, ou au ralenti pour piéger).
// Touche l'écran pour sauter quand elle passe sous tes pieds. Trois cœurs : à chaque fois qu'elle te fauche, tu en perds un.
const CD_DUR = 30, CD_AIR = .44, CD_LIVES = 3, CD_STUM = .5;
function cordePlan(seed) {
  const r = mulberry((seed ^ 0x51c0de) >>> 0), T = [], ev = [], t0 = 1.4; let p = 1.25, t = t0 + p / 2, k = 0, turbo = 0, slow = 0;
  while (t < CD_DUR - .2) {
    T.push(t);
    if (turbo > 0) turbo--; if (slow > 0) slow--;
    if (k > 6 && !turbo && !slow && r() < .1) { turbo = 3; ev.push({k: k + 1, kind: 'turbo'}); }
    else if (k > 9 && !turbo && !slow && r() < .07) { slow = 2; ev.push({k: k + 1, kind: 'slow'}); }
    p = Math.max(.58, p * (.966 + r() * .012));
    t += turbo ? p * .78 : slow ? p * 1.6 : p; k++;
  }
  return {T, ev, t0};
}
// la corde : angle θ (0 = sous les pieds, π = au-dessus des têtes)
function cdTheta(P, t) {
  const T = P.T; if (t < P.t0) return -Math.PI;
  if (t < T[0]) return -Math.PI + Math.PI * (t - P.t0) / (T[0] - P.t0);
  let k = 0; while (k + 1 < T.length && T[k + 1] <= t) k++;
  const d = k + 1 < T.length ? T[k + 1] - T[k] : (T[k] - T[k - 1] || 1);
  return 2 * Math.PI * (k + (t - T[k]) / d);
}
// le déroulé selon des décisions (passage par passage) : la même règle que la scène
function cordeRun(T, decide) {
  let hearts = CD_LIVES, cl = 0, stum = -1; const out = [];
  for (let k = 0; k < T.length && hearts > 0; k++) {
    if (T[k] < stum) { out.push(null); continue; }
    const d = decide(k, {cl, hearts}); out.push(d);
    if (d === 'c') cl++; else { hearts--; stum = T[k] + CD_STUM; }
  }
  return {cl, plan: out, hearts};
}
// ---- la refonte « Maury 2.5D » de la corde à sauter : la cour du collège (bâtiments orange, grand préau vert), les potes en autocollant
// un pote en dessin, version kit : contour encre, sweat à sa couleur, baskets, sa vraie photo en tête (cerclée de blanc)
function mpKid2(g, x, y, s, n, col, pose = 'stand', k = 0, alpha = 1) {
  const ink = DS.ink, lw = Math.max(1.6, s * .07), dk = shade(col, -.3), skin = '#f0c49e';
  g.save(); g.globalAlpha = alpha; g.translate(x, y);
  if (pose === 'fall') g.rotate(-.5 * Math.sin(Math.min(1, k) * Math.PI));
  if (pose === 'out') g.translate(0, s * .55);
  const tuck = pose === 'jump' ? .55 : 0, sit = pose === 'out';
  for (const sd of [-1, 1]) {                                 // les jambes (jean) et les baskets
    const leg = () => { g.beginPath(); if (sit) { g.moveTo(sd * s * .16, -s * .62); g.lineTo(sd * s * .5, -s * .48); g.lineTo(sd * s * .55, -s * .08); } else { g.moveTo(sd * s * .16, -s * .62); g.quadraticCurveTo(sd * s * (.22 + tuck * .3), -s * (.32 + tuck * .1), sd * s * (.14 + tuck * .1), -s * (tuck * .3 + .06)); } };
    g.lineCap = 'round'; g.lineJoin = 'round'; leg(); g.strokeStyle = ink; g.lineWidth = s * .24 + lw; g.stroke(); leg(); g.strokeStyle = '#34508a'; g.lineWidth = s * .24; g.stroke();
    const fx0 = sd * s * (sit ? .6 : .18 + tuck * .12), fy0 = -s * (sit ? .04 : tuck * .3);
    g.beginPath(); g.ellipse(fx0 + sd * s * .04, fy0, s * .16, s * .085, 0, 0, Math.PI * 2); g.fillStyle = '#fbfbf7'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke();
    line(g, fx0 - s * .1 + sd * s * .04, fy0 + s * .03, fx0 + s * .12 + sd * s * .04, fy0 + s * .03, col, Math.max(1, s * .035));
  }
  const up = pose === 'jump' || pose === 'cheer', wav = pose === 'cheer' ? Math.sin(k * 14) * .25 : 0;
  const arm = sd => { const ex = sd * s * (up ? .64 : .46), ey = up ? -s * (1.85 + wav * sd) : -s * .74; return [ex, ey, () => { g.beginPath(); g.moveTo(sd * s * .3, -s * 1.25); g.quadraticCurveTo(sd * s * .56, -s * (up ? 1.45 : 1.05), ex, ey); }]; };
  for (const sd of [-1, 1]) { const [ex, ey, p] = arm(sd); p(); g.strokeStyle = ink; g.lineWidth = s * .19 + lw; g.stroke(); p(); g.strokeStyle = col; g.lineWidth = s * .19; g.stroke(); circ(g, ex, ey, s * .11 + lw * .5, ink); circ(g, ex, ey, s * .11, skin); }
  // le sweat : capuche, poche, ombre, contour encre
  rrect(g, -s * .36, -s * 1.4, s * .72, s * .84, s * .22); g.fillStyle = vgrad(g, -s * 1.4, -s * .56, [shade(col, .15), col, dk]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  rr(g, -s * .2, -s * .9, s * .4, s * .16, s * .06, dk); line(g, -s * .08, -s * 1.36, -s * .1, -s * 1.12, 'rgba(255,255,255,.7)', Math.max(1, s * .03)); line(g, s * .08, -s * 1.36, s * .1, -s * 1.12, 'rgba(255,255,255,.7)', Math.max(1, s * .03));
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-s * .3, -s * 1.32, s * .1, s * .6);
  dsPortrait(g, n, 0, -s * 1.78, s * .42, {col});
  if (pose === 'fall' || pose === 'out') for (let i = 0; i < 3; i++) {            // les étoiles qui tournent
    const a = k * 6 + i * 2.1, sx = Math.cos(a) * s * .5, sy = -s * 2.3 + Math.sin(a) * s * .14, r = s * .13;
    g.beginPath(); for (let j = 0; j < 10; j++) { const an = j * Math.PI / 5 - Math.PI / 2, rr0 = j % 2 ? r * .45 : r; g.lineTo(sx + Math.cos(an) * rr0, sy + Math.sin(an) * rr0); } g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
  }
  g.restore();
}
// un surveillant qui fait tourner la corde (de face, tourné vers le milieu) : (x, gy) = ses pieds ; (hx, hy) = sa main sur la poignée
function cdSurv(g, x, gy, s, sd, hx, hy, t, L) {
  const ink = DS.ink, lw = Math.max(1.6, s * .06), br = Math.sin(t * 2.4 + sd) * s * .015;
  g.lineCap = 'round'; g.lineJoin = 'round';
  dsShadow(g, x, gy + 2, s * .55, s * .13, .32);
  for (const lg of [-1, 1]) { line(g, x + lg * s * .15, gy - s * .75, x + lg * s * .19, gy - s * .06, ink, s * .25 + lw); line(g, x + lg * s * .15, gy - s * .75, x + lg * s * .19, gy - s * .06, L.leg, s * .25); ell(g, x + lg * s * .22, gy - s * .03, s * .16 + lw * .5, s * .08 + lw * .5, ink); ell(g, x + lg * s * .22, gy - s * .03, s * .16, s * .08, '#2a2a33'); }
  const by = gy - s * .7 + br;
  line(g, x - sd * s * .3, by - s * .75, x - sd * s * .5, by - s * .2, ink, s * .2 + lw); line(g, x - sd * s * .3, by - s * .75, x - sd * s * .5, by - s * .2, L.top, s * .2);      // le bras posé sur la hanche
  rrect(g, x - s * .38, by - s * .92, s * .76, s * .92, s * .22); g.fillStyle = vgrad(g, by - s * .92, by, [shade(L.top, .15), L.top, shade(L.top, -.25)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  line(g, x, by - s * .9, x, by - s * .05, 'rgba(28,27,58,.35)', Math.max(1, s * .03));
  g.beginPath(); g.moveTo(x - s * .16, by - s * .88); g.quadraticCurveTo(x, by - s * .45, x + s * .16, by - s * .88); g.strokeStyle = '#d23a44'; g.lineWidth = Math.max(1.2, s * .035); g.stroke();
  circ(g, x, by - s * .45, s * .06 + 1, ink); circ(g, x, by - s * .45, s * .06, '#c9ced6');                 // le sifflet
  const sx = x + sd * s * .32, sy = by - s * .78;                                                              // le bras qui tourne la poignée
  line(g, sx, sy, hx, hy, ink, s * .2 + lw); line(g, sx, sy, hx, hy, L.top, s * .2);
  rr(g, hx - s * .07, hy - s * .2, s * .14, s * .4, s * .06, '#c98a4a', ink, lw * .8); circ(g, hx, hy, s * .1 + lw * .5, ink); circ(g, hx, hy, s * .1, '#f0c49e');
  dsBust(g, x, by - s * .6, s * .37, L, t, L.mood || 'idle');
}
const CD_SURV = [{skin: '#e8b48c', hair: '#3a2a20', style: 'short', top: '#e8584a', leg: '#2b3150', mus: '#3a2a20', ph: .2}, {skin: '#f1c9a5', hair: '#8a5a32', style: 'bun', top: '#2f9e6b', leg: '#3a3a48', glasses: true, ph: 1.4}];
// le décor : la colline boisée, le collège aux bandeaux orange, le grand préau vert au toit translucide, le platane taillé, la cour
function cdPaintCour(g, W, H) {
  const ink = DS.ink, GR = H * .5;
  g.fillStyle = vgrad(g, 0, GR, ['#78b8ee', '#b9dcf6', '#e6f2fa']); g.fillRect(0, 0, W, GR);
  for (const [cx, cy, s] of [[.2, .07, .2], [.72, .1, .16]]) { g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(W * (cx + (i - 2) * s * .22), H * cy - Math.sin(i / 4 * Math.PI) * W * s * .12, W * s * (.14 + Math.sin(i / 4 * Math.PI) * .08), 0, Math.PI * 2); g.fill(); } }
  // la colline boisée derrière le collège
  g.beginPath(); g.moveTo(0, H * .3); g.bezierCurveTo(W * .2, H * .2, W * .45, H * .1, W * .7, H * .13); g.bezierCurveTo(W * .85, H * .15, W * .95, H * .2, W, H * .24); g.lineTo(W, H * .4); g.lineTo(0, H * .4); g.closePath();
  g.fillStyle = vgrad(g, H * .1, H * .4, ['#7d8a64', '#5f7050']); g.fill(); g.strokeStyle = 'rgba(28,27,58,.45)'; g.lineWidth = 1.5; g.stroke();
  const rnd = mulberry(23);
  for (let i = 0; i < 70; i++) { const x = rnd() * W, top = x < W * .7 ? H * (.3 - .17 * Math.sin(Math.PI * x / (W * 1.4))) : H * (.13 + .11 * (x - W * .7) / (W * .3)), y = top + H * .01 + rnd() * H * .12; circ(g, x, y, W * (.012 + rnd() * .012), ['#6a7a52', '#8a9466', '#56664a', '#9a8a5e'][i % 4]); }
  // le bâtiment de gauche : rez-de-chaussée crème, étage aux bandeaux orange
  const bld = (x0, x1, yT, floors, orange) => {
    const fh = (GR - yT) / floors;
    rr(g, x0 - 1.5, yT - 1.5, x1 - x0 + 3, GR - yT + 3, 2, ink); g.fillStyle = vgrad(g, yT, GR, ['#f2e6cf', '#e2d2b4']); g.fillRect(x0, yT, x1 - x0, GR - yT);
    for (let f = 0; f < floors; f++) {
      const y = yT + f * fh, isO = orange[f];
      if (isO) { g.fillStyle = vgrad(g, y, y + fh, ['#ee955e', '#d9733f']); g.fillRect(x0, y, x1 - x0, fh * .32); g.fillRect(x0, y + fh * .82, x1 - x0, fh * .18); line(g, x0, y + fh * .32, x1, y + fh * .32, 'rgba(28,27,58,.35)', 1.2); }
      const nw = Math.max(2, Math.round((x1 - x0) / (W * .1)));
      for (let i = 0; i < nw; i++) { const wx = x0 + (x1 - x0) * (i + .5) / nw, ww = (x1 - x0) / nw * .62, wy = y + fh * (isO ? .38 : .22), wh = fh * (isO ? .4 : .5);
        rr(g, wx - ww / 2, wy, ww, wh, 2, '#3b4a5c', ink, 1.2); g.fillStyle = 'rgba(190,220,240,.25)'; g.beginPath(); g.moveTo(wx - ww / 2, wy + wh); g.lineTo(wx - ww * .1, wy); g.lineTo(wx + ww * .12, wy); g.lineTo(wx - ww * .28, wy + wh); g.closePath(); g.fill(); line(g, wx, wy, wx, wy + wh, '#d8dde4', 1.4);
        if (isO && i < nw - 1) rr(g, wx + ww / 2 + (x1 - x0) / nw * .06, wy - fh * .02, (x1 - x0) / nw * .26, wh + fh * .04, 1, '#e0804a'); }
      line(g, x0, y + fh, x1, y + fh, 'rgba(28,27,58,.3)', 1.2);
    }
    rr(g, x0 - 3, yT - H * .008, x1 - x0 + 6, H * .01, 1, '#f6eedf', ink, 1.2);
  };
  bld(-4, W * .36, H * .275, 2, [1, 0]);
  bld(W * .3, W * 1.02, H * .2, 3, [1, 0, 0]);
  // la plaque du collège
  rr(g, W * .4, H * .203, W * .42, H * .03, 4, '#2d4f86', ink, 1.6); dsText(g, 'COLLÈGE JEAN LURÇAT', W * .61, H * .2185, H * .016, '#fff', {f: DS.body, w: 900, sh: false, mw: W * .4});
  // le panneau de basket au mur, à droite
  rr(g, W * .86 - 1.5, H * .215 - 1.5, W * .12 + 3, H * .055 + 3, 3, ink); rr(g, W * .86, H * .215, W * .12, H * .055, 2, '#ffffff'); rr(g, W * .895, H * .232, W * .05, H * .025, 1, null, '#e8584a', 2);
  ell(g, W * .92, H * .274, W * .035, H * .006, 'rgba(0,0,0,0)'); g.beginPath(); g.ellipse(W * .92, H * .274, W * .035, H * .006, 0, 0, Math.PI * 2); g.strokeStyle = '#ff7a2a'; g.lineWidth = 3; g.stroke();
  for (let i = 0; i < 5; i++) line(g, W * (.888 + i * .016), H * .276, W * (.894 + i * .012), H * .3, 'rgba(255,255,255,.8)', 1);
  // le grand préau : poteaux et poutres verts, toit translucide à pans (comme sur la photo), mur de brique et portes dessous
  const px0 = W * .3, px1 = W * 1.04, eave = H * .35, peakY = H * .265, colB = GR;
  rr(g, px0 + W * .02, eave, px1 - px0, colB - eave, 0, vgrad(g, eave, colB, ['#7a3e26', '#a95a36']));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 18; c++) { const bx = px0 + W * .02 + c * W * .042 + (r % 2) * W * .021, by = eave + H * .02 + r * H * .022; rr(g, bx, by, W * .04, H * .02, 1, (r + c) % 3 ? '#b8643c' : '#a4532f'); }
  g.fillStyle = 'rgba(20,10,10,.45)'; g.fillRect(px0, eave, px1 - px0, colB - eave);
  for (const dx of [.5, .74]) { rr(g, W * dx - W * .05, GR - H * .1, W * .1, H * .1, 2, '#3a2a22', ink, 1.4); rr(g, W * dx - W * .045, GR - H * .095, W * .042, H * .09, 1, 'rgba(160,200,220,.35)'); rr(g, W * dx + W * .003, GR - H * .095, W * .042, H * .09, 1, 'rgba(160,200,220,.35)'); }
  const sects = [[.3, .56], [.56, .82], [.82, 1.08]];
  for (const [a, b] of sects) {
    const xa = W * a, xb = W * b, xm = (xa + xb) / 2, py = peakY + (a === .56 ? -H * .012 : 0);
    const facet = (pts, col) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = '#2f7a52'; g.lineWidth = 2.4; g.stroke(); };
    facet([[xa, eave], [xm - W * .04, py], [xm + W * .04, py], [xb, eave]], 'rgba(205,226,236,.82)');
    facet([[xa, eave], [xm - W * .04, py], [xa + W * .03, eave]], 'rgba(170,200,214,.85)');
    for (let i = 1; i < 6; i++) { const k = i / 6; line(g, lerp(xa, xb, k), eave, lerp(xm - W * .04, xm + W * .04, k), py, 'rgba(47,122,82,.75)', 1.4); }
    g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(xa + (xb - xa) * .25, eave - 2); g.lineTo(xm - W * .02, py + 3); g.lineTo(xm, py + 3); g.lineTo(xa + (xb - xa) * .4, eave - 2); g.closePath(); g.fill();
  }
  g.beginPath(); g.moveTo(px0, eave); for (const [a, b] of sects) { const xm = W * (a + b) / 2, py = peakY + (a === .56 ? -H * .012 : 0); g.lineTo(xm - W * .04, py); g.lineTo(xm + W * .04, py); g.lineTo(W * b, eave); } g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
  rr(g, px0 - 3, eave - 2, px1 - px0 + 6, H * .012, 2, '#3a9a68', ink, 1.6); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(px0, eave - 1, px1 - px0, 1.5);
  for (let i = 0; i < 6; i++) { const x = px0 + W * .015 + i * (px1 - px0 - W * .03) / 5; rr(g, x - W * .009 - 1.2, eave + H * .008, W * .018 + 2.4, colB - eave - H * .006, 2, ink); rr(g, x - W * .009, eave + H * .008, W * .018, colB - eave - H * .008, 2, '#3a9a68'); g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(x - W * .006, eave + H * .012, W * .004, colB - eave - H * .02); }
  // le gazon devant les bâtiments, puis le bitume de la cour
  g.fillStyle = vgrad(g, GR, GR + H * .04, ['#7fae4c', '#6a9a3e']); g.fillRect(0, GR, W, H * .04); line(g, 0, GR, W, GR, ink, 1.6);
  for (let i = 0; i < 90; i++) { const x = (i * 53 % 100) / 100 * W, y = GR + H * (.004 + (i * 31 % 9) / 260); line(g, x, y + 3, x + 1.5, y - 2, '#5d8c35', 1.2); }
  g.fillStyle = vgrad(g, GR + H * .04, H, ['#8b8d93', '#73757c']); g.fillRect(0, GR + H * .04, W, H - GR - H * .04);
  line(g, 0, GR + H * .04, W, GR + H * .04, '#c9c2b0', 3); line(g, 0, GR + H * .043, W, GR + H * .043, 'rgba(28,27,58,.35)', 1.2);
  for (let i = 0; i < 220; i++) { const r = rnd(); circ(g, rnd() * W, GR + H * .045 + rnd() * (H - GR), r < .5 ? 1 : 1.6, r < .5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.1)'); }
  line(g, W * .02, H * .985, W * .98, H * .93, 'rgba(255,255,255,.75)', 4);
  g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) g.strokeRect(W * .05, H * (.9 - i * .035), W * .1, H * .035);
  dsText(g, 'CIEL', W * .1, H * .742, W * .028, 'rgba(255,255,255,.9)', {f: DS.hand, w: 400, sh: false}); for (let i = 1; i <= 5; i++) dsText(g, String(i), W * .1, H * (.918 - (i - 1) * .035), W * .022, 'rgba(255,255,255,.8)', {f: DS.hand, w: 400, sh: false});
  // le banc vert, sur le gazon à gauche
  const bx = W * .08, byy = GR + H * .03; for (const lx of [0, W * .14]) { line(g, bx + lx, byy - H * .02, bx + lx, byy + H * .008, ink, 5); line(g, bx + lx, byy - H * .02, bx + lx, byy + H * .008, '#2f6a3a', 3); }
  rr(g, bx - W * .015, byy - H * .028, W * .17, H * .009, 2, '#3f8a4c', ink, 1.4); rr(g, bx - W * .015, byy - H * .045, W * .17, H * .009, 2, '#3f8a4c', ink, 1.4);
  // le platane taillé, l'écorce claire tachée
  const tx0 = W * .2, ty0 = GR + H * .025;
  const limb = (x0, y0, x1, y1, w) => { line(g, x0, y0, x1, y1, ink, w + 2.6); line(g, x0, y0, x1, y1, '#cbc3ad', w); };
  limb(tx0, ty0, tx0 - W * .01, H * .3, W * .045);
  for (const [dx, dy, w] of [[-.09, .2, .022], [.06, .19, .02], [-.03, .15, .018], [.12, .24, .016], [-.15, .26, .014]]) { limb(tx0 - W * .01, H * .3, tx0 + W * dx, H * dy, W * w); circ(g, tx0 + W * dx, H * dy, W * w * .75 + 1.3, ink); circ(g, tx0 + W * dx, H * dy, W * w * .75, '#b9b09a'); for (let j = 0; j < 3; j++) line(g, tx0 + W * dx, H * dy, tx0 + W * (dx + (j - 1) * .02), H * (dy - .03 - j * .005), '#8a7a62', 1.4); }
  for (let i = 0; i < 14; i++) { const r = rnd(); ell(g, tx0 - W * .02 + r * W * .03, H * (.32 + rnd() * .2), W * .008, H * .006, r < .5 ? 'rgba(120,130,100,.45)' : 'rgba(240,236,220,.5)'); }
  dsShadow(g, tx0, ty0, W * .06, H * .008, .3);
  dsGrain(g, W, H, .045); dsVignette(g, W, H, .26);
}
function cordeScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, rivals = [], shake = 0, myOrd = 0, myXl = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  const GY = () => H * .74, HX = () => [W * .12, W * .88], HY = () => GY() - H * .2;
  function judge(k, t) {
    const tau = P.T[k] - S.j;
    if (P.T[k] < S.stum) return;
    if (tau > .05 && tau < CD_AIR - .04) {
      S.cl++; S.combo++; S.best = Math.max(S.best, S.combo); const perf = Math.abs(tau - CD_AIR / 2) < .07;
      if (!S.ghost) { if (perf) { popTxt(myXl || W / 2, GY() - H * .23, 'Parfait !', DS.gold); L.snd('ding', 1.4 + Math.min(.6, S.combo * .03)); } else L.snd('tok', 1.1); if (S.combo > 0 && S.combo % 10 === 0) { ban.show(`${S.combo} d’affilée !`, DS.gold, null, 1); fx.burst(myXl || W / 2, GY() - H * .12, 18, {kind: 'star', cols: [DS.gold, '#fff6b0', '#ff9a3d'], sp: 200, life: .9, grav: 200, sz: 6}); } }
    } else {
      S.hearts--; S.combo = 0; S.stum = P.T[k] + CD_STUM; S.hitT = P.T[k];
      if (!S.ghost) { shake = 1; L.snd('thump'); L.vib([50, 30, 50]); fx.puff(myXl || W / 2, GY(), 7, 'rgba(255,250,235,.9)', H * .012); ban.show(S.hearts > 0 ? 'Fauché !' : 'Éliminé !', DS.bad, S.hearts > 0 ? `encore ${S.hearts} cœur${S.hearts > 1 ? 's' : ''}` : `${S.cl} saut${S.cl > 1 ? 's' : ''}`, 1.1); this_.urgent = true; }
      if (S.hearts <= 0) { S.out = t; }
    }
  }
  let this_ = null;
  return {
    dur: CD_DUR + 1.5, hint: 'Touche l’écran pour sauter quand la corde passe sous tes pieds', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; P = cordePlan(cfg.seed);
      { const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx; myOrd = CTX ? Math.max(0, CTX.list.findIndex(e => !e.rec && (e.q === q || (q && e.q.n === q.n)))) : 0; } S = {cl: 0, hearts: CD_LIVES, j: -9, qd: 0, stum: -1, k: 0, out: 0, combo: 0, best: 0, hitT: -9, ghost: !!this._ghost}; fx = mkFx2(); ban = dsBanner(); dsFonts(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, cordeScene, cfg, W, H); },
    down(x, y, t) {
      if (this.mode || S.out || t < S.stum) return;
      if (t >= S.j + CD_AIR) { S.j = t; L.snd('hop'); this.urgent = true; }
      else if (S.j + CD_AIR - t < .12) S.qd = 1;            // tapé juste avant de retomber : il ressaute aussitôt
    },
    step(dt, t) {                                               // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
      const lt = this._lt === undefined ? 0 : this._lt;
      if (this.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) this._step(1 / 30, tt);
      this._lt = t; this._step(dt, t);
    },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.out) { if (t - S.out > 1.6) this.over = true; return; }
      if (S.qd && t >= S.j + CD_AIR) { S.j = S.j + CD_AIR; S.qd = 0; if (!S.ghost) L.snd('hop'); }
      if (this.mode === 'ai' && plan) { const k = S.k; if (k < P.T.length && plan[k] === 'c' && S.jk !== k && t >= P.T[k] - CD_AIR / 2 + plan.jit[k] && t >= S.j + CD_AIR) { S.j = t; S.jk = k; } }
      while (S.k < P.T.length && P.T[S.k] <= t && !S.out) { judge(S.k, t); S.k++; }
      for (const e of P.ev) if (!e.shown && S.k === e.k && !S.ghost && !this.mode) { e.shown = 1; ban.show(e.kind === 'turbo' ? 'Turbo !' : 'Tout doux…', e.kind === 'turbo' ? MBAD : '#9fe0ff', e.kind === 'turbo' ? 'ça va tourner très vite' : 'attention au piège', 1); }
      if (S.k >= P.T.length && t > P.T[P.T.length - 1] + .8) { if (!S.endShown && !S.ghost && !this.mode) { S.endShown = 1; ban.show('Fin de la récré !', DS.gold, `${S.cl} sauts`, 1.4); L.snd('whistle'); } if (t > P.T[P.T.length - 1] + 2.2) this.over = true; }
    },
    draw(g, t) {
      const dt = 1 / 60, gy = GY(), [xl, xr] = HX(), hy = HY(), th = cdTheta(P, t), amp = gy - hy, ink = DS.ink, clean = !!window.__thumbClean;
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 8 * shake, (Math.random() - .5) * 6 * shake); shake = Math.max(0, shake - .05); }
      const bk = 'cour2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => cdPaintCour(x, W, H));
      // la grande corde rouge et blanche (derrière les enfants quand elle repart vers le fond, devant quand elle arrive)
      const rope = (a, al, front) => {
        const dy = amp * Math.cos(a), depth = Math.sin(a); if ((depth > 0) !== front) return;
        const cy = hy + 2 * dy * .98, wd = 4.5 + depth * 2.5;
        g.save(); g.globalAlpha = al; g.lineCap = 'round';
        g.beginPath(); g.moveTo(xl, hy); g.quadraticCurveTo(W / 2, cy, xr, hy);
        if (al > .9) { g.strokeStyle = ink; g.lineWidth = wd + 3.2; g.stroke(); }
        g.strokeStyle = al > .9 ? '#ff5a4e' : 'rgba(255,240,225,.9)'; g.lineWidth = wd; g.stroke();
        if (al > .9) { g.setLineDash([wd * 1.6, wd * 1.6]); g.lineDashOffset = -a * 18; g.strokeStyle = '#fff3e0'; g.lineWidth = wd * .45; g.stroke(); g.setLineDash([]); }
        g.restore();
      };
      rope(th - .32, .16, false); rope(th - .16, .3, false); rope(th, 1, false);
      // tout le monde en rang sous la même corde, dans l'ordre de la partie (même rang sur tous les téléphones), tous de la même taille
      const lineup = rivals.filter(R => !R.rec).map(R => ({R, o: R.ord})); lineup.push({me: true, o: myOrd}); lineup.sort((a, b) => a.o - b.o);
      rivals.filter(R => R.rec).forEach(R => lineup.splice(lineup.findIndex(e => e.me) + 1, 0, {R}));
      const n = lineup.length, span = W * Math.min(.72, .2 * (n - 1)), gap = n > 1 ? span / (n - 1) : 0, xs = lineup.map((e, i) => W / 2 - span / 2 + i * gap);
      const myX = xs[lineup.findIndex(e => e.me)], sMe = Math.min(W * .115, H * .08, n > 1 ? gap * .46 : W), sR = sMe; myXl = myX;
      const heart = (x, y, r, on, sc = 1) => { g.save(); g.translate(x, y); g.scale(sc, sc); g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.4, -r * .1, -r * .6, -r * 1.1, 0, -r * .35); g.bezierCurveTo(r * .6, -r * 1.1, r * 1.4, -r * .1, 0, r * .9); g.closePath(); g.fillStyle = on ? '#ff4d6a' : 'rgba(200,196,210,.6)'; g.fill(); g.strokeStyle = ink; g.lineWidth = Math.max(1.2, r * .22); g.stroke(); if (on) circ(g, -r * .38, -r * .38, r * .2, 'rgba(255,255,255,.65)'); g.restore(); };
      const drawOne = (x, s, nm, col, st, isMe, alpha) => {
        const air = t - st.j, h = air >= 0 && air < CD_AIR ? Math.sin(Math.PI * air / CD_AIR) * H * .085 : 0, inStum = t < st.stum, outK = st.out ? t - st.out : 0;
        g.save(); g.globalAlpha = alpha; dsShadow(g, x, gy + 2, s * .62 * (1 - h / (H * .2)), s * .15, .34); g.restore();
        const pose = st.out ? 'out' : inStum ? 'fall' : h > 0 ? 'jump' : 'stand';
        mpKid2(g, x, gy - h, s, nm, col, pose, inStum ? (t - st.hitT) / CD_STUM : outK, alpha * (st.out ? .6 : 1));
        if (isMe && n > 1 && !clean) {                         // moi : « TOI » au-dessus de la tête
          const ay = gy - h - s * 2.62 - Math.sin(t * 5) * s * .08;
          g.beginPath(); g.moveTo(x, ay + s * .42); g.lineTo(x - s * .2, ay + s * .14); g.lineTo(x + s * .2, ay + s * .14); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
          dsPill(g, x, ay, s * .42, 'TOI', {fill: DS.gold});
        }
        if (!isMe) { dsPill(g, x, gy + s * .52, s * .36, nm, {fill: DS.paper}); for (let i = 0; i < CD_LIVES; i++) heart(x + (i - 1) * s * .3, gy + s * .95, s * .1, i < st.hearts); }
      };
      lineup.forEach((e, i) => { if (e.me) return; const R = e.R;
        let st;
        if (R.sc) st = R.sc.state();
        else if (R.a) { const a = R.a; st = {j: a[3], stum: a[4], hitT: a[4] - CD_STUM, hearts: a[2], out: a[5] ? (R.outT = R.outT || t) : 0, cl: a[1]}; }
        else st = {j: -9, stum: -1, hearts: CD_LIVES, out: 0, cl: 0};
        drawOne(xs[i], sR, R.n, R.col, st, false, R.rec ? .55 : 1);
      });
      drawOne(myX, sMe, me, mcol, S, true, 1);
      rope(th - .32, .16, true); rope(th - .16, .3, true); rope(th, 1, true);
      // les deux surveillants qui la font tourner
      for (const [x, sd] of [[xl, 1], [xr, -1]]) {
        const s = Math.min(W * .1, H * .072) * 1.3, hx = x + sd * Math.cos(th) * s * .1, hyy = hy + Math.sin(th) * s * .1;
        const L0 = CD_SURV[sd > 0 ? 0 : 1]; L0.mood = S.out ? 'wait' : t - S.hitT < .8 ? 'happy' : 'idle';
        cdSurv(g, x - sd * s * .48, gy, s, sd, hx, hyy, t, L0);
      }
      // les premiers passages : un rond qui se resserre jusqu'au bon moment
      if (!this.mode && S.k < 4 && !S.out && !clean) { const tk = P.T[S.k], dtk = tk - t - CD_AIR / 2; if (dtk > -.05 && dtk < .9) { const rr2 = sMe * (1.2 + dtk * 2.2); g.beginPath(); g.ellipse(myX, gy, rr2, rr2 * .3, 0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 6; g.stroke(); g.strokeStyle = dtk < .08 ? DS.good : '#fffaf0'; g.lineWidth = 3.5; g.stroke(); if (dtk < .1) dsText(g, 'Saute !', myX, gy + sMe * 1.2, sMe * .5, DS.good, {out: ink, ow: 4}); } }
      g.restore();
      // le panneau : cœurs, sauts, série
      if (!clean) {
        const hp = H * .05, py = H * .025;
        dsPanel(g, W * .04, py, W * .3, hp, {fill: DS.paper, r: hp / 2, lip: 3});
        for (let i = 0; i < CD_LIVES; i++) { const lost = i === S.hearts && t - S.hitT < .5, sc = lost ? 1 + Math.sin(Math.min(1, (t - S.hitT) / .5) * Math.PI) * .5 : 1; heart(W * (.1 + i * .085), py + hp * .52, hp * .27, i < S.hearts, sc); }
        const sc = bump(S.cl, t); g.save(); g.translate(W * .84, py + hp / 2); g.scale(sc, sc);
        dsPanel(g, -W * .12, -hp / 2, W * .24, hp, {fill: DS.gold, r: hp / 2, lip: 3});
        dsText(g, String(S.cl), -W * .035, 1, hp * .62, ink, {sh: false}); dsText(g, S.cl > 1 ? 'sauts' : 'saut', W * .045, 2, hp * .34, ink, {f: DS.body, w: 900, sh: false});
        g.restore();
        if (S.combo >= 3 && !S.out) dsPill(g, W * .84, py + hp + H * .028, H * .032, `série ×${S.combo}`, {fill: '#ff9a3d', col: '#fff'});
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.cl,
    live: () => S.cl, scoreTxt: () => `${ic('sneaker-move')} ${S.cl} saut${S.cl > 1 ? 's' : ''}`,
    endTxt: v => `${v} saut${v > 1 ? 's' : ''}`,
    snap: t => [t, S.cl, S.hearts, Math.round(S.j * 1000) / 1000, Math.round(S.stum * 1000) / 1000, S.out ? 1 : 0, S.combo],
    apply(a) { const [, cl, hearts, j, stum, out, combo] = a; if (hearts < S.hearts) S.hitT = stum - CD_STUM; S.cl = cl; S.hearts = hearts; S.j = j; S.stum = stum; S.combo = combo; if (out && !S.out) S.out = a[0]; },
    ai(v, salt = 1) {                                           // un bot : il rate quelques passages, et en saute pile v
      const r = seedR(cfg, 401 + salt), T = P.T; v = Math.min(v, T.length);
      for (let early = 2; early >= 0; early--) {
        const miss = new Set(), want = Math.min(early, v + 1); while (miss.size < want) miss.add(Math.floor(r() * (v + 1)));   // v = 0 : un seul trou possible (sinon boucle sans fin)
        const run = cordeRun(T, (k, s) => s.cl < v && !(miss.has(k) && s.hearts > 1) ? 'c' : 'm');
        if (run.cl === v) { plan = run.plan; break; }
      }
      if (!plan) plan = cordeRun(T, (k, s) => s.cl < v ? 'c' : 'm').plan;
      plan.jit = T.map(() => (r() - .5) * .08);
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => CD_DUR + 1,
  };
}
PLACE_GAMES.corde = {
  name: 'La corde à sauter', rule: 'Dans la cour du collège Jean Lurçat, les deux surveillants font tourner la grande corde, et tout le monde saute en même temps ! Touche l’écran pour sauter quand elle passe sous tes pieds. Elle tourne de plus en plus vite, parfois en turbo, parfois au ralenti pour piéger. Trois cœurs : à chaque fois qu’elle te fauche, tu en perds un. Le plus de sauts gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 99, 0)), key: v => v,
  fmt: v => `${v} saut${v > 1 ? 's' : ''}`, sub: () => 'par-dessus la corde',
  bot: c => { const P = cordePlan(c.seed), skill = .86 + R() * .12; return cordeRun(P.T, (k) => R() < skill - Math.max(0, (.9 - (P.T[k + 1] - P.T[k] || .6))) * .25 ? 'c' : 'm').cl; },
  sim: progSim(v => v, CD_DUR * 1000), dur: () => CD_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('sneaker-move')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' sauts'}</span>`,
  scene: cordeScene,
};

// ================================================================ 2. LA COURSE EN SAC : la fête du jardin public
// Tout le monde dans son sac, sur la même ligne de départ. Touche pour sauter ; retouche dès que tu retombes : en rythme,
// chaque saut va plus loin (série de « Parfait ! »). Trop tôt, en l'air : à l'atterrissage, patatras ! Le plus loin en 30 secondes.
const SC_DUR = 31.8, SC_GO = 1.8, SC_AIR = .36, SC_PERF = .13, SC_OKW = .3, SC_FALL = .75;
const scHop = (g, combo) => g < SC_PERF ? 1 + .1 * Math.min(6, combo) : g < SC_OKW ? .9 : .78;   // la longueur d'un saut selon l'attente au sol
function sacScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], camD = 0; const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q), BGs = {}, bump = dsBump();
  const pos = (st, t) => st.ha >= 0 && t < st.ha + SC_AIR ? st.d + st.hd * clamp01((t - st.ha) / SC_AIR) : st.d;
  const hgt = (st, t) => st.ha >= 0 && t < st.ha + SC_AIR ? Math.sin(Math.PI * (t - st.ha) / SC_AIR) : 0;
  function hop(t, quiet) {
    const gwait = t - S.landT, perf = gwait < SC_PERF, ok = gwait < SC_OKW;
    S.combo = perf ? S.combo + 1 : ok ? S.combo : 0; S.hd = scHop(gwait, S.combo - (perf ? 1 : 0)); S.ha = t;
    if (!quiet) { L.snd('hop', 1 + Math.min(.5, S.combo * .05)); if (perf && S.combo > 1) popTxt(W * .3, H * .64, S.combo >= 6 ? 'À fond !' : 'Parfait !', DS.gold); else if (!ok && S.landT > SC_GO) popTxt(W * .3, H * .64, 'Trop lent', '#fff'); this_.urgent = true; }
  }
  let this_ = null;
  return {
    dur: SC_DUR + .3, hint: 'Touche à chaque fois que ton sac retombe : en rythme, tu vas plus loin', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; S = {d: 0, ha: -1, hd: 0, landT: SC_GO, combo: 0, fault: 0, q: 0, stum: -1, ended: 0, go: 0}; fx = mkFx2(); ban = dsBanner(); dsFonts(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, sacScene, cfg, W, H); camD = 0; },
    down(x, y, t) {
      if (this.mode || t < SC_GO || S.ended || t < S.stum) return;
      if (S.ha >= 0 && t < S.ha + SC_AIR) { if (S.ha + SC_AIR - t < .09) S.q = 1; else S.fault = 1; return; }
      hop(t);
    },
    step(dt, t) {                                               // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
      const lt = this._lt === undefined ? 0 : this._lt;
      if (this.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) this._step(1 / 30, tt);
      this._lt = t; this._step(dt, t);
    },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) { R.a = a; R.got = t; } } }
      if (this.mode === 'tv') return;
      if (!S.go && t >= SC_GO) { S.go = 1; if (!this._ghost && !this.mode) { ban.show('Partez !', DS.good, null, .8); L.snd('whistle'); } }
      if (S.ha >= 0 && t >= S.ha + SC_AIR && S.landT < S.ha + SC_AIR - 1e-9) {           // il retombe
        S.d += S.hd; S.landT = S.ha + SC_AIR; S.ha = -1;
        if (!this._ghost) { if (!this.mode) L.snd('thump', .8); fx.puff(W * .3, H * .9, 5, 'rgba(235,225,190,.85)', H * .01); }
        if (S.fault) { S.fault = 0; S.q = 0; S.combo = 0; S.stum = S.landT + SC_FALL; S.landT = S.stum; if (!this._ghost && !this.mode) { ban.show('Patatras !', DS.bad, 'trop tôt, en l’air', .9); L.snd('boing'); L.vib([40, 30, 40]); this.urgent = true; } }
        else if (S.q) { S.q = 0; if (S.landT + SC_AIR <= SC_DUR) hop(S.landT, !!this.mode || this._ghost); }
      }
      if (this.mode === 'ai' && plan && t >= SC_GO && !S.ended && t >= S.stum && S.ha < 0) {
        // le bot : il garde l'allure qu'il faut pour finir pile à sa distance
        const left = plan.dist - S.d, tl = SC_DUR - t;
        if (left > 1e-6) {
          const need = left / Math.max(.3, tl), wait = need > 3.2 ? 0 : need > 2.4 ? .08 : need > 1.8 ? .18 : .34;
          if (t - S.landT >= wait + plan.jit[(S.n || 0) % plan.jit.length]) { S.n = (S.n || 0) + 1; hop(t, true); if (S.d + S.hd > plan.dist) S.hd = plan.dist - S.d; }
        }
      }
      if (t >= SC_DUR && !S.ended) {
        S.ended = t; if (S.ha >= 0) { S.d = pos(S, t); S.ha = -1; }
        if (this.mode === 'ai' && plan) S.d = plan.dist;
        if (!this._ghost && !this.mode) { ban.show('Terminé !', DS.gold, `${nf(S.d, 1)} m`, 1.3); L.snd('whistle'); }
      }
    },
    draw(g, t) {
      const dt = 1 / 60, myD = this.mode === 'tv' ? S.d : pos(S, t), ink = DS.ink, clean = !!window.__thumbClean;
      if (Math.abs(myD - 2.2 - camD) > 5) camD = myD - 2.2;       // après un trou (onglet en veille) : la caméra rattrape d'un coup
      camD += ((myD - 2.2) - camD) * Math.min(1, dt * 6); const ppm = W / 8.5, X = d => W * .3 + (d - camD - 2.2) * ppm;
      // le ciel (fixe), les nuages, les collines et les Tours de Saint-Laurent au loin (parallaxe)
      bgLayer(g, W, H, BGs, 'sky', b => { b.fillStyle = vgrad(b, 0, H * .46, ['#58aef0', '#a8d8f6', '#e8f5fc']); b.fillRect(0, 0, W, H * .48); });
      for (let i = 0; i < 3; i++) { const x = ((i * .4 + .15) * W * 1.3 - t * W * .01 - camD * ppm * .03) % (W * 1.3), cx = x < -W * .2 ? x + W * 1.3 : x, cy = H * (.06 + (i % 2) * .05), s = W * (.12 + i * .02); g.fillStyle = 'rgba(255,255,255,.9)'; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(cx + (k - 1.5) * s * .45, cy - Math.sin(k / 3 * Math.PI) * s * .2, s * (.25 + Math.sin(k / 3 * Math.PI) * .12), 0, Math.PI * 2); g.fill(); } }
      const p1 = camD * ppm * .08;
      g.beginPath(); g.moveTo(0, H * .48); for (let i = 0; i <= 40; i++) { const sx = W * i / 40, u = (sx + p1) / W; g.lineTo(sx, H * (.33 - .025 * Math.sin(u * 4.7) - .012 * Math.sin(u * 11))); } g.lineTo(W, H * .48); g.closePath(); g.fillStyle = vgrad(g, H * .28, H * .45, ['#9ccf8c', '#7fb872']); g.fill(); g.strokeStyle = 'rgba(28,27,58,.45)'; g.lineWidth = 1.5; g.stroke();
      { const tx0 = W * .74 - p1 * .5;                            // les deux tours de Saint-Laurent, sur la colline
        for (const [ox, hh, ww] of [[0, .11, .048], [.075, .085, .04]]) { const x = tx0 + ox * W, top = H * (.335 - hh); rr(g, x - 1.5, top - 1.5, W * ww + 3, H * hh + 3, 2, ink); rr(g, x, top, W * ww, H * hh, 1, vgrad(g, top, top + H * hh, ['#d9c49c', '#b9a07c'])); for (let i = 0; i < 4; i++) { rr(g, x + i * W * ww / 3.5 - 1, top - H * .012 - 1, W * ww / 7 + 2, H * .012 + 1, 1, ink); rr(g, x + i * W * ww / 3.5, top - H * .012, W * ww / 7, H * .012, 1, '#d9c49c'); } rr(g, x + W * ww * .4, top + H * hh * .25, W * ww * .2, H * hh * .18, W * .005, '#3a3040'); } }
      // le jardin public en fête : les maisons, la buvette, les platanes, les fanions
      const o2 = camD * ppm * .35;
      { const sp = W * .26, i0 = Math.floor(o2 / sp) - 1;
        for (let i = i0; i < i0 + 6; i++) { const x = i * sp - o2, k = ((i % 4) + 4) % 4, hw = W * .22, hh = H * (.12 + (k % 2) * .02), top = H * .44 - hh;
          if (k === 2) {                                          // la buvette, avec son auvent rayé
            rr(g, x, H * .36, hw, H * .08, 2, '#8a5a32', ink, 1.6); for (let j = 0; j < 6; j++) { g.fillStyle = j % 2 ? '#fff' : '#e8453c'; g.beginPath(); g.moveTo(x + j * hw / 6, H * .33); g.lineTo(x + (j + 1) * hw / 6, H * .33); g.lineTo(x + (j + 1) * hw / 6, H * .36); g.arc(x + (j + .5) * hw / 6, H * .36, hw / 12, 0, Math.PI); g.closePath(); g.fill(); }
            g.strokeStyle = ink; g.lineWidth = 1.6; g.strokeRect(x, H * .33, hw, H * .03); rr(g, x + hw * .2, H * .38, hw * .6, H * .022, 3, '#fffaf0', ink, 1.2); dsText(g, 'BUVETTE', x + hw / 2, H * .391, H * .013, '#c8323e', {sh: false});
            continue; }
          rr(g, x - 1.5, top - 1.5, hw + 3, hh + 3, 2, ink); rr(g, x, top, hw, hh, 1, ['#f2e4c8', '#f6d9b0', '#ead6c0', '#efe0cc'][k]);
          g.beginPath(); g.moveTo(x - W * .015, top); g.lineTo(x + hw / 2, top - H * .045); g.lineTo(x + hw + W * .015, top); g.closePath(); g.fillStyle = '#c4613c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
          for (const wx of [.2, .62]) { rr(g, x + hw * wx, top + hh * .25, hw * .18, hh * .3, 1, '#5b7fa8', ink, 1.2); rr(g, x + hw * wx - hw * .05, top + hh * .25, hw * .05, hh * .3, 1, '#3e6aa8'); rr(g, x + hw * (wx + .18), top + hh * .25, hw * .05, hh * .3, 1, '#3e6aa8'); }
        }
        const tp = W * .37, j0 = Math.floor((o2 * 1.2) / tp) - 1;  // les platanes (un peu devant les maisons)
        for (let j = j0; j < j0 + 5; j++) { const x = j * tp - o2 * 1.2 + W * .12, r = W * .075; line(g, x, H * .45, x, H * .36, ink, W * .03); line(g, x, H * .45, x, H * .36, '#c9c0a8', W * .02); circ(g, x, H * .33, r + 1.6, ink); circ(g, x, H * .33, r, '#5f9a48'); circ(g, x - r * .5, H * .31, r * .6 + 1.4, ink); circ(g, x - r * .5, H * .31, r * .6, '#6aa652'); circ(g, x + r * .55, H * .32, r * .55 + 1.4, ink); circ(g, x + r * .55, H * .32, r * .55, '#5a9446'); circ(g, x - r * .3, H * .28, r * .25, 'rgba(255,255,255,.18)'); }
        const fs = W * .32, f0 = Math.floor(o2 / fs) - 1;           // la guirlande de fanions
        for (let f = f0; f < f0 + 5; f++) { const xa = f * fs - o2, xb = xa + fs; g.beginPath(); g.moveTo(xa, H * .245); g.quadraticCurveTo((xa + xb) / 2, H * .3, xb, H * .245); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke();
          for (let i = 1; i < 6; i++) { const k = i / 6, x = lerp(xa, xb, k), y = H * .245 + Math.sin(k * Math.PI) * H * .027; g.beginPath(); g.moveTo(x - W * .014, y); g.lineTo(x + W * .014, y); g.lineTo(x, y + H * .02); g.closePath(); g.fillStyle = ['#e8453c', '#ffd23f', '#3f8ee8', '#33c46c'][(i + f * 5 + 400) % 4]; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.1; g.stroke(); } } }
      // le public derrière la barrière blanche : ils sautillent, lèvent les bras
      const o3 = camD * ppm * .7, cs = W * .065;
      for (let i = Math.floor(o3 / cs) - 1, e = i + 18; i < e; i++) {
        const x = i * cs - o3, k = ((i % 5) + 5) % 5, bob = Math.abs(Math.sin(t * 5 + i * 1.7)) * H * .004, y = H * .432 - bob, col = ['#e8584a', '#3f8ee8', '#ffd23f', '#9b6bff', '#33c46c'][k], up = (i + Math.floor(t * 1.5)) % 4 === 0;
        if (up) { for (const sd of [-1, 1]) { line(g, x + sd * cs * .25, y - H * .005, x + sd * cs * .42, y - H * .035, ink, cs * .16); line(g, x + sd * cs * .25, y - H * .005, x + sd * cs * .42, y - H * .035, col, cs * .1); } }
        rr(g, x - cs * .36, y - H * .005, cs * .72, H * .04, cs * .25, col, ink, 1.4);
        circ(g, x, y - H * .017, cs * .27 + 1.4, ink); circ(g, x, y - H * .017, cs * .27, ['#f0c49e', '#c98f68', '#e7b58f', '#a8714e'][((i * 3) % 4 + 4) % 4]);
        if (k === 1) { g.beginPath(); g.arc(x, y - H * .019, cs * .28, Math.PI, 0); g.fillStyle = '#3a2a20'; g.fill(); }
      }
      rr(g, -4, H * .445, W + 8, H * .016, 0, '#fafaf4', ink, 1.6); for (let x = -((o3) % (W * .1)); x < W; x += W * .1) rr(g, x - 3, H * .43, 6, H * .04, 2, '#e6e6dc', ink, 1.2);
      // la piste : herbe tondue en bandes, couloirs à la craie, marques de distance, l'arche de départ
      const n = 1 + rivals.length, y0 = H * .47, y1 = H * .93, rowY = i => lerp(y0 + (y1 - y0) * .18, y1 - (y1 - y0) * .1, n === 1 ? 1 : i / (n - 1)), rowS = i => lerp(.68, 1, n === 1 ? 1 : i / (n - 1));
      g.fillStyle = vgrad(g, y0, H, ['#5aa84c', '#3f8f3c']); g.fillRect(0, y0, W, H - y0);
      for (let x = -((camD * ppm) % (W * .14)); x < W; x += W * .14) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(x, y0, W * .07, H - y0); }
      g.fillStyle = vgrad(g, y0, y0 + H * .03, ['rgba(20,40,10,.3)', 'rgba(20,40,10,0)']); g.fillRect(0, y0, W, H * .03);
      for (let i = 0; i <= n; i++) { const y = i === n ? y1 + H * .02 : rowY(i) - (y1 - y0) / Math.max(2, n) * .5; line(g, 0, y, W, y, 'rgba(255,255,255,.45)', 2.4); }
      for (let m = 0; m <= 80; m += 5) { const x = X(m); if (x < -60 || x > W + 60) continue; line(g, x, y0 + 4, x, y1 + H * .02, m === 0 ? '#ffffff' : 'rgba(255,255,255,.45)', m === 0 ? 6 : 2.4); if (m) { line(g, x, y0 - H * .02, x, y0 + 4, ink, 3); rr(g, x - W * .055, y0 - H * .045, W * .11, H * .032, 5, '#fffaf0', ink, 1.6); dsText(g, `${m} m`, x, y0 - H * .028, H * .017, ink, {sh: false}); } }
      if (X(0) > -W * .3) { const x = X(0); for (const sd of [-1, 1]) { line(g, x + sd * W * .2, H * .47, x + sd * W * .2, H * .29, ink, 6); line(g, x + sd * W * .2, H * .47, x + sd * W * .2, H * .29, '#8a5a32', 3.6); } rr(g, x - W * .22, H * .27, W * .44, H * .045, 6, '#e8453c', ink, 2); dsText(g, 'COURSE EN SAC', x, H * .293, H * .022, '#fff', {sh: 'rgba(80,0,10,.35)'}); }
      // un coureur dans son sac de jute (corps en sweat à sa couleur, sa vraie photo en tête)
      const sackKid = (x, y, s, nm, col, st, isMe, alpha) => {
        const h = hgt(st, t), stumK = t < st.stum ? 1 - (st.stum - t) / SC_FALL : -1, sq = h > 0 ? 1 + h * .08 : (t - st.landT < .1 && t > st.landT ? .86 : 1), lw = Math.max(1.6, s * .06);
        g.save(); g.globalAlpha = alpha; dsShadow(g, x, y + 2, s * .65 * (1 - h * .35), s * .16, .34); g.restore();
        g.save(); g.globalAlpha = alpha; g.translate(x, y - h * s * 1.1); if (stumK >= 0) g.rotate(-1.2 * Math.sin(Math.min(1, stumK * 1.6) * Math.PI / 2) * (1 - Math.max(0, stumK - .7) / .3)); g.scale(1 / sq, sq);
        // le haut du corps qui dépasse
        rrect(g, -s * .34, -s * 1.6, s * .68, s * .55, s * .18); g.fillStyle = vgrad(g, -s * 1.6, -s * 1.05, [shade(col, .15), col]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
        // le sac de jute : couture, ficelle, tampon MAURY
        const bag = () => { g.beginPath(); g.moveTo(-s * .54, -s * 1.15); g.quadraticCurveTo(-s * .66, -s * .3, -s * .44, 0); g.quadraticCurveTo(0, s * .06, s * .44, 0); g.quadraticCurveTo(s * .66, -s * .3, s * .54, -s * 1.15); g.quadraticCurveTo(0, -s * 1.05, -s * .54, -s * 1.15); g.closePath(); };
        bag(); g.fillStyle = vgrad(g, -s * 1.15, 0, ['#e0c084', '#c49a5c', '#a8804a']); g.fill();
        g.save(); bag(); g.clip(); for (let i = -6; i <= 6; i++) line(g, i * s * .09, -s * 1.2, i * s * .09 + s * .04, s * .1, 'rgba(120,85,40,.18)', 1); for (let i = 1; i < 6; i++) line(g, -s * .7, -s * i * .2, s * .7, -s * i * .2 + s * .02, 'rgba(120,85,40,.16)', 1); g.restore();
        bag(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
        g.setLineDash([s * .06, s * .05]); line(g, -s * .5, -s * 1.05, s * .5, -s * 1.05, '#7a5a30', Math.max(1, s * .03)); g.setLineDash([]);
        g.save(); g.translate(0, -s * .52); g.rotate(-.08); rr(g, -s * .32, -s * .13, s * .64, s * .26, s * .05, null, 'rgba(160,40,30,.7)', Math.max(1.2, s * .035)); dsText(g, 'MAURY', 0, 1, s * .2, 'rgba(160,40,30,.8)', {sh: false}); g.restore();
        for (const sd of [-1, 1]) { circ(g, sd * s * .52, -s * 1.12, s * .12 + lw * .5, ink); circ(g, sd * s * .52, -s * 1.12, s * .12, '#f0c49e'); }
        dsPortrait(g, nm, 0, -s * 1.92, s * .38, {col});
        g.restore();
        if (!isMe && !clean) dsPill(g, x, y + s * .38, s * .36, nm, {fill: DS.paper});
        if (st.combo >= 3 && t > st.stum && !clean) dsPill(g, x + s * .78, y - s * 2.25 - h * s, s * .36, '×' + st.combo, {fill: '#ff9a3d', col: '#fff'});
      };
      const all = rivals.map((R, i) => {
        let st;
        if (R.sc) st = R.sc.state();
        else if (R.a) { const a = R.a; st = {d: a[1] / 100, ha: a[2], hd: a[3] / 100, stum: a[4], combo: a[5], landT: a[6]}; }
        else st = {d: 0, ha: -1, hd: 0, stum: -1, combo: 0, landT: 0};
        return {R, st, d: pos(st, t)};
      });
      const order = all.slice().sort((a, b) => b.d - a.d);
      all.forEach((e, i) => { const row = i, x = X(e.d), s = W * .105 * rowS(row);
        if (x > -s * 2 && x < W + s * 2) sackKid(x, rowY(row), s, e.R.n, e.R.col, e.st, false, e.R.rec ? .55 : 1);
        else if (!clean) { const right = x > W, ex = right ? W - W * .07 : W * .07, ey = rowY(row) - s, br = W * .04;
          g.beginPath(); g.moveTo(ex + (right ? br * 1.6 : -br * 1.6), ey); g.lineTo(ex + (right ? br * .7 : -br * .7), ey - br * .75); g.lineTo(ex + (right ? br * .7 : -br * .7), ey + br * .75); g.closePath(); g.fillStyle = e.R.col; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
          if (e.R.rec) { circ(g, ex, ey, br + 2.4, ink); circ(g, ex, ey, br, 'rgba(255,255,255,.85)'); } else dsPortrait(g, e.R.nm, ex, ey, br, {col: e.R.col});
          dsPill(g, ex, ey + br * 1.7, H * .024, (right ? '+' : '−') + nf(Math.abs(e.d - myD), 0) + ' m', {fill: DS.paper}); } });
      sackKid(X(myD), rowY(n - 1) + (n > 1 ? H * .015 : 0), W * .125, me, mcol, S, true, 1);
      // le rythme : un anneau sous mes pieds tant que c'est le bon moment pour retaper
      if (!this.mode && S.ha < 0 && t >= SC_GO && !S.ended && t > S.stum && !clean) { const gw = t - S.landT; if (gw < SC_PERF) { const k = gw / SC_PERF, ex = X(myD), ey = rowY(n - 1) + H * .015; g.beginPath(); g.ellipse(ex, ey, W * .11 * (1 - k * .4), W * .028 * (1 - k * .4), 0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 6; g.stroke(); g.strokeStyle = DS.good; g.lineWidth = 3.5; g.stroke(); } }
      // en haut : ma place, ma distance ; le décompte au départ
      if (!clean) {
        const rank = 1 + order.filter(e => e.d > myD + 1e-6).length;
        if (n > 1) dsPill(g, W * .04, H * .045, H * .045, mpRank(rank), {a: 'left', fill: rank === 1 ? DS.gold : rank === 2 ? '#e3e8f2' : rank === 3 ? '#e8b07a' : DS.paper, s: bump(rank, t)});
        dsPill(g, W * .96, H * .045, H * .045, nf(myD, 1) + ' m', {a: 'right', fill: DS.gold});
        if (t < SC_GO) { const k = SC_GO - t, nn = Math.min(3, Math.ceil(k / (SC_GO / 3))), ph = (k % (SC_GO / 3)) / (SC_GO / 3); g.save(); g.translate(W / 2, H * .2); g.scale(1 + ph * .4, 1 + ph * .4); dsText(g, String(nn), 0, 0, W * .2, DS.gold, {out: ink, ow: W * .03, sh: 'rgba(20,14,50,.5)'}); g.restore(); }
      }
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .085); drawPops(g, dt);
    },
    value: () => Math.round(S.d * 100),
    live: () => Math.round(S.d * 100), scoreTxt: () => `${ic('person-simple-run')} ${nf(S.d, 1)} m`,
    endTxt: v => `${nf(v / 100, 1)} m`,
    snap: t => [t, Math.round(S.d * 100), Math.round(S.ha * 1000) / 1000, Math.round(S.hd * 100), Math.round(S.stum * 1000) / 1000, S.combo, Math.round(S.landT * 1000) / 1000],
    apply(a) { const [, d, ha, hd, stum, combo, landT] = a; S.d = d / 100; S.ha = ha; S.hd = hd / 100; S.stum = stum; S.combo = combo; S.landT = landT; },
    ai(v, salt = 1) { const r = seedR(cfg, 601 + salt); plan = {dist: v / 100, jit: Array.from({length: 24}, () => r() * .06)}; },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => SC_DUR + .5,
  };
}
PLACE_GAMES.sac = {
  ghostRec: r => r.k,                                         // en arcade : ton record saute dans le couloir d'à côté
  name: 'La course en sac', rule: 'C’est la fête au jardin public : tout le monde dans son sac, sur la même ligne ! Touche pour sauter. Retouche dès que tu retombes : en rythme, tes sauts vont de plus en plus loin (une série de « Parfait ! »). Si tu tapes trop tôt, encore en l’air : patatras à l’atterrissage ! Le plus loin en 30 secondes gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 15000, 0)), key: v => v,
  fmt: v => nf(v / 100, 1) + ' m', sub: () => 'en 30 secondes',
  bot: () => { let d = 0, t = SC_GO, combo = 0; const skill = .45 + R() * .45; while (t < SC_DUR - SC_AIR) { const perf = R() < skill, gw = perf ? .04 + R() * .07 : .15 + R() * .2; if (R() < .04) { t += SC_FALL; combo = 0; continue; } combo = perf ? combo + 1 : gw < SC_OKW ? combo : 0; d += scHop(gw, combo - (perf ? 1 : 0)); t += gw + SC_AIR; } return Math.round(d * 100); },
  sim: progSim(v => Math.round(v / 100), SC_DUR * 1000), dur: () => SC_DUR * 1000,
  viz: s => { const n = s.fin !== undefined ? s.fin / 100 : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / 90 * 88).toFixed(1)}%">${ic('person-simple-run')}</i></span><span class="mv-txt">${s.wait ? '…' : nf(n) + ' m'}</span>`; },
  scene: sacScene,
};

// ================================================================ 3. LES FLÉCHETTES (au Maury) : une seule cible pour tout le monde
// Six fléchettes. Une ligne balaie la cible de gauche à droite : touche pour la bloquer ; puis une deuxième, de haut en bas :
// la fléchette part au croisement. Les fléchettes de tout le monde se plantent dans la MÊME cible, en direct, à leurs couleurs.
const FL_N = 6, FL_DUR = 60, FL_AUTO = 12, FL_FLY = .32, FL_WAIT = .75;
const FL_ORD = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const FL_RING = {bull: .06, outer: .13, t0: .55, t1: .635, d0: .91, d1: 1};
function flPlan(seed) {
  const r = mulberry((seed ^ 0x7d4a11) >>> 0);
  return Array.from({length: FL_N}, (_, i) => ({px: 1.75 - i * .1 + r() * .15, py: 1.55 - i * .09 + r() * .15, fx: r() * 6.283, fy: r() * 6.283}));
}
const flSweep = (per, ph, tt) => Math.sin(ph + 2 * Math.PI * tt / per) * 1.08;   // de −1,08 à 1,08 rayon
function flScore(x, y) {                                       // x, y en rayons (y vers le bas) → {pts, base, mult}
  const d = Math.hypot(x, y); if (d > FL_RING.d1) return {pts: 0, base: 0, mult: 0};
  if (d < FL_RING.bull) return {pts: 50, base: 50, mult: 1}; if (d < FL_RING.outer) return {pts: 25, base: 25, mult: 1};
  let a = Math.atan2(x, -y); if (a < 0) a += 2 * Math.PI; const base = FL_ORD[Math.floor(((a + Math.PI / 20) % (2 * Math.PI)) / (Math.PI / 10))];
  const mult = d >= FL_RING.t0 && d < FL_RING.t1 ? 3 : d >= FL_RING.d0 ? 2 : 1; return {pts: base * mult, base, mult};
}
const FL_ONE = (() => { const s = new Set([0, 25, 50]); for (let b = 1; b <= 20; b++) [1, 2, 3].forEach(m => s.add(b * m)); return [...s].sort((a, b) => a - b); })();
function flSpot(pts, r) {                                       // un endroit de la cible qui vaut pile pts
  if (pts === 0) { const a = r() * 6.283, d = 1.04 + r() * .1; return [Math.sin(a) * d, -Math.cos(a) * d]; }
  if (pts === 50) { const a = r() * 6.283, d = r() * FL_RING.bull * .8; return [Math.sin(a) * d, -Math.cos(a) * d]; }
  if (pts === 25) { const a = r() * 6.283, d = FL_RING.bull + (FL_RING.outer - FL_RING.bull) * (.2 + r() * .6); return [Math.sin(a) * d, -Math.cos(a) * d]; }
  const opts = []; FL_ORD.forEach((b, i) => [1, 2, 3].forEach(m => { if (b * m === pts) opts.push([i, m]); }));
  const [i, m] = opts[Math.floor(r() * opts.length)], a = (i + (r() - .5) * .7) * Math.PI / 10;
  const d = m === 3 ? lerp(FL_RING.t0, FL_RING.t1, .25 + r() * .5) : m === 2 ? lerp(FL_RING.d0, FL_RING.d1, .25 + r() * .5) : (r() < .5 ? lerp(FL_RING.outer, FL_RING.t0, .2 + r() * .6) : lerp(FL_RING.t1, FL_RING.d0, .2 + r() * .6));
  return [Math.sin(a) * d, -Math.cos(a) * d];
}
// une fléchette en 2,5D : la pointe plantée en (px, py), le corps qui sort vers nous dans la direction (dx, dy) ;
// le fût argenté moleté, la tige noire, l'empennage à la couleur du pote, contour encre
function flDart(g, px, py, col, s, dx, dy, a = 1, shadow = true) {
  const ink = DS.ink, L = s * 3.5, n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, nx = -uy, ny = ux;
  const P = k => [px + ux * L * k, py + uy * L * k];
  g.save(); g.globalAlpha *= a; g.lineCap = 'round'; g.lineJoin = 'round';
  if (shadow) { g.strokeStyle = 'rgba(15,8,4,.28)'; g.lineWidth = s * .55; g.beginPath(); g.moveTo(px, py); g.lineTo(px + ux * L * .35, py + L * .72); g.stroke(); }
  const [b0x, b0y] = P(.06), [b1x, b1y] = P(.4), [s1x, s1y] = P(.66), [f1x, f1y] = P(1);
  // le fût
  g.strokeStyle = ink; g.lineWidth = s * .7; g.beginPath(); g.moveTo(px, py); g.lineTo(b1x, b1y); g.stroke();
  g.strokeStyle = '#a9b0ba'; g.lineWidth = s * .48; g.beginPath(); g.moveTo(b0x, b0y); g.lineTo(b1x, b1y); g.stroke();
  g.strokeStyle = '#eef1f5'; g.lineWidth = s * .16; g.beginPath(); g.moveTo(b0x + nx * s * .1, b0y + ny * s * .1); g.lineTo(b1x + nx * s * .1, b1y + ny * s * .1); g.stroke();
  g.strokeStyle = 'rgba(40,40,60,.55)'; g.lineWidth = Math.max(.8, s * .08);
  for (let k = .14; k < .38; k += .06) { const [qx, qy] = P(k); g.beginPath(); g.moveTo(qx - nx * s * .22, qy - ny * s * .22); g.lineTo(qx + nx * s * .22, qy + ny * s * .22); g.stroke(); }
  g.strokeStyle = '#d9dde4'; g.lineWidth = s * .22; g.beginPath(); g.moveTo(px, py); g.lineTo(b0x, b0y); g.stroke();
  // la tige
  g.strokeStyle = ink; g.lineWidth = s * .42; g.beginPath(); g.moveTo(b1x, b1y); g.lineTo(s1x, s1y); g.stroke();
  g.strokeStyle = '#34343f'; g.lineWidth = s * .24; g.beginPath(); g.moveTo(b1x, b1y); g.lineTo(s1x, s1y); g.stroke();
  // l'empennage : deux ailes vues de biais, et la troisième par la tranche
  const wing = (sd, w, c) => { g.beginPath(); g.moveTo(s1x, s1y); g.lineTo(s1x + ux * L * .1 + nx * s * w * sd, s1y + uy * L * .1 + ny * s * w * sd); g.lineTo(f1x + nx * s * w * 1.1 * sd, f1y + ny * s * w * 1.1 * sd); g.lineTo(f1x, f1y); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = ink; g.lineWidth = Math.max(1.1, s * .14); g.stroke(); };
  wing(-1, .75, shade(col, -.22)); wing(1, 1.05, col);
  g.beginPath(); g.moveTo(s1x + ux * L * .08 + nx * s * .25, s1y + uy * L * .08 + ny * s * .25); g.lineTo(f1x + nx * s * .55, f1y + ny * s * .55); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1, s * .14); g.stroke();
  g.strokeStyle = ink; g.lineWidth = Math.max(1.2, s * .2); g.beginPath(); g.moveTo(s1x, s1y); g.lineTo(f1x - nx * s * .1 + ux * s * .2, f1y - ny * s * .1 + uy * s * .2); g.stroke();
  circ(g, px, py, Math.max(1, s * .2), '#120c08');
  g.restore();
}
// ma main, qui tient la prochaine fléchette (vue de derrière, pointe vers la cible) ; holding = false : la main vient de lâcher
function flHand(g, x, y, s, col, holding, tilt, dcol) {
  const ink = DS.ink, skin = '#eab48d', lw = Math.max(1.6, s * .06);
  g.save(); g.translate(x, y); g.rotate(tilt); g.lineJoin = 'round'; g.lineCap = 'round';
  // la manche
  rrect(g, -s * .5, -s * .25, s * 1, s * 1.6, s * .22); g.fillStyle = vgrad(g, -s * .25, s, [shade(col, .12), shade(col, -.15)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  rrect(g, -s * .52, -s * .3, s * 1.04, s * .22, s * .1); g.fillStyle = shade(col, .3); g.fill(); g.stroke();
  // le poing
  g.beginPath(); g.ellipse(0, -s * .62, s * .5, s * .42, 0, 0, Math.PI * 2); g.fillStyle = vgrad(g, -s * 1.04, -s * .2, [shade(skin, .1), shade(skin, -.12)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.strokeStyle = 'rgba(120,60,40,.55)'; g.lineWidth = lw * .7; for (const kx of [-.22, 0, .2]) { g.beginPath(); g.arc(s * kx, -s * .86, s * .1, Math.PI * .15, Math.PI * .85); g.stroke(); }
  if (holding) {
    // le fût et la pointe, au-dessus du poing, vers la cible
    g.strokeStyle = ink; g.lineWidth = s * .2; g.beginPath(); g.moveTo(s * .04, -s * .9); g.lineTo(s * .04, -s * 1.55); g.stroke();
    g.strokeStyle = '#b9c0c9'; g.lineWidth = s * .13; g.beginPath(); g.moveTo(s * .04, -s * .92); g.lineTo(s * .04, -s * 1.42); g.stroke();
    g.strokeStyle = '#eef1f5'; g.lineWidth = s * .04; g.beginPath(); g.moveTo(s * .0, -s * .95); g.lineTo(s * .0, -s * 1.4); g.stroke();
    g.strokeStyle = ink; g.lineWidth = s * .08; g.beginPath(); g.moveTo(s * .04, -s * 1.42); g.lineTo(s * .04, -s * 1.76); g.stroke();
    g.strokeStyle = '#dfe3e8'; g.lineWidth = s * .04; g.beginPath(); g.moveTo(s * .04, -s * 1.44); g.lineTo(s * .04, -s * 1.74); g.stroke();
    // la tige et l'empennage, qui pointent vers moi, devant le poing
    g.strokeStyle = ink; g.lineWidth = s * .14; g.beginPath(); g.moveTo(s * .04, -s * .95); g.lineTo(s * .04, -s * .62); g.stroke();
    g.strokeStyle = '#34343f'; g.lineWidth = s * .08; g.beginPath(); g.moveTo(s * .04, -s * .93); g.lineTo(s * .04, -s * .64); g.stroke();
    const wing = (sd, w, c) => { g.beginPath(); g.moveTo(s * .04, -s * .74); g.lineTo(s * (.04 + w * sd), -s * .62); g.lineTo(s * (.04 + w * 1.05 * sd), -s * .3); g.lineTo(s * .04, -s * .38); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .85; g.stroke(); };
    wing(-1, .3, shade(dcol, -.22)); wing(1, .36, dcol);
    g.beginPath(); g.moveTo(s * .04, -s * .74); g.lineTo(s * .04, -s * .3); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  }
  // le pouce et l'index qui pincent
  g.beginPath(); g.ellipse(-s * .2, -s * .98, s * .17, s * .26, -.5, 0, Math.PI * 2); g.fillStyle = skin; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.beginPath(); g.ellipse(s * .24, -s * 1, s * .15, s * .24, .45, 0, Math.PI * 2); g.fillStyle = shade(skin, -.04); g.fill(); g.stroke();
  g.restore();
}
function flechettesScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, rivals = [], shake = 0, pp = [], landT = [], rivT = {}; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const BC = () => [W / 2, H * .415], BR = () => Math.min(W * .355, H * .205);
  const sw = (axis, tt) => { const p = P[S.i]; return axis === 'x' ? flSweep(p.px, p.fx, tt) : flSweep(p.py, p.fy, tt); };
  const pop = (x, y, txt, col, big) => pp.push({x, y, txt, col, big, t: 0});
  function lock(t, val) {
    if (S.ph === 'x') { S.lx = val !== undefined ? val : sw('x', t - S.phT); S.ph = 'y'; S.phT = t; if (!this_.mode) L.snd('tick'); }
    else if (S.ph === 'y') { S.ly = val !== undefined ? val : sw('y', t - S.phT); S.ph = 'fly'; S.phT = t; if (!this_.mode) L.snd('swish'); this_.urgent = true; }
  }
  function land(t) {
    const sc = flScore(S.lx, S.ly); S.darts.push([S.lx, S.ly, sc.pts]); S.tot += sc.pts; S.ph = 'wait'; S.phT = t;
    if (!S.ghost) {
      const [cx, cy] = BC(), R0 = BR(), x = cx + S.lx * R0, y = cy + S.ly * R0;
      if (!this_.mode) { L.snd('thump'); L.vib(25); }
      fx.puff(x, y + 2, 5, 'rgba(235,214,170,.85)', 3);
      const txt = sc.pts === 50 ? 'DANS LE MILLE !' : sc.pts === 25 ? 'Bull !' : sc.mult === 3 ? `Triple ${sc.base} !` : sc.mult === 2 ? `Double ${sc.base} !` : sc.pts === 0 ? 'À côté…' : String(sc.pts);
      if (sc.pts >= 25 || sc.mult === 3) {
        ban.show(txt, sc.pts >= 50 ? DS.bad : DS.gold, `+${sc.pts}`, 1.2); fx.burst(x, y, sc.pts >= 50 ? 34 : 22, {kind: 'star', cols: [DS.gold, '#fff', mcol], sp: 230, life: .8, grav: 160, sz: 6});
        if (sc.pts >= 50) fx.burst(W / 2, H * .2, 40, {kind: 'confetti', cols: [DS.gold, '#fff', mcol, DS.good], sp: 260, life: 1.2, grav: 300});
        fx.ring(x, y, DS.gold, R0 * .35, .5, 4); if (!this_.mode) L.snd(sc.pts >= 50 ? 'fanfare' : 'ding', 1.3); shake = .8;
      } else { pop(x, y - 16, sc.pts ? (sc.mult === 2 ? `Double ! +${sc.pts}` : `+${sc.pts}`) : 'À côté…', sc.pts ? (sc.mult === 2 ? DS.gold : '#fff') : DS.bad, sc.mult === 2); if (sc.mult === 2) fx.ring(x, y, DS.gold, R0 * .25, .4, 3); }
      this_.urgent = true;
    }
  }
  let this_ = null;
  // le décor : l'arrière-salle du Dyonisos (papier peint vert, lambris), le néon, le meuble de la cible, la cible, l'étagère, l'ardoise
  function paintBg(g) {
    const ink = DS.ink, [cx, cy] = BC(), R0 = BR(), ly = H * .69, sy0 = H * .728, sy1 = H * .875;
    g.fillStyle = vgrad(g, 0, H * .7, ['#1d4a3b', '#163c31', '#10302a']); g.fillRect(0, 0, W, H);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.06)'; g.fillRect(W * i / 9, 0, W / 9, H * .7); }
    g.fillStyle = 'rgba(214,190,120,.12)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) { const x = W * (i + .5) / 9, y = H * .02 + j * H * .08 + (i % 2) * H * .04; g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x + 3.5, y); g.lineTo(x, y + 5); g.lineTo(x - 3.5, y); g.closePath(); g.fill(); }
    // le lambris du bas
    g.fillStyle = vgrad(g, H * .7, H, ['#7d4b29', '#5c341c']); g.fillRect(0, H * .7, W, H * .3);
    for (let i = 0; i < 4; i++) { const x = W * (.03 + i * .245), w = W * .2; rrect(g, x, H * .73, w, H * .25, 4); g.fillStyle = 'rgba(0,0,0,.12)'; g.fill(); g.strokeStyle = 'rgba(255,220,170,.15)'; g.lineWidth = 1.5; g.stroke(); }
    // la lumière chaude sur la cible
    const gl = g.createRadialGradient(cx, cy - R0 * .2, R0 * .4, cx, cy, R0 * 2.4); gl.addColorStop(0, 'rgba(255,205,130,.38)'); gl.addColorStop(1, 'rgba(255,205,130,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
    // le néon
    const ny = H * .072, nsz = Math.min(W * .095, H * .052);
    g.font = `400 ${nsz}px ${DS.title}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const nw = g.measureText('Les fléchettes').width;
    rrect(g, W / 2 - nw / 2 - nsz * .5, ny - nsz * .72, nw + nsz, nsz * 1.44, nsz * .3); g.fillStyle = 'rgba(10,20,18,.55)'; g.fill(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 2; g.stroke();
    for (const [x0, y0] of [[W / 2 - nw / 2 - nsz * .3, ny - nsz * .55], [W / 2 + nw / 2 + nsz * .3, ny - nsz * .55]]) circ(g, x0, y0, 2.2, '#9aa0a8');
    g.save(); g.shadowColor = '#ff4f9a'; g.shadowBlur = 18; g.lineJoin = 'round'; g.strokeStyle = '#ff5ea6'; g.lineWidth = nsz * .16; g.strokeText('Les fléchettes', W / 2, ny); g.shadowBlur = 6; g.strokeText('Les fléchettes', W / 2, ny); g.restore();
    g.strokeStyle = '#ffe3f0'; g.lineWidth = nsz * .05; g.strokeText('Les fléchettes', W / 2, ny);
    // le meuble de la cible : panneau de bois en relief
    const mh = R0 * 1.34, mx0 = cx - mh, my0 = cy - mh;
    rrect(g, mx0 + 3, my0 + 8, mh * 2, mh * 2, 18); g.fillStyle = 'rgba(8,10,8,.35)'; g.fill();
    rrect(g, mx0, my0, mh * 2, mh * 2, 18); g.fillStyle = vgrad(g, my0, my0 + mh * 2, ['#9a6238', '#7a4826', '#653a1e']); g.fill();
    g.save(); rrect(g, mx0, my0, mh * 2, mh * 2, 18); g.clip(); g.strokeStyle = 'rgba(60,30,12,.25)'; g.lineWidth = 1.2;
    for (let i = 0; i < 26; i++) { const x = mx0 + mh * 2 * i / 26 + Math.sin(i * 7.3) * 3; g.beginPath(); g.moveTo(x, my0); g.bezierCurveTo(x + 6, my0 + mh * .7, x - 6, my0 + mh * 1.3, x + 2, my0 + mh * 2); g.stroke(); }
    g.fillStyle = 'rgba(255,230,190,.16)'; g.fillRect(mx0, my0, mh * 2, 4); g.restore();
    rrect(g, mx0, my0, mh * 2, mh * 2, 18); g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke();
    rrect(g, mx0 + 8, my0 + 8, mh * 2 - 16, mh * 2 - 16, 12); g.fillStyle = vgrad(g, my0, my0 + mh * 2, ['#3b2516', '#4a2e18']); g.fill(); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2; g.stroke();
    // la cible : l'épaisseur, le cerclage noir, les numéros, le sisal, les secteurs, les fils
    circ(g, cx + 2, cy + 7, R0 * 1.25, 'rgba(0,0,0,.45)');
    circ(g, cx, cy + 4, R0 * 1.24, '#0d0d0d');
    const rim = g.createRadialGradient(cx - R0 * .3, cy - R0 * .4, R0 * .2, cx, cy, R0 * 1.3); rim.addColorStop(0, '#363636'); rim.addColorStop(1, '#151515');
    g.beginPath(); g.arc(cx, cy, R0 * 1.24, 0, Math.PI * 2); g.fillStyle = rim; g.fill(); g.strokeStyle = ink; g.lineWidth = 2.5; g.stroke();
    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI / 2 + (i - .5) * Math.PI / 10, a1 = a0 + Math.PI / 10, dark = i % 2 === 0;
      const seg = (r0, r1, col) => { g.beginPath(); g.arc(cx, cy, R0 * r1, a0, a1); g.arc(cx, cy, R0 * r0, a1, a0, true); g.closePath(); g.fillStyle = col; g.fill(); };
      seg(FL_RING.outer, FL_RING.t0, dark ? '#242424' : '#f1e4c6'); seg(FL_RING.t0, FL_RING.t1, dark ? '#d23a32' : '#1f9a55'); seg(FL_RING.t1, FL_RING.d0, dark ? '#242424' : '#f1e4c6'); seg(FL_RING.d0, FL_RING.d1, dark ? '#d23a32' : '#1f9a55');
      const am = -Math.PI / 2 + i * Math.PI / 10; dsText(g, String(FL_ORD[i]), cx + Math.cos(am) * R0 * 1.12, cy + Math.sin(am) * R0 * 1.12, R0 * .13, '#f4f4f4', {sh: false, out: '#0b0b0b', ow: 2});
    }
    circ(g, cx, cy, R0 * FL_RING.outer, '#1f9a55'); circ(g, cx, cy, R0 * FL_RING.bull, '#d23a32');
    g.save(); g.beginPath(); g.arc(cx, cy, R0, 0, Math.PI * 2); g.clip(); dsGrain(g, W, H, .1);
    const sh = g.createLinearGradient(cx - R0, cy - R0, cx + R0, cy + R0); sh.addColorStop(0, 'rgba(255,240,210,.14)'); sh.addColorStop(.5, 'rgba(255,240,210,0)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = sh; g.fillRect(cx - R0, cy - R0, R0 * 2, R0 * 2); g.restore();
    g.strokeStyle = '#c6ccd4'; g.lineWidth = 1.1;
    for (const r2 of [FL_RING.outer, FL_RING.t0, FL_RING.t1, FL_RING.d0, FL_RING.d1]) { g.beginPath(); g.arc(cx, cy, R0 * r2, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < 20; i++) { const a = -Math.PI / 2 + (i - .5) * Math.PI / 10; line(g, cx + Math.cos(a) * R0 * FL_RING.outer, cy + Math.sin(a) * R0 * FL_RING.outer, cx + Math.cos(a) * R0, cy + Math.sin(a) * R0, 'rgba(198,204,212,.85)', 1); }
    g.beginPath(); g.arc(cx, cy, R0 * FL_RING.bull, 0, Math.PI * 2); g.strokeStyle = '#c6ccd4'; g.stroke();
    g.beginPath(); g.arc(cx, cy, R0 * 1.2, Math.PI * 1.1, Math.PI * 1.45); g.strokeStyle = 'rgba(255,255,255,.22)'; g.lineWidth = 3; g.stroke();
    // l'étagère : la craie, le chiffon, la pinte
    rrect(g, W * .03, ly + H * .028, W * .94, H * .012, 2); g.fillStyle = 'rgba(0,0,0,.3)'; g.fill();
    rrect(g, W * .03, ly, W * .94, H * .016, 3); g.fillStyle = vgrad(g, ly, ly + H * .016, ['#c78a52', '#a66b3a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    rrect(g, W * .03, ly + H * .016, W * .94, H * .014, 3); g.fillStyle = vgrad(g, ly + H * .016, ly + H * .03, ['#7a4a26', '#5e3519']); g.fill(); g.stroke();
    rrect(g, W * .7, ly - H * .008, W * .05, H * .01, 2); g.fillStyle = '#f2efe6'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
    { const px = W * .905, pw = W * .062, ph = H * .056, pb = ly + H * .004; dsShadow(g, px, pb, pw * .7, 3, .3);
      g.beginPath(); g.moveTo(px - pw / 2, pb - ph); g.lineTo(px - pw * .42, pb); g.lineTo(px + pw * .42, pb); g.lineTo(px + pw / 2, pb - ph); g.closePath(); g.fillStyle = vgrad(g, pb - ph, pb, ['#ffcf4a', '#e89a1c']); g.fill();
      g.fillStyle = '#fffaf0'; rrect(g, px - pw * .54, pb - ph - pw * .3, pw * 1.08, pw * .42, pw * .2); g.fill();
      g.beginPath(); g.moveTo(px - pw / 2, pb - ph - pw * .1); g.lineTo(px - pw * .42, pb); g.lineTo(px + pw * .42, pb); g.lineTo(px + pw / 2, pb - ph - pw * .1); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(px - pw * .3, pb - ph * .85, pw * .1, ph * .7); }
    // l'ardoise des scores, dans son cadre de bois
    rrect(g, W * .04 + 2, sy0 + 5, W * .92, sy1 - sy0, 10); g.fillStyle = 'rgba(0,0,0,.35)'; g.fill();
    rrect(g, W * .04, sy0, W * .92, sy1 - sy0, 10); g.fillStyle = vgrad(g, sy0, sy1, ['#a8703f', '#83522b']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.stroke();
    rrect(g, W * .04 + 6, sy0 + 6, W * .92 - 12, sy1 - sy0 - 12, 6); g.fillStyle = vgrad(g, sy0, sy1, ['#2f3b35', '#24302a']); g.fill(); g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 1.5; g.stroke();
    g.save(); rrect(g, W * .04 + 6, sy0 + 6, W * .92 - 12, sy1 - sy0 - 12, 6); g.clip(); g.fillStyle = 'rgba(255,255,255,.05)';
    for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(W * (.15 + i * .12), sy0 + (sy1 - sy0) * (.3 + (i % 3) * .2), W * .09, H * .012, -.2, 0, Math.PI * 2); g.fill(); } g.restore();
    dsVignette(g, W, H, .3);
  }
  return {
    dur: FL_DUR, skin: 'ds', hint: 'Touche pour bloquer la ligne, deux fois : la fléchette part au croisement',
    init(w, h) { W = w; H = h; this_ = this; P = flPlan(cfg.seed); S = {i: 0, ph: 'wait', phT: .2, lx: 0, ly: 0, darts: [], tot: 0, end: 0, ghost: !!this._ghost}; fx = mkFx2(); ban = dsBanner(); pp = []; landT = []; rivT = {}; if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, flechettesScene, cfg, W, H); this._bump = dsBump(); },
    down(x, y, t) { if (this.mode || S.end) return; if (S.ph === 'x' || S.ph === 'y') lock(t); },
    step(dt, t) {                                               // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
      const lt = this._lt === undefined ? 0 : this._lt;
      if (this.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) this._step(1 / 30, tt);
      this._lt = t; this._step(dt, t);
    },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.end) { if (t - S.end > 1.6) this.over = true; return; }
      if (S.ph === 'wait' && t - S.phT >= (S.darts.length ? FL_WAIT : .8)) { if (S.darts.length >= FL_N) { S.end = t; if (!S.ghost && !this.mode) { ban.show('Six fléchettes !', DS.gold, `${S.tot} points`, 1.6); L.snd('cheer'); } } else { if (S.darts.length) S.i = S.darts.length; S.ph = 'x'; S.phT = t; } }
      else if ((S.ph === 'x' || S.ph === 'y') && this.mode === 'ai' && plan) { const p = plan[S.i]; if (t - S.phT >= p.w[S.ph === 'x' ? 0 : 1]) lock(t, S.ph === 'x' ? p.x : p.y); }
      else if ((S.ph === 'x' || S.ph === 'y') && t - S.phT >= FL_AUTO) lock(t);   // personne ne tape : la main part toute seule
      if (S.ph === 'fly' && t - S.phT >= FL_FLY) land(t);
      if (t >= FL_DUR - .05 && !S.end) S.end = t;
    },
    draw(g, t) {
      const dt = 1 / 60, [cx, cy] = BC(), R0 = BR(), ink = DS.ink, clean = !!window.__thumbClean;
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 7 * shake, (Math.random() - .5) * 5 * shake); shake = Math.max(0, shake - .05); }
      const bk = 'dart2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, paintBg);
      // les fléchettes plantées : celles des autres à leurs couleurs, puis les miennes (plus grosses) ; elles vibrent en arrivant
      const wob = t0 => { if (t0 === undefined) return 0; const k = t - t0; return k < 0 || k > .7 ? 0 : Math.sin(k * 38) * Math.exp(-k * 6) * .35; };
      const plant = (d, col, s, a, t0) => { const w = wob(t0), c = Math.cos(w), sn = Math.sin(w), dx = .5 * c - .86 * sn, dy = .5 * sn + .86 * c; flDart(g, cx + d[0] * R0, cy + d[1] * R0, col, s, dx, dy, a); };
      const boards = rivals.map(R => {
        let darts = [], tot = 0;
        if (R.sc) { const st = R.sc.state(); darts = st.darts; tot = st.tot; }
        else if (R.a) { const a = R.a; tot = a[1]; for (let i = 0; i < a[2]; i++) darts.push([a[4 + i * 2] / 1000, a[5 + i * 2] / 1000]); }
        const lt = rivT[R.n] || (rivT[R.n] = []); for (let i = lt.length; i < darts.length; i++) lt[i] = t;
        return {R, darts, tot, lt};
      });
      for (let i = landT.length; i < S.darts.length; i++) landT[i] = t;
      boards.forEach(b => b.darts.forEach((d, i) => plant(d, b.R.col, W * .019, i >= b.darts.length - 2 ? .95 : .7, b.lt[i])));
      S.darts.forEach((d, i) => plant(d, mcol, W * .028, 1, landT[i]));
      // les lignes qui balaient : verticale, puis horizontale ; la croix au croisement ; le petit chrono de la main qui part seule
      const live = !this.mode && !S.end && (S.ph === 'x' || S.ph === 'y');
      if (live) {
        const tt = t - S.phT, xv = S.ph === 'x' ? sw('x', tt) : S.lx, yv = S.ph === 'y' ? sw('y', tt) : null, px = cx + xv * R0, ext = R0 * 1.28;
        const beam = (x0, y0, x1, y1, on) => { g.save(); g.lineCap = 'round';
          if (on) { g.strokeStyle = hexA(mcol, .35); g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
          g.strokeStyle = ink; g.lineWidth = on ? 5.5 : 4.5; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
          g.strokeStyle = on ? '#ffffff' : DS.gold; g.lineWidth = on ? 3 : 2.4; if (!on) g.setLineDash([7, 6]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore(); };
        beam(px, cy - ext, px, cy + ext, S.ph === 'x');
        if (yv !== null) { const py = cy + yv * R0; beam(cx - ext, py, cx + ext, py, true);
          const pul = 1 + Math.sin(t * 16) * .12; circ(g, px, py, 8.5 * pul, ink); circ(g, px, py, 6.5 * pul, DS.gold); circ(g, px, py, 2.4, ink); }
        const k = clamp01(tt / FL_AUTO), [tx0, ty0] = S.ph === 'x' ? [px, cy - ext - 12] : [cx + ext - 4, cy + yv * R0 - 14];
        circ(g, tx0, ty0, 9.5, ink); circ(g, tx0, ty0, 8, DS.paper);
        g.beginPath(); g.moveTo(tx0, ty0); g.arc(tx0, ty0, 6.5, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.closePath(); g.fillStyle = k > .7 ? DS.bad : mcol; g.fill();
      }
      // la fléchette en vol, partie de ma main
      const hx0 = W / 2 + (S.ph === 'x' && live ? sw('x', t - S.phT) : S.lx) * W * .1;
      if (S.ph === 'fly' && !S.ghost) {
        const k = clamp01((t - S.phT) / FL_FLY), x0 = W / 2 + S.lx * W * .1, y0 = H * .9, ex = cx + S.lx * R0, ey = cy + S.ly * R0;
        const x = lerp(x0, ex, easeOut(k)), y = lerp(y0, ey, easeOut(k)) - Math.sin(k * Math.PI) * H * .05, s = W * .028 * (2 - 1 * k);
        const vx = ex - x0, vy = ey - y0, vn = Math.hypot(vx, vy) || 1; flDart(g, x, y, mcol, s, lerp(-vx / vn, .5, k * k), lerp(-vy / vn, .86, k * k), 1, false);
      }
      g.restore();
      // les fléchettes qui me restent, posées sur l'étagère
      const used = S.darts.length + (S.ph === 'fly' ? 1 : 0), ly = H * .69;
      for (let j = used; j < FL_N; j++) flDart(g, W * (.075 + j * .085), ly - 4, mcol, W * .019, 1, -.1, 1, false);
      // ma main
      if (!S.end && !S.ghost) {
        const thr = S.ph === 'fly' ? clamp01((t - S.phT) / FL_FLY) : S.ph === 'wait' && S.darts.length ? clamp01(1 - (t - S.phT) / .35) : 0;
        const hold = S.ph === 'x' || S.ph === 'y' || (S.ph === 'wait' && t - S.phT > .3) || (S.ph === 'wait' && !S.darts.length);
        const hs = H * .068, hx = S.ph === 'fly' || S.ph === 'wait' ? W / 2 + S.lx * W * .1 * (1 - (S.ph === 'wait' ? clamp01((t - S.phT) / .5) : 0)) : hx0;
        flHand(g, hx, H * 1.005 - thr * H * .035 + Math.sin(t * 2.4) * 1.5, hs, mcol, hold && used < FL_N, (hx - W / 2) / W * .5 - thr * .12, mcol);
      }
      // l'ardoise : tout le monde, classé, à la craie
      const rows = [{n: me, col: mcol, tot: S.tot, k: S.darts.length, me: true}, ...boards.map(b => ({n: b.R.n, col: b.R.col, tot: b.tot, k: b.darts.length}))].sort((a, b) => b.tot - a.tot);
      const head = rows.length <= 2;
      if (head) { dsText(g, 'Ce soir au Dyonisos : tournoi de fléchettes', W / 2, H * .728 + 20, Math.min(W * .042, H * .024), 'rgba(238,242,236,.8)', {f: DS.hand, sh: false, mw: W * .8}); line(g, W * .2, H * .728 + 31, W * .8, H * .728 + 31, 'rgba(238,242,236,.3)', 1.5); }
      const sy0 = H * .728 + 9 + (head ? 28 : 0), sh = H * .875 - H * .728 - 18 - (head ? 28 : 0), cols = rows.length > 4 ? 2 : 1, per = Math.ceil(rows.length / cols), rh = Math.min(H * .034, sh / per), cw = (W * .92 - 20) / cols;
      rows.forEach((r2, i) => {
        const c = Math.floor(i / per), x0 = W * .04 + 10 + c * cw, y = sy0 + (i % per) * rh + rh / 2 + (sh - per * rh) / 2, chalk = r2.me ? '#ffe9a0' : '#eef2ec', fs = rh * .62;
        dsText(g, `${i + 1}.`, x0 + fs * .45, y + 1, fs * .9, 'rgba(238,242,236,.7)', {f: DS.hand, sh: false});
        dsPortrait(g, r2.n, x0 + fs * 1.55, y, rh * .36, {col: r2.col});
        dsText(g, r2.n, x0 + fs * 2.35, y + 1, fs, chalk, {f: DS.hand, a: 'left', sh: false, mw: cw * (cols > 1 ? .32 : .36)});
        const tx = x0 + cw * (cols > 1 ? .56 : .55); g.strokeStyle = chalk; g.lineCap = 'round';
        for (let j = 0; j < FL_N; j++) { g.globalAlpha = j < r2.k ? .95 : .18; g.lineWidth = Math.max(1.4, rh * .09); g.beginPath(); g.moveTo(tx + j * rh * (cols > 1 ? .34 : .44), y + rh * .26); g.lineTo(tx + j * rh * (cols > 1 ? .34 : .44) + rh * .12, y - rh * .26); g.stroke(); }
        g.globalAlpha = 1;
        dsText(g, String(r2.tot), x0 + cw - 8, y + 1, fs * 1.1, chalk, {f: DS.hand, a: 'right', sh: false});
      });
      if (!clean) {
        if (!this.mode && !S.end && S.i === 0 && !S.darts.length && (S.ph === 'x' || S.ph === 'y')) dsPill(g, W / 2, H * .132, H * .038, S.ph === 'x' ? 'Touche pour bloquer la ligne' : 'Encore une fois : la fléchette part !', {fill: DS.paper});
        dsPill(g, W * .955, H * .945, H * .044, `${S.tot} pt${S.tot > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.tot, t) : 1});
        dsPill(g, W * .045, H * .945, H * .036, `Fléchette ${Math.min(FL_N, used + (S.ph === 'fly' ? 0 : 1))}/${FL_N}`, {a: 'left', fill: DS.paper});
      }
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, (p.big ? W * .06 : W * .055) * (p.t < .12 ? .6 + p.t / .12 * .4 : 1), p.col, {out: ink, ow: 4, sh: false}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .2, dt, W * .085);
    },
    value: () => S.tot,
    live: () => S.tot, scoreTxt: () => `${ic('target')} ${S.tot} pts`,
    endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, S.tot, S.darts.length, ['wait', 'x', 'y', 'fly'].indexOf(S.ph), ...S.darts.flatMap(d => [Math.round(d[0] * 1000), Math.round(d[1] * 1000)])],
    apply(a) { const [, tot, nd, ph] = a; S.tot = tot; const was = S.darts.length; S.darts = []; for (let i = 0; i < nd; i++) S.darts.push([a[4 + i * 2] / 1000, a[5 + i * 2] / 1000, 0]); S.ph = ['wait', 'x', 'y', 'fly'][ph] || 'wait'; if (nd > was && nd) { const d = S.darts[nd - 1], sc = flScore(d[0], d[1]); if (sc.pts >= 25 || sc.mult === 3) ban.show(sc.pts >= 50 ? 'Dans le mille !' : sc.mult === 3 ? `Triple ${sc.base} !` : 'Bull !', DS.gold, null, .8); } },
    ai(v, salt = 1) {                                           // un bot : six fléchettes qui font pile v
      const r = seedR(cfg, 811 + salt), can = [new Set([0])];
      for (let n = 1; n <= FL_N; n++) { const s = new Set(); for (const a of can[n - 1]) for (const b of FL_ONE) s.add(a + b); can.push(s); }
      if (!can[FL_N].has(v)) v = [...can[FL_N]].reduce((b, x) => Math.abs(x - v) < Math.abs(b - v) ? x : b, 0);
      const pts = []; let left = v;
      for (let n = FL_N; n >= 1; n--) { const ok = FL_ONE.filter(x => x <= left && can[n - 1].has(left - x)); const pref = ok.filter(x => x <= 20 || x === 25 || x % 3 === 0 && x <= 60); const pool = pref.length && r() < .8 ? pref : ok; const x = pool[Math.floor(r() * pool.length)]; pts.push(x); left -= x; }
      plan = pts.sort(() => r() - .5).map(p => { const [x, y] = flSpot(p, r); return {x, y, w: [.45 + r() * .9, .4 + r() * .9]}; });
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => FL_DUR,
  };
}
PLACE_GAMES.flechettes = {
  name: 'Les fléchettes', rule: 'Dans l’arrière-salle du Dyonisos, tout le monde lance sur la même cible, en même temps ! Six fléchettes chacun. Une ligne balaie la cible de gauche à droite : touche pour la bloquer. Puis une deuxième, de haut en bas : touche encore, et la fléchette part au croisement. Anneau extérieur : double ; anneau du milieu : triple ; le centre : 25, et 50 dans le mille. Le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 360, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en six fléchettes',
  bot: () => { const sk = .14 + R() * .22; let tot = 0; for (let i = 0; i < FL_N; i++) { const a = R() * 6.283, e = Math.sqrt(-2 * Math.log(1 - R() * .999)) * sk; tot += flScore(Math.sin(a) * e, -.6 + Math.cos(a) * e).pts; } return tot; },
  sim: progSim(v => v, 20000), dur: () => 20000,
  viz: s => `<span class="mv-txt">${ic('target')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: flechettesScene,
};
