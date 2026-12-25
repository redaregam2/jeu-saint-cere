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
function glissadeScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const end = glOpen(GL_N - 1) + GL_WIN + GL_SLIDE + .8;
  const kAt = t => { for (let k = GL_N - 1; k >= 0; k--) if (t >= glOpen(k)) return k; return -1; };
  function throwIt(k, t, f) {
    if (S.thrown[k] !== undefined) return;
    S.thrown[k] = f; S.relT = t; S.relK = k; S.rel[k] = t; S.pressT = -9; S.pts[k] = glPts(f); this_.urgent = true;   // les points comptent quand la pinte s'arrête
    if (!this_._ghost && !this_.mode) L.snd('whoosh');
  }
  return {
    dur: end, hint: 'Pose le doigt : la jauge monte. Lâche au bon moment pour approcher la pinte du bout… sans la faire tomber !',
    init(w, h) { W = w; H = h; this_ = this; S = {thrown: [], pts: [], total: 0, pressT: -9, relT: -9, relK: -1, landed: [], rel: []}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, glissadeScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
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
        if (!this._ghost && !this.mode) { const f = S.thrown[j]; if (f > 1) { L.snd('buzz'); ban.show('Elle est tombée !', MBAD, 'zéro pour cette pinte', 1); fx.burst(W / 2, H * .12, 16, ['#ffffff', '#f6b93b', '#cde9ff'], 200, .6, 300, 3); } else { const p = S.pts[j]; L.snd(p >= 90 ? 'cheer' : 'ding'); popTxt(W / 2, H * .3, p >= 95 ? `Au ras du bord ! +${p}` : `+${p}`, p >= 90 ? MGOLD : '#fff'); } }
      }
    },
    draw(g, t) {
      const dt = 1 / 60, k = Math.max(0, kAt(t));
      // le comptoir du Maury, vu d'en haut : le bois, les sous-bocks, le bout du comptoir (et le vide)
      bgLayer(g, W, H, BG, 'comptoir', b => {
        b.fillStyle = '#2a1a10'; b.fillRect(0, 0, W, H);
        b.fillStyle = vgrad(b, 0, H, ['#7a4a26', '#9a6236', '#8a5530']); b.fillRect(W * .04, H * .1, W * .92, H * .9);
        b.strokeStyle = 'rgba(40,20,8,.25)'; for (let x = W * .06; x < W * .96; x += W * .05) { b.beginPath(); b.moveTo(x, H * .1); b.lineTo(x + 3, H); b.stroke(); }
        b.fillStyle = 'rgba(255,255,255,.06)'; b.fillRect(W * .04, H * .1, W * .92, H * .02);
        b.fillStyle = '#1a0f08'; b.fillRect(0, 0, W, H * .1);
        const zy = f => H * (.8 - .68 * f);
        for (const [f, lab] of [[.79, '50'], [.9, '73'], [.97, '91']]) { b.strokeStyle = 'rgba(255,230,160,.35)'; b.setLineDash([6, 6]); b.beginPath(); b.moveTo(W * .05, zy(f)); b.lineTo(W * .95, zy(f)); b.stroke(); b.setLineDash([]); txf(b, lab, W * .935, zy(f) - 8, H * .016, 'rgba(255,230,160,.6)', {w: 800, a: 'right'}); }
        b.fillStyle = 'rgba(229,72,77,.35)'; b.fillRect(W * .04, H * .1, W * .92, H * .012);
        txf(b, '▲ le bout du comptoir ▲', W / 2, H * .087, H * .016, '#e9c46a', {w: 800});
      });
      const line_ = mpLine(rivals, myOrd), n = line_.length, lw = W * .88 / Math.max(4, n), x0 = W / 2 - lw * n / 2;
      const zy = f => H * (.8 - .68 * Math.min(f, 1.08));
      const mug = (x, f, t2, rel, col, alpha, mine, fell) => {   // une pinte qui glisse (ou qui tombe au bout)
        const u = rel === null ? 0 : clamp01((t2 - rel) / GL_SLIDE), pos = f === null ? 0 : f * (1 - (1 - u) * (1 - u));
        let y = zy(pos), a = alpha, sc = 1;
        if (fell && u >= 1) { const v = Math.min(1, (t2 - rel - GL_SLIDE) / .5); y = zy(1.06) - v * H * .05; a = alpha * (1 - v); sc = 1 - v * .5; }
        const r2 = Math.min(lw * .28, H * .055) * sc; g.save(); g.globalAlpha = a;
        circ(g, x, y + 3, r2 * 1.05, 'rgba(0,0,0,.35)'); circ(g, x, y, r2, 'rgba(255,255,255,.55)'); circ(g, x, y, r2 * .82, '#f6b93b'); circ(g, x, y, r2 * .55, '#fffdf2');
        g.beginPath(); g.arc(x + r2 * .95, y, r2 * .35, -Math.PI / 2, Math.PI / 2); g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; g.stroke();
        circ(g, x - r2 * .7, y - r2 * .7, r2 * .22, col);
        g.restore();
      };
      line_.forEach((e, i) => {
        const x = x0 + (i + .5) * lw; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1;
          if (R.sc) st = R.sc.state(); else if (R.a) { const [, tot, kk, rT, f, pT] = R.a; st = {total: tot, thrown: [], pts: [], relT: rT, relK: kk, pressT: pT}; if (f >= 0) st.thrown[kk] = f / 1000; } else st = {total: 0, thrown: [], pts: [], relT: -9, relK: -1, pressT: -9}; }
        g.fillStyle = e.me && n > 1 ? 'rgba(255,210,63,.09)' : i % 2 ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.03)'; g.fillRect(x - lw / 2, H * .1, lw, H * .9);
        circ(g, x, zy(0), Math.min(lw * .34, H * .065), 'rgba(240,230,210,.22)');    // le sous-bock de départ
        const f = st.thrown[k], rel = f !== undefined ? (st.relK === k ? st.relT : glOpen(k)) : null;
        if (f !== undefined) mug(x, f, t, rel, col, alpha, !!e.me, f > 1); else if (t < glOpen(k) + GL_WIN + .2) mug(x, null, t, null, col, alpha, !!e.me, false);
        for (let j = 0; j < k; j++) { const fj = st.thrown[j]; if (fj !== undefined && fj <= 1) { g.save(); g.globalAlpha = .28 * alpha; circ(g, x, zy(fj), lw * .14, col); g.restore(); } }   // les pintes d'avant, en fantôme
        face(g, nm, x, H * .935, Math.min(lw * .3, W * .055, H * .042), 2);
        if (e.me && n > 1) { rr(g, x - lw * .42, H * .855, lw * .84, H * .04, H * .02, MGOLD, '#2a1a0c', 2); txf(g, `TOI · ${st.total}`, x, H * .875, H * .02, '#2a1a0c', {w: 900, mw: lw * .78}); }
        else txf(g, `${st.total}`, x, H * .875, H * .024, '#fff', {w: 900, st: true, sw: 3});
      });
      // ma jauge de force
      if (!this.mode) {
        const gx = W * .9, gy0 = H * .2, gh = H * .5, open = t >= glOpen(k) && S.thrown[k] === undefined && t < glOpen(k) + GL_WIN;
        rr(g, gx - W * .035, gy0 - 6, W * .07, gh + 12, 12, 'rgba(10,8,30,.7)', '#fff', 2);
        const grad = g.createLinearGradient(0, gy0 + gh, 0, gy0); grad.addColorStop(0, '#2ec27e'); grad.addColorStop(.75, '#ffd23f'); grad.addColorStop(.88, '#ff8c42'); grad.addColorStop(1, '#e63946');
        const pw = open && S.pressT > 0 ? glPow(t - S.pressT) : 0; g.fillStyle = grad; g.fillRect(gx - W * .022, gy0 + gh * (1 - pw), W * .044, gh * pw);
        const edge = 1 / GL_K; line(g, gx - W * .04, gy0 + gh * (1 - edge), gx + W * .04, gy0 + gh * (1 - edge), '#fff', 2); txf(g, 'bord', gx, gy0 + gh * (1 - edge) - 10, H * .014, '#fff', {w: 800});
        if (open) { const left = glOpen(k) + GL_WIN - t; txf(g, S.pressT > 0 ? 'lâche !' : 'pose le doigt', W / 2, H * .5, H * .03, '#fff', {w: 900, st: true, sw: 4}); rr(g, W * .2, H * .54, W * .6, H * .008, 3, 'rgba(255,255,255,.25)'); rr(g, W * .2, H * .54, W * .6 * clamp01(left / GL_WIN), H * .008, 3, left < 1 ? MBAD : MGOOD); }
      }
      txf(g, `pinte ${k + 1}/${GL_N}`, W * .06, H * .04, H * .022, '#e9c46a', {w: 800, a: 'left'});
      rr(g, W * .66, H * .015, W * .3, H * .05, H * .025, 'rgba(255,255,255,.12)'); txf(g, `${S.total} pts`, W * .81, H * .04, H * .028, MGOLD, {w: 900});
      if (t < GL_GO) tx(g, 'À vos pintes !', W / 2, H * .45, W * .09, '#fff');
      fx.draw(g); ban.draw(g, W, H * .4, dt, W * .085); drawPops(g, dt);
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
