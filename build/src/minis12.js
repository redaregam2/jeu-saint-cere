// ================================================================ ENCORE DES JEUX « TOUS SUR LE MÊME ÉCRAN » (Mario Party, version Saint-Céré)
// 4. LE MAIRE A DIT : le « Jacques a dit » du balcon de la mairie (drapeau rouge, drapeau bleu… et les pièges)
// 5. LES RADEAUX DE LA BAVE : au pied du Saut-Grand, saute sur le radeau de la bonne couleur avant qu'il ne coule (les autres coulent)
// 6. LA PLUIE DE CAPSULES : sous la Halle, attrape les capsules qui tombent dans ta pinte, évite les guêpes
// Même règle que les autres : une seule graine pour tout le monde, chacun joue sur son téléphone, les autres ne sont qu'affichés.

// ---------- outils communs
function mpMyOrd(q) {                                          // ma place dans l'ordre de la partie (le même rang sur tous les téléphones)
  const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx;
  return CTX ? Math.max(0, CTX.list.findIndex(e => !e.rec && (e.q === q || (q && e.q.n === q.n)))) : 0;
}
function mpLine(rivals, myOrd) {                               // tout le monde dans l'ordre de la partie, moi compris ; mon record juste à côté de moi
  const L = rivals.filter(R => !R.rec).map(R => ({R, o: R.ord})); L.push({me: true, o: myOrd}); L.sort((a, b) => a.o - b.o);
  rivals.filter(R => R.rec).forEach(R => L.splice(L.findIndex(e => e.me) + 1, 0, {R}));
  return L;
}
function mpStep(self, dt, t) {                                 // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
  const lt = self._lt === undefined ? 0 : self._lt;
  if (self.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) self._step(1 / 30, tt);
  self._lt = t; self._step(dt, t);
}
function mpHeart(g, x, y, s, col) {
  g.beginPath(); g.moveTo(x, y + s * .32); g.bezierCurveTo(x - s * .62, y - s * .12, x - s * .28, y - s * .62, x, y - s * .24);
  g.bezierCurveTo(x + s * .28, y - s * .62, x + s * .62, y - s * .12, x, y + s * .32); g.fillStyle = col; g.fill();
}
function mpToi(g, x, y, s, t) {                                // la flèche « TOI » au-dessus de ma tête (style du kit : jaune, contour encre)
  const ay = y - Math.sin(t * 5) * s * .08;
  g.beginPath(); g.moveTo(x, ay + s * .34); g.lineTo(x - s * .22, ay + s * .04); g.lineTo(x + s * .22, ay + s * .04); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
  dsPanel(g, x - s * .52, ay - s * .4, s * 1.04, s * .46, {fill: DS.gold, r: s * .2, lip: 2, ew: 2}); dsText(g, 'TOI', x, ay - s * .16, s * .3, DS.ink, {sh: false});
}
function mpTag(g, x, y, s, nm, W) {                            // le nom sous un joueur
  const tw = Math.min(W * .22, s * 3.2); rr(g, x - tw / 2, y, tw, s * .42, s * .2, 'rgba(10,8,30,.55)'); txf(g, nm, x, y + s * .21, s * .27, '#fff', {w: 700, mw: tw * .92});
}
function mpMark(g, x, y, s, ok, k) {                           // ✓ ou ✗ au-dessus de la tête, qui saute puis s'efface
  if (k < 0 || k > 1) return; const a = k > .7 ? (1 - k) / .3 : 1, sc = k < .15 ? .6 + k / .15 * .5 : 1.1 - Math.min(.1, (k - .15));
  g.save(); g.globalAlpha = clamp01(a); dsMark(g, x, y, s * .28 * sc, ok); g.restore();
}
// le plan d'un bot dans un jeu à éliminations : quelles manches il rate pour finir pile à v (N manches, « lives » erreurs permises)
function mpFails(N, lives, v, r) {
  v = Math.max(0, Math.min(N, Math.round(v))); const ok = new Array(N).fill(1);
  const pick = (n, m) => { const idx = [...Array(n).keys()]; for (let f = 0; f < m && idx.length; f++) ok[idx.splice(Math.floor(r() * idx.length), 1)[0]] = 0; };
  if (N - v <= lives - 1) pick(N, N - v);                      // il tient jusqu'au bout, avec quelques ratés
  else { const last = v + lives - 1; ok[last] = 0; pick(last, lives - 1); }   // il est éliminé juste après sa v-ième réussite
  return ok;
}

