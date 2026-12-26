// ================================================================ ENCORE DES JEUX « TOUS ENSEMBLE », dans l'esprit de 1, 2, 3… Moussette :
// une seule touche, du suspense, on voit les autres prendre des risques (et se planter) en même temps que soi.
// 7. LE PÉTARD DU 14 JUILLET : garde le pétard allumé le plus longtemps possible… et lance-le avant le BOUM
// 8. LA DESCENTE DE SAINT-LAURENT : en caisse à savon, appuie pour foncer, lâche pour freiner, ralentis dans les virages
// 9. LE COMPTOIR DU MAURY : fais glisser ta pinte le plus près du bout du comptoir… sans qu'elle tombe

// ================================================================ 7. LE PÉTARD DU 14 JUILLET (au stade, le soir du feu d'artifice)
// Tout le monde en rang, un pétard à la main. Garde le doigt appuyé : la mèche brûle (plus ou moins vite, par à-coups).
// Lâche pour le lancer en l'air : plus tu l'as gardé, plus ça rapporte (et ça monte de plus en plus vite). Mais si la mèche
// arrive au bout dans ta main : BOUM, zéro pour ce pétard et la tête toute noire. Trois pétards.
const PT_N = 3, PT_GO = 1.8, PT_PREP = 1.6, PT_END = 1.5;
const ptPts = h => Math.round(h * h * 4 + h * 6);
const ptInv = p => { if (p <= 0) return 0; let h = (-6 + Math.sqrt(36 + 16 * p)) / 8; for (let i = 0; i < 4 && ptPts(h) !== p; i++) h += (ptPts(h) < p ? 1 : -1) * 1e-4; return h; };
function petardPlan(seed) {
  const r = mulberry((seed ^ 0x70657461) >>> 0), K = []; let t = PT_GO;
  for (let k = 0; k < PT_N; k++) {
    const fuse = 3.4 + r() * 5.2, t0 = t + PT_PREP, E = t0 + fuse, n = Math.ceil(fuse * 30);
    const sp = []; let burst = 0, slow = 0;                     // la mèche brûle par à-coups : des accélérations (fffft !) et des ralentis
    for (let i = 0; i < n; i++) { if (burst <= 0 && slow <= 0) { const u = r(); if (u < .045) burst = 6 + Math.floor(r() * 10); else if (u < .08) slow = 8 + Math.floor(r() * 14); } sp.push(burst > 0 ? 3.2 : slow > 0 ? .35 : .8 + r() * .4); burst--; slow--; }
    const cum = [0]; for (const v of sp) cum.push(cum[cum.length - 1] + v);
    K.push({t, t0, E, fuse, cum, tot: cum[cum.length - 1]}); t = E + PT_END;
  }
  return {K, end: t};
}
const ptBurn = (K, t) => { if (t <= K.t0) return 0; if (t >= K.E) return 1; const f = (t - K.t0) * 30, i = Math.floor(f), a = K.cum[Math.min(i, K.cum.length - 1)], b = K.cum[Math.min(i + 1, K.cum.length - 1)]; return Math.min(1, (a + (b - a) * (f - i)) / K.tot); };
function petardDraw(g, x, y, s, ang, burn, t, lit) {             // un pétard (bâton rouge, mèche qui grésille)
  g.save(); g.translate(x, y); g.rotate(ang);
  rr(g, -s * .16, -s * .7, s * .32, s * .9, s * .06, '#d62828', '#7a1010', 1.5); rr(g, -s * .16, -s * .5, s * .32, s * .12, 2, '#ffd23f');
  rr(g, -s * .12, -s * .76, s * .24, s * .1, 3, '#f1e3c4');
  const wl = s * .55 * (1 - burn), wx = Math.sin(t * 9) * s * .03;
  g.beginPath(); g.moveTo(0, -s * .76); g.quadraticCurveTo(s * .12 + wx, -s * .76 - wl * .6, wx, -s * .76 - wl); g.strokeStyle = '#4a3b2a'; g.lineWidth = Math.max(1.5, s * .05); g.stroke();
  if (lit) { const sx = wx, sy = -s * .76 - wl, fl = 1 + Math.sin(t * 50) * .3; circ(g, sx, sy, s * .14 * fl, 'rgba(255,220,120,.55)'); circ(g, sx, sy, s * .06 * fl, '#fff6c4');
    for (let i = 0; i < 5; i++) { const a = t * 20 + i * 1.3; line(g, sx, sy, sx + Math.cos(a) * s * .18, sy + Math.sin(a) * s * .18, 'rgba(255,200,80,.8)', 1.2); } }
  g.restore();
}
function petardScene(cfg, q) {
  const P = petardPlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null, shake = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const boom = [];                                            // les fusées lancées (les miennes et celles des autres) : elles éclatent dans le ciel
  const roundAt = t => { for (let k = PT_N - 1; k >= 0; k--) if (t >= P.K[k].t) return k; return -1; };
  function release(t) {
    const K = P.K[S.k]; if (!S.has || t < K.t0 || t >= K.E) return;
    const h = plan && this_.mode === 'ai' ? plan.h[S.k] : t - S.grabT, p = ptPts(h);
    S.has = false; S.doneK = S.k; S.total += p; S.lastPts = p; S.relT = t; S.urgent = 1; this_.urgent = true;
    if (!this_._ghost && !this_.mode) { L.snd('whoosh'); popTxt(W / 2, H * .5, '+' + p, MGOLD); boom.push({t, col: mcol, x: W * .5, R: null, p}); }
  }
  return {
    dur: P.end + .2, hint: 'Garde le doigt appuyé pour tenir le pétard, lâche pour le lancer… avant le BOUM !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, has: false, finger: false, total: 0, lastPts: 0, relT: -9, boomT: -9, endShown: 0, grabT: 0, doneK: -1}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, petardScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) {                                            // on peut prendre le pétard en route, mais les points comptent depuis qu'on l'a en main
      if (this.mode) return; S.finger = true; const k = roundAt(t); if (k < 0) return; const K = P.K[k];
      if (!S.has && S.doneK !== k && S.tookK === k && t >= K.t0 && t < K.E) { S.has = true; S.grabT = t; if (!this._ghost) L.snd('tick'); }
    },
    up(x, y, t) { if (this.mode) return; S.finger = false; release(t); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; shake = Math.max(0, shake - dt * 3);
      for (const R of rivals) {
        if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; }
        const st = R.sc ? R.sc.state() : R.a ? {relT: R.a[4], lastPts: R.a[5], boomT: R.a[6]} : null;   // une fusée part quand un autre lance
        if (st && st.relT > (R.lastRel || -1) && t - st.relT < 1) { R.lastRel = st.relT; boom.push({t, col: R.col, x: null, R, p: st.lastPts}); }
      }
      if (this.mode === 'tv') return;
      const k = roundAt(t);
      if (k > S.k) { S.k = k; S.has = false; S.lastPts = 0; }
      if (k < 0) return;
      const K = P.K[k];
      if (t >= K.t0 && S.tookK !== k) {                       // la mèche s'allume : on a le pétard si on a le doigt posé (les bots le prennent toujours)
        S.tookK = k; S.has = this.mode === 'ai' ? true : S.finger; S.grabT = K.t0;
        if (!this._ghost && !this.mode && S.has) L.snd('tick');
      }
      if (S.has && t >= K.E) {                                 // trop tard : BOUM
        S.has = false; S.lastPts = 0; S.boomT = K.E; S.doneK = k; this.urgent = true;
        if (!this._ghost && !this.mode) { L.snd('thump'); L.vib([120, 60, 160]); shake = 1; ban.show('BOUM !', MBAD, 'zéro pour ce pétard', 1.1); fx.burst(W / 2, H * .78, 26, ['#ffd23f', '#ff7b00', '#555', '#222'], 260, .8, 160, 6); }
      }
      if (this.mode === 'ai' && plan && S.has && plan.h[k] !== null && t >= K.t0 + plan.h[k]) release(t);
      if (!this._ghost && !this.mode && S.has && t > K.t0) { const b = ptBurn(K, t); if (Math.floor(t * 8) !== Math.floor((t - dt) * 8)) L.snd('tick', 1 + b * .6); }
      if (k === PT_N - 1 && t >= K.E + .8 && !S.endShown) { S.endShown = t; if (!this._ghost && !this.mode) { ban.show('Bouquet final !', MGOLD, `${S.total} points`, 1.3); L.snd('fanfare'); } }
    },
    draw(g, t) {
      const dt = 1 / 60, k = Math.max(0, roundAt(t)), K = P.K[k], burn = ptBurn(K, t), lit = t >= K.t0 && t < K.E;
      g.save(); if (shake > 0) g.translate((Math.random() - .5) * shake * 14, (Math.random() - .5) * shake * 14);
      // le stade le soir du 14 juillet : ciel nuit, projecteurs, tribune, la pelouse
      bgLayer(g, W, H, BG, 'stade14', b => {
        b.fillStyle = vgrad(b, 0, H * .62, ['#0b0e2a', '#25285a', '#46407a']); b.fillRect(0, 0, W, H * .62);
        for (let i = 0; i < 60; i++) circ(b, (i * 137.5) % W, (i * 71.3) % (H * .45), (i % 3) * .5 + .6, 'rgba(255,255,255,.7)');
        b.fillStyle = '#151735'; b.beginPath(); b.moveTo(0, H * .55); for (let x = 0; x <= W; x += W / 10) b.lineTo(x, H * (.5 + .03 * Math.sin(x * .03))); b.lineTo(W, H * .62); b.lineTo(0, H * .62); b.fill();
        for (const x of [.08, .92]) { line(b, W * x, H * .62, W * x, H * .2, '#555a70', 3); rr(b, W * x - W * .05, H * .17, W * .1, H * .035, 3, '#d8dce8'); }
        rr(b, 0, H * .52, W, H * .07, 0, '#2c2f52'); for (let i = 0; i < 40; i++) circ(b, (i * 23.7) % W, H * (.535 + (i % 3) * .016), W * .012, ['#e63946', '#3a86ff', '#ffd23f', '#2ec27e', '#f1f1f1'][i % 5]);
        b.fillStyle = vgrad(b, H * .6, H, ['#2f7d3a', '#205c2a']); b.fillRect(0, H * .6, W, H * .4);
        b.strokeStyle = 'rgba(255,255,255,.35)'; b.lineWidth = 2; b.beginPath(); b.moveTo(0, H * .7); b.lineTo(W, H * .7); b.stroke();
        txf(b, '14 JUILLET · SAINT-CÉRÉ', W / 2, H * .505, H * .02, '#ffd23f', {w: 800});
      });
      for (const x of [.08, .92]) { g.save(); g.globalAlpha = .1; g.beginPath(); g.moveTo(W * x, H * .185); g.lineTo(W * (x - .3), H * .62); g.lineTo(W * (x + .3), H * .62); g.closePath(); g.fillStyle = '#fff8d0'; g.fill(); g.restore(); }
      // les fusées dans le ciel
      for (let i = boom.length - 1; i >= 0; i--) {
        const b = boom[i], u = t - b.t; if (u > 2.4) { boom.splice(i, 1); continue; }
        const bx = b.x !== null ? b.x : W * (.15 + .7 * ((b.R && b.R.i || 0) * .37 % 1)), by = H * (.12 + .12 * ((b.R && b.R.i || 0) % 3) / 3);
        if (u < .7) { const yy = lerp(H * .7, by, easeOut(u / .7)); circ(g, bx, yy, 3, '#fff6c4'); line(g, bx, yy, bx, yy + 14, 'rgba(255,220,150,.6)', 2); }
        else { const v = (u - .7) / 1.7, rad = W * (.07 + .1 * Math.min(1, b.p / 200)) * easeOut(Math.min(1, v * 1.6)); g.save(); g.globalAlpha = Math.max(0, 1 - v); for (let j = 0; j < 18; j++) { const a = j / 18 * Math.PI * 2; circ(g, bx + Math.cos(a) * rad, by + Math.sin(a) * rad + v * 12, 2.4, j % 2 ? b.col : '#fff6c4'); } g.restore(); }
      }
      // LE pétard, en grand : la même mèche pour tout le monde
      if (t >= P.K[0].t) {
        const land = W > H * 1.1, bx = W / 2, by = land ? H * .44 : H * .36, bs = land ? H * .33 : W * .32, tX = land ? W * .78 : W / 2;
        if (lit) { g.save(); g.globalAlpha = .35 + burn * .3; circ(g, bx, by - bs * .5, bs * (.5 + burn * .3), 'rgba(255,120,40,.25)'); g.restore(); }
        petardDraw(g, bx, by + bs * .2, bs, 0, lit ? burn : 0, t, lit);
        txf(g, `pétard ${k + 1}/${PT_N}`, land ? W * .15 : W * .5, H * .055, H * (land ? .045 : .022), '#cfd3ff', {w: 800});
        if (t < K.t0) { const n = Math.ceil(K.t0 - t); tx(g, S.finger || this.mode ? 'Garde le doigt !' : 'Pose le doigt !', tX, H * (land ? .2 : .1), H * (land ? .07 : .04), S.finger || this.mode ? MGOOD : MGOLD, {sw: 5}); tx(g, String(n), land ? tX : W * .72, H * .3, H * (land ? .1 : .07), '#fff'); }
        else if (S.has) { const h = t - S.grabT; tx(g, '+' + ptPts(h), tX, H * (land ? .22 : .12), H * (land ? .13 : .05 + Math.min(.03, h * .004)), burn > .75 ? '#ff6b6b' : MGOLD, {sw: 6}); txf(g, 'lâche pour lancer', tX, H * (land ? .34 : .175), H * (land ? .045 : .022), '#fff', {w: 800}); }
        else if (t < K.E + PT_END) {
          const mine = S.boomT === K.E ? 'BOUM !' : S.doneK === k && S.relT >= K.t0 ? `Lancé : +${S.lastPts}` : t < K.E && !this.mode ? 'Pose le doigt pour le prendre !' : 'Raté…';
          txf(g, mine, tX, H * (land ? .22 : .13), H * (land ? .06 : mine.length > 20 ? .028 : .036), S.boomT === K.E ? '#ff6b6b' : mine.startsWith('Pose') ? MGOLD : '#fff', {w: 900, st: true, sw: 4});
        }
      } else tx(g, 'Le feu d’artifice…', W / 2, H * .2, H * .04, '#fff');
      rr(g, W * .66, H * .63, W * .3, H * .045, H * .022, 'rgba(10,8,30,.6)'); txf(g, `${S.total} pts`, W * .81, H * .652, H * .026, MGOLD, {w: 900});
      // tout le monde en rang, pétard en main
      const line_ = mpLine(rivals, myOrd), n = line_.length, span = W * Math.min(.76, .22 * (n - 1)), gap = n > 1 ? span / (n - 1) : 0;
      const s = Math.min(W * .095, H * (W > H * 1.1 ? .1 : .068), n > 1 ? gap * .45 : W), gy = H * .93;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {total: R.a[1], has: !!R.a[3], relT: R.a[4], lastPts: R.a[5], boomT: R.a[6]} : {total: 0, has: false, relT: -9, lastPts: 0, boomT: -9}; }
        const boomed = t - st.boomT < 1.6, threw = t - st.relT < .5;
        ell(g, x, gy + 2, s * .6, s * .15, 'rgba(0,0,0,.3)');
        mpKid(g, x, gy, s, nm, col, boomed ? 'fall' : st.has ? 'jump' : threw ? 'cheer' : 'stand', boomed ? (t - st.boomT) : t * 2 + i, alpha);
        if (boomed) { g.save(); g.globalAlpha = .55 * alpha; circ(g, x, gy - s * 1.72, s * .4, '#111'); g.restore(); for (let j = 0; j < 3; j++) circ(g, x + Math.sin(t * 2 + j) * s * .3, gy - s * (2.3 + j * .35 + (t - st.boomT) * .6), s * (.18 + j * .06), 'rgba(90,90,90,.45)'); }
        if (st.has) petardDraw(g, x + s * .62, gy - s * 1.95, s * .9, .25, lit ? burn : 0, t + i, lit);
        else if (e.me && lit && S.doneK !== k && !this.mode) { g.save(); g.globalAlpha = .35 + .3 * Math.sin(t * 8); petardDraw(g, x + s * .62, gy - s * 1.95, s * .9, .25, 0, t, false); g.restore(); }
        if (t - st.relT < 1.1 && st.lastPts > 0) txf(g, '+' + st.lastPts, x, gy - s * 2.7 - (t - st.relT) * 24, s * .42, MGOLD, {w: 900, st: true, sw: 3});
        if (e.me && n > 1) mpToi(g, x, gy - s * (st.has ? 3.25 : 2.8), s, t);
        if (!e.me) txf(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.total}`, x, gy + s * .32, s * .26, '#fff', {w: 800, st: true, sw: 3, mw: gap * .95 || W});
      });
      if (S.boomT > 0 && t - S.boomT < .25) { g.fillStyle = `rgba(255,200,120,${.6 * (1 - (t - S.boomT) / .25)})`; g.fillRect(0, 0, W, H); }
      g.restore();
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .09); drawPops(g, dt);
    },
    value: () => S.total,
    live: () => S.total, scoreTxt: () => `${ic('rocket-launch')} ${S.total} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.total, S.k, S.has ? 1 : 0, Math.round(S.relT * 1000) / 1000, S.lastPts, Math.round(S.boomT * 1000) / 1000],
    apply(a) { const [, tot, k, has, rT, lp, bT] = a; S.total = tot; S.k = k; S.has = !!has; S.relT = rT; S.lastPts = lp; S.boomT = bT; },
    ai(v, salt = 1) {                                          // répartir v entre les trois pétards (un BOUM de temps en temps), et lancer pile au bon moment
      const r = seedR(cfg, 811 + salt), cap = P.K.map(K => ptPts(K.fuse - .12)); v = Math.max(0, Math.round(v));
      let boomK = P.K.map(() => r() < .22), alive = () => cap.reduce((a, c, i) => a + (boomK[i] ? 0 : c), 0);
      if (v > 0 && boomK.every(b => b)) boomK[Math.floor(r() * PT_N)] = false;
      while (alive() < v && boomK.some(b => b)) boomK[boomK.indexOf(true)] = false;
      v = Math.min(v, alive());
      const idx = P.K.map((_, i) => i).filter(i => !boomK[i]), wts = idx.map(() => .35 + r()), ws = wts.reduce((a, b) => a + b, 0), p = P.K.map(() => 0);
      idx.forEach((i, j) => { p[i] = Math.min(cap[i], Math.floor(v * wts[j] / ws)); });
      let rest = v - p.reduce((a, b) => a + b, 0); for (const i of idx) { const add = Math.min(rest, cap[i] - p[i]); p[i] += add; rest -= add; }
      idx.forEach(i => { if (p[i] === 0) boomK[i] = true; });   // un pétard à zéro : autant le laisser exploser (c'est plus drôle)
      plan = {h: p.map((pp, i) => boomK[i] ? null : ptInv(pp))};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => P.end + .3,
  };
}
PLACE_GAMES.petard = {
  ghostRec: r => r.k,
  name: 'Le pétard du 14 Juillet', rule: 'Le soir du feu d’artifice, tout le monde en rang au stade, un pétard à la main. Pose le doigt et garde-le appuyé : la mèche s’allume et brûle, par à-coups (parfois elle file d’un coup !). Lâche pour lancer ton pétard dans le ciel : plus tu l’as gardé longtemps, plus ça rapporte, et ça grimpe de plus en plus vite (si tu arrives en retard, tu peux encore l’attraper, mais les points ne comptent qu’à partir de là). Mais si la mèche arrive au bout dans ta main : BOUM, zéro pour ce pétard et la tête toute noire. Trois pétards, le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 2000, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'en trois pétards',
  bot: c => { const P = petardPlan(c.seed), nerve = .55 + R() * .33; let v = 0; for (const K of P.K) { if (R() < .2) continue; const h = Math.min(K.fuse - .15, K.fuse * nerve * (.8 + R() * .3)); v += ptPts(Math.max(.3, h)); } return v; },
  sim: progSim(v => v, 30000), dur: (v, c) => petardPlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('rocket-launch')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: petardScene,
};

