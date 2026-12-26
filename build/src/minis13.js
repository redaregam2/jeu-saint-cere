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
  for (let k = 0; k < PT_N; k++) {                              // 3 mèches de 6 à 11 s : la partie dure au moins 30 s
    const fuse = 6.3 + r() * 4.4, t0 = t + PT_PREP, E = t0 + fuse, n = Math.ceil(fuse * 30);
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
  rr(g, -s * .16, -s * .7, s * .32, s * .9, s * .06, null); g.fillStyle = (() => { const gr = g.createLinearGradient(-s * .16, 0, s * .16, 0); gr.addColorStop(0, '#f04a3a'); gr.addColorStop(.6, '#d62828'); gr.addColorStop(1, '#9a1414'); return gr; })(); g.fill(); g.strokeStyle = DS.ink; g.lineWidth = Math.max(1.6, s * .03); g.stroke();
  rr(g, -s * .16, -s * .5, s * .32, s * .12, 2, '#ffd23f', DS.ink, Math.max(1.2, s * .02)); rr(g, -s * .16, -s * .12, s * .32, s * .06, 2, '#ffffff');
  g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-s * .1, -s * .66, s * .05, s * .8);
  rr(g, -s * .12, -s * .76, s * .24, s * .1, 3, '#f1e3c4', DS.ink, Math.max(1.2, s * .02));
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
    dur: P.end + .2, skin: 'ds', hint: 'Garde le doigt appuyé pour tenir le pétard, lâche pour le lancer… avant le BOUM !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, has: false, finger: false, total: 0, lastPts: 0, relT: -9, boomT: -9, endShown: 0, grabT: 0, doneK: -1}; fx = mkFx(); ban = mkBanner(); this._bump = dsBump(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, petardScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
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
        b.fillStyle = '#1d2046'; b.beginPath(); b.moveTo(W * .48, H * .53); b.quadraticCurveTo(W * .68, H * .36, W * .9, H * .44); b.lineTo(W, H * .53); b.closePath(); b.fill();
        for (const [x, w, h] of [[.66, .03, .07], [.73, .04, .045]]) { b.fillStyle = '#252a55'; b.fillRect(W * (x - w / 2), H * (.42 - h), W * w, H * h); b.fillStyle = 'rgba(255,214,120,.8)'; b.fillRect(W * (x - w / 6), H * (.42 - h * .7), W * w / 3, H * .008); }
        for (const x of [.08, .92]) { line(b, W * x, H * .62, W * x, H * .2, DS.ink, 5); line(b, W * x, H * .62, W * x, H * .2, '#6a7090', 3); rr(b, W * x - W * .055, H * .165, W * .11, H * .04, 4, '#fff8d0', DS.ink, 2); for (let i = 0; i < 3; i++) circ(b, W * x - W * .035 + i * W * .035, H * .185, W * .012, '#fffbe6'); }
        rr(b, 0, H * .52, W, H * .07, 0, '#2c2f52'); for (let i = 0; i < 40; i++) circ(b, (i * 23.7) % W, H * (.535 + (i % 3) * .016), W * .012, ['#e63946', '#3a86ff', '#ffd23f', '#2ec27e', '#f1f1f1'][i % 5]);
        b.fillStyle = vgrad(b, H * .6, H, ['#2f7d3a', '#205c2a']); b.fillRect(0, H * .6, W, H * .4);
        b.strokeStyle = 'rgba(255,255,255,.35)'; b.lineWidth = 2; b.beginPath(); b.moveTo(0, H * .7); b.lineTo(W, H * .7); b.stroke();
        dsPanel(b, W * .2, H * .487, W * .6, H * .036, {fill: '#1f2a6e', r: 8, lip: 3}); dsText(b, '14 JUILLET · SAINT-CÉRÉ', W / 2, H * .505, H * .02, DS.gold, {sh: false});
        dsGrain(b, W, H, .05);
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
        if (!window.__thumbClean) dsPill(g, W * .04, H * .045, H * .04, `Pétard ${k + 1}/${PT_N}`, {a: 'left', fill: DS.paper});
        if (t < K.t0) { const n = Math.ceil(K.t0 - t); tx(g, S.finger || this.mode ? 'Garde le doigt !' : 'Pose le doigt !', tX, H * (land ? .2 : .1), H * (land ? .07 : .04), S.finger || this.mode ? MGOOD : MGOLD, {sw: 5}); tx(g, String(n), land ? tX : W * .72, H * .3, H * (land ? .1 : .07), '#fff'); }
        else if (S.has) { const h = t - S.grabT; tx(g, '+' + ptPts(h), tX, H * (land ? .22 : .12), H * (land ? .13 : .05 + Math.min(.03, h * .004)), burn > .75 ? '#ff6b6b' : MGOLD, {sw: 6}); txf(g, 'lâche pour lancer', tX, H * (land ? .34 : .175), H * (land ? .045 : .022), '#fff', {w: 800}); }
        else if (t < K.E + PT_END) {
          const mine = S.boomT === K.E ? 'BOUM !' : S.doneK === k && S.relT >= K.t0 ? `Lancé : +${S.lastPts}` : t < K.E && !this.mode ? 'Pose le doigt pour le prendre !' : 'Raté…';
          txf(g, mine, tX, H * (land ? .22 : .13), H * (land ? .06 : mine.length > 20 ? .028 : .036), S.boomT === K.E ? '#ff6b6b' : mine.startsWith('Pose') ? MGOLD : '#fff', {w: 900, st: true, sw: 4});
        }
      } else tx(g, 'Le feu d’artifice…', W / 2, H * .2, H * .04, '#fff');
      if (!window.__thumbClean) dsPill(g, W * .96, H * .045, H * .044, `${S.total} pts`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.total, t) : 1});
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