// ================================================================ 4. LE MAIRE A DIT : le balcon de la mairie
// Le maire, écharpe tricolore et porte-voix, donne des ordres : « Le maire a dit : ROUGE ! » → lève le drapeau rouge (à gauche).
// « Le maire a dit : BLEU ! » → le bleu (à droite). Mais s'il crie juste « ROUGE ! » sans « Le maire a dit », on ne bouge pas !
// Plus ça va, plus c'est rapide, et le mot finit même écrit dans l'autre couleur. Trois cœurs ; le plus d'ordres réussis gagne.
const MA_N = 18, MA_LIVES = 3, MA_GO = 4.4, MA_RED = '#e63946', MA_BLUE = '#2f6fdb';
function mairePlan(seed) {
  const r = mulberry((seed ^ 0x6d616972) >>> 0), O = []; let t = MA_GO, lastTrap = true;
  for (let k = 0; k < MA_N; k++) {
    const f = k / (MA_N - 1), win = 1.5 - .82 * f;           // le temps pour répondre : de 1,5 s à 0,7 s
    const trap = k > 1 && !lastTrap && r() < (k < 6 ? .2 : .3);
    const c = r() < .5 ? 0 : 1, ink = k >= 6 && r() < .45 ? 1 - c : c;   // à partir du 7e ordre, le mot peut être écrit dans l'autre couleur
    O.push({t, win, trap, c, ink}); lastTrap = trap; t += win + .5 + r() * .3;
  }
  return {O, end: t + .3};
}
// un pote avec ses deux drapeaux : rouge dans la main à gauche de l'écran, bleu à droite. up : 0 aucun levé, 1 rouge, 2 bleu
function flagKid(g, x, y, s, n, col, up, k, alpha = 1, out = false) {
  g.save(); g.globalAlpha = alpha; g.translate(x, y); if (out) g.translate(0, s * .55);
  const ink = DS.ink, skin = '#f2c49e', dk = shade(col, -.3), lw = Math.max(1.6, s * .05); g.lineCap = 'round'; g.lineJoin = 'round';
  for (const sd of [-1, 1]) {                                     // les jambes et les baskets
    g.beginPath();
    if (out) { g.moveTo(sd * s * .16, -s * .62); g.lineTo(sd * s * .5, -s * .48); g.lineTo(sd * s * .55, -s * .05); }
    else { g.moveTo(sd * s * .16, -s * .62); g.quadraticCurveTo(sd * s * .22, -s * .32, sd * s * .14, 0); }
    g.strokeStyle = ink; g.lineWidth = s * .2 + lw * 2; g.stroke(); g.strokeStyle = '#34406a'; g.lineWidth = s * .2; g.stroke();
    const fx2 = sd * s * (out ? .6 : .18), fy2 = -s * (out ? .03 : 0); ell(g, fx2, fy2, s * .15 + lw, s * .08 + lw, ink); ell(g, fx2, fy2, s * .15, s * .08, '#fbfbf7');
  }
  rr(g, -s * .36, -s * 1.4, s * .72, s * .82, s * .22, col, ink, lw); rr(g, -s * .36, -s * .72, s * .72, s * .1, s * .04, dk, ink, lw * .8);
  g.save(); rrect(g, -s * .36, -s * 1.4, s * .72, s * .82, s * .22); g.clip(); g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(-s * .16, -s * 1.15, s * .12, s * .3, -.3, 0, 7); g.fill(); g.restore();
  for (const sd of [-1, 1]) {
    const raised = (sd < 0 && up === 1) || (sd > 0 && up === 2), fc = sd < 0 ? MA_RED : MA_BLUE;
    const ex = sd * s * (raised ? .55 : .5), ey = raised ? -s * 1.95 : -s * .78;
    const arm = () => { g.beginPath(); g.moveTo(sd * s * .3, -s * 1.25); g.quadraticCurveTo(sd * s * .58, -s * (raised ? 1.5 : 1.05), ex, ey); };
    arm(); g.strokeStyle = ink; g.lineWidth = s * .17 + lw * 2; g.stroke(); arm(); g.strokeStyle = col; g.lineWidth = s * .17; g.stroke();
    const tx2 = raised ? ex + sd * s * .06 : ex + sd * s * .3, ty2 = raised ? ey - s * .8 : ey + s * .42, wv = Math.sin(k * 13 + sd) * s * (raised ? .07 : .02);
    line(g, ex, ey, tx2, ty2, ink, s * .07 + lw * 1.6); line(g, ex, ey, tx2, ty2, '#8a5a32', s * .07);
    g.beginPath();
    if (raised) { g.moveTo(tx2, ty2); g.quadraticCurveTo(tx2 + sd * s * .28, ty2 + wv, tx2 + sd * s * .55, ty2 + s * .06 + wv); g.lineTo(tx2 + sd * s * .55, ty2 + s * .4 + wv); g.quadraticCurveTo(tx2 + sd * s * .28, ty2 + s * .34 - wv, tx2, ty2 + s * .36); }
    else { g.moveTo(tx2, ty2); g.lineTo(tx2 + sd * s * .3, ty2 - s * .12 + wv); g.lineTo(tx2 + sd * s * .26, ty2 + s * .18 + wv); g.lineTo(tx2 - sd * s * .02, ty2 + s * .2); }
    g.closePath(); g.fillStyle = fc; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    circ(g, ex, ey, s * .1 + lw, ink); circ(g, ex, ey, s * .1, skin);
  }
  dsPortrait(g, n, 0, -s * 1.74, s * .38, {col});
  if (out) for (let i = 0; i < 3; i++) { const a = k * 6 + i * 2.1; dsText(g, '✦', Math.cos(a) * s * .45, -s * 2.24 + Math.sin(a) * s * .12, s * .32, DS.gold, {out: ink, ow: 2, sh: false}); }
  g.restore();
}
function maireScene(cfg, q) {
  const P = mairePlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const cur = t => { for (let k = S.k; k < MA_N; k++) { const o = P.O[k]; if (t < o.t) return -1; if (t < o.t + o.win) return k; } return -1; };
  function resolve(k, ok, t, why) {
    S.k = k + 1; S.lastRes = ok ? 1 : 0; S.resT = t;
    if (ok) S.score++; else { S.hearts--; if (S.hearts <= 0) S.out = t; }
    if (!this_._ghost && !this_.mode) {
      if (ok) { L.snd('ding', 1 + Math.min(.4, S.score * .02)); popTxt(W / 2, H * .47, why || 'Bravo !', DS.good); }
      else { L.snd('buzz'); L.vib([60, 40, 60]); ban.show(S.out ? 'Éliminé !' : why || 'Raté !', DS.bad, S.out ? `${S.score} ordre${S.score > 1 ? 's' : ''} réussi${S.score > 1 ? 's' : ''}` : `encore ${S.hearts} cœur${S.hearts > 1 ? 's' : ''}`, 1.05); fx.burst(W / 2, H * .7, 10, {kind: 'dot', cols: [DS.bad, '#ffffff'], sp: 160, life: .5}); }
    }
    this_.urgent = true;
  }
  function wave(side, t) {
    const k = cur(t); S.raise = side + 1; S.raiseT = t; if (k < 0) return;
    const o = P.O[k];
    if (o.trap) resolve(k, false, t, 'Il n’a pas dit « Le maire a dit » !');
    else resolve(k, side === o.c, t, side === o.c ? (t - o.t < o.win * .35 ? 'Éclair !' : 'Bravo !') : 'Mauvais drapeau !');
  }
  return {
    skin: 'ds', dur: P.end + .4, hint: 'Lève le bon drapeau… seulement si le maire a dit « Le maire a dit » !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: 0, score: 0, hearts: MA_LIVES, out: 0, raise: 0, raiseT: -9, lastRes: -1, resT: -9, endShown: 0}; fx = mkFx2(); ban = dsBanner(); dsFonts(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, maireScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) { if (this.mode || S.out || t < MA_GO - .2 || S.k >= MA_N) return; wave(x < W / 2 ? 0 : 1, t); if (!this.mode) L.snd('swish'); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.out) { if (t - S.out > 1.8) this.over = true; return; }
      while (S.k < MA_N && t >= P.O[S.k].t + P.O[S.k].win) {      // le temps est écoulé : bien vu s'il n'avait rien dit, trop tard sinon
        const o = P.O[S.k]; resolve(S.k, o.trap, o.t + o.win, o.trap ? 'Bien vu, il n’a rien dit !' : 'Trop tard !'); if (S.out) return;
      }
      if (this.mode === 'ai' && plan) {
        const k = cur(t);
        if (k >= 0 && !plan.done[k]) {
          const o = P.O[k], ok = plan.ok[k];
          if (t >= o.t + o.win * plan.rt[k]) {
            plan.done[k] = 1;
            if (!o.trap) { if (ok) wave(o.c, t); else if (!plan.late[k]) wave(1 - o.c, t); }
            else if (!ok) wave(plan.side[k], t);
          }
        }
      }
      if (S.k >= MA_N && !S.endShown) { S.endShown = t; if (!this._ghost && !this.mode) { ban.show('Fin du discours !', DS.gold, `${S.score} / ${MA_N}`, 1.4); L.snd('fanfare'); } }
      if (S.endShown && t - S.endShown > 1.4) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60;
      // la mairie : toit d'ardoise, horloge, deux rangées de fenêtres, le balcon et les drapeaux, la place pavée
      bgLayer(g, W, H, BG, 'mairie2' + (dsFonts() ? 'f' : ''), b => {    // (refonte) la mairie en pierre blonde, toit d'ardoise, horloge, persiennes, porte en arc, la place pavée
        const ink = DS.ink;
        b.fillStyle = vgrad(b, 0, H * .2, ['#69b8ff', '#cfe9ff']); b.fillRect(0, 0, W, H * .2);
        for (const [cx0, cy0, k] of [[.14, .04, 1], [.86, .07, .8]]) { const c = (dx, dy, r) => { b.beginPath(); b.arc(W * (cx0 + dx), H * (cy0 + dy), W * r * k, 0, 7); }; b.fillStyle = ink; for (const [dx, dy, r] of [[-.05, .006, .042], [0, -.006, .055], [.05, .006, .04]]) { c(dx, dy, r + .006); b.fill(); } b.fillStyle = '#fff'; for (const [dx, dy, r] of [[-.05, .006, .042], [0, -.006, .055], [.05, .006, .04]]) { c(dx, dy, r); b.fill(); } }
        // le toit d'ardoise et la lucarne de l'horloge
        b.beginPath(); b.moveTo(-W * .03, H * .145); b.lineTo(W * .09, H * .062); b.lineTo(W * .91, H * .062); b.lineTo(W * 1.03, H * .145); b.closePath(); b.fillStyle = vgrad(b, H * .062, H * .145, ['#5f6b80', '#475166']); b.fill(); b.strokeStyle = ink; b.lineWidth = 3; b.stroke();
        for (let y = H * .075; y < H * .14; y += H * .013) line(b, W * .02, y, W * .98, y, 'rgba(20,24,40,.3)', 1.2);
        b.beginPath(); b.moveTo(W * .4, H * .125); b.lineTo(W * .4, H * .045); b.lineTo(W * .5, H * .008); b.lineTo(W * .6, H * .045); b.lineTo(W * .6, H * .125); b.closePath(); b.fillStyle = '#f0e2c2'; b.fill(); b.strokeStyle = ink; b.lineWidth = 3; b.stroke();
        b.beginPath(); b.moveTo(W * .385, H * .047); b.lineTo(W * .5, H * .002); b.lineTo(W * .615, H * .047); b.strokeStyle = ink; b.lineWidth = 7; b.stroke(); b.strokeStyle = '#475166'; b.lineWidth = 4; b.stroke();
        circ(b, W * .5, H * .078, W * .056 + 3, ink); circ(b, W * .5, H * .078, W * .056, '#c9a44a'); circ(b, W * .5, H * .078, W * .046, '#fffaf0');
        for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; line(b, W * .5 + Math.cos(a) * W * .038, H * .078 + Math.sin(a) * W * .038, W * .5 + Math.cos(a) * W * .043, H * .078 + Math.sin(a) * W * .043, ink, i % 3 ? 1.5 : 2.5); }
        line(b, W * .5, H * .078, W * .5, H * .061, ink, 3); line(b, W * .5, H * .078, W * .528, H * .084, ink, 2.5); circ(b, W * .5, H * .078, 3, ink);
        // la façade : pierre blonde, joints, chaînes d'angle, corniche
        b.fillStyle = vgrad(b, H * .14, H * .52, ['#f3e6c8', '#e6d4ae']); b.fillRect(0, H * .14, W, H * .38);
        for (let y = H * .16, j = 0; y < H * .52; y += H * .034, j++) { line(b, 0, y, W, y, 'rgba(150,120,70,.22)', 1); for (let x = (j % 2) * W * .07 + W * .07; x < W; x += W * .14) line(b, x, y, x, y + H * .034, 'rgba(150,120,70,.14)', 1); }
        for (const sx of [0, 1]) for (let y = H * .15, j = 0; y < H * .52; y += H * .034, j++) { const w = W * (j % 2 ? .06 : .045), x = sx ? W - w : 0; rr(b, x, y, w, H * .034, 1, '#faf0d8', 'rgba(120,95,50,.4)', 1); }
        rr(b, -4, H * .138, W + 8, H * .02, 2, '#d8c39a', ink, 2.5);
        const win = (x, wy, ww, wh) => {                            // une fenêtre : encadrement de pierre, vitre, croisée, persiennes grises
          rr(b, x - 5, wy - 5, ww + 10, wh + 10, 3, '#faf0d8', ink, 2); rr(b, x, wy, ww, wh, 2, vgrad(b, wy, wy + wh, ['#3c5a86', '#22344f']), ink, 1.6);
          b.fillStyle = 'rgba(255,255,255,.16)'; b.beginPath(); b.moveTo(x + ww * .15, wy); b.lineTo(x + ww * .45, wy); b.lineTo(x + ww * .1, wy + wh); b.lineTo(x, wy + wh); b.lineTo(x, wy + wh * .7); b.closePath(); b.fill();
          line(b, x + ww / 2, wy, x + ww / 2, wy + wh, '#f2e7cf', 3); line(b, x, wy + wh * .36, x + ww, wy + wh * .36, '#f2e7cf', 3);
          for (const sd of [-1, 1]) { const px = sd < 0 ? x - ww * .42 - 5 : x + ww + 5; rr(b, px, wy - 2, ww * .42, wh + 4, 2, '#7d96ad', ink, 1.8); for (let k = 1; k < 7; k++) line(b, px + 2, wy + wh * k / 7, px + ww * .42 - 2, wy + wh * k / 7, 'rgba(20,30,50,.35)', 1.2); }
          rr(b, x - 8, wy + wh + 3, ww + 16, H * .01, 2, '#d8c39a', ink, 1.6);
        };
        for (const row of [.175, .365]) [.125, .305, .695, .875].forEach((cx, i) => { const ww = W * .08; if (row === .175 && (i === 1 || i === 2)) return; win(W * cx - ww / 2, H * row, ww, H * .095); });
        // la porte en arc, l'imposte vitrée, la plaque MAIRIE, les marches, les géraniums
        const dx = W * .4, dw = W * .2, dy = H * .37, dh = H * .15;
        b.beginPath(); b.moveTo(dx - 7, dy + dh); b.lineTo(dx - 7, dy + dw / 2); b.arc(dx + dw / 2, dy + dw / 2, dw / 2 + 7, Math.PI, 0); b.lineTo(dx + dw + 7, dy + dh); b.closePath(); b.fillStyle = '#faf0d8'; b.fill(); b.strokeStyle = ink; b.lineWidth = 2.5; b.stroke();
        b.beginPath(); b.moveTo(dx, dy + dh); b.lineTo(dx, dy + dw / 2); b.arc(dx + dw / 2, dy + dw / 2, dw / 2, Math.PI, 0); b.lineTo(dx + dw, dy + dh); b.closePath(); b.fillStyle = vgrad(b, dy, dy + dh, ['#8a5432', '#5e3520']); b.fill(); b.strokeStyle = ink; b.lineWidth = 2.5; b.stroke();
        b.save(); b.beginPath(); b.arc(dx + dw / 2, dy + dw / 2, dw / 2 - 4, Math.PI, 0); b.closePath(); b.fillStyle = '#2c4366'; b.fill(); for (let k = 1; k < 5; k++) { const a = Math.PI + k * Math.PI / 5; line(b, dx + dw / 2, dy + dw / 2, dx + dw / 2 + Math.cos(a) * dw / 2, dy + dw / 2 + Math.sin(a) * dw / 2, '#e0c78f', 2); } b.restore();
        line(b, dx, dy + dw / 2, dx + dw, dy + dw / 2, ink, 2.5); line(b, dx + dw / 2, dy + dw / 2, dx + dw / 2, dy + dh, ink, 2.5);
        for (const sd of [0, 1]) { rr(b, dx + dw * (sd ? .56 : .08), dy + dw / 2 + H * .015, dw * .36, H * .04, 3, null, 'rgba(255,220,170,.28)', 2); rr(b, dx + dw * (sd ? .56 : .08), dy + dw / 2 + H * .065, dw * .36, H * .04, 3, null, 'rgba(255,220,170,.28)', 2); circ(b, dx + dw * (sd ? .55 : .45), dy + dh * .68, 3.5, '#e8c15a'); }
        dsPanel(b, W * .33, H * .322, W * .34, H * .032, {fill: '#2f3d62', r: 6, lip: 2, gloss: false}); dsText(b, 'MAIRIE', W / 2, H * .3385, H * .024, '#f6e9c6', {sh: false});
        for (let i = 0; i < 3; i++) rr(b, W * (.33 - i * .025), H * (.52 + i * .011) - H * .006, W * (.34 + i * .05), H * .013, 2, ['#e3d6bc', '#d6c8ac', '#c9ba9c'][i], ink, 1.6);
        for (const px of [.27, .73]) { rr(b, W * px - W * .035, H * .495, W * .07, H * .03, 3, '#b8562e', ink, 2); for (let k = 0; k < 4; k++) { const fx2 = W * px + (k - 1.5) * W * .017, fy2 = H * .49 - (k % 2) * H * .007; circ(b, fx2, fy2, W * .013 + 1.5, ink); circ(b, fx2, fy2, W * .013, k % 2 ? '#e8453c' : '#2f8a45'); } }
        // la place pavée
        b.fillStyle = vgrad(b, H * .52, H, ['#c9bca4', '#a8997f']); b.fillRect(0, H * .52, W, H * .48); line(b, 0, H * .52, W, H * .52, ink, 2.5);
        for (let y = H * .535, i = 0; y < H; y += H * .03, i++) { line(b, 0, y, W, y, 'rgba(70,60,45,.28)', 1.2); for (let x = (i % 2) * W * .04; x < W; x += W * .08) line(b, x, y, x, y + H * .03, 'rgba(70,60,45,.22)', 1.2); }
        dsGrain(b, W, H, .035);
      });
      // les drapeaux tricolores et le balcon, avec le maire et son porte-voix
      for (const sd of [-1, 1]) {
        const px = W / 2 + sd * W * .2, wv = Math.sin(t * 3 + sd) * 3, fx0 = px + sd * W * .08, fy0 = H * .2, fw = W * .025;
        line(g, px, H * .3, fx0, fy0 - H * .006, DS.ink, 6); line(g, px, H * .3, fx0, fy0 - H * .006, '#9a7a4a', 3); circ(g, fx0, fy0 - H * .008, 4.5, DS.ink); circ(g, fx0, fy0 - H * .008, 3, DS.gold);
        const P4 = i => [fx0 + sd * i * fw, fy0 + wv * i * .3], Q4 = i => [fx0 + sd * i * fw, fy0 + H * .045 + wv * i * .3];
        [['#2f5bd3', 0], ['#ffffff', 1], ['#e63946', 2]].forEach(([c, i]) => { g.beginPath(); g.moveTo(...P4(i)); g.lineTo(...P4(i + 1)); g.lineTo(...Q4(i + 1)); g.lineTo(...Q4(i)); g.closePath(); g.fillStyle = c; g.fill(); });
        g.beginPath(); g.moveTo(...P4(0)); g.lineTo(...P4(3)); g.lineTo(...Q4(3)); g.lineTo(...Q4(0)); g.closePath(); g.strokeStyle = DS.ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
      }
      // l'ordre affiché reste dans la bulle jusqu'au bout de son temps, même quand on y a déjà répondu
      const ko = cur(t), open = ko >= 0 && !S.out, sk = S.out ? -1 : P.O.findIndex(x => t >= x.t && t < x.t + x.win), shown = sk >= 0, o = shown ? P.O[sk] : null, talk = shown && t - o.t < .55;
      { // le maire
        const mx = W / 2, my = H * .27, s = W * .07, bob = talk ? Math.sin(t * 30) * 1.2 : 0;
        const ink = DS.ink, lw = 2.2;
        rr(g, mx - s * .8, my - s * .2, s * 1.6, s * 1.4, s * .3, '#2e3346', ink, lw);
        g.save(); rrect(g, mx - s * .8, my - s * .2, s * 1.6, s * 1.4, s * .3); g.clip();
        [['#2f5bd3', -1], ['#ffffff', 0], ['#e63946', 1]].forEach(([c, i]) => { g.strokeStyle = c; g.lineWidth = s * .14; g.beginPath(); g.moveTo(mx - s * .75 + i * s * .14, my - s * .2); g.lineTo(mx + s * .75 + i * s * .14, my + s * 1.1); g.stroke(); });
        g.restore(); rr(g, mx - s * .8, my - s * .2, s * 1.6, s * 1.4, s * .3, null, ink, lw);
        circ(g, mx, my - s * .55 + bob, s * .55 + lw, ink); circ(g, mx, my - s * .55 + bob, s * .55, '#f4c9a4');
        for (const sd of [-1, 1]) { circ(g, mx + sd * s * .42, my - s * .92 + bob, s * .2 + lw, ink); circ(g, mx + sd * s * .42, my - s * .92 + bob, s * .2, '#e4e4e8'); }
        ell(g, mx, my - s * 1.02 + bob, s * .34 + lw, s * .12 + lw, ink); ell(g, mx, my - s * 1.02 + bob, s * .34, s * .12, '#ececf0');
        circ(g, mx - s * .2, my - s * .62 + bob, s * .07, ink); circ(g, mx + s * .2, my - s * .62 + bob, s * .07, ink); circ(g, mx - s * .18, my - s * .64 + bob, s * .025, '#fff'); circ(g, mx + s * .22, my - s * .64 + bob, s * .025, '#fff');
        line(g, mx - s * .3, my - s * .78 + bob, mx - s * .1, my - s * .74 + bob, ink, 2.2); line(g, mx + s * .1, my - s * .74 + bob, mx + s * .3, my - s * .78 + bob, ink, 2.2);
        circ(g, mx - s * .36, my - s * .45 + bob, s * .08, 'rgba(255,110,110,.35)'); circ(g, mx + s * .36, my - s * .45 + bob, s * .08, 'rgba(255,110,110,.35)');
        if (talk) { ell(g, mx, my - s * .26 + bob, s * .12 + 1.5, s * .1 + Math.abs(Math.sin(t * 22)) * s * .06 + 1.5, ink); ell(g, mx, my - s * .26 + bob, s * .12, s * .1 + Math.abs(Math.sin(t * 22)) * s * .06, '#a02a2a'); }
        g.beginPath(); g.moveTo(mx - s * .34, my - s * .36 + bob); g.quadraticCurveTo(mx - s * .18, my - s * .48 + bob, mx, my - s * .38 + bob); g.quadraticCurveTo(mx + s * .18, my - s * .48 + bob, mx + s * .34, my - s * .36 + bob); g.quadraticCurveTo(mx, my - s * .3 + bob, mx - s * .34, my - s * .36 + bob); g.fillStyle = '#d0d0d6'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
        const ang = shown ? -.35 : .6; g.save(); g.translate(mx + s * .7, my + s * .1); g.rotate(ang); rr(g, 0, -s * .12, s * .5, s * .24, 3, '#e2e2e6', ink, 1.8); g.beginPath(); g.moveTo(s * .5, -s * .14); g.lineTo(s * .95, -s * .34); g.lineTo(s * .95, s * .34); g.lineTo(s * .5, s * .14); g.closePath(); g.fillStyle = '#f2f2f4'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke(); ell(g, s * .95, 0, s * .05, s * .32, '#c8c8d0'); g.restore();
        rr(g, W * .29, H * .3, W * .42, H * .03, 3, '#2a3040', ink, 2.2); for (let x = W * .315; x < W * .69; x += W * .03) line(g, x, H * .303, x, H * .327, '#55607a', 2.5); rr(g, W * .28, H * .293, W * .44, H * .012, 3, '#4a5470', ink, 2);
      }
      // la bulle : l'ordre en cours
      { const bx = W * .07, by = H * .035, bw = W * .86, bh = H * .135;
        dsBubble(g, bx, by, bw, bh, [W * .5, H * .205], {fill: '#fffdf6'});
        if (t < MA_GO) { dsText(g, 'Mesdames et messieurs…', W / 2, by + bh * .36, H * .026, DS.ink, {f: DS.body, w: 900, sh: false}); const n = Math.ceil(MA_GO - t); dsText(g, n > 2 ? 'Prêts ?' : String(Math.max(1, n)), W / 2, by + bh * .72, H * .042, DS.gold, {out: DS.ink, ow: 3.5}); }
        else if (shown) {
          const pop = Math.min(1, (t - o.t) / .12), wcol = o.ink ? MA_BLUE : MA_RED, word = o.c ? 'BLEU !' : 'ROUGE !';
          if (!o.trap) dsText(g, 'Le maire a dit :', W / 2, by + bh * .27, H * .024, '#4a4a5e', {f: DS.body, w: 900, sh: false});
          g.save(); g.translate(W / 2, by + bh * (o.trap ? .5 : .6)); g.scale(.7 + pop * .3, .7 + pop * .3); dsText(g, word, 0, 0, H * (o.trap ? .058 : .05), wcol, {out: DS.ink, ow: 4.5, mw: bw * .9}); g.restore();
          const left = 1 - (t - o.t) / o.win; rr(g, bx + bw * .08, by + bh - H * .02, bw * .84, H * .01, 4, '#e3e6ee', DS.ink, 1.5); if (left > .01) rr(g, bx + bw * .08, by + bh - H * .02, bw * .84 * clamp01(left), H * .01, 4, left < .3 ? DS.bad : DS.good, DS.ink, 1.5);
        } else if (S.k >= MA_N || S.out) dsText(g, S.out ? 'Tu es éliminé…' : 'Merci à tous !', W / 2, by + bh / 2, H * .034, DS.ink, {sh: false});
        else dsText(g, '…', W / 2, by + bh / 2, H * .05, '#9aa0b0', {sh: false});
        dsText(g, `ordre ${shown ? sk + 1 : Math.min(MA_N, S.k)}/${MA_N}`, bx + bw - 14, by + 15, H * .017, '#8a90a0', {f: DS.body, w: 900, sh: false, a: 'right'});
      }
      // mes cœurs, mon score
      for (let i = 0; i < MA_LIVES; i++) { const hx = W * .075 + i * W * .075, hy = H * .558, hs = W * .06; mpHeart(g, hx, hy + hs * .04, hs * 1.28, DS.ink); mpHeart(g, hx, hy, hs, i < S.hearts ? '#ff4d6d' : '#d9cfc0'); if (i < S.hearts) circ(g, hx - hs * .16, hy - hs * .3, hs * .07, 'rgba(255,255,255,.7)'); }
      dsPill(g, W * .95, H * .556, H * .044, `${S.score} / ${MA_N}`, {a: 'right', fill: DS.paper, icon: (gg, x, y, sz) => DS_ICO.check(gg, x, y, sz, DS.good)});
      // tout le monde en rang sur la place, avec ses deux drapeaux
      const line_ = mpLine(rivals, myOrd), n = line_.length, span = W * Math.min(.76, .22 * (n - 1)), gap = n > 1 ? span / (n - 1) : 0;
      const s = Math.min(W * .1, H * .072, n > 1 ? gap * .46 : W), gy = H * .825;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap;
        let st, nm, col, alpha = 1, isMe = !!e.me;
        if (isMe) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {score: R.a[1], hearts: R.a[2], raise: R.a[3], raiseT: R.a[4], out: R.a[5] ? 1 : 0, lastRes: R.a[6], resT: R.a[7]} : {score: 0, hearts: MA_LIVES, raise: 0, raiseT: -9, out: 0, lastRes: -1, resT: -9}; }
        const up = t - st.raiseT < .6 ? st.raise : 0, out = !!st.out;
        ell(g, x, gy + 2, s * .6, s * .15, 'rgba(0,0,0,.25)');
        flagKid(g, x, gy, s, nm, col, out ? 0 : up, t + i, out ? alpha * .6 : alpha, out);
        mpMark(g, x + s * .55, gy - s * 2.35, s * 1.1, st.lastRes === 1, (t - st.resT) / .9);
        if (isMe && n > 1) mpToi(g, x, gy - s * 2.75, s, t);
        if (!isMe) mpTag(g, x, gy + s * .15, s, e.R.rec ? 'Ton record' : e.R.n, W);
        for (let h = 0; h < MA_LIVES; h++) circ(g, x + (h - 1) * s * .26, gy + s * (isMe ? .32 : .75), s * .08, h < st.hearts ? '#ff4d6d' : 'rgba(255,255,255,.3)');
      });
      // les deux boutons : drapeau rouge à gauche, drapeau bleu à droite
      const by2 = H * .87, bh2 = H * .1, pr = side => t - S.raiseT < .18 && S.raise === side + 1;
      [[0, MA_RED, 'ROUGE'], [1, MA_BLUE, 'BLEU']].forEach(([sd, c, lab]) => {
        const bw = W * .44, bx = sd ? W * .52 : W * .04;
        dsButton(g, {x: bx + bw / 2, y: by2 + bh2 / 2, w: bw, h: bh2}, lab, {col: open ? c : shade(c, -.14), down: pr(sd), size: bh2 * .38, icon: (gg, x, y, sz, ic) => { line(gg, x - sz * .25, y - sz * .45, x - sz * .25, y + sz * .5, ic, sz * .13); gg.beginPath(); gg.moveTo(x - sz * .25, y - sz * .45); gg.lineTo(x + sz * .45, y - sz * .25); gg.lineTo(x - sz * .25, y - sz * .02); gg.closePath(); gg.fillStyle = ic; gg.fill(); }});
      });
      if (t < MA_GO - .35) {                                    // la règle en images, pendant le « Mesdames et messieurs… »
        const flag = (col, word, said) => (gg, sz) => {           // la bulle du maire (en gros), et le drapeau levé… ou pas
          rr(gg, -sz * .55, -sz * .62, sz * 1.1, sz * .5, sz * .12, '#fff', DS.ink, 2.5); gg.beginPath(); gg.moveTo(-sz * .08, -sz * .12); gg.lineTo(sz * .02, -sz * .02); gg.lineTo(sz * .1, -sz * .12); gg.fillStyle = '#fff'; gg.fill();
          if (said) dsText(gg, 'Le maire a dit :', 0, -sz * .5, sz * .13, DS.ink, {f: DS.body, w: 900, sh: false, mw: sz}); dsText(gg, word, 0, said ? -sz * .29 : -sz * .37, sz * .24, col, {out: DS.ink, ow: 2.5, mw: sz});
          const top = said ? sz * .02 : sz * .3; line(gg, -sz * .05, sz * .55, -sz * .05, top, DS.ink, sz * .07); gg.beginPath(); gg.moveTo(-sz * .05, top); gg.lineTo(sz * .34, top + sz * .12); gg.lineTo(-sz * .05, top + sz * .24); gg.closePath(); gg.fillStyle = col; gg.fill(); gg.strokeStyle = DS.ink; gg.lineWidth = 2; gg.stroke(); };
        dsRules(g, W, H, t, t, {title: 'Le maire a dit', txt: 'Lève le drapeau seulement s’il dit « Le maire a dit »', y: .5, left: MA_GO - .35 - t, cards: [
          {ico: flag(MA_RED, 'ROUGE !', 1), ok: true, cap: 'lève le rouge (à gauche)'},
          {ico: flag(MA_BLUE, 'BLEU !', 1), ok: true, cap: 'le bleu (à droite)'},
          {ico: flag(MA_RED, 'ROUGE !', 0), ok: false, cap: 'ne bouge pas !'}]});
      }
      fx.draw(g); ban.draw(g, W, H * .66, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('flag')} ${S.score} / ${MA_N}`,
    endTxt: v => `${v} ordre${v > 1 ? 's' : ''} réussi${v > 1 ? 's' : ''}`,
    snap: t => [t, S.score, S.hearts, S.raise, Math.round(S.raiseT * 1000) / 1000, S.out ? 1 : 0, S.lastRes, Math.round(S.resT * 1000) / 1000],
    apply(a) { const [, sc, h, ra, raT, out, lr, rT] = a; S.score = sc; S.hearts = h; S.raise = ra; S.raiseT = raT; S.out = out; S.lastRes = lr; S.resT = rT; },
    ai(v, salt = 1) { const r = seedR(cfg, 731 + salt), ok = mpFails(MA_N, MA_LIVES, v, r); plan = {ok, rt: ok.map(() => .22 + r() * .45), side: ok.map(() => r() < .5 ? 0 : 1), late: ok.map(() => r() < .45), done: []}; },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => P.end + .5,
  };
}
PLACE_GAMES.maire = {
  ghostRec: r => r.k,
  name: 'Le maire a dit', rule: 'Sur la place de la mairie, tout le monde en rang, un drapeau rouge dans une main, un bleu dans l’autre. Au balcon, le maire donne ses ordres au porte-voix : « Le maire a dit : ROUGE ! », lève le rouge (touche à gauche) ; « Le maire a dit : BLEU ! », le bleu (à droite). Mais s’il crie juste « ROUGE ! » sans « Le maire a dit », on ne bouge pas ! Ça va de plus en plus vite, et le mot finit écrit dans l’autre couleur pour piéger les yeux. Trois cœurs ; le plus d’ordres réussis gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, MA_N, 0)), key: v => v,
  fmt: v => `${v}/${MA_N}`, sub: () => 'ordres réussis',
  bot: c => { const P = mairePlan(c.seed), sk = .8 + R() * .17; let v = 0, h = MA_LIVES; for (const o of P.O) { const p = sk - (o.trap ? .1 : 0) - (o.ink !== o.c ? .06 : 0) - (1.5 - o.win) * .1; if (R() < p) v++; else if (--h <= 0) break; } return v; },
  sim: progSim(v => v, 34000), dur: (v, c) => mairePlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('flag')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + '/' + MA_N}</span>`,
  scene: maireScene,
};