// ================================================================ 8. LA DESCENTE DE SAINT-LAURENT (caisses à savon)
// Départ au pied des Tours, et ça descend vers Saint-Céré. Appuie pour foncer, lâche pour freiner. Avant chaque virage, un
// panneau donne la vitesse à ne pas dépasser : trop vite dans le virage, et c'est les bottes de paille (tu repars de zéro).
// Tout le monde descend en même temps, côte à côte. Le plus loin en 24 secondes gagne.
const DS_DUR = 24, DS_GO = 2, DS_VMAX = 16, DS_ACC = 5.5, DS_BRK = 13, DS_VMIN = 1.5, DS_CRASH = 1.4, DS_LEN = 520;
function descentePlan(seed) {
  const r = mulberry((seed ^ 0x64657363) >>> 0), C = []; let d = 50;
  while (d < DS_LEN) { const len = 18 + r() * 24, limK = 20 + 5 * Math.floor(r() * 4.99); C.push({d0: d, d1: d + len, limK, lim: limK / 3.6, dir: r() < .5 ? -1 : 1}); d += len + 34 + r() * 46; }
  return {C};
}
function dsSim(P, r, crash) {                                   // la descente d'un bot, image par image (30 par seconde) : r = son audace, crash = ses sorties de route
  const N = Math.round(DS_DUR * 30), X = new Float64Array(N + 1), done = new Set(); let x = 0, v = 0, cu = -9; X.cr = [];
  const vs = DS_VMAX * Math.max(.15, .62 + .38 * r), kc = Math.max(.3, .58 + .4 * r);
  for (let i = 1; i <= N; i++) {
    const t = i / 30, dt = 1 / 30;
    if (t < DS_GO) { X[i] = 0; continue; }
    if (t < cu) { v = 0; X[i] = x; continue; }
    let tgt = vs;
    for (const c of P.C) { if (c.d1 < x) continue; if (c.d0 - x > 90) break; const want = crash.has(c.d0) && !done.has(c.d0) ? c.lim + 3 : c.lim * kc; const dist = Math.max(0, c.d0 - x); tgt = Math.min(tgt, Math.sqrt(want * want + 2 * DS_BRK * .7 * dist)); }
    v = v < tgt ? Math.min(tgt, v + DS_ACC * dt) : Math.max(tgt, Math.max(DS_VMIN, v - DS_BRK * dt));
    x += v * dt;
    for (const c of P.C) if (x >= c.d0 && x <= c.d1 && v > c.lim + .4) { cu = t + DS_CRASH; v = 0; done.add(c.d0); X.cr.push(t); break; }
    X[i] = x;
  }
  return X;
}
function dsTrack(P, v, salt) {                                  // trouve l'audace qui fait pile v (en décimètres), puis ajuste au millimètre près
  const r = mulberry(((P.C.length * 7919) ^ (salt * 104729) ^ Math.round(v)) >>> 0 || 1), target = v / 10, N = Math.round(DS_DUR * 30);
  let crash = new Set(P.C.filter((c, i) => c.d0 < 380 && r() < .16).map(c => c.d0));
  const D = (rr, cs) => dsSim(P, rr, cs)[N];
  if (D(1, crash) < target) crash = new Set();
  if (D(-1, crash) > target) crash = new Set(P.C.filter(c => c.d0 < 300).map(c => c.d0));
  let lo = -1, hi = 1; for (let it = 0; it < 26; it++) { const mid = (lo + hi) / 2; if (D(mid, crash) < target) lo = mid; else hi = mid; }
  const X = dsSim(P, (lo + hi) / 2, crash), k = X[N] > 0 ? target / X[N] : 1;
  for (let i = 0; i <= N; i++) X[i] *= k;
  return X;
}
const dsBend = (P, d) => { let o = 0; for (const c of P.C) { if (d < c.d0 - 25 || d > c.d1 + 25) continue; const u = clamp01((d - (c.d0 - 25)) / (c.d1 - c.d0 + 50)); o += c.dir * Math.sin(u * Math.PI) ** 2; } return o; };
function descenteScene(cfg, q) {
  const P = descentePlan(cfg.seed);
  let W, H, S, fx, ban, X = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const xAt = t => { if (!X) return 0; const f = clamp01(t / DS_DUR) * (X.length - 1), i = Math.floor(f); return X[Math.min(i, X.length - 1)] + (X[Math.min(i + 1, X.length - 1)] - X[Math.min(i, X.length - 1)]) * (f - i); };
  const inCurve = x => P.C.find(c => x >= c.d0 && x <= c.d1);
  return {
    dur: DS_DUR, hint: 'Appuie pour foncer, lâche pour freiner. Respecte la vitesse des virages !',
    init(w, h) { W = w; H = h; this_ = this; S = {x: 0, v: 0, press: false, crashT: -9, crashes: 0, warned: -1}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, descenteScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down() { if (!this.mode) S.press = true; },
    up() { if (!this.mode) S.press = false; },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) { R.a = a; R.got = t; } } }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai') { const nx = xAt(t); S.v = Math.max(0, (nx - S.x) / Math.max(dt, 1e-3)); S.x = nx; if (X && X.cr) for (const ct of X.cr) if (ct <= t) S.crashT = ct; return; }
      if (t < DS_GO) return;
      if (t < S.crashT + DS_CRASH) { S.v = 0; return; }
      S.v = S.press ? Math.min(DS_VMAX, S.v + DS_ACC * dt) : Math.max(DS_VMIN, S.v - DS_BRK * dt);
      S.x += S.v * dt;
      const c = inCurve(S.x);
      if (c && S.v > c.lim + .4) {
        S.crashT = t; S.v = 0; S.crashes++; this.urgent = true;
        if (!this._ghost) { L.snd('thump'); L.vib([90, 50, 90]); ban.show('Dans la paille !', MBAD, `virage à ${c.limK} km/h`, 1); fx.burst(W / 2, H * .7, 22, ['#e9c46a', '#f4d58d', '#c9a227'], 220, .8, 260, 4); }
      }
      const nx = P.C.find(c2 => c2.d0 > S.x); if (nx && nx.d0 - S.x < 45 && S.warned !== nx.d0) { S.warned = nx.d0; if (!this._ghost) L.snd('whistle'); }
    },
    draw(g, t) {
      const dt = 1 / 60, ppm = H / 62, myY = H * .74, Y = d => myY - (d - S.x) * ppm;
      // le décor qui défile : prés, haies, maisons, et la route qui serpente
      g.fillStyle = '#5c9d4a'; g.fillRect(0, 0, W, H);
      const laneW = W * Math.min(.11, .62 / Math.max(4, rivals.length + 1)), nL = Math.max(4, rivals.length + 1), roadW = laneW * nL + W * .06;
      const cx = d => W / 2 + dsBend(P, d) * W * .17;
      for (let yy = -20; yy < H + 20; yy += 6) {                // la route, rangée par rangée
        const d = S.x + (myY - yy) / ppm, c = inCurve(d), x0 = cx(d) - roadW / 2;
        g.fillStyle = '#6d6a66'; g.fillRect(x0, yy, roadW, 7);
        if (c) { const stripe = Math.floor(d / 2) % 2 ? '#e63946' : '#ffffff'; g.fillStyle = stripe; g.fillRect(x0 - W * .025, yy, W * .025, 7); g.fillRect(x0 + roadW, yy, W * .025, 7); }
        else { g.fillStyle = '#d9d4c7'; g.fillRect(x0 - 3, yy, 3, 7); g.fillRect(x0 + roadW, yy, 3, 7); }
        if (Math.floor(d / 4) % 2 === 0) for (let l = 1; l < nL; l++) { g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x0 + W * .03 + l * laneW - 1, yy, 2, 7); }
      }
      for (let i = Math.floor((S.x - 30) / 14); i < Math.floor((S.x + 70) / 14); i++) {   // arbres et maisons au bord
        const d = i * 14, yy = Y(d), sd = i % 2 ? 1 : -1, off = roadW / 2 + W * (.08 + ((i * 37) % 10) / 60), xx = cx(d) + sd * off;
        if (yy < -40 || yy > H + 40) continue;
        if ((i * 13) % 5 === 0) { rr(g, xx - W * .06, yy - W * .05, W * .12, W * .1, 3, '#efe2c6'); g.fillStyle = '#b5523b'; g.beginPath(); g.moveTo(xx - W * .07, yy - W * .05); g.lineTo(xx, yy - W * .1); g.lineTo(xx + W * .07, yy - W * .05); g.fill(); }
        else { circ(g, xx, yy, W * .045, '#3f7f3a'); circ(g, xx - 4, yy - 4, W * .03, '#4f9446'); }
      }
      if (S.x < 70) {                                           // les Tours de Saint-Laurent, au départ
        const yy = Y(-18); for (const [dx, h] of [[-.16, .2], [.12, .26]]) { rr(g, W / 2 + W * dx - W * .05, yy - H * h, W * .1, H * h, 3, '#c9b894', '#8a7a58', 2); g.fillStyle = '#8f8160'; for (let k = 0; k < 4; k++) g.fillRect(W / 2 + W * dx - W * .05 + k * W * .027, yy - H * h - 6, W * .018, 6); }
        rr(g, W / 2 - roadW / 2, Y(0) - 4, roadW, 8, 2, '#fff'); txf(g, 'DÉPART', W / 2, Y(0) + 12, H * .018, '#fff', {w: 800, st: true, sw: 3});
      }
      for (const c of P.C) {                                    // les panneaux et les bottes de paille
        const ys = Y(c.d0 - 38); if (ys > -40 && ys < H + 40) { const sx = cx(c.d0 - 38) + roadW / 2 + W * .07; line(g, sx, ys, sx, ys + W * .08, '#777', 3); circ(g, sx, ys, W * .055, '#e63946'); circ(g, sx, ys, W * .043, '#fff'); txf(g, String(c.limK), sx, ys, W * .045, '#222', {w: 900}); }
        for (let d = c.d0; d <= c.d1; d += 5) { const yy = Y(d); if (yy < -20 || yy > H + 20) continue; const xx = cx(d) + c.dir * (roadW / 2 + W * .045); rr(g, xx - W * .03, yy - W * .02, W * .06, W * .04, 4, '#e9c46a', '#b8912f', 1.5); }
      }
      // les caisses à savon : moi au milieu de l'écran, les autres devant ou derrière
      const kart = (d, lane, col, nm, crashed, alpha, mine) => {
        const yy = Y(d), xx = cx(d) - roadW / 2 + W * .03 + (lane + .5) * laneW, kw = laneW * .7, kh = kw * 1.45;
        if (yy < -kh || yy > H + kh) return false;
        g.save(); g.globalAlpha = alpha; g.translate(xx, yy); if (crashed) g.rotate(t * 9);
        for (const sx of [-1, 1]) for (const sy of [-1, 1]) rr(g, sx * kw * .5 - kw * .12, sy * kh * .32 - kh * .1, kw * .24, kh * .2, 3, '#222');
        rr(g, -kw * .42, -kh * .48, kw * .84, kh * .96, 6, col, shade(col, -.4), 2); rr(g, -kw * .3, -kh * .52, kw * .6, kh * .12, 3, '#b98a55');
        face(g, nm, 0, kh * .05, kw * .34, 2); g.restore();
        if (mine && !crashed && S.press && S.v > 3) for (let j = 0; j < 2; j++) line(g, xx + (j ? -1 : 1) * kw * .3, yy + kh * .55, xx + (j ? -1 : 1) * kw * .3, yy + kh * (.75 + S.v / DS_VMAX * .5), 'rgba(255,255,255,.5)', 2);
        return true;
      };
      const line_ = mpLine(rivals, myOrd);
      line_.forEach((e, lane) => {
        if (e.me) return; const R = e.R;
        let d, crashed = false;
        if (R.sc) { const st = R.sc.state(); d = st.x; crashed = t - st.crashT < DS_CRASH; }
        else if (R.a) { const [, x, v, cT] = R.a; d = Math.min(DS_LEN, x + v * Math.min(.5, t - (R.got || t))); crashed = t - cT < DS_CRASH; }
        else d = 0;
        if (!kart(d, lane, R.col, R.n === 'Ton record' ? me : R.nm, crashed, R.rec ? .45 : 1, false)) {
          const up = Y(d) < 0, bx = cx(S.x) - roadW / 2 + W * .03 + (lane + .5) * laneW, by = up ? H * .1 : H * .835;
          circ(g, bx, by, W * .042, R.col); face(g, R.n === 'Ton record' ? me : R.nm, bx, by, W * .034, 0);
          txf(g, `${up ? '+' : '-'}${Math.round(Math.abs(d - S.x))} m`, bx, by + (up ? 1 : -1) * W * .07, W * .03, '#fff', {w: 800, st: true, sw: 3});
        }
      });
      const myLane = line_.findIndex(e => e.me), crashedMe = t - S.crashT < DS_CRASH;
      kart(S.x, myLane, mcol, me, crashedMe, 1, true);
      if (rivals.length) mpToi(g, cx(S.x) - roadW / 2 + W * .03 + (myLane + .5) * laneW, myY - laneW * 1.3, laneW * .9, t);
      // compteur, distance, place
      const kmh = Math.round(S.v * 3.6), c = inCurve(S.x + 8) || P.C.find(c2 => c2.d0 > S.x && c2.d0 - S.x < 45);
      rr(g, W * .03, H * .885, W * .32, H * .085, 14, 'rgba(10,8,30,.6)'); txf(g, `${kmh}`, W * .14, H * .925, H * .045, c && S.v > c.lim + .4 ? '#ff6b6b' : '#fff', {w: 900}); txf(g, 'km/h', W * .27, H * .935, H * .02, '#cfd3ff', {w: 800});
      if (c && S.x < c.d1 && t >= DS_GO) { rr(g, W * .38, H * .885, W * .3, H * .085, 14, S.v > c.lim + .4 ? 'rgba(229,72,77,.85)' : 'rgba(10,8,30,.6)'); txf(g, `virage ${c.limK}`, W * .53, H * .927, H * .028, '#fff', {w: 900}); }
      rr(g, W * .7, H * .885, W * .27, H * .085, 14, 'rgba(10,8,30,.6)'); txf(g, `${Math.floor(S.x)} m`, W * .835, H * .927, H * .032, MGOLD, {w: 900});
      if (rivals.some(R => !R.rec) && !this.mode) { const pos = 1 + rivals.filter(R => !R.rec && (R.sc ? R.sc.state().x : R.a ? R.a[1] : 0) > S.x + .01).length; rr(g, W * .03, H * .02, W * .19, H * .05, 10, pos === 1 ? MGOLD : 'rgba(0,0,0,.45)'); tx(g, mpRank(pos), W * .125, H * .045, W * .045, pos === 1 ? '#2a1a0c' : '#fff', {sw: 0}); }
      if (t < DS_GO) tx(g, t < DS_GO - 1 ? 'Prêts ?' : 'Partez !', W / 2, H * .35, W * .11, '#fff');
      fx.draw(g); ban.draw(g, W, H * .4, dt, W * .085); drawPops(g, dt);
    },
    value: () => Math.round(S.x * 10),
    live: () => Math.round(S.x * 10), scoreTxt: () => `${ic('car-simple')} ${Math.floor(S.x)} m`,
    endTxt: v => `${nf(v / 10, 1)} m`,
    snap: t => [t, Math.round(S.x * 100) / 100, Math.round(S.v * 100) / 100, Math.round(S.crashT * 1000) / 1000],
    apply(a) { const [, x, v, cT] = a; S.x = x; S.v = v; S.crashT = cT; },
    ai(v, salt = 1) { X = dsTrack(P, Math.max(0, Math.round(v)), salt); },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => DS_DUR + .3,
  };
}
PLACE_GAMES.descente = {
  ghostRec: r => r.k,
  name: 'La descente de Saint-Laurent', rule: 'La course de caisses à savon : départ au pied des Tours de Saint-Laurent, et ça descend vers Saint-Céré, tout le monde côte à côte. Appuie pour foncer, lâche pour freiner. Avant chaque virage, un panneau donne la vitesse à ne pas dépasser : trop vite dans le virage, et c’est le vol plané dans les bottes de paille (tu repars à l’arrêt). Le plus loin en 24 secondes gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 6000, 0)), key: v => v,
  fmt: v => `${nf(v / 10, 1)} m`, sub: () => 'en 24 secondes',
  bot: c => { const P = descentePlan(c.seed), r = -.2 + R() * 1.05, crash = new Set(P.C.filter(cc => cc.d0 < 380 && R() < .15).map(cc => cc.d0)); return Math.round(dsSim(P, r, crash)[Math.round(DS_DUR * 30)] * 10); },
  sim: progSim(v => v, DS_DUR * 1000), dur: () => DS_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('car-simple')} ${s.wait ? '…' : nf((s.fin !== undefined ? s.fin : s.v || 0) / 10, 0) + ' m'}</span>`,
  scene: descenteScene,
};

// ================================================================ 9. LE COMPTOIR DU MAURY (la pinte glissée)
// Au Maury, on fait glisser sa pinte le long du comptoir : le plus près du bout gagne… mais si elle dépasse, elle tombe !
// Pose le doigt : la jauge de force monte et redescend. Lâche au bon moment. Trois pintes, tout le monde en même temps.
const GL_N = 3, GL_GO = 2, GL_WIN = 4.2, GL_SLIDE = 1.5, GL_GAP = 2.3, GL_PER = 1.5, GL_K = 1.12;
const glPts = f => f > 1 ? 0 : Math.round(100 * f * f * f);
const glInv = p => { let f = Math.cbrt(p / 100); for (let i = 0; i < 4 && glPts(f) !== p; i++) f += (glPts(f) < p ? 1 : -1) * 1e-4; return Math.min(1, f); };
const glPow = u => (1 - Math.cos(2 * Math.PI * u / GL_PER)) / 2;
const glOpen = k => GL_GO + k * (GL_WIN + GL_GAP);
// la chope glissée : verre épais, bière, mousse, anse à la couleur du pote (contour encre)
function glMug(g, x, by, h, col, t) {
  const w = h * .64, ink = DS.ink, lw = Math.max(1.4, h * .045);
  g.lineCap = 'round';
  g.beginPath(); g.moveTo(x + w * .4, by - h * .74); g.bezierCurveTo(x + w * 1.02, by - h * .78, x + w * 1.02, by - h * .2, x + w * .4, by - h * .24);
  g.strokeStyle = ink; g.lineWidth = h * .17; g.stroke(); g.strokeStyle = col; g.lineWidth = h * .1; g.stroke();
  g.beginPath(); g.moveTo(x + w * .55, by - h * .66); g.bezierCurveTo(x + w * .86, by - h * .64, x + w * .88, by - h * .4, x + w * .78, by - h * .36); g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = h * .03; g.stroke();
  const body = () => rrect(g, x - w / 2, by - h, w, h, w * .14);
  body(); g.fillStyle = 'rgba(234,245,252,.9)'; g.fill();
  g.save(); body(); g.clip();
  const yl = by - h * .86; g.fillStyle = vgrad(g, yl, by, ['#ffd65e', '#f3a71f', '#c9700c']); g.fillRect(x - w, yl, w * 2, h);
  for (let i = 0; i < 4; i++) circ(g, x + (i - 1.5) * w * .2, by - h * .1 - h * .7 * ((i * .27 + t * .7) % 1), Math.max(1, h * .02), 'rgba(255,255,255,.6)');
  g.fillStyle = '#fffaf0'; g.fillRect(x - w, yl - h * .04, w * 2, h * .15);
  g.fillStyle = 'rgba(120,60,10,.25)'; g.fillRect(x - w, by - h * .13, w * 2, h * .13);
  for (const k of [-.22, .22]) line(g, x + k * w, by - h * .7, x + k * w, by - h * .14, 'rgba(255,255,255,.28)', Math.max(1, h * .03));
  g.restore();
  body(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  line(g, x - w * .34, by - h * .8, x - w * .34, by - h * .2, 'rgba(255,255,255,.75)', Math.max(1.4, h * .05));
  const ry = yl - h * .05, B = [[-.3, .2], [0, .26], [.3, .2]];
  for (const [dx, r] of B) circ(g, x + dx * w, ry, w * r + lw, ink);
  for (const [dx, r] of B) circ(g, x + dx * w, ry, w * r, '#fffaf0');
  g.fillStyle = '#fffaf0'; g.fillRect(x - w * .5 + lw, ry, w - lw * 2, h * .08);
  circ(g, x - w * .1, ry - w * .1, w * .07, '#ffffff');
}
function glissadeScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null, myX = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  const end = glOpen(GL_N - 1) + GL_WIN + GL_SLIDE + .8;
  const kAt = t => { for (let k = GL_N - 1; k >= 0; k--) if (t >= glOpen(k)) return k; return -1; };
  // la perspective : on regarde le comptoir depuis son début ; f = 0 au sous-bock de départ, f = 1 au bout du comptoir
  const sF = f => 1 / (1 + f * .6), yF = f => H * (-.64 + 1.44 * sF(f)), xF = (x0, f) => W / 2 + (x0 - W / 2) * sF(f), CW = () => W * .46, FN = -.25;
  function throwIt(k, t, f) {
    if (S.thrown[k] !== undefined) return;
    S.thrown[k] = f; S.relT = t; S.relK = k; S.rel[k] = t; S.pressT = -9; S.pts[k] = glPts(f); this_.urgent = true;   // les points comptent quand la pinte s'arrête
    if (!this_._ghost && !this_.mode) L.snd('whoosh');
  }
  function paint(b) {                                         // le décor fixe : le fond du café, le sol, le comptoir verni en perspective, les zones de points
    const ink = DS.ink, yE = yF(1), yW = H * .165, cw = CW();
    b.fillStyle = vgrad(b, 0, yW, ['#2a170f', '#4a2a18']); b.fillRect(0, 0, W, yW);
    for (let i = 0; i <= 10; i++) line(b, W * i / 10, 0, W * i / 10, yW, 'rgba(0,0,0,.25)', 2);
    rr(b, W * .08 - 3, H * .045 - 3, W * .84 + 6, H * .085 + 6, 8, ink); rr(b, W * .08 - 1.5, H * .045 - 1.5, W * .84 + 3, H * .085 + 3, 7, '#d9a650'); rr(b, W * .08, H * .045, W * .84, H * .085, 6, vgrad(b, H * .045, H * .13, ['#6b584a', '#3e3129']));
    const cols = ['#2e8a55', '#8a2424', '#d8ad2c', '#3f63a0', '#e9e2d0', '#6a3a80'];
    for (let i = 0; i < 16; i++) { const x = W * (.11 + i * .051), h = H * (.03 + (i * 7 % 3) * .006), c = cols[i % cols.length]; rr(b, x - W * .011, H * .118 - h, W * .022, h, 3, c, ink, 1); rr(b, x - W * .004, H * .118 - h - H * .012, W * .008, H * .014, 1, c, ink, .8); }
    rr(b, W * .1, H * .118, W * .8, H * .008, 2, '#a86a38', ink, 1);
    for (const x of [.25, .5, .75]) { const gl = b.createRadialGradient(W * x, H * .03, 2, W * x, H * .06, W * .25); gl.addColorStop(0, 'rgba(255,214,140,.45)'); gl.addColorStop(1, 'rgba(255,214,140,0)'); b.fillStyle = gl; b.fillRect(W * x - W * .26, 0, W * .52, H * .26); line(b, W * x, 0, W * x, H * .012, ink, 2); b.beginPath(); b.moveTo(W * x - W * .035, H * .026); b.lineTo(W * x + W * .035, H * .026); b.lineTo(W * x + W * .016, H * .01); b.lineTo(W * x - W * .016, H * .01); b.closePath(); b.fillStyle = '#d9a650'; b.fill(); b.strokeStyle = ink; b.lineWidth = 1.4; b.stroke(); circ(b, W * x, H * .028, W * .01, '#fffbe8'); }
    // le sol du café, en damier, qui file vers le fond
    b.fillStyle = '#3b2a22'; b.fillRect(0, yW, W, H - yW);
    const vy = H * -.64, rows = 14, rowY = i => yW + (H - yW) * Math.pow(i / rows, 1.6);
    for (let i = 0; i < rows; i++) { const ya = rowY(i), yb = rowY(i + 1); for (let j = -12; j < 12; j++) { if ((i + j) % 2) continue; const xa = y => W / 2 + j * W * .09 * (y - vy) / (H - vy), xb = y => W / 2 + (j + 1) * W * .09 * (y - vy) / (H - vy); b.beginPath(); b.moveTo(xa(ya), ya); b.lineTo(xb(ya), ya); b.lineTo(xb(yb), yb); b.lineTo(xa(yb), yb); b.closePath(); b.fillStyle = '#cdbb9f'; b.fill(); } }
    b.fillStyle = 'rgba(30,18,12,.45)'; b.fillRect(0, yW, W, H - yW);
    b.fillStyle = vgrad(b, yW, yW + H * .03, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); b.fillRect(0, yW, W, H * .03);
    // les tabourets de bar le long du comptoir (à gauche, et en bas à droite)
    for (const [f, sd] of [[.85, -1], [.55, -1], [.28, -1], [.05, -1], [-.1, 1], [.12, 1]]) {
      const s = sF(f), cx = W / 2 + sd * (cw * s + W * .075 * s), cy = yF(f) + H * .02 * s, r = W * .055 * s;
      line(b, cx, cy, cx, cy + H * .09 * s, ink, Math.max(3, W * .016 * s)); line(b, cx, cy, cx, cy + H * .09 * s, '#b8bec6', Math.max(1.6, W * .009 * s));
      ell(b, cx, cy + H * .09 * s, r * .8 + 1.5, r * .25 + 1.5, ink); ell(b, cx, cy + H * .09 * s, r * .8, r * .25, '#8d96a0');
      ell(b, cx, cy + r * .2, r + 2, r * .42 + 2, ink); ell(b, cx, cy + r * .2, r, r * .42, '#7a1820'); ell(b, cx, cy, r, r * .42, '#c8323e'); ell(b, cx - r * .25, cy - r * .1, r * .4, r * .14, 'rgba(255,255,255,.3)');
    }
    // le comptoir : un long plateau verni qui s'enfonce vers le fond
    const L0 = W / 2 - cw * sF(FN), R0 = W / 2 + cw * sF(FN), L1 = W / 2 - cw * sF(1), R1 = W / 2 + cw * sF(1), yN = yF(FN);
    b.save(); b.shadowColor = 'rgba(0,0,0,.5)'; b.shadowBlur = 18; b.beginPath(); b.moveTo(L0, yN); b.lineTo(L1, yE); b.lineTo(R1, yE); b.lineTo(R0, yN); b.closePath(); b.fillStyle = '#5a3218'; b.fill(); b.restore();
    const top = () => { b.beginPath(); b.moveTo(L0, yN); b.lineTo(L1, yE); b.lineTo(R1, yE); b.lineTo(R0, yN); b.closePath(); };
    top(); b.fillStyle = vgrad(b, yE, yN, ['#b8763e', '#a3622f', '#8c5126']); b.fill();
    b.save(); top(); b.clip();
    for (let k = -9; k <= 9; k++) { const xn = W / 2 + k * cw / 9.5 * sF(FN), xf = W / 2 + k * cw / 9.5 * sF(1); line(b, xn, yN, xf, yE, 'rgba(60,28,10,.28)', 1.4); line(b, xn + 2, yN, xf + 1, yE, 'rgba(255,220,170,.08)', 1); }
    for (let i = 0; i < 26; i++) { const r = mulberry(91 + i), f = FN + r() * 1.1, x = W / 2 + (r() - .5) * 1.8 * cw * sF(f), y = yF(f); b.beginPath(); b.ellipse(x, y, W * .05 * sF(f), H * .004 * sF(f), 0, 0, Math.PI * 2); b.strokeStyle = 'rgba(70,32,12,.18)'; b.lineWidth = 1; b.stroke(); }
    const sh = b.createRadialGradient(W / 2, yF(.7), 4, W / 2, yF(.7), W * .5); sh.addColorStop(0, 'rgba(255,230,180,.28)'); sh.addColorStop(1, 'rgba(255,230,180,0)'); b.fillStyle = sh; b.fillRect(0, yE, W, yN - yE);
    // la zone dorée tout au bout (les gros points), puis la bande rouge du bord
    const band = (f0, f1, col) => { b.beginPath(); b.moveTo(W / 2 - cw * sF(f0), yF(f0)); b.lineTo(W / 2 - cw * sF(f1), yF(f1)); b.lineTo(W / 2 + cw * sF(f1), yF(f1)); b.lineTo(W / 2 + cw * sF(f0), yF(f0)); b.closePath(); b.fillStyle = col; b.fill(); };
    band(.9, .97, 'rgba(255,210,63,.12)'); band(.97, .993, 'rgba(255,210,63,.28)'); band(.993, 1, 'rgba(230,57,70,.75)');
    b.restore();
    for (const [f, lab] of [[.79, '50'], [.9, '73'], [.97, '91']]) {
      const y = yF(f), s = sF(f); b.setLineDash([7 * s, 6 * s]); line(b, W / 2 - cw * s + 4, y, W / 2 + cw * s - 4, y, 'rgba(255,240,200,.55)', 1.6); b.setLineDash([]);
      const px = W / 2 + cw * s + W * .012, ph = H * .03 * Math.max(.8, s); b.font = `400 ${ph * .62}px ${DS.title}`; const pw = b.measureText(lab).width + ph * .7;
      rr(b, px, y - ph / 2, pw, ph, ph / 2, '#f0c46a', ink, 1.6); dsText(b, lab, px + pw / 2, y + 1, ph * .62, ink, {sh: false});
    }
    // les bords du comptoir : baguette de laiton et contour encre ; le bout, en laiton épais
    b.beginPath(); b.moveTo(L0, yN); b.lineTo(L1, yE); b.moveTo(R0, yN); b.lineTo(R1, yE); b.strokeStyle = ink; b.lineWidth = 7; b.stroke(); b.strokeStyle = '#e0b050'; b.lineWidth = 4; b.stroke(); b.strokeStyle = 'rgba(255,255,255,.45)'; b.lineWidth = 1.2; b.stroke();
    rr(b, L1 - 3, yE - H * .009, R1 - L1 + 6, H * .012, 3, '#f0c46a', ink, 2);
    b.font = `900 ${H * .017}px ${DS.body}`; const bw2 = b.measureText('le bout !').width + H * .022; rr(b, L1 - bw2 - W * .015, yE - H * .016, bw2, H * .028, H * .014, DS.bad, ink, 1.6); dsText(b, 'le bout !', L1 - bw2 / 2 - W * .015, yE - H * .002, H * .017, '#fff', {f: DS.body, w: 900, sh: false});
    dsGrain(b, W, H, .045); dsVignette(b, W, H, .28);
  }
  return {
    dur: end, hint: 'Pose le doigt : la jauge monte. Lâche au bon moment pour approcher la pinte du bout… sans la faire tomber !', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; S = {thrown: [], pts: [], total: 0, pressT: -9, relT: -9, relK: -1, landed: [], rel: []}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, glissadeScene, cfg, W, H, 7); myOrd = mpMyOrd(q); dsFonts(); },
    down(x, y, t) { if (this.mode) return; S.finger = true; const k = kAt(t); if (k < 0 || S.thrown[k] !== undefined || t > glOpen(k) + GL_WIN) return; S.pressT = t; S.pk = k; L.snd('tok'); },
    up(x, y, t) { if (this.mode) return; S.finger = false; const k = kAt(t); if (k < 0 || S.pk !== k || S.pressT < 0 || S.thrown[k] !== undefined) return; throwIt(k, t, glPow(t - S.pressT) * GL_K); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      const k = kAt(t); if (k < 0) return;
      if (S.seenK !== k) { S.seenK = k; if (!this.mode && S.finger && S.thrown[k] === undefined) { S.pressT = t; S.pk = k; } }   // le doigt déjà posé quand la pinte arrive : la jauge part tout de suite
      if (this.mode === 'ai' && plan && S.thrown[k] === undefined) { if (t >= plan.rel[k]) throwIt(k, t, plan.f[k]); else if (t >= plan.press[k]) S.pressT = plan.press[k]; }
      if (!this.mode && S.thrown[k] === undefined && t >= glOpen(k) + GL_WIN) throwIt(k, t, S.pressT > 0 ? glPow(t - S.pressT) * GL_K : .2);   // le temps est écoulé : elle part toute seule
      for (let j = 0; j <= k; j++) if (S.thrown[j] !== undefined && !S.landed[j] && t >= (S.rel[j] !== undefined ? S.rel[j] : glOpen(j)) + GL_SLIDE) {
        S.landed[j] = 1; S.total += S.pts[j];
        if (!this._ghost && !this.mode) {
          const f = S.thrown[j], x = myX || W / 2;
          if (f > 1) { L.snd('buzz'); ban.show('Elle est tombée !', DS.bad, 'zéro pour cette pinte', 1.2); fx.burst(x, yF(1), 18, {kind: 'dot', cols: ['#fffaf0', '#f6b93b', '#ffd65e'], sp: 220, up: 120, life: .7, grav: 420, sz: 4}); }
          else { const p = S.pts[j], s = sF(f); L.snd(p >= 90 ? 'cheer' : 'ding'); popTxt(x, yF(f) - H * .1 * s, p >= 95 ? `Au ras du bord ! +${p}` : `+${p}`, p >= 90 ? DS.gold : '#fff'); fx.ring(x, yF(f), p >= 90 ? DS.gold : '#fff6dc', W * .08 * s, .5, 3, .35); if (p >= 90) fx.burst(x, yF(f) - H * .04 * s, 14, {kind: 'star', cols: [DS.gold, '#fff6b0'], sp: 170, life: .8, grav: 160, sz: 5}); }
        }
      }
    },
    draw(g, t) {
      const dt = 1 / 60, k = Math.max(0, kAt(t)), ink = DS.ink, clean = !!window.__thumbClean;
      const bk = 'gl2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, paint);
      const line_ = mpLine(rivals, myOrd), n = line_.length, lw = W * .88 / Math.max(4, n), x0 = W / 2 - lw * n / 2, hN = Math.min(lw * .56, H * .085), yE = yF(1);
      const states = line_.map(e => {
        if (e.me) return {st: S, nm: me, col: mcol, alpha: 1};
        const R = e.R, nm = R.n === 'Ton record' ? me : R.nm; let st;
        if (R.sc) st = R.sc.state(); else if (R.a) { const [, tot, kk, rT, f, pT] = R.a; st = {total: tot, thrown: [], pts: [], relT: rT, relK: kk, pressT: pT}; if (f >= 0) st.thrown[kk] = f / 1000; } else st = {total: 0, thrown: [], pts: [], relT: -9, relK: -1, pressT: -9};
        return {st, nm, col: R.col, alpha: R.rec ? .5 : 1};
      });
      // les couloirs (le mien en doré), les sous-bocks de départ, les ronds mouillés des pintes d'avant
      line_.forEach((e, i) => {
        const xa = x0 + i * lw, xb = xa + lw, cx = xa + lw / 2, {st, col, alpha} = states[i];
        if (e.me && n > 1 || i % 2) { g.beginPath(); g.moveTo(xF(xa, FN), yF(FN)); g.lineTo(xF(xa, 1), yE); g.lineTo(xF(xb, 1), yE); g.lineTo(xF(xb, FN), yF(FN)); g.closePath(); g.fillStyle = e.me && n > 1 ? 'rgba(255,210,63,.13)' : 'rgba(40,18,6,.07)'; g.fill(); }
        const cs = sF(0), sx = xF(cx, 0), sy = yF(0);
        ell(g, sx, sy + 2, lw * .36 * cs + 2, lw * .12 * cs + 2, ink); ell(g, sx, sy + 2, lw * .36 * cs, lw * .12 * cs, col); ell(g, sx, sy + 1, lw * .27 * cs, lw * .085 * cs, 'rgba(255,250,235,.85)');
        for (let j = 0; j < k; j++) { const fj = st.thrown[j]; if (fj !== undefined && fj <= 1) { const s = sF(fj); g.globalAlpha = .55 * alpha; g.beginPath(); g.ellipse(xF(cx, fj), yF(fj), lw * .2 * s, lw * .07 * s, 0, 0, Math.PI * 2); g.strokeStyle = col; g.lineWidth = Math.max(1.5, 3 * s); g.stroke(); g.globalAlpha = 1; } }
      });
      // les chopes : celles qui glissent (de la plus loin à la plus proche), celles qui tombent au bout
      const mugs = [];
      line_.forEach((e, i) => {
        const cx = x0 + (i + .5) * lw, {st, col, alpha} = states[i], f = st.thrown[k], rel = f !== undefined ? (st.relK === k ? st.relT : glOpen(k)) : null;
        if (e.me) myX = xF(cx, f !== undefined ? Math.min(1, f) : 0);
        if (f !== undefined) { const u = clamp01((t - rel) / GL_SLIDE), pos = f * (1 - (1 - u) * (1 - u)); mugs.push({cx, pos, u, f, rel, col, alpha, fell: f > 1}); }
        else if (t < glOpen(k) + GL_WIN + .2) mugs.push({cx, pos: 0, u: 1, f: 0, rel: null, col, alpha, fell: false, wait: true, me: !!e.me, press: e.me && S.pressT > 0 && t < glOpen(k) + GL_WIN ? glPow(t - S.pressT) : 0});
      });
      mugs.sort((a, b) => b.pos - a.pos);
      for (const m of mugs) {
        const s = sF(m.pos), x = xF(m.cx, m.pos), by = yF(m.pos), h = hN * s;
        g.save(); g.globalAlpha = m.alpha;
        if (m.fell && m.u >= 1) {                              // passée par-dessus le bout : elle bascule et disparaît derrière le bord
          const v = Math.min(1, (t - m.rel - GL_SLIDE) / .45); if (v >= 1) { g.restore(); continue; }
          g.beginPath(); g.rect(0, 0, W, yE - 1); g.clip(); g.translate(x, by - h * .5 + v * h * 1.4); g.rotate(-v * 1.6); glMug(g, 0, h * .5, h, m.col, t); g.restore(); continue;
        }
        const moving = m.rel !== null && m.u < 1, sp = moving ? 2 * (1 - m.u) : 0;
        if (moving && sp > .25) for (let j = 0; j < 3; j++) { const ox = (j - 1) * h * .2, len = h * (.35 + sp * .6); g.globalAlpha = m.alpha * .5 * Math.min(1, sp); line(g, x + ox, by + h * .08, x + ox, by + h * .08 + len, 'rgba(255,245,220,.8)', Math.max(1.5, h * .04)); }
        g.globalAlpha = m.alpha;
        dsShadow(g, x, by + 1, h * .5, h * .12, .38);
        const wob = m.wait && m.press > 0 ? Math.sin(t * 30) * m.press * h * .02 : 0;
        glMug(g, x + wob, by, h, m.col, t);
        g.restore();
      }
      // les potes en bas de leur couloir : photo, et leur total
      line_.forEach((e, i) => {
        const cx = x0 + (i + .5) * lw, {st, nm, col, alpha} = states[i], r = Math.min(lw * .27, W * .052, H * .036);
        g.save(); g.globalAlpha = alpha; dsPortrait(g, nm, cx, H * .94, r, {col}); g.restore();
        dsPill(g, cx, H * .885, H * .032, e.me && n > 1 ? `TOI · ${st.total}` : String(st.total), {fill: e.me ? DS.gold : DS.paper});
      });
      // ma jauge : une chope qui se remplit ; le trait rouge « bord » = la limite
      if (!this.mode) {
        const open = t >= glOpen(k) && S.thrown[k] === undefined && t < glOpen(k) + GL_WIN, pw = open && S.pressT > 0 ? glPow(t - S.pressT) : 0;
        const gw = W * .06, gx = W * .945, gy0 = H * .4, gh = H * .25, edge = 1 / GL_K, ey = gy0 + gh * (1 - edge);
        dsText(g, 'FORCE', gx, gy0 - H * .022, H * .018, '#ffe9a8', {f: DS.body, w: 900});
        dsShadow(g, gx, gy0 + gh + 4, gw * .7, H * .008, .4);
        rr(g, gx - gw / 2 - 2, gy0 - 2, gw + 4, gh + 4, gw * .22, DS.ink); rr(g, gx - gw / 2, gy0, gw, gh, gw * .2, 'rgba(220,236,246,.35)');
        g.save(); rrect(g, gx - gw / 2, gy0, gw, gh, gw * .2); g.clip();
        if (pw > 0) { const yl = gy0 + gh * (1 - pw), over = pw > edge; g.fillStyle = vgrad(g, yl, gy0 + gh, over ? ['#ff8a6a', '#e63946'] : ['#ffd65e', '#e9961a']); g.fillRect(gx - gw, yl, gw * 2, gh); g.fillStyle = over ? '#ffd9d2' : '#fffaf0'; g.fillRect(gx - gw, yl - H * .008, gw * 2, H * .012); }
        line(g, gx - gw * .25, gy0 + gh * .08, gx - gw * .25, gy0 + gh * .92, 'rgba(255,255,255,.55)', 2);
        g.restore();
        g.setLineDash([5, 4]); line(g, gx - gw * .62, ey, gx + gw * .62, ey, DS.bad, 3); g.setLineDash([]);
        g.font = `400 ${H * .016}px ${DS.title}`; const tw = g.measureText('BORD').width + H * .016; rr(g, gx - gw * .55 - tw, ey - H * .013, tw, H * .026, H * .013, DS.bad, DS.ink, 1.6); dsText(g, 'BORD', gx - gw * .55 - tw / 2, ey + 1, H * .016, '#fff', {sh: false});
        if (open && !clean) {
          const left = glOpen(k) + GL_WIN - t, on = S.pressT > 0, pu = on ? 1 + Math.sin(t * 12) * .05 : 1;
          dsPill(g, W / 2, H * .6, H * .044, on ? 'Lâche au bon moment !' : 'Pose le doigt', {fill: on ? DS.gold : DS.paper, s: pu});
          rr(g, W * .3 - 1.5, H * .633 - 1.5, W * .4 + 3, H * .012 + 3, H * .008, DS.ink); rr(g, W * .3, H * .633, W * .4, H * .012, H * .006, 'rgba(255,255,255,.3)'); rr(g, W * .3, H * .633, W * .4 * clamp01(left / GL_WIN), H * .012, H * .006, left < 1 ? DS.bad : DS.good);
        }
      }
      if (!clean) {
        dsPill(g, W * .04, H * .028, H * .036, `Pinte ${k + 1}/${GL_N}`, {a: 'left', icon: (gg, x, y, s, c) => glMug(gg, x - s * .1, y + s * .45, s * .95, mcol, 0)});
        dsPill(g, W * .96, H * .028, H * .036, `${S.total} pts`, {a: 'right', fill: DS.gold, s: bump(S.total, t)});
      }
      if (t < GL_GO && !clean) { const k0 = Math.min(1, t / .3), sc = k0 < 1 ? .5 + .6 * easeOut(k0) : 1.1 - .1 * Math.min(1, (t - .3) / .2); g.save(); g.translate(W / 2, H * .47); g.scale(sc, sc); dsText(g, 'À vos pintes !', 0, 0, W * .1, DS.gold, {out: DS.ink, ow: W * .018, sh: 'rgba(20,14,50,.5)'}); g.restore(); }
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.total,
    live: () => S.total, scoreTxt: () => `${ic('beer-stein')} ${S.total} pts`,
    endTxt: v => `${v} points`,
    snap: t => { const k = Math.max(0, kAt(t)), f = S.thrown[k]; return [t, S.total, k, Math.round((S.relK === k ? S.relT : -9) * 1000) / 1000, f !== undefined ? Math.round(f * 1000) : -1, Math.round(S.pressT * 1000) / 1000]; },
    apply(a) { const [, tot, k, rT, f, pT] = a; S.total = tot; S.relK = k; S.relT = rT; S.pressT = pT; if (f >= 0) S.thrown[k] = f / 1000; },
    ai(v, salt = 1) {                                          // répartir v entre les trois pintes (parfois une qui tombe), puis lâcher la jauge au bon moment
      const r = seedR(cfg, 831 + salt); v = Math.max(0, Math.min(300, Math.round(v)));
      let fall = [0, 1, 2].map(() => r() < .2); const cap = () => fall.reduce((a, b) => a + (b ? 0 : 100), 0);
      while (cap() < v && fall.some(b => b)) fall[fall.indexOf(true)] = false;
      const idx = [0, 1, 2].filter(i => !fall[i]), wts = idx.map(() => .5 + r()), ws = wts.reduce((a, b) => a + b, 0), p = [0, 0, 0];
      idx.forEach((i, j) => { p[i] = Math.min(100, Math.floor(v * wts[j] / ws)); });
      let rest = v - p.reduce((a, b) => a + b, 0); for (const i of idx) { const add = Math.min(rest, 100 - p[i]); p[i] += add; rest -= add; }
      const f = p.map((pp, i) => fall[i] || pp === 0 ? (fall[i] ? 1.04 + r() * .05 : .05) : glInv(pp));
      const press = [], rel = [];
      f.forEach((ff, i) => { const pw = Math.min(1, ff / GL_K), u = Math.acos(1 - 2 * pw) / (2 * Math.PI) * GL_PER, tp = glOpen(i) + .3 + r() * .9; press.push(tp); rel.push(tp + (r() < .4 ? GL_PER - u : u)); });
      plan = {f, press, rel};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => end + .2,
  };
}
PLACE_GAMES.glissade = {
  ghostRec: r => r.k,
  name: 'Le comptoir du Maury', rule: 'Au Café Maury, on fait glisser sa pinte le long du comptoir : le plus près du bout, le mieux… mais si elle dépasse, elle tombe et c’est zéro ! Pose le doigt : la jauge de force monte puis redescend. Lâche au bon moment (le trait « bord » sur la jauge, c’est la limite). Trois pintes, tout le monde glisse en même temps sur le même comptoir. Le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 300, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'en trois pintes',
  bot: c => { let v = 0; const sk = .82 + R() * .14; for (let k = 0; k < GL_N; k++) { const f = Math.min(1.1, sk * (.92 + R() * .16)); v += glPts(f); } return v; },
  sim: progSim(v => v, 22000), dur: () => (glOpen(GL_N - 1) + GL_WIN + GL_SLIDE + .8) * 1000,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: glissadeScene,
};
