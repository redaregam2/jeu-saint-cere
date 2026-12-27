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
function mpToi(g, x, y, s, t) {                                // la flèche « TOI » au-dessus de ma tête
  const ay = y - Math.sin(t * 5) * s * .08;
  g.beginPath(); g.moveTo(x, ay + s * .32); g.lineTo(x - s * .22, ay + s * .05); g.lineTo(x + s * .22, ay + s * .05); g.closePath(); g.fillStyle = MGOLD; g.fill();
  rr(g, x - s * .5, ay - s * .38, s, s * .44, s * .2, MGOLD, '#2a1a0c', 2); txf(g, 'TOI', x, ay - s * .16, s * .3, '#2a1a0c', {w: 900});
}
function mpTag(g, x, y, s, nm, W) {                            // le nom sous un joueur
  const tw = Math.min(W * .22, s * 3.2); rr(g, x - tw / 2, y, tw, s * .42, s * .2, 'rgba(10,8,30,.55)'); txf(g, nm, x, y + s * .21, s * .27, '#fff', {w: 700, mw: tw * .92});
}
function mpMark(g, x, y, s, ok, k) {                           // ✓ ou ✗ au-dessus de la tête, qui saute puis s'efface
  if (k < 0 || k > 1) return; const a = k > .7 ? (1 - k) / .3 : 1, sc = k < .15 ? .6 + k / .15 * .5 : 1.1 - Math.min(.1, (k - .15));
  g.save(); g.globalAlpha = clamp01(a); circ(g, x, y, s * .3 * sc + 2, '#fff'); circ(g, x, y, s * .3 * sc, ok ? '#22b35e' : '#e5484d');
  g.strokeStyle = '#fff'; g.lineWidth = s * .08; g.lineCap = 'round'; g.beginPath();
  if (ok) { g.moveTo(x - s * .13, y); g.lineTo(x - s * .03, y + s * .1); g.lineTo(x + s * .14, y - s * .1); } else { g.moveTo(x - s * .1, y - s * .1); g.lineTo(x + s * .1, y + s * .1); g.moveTo(x + s * .1, y - s * .1); g.lineTo(x - s * .1, y + s * .1); }
  g.stroke(); g.restore();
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
  const skin = '#e9b48c', dk = shade(col, -.3);
  for (const sd of [-1, 1]) {
    g.beginPath();
    if (out) { g.moveTo(sd * s * .16, -s * .62); g.lineTo(sd * s * .5, -s * .48); g.lineTo(sd * s * .55, -s * .05); }
    else { g.moveTo(sd * s * .16, -s * .62); g.quadraticCurveTo(sd * s * .22, -s * .32, sd * s * .14, 0); }
    g.strokeStyle = '#2b3150'; g.lineWidth = s * .2; g.lineCap = 'round'; g.stroke();
    ell(g, sd * s * (out ? .6 : .16), -s * (out ? .03 : 0), s * .13, s * .07, '#f4f4f4');
  }
  rr(g, -s * .34, -s * 1.38, s * .68, s * .8, s * .2, col); rr(g, -s * .34, -s * .72, s * .68, s * .1, s * .04, dk);
  for (const sd of [-1, 1]) {
    const raised = (sd < 0 && up === 1) || (sd > 0 && up === 2), fc = sd < 0 ? MA_RED : MA_BLUE;
    const ex = sd * s * (raised ? .55 : .5), ey = raised ? -s * 1.95 : -s * .78;
    g.beginPath(); g.moveTo(sd * s * .3, -s * 1.25); g.quadraticCurveTo(sd * s * .58, -s * (raised ? 1.5 : 1.05), ex, ey); g.strokeStyle = col; g.lineWidth = s * .17; g.lineCap = 'round'; g.stroke();
    const tx2 = raised ? ex + sd * s * .06 : ex + sd * s * .3, ty2 = raised ? ey - s * .8 : ey + s * .42, wv = Math.sin(k * 13 + sd) * s * (raised ? .07 : .02);
    line(g, ex, ey, tx2, ty2, '#6b4a2a', s * .07);
    g.beginPath();
    if (raised) { g.moveTo(tx2, ty2); g.quadraticCurveTo(tx2 + sd * s * .28, ty2 + wv, tx2 + sd * s * .55, ty2 + s * .06 + wv); g.lineTo(tx2 + sd * s * .55, ty2 + s * .4 + wv); g.quadraticCurveTo(tx2 + sd * s * .28, ty2 + s * .34 - wv, tx2, ty2 + s * .32); }
    else { g.moveTo(tx2, ty2); g.lineTo(tx2 + sd * s * .3, ty2 - s * .12 + wv); g.lineTo(tx2 + sd * s * .26, ty2 + s * .18 + wv); g.lineTo(tx2 - sd * s * .02, ty2 + s * .2); }
    g.closePath(); g.fillStyle = fc; g.fill(); g.strokeStyle = shade(fc, -.35); g.lineWidth = 1.2; g.stroke();
    circ(g, ex, ey, s * .1, skin);
  }
  face(g, n, 0, -s * 1.72, s * .38, Math.max(1.5, s * .07));
  if (out) for (let i = 0; i < 3; i++) { const a = k * 6 + i * 2.1; tx(g, '✦', Math.cos(a) * s * .45, -s * 2.2 + Math.sin(a) * s * .12, s * .3, '#ffe066', {st: false}); }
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
      if (ok) { L.snd('ding', 1 + Math.min(.4, S.score * .02)); popTxt(W / 2, H * .47, why || 'Bravo !', MGOOD); }
      else { L.snd('buzz'); L.vib([60, 40, 60]); ban.show(S.out ? 'Éliminé !' : why || 'Raté !', MBAD, S.out ? `${S.score} ordre${S.score > 1 ? 's' : ''} réussi${S.score > 1 ? 's' : ''}` : `encore ${S.hearts} cœur${S.hearts > 1 ? 's' : ''}`, 1.05); fx.burst(W / 2, H * .7, 10, ['#e5484d', '#ffffff'], 140, .5, 200, 3); }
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
    init(w, h) { W = w; H = h; this_ = this; S = {k: 0, score: 0, hearts: MA_LIVES, out: 0, raise: 0, raiseT: -9, lastRes: -1, resT: -9, endShown: 0}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, maireScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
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
      if (S.k >= MA_N && !S.endShown) { S.endShown = t; if (!this._ghost && !this.mode) { ban.show('Fin du discours !', MGOLD, `${S.score} / ${MA_N}`, 1.4); L.snd('fanfare'); } }
      if (S.endShown && t - S.endShown > 1.4) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60;
      // la mairie : toit d'ardoise, horloge, deux rangées de fenêtres, le balcon et les drapeaux, la place pavée
      bgLayer(g, W, H, BG, 'mairie', b => {
        b.fillStyle = vgrad(b, 0, H * .2, ['#7cc3ff', '#d4ecff']); b.fillRect(0, 0, W, H * .2);
        b.fillStyle = '#4f5868'; b.beginPath(); b.moveTo(-W * .02, H * .14); b.lineTo(W * .1, H * .06); b.lineTo(W * .9, H * .06); b.lineTo(W * 1.02, H * .14); b.closePath(); b.fill();
        b.fillStyle = '#5d6678'; for (let x = W * .12; x < W * .9; x += W * .06) b.fillRect(x, H * .065, 2, H * .07);
        rr(b, W * .42, H * .02, W * .16, H * .1, 6, '#e8dcc4', '#bfae8c', 2); circ(b, W * .5, H * .065, W * .05, '#fff'); b.strokeStyle = '#333'; b.lineWidth = 2; b.beginPath(); b.arc(W * .5, H * .065, W * .05, 0, Math.PI * 2); b.stroke();
        line(b, W * .5, H * .065, W * .5, H * .045, '#222', 2.5); line(b, W * .5, H * .065, W * .525, H * .07, '#222', 2);
        b.fillStyle = vgrad(b, H * .14, H * .52, ['#efe4cc', '#e2d3b4']); b.fillRect(0, H * .14, W, H * .38);
        b.fillStyle = 'rgba(160,140,100,.25)'; for (let y = H * .16; y < H * .52; y += H * .035) b.fillRect(0, y, W, 1);
        for (const row of [.17, .36]) for (let i = 0; i < 5; i++) { const x = W * (.07 + i * .19), wy = H * row, ww = W * .1, wh = H * .1; if (row === .17 && i === 2) continue; rr(b, x - 3, wy - 3, ww + 6, wh + 6, 3, '#cbb98f'); rr(b, x, wy, ww, wh, 2, '#2b3a55'); line(b, x + ww / 2, wy, x + ww / 2, wy + wh, '#cbb98f', 2); line(b, x, wy + wh * .45, x + ww, wy + wh * .45, '#cbb98f', 2); rr(b, x - 4, wy + wh, ww + 8, H * .012, 2, '#bfae8c'); }
        rr(b, W * .38, H * .36, W * .24, H * .16, 6, '#7a4a2a'); b.fillStyle = '#5e3820'; b.fillRect(W * .495, H * .37, 3, H * .15);
        rr(b, W * .3, H * .325, W * .4, H * .03, 4, '#2f3b5a'); txf(b, 'MAIRIE', W / 2, H * .34, H * .022, '#f4e7c5', {w: 800});
        b.fillStyle = vgrad(b, H * .52, H, ['#b8ab95', '#9c8f7a']); b.fillRect(0, H * .52, W, H * .48);
        b.strokeStyle = 'rgba(80,70,55,.25)'; b.lineWidth = 1;
        for (let y = H * .53, i = 0; y < H; y += H * .03, i++) { b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); for (let x = (i % 2) * W * .04; x < W; x += W * .08) { b.beginPath(); b.moveTo(x, y); b.lineTo(x, y + H * .03); b.stroke(); } }
        for (let i = 0; i < 3; i++) rr(b, W * (.33 - i * .02), H * (.5 + i * .012), W * (.34 + i * .04), H * .014, 2, ['#d6cab2', '#ccbfa6', '#c2b49a'][i]);
      });
      // les drapeaux tricolores et le balcon, avec le maire et son porte-voix
      for (const sd of [-1, 1]) {
        const px = W / 2 + sd * W * .2, wv = Math.sin(t * 3 + sd) * 3;
        line(g, px, H * .3, px + sd * W * .08, H * .2, '#6b5a3a', 3);
        const fx0 = px + sd * W * .08, fy0 = H * .2;
        [['#2f5bd3', 0], ['#ffffff', 1], ['#e63946', 2]].forEach(([c, i]) => { g.fillStyle = c; g.beginPath(); g.moveTo(fx0 + sd * i * W * .025, fy0 + wv * i * .3); g.lineTo(fx0 + sd * (i + 1) * W * .025, fy0 + wv * (i + 1) * .3); g.lineTo(fx0 + sd * (i + 1) * W * .025, fy0 + H * .045 + wv * (i + 1) * .3); g.lineTo(fx0 + sd * i * W * .025, fy0 + H * .045 + wv * i * .3); g.closePath(); g.fill(); });
      }
      // l'ordre affiché reste dans la bulle jusqu'au bout de son temps, même quand on y a déjà répondu
      const ko = cur(t), open = ko >= 0 && !S.out, sk = S.out ? -1 : P.O.findIndex(x => t >= x.t && t < x.t + x.win), shown = sk >= 0, o = shown ? P.O[sk] : null, talk = shown && t - o.t < .55;
      { // le maire
        const mx = W / 2, my = H * .27, s = W * .07, bob = talk ? Math.sin(t * 30) * 1.2 : 0;
        rr(g, mx - s * .8, my - s * .2, s * 1.6, s * 1.4, s * .3, '#2b2f3e');
        g.save(); g.beginPath(); g.rect(mx - s * .8, my - s * .2, s * 1.6, s * 1.4); g.clip();
        [['#2f5bd3', -1], ['#ffffff', 0], ['#e63946', 1]].forEach(([c, i]) => { g.strokeStyle = c; g.lineWidth = s * .14; g.beginPath(); g.moveTo(mx - s * .75 + i * s * .14, my - s * .2); g.lineTo(mx + s * .75 + i * s * .14, my + s * 1.1); g.stroke(); });
        g.restore();
        circ(g, mx, my - s * .55 + bob, s * .55, '#f1c4a0'); ell(g, mx, my - s * .98 + bob, s * .45, s * .16, '#d9d9d9');
        ell(g, mx - s * .2, my - s * .62 + bob, s * .06, s * .07, '#222'); ell(g, mx + s * .2, my - s * .62 + bob, s * .06, s * .07, '#222');
        ell(g, mx, my - s * .38 + bob, s * .28, s * .08, '#8a8a8a');
        if (talk) ell(g, mx, my - s * .26 + bob, s * .12, s * .1 + Math.abs(Math.sin(t * 22)) * s * .06, '#7a2020');
        const ang = shown ? -.35 : .6; g.save(); g.translate(mx + s * .7, my + s * .1); g.rotate(ang); rr(g, 0, -s * .12, s * .5, s * .24, 3, '#d8d8d8'); g.beginPath(); g.moveTo(s * .5, -s * .14); g.lineTo(s * .95, -s * .34); g.lineTo(s * .95, s * .34); g.lineTo(s * .5, s * .14); g.closePath(); g.fillStyle = '#f2f2f2'; g.fill(); g.strokeStyle = '#999'; g.lineWidth = 1.5; g.stroke(); g.restore();
        rr(g, W * .3, H * .3, W * .4, H * .028, 3, '#222833'); for (let x = W * .31; x < W * .69; x += W * .03) line(g, x, H * .3, x, H * .328, '#3c4456', 2); rr(g, W * .29, H * .295, W * .42, H * .01, 2, '#3c4456');
      }
      // la bulle : l'ordre en cours
      { const bx = W * .07, by = H * .035, bw = W * .86, bh = H * .135;
        rr(g, bx, by + 4, bw, bh, 18, 'rgba(0,0,0,.25)'); rr(g, bx, by, bw, bh, 18, '#ffffff', MINK, 3);
        g.beginPath(); g.moveTo(W * .47, by + bh - 1); g.lineTo(W * .5, H * .205); g.lineTo(W * .55, by + bh - 1); g.closePath(); g.fillStyle = '#fff'; g.fill();
        if (t < MA_GO) { txf(g, 'Mesdames et messieurs…', W / 2, by + bh * .36, H * .026, MINK, {w: 800}); const n = Math.ceil(MA_GO - t); tx(g, n > 2 ? 'Prêts ?' : String(Math.max(1, n)), W / 2, by + bh * .72, H * .04, MGOLD); }
        else if (shown) {
          const pop = Math.min(1, (t - o.t) / .12), wcol = o.ink ? MA_BLUE : MA_RED, word = o.c ? 'BLEU !' : 'ROUGE !';
          if (!o.trap) txf(g, 'Le maire a dit :', W / 2, by + bh * .28, H * .024, '#555', {w: 800});
          g.save(); g.translate(W / 2, by + bh * (o.trap ? .5 : .62)); g.scale(.7 + pop * .3, .7 + pop * .3); tx(g, word, 0, 0, H * (o.trap ? .058 : .05), wcol, {sw: 5, mw: bw * .9}); g.restore();
          const left = 1 - (t - o.t) / o.win; rr(g, bx + bw * .08, by + bh - H * .016, bw * .84, H * .007, 3, '#e3e6ee'); rr(g, bx + bw * .08, by + bh - H * .016, bw * .84 * clamp01(left), H * .007, 3, left < .3 ? MBAD : MGOOD);
        } else if (S.k >= MA_N || S.out) txf(g, S.out ? 'Tu es éliminé…' : 'Merci à tous !', W / 2, by + bh / 2, H * .032, MINK, {w: 800});
        else txf(g, '…', W / 2, by + bh / 2, H * .05, '#9aa', {w: 900});
        txf(g, `ordre ${shown ? sk + 1 : Math.min(MA_N, S.k)}/${MA_N}`, bx + bw - 10, by + 14, H * .016, '#8a90a0', {w: 800, a: 'right'});
      }
      // mes cœurs, mon score
      for (let i = 0; i < MA_LIVES; i++) mpHeart(g, W * .07 + i * W * .07, H * .555, W * .055, i < S.hearts ? '#ff4d6d' : 'rgba(255,255,255,.35)');
      rr(g, W * .66, H * .535, W * .3, H * .042, H * .021, 'rgba(10,8,30,.55)'); txf(g, `${S.score} ✓`, W * .81, H * .556, H * .028, MGOLD, {w: 900});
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
        const bx = sd ? W * .52 : W * .04, bw = W * .44, d = pr(sd) ? 0 : 5;
        rr(g, bx, by2 + 5, bw, bh2, 18, shade(c, -.4)); rr(g, bx, by2 + 5 - d, bw, bh2, 18, open ? c : shade(c, -.15), 'rgba(255,255,255,.5)', 2);
        const fx1 = bx + bw * .2, fy1 = by2 + 5 - d + bh2 * .22; line(g, fx1, fy1, fx1, fy1 + bh2 * .6, '#f4e7c5', 4); g.beginPath(); g.moveTo(fx1, fy1); g.lineTo(fx1 + bw * .16, fy1 + bh2 * .12); g.lineTo(fx1, fy1 + bh2 * .26); g.closePath(); g.fillStyle = '#fff'; g.fill();
        tx(g, lab, bx + bw * .6, by2 + 5 - d + bh2 / 2, bh2 * .34, '#fff', {sw: 4});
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
// Six radeaux de couleur flottent sur la Bave. Le pêcheur lève sa pancarte : « JAUNE ! ». Touche le radeau jaune pour sauter
// dessus avant la fin du compte : tous les autres coulent, plouf ! Les radeaux changent de place à chaque manche, deux d'entre
// eux s'échangent parfois en plein compte, et le pêcheur change même d'avis (« Non… VERT ! »). Deux bouées ; le plus de manches gagne.
const RA_N = 10, RA_LIVES = 2, RA_GO = 4.2, RA_SHUF = .65, RA_SINK = 1.25, RA_HOP = .3;
const RA_C = [['ROUGE', '#e63946'], ['JAUNE', '#ffcf33'], ['BLEU', '#3a86ff'], ['VERT', '#2ec27e'], ['VIOLET', '#9b5de5'], ['ORANGE', '#ff8c42']];
function radeauPlan(seed) {
  const r = mulberry((seed ^ 0x72616674) >>> 0), K = []; let t = RA_GO, perm = [0, 1, 2, 3, 4, 5];
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  for (let k = 0; k < RA_N; k++) {
    const f = k / (RA_N - 1), win = 2.9 - 1.5 * f;           // le compte : de 2,9 s à 1,4 s
    perm = mix(perm);                                         // perm[place] = couleur du radeau à cette place
    const col = Math.floor(r() * 6), ann = t + RA_SHUF, dl = ann + win;
    let swap = null, flip = null;
    if (k >= 3 && r() < .55) { let b = Math.floor(r() * 5); if (b >= col) b++; swap = {at: ann + win * (.3 + .22 * r()), a: col, b}; }   // le bon radeau échange sa place avec un autre
    if (k >= 5 && r() < .4) { let c2 = Math.floor(r() * 5); if (c2 >= col) c2++; flip = {at: ann + win * (.4 + .14 * r()), col: c2}; }   // « Non… VERT ! »
    K.push({t0: t, perm, col, ann, dl, swap, flip, win}); t = dl + RA_SINK + .3;
  }
  return {K, end: t};
}
const raSafe = R => R.flip ? R.flip.col : R.col;
const raSlot = (s, W, H) => ({x: W * [.2, .5, .8][s % 3], y: H * [.44, .62][Math.floor(s / 3)]});
function raEnd(R, c) { let s = R.perm.indexOf(c); if (R.swap && (c === R.swap.a || c === R.swap.b)) s = R.perm.indexOf(c === R.swap.a ? R.swap.b : R.swap.a); return s; }
function raRound(P, t) { let k = -1; for (let i = 0; i < P.K.length; i++) { if (P.K[i].t0 <= t) k = i; else break; } return k; }
function raftAt(P, c, t, W, H) {                               // où est le radeau de couleur c à l'instant t (et s'il coule)
  const k = raRound(P, t);
  if (k < 0) return {...raSlot(P.K[0].perm.indexOf(c), W, H), sink: 0};
  const R = P.K[k], s0 = k ? raEnd(P.K[k - 1], c) : R.perm.indexOf(c), s1 = R.perm.indexOf(c);
  const a = raSlot(s0, W, H), b = raSlot(s1, W, H), u = easeIO((t - R.t0) / RA_SHUF);
  let x = lerp(a.x, b.x, u), y = lerp(a.y, b.y, u);
  if (R.swap && t >= R.swap.at && (c === R.swap.a || c === R.swap.b)) { const d = raSlot(R.perm.indexOf(c === R.swap.a ? R.swap.b : R.swap.a), W, H), v = easeIO((t - R.swap.at) / .45); x = lerp(b.x, d.x, v); y = lerp(b.y, d.y, v) - Math.sin(v * Math.PI) * H * .03 * (c === R.swap.a ? 1 : -1); }
  let sink = 0; if (c !== raSafe(R) && t >= R.dl) { const e = t - R.dl; sink = e < .3 ? e / .3 : e < RA_SINK ? 1 : Math.max(0, 1 - (e - RA_SINK) / .3); }
  return {x, y: y + Math.sin(t * 2.2 + c * 1.7) * H * .004, sink};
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
  const canHop = t => { const k = raRound(P, t); if (k < 0) return false; const R = P.K[k]; return t >= R.ann && t < R.dl; };
  function hop(c, t) {
    if (S.hopTo >= 0 && t < S.hopT + RA_HOP) return; if (S.hopTo >= 0) { S.on = S.hopTo; S.hopTo = -1; }
    if (c === S.on) return;
    S.hopFrom = S.on; S.hopTo = c; S.hopT = t; this_.urgent = true; if (!this_._ghost && !this_.mode) L.snd('hop');
  }
  function judge(k) {
    const R = P.K[k], safe = raSafe(R);
    if (S.hopTo >= 0) { if (S.hopT + RA_HOP <= R.dl) { S.on = S.hopTo; S.hopTo = -1; } }
    const inAir = S.hopTo >= 0, ok = !inAir && S.on === safe;
    const where = posOf(S, R.dl, myOrd);
    S.k = k + 1; S.lastRes = ok ? 1 : 0; S.resT = R.dl;
    if (ok) S.score++;
    else { S.lives--; S.plouf = {x: where.x, y: where.y, t: R.dl}; S.on = -1; S.hopTo = -1; if (S.lives <= 0) S.out = R.dl; }
    if (!this_._ghost && !this_.mode) {
      if (ok) { L.snd('ding'); popTxt(where.x, where.y - H * .06, k >= RA_N - 1 ? 'Dernier radeau !' : 'Sauvé !', MGOOD); }
      else { L.snd('boing'); L.vib([60, 40, 60]); fx.burst(where.x, where.y, 18, ['#ffffff', '#9fd8ff', '#5fb0ff'], 170, .7, 380, 4, 120); ban.show(S.out ? 'Éliminé !' : 'Plouf !', MBAD, S.out ? `${S.score} manche${S.score > 1 ? 's' : ''}` : inAir ? 'encore en l’air…' : `encore ${S.lives} bouée`, 1.05); }
    }
    this_.urgent = true;
  }
  return {
    skin: 'ds', dur: P.end + .3, hint: 'Touche le radeau de la couleur annoncée pour sauter dessus, avant qu’il soit trop tard !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: 0, on: -1, hopFrom: -1, hopTo: -1, hopT: -9, score: 0, lives: RA_LIVES, out: 0, lastRes: -1, resT: -9, plouf: null, endShown: 0}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, radeauxScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) {
      if (this.mode || S.out || !canHop(t)) return;
      let best = -1, bd = 1e9; for (let c = 0; c < 6; c++) { const p = raftAt(P, c, t, W, H), d = Math.hypot((x - p.x) / 1.4, y - p.y); if (d < bd) { bd = d; best = c; } }
      if (best >= 0 && bd < W * .16) hop(best, t);
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.out) { if (t - S.out > 1.8) this.over = true; return; }
      if (S.hopTo >= 0 && t >= S.hopT + RA_HOP) { S.on = S.hopTo; S.hopTo = -1; if (!this._ghost && !this.mode) { L.snd('land'); const p = posOn(S.on, t, myOrd); fx.ring(p.x, p.y + H * .01, 'rgba(255,255,255,.8)', W * .08, .45, 3, .35); } }
      while (S.k < RA_N && t >= P.K[S.k].dl) { judge(S.k); if (S.out) return; }
      const k = raRound(P, t);
      if (k >= 0 && !this._ghost && !this.mode) {                  // la pancarte qui change d'avis : un petit son
        const R = P.K[k]; if (R.flip && t >= R.flip.at && !R._fs) { R._fs = 1; L.snd('whoosh'); ban.show('Non…', '#fff', null, .6); }
        if (t >= R.ann && !R._as) { R._as = 1; L.snd('whistle'); }
      }
      if (this.mode === 'ai' && plan && k >= 0 && k === S.k) {    // le bot : il saute sur le bon radeau (ou sur un mauvais) à son rythme
        const R = P.K[k], safe = raSafe(R), ok = plan.ok[k];
        let at = R.ann + R.win * plan.rt[k]; if (R.flip && ok) at = Math.max(at, R.flip.at + .15); at = Math.min(at, R.dl - RA_HOP - .08);
        if (t >= at && t < R.dl && !plan.done[k]) {
          plan.done[k] = 1; const cur = S.hopTo >= 0 ? S.hopTo : S.on;
          if (ok) { if (cur !== safe) hop(safe, t); }
          else if (cur === safe || cur < 0) { let w = R.flip ? R.col : plan.wrong[k]; if (w === safe) w = (safe + 1) % 6; hop(w, t); }
        }
      }
      if (S.k >= RA_N && !S.endShown) { S.endShown = 1; if (!this._ghost && !this.mode) { ban.show('Tous au sec !', MGOLD, `${S.score} / ${RA_N}`, 1.4); L.snd('fanfare'); } }
      if (S.k >= RA_N && t > P.end - .1) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, k = raRound(P, t), R = k >= 0 ? P.K[k] : null;
      // le Saut-Grand : la falaise, la cascade, la Bave, les rives, le ponton
      bgLayer(g, W, H, BG, 'bave', b => {
        b.fillStyle = vgrad(b, 0, H * .22, ['#6f8f6a', '#4e6b4a']); b.fillRect(0, 0, W, H * .26);
        b.fillStyle = '#7d7468'; b.beginPath(); b.moveTo(0, H * .05); for (let x = 0; x <= W; x += W / 12) b.lineTo(x, H * (.06 + .03 * Math.sin(x * .05))); b.lineTo(W, H * .27); b.lineTo(0, H * .27); b.fill();
        for (let i = 0; i < 14; i++) { const x = (i * 97) % W, y = H * (.08 + (i * 37 % 15) / 100); ell(b, x, y, W * .05, H * .02, i % 2 ? '#8a8174' : '#6c645a'); }
        b.fillStyle = vgrad(b, 0, H * .26, ['#cfefff', '#8fd0ff']); b.fillRect(W * .36, H * .03, W * .28, H * .23);
        b.fillStyle = vgrad(b, H * .24, H * .82, ['#4aa3df', '#2f7fc0']); b.fillRect(0, H * .24, W, H * .58);
        b.fillStyle = '#5d9b4f'; b.beginPath(); b.moveTo(0, H * .24); b.lineTo(W * .07, H * .3); b.lineTo(W * .04, H * .5); b.lineTo(W * .08, H * .82); b.lineTo(0, H * .82); b.fill();
        b.beginPath(); b.moveTo(W, H * .24); b.lineTo(W * .93, H * .32); b.lineTo(W * .96, H * .55); b.lineTo(W * .92, H * .82); b.lineTo(W, H * .82); b.fill();
        for (const [x, y] of [[.03, .35], [.97, .4], [.02, .62], [.98, .7], [.05, .78], [.95, .26]]) { circ(b, W * x, H * y, W * .05, '#3f7f3a'); circ(b, W * x + 6, H * y - 6, W * .035, '#4f9446'); }
        b.fillStyle = vgrad(b, H * .8, H, ['#9a6b3f', '#7a5230']); b.fillRect(0, H * .8, W, H * .2);
        for (let x = 0; x < W; x += W * .09) { b.fillStyle = 'rgba(60,35,15,.35)'; b.fillRect(x, H * .8, 2, H * .2); }
        rr(b, 0, H * .795, W, H * .012, 0, '#5e3b1f');
      });
      // l'eau qui coule, l'écume de la cascade
      g.save(); g.globalAlpha = .35; for (let i = 0; i < 26; i++) { const x = (i * 53.3) % W, y = H * .26 + ((t * 70 + i * 41) % (H * .54)); line(g, x, y, x, y + H * .02, '#ffffff', 2); } g.restore();
      for (let i = 0; i < 9; i++) { const x = W * (.38 + i * .03), y = H * .03 + ((t * 160 + i * 37) % (H * .21)); line(g, x, y, x, y + H * .04, 'rgba(255,255,255,.75)', 3); }
      for (let i = 0; i < 6; i++) circ(g, W * (.38 + i * .05) + Math.sin(t * 2 + i) * 4, H * .265, W * .045 + Math.sin(t * 3 + i) * 3, 'rgba(255,255,255,.55)');
      // la pancarte du pêcheur (en haut)
      { const px = W * .14, py = H * .055, pw = W * .72, ph = H * .14;
        rr(g, px, py + 5, pw, ph, 16, 'rgba(0,0,0,.3)'); rr(g, px, py, pw, ph, 16, '#e9d3a5', '#6e4a26', 4);
        if (t < RA_GO) { txf(g, 'Le pêcheur du Saut-Grand…', W / 2, py + ph * .34, H * .024, '#5a3b1c', {w: 800}); tx(g, 'Prêts ?', W / 2, py + ph * .72, H * .04, MGOLD); }
        else if (R && t >= R.ann && t < R.dl && !S.out) {
          const c = R.flip && t >= R.flip.at ? R.flip.col : R.col, flipK = R.flip ? (t - R.flip.at) / .25 : 9, sc = flipK >= 0 && flipK < 1 ? Math.abs(Math.cos(flipK * Math.PI)) : 1;
          g.save(); g.translate(W / 2, py + ph / 2); g.scale(1, Math.max(.05, sc));
          rr(g, -pw * .44, -ph * .36, pw * .2, ph * .72, 10, RA_C[c][1], '#fff', 3);
          tx(g, (R.flip && t >= R.flip.at ? 'NON… ' : '') + RA_C[c][0] + ' !', pw * .12, 0, H * .042, RA_C[c][1], {sw: 6, mw: pw * .62}); g.restore();
          const left = R.dl - t; rr(g, px + pw * .06, py + ph - H * .018, pw * .88, H * .008, 3, '#c9b48a'); rr(g, px + pw * .06, py + ph - H * .018, pw * .88 * clamp01(left / R.win), H * .008, 3, left < .6 ? MBAD : MGOOD);
        } else if (S.out) txf(g, 'Tu es tombé à l’eau…', W / 2, py + ph / 2, H * .03, '#5a3b1c', {w: 800});
        else if (S.k >= RA_N) txf(g, 'Tous au sec !', W / 2, py + ph / 2, H * .036, '#5a3b1c', {w: 800});
        else txf(g, R && t >= R.dl ? 'Plouf !' : 'Les radeaux bougent…', W / 2, py + ph / 2, H * .03, '#5a3b1c', {w: 800});
        txf(g, `manche ${Math.min(RA_N, S.k + (R && t >= R.ann && t < R.dl ? 1 : 0))}/${RA_N}`, px + pw - 10, py + 12, H * .016, '#7a5a34', {w: 800, a: 'right'});
      }
      // les six radeaux
      const safeNow = R && t >= R.dl ? raSafe(R) : -1;
      for (let c = 0; c < 6; c++) {
        const p = raftAt(P, c, t, W, H), rw = W * .25, rh = H * .075, a = 1 - p.sink * .85, yy = p.y + p.sink * H * .025;
        if (p.sink > 0) for (let i = 0; i < 3; i++) circ(g, p.x + Math.sin(t * 7 + i * 2 + c) * rw * .3, yy - ((t * 60 + i * 13) % 20), 2 + i, 'rgba(255,255,255,.7)');
        g.save(); g.globalAlpha = a;
        ell(g, p.x, yy + rh * .45, rw * .55, rh * .22, 'rgba(10,40,80,.35)');
        if (c === safeNow) { g.globalAlpha = .6 + .3 * Math.sin(t * 10); ell(g, p.x, yy, rw * .66, rh * .78, 'rgba(255,240,150,.55)'); g.globalAlpha = a; }
        rr(g, p.x - rw / 2, yy - rh / 2, rw, rh, 8, RA_C[c][1], shade(RA_C[c][1], -.4), 3);
        rr(g, p.x - rw / 2 + 5, yy - rh / 2 + 5, rw - 10, rh - 10, 5, '#b98a55');
        for (let i = 1; i < 5; i++) line(g, p.x - rw / 2 + 5 + i * (rw - 10) / 5, yy - rh / 2 + 6, p.x - rw / 2 + 5 + i * (rw - 10) / 5, yy + rh / 2 - 6, 'rgba(90,55,25,.45)', 1.5);
        line(g, p.x + rw * .36, yy, p.x + rw * .36, yy - rh * 1.1, '#5e3b1f', 3);
        g.beginPath(); g.moveTo(p.x + rw * .36, yy - rh * 1.1); g.lineTo(p.x + rw * .36 - rw * .22, yy - rh * .9 + Math.sin(t * 4 + c) * 2); g.lineTo(p.x + rw * .36, yy - rh * .6); g.closePath(); g.fillStyle = RA_C[c][1]; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
        g.restore();
      }
      // les joueurs (sur les radeaux, au ponton ou en vol) ; moi devant, avec ma flèche
      const s = W * .052, line_ = mpLine(rivals, myOrd), drawn = [];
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
        const pose = p.air ? 'jump' : fell ? 'fall' : st.lastRes === 1 && t - st.resT < .8 ? 'cheer' : 'stand';
        if (!p.air) ell(g, p.x, p.y + 2, s * .55, s * .14, 'rgba(0,0,0,.25)');
        mpKid(g, p.x, p.y, s * (d.e.me ? 1.12 : 1), d.nm, d.col, pose, t * 3, d.alpha * (out ? .5 : 1) * (1 - (p.sink || 0) * .8));
        mpMark(g, p.x, p.y - s * 2.6, s * 1.2, st.lastRes === 1, (t - st.resT) / .9);
        if (d.e.me && rivals.length) mpToi(g, p.x, p.y - s * 3.2, s * 1.1, t);
      }
      if (S.plouf && t - S.plouf.t < .8) { const u = (t - S.plouf.t) / .8; g.save(); g.globalAlpha = 1 - u; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.ellipse(S.plouf.x, S.plouf.y, W * .05 + u * W * .1, (W * .05 + u * W * .1) * .35, 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
      // mes bouées et mon score, en bas sur le ponton
      for (let i = 0; i < RA_LIVES; i++) { const x = W * .08 + i * W * .085, y = H * .955; circ(g, x, y, W * .032, i < S.lives ? '#ff5a4e' : 'rgba(255,255,255,.3)'); circ(g, x, y, W * .015, '#7a5230'); if (i < S.lives) for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2 + .4; line(g, x + Math.cos(an) * W * .016, y + Math.sin(an) * W * .016, x + Math.cos(an) * W * .031, y + Math.sin(an) * W * .031, '#fff', 3); } }
      rr(g, W * .66, H * .933, W * .3, H * .044, H * .022, 'rgba(10,8,30,.55)'); txf(g, `${S.score} ✓`, W * .81, H * .955, H * .028, MGOLD, {w: 900});
      if (t < RA_GO - .35) {                                    // la règle en images, avant la première manche
        const raft = (ci, sunk) => (gg, sz) => { const [, col] = RA_C[ci], y0 = sz * .18; if (sunk) { gg.save(); gg.globalAlpha = .55; gg.translate(0, sz * .1); gg.rotate(.35); }
          rr(gg, -sz * .4, y0 - sz * .12, sz * .8, sz * .24, sz * .06, '#a0683a', col, 4); for (let k = -1; k <= 1; k++) line(gg, k * sz * .2, y0 - sz * .1, k * sz * .2, y0 + sz * .1, 'rgba(60,35,15,.5)', 1.5);
          line(gg, sz * .25, y0 - sz * .1, sz * .25, y0 - sz * .4, DS.ink, 2.5); gg.beginPath(); gg.moveTo(sz * .25, y0 - sz * .4); gg.lineTo(sz * .05, y0 - sz * .33); gg.lineTo(sz * .25, y0 - sz * .26); gg.closePath(); gg.fillStyle = col; gg.fill(); gg.strokeStyle = DS.ink; gg.lineWidth = 1.5; gg.stroke();
          if (sunk) { gg.restore(); for (const k of [-1, 1]) circ(gg, k * sz * .3, sz * .38, sz * .06, 'rgba(120,190,240,.8)'); dsText(gg, 'plouf !', 0, sz * .48, sz * .16, '#2a6fd6', {f: DS.body, w: 900, sh: false}); } };
        const sign = (word, col, ci, alt) => (gg, sz) => { rr(gg, -sz * .5, -sz * .66, sz, sz * .42, sz * .08, '#f7e7c4', '#5a3b1c', 2.5); if (alt) dsText(gg, 'Non…', 0, -sz * .58, sz * .11, '#5a3b1c', {f: DS.body, w: 900, sh: false}); dsText(gg, word, 0, alt ? -sz * .4 : -sz * .45, sz * .2, col, {out: DS.ink, ow: 2.5, mw: sz * .9}); raft(ci)(gg, sz); };
        dsRules(g, W, H, t, t, {title: 'Les radeaux', txt: 'Saute sur le radeau de la couleur annoncée avant la fin du compte', y: .5, left: RA_GO - .35 - t, cards: [
          {ico: sign('JAUNE !', RA_C[1][1], 1), ok: true, cap: 'touche le radeau jaune'},
          {ico: raft(2, true), ok: false, cap: 'les autres coulent'},
          {ico: sign('VERT !', RA_C[3][1], 3, true), ok: true, cap: 'il change d’avis : suis-le !'}]});
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('lifebuoy')} ${S.score} / ${RA_N}`,
    endTxt: v => `${v} manche${v > 1 ? 's' : ''} au sec`,
    snap: t => [t, S.score, S.lives, S.on, S.hopTo, Math.round(S.hopT * 1000) / 1000, S.out ? 1 : 0, S.lastRes, Math.round(S.resT * 1000) / 1000, S.hopFrom],
    apply(a) { const [, sc, lv, on, ht, hT, out, lr, rT, hf] = a; Object.assign(S, {score: sc, lives: lv, on, hopTo: ht, hopT: hT, out, lastRes: lr, resT: rT, hopFrom: hf}); },
    ai(v, salt = 1) { const r = seedR(cfg, 751 + salt), ok = mpFails(RA_N, RA_LIVES, v, r); plan = {ok, rt: ok.map(() => .3 + r() * .4), wrong: ok.map(() => Math.floor(r() * 6)), done: []}; },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => P.end + .4,
  };
}
PLACE_GAMES.radeaux = {
  ghostRec: r => r.k,
  name: 'Les radeaux de la Bave', rule: 'Au pied du Saut-Grand, six radeaux de couleur flottent sur la Bave, et tout le monde est sur le ponton. Le pêcheur lève sa pancarte : « JAUNE ! ». Touche le radeau jaune pour sauter dessus avant la fin du compte : tous les autres coulent, plouf ! Les radeaux changent de place à chaque manche, deux d’entre eux s’échangent parfois en plein compte, et le pêcheur change même d’avis (« Non… VERT ! »). Deux bouées ; celui qui reste le plus longtemps au sec gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, RA_N, 0)), key: v => v,
  fmt: v => `${v}/${RA_N}`, sub: () => 'manches au sec',
  bot: c => { const P = radeauPlan(c.seed), sk = .8 + R() * .17; let v = 0, h = RA_LIVES; for (const K of P.K) { const p = sk - (K.flip ? .12 : 0) - (K.swap ? .05 : 0) - (2.9 - K.win) * .06; if (R() < p) v++; else if (--h <= 0) break; } return v; },
  sim: progSim(v => v, 40000), dur: (v, c) => radeauPlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('lifebuoy')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + '/' + RA_N}</span>`,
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