// ================================================================ 5. LES RADEAUX DE LA BAVE : au pied du Saut-Grand
// Six radeaux de couleur flottent sur la Bave, chacun avec son symbole (cœur, étoile, goutte, trèfle, losange, triangle).
// Le pêcheur lève sa pancarte : « JAUNE ! ». Touche le radeau jaune pour sauter dessus avant la fin du compte : tous les autres
// coulent, plouf ! Entre les manches, seuls un ou deux radeaux changent de place ; plus tard, deux radeaux s'échangent en plein compte,
// et le pêcheur change même d'avis (« Non… VERT ! »), en laissant le temps de suivre. Saute vite : « Éclair ! » +50.
// La truite dorée saute parfois entre les radeaux : touche-la, +100 et une bouée de rendue. Deux bouées ; le plus de points gagne.
const RA_N = 10, RA_LIVES = 2, RA_GO = 6, RA_SHUF = 1, RA_SWAP = .7, RA_SINK = 1.25, RA_HOP = .3, RA_FISH = 1.2, RA_ECL = .5, RA_FISHN = 4;
const RA_PTS = 100, RA_EPTS = 50, RA_FPTS = 100, RA_MAXV = RA_N * (RA_PTS + RA_EPTS) + RA_FISHN * RA_FPTS;
const RA_C = [['ROUGE', '#e63946'], ['JAUNE', '#ffcf33'], ['BLEU', '#3a86ff'], ['VERT', '#2ec27e'], ['VIOLET', '#9b5de5'], ['ORANGE', '#ff8c42']];
function radeauPlan(seed) {
  const r = mulberry((seed ^ 0x72616674) >>> 0), rf = mulberry((seed ^ 0x74727574) >>> 0), K = []; let t = RA_GO, perm = [0, 1, 2, 3, 4, 5];
  const mix = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  for (let k = 0; k < RA_N; k++) {
    const f = k / (RA_N - 1), win = 3.4 - 1.2 * f;           // le compte : de 3,4 s à 2,2 s
    if (k === 0) perm = mix(perm, r);                         // perm[place] = couleur du radeau à cette place
    else { perm = perm.slice(); for (let i = 0, n = k < 4 ? 1 : 2; i < n; i++) { const a = Math.floor(r() * 6); let b = Math.floor(r() * 5); if (b >= a) b++; [perm[a], perm[b]] = [perm[b], perm[a]]; } }   // seulement un ou deux radeaux bougent
    const col = Math.floor(r() * 6), ann = t + (k ? RA_SHUF : .3);
    let dl = ann + win, swap = null, flip = null;
    if (k >= 3 && r() < .45) { let b = Math.floor(r() * 5); if (b >= col) b++; swap = {at: ann + win * (.28 + .2 * r()), a: col, b}; }   // le bon radeau échange sa place avec un autre
    if (k >= 5 && r() < .35) { let c2 = Math.floor(r() * 5); if (c2 >= col) c2++; flip = {at: ann + win * (.38 + .14 * r()), col: c2}; if (swap) flip.at = Math.max(flip.at, swap.at + RA_SWAP + .15); dl = Math.max(dl, flip.at + 1.3); }   // jamais les deux en même temps   // « Non… VERT ! » : on garde le temps de suivre
    K.push({t0: t, perm, col, ann, dl, swap, flip, win: dl - ann, fish: null}); t = dl + RA_SINK + .3;
  }
  // la truite dorée : quatre manches (jamais la première, jamais quand le pêcheur change d'avis), en dehors de l'échange de radeaux
  for (const k of mix(K.map((R, i) => i >= 1 && !R.flip ? i : -1).filter(i => i >= 0), rf).slice(0, RA_FISHN)) {
    const R = K[k], a0 = R.ann + .3, a1 = R.dl - RA_FISH - .15; let lo = a0, hi = Math.max(a0, a1);
    if (R.swap) { const b1 = R.swap.at - .1 - RA_FISH, c0 = R.swap.at + RA_SWAP + .05; if (b1 - a0 >= a1 - c0 && b1 >= a0) hi = b1; else if (a1 >= c0) lo = c0; }
    R.fish = {at: lo + rf() * (hi - lo), x: .3 + rf() * .4, y: rf() < .5 ? .545 : .755, dir: rf() < .5 ? -1 : 1};
  }
  return {K, end: t};
}
const raSafe = R => R.flip ? R.flip.col : R.col;
const raThr = R => { const ref = R.flip ? R.flip.at : R.ann; return ref + RA_ECL * (R.dl - ref); };     // atterrir avant : « Éclair ! »
const raSlot = (s, W, H) => ({x: W * [.2, .5, .8][s % 3], y: H * [.44, .62][Math.floor(s / 3)]});
function raEnd(R, c) { let s = R.perm.indexOf(c); if (R.swap && (c === R.swap.a || c === R.swap.b)) s = R.perm.indexOf(c === R.swap.a ? R.swap.b : R.swap.a); return s; }
function raRound(P, t) { let k = -1; for (let i = 0; i < P.K.length; i++) { if (P.K[i].t0 <= t) k = i; else break; } return k; }
function raftAt(P, c, t, W, H) {                               // où est le radeau de couleur c à l'instant t (et s'il coule)
  const k = raRound(P, t);
  if (k < 0) return {...raSlot(P.K[0].perm.indexOf(c), W, H), sink: 0};
  const R = P.K[k], s0 = k ? raEnd(P.K[k - 1], c) : R.perm.indexOf(c), s1 = R.perm.indexOf(c);
  const a = raSlot(s0, W, H), b = raSlot(s1, W, H), u = easeIO((t - R.t0) / RA_SHUF);
  let x = lerp(a.x, b.x, u), y = lerp(a.y, b.y, u) - (s0 !== s1 ? Math.sin(clamp01((t - R.t0) / RA_SHUF) * Math.PI) * H * .02 : 0);
  if (R.swap && t >= R.swap.at && (c === R.swap.a || c === R.swap.b)) { const d = raSlot(R.perm.indexOf(c === R.swap.a ? R.swap.b : R.swap.a), W, H), v = easeIO((t - R.swap.at) / RA_SWAP); x = lerp(b.x, d.x, v); y = lerp(b.y, d.y, v) - Math.sin(clamp01((t - R.swap.at) / RA_SWAP) * Math.PI) * H * .035 * (c === R.swap.a ? 1 : -1); }
  let sink = 0; if (c !== raSafe(R) && t >= R.dl) { const e = t - R.dl; sink = e < .3 ? e / .3 : e < RA_SINK ? 1 : Math.max(0, 1 - (e - RA_SINK) / .3); }
  return {x, y: y + Math.sin(t * 2.2 + c * 1.7) * H * .004, sink};
}
function raFishAt(F, t, W, H) {                                // la truite dorée : un saut en arc au-dessus de l'eau
  const u = (t - F.at) / RA_FISH; if (u < 0 || u > 1) return null;
  const x = W * F.x + F.dir * (u - .5) * W * .26, y = H * F.y - Math.sin(u * Math.PI) * H * .065;
  return {x, y, a: Math.atan2(-Math.cos(u * Math.PI) * H * .065 * Math.PI, W * .26) * F.dir, u};
}
// le symbole de chaque couleur (pour les daltoniens, et pour lire d'un coup d'œil) : cœur, étoile, goutte, trèfle, losange, triangle
function raSym(g, ci, x, y, r, col, lw = 2) {
  g.save(); g.translate(x, y); g.beginPath();
  if (ci === 0) { g.moveTo(0, r * .85); g.bezierCurveTo(-r * 1.25, -r * .05, -r * .6, -r * 1.05, 0, -r * .4); g.bezierCurveTo(r * .6, -r * 1.05, r * 1.25, -r * .05, 0, r * .85); }
  else if (ci === 1) for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr0 = i % 2 ? r * .45 : r; g.lineTo(Math.cos(a) * rr0, Math.sin(a) * rr0); }
  else if (ci === 2) { g.moveTo(0, -r); g.bezierCurveTo(r * .35, -r * .45, r * .78, -r * .05, r * .72, r * .35); g.arc(0, r * .3, r * .72, .07, Math.PI - .07); g.bezierCurveTo(-r * .78, -r * .05, -r * .35, -r * .45, 0, -r); }
  else if (ci === 3) { for (const [dx, dy] of [[0, -.42], [-.42, .08], [.42, .08]]) { g.moveTo(r * dx + r * .42, r * dy); g.arc(r * dx, r * dy, r * .42, 0, Math.PI * 2); } g.moveTo(-r * .1, r * .2); g.lineTo(r * .1, r * .2); g.lineTo(r * .16, r * .95); g.lineTo(-r * .04, r * .95); }
  else if (ci === 4) { g.moveTo(0, -r); g.lineTo(r * .72, 0); g.lineTo(0, r); g.lineTo(-r * .72, 0); }
  else { g.moveTo(0, -r * .9); g.lineTo(r * .9, r * .7); g.lineTo(-r * .9, r * .7); }
  g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke();
  g.restore();
}
function raDrawFish(g, x, y, s, a, dir, t) {                   // la truite dorée (contour encre, écailles qui brillent)
  g.save(); g.translate(x, y); g.rotate(a); g.scale(dir, 1); const ink = DS.ink;
  const gl = g.createRadialGradient(0, 0, 2, 0, 0, s * 1.6); gl.addColorStop(0, 'rgba(255,230,120,.55)'); gl.addColorStop(1, 'rgba(255,230,120,0)'); g.fillStyle = gl; g.fillRect(-s * 1.6, -s * 1.6, s * 3.2, s * 3.2);
  g.beginPath(); g.moveTo(-s * .75, 0); g.lineTo(-s * 1.25, -s * .42); g.lineTo(-s * 1.15, 0); g.lineTo(-s * 1.25, s * .42); g.closePath(); g.fillStyle = '#f0a81e'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
  g.beginPath(); g.ellipse(0, 0, s * .9, s * .42, 0, 0, Math.PI * 2); g.fillStyle = vgrad(g, -s * .42, s * .42, ['#fff1a8', '#ffcf33', '#e8961a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.stroke();
  g.beginPath(); g.moveTo(-s * .1, -s * .4); g.quadraticCurveTo(s * .1, -s * .7, s * .3, -s * .38); g.closePath(); g.fillStyle = '#f0a81e'; g.fill(); g.stroke();
  for (let i = 0; i < 5; i++) circ(g, -s * .45 + i * s * .2, (i % 2 ? .08 : -.06) * s, s * .05, 'rgba(200,90,20,.55)');
  circ(g, s * .55, -s * .08, s * .11 + 1.5, ink); circ(g, s * .55, -s * .08, s * .11, '#fff'); circ(g, s * .58, -s * .08, s * .05, ink);
  g.beginPath(); g.arc(s * .3, 0, s * .32, -.9, .9); g.strokeStyle = 'rgba(160,80,10,.5)'; g.lineWidth = 1.6; g.stroke();
  g.restore();
  for (let i = 0; i < 3; i++) { const a2 = t * 5 + i * 2.1; dsText(g, '✦', x + Math.cos(a2) * s * 1.3, y + Math.sin(a2) * s * .9, s * .4, '#fff6c0', {out: ink, ow: 1.5, sh: false}); }
}
function radeauxScene(cfg, q) {
  const P = radeauPlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const DOCK = () => ({x: W * .5, y: H * .855});
  const offs = o => ({dx: ((o % 4) - 1.5) * W * .046, dy: (Math.floor(o / 4) % 2 - .5) * H * .022});
  const posOn = (on, t, o) => { const f = offs(o); if (on < 0) { const d = DOCK(); return {x: d.x + f.dx * 1.6, y: d.y + f.dy}; } const p = raftAt(P, on, t, W, H); return {x: p.x + f.dx, y: p.y + f.dy - H * .01 + p.sink * H * .03, sink: p.sink}; };
  const posOf = (st, t, o) => {                                // la position d'un joueur, en vol compris
    if (st.hopTo >= 0 && t < st.hopT + RA_HOP && t >= st.hopT) { const a = posOn(st.hopFrom, st.hopT, o), b = posOn(st.hopTo, t, o), u = (t - st.hopT) / RA_HOP; return {x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * H * .06, air: 1}; }
    return posOn(st.on, t, o);
  };
  // on peut sauter pendant tout le compte, et aussi pendant que les radeaux se replacent (pas pendant qu'ils coulent)
  const canHop = t => { const k = raRound(P, t); if (k < 0) return false; const R = P.K[k]; return t >= (k ? R.t0 : R.ann) && t < R.dl; };
  function land() { S.on = S.hopTo; S.landT = S.hopT + RA_HOP; S.hopTo = -1; }
  function hop(c, t) {
    if (S.hopTo >= 0 && t < S.hopT + RA_HOP) return; if (S.hopTo >= 0) land();
    if (c === S.on) return;
    S.hopFrom = S.on; S.hopTo = c; S.hopT = t; this_.urgent = true; if (!this_._ghost && !this_.mode) L.snd('hop');
  }
  function catchFish(k, t) {                                   // la truite dorée : +100, et une bouée de rendue si on en avait perdu une
    if (S.fish.includes(k) || S.out) return;
    S.fish.push(k); S.score += RA_FPTS; const back = S.lives < RA_LIVES; if (back) S.lives++; S.fishT = t; this_.urgent = true;
    if (!this_._ghost && !this_.mode) { const p = raFishAt(P.K[k].fish, t, W, H) || {x: W / 2, y: H / 2}; L.snd('pop'); L.snd('ding', 1.3); L.vib([20, 30, 20]); fx.burst(p.x, p.y, 22, {kind: 'star', cols: [DS.gold, '#fff', '#ffe07a'], sp: 220, life: .8}); fx.ring(p.x, p.y, '#fff3b0', W * .12, .5, 4, 1); popTxt(p.x, p.y - H * .05, back ? '+100 · bouée !' : '+100', DS.gold); ban.show('Truite dorée !', DS.gold, back ? 'une bouée de rendue' : `+${RA_FPTS}`, .9); }
  }
  function judge(k) {
    const R = P.K[k], safe = raSafe(R);
    if (S.hopTo >= 0) { if (S.hopT + RA_HOP <= R.dl) land(); }
    const inAir = S.hopTo >= 0, ok = !inAir && S.on === safe, ecl = ok && S.landT <= raThr(R) + 1e-6;
    const where = posOf(S, R.dl, myOrd);
    S.k = k + 1; S.lastRes = ok ? (ecl ? 2 : 1) : 0; S.resT = R.dl;
    if (ok) { S.score += RA_PTS + (ecl ? RA_EPTS : 0); if (ecl) S.ecl++; }
    else { S.lives--; S.plouf = {x: where.x, y: where.y, t: R.dl}; S.on = -1; S.hopTo = -1; if (S.lives <= 0) S.out = R.dl; }
    if (!this_._ghost && !this_.mode) {
      if (ok) { L.snd('ding', ecl ? 1.25 : 1); popTxt(where.x, where.y - H * .065, ecl ? 'Éclair ! +150' : 'Sauvé ! +100', ecl ? DS.gold : DS.good); if (ecl) fx.burst(where.x, where.y - H * .03, 10, {kind: 'star', cols: [DS.gold, '#fff'], sp: 150, life: .6}); }
      else { L.snd('boing'); L.vib([60, 40, 60]); fx.burst(where.x, where.y, 18, {kind: 'dot', cols: ['#ffffff', '#9fd8ff', '#5fb0ff'], sp: 170, life: .7, grav: 380, sz: 4, up: 120}); fx.puff(where.x, where.y, 6, 'rgba(255,255,255,.9)', 7); ban.show(S.out ? 'Éliminé !' : 'Plouf !', DS.bad, S.out ? `${S.score} points` : inAir ? 'encore en l’air…' : `encore ${S.lives} bouée`, 1.05); }
    }
    this_.urgent = true;
  }
  return {
    skin: 'ds', dur: P.end + .3, hint: 'Touche le radeau de la couleur annoncée, et la truite dorée si elle saute !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: 0, on: -1, hopFrom: -1, hopTo: -1, hopT: -9, landT: -9, score: 0, ecl: 0, fish: [], fishT: -9, lives: RA_LIVES, out: 0, lastRes: -1, resT: -9, plouf: null, endShown: 0}; fx = mkFx2(); ban = dsBanner(); dsFonts(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, radeauxScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) {
      if (this.mode || S.out) return;
      const k = raRound(P, t), R = k >= 0 ? P.K[k] : null;
      const onRaft = [0, 1, 2, 3, 4, 5].some(c => { const p = raftAt(P, c, t, W, H); return Math.abs(x - p.x) < W * .125 && Math.abs(y - p.y) < H * .0375; });
      if (R && R.fish && !S.fish.includes(k) && !onRaft) { const f = raFishAt(R.fish, t, W, H); if (f && Math.hypot(x - f.x, y - f.y) < W * .1) return catchFish(k, t); }   // la truite (un doigt posé sur un radeau, c'est un saut)
      if (!canHop(t)) return;
      let best = -1, bd = 1e9; for (let c = 0; c < 6; c++) { const p = raftAt(P, c, t, W, H), d = Math.hypot((x - p.x) / 1.4, y - p.y); if (d < bd) { bd = d; best = c; } }
      if (best >= 0 && bd < W * .17) hop(best, t);
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.out) { if (t - S.out > 1.8) this.over = true; return; }
      if (S.hopTo >= 0 && t >= S.hopT + RA_HOP) { land(); if (!this._ghost && !this.mode) { L.snd('land'); const p = posOn(S.on, t, myOrd); fx.ring(p.x, p.y + H * .01, 'rgba(255,255,255,.8)', W * .08, .45, 3, .35); } }
      while (S.k < RA_N && t >= P.K[S.k].dl) { judge(S.k); if (S.out) return; }
      const k = raRound(P, t);
      if (k >= 0 && !this._ghost && !this.mode) {                  // les petits sons : le sifflet, la pancarte qui change d'avis, la truite qui saute
        const R = P.K[k]; if (R.flip && t >= R.flip.at && !R._fs) { R._fs = 1; L.snd('whoosh'); L.vib(30); ban.show('Non…', '#fff', 'regarde bien la pancarte', .7); }
        if (t >= R.ann && !R._as) { R._as = 1; L.snd('whistle'); }
        if (R.fish && t >= R.fish.at && !R._ff) { R._ff = 1; L.snd('splash'); const f = R.fish; fx.ring(W * f.x - f.dir * W * .13, H * f.y, 'rgba(255,255,255,.9)', W * .07, .5, 3, .35); }
        if (R.fish && t >= R.fish.at + RA_FISH && !R._fe) { R._fe = 1; const f = R.fish; fx.ring(W * f.x + f.dir * W * .13, H * f.y, 'rgba(255,255,255,.9)', W * .07, .5, 3, .35); }
      }
      if (this.mode === 'ai' && plan && k >= 0 && k === S.k) {    // le bot : il saute sur le bon radeau (vite ou pas), ou sur un mauvais, et attrape sa truite
        const R = P.K[k], A = plan.R[k];
        if (A.fish && !A.fd && t >= A.fish) { A.fd = 1; catchFish(k, A.fish); }
        for (const [at, c] of A.hops) if (t >= at && !A.done.has(at)) { A.done.add(at); const cur = S.hopTo >= 0 ? S.hopTo : S.on; if (c === -2) { if (cur === raSafe(R)) hop((raSafe(R) + 1 + plan.w[k]) % 6, at); }   // s'il est déjà dessus : il s'en va d'abord
          else if (c === -1) { if (cur === raSafe(R) || cur < 0) { let w = R.flip ? R.col : plan.w2[k]; if (w === raSafe(R)) w = (w + 1) % 6; hop(w, at); } }
          else if (cur !== c) hop(c, at); }
      }
      if (S.k >= RA_N && !S.endShown) { S.endShown = 1; if (!this._ghost && !this.mode) { ban.show('Tous au sec !', DS.gold, `${S.score} points`, 1.4); L.snd('fanfare'); } }
      if (S.k >= RA_N && t > P.end - .1) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, k = raRound(P, t), R = k >= 0 ? P.K[k] : null, counting = R && t >= R.ann && t < R.dl, curC = counting ? (R.flip && t >= R.flip.at ? R.flip.col : R.col) : -1;
      // le Saut-Grand : la falaise, la cascade, la Bave, les rives, le ponton
      bgLayer(g, W, H, BG, 'bave2' + (dsFonts() ? 'f' : ''), b => {    // (refonte) le Saut-Grand : la falaise cernée, la cascade, la Bave, les rives boisées, le ponton
        const ink = DS.ink;
        b.fillStyle = vgrad(b, 0, H * .12, ['#8fd0ff', '#d6efff']); b.fillRect(0, 0, W, H * .12);
        // les collines boisées au loin, puis la falaise grise
        b.beginPath(); b.moveTo(0, H * .07); for (let x = 0; x <= W; x += W / 10) b.lineTo(x, H * (.045 + .02 * Math.sin(x * .03 + 1))); b.lineTo(W, H * .14); b.lineTo(0, H * .14); b.closePath(); b.fillStyle = '#5f9a55'; b.fill(); b.strokeStyle = ink; b.lineWidth = 2.5; b.stroke();
        b.beginPath(); b.moveTo(-4, H * .27); b.lineTo(-4, H * .1); for (let x = 0; x <= W; x += W / 14) b.lineTo(x, H * (.1 + .025 * Math.sin(x * .07) + .012 * Math.sin(x * .19))); b.lineTo(W + 4, H * .27); b.closePath();
        b.fillStyle = vgrad(b, H * .08, H * .27, ['#9c9384', '#7a7266']); b.fill(); b.strokeStyle = ink; b.lineWidth = 3; b.stroke();
        for (let i = 0; i < 16; i++) { const x = (i * 97) % W, y = H * (.13 + (i * 37 % 12) / 100); b.beginPath(); b.moveTo(x - W * .05, y); b.lineTo(x - W * .02, y - H * .015); b.lineTo(x + W * .04, y - H * .01); b.lineTo(x + W * .05, y + H * .006); b.closePath(); b.fillStyle = i % 2 ? '#aaa192' : '#8a8274'; b.fill(); b.strokeStyle = 'rgba(28,27,58,.45)'; b.lineWidth = 1.5; b.stroke(); }
        // la cascade
        b.beginPath(); b.moveTo(W * .37, H * .085); b.quadraticCurveTo(W * .36, H * .18, W * .35, H * .265); b.lineTo(W * .65, H * .265); b.quadraticCurveTo(W * .64, H * .18, W * .63, H * .085); b.closePath(); b.fillStyle = vgrad(b, H * .085, H * .265, ['#e6f7ff', '#9fd9ff']); b.fill(); b.strokeStyle = ink; b.lineWidth = 3; b.stroke();
        for (let i = 1; i < 6; i++) line(b, W * (.37 + i * .043), H * .095, W * (.36 + i * .046), H * .255, 'rgba(90,170,230,.35)', 3);
        // la Bave
        b.fillStyle = vgrad(b, H * .25, H * .8, ['#4fb0ea', '#2c7cc4']); b.fillRect(0, H * .25, W, H * .56);
        for (let i = 0; i < 18; i++) { const x = (i * 71) % W, y = H * (.32 + (i * 29 % 45) / 100); line(b, x, y, x + W * .06, y, 'rgba(255,255,255,.22)', 2.5); }
        // les rives boisées
        for (const sd of [0, 1]) { b.beginPath(); if (!sd) { b.moveTo(-4, H * .24); b.lineTo(W * .07, H * .3); b.quadraticCurveTo(W * .02, H * .4, W * .045, H * .5); b.quadraticCurveTo(W * .09, H * .65, W * .07, H * .81); b.lineTo(-4, H * .81); } else { b.moveTo(W + 4, H * .24); b.lineTo(W * .93, H * .32); b.quadraticCurveTo(W * .98, H * .44, W * .955, H * .55); b.quadraticCurveTo(W * .9, H * .68, W * .925, H * .81); b.lineTo(W + 4, H * .81); } b.closePath(); b.fillStyle = '#6aae5a'; b.fill(); b.strokeStyle = ink; b.lineWidth = 3; b.stroke(); }
        for (const [x, y, r] of [[.03, .35, .06], [.97, .4, .055], [.02, .62, .06], [.98, .7, .06], [.05, .78, .05], [.96, .27, .05]]) { for (const [dx, dy, k] of [[0, 0, 1], [.035, -.012, .75], [-.03, -.015, .7]]) { circ(b, W * (x + dx), H * (y + dy), W * r * k + 2.5, ink); } for (const [dx, dy, k, c] of [[0, 0, 1, '#3f8a3c'], [.035, -.012, .75, '#4f9d48'], [-.03, -.015, .7, '#58a852']]) circ(b, W * (x + dx), H * (y + dy), W * r * k, c); circ(b, W * (x - .015), H * (y - .02), W * r * .25, 'rgba(255,255,255,.2)'); }
        // le ponton en planches
        b.fillStyle = vgrad(b, H * .8, H, ['#a97446', '#7d532f']); b.fillRect(0, H * .8, W, H * .2);
        for (let x = 0; x < W; x += W * .09) { line(b, x, H * .805, x, H, 'rgba(50,28,12,.45)', 2); circ(b, x + W * .045, H * .83, 2, 'rgba(50,28,12,.5)'); circ(b, x + W * .045, H * .97, 2, 'rgba(50,28,12,.5)'); }
        rr(b, -4, H * .795, W + 8, H * .016, 2, '#6a4425', ink, 2.5);
        dsGrain(b, W, H, .035);
      });
      // l'eau qui coule, l'écume de la cascade
      g.save(); g.globalAlpha = .35; for (let i = 0; i < 26; i++) { const x = (i * 53.3) % W, y = H * .26 + ((t * 70 + i * 41) % (H * .54)); line(g, x, y, x, y + H * .02, '#ffffff', 2); } g.restore();
      for (let i = 0; i < 9; i++) { const x = W * (.38 + i * .03), y = H * .03 + ((t * 160 + i * 37) % (H * .21)); line(g, x, y, x, y + H * .04, 'rgba(255,255,255,.75)', 3); }
      for (let i = 0; i < 6; i++) circ(g, W * (.38 + i * .05) + Math.sin(t * 2 + i) * 4, H * .265, W * .045 + Math.sin(t * 3 + i) * 3, 'rgba(255,255,255,.55)');
      // la pancarte du pêcheur (en haut) : le symbole et la couleur, en gros
      { const px = W * .1, py = H * .05, pw = W * .8, ph = H * .145;
        for (const sx of [.12, .88]) { line(g, px + pw * sx, py + ph, px + pw * sx, py + ph + H * .03, DS.ink, 9); line(g, px + pw * sx, py + ph, px + pw * sx, py + ph + H * .03, '#7d532f', 5); }
        dsPanel(g, px, py, pw, ph, {fill: '#efd9a8', r: 16, lip: 6, lipCol: '#a8783e'}); for (let k2 = 1; k2 < 4; k2++) line(g, px + 10, py + ph * k2 / 4, px + pw - 10, py + ph * k2 / 4, 'rgba(140,95,45,.18)', 2);
        if (t < RA_GO) { dsText(g, 'Le pêcheur du Saut-Grand…', W / 2, py + ph * .34, H * .024, '#5a3b1c', {f: DS.body, w: 900, sh: false}); dsText(g, 'Prêts ?', W / 2, py + ph * .7, H * .042, DS.gold, {out: DS.ink, ow: 3.5}); }
        else if (counting && !S.out) {
          const c = curC, flipK = R.flip ? (t - R.flip.at) / .25 : 9, sc = flipK >= 0 && flipK < 1 ? Math.abs(Math.cos(flipK * Math.PI)) : 1, shake = flipK >= 0 && flipK < 2 ? Math.sin(t * 50) * 4 * (1 - flipK / 2) : 0;
          g.save(); g.translate(W / 2 + shake, py + ph * .45); g.scale(1, Math.max(.05, sc));
          dsPanel(g, -pw * .45, -ph * .36, ph * .72, ph * .72, {fill: RA_C[c][1], r: 12, lip: 3}); raSym(g, c, -pw * .45 + ph * .36, 0, ph * .24, '#fff', 2.5);
          const said = R.flip && t >= R.flip.at; if (said) dsText(g, 'Non…', pw * .1, -ph * .25, H * .02, '#5a3b1c', {f: DS.body, w: 900, sh: false});
          dsText(g, RA_C[c][0] + ' !', pw * .1, said ? ph * .06 : 0, H * .05, RA_C[c][1], {out: DS.ink, ow: 5, mw: pw * .58}); g.restore();
          const left = R.dl - t, fr = clamp01(left / R.win); rr(g, px + pw * .06, py + ph - H * .024, pw * .88, H * .012, 5, '#d9c08e', DS.ink, 1.5); if (left > .01) rr(g, px + pw * .06, py + ph - H * .024, pw * .88 * fr, H * .012, 5, left < .8 ? DS.bad : DS.good, DS.ink, 1.5);
          if (t < raThr(R)) { const xe = px + pw * .06 + pw * .88 * clamp01((R.dl - raThr(R)) / R.win), ye = py + ph - H * .018, bs = H * .016; g.beginPath(); g.moveTo(xe + bs * .2, ye - bs); g.lineTo(xe - bs * .45, ye + bs * .1); g.lineTo(xe, ye + bs * .1); g.lineTo(xe - bs * .2, ye + bs); g.lineTo(xe + bs * .45, ye - bs * .1); g.lineTo(xe, ye - bs * .1); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1.8; g.lineJoin = 'round'; g.stroke(); }   // l'éclair : saute avant lui
        } else if (S.out) dsText(g, 'Tu es tombé à l’eau…', W / 2, py + ph / 2, H * .032, '#5a3b1c', {sh: false});
        else if (S.k >= RA_N) dsText(g, 'Tous au sec !', W / 2, py + ph / 2, H * .038, '#5a3b1c', {sh: false});
        else dsText(g, R && t >= R.dl ? 'Plouf !' : 'Les radeaux bougent…', W / 2, py + ph / 2, H * .032, '#5a3b1c', {sh: false});
        dsText(g, `manche ${Math.min(RA_N, S.k + (counting ? 1 : 0))}/${RA_N}`, px + pw - 14, py + 15, H * .017, '#7a5a34', {f: DS.body, w: 900, sh: false, a: 'right'});
      }
      // les six radeaux : coque à sa couleur, pont en bois, le symbole au milieu, le fanion
      const safeNow = R && t >= R.dl ? raSafe(R) : -1, mine = S.hopTo >= 0 ? -1 : S.on;
      for (let c = 0; c < 6; c++) {
        const p = raftAt(P, c, t, W, H), rw = W * .25, rh = H * .075, a = 1 - p.sink * .85, yy = p.y + p.sink * H * .025, col = RA_C[c][1];
        if (p.sink > 0) for (let i = 0; i < 3; i++) circ(g, p.x + Math.sin(t * 7 + i * 2 + c) * rw * .3, yy - ((t * 60 + i * 13) % 20), 2 + i, 'rgba(255,255,255,.7)');
        g.save(); g.globalAlpha = a;
        ell(g, p.x, yy + rh * .45, rw * .55, rh * .22, 'rgba(10,40,80,.35)');
        if (c === safeNow) { g.globalAlpha = .6 + .3 * Math.sin(t * 10); ell(g, p.x, yy, rw * .68, rh * .82, 'rgba(255,240,150,.6)'); g.globalAlpha = a; }
        if (c === mine && c === curC) { g.globalAlpha = .55 + .35 * Math.sin(t * 8); rr(g, p.x - rw / 2 - 6, yy - rh / 2 - 6, rw + 12, rh + 17, 14, null, '#7dffa8', 5); g.globalAlpha = a; }   // je suis sur la bonne couleur
        rr(g, p.x - rw / 2, yy - rh / 2 + 5, rw, rh, 10, shade(col, -.35), DS.ink, 2.5);
        rr(g, p.x - rw / 2, yy - rh / 2, rw, rh, 10, col, DS.ink, 2.5);
        rr(g, p.x - rw / 2 + 6, yy - rh / 2 + 6, rw - 12, rh - 12, 5, vgrad(g, yy - rh / 2, yy + rh / 2, ['#d4a26a', '#b07c48']), DS.ink, 1.6);
        for (let i = 1; i < 5; i++) line(g, p.x - rw / 2 + 6 + i * (rw - 12) / 5, yy - rh / 2 + 7, p.x - rw / 2 + 6 + i * (rw - 12) / 5, yy + rh / 2 - 7, 'rgba(70,40,15,.5)', 1.6);
        line(g, p.x - rw / 2 + 10, yy - rh / 2 + 9, p.x + rw / 2 - 10, yy - rh / 2 + 9, 'rgba(255,240,210,.35)', 2);
        circ(g, p.x - rw * .28, yy, rh * .32 + 2, DS.ink); circ(g, p.x - rw * .28, yy, rh * .32, '#fffaf0'); raSym(g, c, p.x - rw * .28, yy, rh * .21, col, 1.8);
        line(g, p.x + rw * .36, yy, p.x + rw * .36, yy - rh * 1.1, DS.ink, 5.5); line(g, p.x + rw * .36, yy, p.x + rw * .36, yy - rh * 1.1, '#7d532f', 3);
        g.beginPath(); g.moveTo(p.x + rw * .36, yy - rh * 1.1); g.lineTo(p.x + rw * .36 - rw * .24, yy - rh * .9 + Math.sin(t * 4 + c) * 2); g.lineTo(p.x + rw * .36, yy - rh * .58); g.closePath(); g.fillStyle = col; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
        g.restore();
      }
      // la truite dorée : des ronds dans l'eau juste avant, puis le saut
      if (R && R.fish && !S.out && !S.fish.includes(k)) {
        const F = R.fish, pre = F.at - t; if (pre > 0 && pre < .45) { const u = 1 - pre / .45; g.save(); g.globalAlpha = .8 * u; g.strokeStyle = '#fff'; g.lineWidth = 2.5; for (let i = 0; i < 2; i++) { g.beginPath(); g.ellipse(W * F.x - F.dir * W * .13, H * F.y, W * (.02 + i * .025) * (1 + u), W * (.007 + i * .009) * (1 + u), 0, 0, Math.PI * 2); g.stroke(); } g.restore(); }
        const f = raFishAt(F, t, W, H); if (f) raDrawFish(g, f.x, f.y, W * .065, f.a, F.dir, t);
      }
      // les joueurs (sur les radeaux, au ponton ou en vol) ; moi devant, avec ma flèche
      const s = W * .054, line_ = mpLine(rivals, myOrd), drawn = [];
      line_.forEach(e => {
        let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const Rv = e.R; nm = Rv.n === 'Ton record' ? me : Rv.nm; col = Rv.col; alpha = Rv.rec ? .5 : 1; st = Rv.sc ? Rv.sc.state() : Rv.a ? {score: Rv.a[1], lives: Rv.a[2], on: Rv.a[3], hopTo: Rv.a[4], hopT: Rv.a[5], out: Rv.a[6], lastRes: Rv.a[7], resT: Rv.a[8], hopFrom: Rv.a[9]} : {score: 0, lives: RA_LIVES, on: -1, hopTo: -1, hopT: -9, out: 0, lastRes: -1, resT: -9, hopFrom: -1}; }
        const o = e.me ? myOrd : (e.R.ord !== undefined ? e.R.ord : 7), p = posOf(st, t, o);
        drawn.push({e, st, nm, col, alpha, p});
      });
      drawn.sort((a, b) => (a.e.me ? 1 : 0) - (b.e.me ? 1 : 0) || a.p.y - b.p.y);
      for (const d of drawn) {
        const {st, p} = d, out = !!st.out, fell = st.lastRes === 0 && t - st.resT < .5;
        if (out && t - st.out > .6) continue;
        const pose = p.air ? 'jump' : fell ? 'fall' : st.lastRes >= 1 && t - st.resT < .8 ? 'cheer' : 'stand';
        if (!p.air) ell(g, p.x, p.y + 2, s * .55, s * .14, 'rgba(0,0,0,.25)');
        mpKid(g, p.x, p.y, s * (d.e.me ? 1.12 : 1), d.nm, d.col, pose, t * 3, d.alpha * (out ? .5 : 1) * (1 - (p.sink || 0) * .8));
        mpMark(g, p.x, p.y - s * 2.6, s * 1.2, st.lastRes >= 1, (t - st.resT) / .9);
        if (d.e.me && rivals.length) mpToi(g, p.x, p.y - s * 3.2, s * 1.1, t);
      }
      if (S.plouf && t - S.plouf.t < .8) { const u = (t - S.plouf.t) / .8; g.save(); g.globalAlpha = 1 - u; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.ellipse(S.plouf.x, S.plouf.y, W * .05 + u * W * .1, (W * .05 + u * W * .1) * .35, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
      // à la première manche, une main montre quoi faire si on n'a pas encore sauté
      if (!this.mode && k === 0 && counting && S.on < 0 && S.hopTo < 0 && t - R.ann > 1 && !S.out) {
        const p = raftAt(P, raSafe(R), t, W, H), b = Math.abs(Math.sin(t * 6)) * H * .015; g.save(); g.translate(p.x + W * .02, p.y + H * .02 + b); g.rotate(-.35);
        rr(g, -W * .022, -H * .005, W * .044, H * .05, W * .02, '#fff', DS.ink, 2.2); rr(g, -W * .014, -H * .035, W * .028, H * .04, W * .014, '#fff', DS.ink, 2.2); g.restore();
        dsPill(g, W / 2, H * .245, H * .04, `Touche le radeau ${RA_C[raSafe(R)][0].toLowerCase()} !`, {fill: DS.paper});
      }
      // mes bouées et mon score, en bas sur le ponton
      for (let i = 0; i < RA_LIVES; i++) { const x = W * .085 + i * W * .09, y = H * .955, R1 = W * .034, on = i < S.lives, pop = i === S.lives - 1 && t - S.fishT < .5 ? 1 + .35 * Math.sin((t - S.fishT) / .5 * Math.PI) : 1; g.save(); g.translate(x, y); g.scale(pop, pop); g.translate(-x, -y); circ(g, x, y + 2, R1 + 3, 'rgba(20,14,50,.3)'); circ(g, x, y, R1 + 2, DS.ink); circ(g, x, y, R1, on ? '#ff5a4e' : '#d9cfc0'); if (on) for (let a = 0; a < 4; a++) { g.beginPath(); g.arc(x, y, R1, a * Math.PI / 2 + .2, a * Math.PI / 2 + .75); g.arc(x, y, R1 * .5, a * Math.PI / 2 + .75, a * Math.PI / 2 + .2, true); g.closePath(); g.fillStyle = '#fff'; g.fill(); } circ(g, x, y, R1 * .5 + 2, DS.ink); circ(g, x, y, R1 * .5, '#7d532f'); g.restore(); }
      dsPill(g, W * .95, H * .955, H * .046, `${S.score} pts`, {a: 'right', fill: DS.gold});
      if (S.fish.length) { for (let i = 0; i < S.fish.length; i++) raDrawFish(g, W * (.33 + i * .075), H * .957, W * .026, 0, 1, 0); }
      if (t < RA_GO - .35) {                                    // la règle en images, avant la première manche
        const raft = (ci, sunk) => (gg, sz) => { const [, col] = RA_C[ci], y0 = sz * .18; if (sunk) { gg.save(); gg.globalAlpha = .55; gg.translate(0, sz * .1); gg.rotate(.35); }
          rr(gg, -sz * .4, y0 - sz * .12, sz * .8, sz * .24, sz * .06, '#a0683a', col, 4); for (let k2 = -1; k2 <= 1; k2++) line(gg, k2 * sz * .2, y0 - sz * .1, k2 * sz * .2, y0 + sz * .1, 'rgba(60,35,15,.5)', 1.5);
          circ(gg, -sz * .2, y0, sz * .09 + 1.5, DS.ink); circ(gg, -sz * .2, y0, sz * .09, '#fffaf0'); raSym(gg, ci, -sz * .2, y0, sz * .06, col, 1.2);
          line(gg, sz * .25, y0 - sz * .1, sz * .25, y0 - sz * .4, DS.ink, 2.5); gg.beginPath(); gg.moveTo(sz * .25, y0 - sz * .4); gg.lineTo(sz * .05, y0 - sz * .33); gg.lineTo(sz * .25, y0 - sz * .26); gg.closePath(); gg.fillStyle = col; gg.fill(); gg.strokeStyle = DS.ink; gg.lineWidth = 1.5; gg.stroke();
          if (sunk) { gg.restore(); for (const k2 of [-1, 1]) circ(gg, k2 * sz * .3, sz * .38, sz * .06, 'rgba(120,190,240,.8)'); dsText(gg, 'plouf !', 0, sz * .48, sz * .16, '#2a6fd6', {f: DS.body, w: 900, sh: false}); } };
        const sign = (word, col, ci, alt) => (gg, sz) => { rr(gg, -sz * .5, -sz * .66, sz, sz * .42, sz * .08, '#f7e7c4', '#5a3b1c', 2.5); if (alt) dsText(gg, 'Non…', 0, -sz * .58, sz * .11, '#5a3b1c', {f: DS.body, w: 900, sh: false}); dsText(gg, word, 0, alt ? -sz * .4 : -sz * .45, sz * .2, col, {out: DS.ink, ow: 2.5, mw: sz * .9}); raft(ci)(gg, sz); };
        const trout = (gg, sz, tt) => { for (let i = 0; i < 2; i++) { gg.beginPath(); gg.ellipse(0, sz * .36, sz * (.16 + i * .12), sz * (.04 + i * .035), 0, 0, Math.PI * 2); gg.strokeStyle = 'rgba(60,140,220,.8)'; gg.lineWidth = 2; gg.stroke(); } raDrawFish(gg, 0, -sz * .02 - Math.abs(Math.sin(tt * 3)) * sz * .08, sz * .22, -.35, 1, tt); dsText(gg, '+100', 0, sz * .54, sz * .15, '#a8770c', {out: '#fff', ow: 3, sh: false}); };
        dsRules(g, W, H, t, t, {title: 'Les radeaux', txt: 'Saute sur le radeau de la couleur annoncée avant la fin du compte', y: .52, h: .4, left: RA_GO - .35 - t, cards: [
          {ico: sign('JAUNE !', RA_C[1][1], 1), ok: true, cap: 'touche le jaune'},
          {ico: raft(2, true), ok: false, cap: 'les autres coulent'},
          {ico: sign('VERT !', RA_C[3][1], 3, true), ok: true, cap: 'il change d’avis !'},
          {ico: trout, cap: 'touche la truite'}]});
        if (t > 1.6) dsPill(g, W / 2, H * .74, H * .042, 'Saute vite : Éclair ! +50', {fill: DS.gold, s: clamp01((t - 1.6) / .25)});
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('lifebuoy')} ${S.score} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.score, S.lives, S.on, S.hopTo, Math.round(S.hopT * 1000) / 1000, S.out ? 1 : 0, S.lastRes, Math.round(S.resT * 1000) / 1000, S.hopFrom, S.fish.reduce((m, i) => m | (1 << i), 0)],
    apply(a) { const [, sc, lv, on, ht, hT, out, lr, rT, hf, fm] = a; Object.assign(S, {score: sc, lives: lv, on, hopTo: ht, hopT: hT, out, lastRes: lr, resT: rT, hopFrom: hf}); if (fm !== undefined) S.fish = P.K.map((K, i) => fm & (1 << i) ? i : -1).filter(i => i >= 0); },
    ai(v, salt = 1) { plan = raBotPlan(P, cfg, v, salt); },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => P.end + .4,
  };
}
// le plan d'un bot qui finit pile à v = 100 × manches + 50 × éclairs + 100 × truites (tiré de la graine, même résultat partout)
function raBotPlan(P, cfg, v, salt) {
  const fk = P.K.map((K, i) => K.fish ? i : -1).filter(i => i >= 0);
  for (let f = Math.min(fk.length, Math.floor(v / RA_FPTS)); f >= 0; f--) {
    const rest = v - f * RA_FPTS, n0 = Math.min(RA_N, Math.floor(rest / RA_PTS)), e0 = (rest - n0 * RA_PTS) / RA_EPTS;
    if (rest < 0 || e0 !== Math.floor(e0) || e0 > n0) continue;
    const r0 = seedR(cfg, 751 + salt + f * 13), mMax = Math.floor((n0 - e0) / 3), mWant = Math.floor(mMax * (.3 + .7 * r0()));   // quelques éclairs à la place de manches, pour faire naturel
    for (let m = mWant; m >= 0; m--) {
      const n = n0 - m, e = e0 + 2 * m, r = seedR(cfg, 811 + salt + f * 7 + m), ok = mpFails(RA_N, RA_LIVES, n, r);
      const firstFail = ok.indexOf(0), free = fk.filter(i => firstFail < 0 || i <= firstFail);   // la truite, seulement quand il a encore ses deux bouées
      if (free.length < f) continue;
      const fishSet = new Set(free.slice().sort(() => r() - .5).slice(0, f)), outK = (() => { let h = RA_LIVES; for (let i = 0; i < RA_N; i++) if (!ok[i] && --h <= 0) return i; return RA_N; })(), okK = ok.map((x, i) => x && i < outK ? i : -1).filter(i => i >= 0), eclSet = new Set(okK.slice().sort(() => r() - .5).slice(0, e));
      const w = P.K.map(() => Math.floor(r() * 4)), w2 = P.K.map(() => Math.floor(r() * 6));
      const R = P.K.map((K, i) => {
        const safe = raSafe(K), thr = raThr(K), ref = K.flip ? K.flip.at + .15 : K.ann + .12, A = {hops: [], done: new Set(), fish: fishSet.has(i) ? K.fish.at + .35 + r() * .3 : 0};
        if (!ok[i]) A.hops.push([K.ann + K.win * (.3 + r() * .4), -1]);
        else if (eclSet.has(i)) A.hops.push([Math.min(thr - RA_HOP - .03, ref + r() * Math.max(0, thr - RA_HOP - .03 - ref)), safe]);
        else { const lo = thr - RA_HOP + .06, hi = K.dl - RA_HOP - .08; A.hops.push([K.ann + .02, -2]); A.hops.push([lo + r() * Math.max(0, hi - lo), safe]); }   // pas d'éclair : s'il est déjà dessus, il en part d'abord
        return A;
      });
      return {R, w, w2};
    }
  }
  return {R: P.K.map(() => ({hops: [], done: new Set(), fish: 0})), w: [], w2: []};
}
window.__raT = {radeauPlan, raThr, raBotPlan, raSafe, raftAt, raFishAt};                // pour les tests
PLACE_GAMES.radeaux = {
  ghostRec: r => r.k,
  name: 'Les radeaux de la Bave', rule: 'Au pied du Saut-Grand, six radeaux de couleur flottent sur la Bave, chacun avec son symbole, et tout le monde est sur le ponton. Le pêcheur lève sa pancarte : « JAUNE ! ». Touche le radeau jaune pour sauter dessus avant la fin du compte : tous les autres coulent, plouf ! 100 points par manche, +50 si tu sautes vite (Éclair !). Entre les manches, un ou deux radeaux changent de place ; plus tard, deux radeaux s’échangent en plein compte et le pêcheur change d’avis (« Non… VERT ! »). Et quand la truite dorée saute entre les radeaux, touche-la : +100 et une bouée de rendue. Deux bouées ; le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, RA_MAXV, 0) / 50) * 50, key: v => v,
  fmt: v => `${v} pts`, sub: () => 'manches, éclairs et truites',
  bot: c => {                                                   // un joueur qui rate parfois, saute vite une fois sur deux, et attrape des truites
    const P = radeauPlan(c.seed), sk = .8 + R() * .17; let v = 0, h = RA_LIVES;
    for (const K of P.K) {
      if (K.fish && R() < .35 + sk * .3) { v += RA_FPTS; h = Math.min(RA_LIVES, h + 1); }
      const p = sk - (K.flip ? .1 : 0) - (K.swap ? .04 : 0) - (3.4 - K.win) * .05;
      if (R() < p) v += RA_PTS + (R() < sk * .6 ? RA_EPTS : 0); else if (--h <= 0) break;
    }
    return v;
  },
  sim: progSim(v => v, 50000), dur: (v, c) => radeauPlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('lifebuoy')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: radeauxScene,
};

// ================================================================ 6. LA PLUIE DE CAPSULES : sous la Halle
// Jour de marché : des capsules pleuvent du toit de la Halle ! Glisse le doigt pour te placer : elles tombent dans ta pinte.
// Capsule : 1 point. Capsule dorée : 5 points. Guêpe : tu es sonné une seconde. Tout le monde sur la même place, en même temps.
const CP_DUR = 30, CP_GO = 1.6, CP_Y0 = .15, CP_Y1 = .78, CP_R = .075, CP_SPD = 1.55, CP_BOT = 1.25, CP_STUN = 1.1;
function capsPlan(seed) {
  const r = mulberry((seed ^ 0x63617073) >>> 0), I = []; let t = CP_GO;
  while (t < CP_DUR - 1.9) {
    const f = (t - CP_GO) / (CP_DUR - CP_GO), gold = r() < .08 + .07 * f, wasp = !gold && t > 4 && r() < .13 + .09 * f;
    const fall = gold ? 1.15 : wasp ? 1.4 : 1.7 - .35 * f;
    I.push({t, x: .08 + r() * .84, fall, land: t + fall, w: gold ? 5 : wasp ? 0 : 1, kind: gold ? 'g' : wasp ? 'w' : 'c', hue: Math.floor(r() * 4), spin: r() * 6});
    t += (.4 - .2 * f) * (.6 + r() * .8);
  }
  I.sort((a, b) => a.land - b.land);
  return {I};
}
const CP_DPC = new Map(), CP_X0 = [.2, .4, .6, .8], cpVar = salt => ((salt % 4) + 4) % 4;   // chaque bot part d'un endroit différent de la place
// les chemins possibles d'un bot (vitesse limitée) : quels totaux il peut faire pile. salt : chaque bot prend son propre chemin
// (les totaux possibles sont les mêmes quel que soit le chemin choisi : bot() et ai() restent d'accord)
function capsDP(seed, salt = 0) {
  const key = seed + ':' + salt; if (CP_DPC.has(key)) return CP_DPC.get(key);
  if (CP_DPC.size > 40) CP_DPC.clear();
  const r = salt ? mulberry(((seed ^ Math.imul(salt, 0x2c1b3c6d)) >>> 0) || 1) : null, x0 = CP_X0[cpVar(salt)];
  const it = capsPlan(seed).I.filter(i => i.w > 0), n = it.length, M = it.reduce((a, i) => a + i.w, 0);
  const reach = it.map(() => new Int16Array(M + 1).fill(-2));  // reach[j][s] : on peut finir sur la capsule j avec s points (valeur : la capsule d'avant, -1 = départ)
  for (let j = 0; j < n; j++) {
    const J = it[j], rj = reach[j];
    if (Math.abs(J.x - x0) <= CP_BOT * (J.land - CP_GO)) rj[J.w] = -1;
    const ord = [...Array(j).keys()]; if (r) for (let a = ord.length - 1; a > 0; a--) { const b = Math.floor(r() * (a + 1)); [ord[a], ord[b]] = [ord[b], ord[a]]; } else ord.reverse();
    for (const i of ord) {
      const I = it[i]; if (J.land - I.land < .05 || Math.abs(J.x - I.x) > CP_BOT * (J.land - I.land)) continue;
      const ri = reach[i]; for (let s = 1; s + J.w <= M; s++) if (ri[s] !== -2 && rj[s + J.w] === -2) rj[s + J.w] = i;
    }
  }
  const end = new Int16Array(M + 1).fill(-1);
  for (let s = 1; s <= M; s++) { const js = []; for (let j = n - 1; j >= 0 && js.length < 4; j--) if (reach[j][s] !== -2) js.push(j); if (js.length) end[s] = js[r ? Math.floor(r() * js.length) : 0]; }   // une fin tardive : le bot joue jusqu'au bout
  let max = 0; for (let s = M; s > 0; s--) if (end[s] >= 0) { max = s; break; }
  const res = {it, reach, end, max, best: v => { v = Math.min(v, max); for (let s = v; s > 0; s--) if (end[s] >= 0) return s; return 0; }};
  CP_DPC.set(key, res); return res;
}
const capsBest = (seed, v) => { const Ds = [0, 1, 2, 3].map(k => capsDP(seed, k)), mx = Math.min(...Ds.map(D => D.max)); for (let s = Math.min(v, mx); s > 0; s--) if (Ds.every(D => D.end[s] >= 0)) return s; return 0; };   // un total que tous les départs savent faire
function capsChain(seed, v, salt = 0) {                         // les capsules qu'un bot attrape pour faire pile v (ou le plus près en dessous)
  const D = capsDP(seed, salt), s0 = D.best(v), out = []; let s = s0, j = s ? D.end[s] : -1;
  while (j >= 0) { const I = D.it[j]; out.push(I); const pj = D.reach[j][s]; s -= I.w; j = pj; }
  return out.reverse();
}
function capsDraw(g, x, y, s, it, t) {                          // une capsule (dentelée), une dorée qui brille, ou une guêpe
  if (it.kind === 'w') {
    const fl = Math.sin(t * 60) * .4;
    g.save(); g.translate(x, y); ell(g, -s * .2, -s * .5, s * .45, s * (.25 + fl * .2), 'rgba(255,255,255,.75)'); ell(g, s * .25, -s * .5, s * .45, s * (.25 - fl * .2), 'rgba(255,255,255,.75)');
    ell(g, 0, 0, s * .7 + 2, s * .48 + 2, DS.ink); ell(g, 0, 0, s * .7, s * .48, '#ffd23f'); g.save(); g.beginPath(); g.ellipse(0, 0, s * .7, s * .48, 0, 0, Math.PI * 2); g.clip(); for (let i = -1; i <= 1; i++) g.fillRect(i * s * .3 - s * .08, -s, s * .16, s * 2); g.restore();
    g.fillStyle = '#222'; for (let i = -1; i <= 1; i++) g.fillRect(i * s * .3 - s * .07, -s * .45, s * .14, s * .9);
    circ(g, -s * .62, 0, s * .22, '#222'); circ(g, -s * .68, -s * .06, s * .06, '#fff'); g.restore(); return;
  }
  const gold = it.kind === 'g', col = gold ? '#ffcc33' : ['#e63946', '#2a9d8f', '#3a86ff', '#7b2cbf'][it.hue];
  g.save(); g.translate(x, y); g.rotate(it.spin + t * 3);
  g.beginPath(); for (let i = 0; i < 21; i++) { const a = i / 21 * Math.PI * 2, rr2 = i % 2 ? s * .82 : s; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fillStyle = shade(col, -.25); g.fill(); g.strokeStyle = DS.ink; g.lineWidth = Math.max(1.2, s * .09); g.stroke();
  circ(g, 0, 0, s * .72, col); circ(g, -s * .2, -s * .22, s * .2, 'rgba(255,255,255,.45)');
  tx(g, 'M', 0, s * .04, s * .8, gold ? '#8a5a00' : '#fff', {st: false});
  g.restore();
  if (gold) for (let i = 0; i < 4; i++) { const a = t * 4 + i * Math.PI / 2; tx(g, '✦', x + Math.cos(a) * s * 1.4, y + Math.sin(a) * s * 1.4, s * .55, '#fff6c4', {st: false}); }
}
function capsKid(g, x, y, s, n, col, stun, alpha, t) {           // un pote qui tient sa pinte au-dessus de la tête
  g.save(); g.globalAlpha = alpha;
  mpKid(g, x, y, s, n, col, stun ? 'fall' : 'jump', t * 3, 1);
  const my = y - s * 2.35, mw = s * .95, mh = s * .62;
  rr(g, x - mw / 2 - 1.5, my - mh / 2 - 1.5, mw + 3, mh + 3, 6, DS.ink); rr(g, x - mw / 2, my - mh / 2, mw, mh, 5, 'rgba(230,240,255,.85)', '#fff', 2);
  rr(g, x - mw / 2 + 3, my - mh / 2 + mh * .35, mw - 6, mh * .6, 3, '#f6b93b'); rr(g, x - mw / 2 + 2, my - mh / 2 - 2, mw - 4, mh * .28, 6, '#fffdf2');
  g.beginPath(); g.arc(x + mw / 2, my, mh * .28, -Math.PI / 2, Math.PI / 2); g.strokeStyle = DS.ink; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
  g.restore();
}
function capsulesScene(cfg, q) {
  const P = capsPlan(cfg.seed);
  let W, H, S, fx, ban, chain = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const iy = (it, t) => H * lerp(CP_Y0, CP_Y1, (t - it.t) / it.fall);
  const botX = t => {                                           // le bot : de capsule en capsule, en ligne droite
    const x0 = CP_X0[cpVar(chain ? chain.salt : 0)];
    if (!chain || !chain.length) return x0 + Math.sin(t * .8) * .05;
    let px = x0, pt = CP_GO; for (const c of chain) { if (t <= c.land) { const u = clamp01((t - pt) / Math.max(.01, c.land - pt)); return lerp(px, c.x, u); } px = c.x; pt = c.land; }
    return px;
  };
  return {
    skin: 'ds', dur: CP_DUR, hint: 'Glisse le doigt pour attraper les capsules dans ta pinte, évite les guêpes !',
    init(w, h) { W = w; H = h; this_ = this; S = {x: .5, tx: .5, score: 0, stun: -9, next: 0, ci: 0, lastT: -9, lastW: 0, gold: 0}; fx = mkFx2(); ban = mkBanner(); this._bump = dsBump(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, capsulesScene, cfg, W, H, 7); myOrd = mpMyOrd(q); for (const R of rivals) { R.dx = .5; R.sc0 = 0; } },
    down(x, y, t) { if (!this.mode) S.tx = clamp01(x / W); },
    move(x, y, t) { if (!this.mode) S.tx = clamp01(x / W); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai') {
        S.x = botX(t);
        while (chain && S.ci < chain.length && t >= chain[S.ci].land) { const c = chain[S.ci++]; S.score += c.w; S.lastT = c.land; S.lastW = c.w; }
        return;
      }
      if (t > S.stun + CP_STUN && t >= CP_GO * .5) { const d = S.tx - S.x, mx = CP_SPD * dt; S.x += Math.abs(d) <= mx ? d : Math.sign(d) * mx; }
      while (S.next < P.I.length && t >= P.I[S.next].land) {     // ce qui arrive à hauteur de pinte : attrapé ou raté
        const it = P.I[S.next++];
        if (Math.abs(it.x - S.x) > CP_R) continue;
        it._got = 1;
        if (it.kind === 'w') { if (t > S.stun + CP_STUN) { S.stun = t; L.snd('buzz'); L.vib([70, 40, 70]); ban.show('Aïe, une guêpe !', DS.bad, null, .8); fx.burst(W * S.x, H * CP_Y1, 10, {kind: 'dot', cols: ['#ffd23f', '#222'], sp: 130, life: .5, grav: 200, sz: 3}); } }
        else { S.score += it.w; S.lastT = t; S.lastW = it.w; L.snd(it.kind === 'g' ? 'cheer' : 'tok', it.kind === 'g' ? 1 : 1 + Math.random() * .3); popTxt(W * it.x, H * CP_Y1 - H * .06, '+' + it.w, it.kind === 'g' ? DS.gold : '#fff'); fx.burst(W * it.x, H * CP_Y1, it.kind === 'g' ? 14 : 5, {kind: 'dot', cols: it.kind === 'g' ? ['#ffd23f', '#fff6c4'] : ['#ffffff', '#f6b93b'], sp: 110, life: .45, grav: 160, sz: 3}); this.urgent = true; }
      }
      if (t >= CP_DUR - 5 && !S.gold) { S.gold = 1; if (!this._ghost) { ban.show('Pluie dorée !', DS.gold, 'les dernières secondes', 1.1); L.snd('fanfare'); } }
    },
    draw(g, t) {
      const dt = 1 / 60;
      // la Halle : le grand toit de tuiles, les piliers de pierre, les étals du marché, la place
      const bk = 'halle2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, b => {
        const ink = DS.ink;
        b.fillStyle = vgrad(b, 0, H * .3, ['#6fb0e8', '#cfe9fb']); b.fillRect(0, 0, W, H * .3);
        for (const [x, y, r] of [[.15, .05, .04], [.8, .04, .035]]) for (const [dx, dy, kk] of [[0, 0, 1], [.04, .008, .8], [-.035, .01, .7]]) ell(b, W * (x + dx), H * (y + dy), W * r * kk * 1.3, W * r * kk * .7, 'rgba(255,255,255,.85)');
        // le grand toit de tuiles de la Halle, sa charpente, les piliers de pierre
        b.beginPath(); b.moveTo(-W * .05, H * .15); b.lineTo(W * .1, H * .03); b.lineTo(W * .9, H * .03); b.lineTo(W * 1.05, H * .15); b.closePath(); b.fillStyle = vgrad(b, H * .03, H * .15, ['#c2573a', '#a8492c', '#8a3a22']); b.fill(); b.strokeStyle = ink; b.lineWidth = 2.4; b.stroke();
        b.save(); b.clip(); b.strokeStyle = 'rgba(80,25,10,.35)'; b.lineWidth = 1.2; for (let y = H * .042; y < H * .15; y += H * .013) { b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); for (let x = ((y / (H * .013)) % 2) * W * .02; x < W; x += W * .04) { b.beginPath(); b.moveTo(x, y); b.lineTo(x, y + H * .013); b.stroke(); } } b.restore();
        rr(b, -4, H * .148, W + 8, H * .022, 2, '#6b4426', ink, 2);
        b.fillStyle = vgrad(b, H * .17, H * .48, ['#2e2116', '#4a3826']); b.fillRect(0, H * .17, W, H * .31);
        for (let i = 0; i < 7; i++) { const x = W * (.04 + i * .155); line(b, x + W * .02, H * .17, x + W * .095, H * .21, '#5a4028', 4); line(b, x + W * .17, H * .17, x + W * .095, H * .21, '#5a4028', 4); }
        for (let i = 0; i < 6; i++) { const x = W * (.03 + i * .188); rr(b, x, H * .17, W * .05, H * .31, 3, null); b.fillStyle = vgrad(b, 0, 0, ['#ddd0b4', '#ddd0b4']); b.fillStyle = (() => { const gr = b.createLinearGradient(x, 0, x + W * .05, 0); gr.addColorStop(0, '#e6dabf'); gr.addColorStop(1, '#bfb092'); return gr; })(); b.fill(); b.strokeStyle = ink; b.lineWidth = 1.8; b.stroke(); for (let k = 1; k < 6; k++) line(b, x + 2, H * (.17 + k * .052), x + W * .05 - 2, H * (.17 + k * .052), 'rgba(90,70,40,.3)', 1); rr(b, x - 3, H * .465, W * .05 + 6, H * .02, 2, '#b3a487', ink, 1.6); }
        // les étals : auvents rayés, cagettes de fruits et légumes du Lot
        for (let i = 0; i < 4; i++) { const x = W * (.1 + i * .22), y = H * .37, w = W * .16, cl = ['#e63946', '#2a9d8f', '#f4a261', '#3a86ff'][i];
          rr(b, x, y, w, H * .08, 4, '#9a7448', ink, 1.8);
          for (let k = 0; k < 6; k++) { b.fillStyle = k % 2 ? '#fff' : cl; b.beginPath(); b.moveTo(x + k * w / 6, y - H * .045); b.lineTo(x + (k + 1) * w / 6, y - H * .045); b.lineTo(x + (k + 1) * w / 6, y - H * .02); b.quadraticCurveTo(x + (k + .5) * w / 6, y - H * .008, x + k * w / 6, y - H * .02); b.closePath(); b.fill(); }
          b.strokeStyle = ink; b.lineWidth = 1.6; b.strokeRect(x, y - H * .045, w, H * .025);
          for (let k = 0; k < 5; k++) { const fx2 = x + W * .02 + k * W * .03, fy = y + H * .018, fc = ['#ff7f50', '#9acd32', '#ffd23f', '#c0392b', '#8e44ad'][(k + i) % 5]; circ(b, fx2, fy, W * .013 + 1, ink); circ(b, fx2, fy, W * .013, fc); circ(b, fx2 - 2, fy - 2, W * .004, 'rgba(255,255,255,.6)'); } }
        dsPanel(b, W * .34, H * .07, W * .32, H * .045, {fill: '#f4e7c5', r: 8, lip: 3}); dsText(b, 'LA HALLE', W / 2, H * .092, H * .028, '#6b2a18', {sh: false});
        // la place pavée
        b.fillStyle = vgrad(b, H * .48, H, ['#d6c9b0', '#b8aa90']); b.fillRect(0, H * .48, W, H * .52); line(b, 0, H * .48, W, H * .48, ink, 2);
        b.strokeStyle = 'rgba(90,80,60,.25)'; b.lineWidth = 1; for (let y = H * .5, i = 0; y < H; y += H * .028, i++) { b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); for (let x = (i % 2) * W * .035; x < W; x += W * .07) { b.beginPath(); b.moveTo(x, y); b.lineTo(x, y + H * .028); b.stroke(); } }
        dsGrain(b, W, H, .05); dsVignette(b, W, H, .15);
      });
      const ghostItems = this.mode === 'tv';
      // les ombres au sol (là où ça va tomber), puis ce qui tombe
      for (const it of P.I) {
        if (t < it.t - .05 || t > it.land + .5 || (it._got && !ghostItems)) continue;
        const k = clamp01((t - it.t) / it.fall); if (t <= it.land) ell(g, W * it.x, H * CP_Y1 + H * .085, W * .02 * (.4 + k * .8), H * .006 * (.4 + k * .8), it.kind === 'w' ? 'rgba(120,0,0,.3)' : 'rgba(0,0,0,.25)');
        const y = t <= it.land ? iy(it, t) : H * CP_Y1 + (t - it.land) * H * .8; if (y > H) continue;
        capsDraw(g, W * it.x, y, W * (it.kind === 'g' ? .044 : it.kind === 'w' ? .05 : .036), it, t);
      }
      // les autres, derrière ; moi devant
      const s = W * .078, line_ = mpLine(rivals, myOrd), base = H * CP_Y1 + s * 2.35;
      line_.forEach(e => {
        if (e.me) return; const R = e.R; let x, st;
        if (R.sc) { st = R.sc.state(); x = st.x; }
        else if (R.a) { R.dx += (R.a[2] / 1000 - R.dx) * Math.min(1, dt * 10); x = R.dx; st = {score: R.a[1], stun: R.a[3], lastT: R.a[4], lastW: R.a[5]}; }
        else { x = .5; st = {score: 0, stun: -9, lastT: -9, lastW: 0}; }
        capsKid(g, W * x, base, s * .86, R.n === 'Ton record' ? me : R.nm, R.col, t - st.stun < CP_STUN, R.rec ? .4 : .62, t + R.i);
        if (t - st.lastT < .6 && st.lastW) dsText(g, '+' + st.lastW, W * x, base - s * 3.1 - (t - st.lastT) * 30, s * .45, st.lastW > 1 ? DS.gold : '#fff', {out: DS.ink, ow: 3, sh: false});
        dsText(g, R.rec ? 'Ton record' : String(R.n).split(' ')[0], W * x, base + s * .32, s * .3, '#fff', {out: DS.ink, ow: 3, sh: false});
      });
      {
        const stun = t - S.stun < CP_STUN;
        capsKid(g, W * S.x, base, s, me, mcol, stun, 1, t);
        if (stun) for (let i = 0; i < 3; i++) { const a = t * 8 + i * 2.1; txf(g, '🐝', W * S.x + Math.cos(a) * s * .7, base - s * 2.1 + Math.sin(a) * s * .25, s * .35, '#fff'); }
        if (rivals.length) mpToi(g, W * S.x, base - s * 3.55, s, t);
      }
      // le score, la pluie dorée
      if (!window.__thumbClean) { const pw = dsPill(g, W * .96, H * .225, H * .046, `${S.score} capsule${S.score > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.score, t) : 1}); }
      if (t < CP_GO) tx(g, 'Prêts ?', W / 2, H * .45, W * .1, '#fff');
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('coin')} ${S.score}`,
    endTxt: v => `${v} capsule${v > 1 ? 's' : ''}`,
    snap: t => [t, S.score, Math.round(S.x * 1000), Math.round(S.stun * 100) / 100, Math.round(S.lastT * 100) / 100, S.lastW],
    apply(a) { const [, sc, x, st, lt, lw] = a; S.score = sc; S.x = x / 1000; S.stun = st; S.lastT = lt; S.lastW = lw; },
    ai(v, salt = 1) { chain = capsChain(cfg.seed, v, salt); chain.salt = salt; },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => CP_DUR + .3,
  };
}
PLACE_GAMES.capsules = {
  ghostRec: r => r.k,
  name: 'La pluie de capsules', rule: 'Jour de marché sous la Halle : il pleut des capsules du toit ! Tout le monde tient sa pinte au-dessus de la tête, sur la même place. Glisse le doigt pour te placer sous ce qui tombe (l’ombre au sol te montre où) : une capsule vaut 1 point, une capsule dorée 5 points. Attention aux guêpes : elles te sonnent une seconde. Et à la fin, c’est la pluie dorée ! Le plus de points en 30 secondes gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 400, 0)), key: v => v,
  fmt: v => `${v} capsule${v > 1 ? 's' : ''}`, sub: () => 'en 30 secondes',
  bot: c => { const D = capsDP(c.seed); return capsBest(c.seed, Math.round(D.max * (.36 + R() * .36))); },
  sim: progSim(v => v, CP_DUR * 1000), dur: () => CP_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('coin')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0)}</span>`,
  scene: capsulesScene,
};