// ================================================================ 8. LE RALLYE DES 3 CHÂTEAUX (des Tours de Saint-Laurent à Castelnau, par Montal)
// Une voiture de rallye à sa couleur, tout le monde côte à côte. Glisse le doigt de bas en haut, encore et encore, le plus vite
// possible : chaque coup vers le haut donne un coup d'accélérateur ; si tu t'arrêtes, la voiture ralentit. On passe devant les trois
// châteaux (Saint-Laurent au départ, Montal, puis Castelnau). Trois virages en épingle : passe-les à 90 km/h maximum (lâche,
// ou appuie sur la pédale de frein) ; trop vite, c'est le tête-à-queue. Un virage parfait relance la voiture. Le plus loin en 30 s.
const RL_GO = 2.2, RL_DUR = 32.2, RL_BOOST = 2.6, RL_VMAX = 50, RL_CAST = [{d: 0, n: 'Tours de Saint-Laurent'}, {d: 380, n: 'Château de Montal'}, {d: 760, n: 'Château de Castelnau'}], RL_MAP = 1100;
const rlDrag = v => .8 + .011 * v * v;
const RL_BENDS = [240, 560, 880], RL_BLEN = 32, RL_VLIM = 25, RL_TOL = 1.08, RL_SPIN = 1.3, RL_BRK = 24, RL_PERF = 7, RL_WARN = 170;   // virages : début (m), longueur, 90 km/h max
const rlHair = d => RL_BENDS.reduce((s, b, i) => s + (i % 2 ? -1 : 1) * Math.exp(-Math.pow((d - b - RL_BLEN / 2) / 30, 2)), 0);
const rlNeed = v => v > RL_VLIM ? (v * v - RL_VLIM * RL_VLIM) / (2 * RL_BRK) : 0;   // la distance de freinage jusqu'à 90 km/h
// le parcours d'un bot qui fait pile D mètres : il accélère à son rythme, freine juste ce qu'il faut avant chaque virage, relance
// à la sortie. On cherche son rythme (dichotomie), puis on recale le tout pour finir au centimètre près.
function rlPath(D) {
  const N = Math.round((RL_DUR - RL_GO) * 60), dt = 1 / 60, xs = new Float64Array(N + 1);
  const run = (k, out) => { let x = 0, v = 0, bi = 0;
    for (let i = 1; i <= N; i++) {
      while (bi < RL_BENDS.length && x > RL_BENDS[bi] + RL_BLEN) { v = Math.min(RL_VMAX, v + RL_PERF); bi++; }
      let boost = k > 0, brake = false;
      if (bi < RL_BENDS.length) { if (x >= RL_BENDS[bi]) boost = false; else if (RL_BENDS[bi] - x < rlNeed(v * 1.03) + v * .12 + 1) { boost = false; brake = v > RL_VLIM * .97; } }
      if (boost) v = Math.min(RL_VMAX, v + RL_BOOST * k * dt); if (brake) v = Math.max(0, v - RL_BRK * dt);
      v = Math.max(0, v - rlDrag(v) * dt); x += v * dt; if (out) out[i] = x;
    } return x; };
  if (!(D > 0)) return xs;
  let lo = 0, hi = 14; for (let it = 0; it < 30; it++) { const m = (lo + hi) / 2; if (run(m) < D) lo = m; else hi = m; }
  const end = run(hi, xs) || 1; for (let i = 0; i <= N; i++) xs[i] *= D / end; xs[N] = D;
  return xs;
}
const rlBend = d => Math.sin(d * .0062) * .62 + Math.sin(d * .0141 + 1) * .38;
// la voiture de rallye vue de dessus (vers le haut de l'écran) : sa couleur, bandes blanches, sa photo sur le toit, son numéro
function rlCar(g, x, y, w, col, nm, num, t, o = {}) {
  const ink = DS.ink, h = w * 1.75, lw = Math.max(1.6, w * .035), wob = o.v ? Math.sin(t * 23 + num) * Math.min(1, o.v / 30) * w * .015 : 0;
  dsShadow(g, x + w * .06, y + h * .08, w * .62, h * .5, .36);
  g.save(); g.translate(x + wob, y); if (o.rot) g.rotate(o.rot);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) rr(g, sx * w * .5 - w * .12, sy * h * .3 - h * .1, w * .24, h * .2, w * .06, '#1f1f26', ink, lw * .8);
  rrect(g, -w * .46, -h * .5, w * .92, h, w * .28); g.fillStyle = vgrad(g, -h * .5, h * .5, [shade(col, .2), col, shade(col, -.25)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.save(); rrect(g, -w * .46, -h * .5, w * .92, h, w * .28); g.clip(); for (const sx of [-.12, .12]) { g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(sx * w - w * .05, -h * .5, w * .1, h); } g.restore();
  rr(g, -w * .34, -h * .26, w * .68, h * .16, w * .06, '#2a3a5c', ink, lw * .8); g.fillStyle = 'rgba(200,230,255,.35)'; g.beginPath(); g.moveTo(-w * .26, -h * .24); g.lineTo(-w * .08, -h * .24); g.lineTo(-w * .18, -h * .12); g.lineTo(-w * .3, -h * .12); g.closePath(); g.fill();
  rr(g, -w * .3, h * .2, w * .6, h * .1, w * .04, '#2a3a5c', ink, lw * .7);
  for (const sx of [-1, 1]) { circ(g, sx * w * .28, -h * .46, w * .08 + lw * .4, ink); circ(g, sx * w * .28, -h * .46, w * .08, '#fff3a0'); }
  rr(g, -w * .5, h * .42, w, h * .07, w * .03, '#2a2a33', ink, lw * .7);
  dsPortrait(g, nm, 0, h * .04, w * .25, {col});
  for (const sx of [-1, 1]) { circ(g, sx * w * .47, h * .02, w * .1, '#fffaf0'); dsText(g, String(num), sx * w * .47, h * .02 + 1, w * .12, ink, {sh: false}); }
  if (o.brake) for (const sx of [-1, 1]) { const gl = g.createRadialGradient(sx * w * .3, h * .47, 1, sx * w * .3, h * .47, w * .34); gl.addColorStop(0, 'rgba(255,60,50,.85)'); gl.addColorStop(1, 'rgba(255,60,50,0)'); g.fillStyle = gl; g.fillRect(sx * w * .3 - w * .34, h * .47 - w * .34, w * .68, w * .68); circ(g, sx * w * .3, h * .455, w * .07, '#ff3b30'); }
  if (o.boost) for (const sx of [-1, 1]) { g.fillStyle = `rgba(255,${150 + Math.random() * 80 | 0},60,.9)`; g.beginPath(); g.moveTo(sx * w * .22 - w * .06, h * .5); g.lineTo(sx * w * .22, h * (.5 + .12 + Math.random() * .1)); g.lineTo(sx * w * .22 + w * .06, h * .5); g.closePath(); g.fill(); }
  g.restore();
}
function descenteScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  // le parcours d'un bot : il accélère, freine avant chaque épingle, relance, et finit pile à sa distance
  const xAt = t => { if (!plan || t < RL_GO) return 0; if (t >= RL_DUR) return plan.D; const f = (t - RL_GO) * 60, i = Math.floor(f), xs = plan.xs; return i >= xs.length - 1 ? plan.D : xs[i] + (xs[i + 1] - xs[i]) * (f - i); };
  const spinning = t => S.spin >= 0 && t - S.spin < RL_SPIN;
  const PED = () => [W * .5, H * .94, W * .11, H * .033];             // la pédale de frein (centre, demi-largeur, demi-hauteur)
  const TH = () => H * .085;
  function stroke(t) {
    if (spinning(t)) return;
    S.v = Math.min(RL_VMAX, S.v + RL_BOOST); S.n++; S.sT = t; this_.urgent = true;
    if (!this_._ghost && !this_.mode) { L.snd('tok', 1 + Math.min(.6, S.v / 80)); L.vib(6); fx.puff(W * .5, H * .79, 2, 'rgba(230,225,215,.8)', H * .009); }
  }
  return {
    dur: RL_DUR + .8, hint: 'Glisse le doigt de bas en haut, encore et encore, le plus vite possible !', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; S = {x: 0, v: 0, n: 0, sT: -9, arm: false, fy: 0, ty: 0, cast: 0, spin: -9, brake: false, bi: 0, bad: [], ok: 0}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, descenteScene, cfg, W, H, 7); myOrd = mpMyOrd(q); dsFonts(); },
    down(x, y, t) { if (this.mode) return; const [px, py, pw, ph] = PED(); if (Math.abs(x - px) < pw * 1.2 && Math.abs(y - py) < ph * 1.4) { S.brake = true; S.arm = false; return; } S.arm = true; S.fy = y; S.ty = y; },
    move(x, y, t) {
      if (t === undefined) t = S.now || 0;                    // (le moteur ne donne pas l'heure au glissé : celle de la dernière image)
      if (this.mode || t < RL_GO || t >= RL_DUR || S.brake) return;
      if (S.arm) { if (y > S.fy) S.fy = y; else if (S.fy - y >= TH()) { stroke(t); S.arm = false; S.ty = y; } }   // un coup vers le haut compté
      else { if (y < S.ty) S.ty = y; else if (y - S.ty >= TH() * .3) { S.arm = true; S.fy = y; } }                  // il faut redescendre pour le suivant
    },
    up() { if (!this.mode) { S.arm = false; S.brake = false; } },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.now = t;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) { R.a = a; R.got = t; } } }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai') { const nx = xAt(Math.min(t, RL_DUR)); S.v = t > RL_GO && t < RL_DUR ? Math.max(0, (nx - S.x) / Math.max(dt, 1e-3)) : 0; S.x = nx; if (t >= RL_DUR + .6) this.over = true; return; }
      if (t >= RL_DUR) { if (!S.end) { S.end = 1; S.v = 0; if (!this._ghost) { ban.show('Arrivée !', DS.gold, `${nf(S.x, 0)} m en 30 s`, 1.4); L.snd('whistle'); } } if (t >= RL_DUR + .6) this.over = true; return; }
      if (t < RL_GO) return;
      if (S.brake && !spinning(t)) S.v = Math.max(0, S.v - RL_BRK * dt);
      S.v = Math.max(0, S.v - rlDrag(S.v) * dt); S.x += S.v * dt;
      // les épingles : trop vite dedans, tête-à-queue ; propre jusqu'à la sortie, elle te relance
      while (S.bi < RL_BENDS.length && S.x > RL_BENDS[S.bi] + RL_BLEN) {
        if (!S.bad[S.bi]) { S.v = Math.min(RL_VMAX, S.v + RL_PERF); S.ok++; S.sT = t; if (!this._ghost) { ban.show('Virage parfait !', DS.good, 'ça relance !', 1); L.snd('ding', 1.3); fx.burst(W / 2, H * .7, 14, {kind: 'star', cols: [DS.gold, '#ffffff'], sp: 200, life: .6}); } }
        S.bi++;
      }
      if (S.bi < RL_BENDS.length && S.x >= RL_BENDS[S.bi] && !S.bad[S.bi] && S.v > RL_VLIM * RL_TOL) {
        S.bad[S.bi] = 1; S.v = 0; S.spin = t; S.arm = false;
        if (!this._ghost) { ban.show('Tête-à-queue !', DS.bad, 'trop vite dans le virage', 1.3); L.snd('buzz'); L.vib(140); fx.puff(W / 2, H * .74, 10, 'rgba(220,215,205,.9)', H * .02); }
      }
      while (S.cast < RL_CAST.length - 1 && S.x >= RL_CAST[S.cast + 1].d) { S.cast++; if (!this._ghost) { const c = RL_CAST[S.cast]; ban.show(c.n + ' !', DS.gold, S.cast < RL_CAST.length - 1 ? `cap sur ${RL_CAST[S.cast + 1].n.replace('Château de ', '')}` : 'le 3e château !', 1.3); L.snd('ding'); fx.burst(W / 2, H * .45, 22, {kind: 'confetti', cols: [DS.gold, '#fff', DS.good, '#ff7aa8'], sp: 240, up: 120, life: 1}); } }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, ppm = H / 70, myY = H * .72, Y = d => myY - (d - S.x) * ppm, D = y => S.x + (myY - y) / ppm;
      const line_ = mpLine(rivals, myOrd), n = line_.length, nL = Math.max(3, n), laneW = W * Math.min(.115, .46 / nL), roadW = laneW * nL + W * .05, cx = d => W / 2 + rlBend(d) * W * .1 + rlHair(d) * W * .17;
      const head = d => Math.atan((cx(d + 1) - cx(d - 1)) / (2 * ppm)) * .8;   // la voiture suit la route
      // la campagne : herbe en bandes (elles défilent), puis la route, puis ce qu'il y a au bord
      g.fillStyle = '#6aa84e'; g.fillRect(0, 0, W, H);
      { const sp = 14; for (let i = Math.floor(D(H) / sp) - 1; i <= Math.ceil(D(0) / sp) + 1; i++) if (i % 2) { g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, Y((i + 1) * sp), W, sp * ppm); } }
      const rows = []; for (let y = -12; y <= H + 12; y += 8) { const d = D(y); rows.push([y, cx(d)]); }
      const edge = (off) => { g.beginPath(); rows.forEach(([y, c], i) => i ? g.lineTo(c + off, y) : g.moveTo(c + off, y)); };
      g.beginPath(); rows.forEach(([y, c], i) => i ? g.lineTo(c - roadW / 2 - W * .03, y) : g.moveTo(c - roadW / 2 - W * .03, y)); for (let i = rows.length - 1; i >= 0; i--) g.lineTo(rows[i][1] + roadW / 2 + W * .03, rows[i][0]); g.closePath(); g.fillStyle = '#c9b48a'; g.fill();
      g.beginPath(); rows.forEach(([y, c], i) => i ? g.lineTo(c - roadW / 2, y) : g.moveTo(c - roadW / 2, y)); for (let i = rows.length - 1; i >= 0; i--) g.lineTo(rows[i][1] + roadW / 2, rows[i][0]); g.closePath(); g.fillStyle = '#5f5d60'; g.fill();
      edge(-roadW / 2); g.strokeStyle = ink; g.lineWidth = 3; g.stroke(); edge(roadW / 2); g.stroke();
      edge(-roadW / 2 + 5); g.strokeStyle = '#f4f1e6'; g.lineWidth = 2.6; g.stroke(); edge(roadW / 2 - 5); g.stroke();
      g.setLineDash([H * .03, H * .03]); g.lineDashOffset = (S.x * ppm) % (H * .06) * -1; for (let l = 1; l < nL; l++) { edge(-roadW / 2 + W * .025 + l * laneW); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.stroke(); } g.setLineDash([]);
      for (let i = Math.floor(D(H) / 9); i <= Math.ceil(D(0) / 9); i++) { const r = mulberry(i * 31 + 7); if (r() < .6) continue; const d = i * 9 + r() * 5, y = Y(d); circ(g, cx(d) + (r() - .5) * roadW * .9, y, 1.6, 'rgba(255,255,255,.18)'); }
      // les lignes de vitesse le long de la route
      if (S.v > 22 && !clean) { const k = Math.min(1, (S.v - 22) / 20); for (let i = 0; i < 6; i++) { const yy = ((t * 900 + i * 173) % (H * 1.2)) - H * .1, sd = i % 2 ? 1 : -1, xx = cx(D(yy)) + sd * (roadW / 2 + W * .06 + (i % 3) * W * .03); line(g, xx, yy, xx, yy + H * .08 * k, `rgba(255,255,255,${.5 * k})`, 2); } }
      // le bord de la route : arbres, murets de pierre, vignes, maisons ; et les trois châteaux
      const deco = []; for (let i = Math.floor((D(H) - 20) / 7); i <= Math.ceil((D(0) + 30) / 7); i++) deco.push(i);
      for (const i0 of deco) for (const side of [-1, 1]) {
        const i = i0 * 2 + (side > 0 ? 1 : 0), r = mulberry(i * 97 + 13), d = i0 * 7 + (side > 0 ? 3 : 0), y = Y(d), sd = side; r(); off = roadW / 2 + W * (.07 + r() * .16), x = cx(d) + sd * off, k = r();
        if (RL_CAST.some(c => Math.abs(c.d - d) < 45)) continue;
        if (k < .5) { const rad = W * (.045 + r() * .03); circ(g, x + rad * .25, y + rad * .3, rad, 'rgba(20,40,10,.25)'); circ(g, x, y, rad + 1.6, ink); circ(g, x, y, rad, r() < .5 ? '#3f7f3a' : '#4c9046'); circ(g, x - rad * .3, y - rad * .3, rad * .35, 'rgba(255,255,255,.18)'); }
        else if (k < .7) { const len = W * .16; rr(g, x - len / 2, y - H * .006, len, H * .012, 3, '#bfb19a', ink, 1.4); for (let j = 0; j < 4; j++) line(g, x - len / 2 + len * (j + .5) / 4, y - H * .006, x - len / 2 + len * (j + .5) / 4, y + H * .006, 'rgba(28,27,58,.35)', 1); }
        else if (k < .85) { for (let j = 0; j < 3; j++) { line(g, x - W * .07, y + j * H * .012, x + W * .07, y + j * H * .012, '#7a5a34', 2); for (let v = 0; v < 4; v++) circ(g, x - W * .06 + v * W * .04, y + j * H * .012, W * .012, '#5f8f3a'); } }
        else { rr(g, x - W * .055, y - W * .05, W * .11, W * .09, 2, '#efe2c8', ink, 1.4); g.beginPath(); g.moveTo(x - W * .065, y - W * .05); g.lineTo(x, y - W * .095); g.lineTo(x + W * .065, y - W * .05); g.closePath(); g.fillStyle = '#c4613c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); }
      }
      const castle = (c, i) => {
        const s = W * .12, y = Y(c.d), sd = i === 1 ? 1 : -1, x = Math.max(s * 1.25, Math.min(W - s * 1.25, cx(c.d) + sd * (roadW / 2 + s * 1.35)));
        if (y < -s * 3 || y > H + s * 2) return;
        ell(g, x, y + s * .15, s * 1.5, s * .4, '#5f9a48');
        if (i === 0) { for (const [dx, hh] of [[-.45, 1.5], [.45, 1.25]]) { rr(g, x + dx * s - s * .3 - 1.5, y - hh * s - 1.5, s * .6 + 3, hh * s + 3, 2, ink); rr(g, x + dx * s - s * .3, y - hh * s, s * .6, hh * s, 2, vgrad(g, y - hh * s, y, ['#e0cca4', '#bba47e'])); for (let k = 0; k < 4; k++) { rr(g, x + dx * s - s * .3 + k * s * .17 - 1, y - hh * s - s * .14, s * .1 + 2, s * .14, 1, ink); rr(g, x + dx * s - s * .3 + k * s * .17, y - hh * s - s * .13, s * .1, s * .13, 1, '#d6c29a'); } rr(g, x + dx * s - s * .06, y - hh * s * .7, s * .12, s * .2, s * .06, '#3a3040'); } }
        else if (i === 1) { rr(g, x - s * .8, y - s * .9, s * 1.6, s * .9, 2, '#efe4c8', ink, 1.6); for (const dx of [-1, 1]) { rr(g, x + dx * s * .8 - s * .25, y - s * 1.3, s * .5, s * 1.3, s * .12, '#f2e8cc', ink, 1.6); g.beginPath(); g.moveTo(x + dx * s * .8 - s * .32, y - s * 1.3); g.lineTo(x + dx * s * .8, y - s * 1.85); g.lineTo(x + dx * s * .8 + s * .32, y - s * 1.3); g.closePath(); g.fillStyle = '#4e5260'; g.fill(); g.strokeStyle = ink; g.stroke(); }
          g.beginPath(); g.moveTo(x - s * .8, y - s * .9); g.lineTo(x, y - s * 1.35); g.lineTo(x + s * .8, y - s * .9); g.closePath(); g.fillStyle = '#5a5e6c'; g.fill(); g.strokeStyle = ink; g.stroke(); for (let k = 0; k < 3; k++) rr(g, x - s * .5 + k * s * .4, y - s * .65, s * .18, s * .26, 2, '#3a4652', ink, 1); }
        else { rr(g, x - s * 1.1, y - s * .8, s * 2.2, s * .8, 2, vgrad(g, y - s * .8, y, ['#c9683e', '#a84f2c']), ink, 1.6); for (let k = 0; k < 9; k++) rr(g, x - s * 1.1 + k * s * .25, y - s * .9, s * .14, s * .1, 1, '#c9683e', ink, 1);
          rr(g, x - s * .3, y - s * 1.7, s * .6, s * 1.7, 2, vgrad(g, y - s * 1.7, y, ['#d4774a', '#b35a32']), ink, 1.6); for (let k = 0; k < 4; k++) rr(g, x - s * .3 + k * s * .17, y - s * 1.8, s * .1, s * .1, 1, '#d4774a', ink, 1); rr(g, x - s * .07, y - s * 1.3, s * .14, s * .22, s * .07, '#3a2a22');
          for (const dx of [-1, 1]) { rr(g, x + dx * s * 1.05 - s * .2, y - s * 1.1, s * .4, s * 1.1, s * .1, '#c26440', ink, 1.6); } }
        if (!clean) dsPill(g, x, y + s * .5, H * .026, c.n, {fill: DS.paper});
      };
      RL_CAST.forEach(castle);
      // les épingles : le panneau 90 avant, puis les chevrons rouge et blanc à l'extérieur du virage
      RL_BENDS.forEach((b, i) => {
        const out = i % 2 ? -1 : 1, ys = Y(b - 70);
        if (ys > -40 && ys < H + 40) { const x = cx(b - 70) - out * (roadW / 2 + W * .07), r0 = W * .045; line(g, x, ys, x, ys + r0 * 1.9, ink, 3); circ(g, x, ys, r0 + 2, ink); circ(g, x, ys, r0, '#e8453c'); circ(g, x, ys, r0 * .74, '#ffffff'); dsText(g, '90', x, ys + 1, r0 * .8, ink, {sh: false}); }
        for (let d = b - 6; d <= b + RL_BLEN + 6; d += 6.5) { const y = Y(d); if (y < -20 || y > H + 20) continue; const x = cx(d) + out * (roadW / 2 + W * .04), bw = W * .05, bh = H * .024;
          rr(g, x - bw / 2, y - bh / 2, bw, bh, 2, '#e8453c', ink, 1.6); g.beginPath(); g.moveTo(x + out * bw * .18, y - bh * .32); g.lineTo(x - out * bw * .14, y); g.lineTo(x + out * bw * .18, y + bh * .32); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(); }
      });
      if (S.x < 40) { const y = Y(0); rr(g, cx(0) - roadW / 2, y - 4, roadW, 8, 2, '#ffffff', ink, 1.6); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#222' : '#fff'; g.fillRect(cx(0) - roadW / 2 + i * roadW / 12, y - 4, roadW / 12, 8); } }
      // les voitures : moi au milieu de l'écran, les autres devant ou derrière (une bulle au bord s'ils sont trop loin)
      const carW = laneW * .72, lo = Math.floor((nL - n) / 2), laneX = (d, lane) => cx(d) - roadW / 2 + W * .025 + (lane + lo + .5) * laneW;
      line_.forEach((e, lane) => {
        if (e.me) return; const R = e.R; let d = 0, v = 0;
        let sp = -9, bk = false;
        if (R.sc) { const st = R.sc.state(); d = st.x; v = st.v; sp = st.spin; bk = st.brake; } else if (R.a) { const [, x, vv, , s4, b5] = R.a; d = x + vv * Math.min(.5, t - (R.got || t)); v = vv; sp = s4 === undefined ? -9 : s4; bk = !!b5; }
        const y = Y(d), nm = R.n === 'Ton record' ? me : R.nm, spk = sp >= 0 && t - sp < RL_SPIN ? easeOut((t - sp) / RL_SPIN) * Math.PI * 4 : 0;
        if (y > -carW * 2 && y < H + carW * 2) { g.save(); g.globalAlpha = R.rec ? .5 : 1; rlCar(g, laneX(d, lane), y, carW, R.col, nm, lane + 1, t, {v, rot: head(d) + spk, brake: bk}); g.restore(); if (!clean) dsPill(g, laneX(d, lane), y + carW * 1.15, H * .022, R.rec ? 'Ton record' : nm.split(' ')[0], {fill: R.rec ? 'rgba(255,255,255,.7)' : R.col, col: R.rec ? ink : '#fff'}); }
        else if (!clean) { const up = y < 0, bx = laneX(S.x, lane), by = up ? H * .14 : H * .82, br = W * .04; dsPortrait(g, nm, bx, by, br, {col: R.col}); dsPill(g, bx, by + (up ? 1 : -1) * br * 1.7, H * .024, `${up ? '+' : '−'}${Math.round(Math.abs(d - S.x))} m`, {fill: DS.paper}); }
      });
      const myLane = line_.findIndex(e => e.me), mx = laneX(S.x, myLane);
      const spk = spinning(t) ? easeOut((t - S.spin) / RL_SPIN) * Math.PI * 4 : 0;
      if (spk && !clean && Math.random() < .5) fx.puff(mx + (Math.random() - .5) * carW, myY + carW * .6, 1, 'rgba(225,220,210,.8)', H * .012);
      rlCar(g, mx, myY, carW, mcol, me, myLane + 1, t, {v: S.v, boost: t - S.sT < .12 && !spk, brake: S.brake && t >= RL_GO, rot: head(S.x) + spk});
      if (n > 1 && !clean) { const ay = myY - carW * 1.3 - Math.sin(t * 5) * 4; g.beginPath(); g.moveTo(mx, ay + H * .014); g.lineTo(mx - W * .025, ay); g.lineTo(mx + W * .025, ay); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); dsPill(g, mx, ay - H * .014, H * .026, 'TOI', {fill: DS.gold}); }
      if (clean) { fx.draw(g); return; }
      // en haut : place, distance, la route des 3 châteaux
      const pos = 1 + rivals.filter(R => !R.rec && (R.sc ? R.sc.state().x : R.a ? R.a[1] : 0) > S.x + .01).length;
      if (rivals.some(R => !R.rec)) dsPill(g, W * .04, H * .035, H * .04, mpRank(pos), {a: 'left', fill: pos === 1 ? DS.gold : DS.paper, s: bump(pos, t)});
      dsPill(g, W * .96, H * .035, H * .04, `${Math.floor(S.x)} m`, {a: 'right', fill: DS.gold});
      const mx0 = W * .2, mw = W * .6, my = H * .085, MX = d => mx0 + mw * Math.min(1, d / RL_MAP);
      rr(g, mx0 - 2, my - H * .008 - 2, mw + 4, H * .016 + 4, H * .01, ink); rr(g, mx0, my - H * .008, mw, H * .016, H * .008, '#8d8a86');
      RL_CAST.forEach((c, i) => { const x = MX(c.d); rr(g, x - W * .014, my - H * .03, W * .028, H * .022, 2, S.x >= c.d ? DS.gold : '#efe4c8', ink, 1.4); g.beginPath(); g.moveTo(x - W * .014, my - H * .03); g.lineTo(x, my - H * .042); g.lineTo(x + W * .014, my - H * .03); g.closePath(); g.fillStyle = '#5a5e6c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); });
      RL_BENDS.forEach((b, i) => { const x = MX(b + RL_BLEN / 2), done = S.bi > i; g.beginPath(); g.moveTo(x - W * .012, my + H * .02); g.lineTo(x, my + H * .006); g.lineTo(x + W * .012, my + H * .02); g.closePath(); g.fillStyle = done ? (S.bad[i] ? DS.bad : DS.good) : '#e8453c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); });
      for (const R of rivals) { const d = R.sc ? R.sc.state().x : R.a ? R.a[1] : 0; circ(g, MX(d), my, W * .013 + 1.6, ink); circ(g, MX(d), my, W * .013, R.rec ? 'rgba(255,255,255,.7)' : R.col); }
      circ(g, MX(S.x), my, W * .018 + 2, ink); circ(g, MX(S.x), my, W * .018, mcol);
      { const b = RL_BENDS[S.bi]; if (b !== undefined && t >= RL_GO && t < RL_DUR && b - S.x < RL_WARN) {   // le virage qui arrive : à quelle vitesse tu y vas
        const inB = S.x >= b, fast = S.v > RL_VLIM * RL_TOL, late = !inB && fast && b - S.x < rlNeed(S.v) + S.v * .25, pulse = late ? 1 + Math.sin(t * 18) * .06 : 1;
        dsPill(g, W / 2, H * .145, H * .042, inB ? (S.bad[S.bi] ? 'Tête-à-queue…' : 'Dans le virage : 90 max !') : `Virage dans ${Math.max(0, Math.round(b - S.x))} m · 90 km/h max`, {fill: fast ? DS.bad : DS.good, col: '#fff', s: pulse});
        if (late && !this.mode) dsText(g, 'FREINE !', W / 2, H * .205, W * .08, '#fff', {out: DS.bad, ow: 6});
      } }
      // en bas : le compteur, la pédale de frein, et la zone où glisser
      const kmh = Math.round(S.v * 3.6), sx0 = W * .2, sy0 = H * .955, sr = W * .14;
      g.beginPath(); g.arc(sx0, sy0, sr + 3, Math.PI, 0); g.closePath(); g.fillStyle = ink; g.fill(); g.beginPath(); g.arc(sx0, sy0, sr, Math.PI, 0); g.closePath(); g.fillStyle = DS.paper; g.fill();
      g.beginPath(); g.arc(sx0, sy0, sr * .78, Math.PI, Math.PI + Math.PI * Math.min(1, kmh / 160)); g.strokeStyle = kmh > 120 ? '#ff7a1a' : DS.good; g.lineWidth = sr * .2; g.stroke();
      for (let i = 0; i <= 8; i++) { const a = Math.PI + Math.PI * i / 8; line(g, sx0 + Math.cos(a) * sr * .9, sy0 + Math.sin(a) * sr * .9, sx0 + Math.cos(a) * sr * .98, sy0 + Math.sin(a) * sr * .98, ink, 1.6); }
      { const a = Math.PI + Math.PI * Math.min(1, kmh / 160); line(g, sx0, sy0, sx0 + Math.cos(a) * sr * .72, sy0 + Math.sin(a) * sr * .72, '#d8323e', 3); circ(g, sx0, sy0, sr * .1, ink); }
      { const a = Math.PI + Math.PI * 90 / 160; line(g, sx0 + Math.cos(a) * sr * .62, sy0 + Math.sin(a) * sr * .62, sx0 + Math.cos(a) * sr * 1.0, sy0 + Math.sin(a) * sr * 1.0, '#e8453c', 4); }   // la limite des virages
      dsText(g, String(kmh), sx0, sy0 - sr * .4, sr * .34, ink, {sh: false}); dsText(g, 'km/h', sx0, sy0 - sr * .14, sr * .15, ink, {f: DS.body, w: 900, sh: false});
      if (!this.mode && t < RL_DUR) {                            // la pédale de frein
        const [px, py, pw, ph] = PED(), on = S.brake, b = RL_BENDS[S.bi], warn = b !== undefined && S.x < b && S.v > RL_VLIM * RL_TOL && b - S.x < rlNeed(S.v) + S.v * .6, k = on ? .94 : 1;
        g.save(); g.translate(px, py); g.scale(k, k);
        rr(g, -pw - 2, -ph - 2 + (on ? 2 : 0), pw * 2 + 4, ph * 2 + 4, ph * .5, ink); rr(g, -pw, -ph + (on ? 2 : 0), pw * 2, ph * 2, ph * .45, on ? '#7a7f89' : warn && Math.sin(t * 16) > 0 ? '#e8453c' : '#a9aeb8');
        for (let i = 0; i < 2; i++) for (const sx of [-1, 1]) line(g, sx * pw * .92, -ph * .45 + i * ph * .9 + (on ? 2 : 0), sx * pw * .68, -ph * .45 + i * ph * .9 + (on ? 2 : 0), 'rgba(28,27,58,.35)', 2.4);
        dsText(g, 'FREIN', 0, (on ? 2 : 0) + 1, ph * .95, '#fff', {out: ink, ow: 3.5}); g.restore();
      }
      if (!this.mode && t < RL_DUR) {                            // la flèche « glisse vers le haut » (elle s'allume à chaque coup)
        const zx = W * .925, zy0 = H * .64, zy1 = H * .93, fl = Math.max(0, 1 - (t - S.sT) / .25);
        rr(g, zx - W * .05 - 2, zy0 - 2, W * .1 + 4, zy1 - zy0 + 4, W * .05, ink); rr(g, zx - W * .05, zy0, W * .1, zy1 - zy0, W * .05, fl > 0 ? hexA('#ffd23f', .55 + fl * .45) : 'rgba(255,250,240,.3)');
        for (let k = 0; k < 3; k++) { const yy = zy1 - (zy1 - zy0) * (.25 + k * .25) - ((t * 1.4) % 1) * (zy1 - zy0) * .08; g.beginPath(); g.moveTo(zx - W * .028, yy + H * .013); g.lineTo(zx, yy - H * .009); g.lineTo(zx + W * .028, yy + H * .013); g.strokeStyle = ink; g.lineWidth = 6; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = fl > 0 ? '#fff' : '#ffd23f'; g.lineWidth = 3.4; g.stroke(); }
        if (t >= RL_GO && (t < RL_GO + 4 || S.v < 6)) { const k = (t * 1.3) % 1, hy = lerp(zy1 - H * .03, zy0 + H * .05, easeIO(k)); g.globalAlpha = k < .85 ? 1 : (1 - k) / .15; circ(g, zx, hy, W * .032 + 2, ink); circ(g, zx, hy, W * .032, '#f0c49e'); g.globalAlpha = 1; dsPill(g, W * .52, H * .6, H * .036, 'Glisse vers le haut, encore et encore !', {fill: DS.paper}); }
      }
      if (t < RL_GO) { const k = RL_GO - t, nn = Math.min(3, Math.ceil(k / (RL_GO / 3))), ph = (k % (RL_GO / 3)) / (RL_GO / 3); g.save(); g.translate(W / 2, H * .38); g.scale(1 + ph * .4, 1 + ph * .4); dsText(g, String(nn), 0, 0, W * .2, DS.gold, {out: ink, ow: W * .03, sh: 'rgba(20,14,50,.5)'}); g.restore(); }
      else if (t < RL_GO + .7) { const k = (t - RL_GO) / .7; g.save(); g.globalAlpha = 1 - k; g.translate(W / 2, H * .38); g.scale(1 + k * .3, 1 + k * .3); dsText(g, 'Partez !', 0, 0, W * .14, DS.good, {out: ink, ow: W * .025}); g.restore(); }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .08); drawPops(g, dt);
    },
    value: () => Math.round(S.x * 10),
    live: () => Math.round(S.x * 10), scoreTxt: () => `${ic('car-simple')} ${Math.floor(S.x)} m`,
    endTxt: v => `${nf(v / 10, 0)} m`,
    snap: t => [t, Math.round(S.x * 100) / 100, Math.round(S.v * 100) / 100, Math.round(S.sT * 1000) / 1000, Math.round(S.spin * 1000) / 1000, S.brake ? 1 : 0],
    apply(a) { const [, x, v, sT, sp, bk] = a; S.x = x; S.v = v; S.sT = sT; if (sp !== undefined) S.spin = sp; S.brake = !!bk; while (S.bi < RL_BENDS.length && S.x > RL_BENDS[S.bi] + RL_BLEN) S.bi++; },
    ai(v) { const D = Math.max(0, v) / 10; plan = {D, xs: rlPath(D)}; },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => RL_DUR + .7,
  };
}
PLACE_GAMES.descente = {
  ghostRec: r => r.k,
  name: 'Le rallye des 3 châteaux', rule: 'Le rallye part des Tours de Saint-Laurent, passe devant le château de Montal et file vers Castelnau, tout le monde côte à côte. Attention aux trois virages en épingle : passe-les à 90 km/h maximum (lâche, ou appuie sur la pédale de frein), sinon c’est le tête-à-queue ; un virage parfait te relance. Glisse le doigt de bas en haut, encore et encore, le plus vite possible : chaque coup vers le haut, c’est un coup d’accélérateur. Si tu t’arrêtes, la voiture ralentit. Le plus loin en 30 secondes gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 20000, 0)), key: v => v,
  fmt: v => `${nf(v / 10, 0)} m`, sub: () => 'en 30 secondes',
  bot: () => {                                            // un bot : son rythme, et parfois il freine trop tard (tête-à-queue)
    const rate = 2.6 + R() * 2.9, late = RL_BENDS.map(() => R() < .22 ? .35 + R() * .5 : 0), dt = 1 / 30; let x = 0, v = 0, bi = 0, spin = -9; const bad = [];
    for (let t = 0; t < RL_DUR - RL_GO; t += dt) {
      while (bi < RL_BENDS.length && x > RL_BENDS[bi] + RL_BLEN) { if (!bad[bi]) v = Math.min(RL_VMAX, v + RL_PERF); bi++; }
      let boost = t - spin > RL_SPIN, brake = false;
      if (boost && bi < RL_BENDS.length) { if (x >= RL_BENDS[bi]) boost = false; else if (RL_BENDS[bi] - x < rlNeed(v) * (1 - late[bi]) + v * .12) { boost = false; brake = v > RL_VLIM * .97; } }
      if (boost) v = Math.min(RL_VMAX, v + RL_BOOST * rate * dt); if (brake) v = Math.max(0, v - RL_BRK * dt);
      v = Math.max(0, v - rlDrag(v) * dt); x += v * dt;
      if (bi < RL_BENDS.length && x >= RL_BENDS[bi] && !bad[bi] && v > RL_VLIM * RL_TOL) { bad[bi] = 1; v = 0; spin = t; }
    }
    return Math.round(x * 10);
  },
  sim: progSim(v => v, RL_DUR * 1000), dur: () => RL_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('car-simple')} ${s.wait ? '…' : nf((s.fin !== undefined ? s.fin : s.v || 0) / 10, 0) + ' m'}</span>`,
  scene: descenteScene,
};

// ================================================================ 9. LE COMPTOIR DU MAURY (la pinte glissée)
// Au Maury, on fait glisser sa pinte le long du comptoir : le plus près du bout gagne… mais si elle dépasse, elle tombe !
// Pose le doigt : la jauge de force monte et redescend. Lâche au bon moment. Trois pintes, tout le monde en même temps.
const GL_N = 4, GL_GO = 2, GL_WIN = 4.2, GL_SLIDE = 1.5, GL_GAP = 3, GL_PER = 1.5, GL_K = 1.12;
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
    ai(v, salt = 1) {                                          // répartir v entre les quatre pintes (parfois une qui tombe), puis lâcher la jauge au bon moment
      const r = seedR(cfg, 831 + salt), K = [...Array(GL_N).keys()]; v = Math.max(0, Math.min(GL_N * 100, Math.round(v)));
      let fall = K.map(() => r() < .2); const cap = () => fall.reduce((a, b) => a + (b ? 0 : 100), 0);
      while (cap() < v && fall.some(b => b)) fall[fall.indexOf(true)] = false;
      const idx = K.filter(i => !fall[i]), wts = idx.map(() => .5 + r()), ws = wts.reduce((a, b) => a + b, 0), p = K.map(() => 0);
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
  name: 'Le comptoir du Maury', rule: 'Au Café Maury, on fait glisser sa pinte le long du comptoir : le plus près du bout, le mieux… mais si elle dépasse, elle tombe et c’est zéro ! Pose le doigt : la jauge de force monte puis redescend. Lâche au bon moment (le trait « bord » sur la jauge, c’est la limite). Quatre pintes, tout le monde glisse en même temps sur le même comptoir. Le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, GL_N * 100, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'en quatre pintes',
  bot: c => { let v = 0; const sk = .82 + R() * .14; for (let k = 0; k < GL_N; k++) { const f = Math.min(1.1, sk * (.92 + R() * .16)); v += glPts(f); } return v; },
  sim: progSim(v => v, (glOpen(GL_N - 1) + GL_WIN + GL_SLIDE) * 1000), dur: () => (glOpen(GL_N - 1) + GL_WIN + GL_SLIDE + .8) * 1000,
  viz: s => `<span class="mv-txt">${ic('beer-stein')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: glissadeScene,
};
