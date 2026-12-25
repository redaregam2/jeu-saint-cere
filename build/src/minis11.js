// ================================================================ LES JEUX « TOUS SUR LE MÊME ÉCRAN » (à la Mario Party)
// Tout le monde joue en même temps, et chacun voit les autres à côté de lui, en direct : la corde à sauter dans la cour du collège,
// la course en sac à la fête, les fléchettes du Maury (une seule cible pour tous). Chaque téléphone joue SA partie, tirée de la même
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
  const skin = '#e9b48c', dk = shade(col, -.3);
  if (pose === 'fall') g.rotate(-.5 * Math.sin(Math.min(1, k) * Math.PI));
  if (pose === 'out') { g.translate(0, s * .55); }
  // les jambes
  const tuck = pose === 'jump' ? .55 : 0, sit = pose === 'out';
  for (const sd of [-1, 1]) {
    g.beginPath();
    if (sit) { g.moveTo(sd * s * .16, -s * .62); g.lineTo(sd * s * .5, -s * .48); g.lineTo(sd * s * .55, -s * .05); }
    else { g.moveTo(sd * s * .16, -s * .62); g.quadraticCurveTo(sd * s * (.22 + tuck * .3), -s * (.32 + tuck * .1), sd * s * (.14 + tuck * .1), -s * tuck * .3); }
    g.strokeStyle = '#2b3150'; g.lineWidth = s * .2; g.lineCap = 'round'; g.stroke();
    ell(g, sd * s * (sit ? .6 : .16 + tuck * .12), -s * (sit ? .03 : tuck * .3), s * .13, s * .07, '#f4f4f4');
  }
  // le corps
  rr(g, -s * .34, -s * 1.38, s * .68, s * .8, s * .2, col); rr(g, -s * .34, -s * .72, s * .68, s * .1, s * .04, dk);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(-s * .3, -s * 1.33, s * .12, s * .6);
  // les bras
  const up = pose === 'jump' || pose === 'cheer', wav = pose === 'cheer' ? Math.sin(k * 14) * .25 : 0;
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * .3, -s * 1.25); const ex = sd * s * (up ? .62 : .44), ey = up ? -s * (1.85 + wav * sd) : -s * .75; g.quadraticCurveTo(sd * s * .55, -s * (up ? 1.45 : 1.05), ex, ey); g.strokeStyle = col; g.lineWidth = s * .17; g.stroke(); circ(g, ex, ey, s * .1, skin); }
  // la tête
  face(g, n, 0, -s * 1.72, s * .38, Math.max(1.5, s * .07));
  if (pose === 'fall' || pose === 'out') for (let i = 0; i < 3; i++) { const a = k * 6 + i * 2.1; tx(g, '✦', Math.cos(a) * s * .45, -s * 2.2 + Math.sin(a) * s * .12, s * .3, '#ffe066', {st: false}); }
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
function cordeScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, rivals = [], shake = 0, myOrd = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const GY = () => H * .74, HX = () => [W * .07, W * .93], HY = () => GY() - H * .2;
  function judge(k, t) {
    const tau = P.T[k] - S.j;
    if (P.T[k] < S.stum) return;
    if (tau > .05 && tau < CD_AIR - .04) {
      S.cl++; S.combo++; S.best = Math.max(S.best, S.combo); const perf = Math.abs(tau - CD_AIR / 2) < .07;
      if (!S.ghost) { if (perf) { popTxt(W / 2, GY() - H * .2, 'Parfait !', MGOLD); L.snd('ding', 1.4 + Math.min(.6, S.combo * .03)); } else L.snd('tok', 1.1); if (S.combo > 0 && S.combo % 10 === 0) ban.show(`${S.combo} d’affilée !`, MGOLD, null, 1); }
    } else {
      S.hearts--; S.combo = 0; S.stum = P.T[k] + CD_STUM; S.hitT = P.T[k];
      if (!S.ghost) { shake = 1; L.snd('thump'); L.vib([50, 30, 50]); fx.burst(W / 2, GY(), 16, ['#ffffff', '#d9c9a8'], 160, .6, 300, 4); ban.show(S.hearts > 0 ? 'Fauché !' : 'Éliminé !', MBAD, S.hearts > 0 ? `encore ${S.hearts} cœur${S.hearts > 1 ? 's' : ''}` : `${S.cl} saut${S.cl > 1 ? 's' : ''}`, 1.1); this_.urgent = true; }
      if (S.hearts <= 0) { S.out = t; }
    }
  }
  let this_ = null;
  return {
    dur: CD_DUR + 1.5, hint: 'Touche l’écran pour sauter quand la corde passe sous tes pieds',
    init(w, h) { W = w; H = h; this_ = this; P = cordePlan(cfg.seed);
      { const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx; myOrd = CTX ? Math.max(0, CTX.list.findIndex(e => !e.rec && (e.q === q || (q && e.q.n === q.n)))) : 0; } S = {cl: 0, hearts: CD_LIVES, j: -9, qd: 0, stum: -1, k: 0, out: 0, combo: 0, best: 0, hitT: -9, ghost: !!this._ghost}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, cordeScene, cfg, W, H); },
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
      if (S.k >= P.T.length && t > P.T[P.T.length - 1] + .8) { if (!S.endShown && !S.ghost && !this.mode) { S.endShown = 1; ban.show('Fin de la récré !', MGOLD, `${S.cl} sauts`, 1.4); L.snd('whistle'); } if (t > P.T[P.T.length - 1] + 2.2) this.over = true; }
    },
    draw(g, t) {
      const dt = 1 / 60, gy = GY(), [xl, xr] = HX(), hy = HY(), th = cdTheta(P, t), amp = gy - hy;
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 8 * shake, (Math.random() - .5) * 6 * shake); shake = Math.max(0, shake - .05); }
      bgLayer(g, W, H, BG, 'cour', g => {
        g.fillStyle = vgrad(g, 0, H * .5, ['#6fb6ff', '#bfe3ff']); g.fillRect(0, 0, W, H * .5);
        // le collège : façade claire, volets bleus, le nom en grand
        g.fillStyle = '#efe2c8'; g.fillRect(0, H * .12, W, H * .4); g.fillStyle = '#c9b48f'; g.fillRect(0, H * .5, W, H * .02);
        g.fillStyle = '#b5573a'; g.beginPath(); g.moveTo(-10, H * .12); g.lineTo(W * .5, H * .05); g.lineTo(W + 10, H * .12); g.closePath(); g.fill();
        for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const x = W * (.1 + i * .19), y = H * (.2 + r * .14); rr(g, x - W * .055, y, W * .11, H * .08, 3, '#5b7fa8'); line(g, x, y, x, y + H * .08, '#e8eef6', 2); line(g, x - W * .055, y + H * .04, x + W * .055, y + H * .04, '#e8eef6', 2); rr(g, x - W * .085, y, W * .028, H * .08, 2, '#3e6aa8'); rr(g, x + W * .057, y, W * .028, H * .08, 2, '#3e6aa8'); }
        rr(g, W * .2, H * .135, W * .6, H * .045, 4, '#2d4f86'); txf(g, 'COLLÈGE JEAN LURÇAT', W / 2, H * .158, W * .042, '#fff', {w: 800, mw: W * .56});
        // le platane
        g.fillStyle = '#7a5a3a'; g.fillRect(W * .86, H * .3, W * .045, H * .25); for (const [cx, cy, cr] of [[.88, .25, .12], [.8, .3, .09], [.95, .31, .09], [.88, .34, .1]]) circ(g, W * cx, H * cy, W * cr, cr > .1 ? '#3f8a3c' : '#4c9c45');
        // la cour : bitume, marelle, lignes
        g.fillStyle = vgrad(g, H * .52, H, ['#8d8f96', '#6c6e76']); g.fillRect(0, H * .52, W, H * .48);
        for (let i = 0; i < 60; i++) circ(g, (i * 97 % 100) / 100 * W, H * (.53 + (i * 37 % 47) / 100), 1, 'rgba(255,255,255,.12)');
        g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; for (let i = 0; i < 5; i++) g.strokeRect(W * .06, H * (.9 - i * .035), W * .1, H * .035); txf(g, 'CIEL', W * .11, H * .73, W * .028, '#fff', {w: 800});
        line(g, W * .2, H * .97, W * .95, H * .93, 'rgba(255,230,120,.7)', 4);
      });
      // la corde derrière les enfants (quand elle repart vers le fond)
      const rope = (a, al, front) => {
        const dy = amp * Math.cos(a), depth = Math.sin(a); if ((depth > 0) !== front) return;
        const cy = hy + 2 * dy * .98; g.beginPath(); g.moveTo(xl, hy); g.quadraticCurveTo(W / 2, cy, xr, hy); g.strokeStyle = `rgba(250,236,200,${al})`; g.lineWidth = 4 + depth * 2; g.lineCap = 'round'; g.stroke();
      };
      for (const front of [false]) { rope(th - .32, .18, front); rope(th - .16, .35, front); rope(th, 1, front); }
      // les enfants : moi au milieu, les autres de chaque côté
      // tout le monde en rang sous la même corde, dans l'ordre de la partie (même rang sur tous les téléphones), tous de la même taille
      const lineup = rivals.filter(R => !R.rec).map(R => ({R, o: R.ord})); lineup.push({me: true, o: myOrd}); lineup.sort((a, b) => a.o - b.o);
      rivals.filter(R => R.rec).forEach(R => lineup.splice(lineup.findIndex(e => e.me) + 1, 0, {R}));
      const n = lineup.length, span = W * Math.min(.74, .2 * (n - 1)), gap = n > 1 ? span / (n - 1) : 0, xs = lineup.map((e, i) => W / 2 - span / 2 + i * gap);
      const myX = xs[lineup.findIndex(e => e.me)], sMe = Math.min(W * .1, H * .072, n > 1 ? gap * .44 : W), sR = sMe;
      const drawOne = (x, s, nm, col, st, isMe, alpha) => {
        const air = t - st.j, h = air >= 0 && air < CD_AIR ? Math.sin(Math.PI * air / CD_AIR) * H * .085 : 0, inStum = t < st.stum, outK = st.out ? t - st.out : 0;
        ell(g, x, gy + 2, s * .55 * (1 - h / (H * .2)), s * .14, 'rgba(0,0,0,.25)');
        const pose = st.out ? 'out' : inStum ? 'fall' : h > 0 ? 'jump' : 'stand';
        mpKid(g, x, gy - h, s, nm, col, pose, inStum ? (t - st.hitT) / CD_STUM : outK, alpha * (st.out ? .6 : 1));
        if (isMe && n > 1) {                                  // moi : une flèche « TOI » au-dessus de la tête
          const ay = gy - h - s * 2.55 - Math.sin(t * 5) * s * .08; g.beginPath(); g.moveTo(x, ay + s * .32); g.lineTo(x - s * .22, ay + s * .05); g.lineTo(x + s * .22, ay + s * .05); g.closePath(); g.fillStyle = MGOLD; g.fill();
          rr(g, x - s * .5, ay - s * .38, s, s * .44, s * .2, MGOLD, '#2a1a0c', 2); txf(g, 'TOI', x, ay - s * .16, s * .3, '#2a1a0c', {w: 900}); }
        if (!isMe) { const tw = Math.min(W * .2, s * 3.4); rr(g, x - tw / 2, gy + s * .35, tw, s * .5, s * .2, 'rgba(10,8,30,.55)'); txf(g, nm, x, gy + s * .6, s * .3, '#fff', {w: 700, mw: tw * .9}); for (let i = 0; i < CD_LIVES; i++) circ(g, x + (i - 1) * s * .32, gy + s * 1.02, s * .1, i < st.hearts ? '#ff5a6e' : 'rgba(255,255,255,.25)'); }
      };
      lineup.forEach((e, i) => { if (e.me) return; const R = e.R;
        let st;
        if (R.sc) st = R.sc.state();
        else if (R.a) { const a = R.a; st = {j: a[3], stum: a[4], hitT: a[4] - CD_STUM, hearts: a[2], out: a[5] ? (R.outT = R.outT || t) : 0, cl: a[1]}; }
        else st = {j: -9, stum: -1, hearts: CD_LIVES, out: 0, cl: 0};
        drawOne(xs[i], sR, R.n, R.col, st, false, R.rec ? .55 : 1);
      });
      drawOne(myX, sMe, me, mcol, S, true, 1);
      // la corde devant (quand elle arrive vers nous)
      rope(th - .32, .18, true); rope(th - .16, .35, true); rope(th, 1, true);
      // les deux surveillants qui la font tourner
      for (const [x, sd] of [[xl, 1], [xr, -1]]) {
        const s = Math.min(W * .1, H * .072) * 1.25, hx = x + sd * Math.cos(th) * s * .12, hyy = hy + Math.sin(th) * s * .12;
        g.save(); g.translate(x - sd * s * .55, gy);
        for (const lg of [-1, 1]) line(g, lg * s * .16, -s * .7, lg * s * .18, 0, '#283048', s * .22);
        rr(g, -s * .36, -s * 1.5, s * .72, s * .85, s * .2, sd > 0 ? '#e8584a' : '#2f9e6b');
        circ(g, 0, -s * 1.8, s * .32, '#e9b48c'); g.fillStyle = '#3a2a1c'; g.beginPath(); g.arc(0, -s * 1.9, s * .33, Math.PI, 0); g.fill();
        g.restore(); line(g, x - sd * s * .5, gy - s * 1.3, hx, hyy, sd > 0 ? '#e8584a' : '#2f9e6b', s * .17); circ(g, hx, hyy, s * .1, '#e9b48c');
      }
      // les premiers passages : un rond qui se resserre jusqu'au bon moment
      if (!this.mode && S.k < 4 && !S.out) { const tk = P.T[S.k], dtk = tk - t - CD_AIR / 2; if (dtk > -.05 && dtk < .9) { const rr2 = sMe * (1.2 + dtk * 2.2); g.beginPath(); g.ellipse(myX, gy, rr2, rr2 * .3, 0, 0, Math.PI * 2); g.strokeStyle = dtk < .08 ? MGOOD : 'rgba(255,255,255,.8)'; g.lineWidth = 3; g.stroke(); if (dtk < .1) txf(g, 'Saute !', myX, gy + sMe * 1.1, sMe * .55, MGOOD, {w: 800}); } }
      g.restore();
      // le panneau : cœurs, sauts, série
      rr(g, W * .04, H * .025, W * .3, H * .06, H * .03, 'rgba(10,8,30,.6)');
      for (let i = 0; i < CD_LIVES; i++) { const cx = W * (.1 + i * .08), cy = H * .055, hs = H * .016; g.fillStyle = i < S.hearts ? '#ff4d6a' : 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(cx, cy + hs); g.bezierCurveTo(cx - hs * 2, cy - hs * .2, cx - hs * .9, cy - hs * 1.6, cx, cy - hs * .5); g.bezierCurveTo(cx + hs * .9, cy - hs * 1.6, cx + hs * 2, cy - hs * .2, cx, cy + hs); g.fill(); }
      tx(g, String(S.cl), W * .88, H * .055, W * .085, MGOLD); txf(g, S.cl > 1 ? 'sauts' : 'saut', W * .88, H * .098, W * .03, '#fff', {w: 700});
      if (S.combo >= 3 && !S.out) txf(g, `série ×${S.combo}`, W * .88, H * .125, W * .032, '#ffb347', {w: 800});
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
// chaque saut va plus loin (série de « Parfait ! »). Trop tôt, en l'air : à l'atterrissage, patatras ! Le plus loin en 20 secondes.
const SC_DUR = 21.5, SC_GO = 1.8, SC_AIR = .36, SC_PERF = .13, SC_OKW = .3, SC_FALL = .75;
const scHop = (g, combo) => g < SC_PERF ? 1 + .1 * Math.min(6, combo) : g < SC_OKW ? .9 : .78;   // la longueur d'un saut selon l'attente au sol
function sacScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], camD = 0; const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const pos = (st, t) => st.ha >= 0 && t < st.ha + SC_AIR ? st.d + st.hd * clamp01((t - st.ha) / SC_AIR) : st.d;
  const hgt = (st, t) => st.ha >= 0 && t < st.ha + SC_AIR ? Math.sin(Math.PI * (t - st.ha) / SC_AIR) : 0;
  function hop(t, quiet) {
    const gwait = t - S.landT, perf = gwait < SC_PERF, ok = gwait < SC_OKW;
    S.combo = perf ? S.combo + 1 : ok ? S.combo : 0; S.hd = scHop(gwait, S.combo - (perf ? 1 : 0)); S.ha = t;
    if (!quiet) { L.snd('hop', 1 + Math.min(.5, S.combo * .05)); if (perf && S.combo > 1) popTxt(W * .3, H * .64, S.combo >= 6 ? 'À fond !' : 'Parfait !', MGOLD); else if (!ok && S.landT > SC_GO) popTxt(W * .3, H * .64, 'Trop lent', '#fff'); this_.urgent = true; }
  }
  let this_ = null;
  return {
    dur: SC_DUR + .3, hint: 'Touche à chaque fois que ton sac retombe : en rythme, tu vas plus loin',
    init(w, h) { W = w; H = h; this_ = this; S = {d: 0, ha: -1, hd: 0, landT: SC_GO, combo: 0, fault: 0, q: 0, stum: -1, ended: 0, go: 0}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, sacScene, cfg, W, H); camD = 0; },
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
      if (!S.go && t >= SC_GO) { S.go = 1; if (!this._ghost && !this.mode) { ban.show('Partez !', MGOOD, null, .8); L.snd('whistle'); } }
      if (S.ha >= 0 && t >= S.ha + SC_AIR && S.landT < S.ha + SC_AIR - 1e-9) {           // il retombe
        S.d += S.hd; S.landT = S.ha + SC_AIR; S.ha = -1;
        if (!this._ghost) { if (!this.mode) L.snd('thump', .8); fx.burst(W * .3, H * .84, 5, ['#d9c39a', '#b89c6c'], 60, .4, 200, 3); }
        if (S.fault) { S.fault = 0; S.q = 0; S.combo = 0; S.stum = S.landT + SC_FALL; S.landT = S.stum; if (!this._ghost && !this.mode) { ban.show('Patatras !', MBAD, 'trop tôt, en l’air', .9); L.snd('boing'); L.vib([40, 30, 40]); this.urgent = true; } }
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
        if (!this._ghost && !this.mode) { ban.show('Terminé !', MGOLD, `${nf(S.d, 1)} m`, 1.3); L.snd('whistle'); }
      }
    },
    draw(g, t) {
      const dt = 1 / 60, myD = this.mode === 'tv' ? S.d : pos(S, t);
      camD += ((myD - 2.2) - camD) * Math.min(1, dt * 6); const ppm = W / 8.5, X = d => W * .3 + (d - camD - 2.2) * ppm;
      // le ciel, les collines et les tours de Saint-Laurent au loin (parallaxe)
      g.fillStyle = vgrad(g, 0, H * .45, ['#5fb0ff', '#d6efff']); g.fillRect(0, 0, W, H * .45);
      const par = (k, w) => ((-camD * ppm * k) % w + w) % w;
      g.fillStyle = '#8cc58a'; g.beginPath(); g.moveTo(0, H * .42); for (let x = 0; x <= W; x += 8) g.lineTo(x, H * (.34 + .03 * Math.sin((x + par(.08, W * 3)) / W * 5))); g.lineTo(W, H * .45); g.lineTo(0, H * .45); g.fill();
      { const tx0 = W * .72 - par(.08, W * 3) * 0; for (const [ox, hh, ww] of [[0, .12, .05], [.08, .1, .04]]) { const x = tx0 + ox * W; g.fillStyle = '#b9a07c'; g.fillRect(x, H * (.36 - hh), W * ww, H * hh); for (let i = 0; i < 4; i++) g.fillRect(x + i * W * ww / 3.5, H * (.35 - hh), W * ww / 7, H * .012); } }
      // les maisons et les fanions de la fête
      const o2 = par(.35, W * 1.2);
      for (let i = -1; i < 6; i++) { const x = i * W * .24 - o2 + W * .3; rr(g, x, H * .3, W * .2, H * .14, 2, ['#efe2c8', '#f3d9b0', '#e8d4c0'][((i % 3) + 3) % 3]); g.fillStyle = '#b5573a'; g.beginPath(); g.moveTo(x - 4, H * .3); g.lineTo(x + W * .1, H * .25); g.lineTo(x + W * .2 + 4, H * .3); g.fill(); rr(g, x + W * .04, H * .34, W * .04, H * .04, 2, '#5b7fa8'); rr(g, x + W * .12, H * .34, W * .04, H * .04, 2, '#5b7fa8'); }
      g.strokeStyle = '#7a6a5a'; g.lineWidth = 1.5; g.beginPath(); for (let x = -o2 % (W * .3); x < W + W * .3; x += W * .3) { g.moveTo(x, H * .26); g.quadraticCurveTo(x + W * .15, H * .3, x + W * .3, H * .26); } g.stroke();
      for (let x = -(o2 % (W * .3)), i = 0; x < W + W * .3; x += W * .05, i++) { const k = ((x + (o2 % (W * .3))) % (W * .3)) / (W * .3), y = H * .26 + Math.sin(k * Math.PI) * H * .04; g.fillStyle = ['#e8584a', '#ffd23f', '#3ba7ff', '#4cc26a'][i % 4]; g.beginPath(); g.moveTo(x - 5, y); g.lineTo(x + 5, y); g.lineTo(x, y + 11); g.fill(); }
      // le public derrière la barrière
      const o3 = par(.7, W * .5);
      for (let i = 0; i < 26; i++) { const x = i * W * .06 - (o3 % (W * .06)) - W * .06, bob = Math.sin(t * 6 + i * 1.7) * 2; circ(g, x, H * .405 + bob, W * .022, ['#f0c9a0', '#c98f68', '#e7b58f'][i % 3]); rr(g, x - W * .025, H * .42 + bob, W * .05, H * .05, 6, ['#e8584a', '#3ba7ff', '#ffd23f', '#9b6bff', '#4cc26a'][i % 5]); }
      rr(g, 0, H * .445, W, H * .02, 0, '#f4f4f0'); for (let x = -(o3 % (W * .1)); x < W; x += W * .1) rr(g, x, H * .43, 4, H * .04, 1, '#d0d0c8');
      // la piste : herbe, couloirs, marques de distance, la ligne de départ
      const n = 1 + rivals.length, y0 = H * .47, y1 = H * .93, rowY = i => lerp(y0 + (y1 - y0) * .18, y1 - (y1 - y0) * .1, n === 1 ? 1 : i / (n - 1)), rowS = i => lerp(.68, 1, n === 1 ? 1 : i / (n - 1));
      g.fillStyle = vgrad(g, y0, y1, ['#4f9e47', '#3d8a3a']); g.fillRect(0, y0, W, y1 - y0 + H * .1);
      for (let x = -((camD * ppm * 1) % (W * .14)); x < W; x += W * .14) { g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, y0, W * .07, y1 - y0 + H * .1); }
      for (let i = 0; i <= n; i++) { const y = i === n ? y1 + H * .02 : rowY(i) - (y1 - y0) / Math.max(2, n) * .5; line(g, 0, y, W, y, 'rgba(255,255,255,.35)', 2); }
      for (let m = 0; m <= 80; m += 5) { const x = X(m); if (x < -40 || x > W + 40) continue; line(g, x, y0 + 4, x, y1 + H * .02, m === 0 ? '#ffffff' : 'rgba(255,255,255,.4)', m === 0 ? 5 : 2); if (m) { rr(g, x - W * .055, y0 - H * .005, W * .11, H * .035, 4, '#fff8e6', '#7a5a3a', 1.5); txf(g, `${m} m`, x, y0 + H * .012, W * .032, '#3a2a1a', {w: 800}); } }
      if (X(0) > -60) { const x = X(0); rr(g, x - 3, H * .3, 6, H * .17, 2, '#7a5a3a'); rr(g, x - W * .2, H * .29, W * .4, H * .04, 4, '#e8584a'); txf(g, 'COURSE EN SAC', x, H * .31, W * .036, '#fff', {w: 800}); }
      // les coureurs (du fond vers l'avant) ; moi devant
      const sackKid = (x, y, s, nm, col, st, isMe, alpha) => {
        const h = hgt(st, t), stumK = t < st.stum ? 1 - (st.stum - t) / SC_FALL : -1, sq = h > 0 ? 1 + h * .08 : (t - st.landT < .1 && t > st.landT ? .86 : 1);
        ell(g, x, y + 2, s * .6 * (1 - h * .35), s * .15, 'rgba(0,0,0,.25)');
        g.save(); g.globalAlpha = alpha; g.translate(x, y - h * s * 1.1); if (stumK >= 0) g.rotate(-1.2 * Math.sin(Math.min(1, stumK * 1.6) * Math.PI / 2) * (1 - Math.max(0, stumK - .7) / .3)); g.scale(1 / sq, sq);
        // le sac de jute
        g.beginPath(); g.moveTo(-s * .52, -s * 1.15); g.quadraticCurveTo(-s * .62, -s * .3, -s * .42, 0); g.lineTo(s * .42, 0); g.quadraticCurveTo(s * .62, -s * .3, s * .52, -s * 1.15); g.closePath();
        g.fillStyle = vgrad(g, -s * 1.15, 0, ['#d8b77a', '#b8925a']); g.fill(); g.strokeStyle = '#8a6a3a'; g.lineWidth = 1.5; g.stroke();
        for (let i = 1; i < 5; i++) line(g, -s * .5, -s * i * .23, s * .5, -s * i * .23, 'rgba(120,90,40,.25)', 1);
        txf(g, 'MAURY', 0, -s * .55, s * .26, '#7a3a1a', {w: 800});
        // le haut du corps qui dépasse, les mains qui tiennent le sac
        rr(g, -s * .32, -s * 1.55, s * .64, s * .48, s * .16, col);
        for (const sd of [-1, 1]) circ(g, sd * s * .5, -s * 1.13, s * .11, '#e9b48c');
        face(g, nm, 0, -s * 1.85, s * .36, Math.max(1.5, s * .07));
        g.restore();
        if (!isMe) { const tw = Math.min(W * .22, s * 3); rr(g, x - tw / 2, y + s * .15, tw, s * .42, s * .2, 'rgba(10,8,30,.5)'); txf(g, nm, x, y + s * .36, s * .27, '#fff', {w: 700, mw: tw * .92}); }
        if (st.combo >= 3 && t > st.stum) txf(g, '×' + st.combo, x + s * .7, y - s * 2.1 - h * s, s * .38, '#ffb347', {w: 900});
      };
      const all = rivals.map((R, i) => {
        let st;
        if (R.sc) st = R.sc.state();
        else if (R.a) { const a = R.a; st = {d: a[1] / 100, ha: a[2], hd: a[3] / 100, stum: a[4], combo: a[5], landT: a[6]}; }
        else st = {d: 0, ha: -1, hd: 0, stum: -1, combo: 0, landT: 0};
        return {R, st, d: pos(st, t)};
      });
      const order = all.slice().sort((a, b) => b.d - a.d);
      all.forEach((e, i) => { const row = i, x = X(e.d), s = W * .105 * rowS(row); if (x > -s * 2 && x < W + s * 2) sackKid(x, rowY(row), s, e.R.n, e.R.col, e.st, false, e.R.rec ? .55 : 1); else { const right = x > W, ex = right ? W - 16 : 16, ey = rowY(row) - s; rr(g, ex - 14, ey - 10, 28, 20, 8, e.R.col); txf(g, right ? '›' : '‹', ex, ey + 1, 16, '#fff', {w: 900}); txf(g, (right ? '+' : '−') + nf(Math.abs(e.d - myD), 0) + ' m', ex + (right ? -40 : 40), ey, W * .03, '#fff', {w: 800}); } });
      sackKid(X(myD), rowY(n - 1) + (n > 1 ? H * .015 : 0), W * .125, me, mcol, S, true, 1);
      // en haut : ma place, ma distance ; le décompte au départ
      const rank = 1 + order.filter(e => e.d > myD + 1e-6).length;
      if (n > 1) { rr(g, W * .04, H * .025, W * .2, H * .065, H * .03, rank === 1 ? '#ffd23f' : rank === 2 ? '#dfe6f2' : rank === 3 ? '#e0a36a' : 'rgba(10,8,30,.6)'); tx(g, mpRank(rank), W * .14, H * .058, W * .06, rank <= 3 ? MINK : '#fff', {st: false}); }
      tx(g, nf(myD, 1) + ' m', W * .82, H * .058, W * .075, MGOLD);
      if (t < SC_GO) { const k = SC_GO - t, nn = Math.ceil(k / (SC_GO / 3)); tx(g, String(Math.min(3, nn)), W / 2, H * .22, W * .2 * (1 + (k % (SC_GO / 3)) * .4), '#fff'); }
      // le rythme : un anneau sous mes pieds tant que c'est le bon moment pour retaper
      if (!this.mode && S.ha < 0 && t >= SC_GO && !S.ended && t > S.stum) { const gw = t - S.landT; if (gw < SC_PERF) { const k = gw / SC_PERF; g.beginPath(); g.ellipse(X(myD), rowY(n - 1) + H * .015, W * .1 * (1 - k * .4), W * .025 * (1 - k * .4), 0, 0, Math.PI * 2); g.strokeStyle = MGOOD; g.lineWidth = 3; g.stroke(); } }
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
  name: 'La course en sac', rule: 'C’est la fête au jardin public : tout le monde dans son sac, sur la même ligne ! Touche pour sauter. Retouche dès que tu retombes : en rythme, tes sauts vont de plus en plus loin (une série de « Parfait ! »). Si tu tapes trop tôt, encore en l’air : patatras à l’atterrissage ! Le plus loin en 20 secondes gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9000, 0)), key: v => v,
  fmt: v => nf(v / 100, 1) + ' m', sub: () => 'en 20 secondes',
  bot: () => { let d = 0, t = SC_GO, combo = 0; const skill = .45 + R() * .45; while (t < SC_DUR - SC_AIR) { const perf = R() < skill, gw = perf ? .04 + R() * .07 : .15 + R() * .2; if (R() < .04) { t += SC_FALL; combo = 0; continue; } combo = perf ? combo + 1 : gw < SC_OKW ? combo : 0; d += scHop(gw, combo - (perf ? 1 : 0)); t += gw + SC_AIR; } return Math.round(d * 100); },
  sim: progSim(v => Math.round(v / 100), SC_DUR * 1000), dur: () => SC_DUR * 1000,
  viz: s => { const n = s.fin !== undefined ? s.fin / 100 : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / 60 * 88).toFixed(1)}%">${ic('person-simple-run')}</i></span><span class="mv-txt">${s.wait ? '…' : nf(n) + ' m'}</span>`; },
  scene: sacScene,
};

// ================================================================ 3. LES FLÉCHETTES DU MAURY : une seule cible pour tout le monde
// Six fléchettes. Une ligne balaie la cible de gauche à droite : touche pour la bloquer ; puis une deuxième, de haut en bas :
// la fléchette part au croisement. Les fléchettes de tout le monde se plantent dans la MÊME cible, en direct, à leurs couleurs.
const FL_N = 6, FL_DUR = 34, FL_AUTO = 2.8, FL_FLY = .32, FL_WAIT = .75;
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
function flechettesScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, rivals = [], shake = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const BC = () => [W / 2, H * .43], BR = () => Math.min(W * .38, H * .23);
  const sw = (axis, tt) => { const p = P[S.i]; return axis === 'x' ? flSweep(p.px, p.fx, tt) : flSweep(p.py, p.fy, tt); };
  function lock(t, val) {
    if (S.ph === 'x') { S.lx = val !== undefined ? val : sw('x', t - S.phT); S.ph = 'y'; S.phT = t; if (!this_.mode) L.snd('tick'); }
    else if (S.ph === 'y') { S.ly = val !== undefined ? val : sw('y', t - S.phT); S.ph = 'fly'; S.phT = t; if (!this_.mode) L.snd('swish'); this_.urgent = true; }
  }
  function land(t) {
    const sc = flScore(S.lx, S.ly); S.darts.push([S.lx, S.ly, sc.pts]); S.tot += sc.pts; S.ph = 'wait'; S.phT = t;
    if (!S.ghost) {
      const [cx, cy] = BC(), R0 = BR(), x = cx + S.lx * R0, y = cy + S.ly * R0;
      if (!this_.mode) { L.snd('thump'); L.vib(25); }
      const txt = sc.pts === 50 ? 'DANS LE MILLE !' : sc.pts === 25 ? 'Bull !' : sc.mult === 3 ? `Triple ${sc.base} !` : sc.mult === 2 ? `Double ${sc.base} !` : sc.pts === 0 ? 'À côté…' : String(sc.pts);
      if (sc.pts >= 25 || sc.mult === 3) { ban.show(txt, MGOLD, `+${sc.pts}`, 1.1); fx.burst(x, y, 26, ['#ffd84d', '#ffffff', mcol], 220, .8, 200, 4); if (!this_.mode) L.snd(sc.pts >= 50 ? 'fanfare' : 'ding', 1.3); shake = .8; }
      else popTxt(x, y - 18, sc.pts ? `+${sc.pts}` : 'raté', sc.pts ? '#fff' : MBAD);
      this_.urgent = true;
    }
  }
  let this_ = null;
  return {
    dur: FL_DUR, hint: 'Touche pour bloquer la ligne qui balaie la cible, deux fois',
    init(w, h) { W = w; H = h; this_ = this; P = flPlan(cfg.seed); S = {i: 0, ph: 'wait', phT: .2, lx: 0, ly: 0, darts: [], tot: 0, end: 0, ghost: !!this._ghost}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, flechettesScene, cfg, W, H); },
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
      if (S.ph === 'wait' && t - S.phT >= (S.darts.length ? FL_WAIT : .8)) { if (S.darts.length >= FL_N) { S.end = t; if (!S.ghost && !this.mode) { ban.show('Six fléchettes !', MGOLD, `${S.tot} points`, 1.4); L.snd('cheer'); } } else { if (S.darts.length) S.i = S.darts.length; S.ph = 'x'; S.phT = t; } }
      else if ((S.ph === 'x' || S.ph === 'y') && this.mode === 'ai' && plan) { const p = plan[S.i]; if (t - S.phT >= p.w[S.ph === 'x' ? 0 : 1]) lock(t, S.ph === 'x' ? p.x : p.y); }
      else if ((S.ph === 'x' || S.ph === 'y') && t - S.phT >= FL_AUTO) lock(t);   // personne ne tape : la main part toute seule
      if (S.ph === 'fly' && t - S.phT >= FL_FLY) land(t);
      if (t >= FL_DUR - .05 && !S.end) S.end = t;
    },
    draw(g, t) {
      const dt = 1 / 60, [cx, cy] = BC(), R0 = BR();
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 7 * shake, (Math.random() - .5) * 5 * shake); shake = Math.max(0, shake - .05); }
      bgLayer(g, W, H, BG, 'dart', g => {
        // l'arrière-salle : lambris, l'enseigne, le tableau des scores à la craie
        g.fillStyle = vgrad(g, 0, H, ['#4a2c1a', '#2a170d']); g.fillRect(0, 0, W, H);
        for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.12)' : 'rgba(255,255,255,.03)'; g.fillRect(W * i / 16, H * .7, W / 16, H * .3); }
        rr(g, 0, H * .69, W, H * .015, 0, '#8a5a32');
        g.save(); g.shadowColor = '#ff9a2e'; g.shadowBlur = 18; txf(g, 'Café Maury', W / 2, H * .085, W * .075, '#ffe2b0', {w: 800}); g.restore();
        const gl = g.createRadialGradient(cx, cy, R0 * .5, cx, cy, R0 * 2); gl.addColorStop(0, 'rgba(255,214,140,.3)'); gl.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gl; g.fillRect(0, 0, W, H);
        // la cible : le dos en liège, les secteurs noirs et crème, les anneaux rouges et verts, les numéros
        circ(g, cx, cy + 4, R0 * 1.28, 'rgba(0,0,0,.35)'); circ(g, cx, cy, R0 * 1.26, '#1d1d1d'); circ(g, cx, cy, R0 * 1.22, '#262626');
        for (let i = 0; i < 20; i++) {
          const a0 = -Math.PI / 2 + (i - .5) * Math.PI / 10, a1 = a0 + Math.PI / 10, dark = i % 2 === 0;
          const seg = (r0, r1, col) => { g.beginPath(); g.arc(cx, cy, R0 * r1, a0, a1); g.arc(cx, cy, R0 * r0, a1, a0, true); g.closePath(); g.fillStyle = col; g.fill(); };
          seg(FL_RING.outer, FL_RING.t0, dark ? '#1f1f1f' : '#efe3c4'); seg(FL_RING.t0, FL_RING.t1, dark ? '#c8302a' : '#2a8a4a'); seg(FL_RING.t1, FL_RING.d0, dark ? '#1f1f1f' : '#efe3c4'); seg(FL_RING.d0, FL_RING.d1, dark ? '#c8302a' : '#2a8a4a');
          const am = -Math.PI / 2 + i * Math.PI / 10; tx(g, String(FL_ORD[i]), cx + Math.cos(am) * R0 * 1.12, cy + Math.sin(am) * R0 * 1.12, R0 * .12, '#f4f4f4', {st: false});
        }
        g.strokeStyle = '#b8b8b8'; g.lineWidth = 1; for (const rr2 of [FL_RING.outer, FL_RING.t0, FL_RING.t1, FL_RING.d0, FL_RING.d1]) { g.beginPath(); g.arc(cx, cy, R0 * rr2, 0, Math.PI * 2); g.stroke(); }
        for (let i = 0; i < 20; i++) { const a = -Math.PI / 2 + (i - .5) * Math.PI / 10; line(g, cx + Math.cos(a) * R0 * FL_RING.outer, cy + Math.sin(a) * R0 * FL_RING.outer, cx + Math.cos(a) * R0, cy + Math.sin(a) * R0, 'rgba(190,190,190,.7)', 1); }
        circ(g, cx, cy, R0 * FL_RING.outer, '#2a8a4a'); circ(g, cx, cy, R0 * FL_RING.bull, '#c8302a');
      });
      // les fléchettes plantées : celles des autres à leurs couleurs, puis les miennes (plus grosses)
      const dart = (x, y, col, s, alpha) => { g.globalAlpha = alpha; const px = cx + x * R0, py = cy + y * R0; line(g, px, py, px + s * 1.6, py + s * 2.2, '#cfcfcf', s * .35); g.fillStyle = col; g.beginPath(); g.moveTo(px + s * 1.4, py + s * 1.9); g.lineTo(px + s * 2.6, py + s * 2.1); g.lineTo(px + s * 1.9, py + s * 3); g.closePath(); g.fill(); circ(g, px, py, s * .35, '#333'); g.globalAlpha = 1; };
      const boards = rivals.map(R => {
        let darts = [], tot = 0;
        if (R.sc) { const st = R.sc.state(); darts = st.darts; tot = st.tot; }
        else if (R.a) { const a = R.a; tot = a[1]; for (let i = 0; i < a[2]; i++) darts.push([a[4 + i * 2] / 1000, a[5 + i * 2] / 1000]); }
        return {R, darts, tot};
      });
      boards.forEach(b => b.darts.forEach((d, i) => dart(d[0], d[1], b.R.col, W * .016, i >= b.darts.length - 2 ? .95 : .6)));
      S.darts.forEach((d, i) => dart(d[0], d[1], mcol, W * .024, 1));
      // la ligne qui balaie, puis la croix ; la fléchette en vol
      if (!this.mode && !S.end && (S.ph === 'x' || S.ph === 'y')) {
        const tt = t - S.phT, xv = S.ph === 'x' ? sw('x', tt) : S.lx, yv = S.ph === 'y' ? sw('y', tt) : null, px = cx + xv * R0;
        g.save(); g.shadowColor = '#fff'; g.shadowBlur = 10; line(g, px, cy - R0 * 1.25, px, cy + R0 * 1.25, S.ph === 'x' ? '#ffffff' : 'rgba(255,255,255,.55)', S.ph === 'x' ? 3 : 2);
        if (yv !== null) { const py = cy + yv * R0; line(g, cx - R0 * 1.25, py, cx + R0 * 1.25, py, '#ffffff', 3); circ(g, px, py, 6, MGOLD); } g.restore();
        const left = FL_AUTO - tt; if (left < 1) { g.globalAlpha = .7; txf(g, `${Math.ceil(left * 10) / 10}`, cx + R0 * 1.15, cy + R0 * 1.3, W * .03, '#fff', {w: 700}); g.globalAlpha = 1; }
      }
      if (S.ph === 'fly' && !S.ghost) { const k = clamp01((t - S.phT) / FL_FLY), x0 = W / 2, y0 = H * .95, px = cx + S.lx * R0, py = cy + S.ly * R0, x = lerp(x0, px, easeOut(k)), y = lerp(y0, py, easeOut(k)) - Math.sin(k * Math.PI) * H * .05, s = W * .024 * (2.2 - 1.2 * k); dart((x - cx) / R0, (y - cy) / R0, mcol, s, 1); }
      g.restore();
      // le tableau à la craie : tout le monde, classé
      const rows = [{n: me, col: mcol, tot: S.tot, k: S.darts.length, me: true}, ...boards.map(b => ({n: b.R.n, col: b.R.col, tot: b.tot, k: b.darts.length}))].sort((a, b) => b.tot - a.tot);
      const bx = W * .05, by = H * .73, bw = W * .9, rh = Math.min(H * .034, H * .22 / rows.length);
      rr(g, bx - 6, by - 8, bw + 12, rh * rows.length + 16, 8, '#22302a', '#7a5a3a', 4);
      rows.forEach((r2, i) => { const y = by + i * rh + rh / 2; circ(g, bx + 12, y, rh * .3, r2.col); txf(g, `${i + 1}. ${r2.n}${r2.me ? ' (toi)' : ''}`, bx + 26, y, rh * .55, r2.me ? '#ffe9a8' : '#e8f0ea', {w: r2.me ? 800 : 600, a: 'left', mw: bw * .5}); for (let j = 0; j < FL_N; j++) circ(g, bx + bw * .62 + j * rh * .5, y, rh * .14, j < r2.k ? '#e8f0ea' : 'rgba(232,240,234,.2)'); txf(g, String(r2.tot), bx + bw - 6, y, rh * .62, r2.me ? '#ffe9a8' : '#e8f0ea', {w: 800, a: 'right'}); });
      // mes fléchettes qui restent, mon total
      for (let j = 0; j < FL_N; j++) { const used = j < S.darts.length + (S.ph === 'fly' ? 1 : 0); dart(((W * (.06 + j * .065)) - cx) / R0, ((H * .935) - cy) / R0, used ? 'rgba(255,255,255,.2)' : mcol, W * .016, used ? .35 : 1); }
      tx(g, String(S.tot), W * .86, H * .955, W * .075, MGOLD);
      fx.draw(g); ban.draw(g, W, H * .17, dt, W * .08); drawPops(g, dt);
    },
    value: () => S.tot,
    live: () => S.tot, scoreTxt: () => `${ic('target')} ${S.tot} pts`,
    endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, S.tot, S.darts.length, ['wait', 'x', 'y', 'fly'].indexOf(S.ph), ...S.darts.flatMap(d => [Math.round(d[0] * 1000), Math.round(d[1] * 1000)])],
    apply(a) { const [, tot, nd, ph] = a; S.tot = tot; const was = S.darts.length; S.darts = []; for (let i = 0; i < nd; i++) S.darts.push([a[4 + i * 2] / 1000, a[5 + i * 2] / 1000, 0]); S.ph = ['wait', 'x', 'y', 'fly'][ph] || 'wait'; if (nd > was && nd) { const d = S.darts[nd - 1], sc = flScore(d[0], d[1]); if (sc.pts >= 25 || sc.mult === 3) ban.show(sc.pts >= 50 ? 'Dans le mille !' : sc.mult === 3 ? `Triple ${sc.base} !` : 'Bull !', MGOLD, null, .8); } },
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
  name: 'Les fléchettes du Maury', rule: 'Dans l’arrière-salle du Maury, tout le monde lance sur la même cible, en même temps ! Six fléchettes chacun. Une ligne balaie la cible de gauche à droite : touche pour la bloquer. Puis une deuxième, de haut en bas : touche encore, et la fléchette part au croisement. Anneau extérieur : double ; anneau du milieu : triple ; le centre : 25, et 50 dans le mille. Le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 360, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en six fléchettes',
  bot: () => { const sk = .14 + R() * .22; let tot = 0; for (let i = 0; i < FL_N; i++) { const a = R() * 6.283, e = Math.sqrt(-2 * Math.log(1 - R() * .999)) * sk; tot += flScore(Math.sin(a) * e, -.6 + Math.cos(a) * e).pts; } return tot; },
  sim: progSim(v => v, 20000), dur: () => 20000,
  viz: s => `<span class="mv-txt">${ic('target')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: flechettesScene,
};
