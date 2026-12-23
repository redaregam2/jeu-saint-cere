// ================================================================ 2. LA PISCINE : « 1, 2, 3… Moussette ! »
// Garde le doigt appuyé pour nager. Moussette, au bout du bassin, compte dos tourné… et se retourne d'un coup :
// si tu bouges encore, coup de sifflet, retour au mur. Nage le plus de mètres possible en 20 secondes.
const MS_DUR = 20, MS_LEN = 25, MS_VMAX = 7, MS_GRACE = .16;
function moussettePlan(seed) {
  const r = mulberry(seed), cyc = [];
  let t = .7;                                       // au début elle regarde (le temps de comprendre)
  cyc.push({ph: 'watch', t0: 0, d: t});
  while (t < MS_DUR + 4) {
    const fast = cyc.length > 3 && r() < .28, say = fast ? .85 + r() * .4 : 1.3 + r() * 1.6, watch = 1.1 + r() * 1.1;
    cyc.push({ph: 'say', t0: t, d: say}); t += say;
    cyc.push({ph: 'watch', t0: t, d: watch}); t += watch;
  }
  return cyc;
}
const msAt = (cyc, t) => { let c = cyc[0]; for (const x of cyc) { if (x.t0 <= t) c = x; else break; } return c; };
function moussetteScene(cfg, q) {
  let W, H, cyc, S, fx, ban, plan = null, wake = []; const Lo = mkLoud(), BG = {};
  const col = pcol(q);
  const Y0 = () => H * .25, Y1 = () => H * .93;
  const swY = () => { const k = S.p / MS_LEN; return S.L % 2 === 0 ? lerp(Y1() - H * .07, Y0() + H * .05, k) : lerp(Y0() + H * .07, Y1() - H * .05, k); };
  const total = () => S.L * MS_LEN + S.p;
  function caught(t) {
    S.caught++; S.back = .65; S.p0 = S.p; S.vel = 0; S.needUp = true; S.lastC = t;
    ban.show('VU !', MBAD, 'retour au mur'); Lo.snd('whistle', 1.3); Lo.vib([60, 40, 60]); fx.burst(W / 2, swY(), 14, ['#ffffff', '#bfe9ff'], 120, .6, 0, 4);
  }
  function phys(dt, t) {
    if (S.back > 0) { S.back -= dt; S.p = S.p0 * easeIO(Math.max(0, S.back) / .65); S.vel = 0; return; }
    const on = S.hold && !S.needUp, k = 1 - Math.exp(-dt / (on ? .12 : .09));
    S.vel += ((on ? MS_VMAX : 0) - S.vel) * k; if (S.vel < .02) S.vel = 0;
    S.p += S.vel * dt; S.ph += S.vel * dt * 1.15;
    if (S.vel > 1 && Math.random() < dt * 14) wake.push({x: W / 2 + (Math.random() - .5) * W * .06, y: swY() + (S.L % 2 ? -1 : 1) * H * .03, t: 0});
    if (S.p >= MS_LEN) { S.p -= MS_LEN; S.L++; popTxt(W / 2, swY() + (S.L % 2 ? 40 : -40), 'Longueur !', MGOLD); Lo.snd('ding', 2); fx.burst(W / 2, S.L % 2 ? Y0() : Y1(), 18, ['#ffffff', '#9fdcff'], 150, .6, 0, 4); }
  }
  function drawMoussette(g, t) {
    const c = msAt(cyc, t), x = W * .36, y = H * .105, s = W * .095;
    // la chaise haute du maître-nageur
    line(g, x - s * 1.1, y + s * 1.6, x - s * .7, y + s * .2, '#e9eef5', 4); line(g, x + s * 1.1, y + s * 1.6, x + s * .7, y + s * .2, '#e9eef5', 4);
    for (const k of [.6, 1.1]) line(g, x - s * (1.1 - (1.6 - k) * .25), y + s * k, x + s * (1.1 - (1.6 - k) * .25), y + s * k, '#e9eef5', 3);
    rr(g, x - s * .8, y + s * .05, s * 1.6, s * .3, 5, '#d7263d');
    // de dos ou de face (la tête tourne en 0,15 s)
    let face = c.ph === 'watch';
    const since = t - c.t0, turn = since < .15 ? since / .15 : 1, sx = Math.abs(Math.cos((1 - turn) * Math.PI / 2 * (face ? 1 : 1)));
    ell(g, x, y + s * .1, s * .62, s * .42, '#d7263d');                                   // le t-shirt rouge
    g.save(); g.translate(x, y - s * .38); g.scale(Math.max(.15, turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1), 1);
    if (turn < .5) face = !face;
    circ(g, 0, 0, s * .45, '#f1c7a5');
    if (face) {
      g.beginPath(); g.arc(0, -s * .05, s * .46, Math.PI * 1.05, Math.PI * 1.95); g.fillStyle = '#3a2a22'; g.fill();
      rr(g, -s * .34, -s * .06, s * .3, s * .14, 4, '#111'); rr(g, s * .04, -s * .06, s * .3, s * .14, 4, '#111'); line(g, -s * .04, -s * .02, s * .04, -s * .02, '#111', 2);
      g.beginPath(); g.arc(0, s * .17, s * .14, .15 * Math.PI, .85 * Math.PI); g.strokeStyle = '#7a3b2e'; g.lineWidth = 2; g.stroke();
      circ(g, s * .18, s * .3, s * .07, '#ffd23f');                                            // le sifflet
    } else { circ(g, 0, -s * .03, s * .45, '#3a2a22'); ell(g, 0, s * .22, s * .3, s * .16, '#3a2a22'); }
    g.restore();
    rr(g, x - W * .11, y + s * 1.72, W * .22, W * .07, 10, '#d7263d'); txf(g, 'Moussette', x, y + s * 1.72 + W * .035, W * .042, '#fff', {w: 700});
    // la bulle : « 1, 2, 3, Mous… sette ! »
    if (c.ph === 'say' || since < .7) {
      const say = c.ph === 'say', k = say ? since / c.d : 1;
      const txt = !say ? 'Moussette !' : k < .25 ? '1…' : k < .5 ? '1, 2…' : k < .72 ? '1, 2, 3…' : 'Mous…';
      const bx = Math.min(W * .78, x + s * 3.1), by = y - s * .35, warn = say && k >= .72;
      g.font = `400 ${W * .062}px "Titan One"`; const tw = g.measureText(txt).width + 28;
      rr(g, bx - tw / 2, by - 23, tw, 46, 20, !say ? '#ffd23f' : warn ? '#ffe1d6' : '#ffffff', MINK, 3);
      g.beginPath(); g.moveTo(bx - tw / 2 + 10, by + 6); g.lineTo(bx - tw / 2 - 12, by + 16); g.lineTo(bx - tw / 2 + 18, by + 14); g.fillStyle = !say ? '#ffd23f' : warn ? '#ffe1d6' : '#ffffff'; g.fill();
      tx(g, txt, bx, by + 1, W * .062, warn || !say ? '#d7263d' : MINK, {st: false});
    }
  }
  function drawPool(g, t) {
    const y0 = Y0(), y1 = Y1(), px = W * .06, pw = W * .88;
    bgLayer(g, W, H, BG, 'pool', g => {
      g.fillStyle = vgrad(g, 0, H, ['#e8e2d4', '#d9d1bf']); g.fillRect(0, 0, W, H);           // les plages carrelées
      g.strokeStyle = '#c9c0ab'; g.lineWidth = 1; for (let x = 0; x < W; x += 22) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 0; y < H; y += 22) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      rr(g, px - 6, y0 - 6, pw + 12, y1 - y0 + 12, 10, '#f4f7fb');
      g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
      g.fillStyle = vgrad(g, y0, y1, ['#1a8fd0', '#28b3e6', '#1e9fd9']); g.fillRect(px, y0, pw, y1 - y0);
      g.strokeStyle = '#ffffff1c'; g.lineWidth = 1; for (let x = px; x < px + pw; x += 18) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0; y < y1; y += 18) { g.beginPath(); g.moveTo(px, y); g.lineTo(px + pw, y); g.stroke(); }
      rr(g, W / 2 - 4, y0 + H * .06, 8, y1 - y0 - H * .12, 4, '#0b3f66'); rr(g, W / 2 - 18, y0 + H * .06, 36, 7, 3, '#0b3f66'); rr(g, W / 2 - 18, y1 - H * .06 - 7, 36, 7, 3, '#0b3f66');
      g.restore();
    });
    g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
    // les reflets du soleil qui dansent au fond
    g.strokeStyle = '#ffffff30'; g.lineWidth = 2;
    for (let i = 0; i < 7; i++) { g.beginPath(); for (let x = px; x <= px + pw; x += 8) { const y = y0 + (i + .5) * (y1 - y0) / 7 + Math.sin(x * .045 + t * 1.6 + i * 1.7) * 7 + Math.sin(x * .021 - t * 1.1 + i) * 5; x === px ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    // les lignes d'eau (bouées rouges et blanches)
    bgLayer(g, W, H, BG, 'ropes', g => { for (const lx of [W * .34, W * .66]) for (let y = y0 + 6, i = 0; y < y1; y += 11, i++) circ(g, lx, y, 4.6, (y < y0 + (y1 - y0) * .2 || y > y1 - (y1 - y0) * .2) ? (i % 2 ? '#e02b3a' : '#ffffff') : (i % 3 ? '#1450b8' : '#ffffff')); });
    // le canard du couloir d'à côté
    const dx = W * .2 + Math.sin(t * .7) * W * .04, dy = y0 + (y1 - y0) * (.55 + Math.sin(t * .4) * .05);
    ell(g, dx, dy + 6, 14, 5, '#0005'); ell(g, dx, dy, 13, 9, '#ffd23f'); circ(g, dx + 8, dy - 7, 6.5, '#ffd23f'); ell(g, dx + 15, dy - 6, 4, 2.2, '#ff8a1e'); circ(g, dx + 9, dy - 9, 1.4, MINK);
    for (const w of wake) { w.t += 1 / 60; const k = w.t / .9; if (k < 1) { g.globalAlpha = .5 * (1 - k); g.beginPath(); g.ellipse(w.x, w.y, 6 + k * 18, 3 + k * 6, 0, 0, Math.PI * 2); g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.stroke(); g.globalAlpha = 1; } }
    wake = wake.filter(w => w.t < .9);
    g.restore();
    // les fanions du dos (à 5 m des murs)
    for (const fy of [y0 + (y1 - y0) * .2, y1 - (y1 - y0) * .2]) { line(g, px - 4, fy, px + pw + 4, fy, '#ffffff99', 1); for (let i = 0; i < 14; i++) { const x = px + (i + .5) * pw / 14; g.beginPath(); g.moveTo(x - 6, fy); g.lineTo(x + 6, fy); g.lineTo(x, fy + 10); g.closePath(); g.fillStyle = ['#e02b3a', '#ffffff', '#1450b8'][i % 3]; g.fill(); } }
  }
  function drawSwimmer(g, t) {
    const x = W / 2, y = swY(), up = S.L % 2 === 0 ? -1 : 1, s = W * .068, sw = S.vel > .4;
    g.save(); g.translate(x, y); if (up > 0) g.rotate(Math.PI);
    if (sw) for (let i = 0; i < 3; i++) circ(g, (Math.random() - .5) * s * .8, s * 1.9 + Math.random() * s * .4, s * .18, '#ffffffaa');
    ell(g, 0, s * .95, s * .5, s * 1.05, shade(col, -.35) + 'cc');                              // le corps sous l'eau
    const a = S.ph * 2.2;
    for (const sd of [-1, 1]) {                                                                  // les bras qui moulinent
      const ph = Math.sin(a + (sd > 0 ? Math.PI : 0)), ext = sw ? ph : -.2;
      line(g, sd * s * .55, s * .3, sd * s * (.6 + .15 * Math.abs(ext)), s * .3 - ext * s * 1.1, '#f1c7a5', s * .28);
    }
    ell(g, 0, s * .32, s * .62, s * .32, shade(col, -.2));
    circ(g, 0, -s * .12, s * .42, col); g.fillStyle = '#ffffff55'; g.beginPath(); g.arc(-s * .1, -s * .25, s * .16, 0, Math.PI * 2); g.fill();   // le bonnet de bain
    rr(g, -s * .38, -s * .28, s * .76, s * .12, 3, '#22232b'); circ(g, -s * .2, -s * .22, s * .1, '#7fd3ff'); circ(g, s * .2, -s * .22, s * .1, '#7fd3ff');
    g.restore();
  }
  return {
    dur: MS_DUR, hint: 'Appuie pour nager · lâche quand Moussette se retourne !',
    init(w, h) { W = w; H = h; cyc = moussettePlan(cfg.seed); S = {L: 0, p: 0, vel: 0, hold: false, needUp: false, back: 0, p0: 0, caught: 0, ph: 0, lastC: -9}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down() { if (this.mode) return; S.hold = true; if (!S.needUp) SND.stroke(); },
    up() { if (this.mode) return; S.hold = false; S.needUp = false; },
    step(dt, t) {
      fx.step(dt); Lo.quiet = !!this.mode;
      if (this.mode === 'ai' && plan) {                              // un bot : il nage quand elle compte, s'arrête à « Mous… »
        const c = msAt(cyc, t), want = total() < plan.dist - .55;
        S.hold = want && c.ph === 'say' && t - c.t0 > plan.react && t < c.t0 + c.d * .72 - plan.margin; S.needUp = false;
      }
      phys(dt, t);
      if (this.mode === 'tv') return;
      const c = msAt(cyc, t);
      if (c.ph === 'watch' && t - c.t0 > MS_GRACE && S.vel > .5 && S.back <= 0) caught(t);
    },
    draw(g, t) {
      const dt = 1 / 60;
      drawPool(g, t); drawSwimmer(g, t); drawMoussette(g, t);
      if (t - S.lastC < .5) { g.fillStyle = `rgba(224,43,58,${.35 * (1 - (t - S.lastC) / .5)})`; g.fillRect(0, 0, W, H); }
      const c = msAt(cyc, t);
      if (c.ph === 'watch' && S.vel > .5 && S.back <= 0 && t - c.t0 < MS_GRACE) tx(g, 'STOP !', W / 2, swY() - (S.L % 2 ? -50 : 50), W * .08, MBAD, {sw: 5});
      tx(g, `${nf(total())} m`, W * .86, H * .965, W * .055, '#fff', {sw: 4});
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .14); drawPops(g, dt);
    },
    value: () => Math.round(total() * 100), live: () => Math.round(total()),
    scoreTxt: () => `${ic('person-simple-swim')} ${nf(total())} m`, endTxt: v => `${nf(v / 100)} mètres`,
    snap: t => [t, S.L, S.p, S.vel, S.hold && !S.needUp ? 1 : 0, S.caught, S.back],
    apply(a) {
      const [, L, p, vel, hold, cn, back] = a;
      if (cn > S.caught) { S.caught = cn; S.lastC = a[0]; ban.show('VU !', MBAD, 'retour au mur'); fx.burst(W / 2, swY(), 14, ['#ffffff', '#bfe9ff'], 120, .6, 0, 4); }
      if (L > S.L) popTxt(W / 2, H / 2, 'Longueur !', MGOLD);
      S.L = L; S.vel = vel; S.hold = !!hold; S.needUp = false; S.back = back > 0 ? 0 : 0; S.p = p;
    },
    ai(v, salt = 1) { const r = seedR(cfg, 53 + salt); plan = {dist: v / 100, react: .22 + r() * .15, margin: .02 + r() * .12}; },
  };
}
PLACE_GAMES.moussette = {
  name: '1, 2, 3… Moussette !', rule: 'Appuie pour nager, lâche pour t’arrêter. Moussette compte dos tourné… et se retourne d’un coup : si tu bouges encore, coup de sifflet et retour au mur ! Nage le plus loin possible en 20 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 20000, 0)), key: v => v,
  fmt: v => nf(v / 100) + ' m', sub: v => Math.floor(v / 2500) ? Math.floor(v / 2500) + ' longueur' + (Math.floor(v / 2500) > 1 ? 's' : '') + ' + ' + nf(v % 2500 / 100) + ' m' : 'dans la 1re longueur',
  bot: c => {                                             // le bot nage vraiment contre la vraie Moussette (même partie), avec ses réflexes
    const cyc = moussettePlan(c.seed), react = .2 + R() * .3, late = R();
    let L = 0, p = 0, vel = 0, back = 0;
    const margins = cyc.map(() => R() < .14 + late * .1 ? -.12 - R() * .1 : .03 + R() * .3);
    for (let i = 0, t = 0, dt = 1 / 30; t < MS_DUR; i++, t += dt) {
      let ci = 0; for (let j = 0; j < cyc.length; j++) if (cyc[j].t0 <= t) ci = j;
      const cc = cyc[ci];
      if (back > 0) { back -= dt; if (back <= 0) p = 0; vel = 0; continue; }
      const hold = cc.ph === 'say' && t - cc.t0 > react && t < cc.t0 + cc.d * .72 - margins[ci];
      vel += ((hold ? MS_VMAX : 0) - vel) * (1 - Math.exp(-dt / (hold ? .12 : .09))); p += vel * dt;
      if (p >= MS_LEN) { p -= MS_LEN; L++; }
      if (cc.ph === 'watch' && t - cc.t0 > MS_GRACE && vel > .5) { back = .65; vel = 0; }
    }
    return Math.round((L * MS_LEN + p) * 100);
  },
  sim: progSim(v => Math.round(v / 100), MS_DUR * 1000), dur: () => MS_DUR * 1000,
  viz: s => { const n = s.fin !== undefined ? s.fin / 100 : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / 90 * 88).toFixed(1)}%">${ic('person-simple-swim')}</i></span><span class="mv-txt">${s.wait ? '…' : nf(n) + ' m'}</span>`; },
  scene: moussetteScene,
};

// ================================================================ 3. LE TENNIS : « L'échange »
// La balle arrive à gauche ou à droite : touche ce côté de l'écran au moment où elle entre dans le rond.
// Pile dans le temps : 2 points, sinon 1. Ça accélère à chaque échange ; une faute et on reprend au service.
const TN_DUR = 25, TN_WIN = .17, TN_PERF = .06;
const tnFly = k => Math.max(.5, 1.15 * Math.pow(.94, k));      // durée du trajet vers moi, au k-ième échange
function tennisSides(seed) { const r = mulberry(seed), out = []; let last = 0; for (let i = 0; i < 200; i++) { let s = r() < .5 ? -1 : 1; if (i > 1 && s === last && r() < .35) s = -s; out.push(s); last = s; } return out; }
// le déroulé d'une partie selon les décisions (pour les bots) : renvoie points et meilleur échange
function tennisRun(sides, decide) {
  let t = .75, k = 0, i = 0, pts = 0, best = 0, hits = 0;        // t : départ de la balle vers moi (comme dans la scène)
  while (t < TN_DUR) {
    const T = tnFly(k), arr = t + T;
    if (arr + TN_WIN > TN_DUR) break;
    const d = decide(i, k, hits);
    if (d === 'miss') { t = arr + TN_WIN + 1.35; k = 0; if (t - .75 > TN_DUR - 1.2) break; }
    else { pts += d === 'perf' ? 2 : 1; hits++; k++; best = Math.max(best, k); t = arr + (d === 'perf' ? 0 : .09) + T * .75; }
    i++;
  }
  return {pts, best, hits};
}
function tennisScene(cfg, q) {
  let W, H, sides, S, fx, ban, plan = null; const Lo = mkLoud(), BG = {};
  const col = pcol(q);
  // le court en perspective : y = 0 (fond) .. 1 (devant) ; x = -1..1
  const PY = v => H * (.2 + .72 * v), PW = v => W * (.27 + .43 * v);
  const P = (x, v) => [W / 2 + x * PW(v), PY(v)];
  const myV = .9, opV = .03, HX = .45, BZ = .1;
  function serve(t) { S.ball = {t0: t + .75, T: tnFly(0), side: sides[S.i % sides.length], dir: 1, from: (Math.random() - .5) * .4}; S.k = 0; }
  function resolve(t, kind) {
    const b = S.ball;
    if (kind === 'miss') {
      S.res = -1; S.k = 0; Lo.snd('quizKo'); Lo.vib(70);
      ban.show(S.why || 'Faute !', MBAD, null, .9);
      S.ball = null; S.wait = t + 1.1; S.i++;
    } else {
      const p = kind === 'perf' ? 2 : 1; S.pts += p; S.k++; S.best = Math.max(S.best, S.k); S.hits++;
      const [hx, hy0] = P(b.side * HX, myV), hy = hy0 - BZ * H;
      popTxt(hx, hy - 50, kind === 'perf' ? 'Parfait ! +2' : '+1', kind === 'perf' ? MGOLD : MGOOD); Lo.snd('tok', kind === 'perf' ? 1.3 : 1); Lo.vib(kind === 'perf' ? 25 : 12);
      fx.burst(hx, hy - 20, 8, ['#f4e04d', '#ffffff'], 140, .4, 200, 3);
      S.swing = {t, side: b.side};
      const T = tnFly(S.k - 1) * .75;
      S.ball = {t0: t, T, side: (Math.random() - .5) * .8, dir: -1, from: b.side * HX}; S.i++;
      S.next = t + T;
    }
  }
  return {
    dur: TN_DUR, hint: 'Touche le côté de la balle quand elle entre dans le rond',
    init(w, h) { W = w; H = h; sides = tennisSides(cfg.seed); S = {pts: 0, k: 0, best: 0, hits: 0, i: 0, ball: null, wait: 0, next: 0, swing: null, opSwing: -9, why: ''}; fx = mkFx(); ban = mkBanner(); pops.length = 0; serve(0); },
    down(x, y, t) {
      if (this.mode) return;
      const b = S.ball; if (!b || b.dir !== 1) return;
      const arr = b.t0 + b.T, d = t - arr, side = x < W / 2 ? -1 : 1;
      if (t < b.t0 + b.T * .55) return;                     // la balle n'a pas encore rebondi : on ne compte pas
      if (d < -TN_WIN) { S.why = 'Trop tôt !'; S.swing = {t, side}; return resolve(t, 'miss'); }
      if (side !== b.side) { S.why = 'Mauvais côté !'; S.swing = {t, side}; return resolve(t, 'miss'); }
      resolve(t, Math.abs(d) <= TN_PERF ? 'perf' : 'good');
    },
    step(dt, t) {
      fx.step(dt); Lo.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const b = S.ball;
      if (!b) { if (t >= S.wait && t < TN_DUR - 1.2) serve(t - .5); return; }
      if (b.dir === -1 && t >= S.next) {                     // l'adversaire renvoie (toujours)
        S.opSwing = t; Lo.snd('tok', .7);
        S.ball = {t0: t, T: tnFly(S.k), side: sides[S.i % sides.length], dir: 1, from: b.side};
      } else if (b.dir === 1) {
        const arr = b.t0 + b.T;
        if (this.mode === 'ai' && plan) {
          let d = S.pts >= plan.P0 ? 'miss' : plan.dec[S.hits + S.misses] || 'miss'; if (d === 'perf' && S.pts + 2 > plan.P0) d = 'good';
          if (d !== 'miss' && t >= arr + (d === 'perf' ? 0 : .09)) resolve(t, d);
          else if (d === 'miss' && t > arr + TN_WIN) { S.misses++; S.why = 'Raté !'; resolve(t, 'miss'); }
          return;
        }
        if (t > arr + TN_WIN) { S.why = 'Raté !'; resolve(t, 'miss'); }
      }
    },
    draw(g, t) {
      const dt = 1 / 60;
      bgLayer(g, W, H, BG, 'court', g => {
      // le fond : grillage vert, projecteurs, ciel
      g.fillStyle = vgrad(g, 0, H * .22, ['#7cc6ef', '#c9ecff']); g.fillRect(0, 0, W, H * .22);
      for (let i = 0; i < 7; i++) circ(g, (i + .5) * W / 7 + Math.sin(i * 3) * 10, H * (.12 + (i % 3) * .02), W * .09, i % 2 ? '#3e8e4a' : '#4f9d55');
      g.fillStyle = '#1f5f3a'; g.fillRect(0, H * .1, W, H * .12);
      g.strokeStyle = '#ffffff22'; g.lineWidth = 1; for (let x = -H; x < W + H; x += 10) { g.beginPath(); g.moveTo(x, H * .1); g.lineTo(x + H * .12, H * .22); g.stroke(); g.beginPath(); g.moveTo(x + H * .12, H * .1); g.lineTo(x, H * .22); g.stroke(); }
      rr(g, W * .32, H * .125, W * .36, H * .05, 6, '#0f3d26', '#ffffff55', 1.5); txf(g, 'TENNIS CLUB', W / 2, H * .151, W * .045, '#fff', {w: 700});
      // la terre battue
      g.fillStyle = vgrad(g, H * .2, H, ['#c4602e', '#d9723a']); g.fillRect(0, H * .2, W, H * .8);
      g.fillStyle = '#ffffff0c'; for (let i = 0; i < 40; i++) { const v = (i * 37 % 100) / 100, x = ((i * 61) % 100) / 100; ell(g, x * W, PY(v), 18 + v * 30, 3 + v * 4, '#b55426'); }
      g.strokeStyle = '#f7efe6'; g.lineWidth = 2.5;
      const quad = (x0, x1, v0, v1) => { const a = P(x0, v0), b = P(x1, v0), c = P(x1, v1), d = P(x0, v1); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.stroke(); };
      quad(-1, 1, 0, 1); quad(-.78, .78, 0, 1);
      g.beginPath(); g.moveTo(...P(-.78, .26)); g.lineTo(...P(.78, .26)); g.moveTo(...P(-.78, .74)); g.lineTo(...P(.78, .74)); g.moveTo(...P(0, .26)); g.lineTo(...P(0, .74)); g.stroke();
      // le filet
      const [nlx, ny] = P(-1.08, .5), [nrx] = P(1.08, .5), nh = H * .06;
      g.fillStyle = '#00000035'; g.fillRect(nlx, ny - 2, nrx - nlx, 6);
      g.strokeStyle = '#2a2a2acc'; g.lineWidth = 1; for (let x = nlx; x < nrx; x += 5) { g.beginPath(); g.moveTo(x, ny - nh); g.lineTo(x, ny); g.stroke(); } for (let y = ny - nh; y < ny; y += 5) { g.beginPath(); g.moveTo(nlx, y); g.lineTo(nrx, y); g.stroke(); }
      rr(g, nlx, ny - nh - 3, nrx - nlx, 5, 2, '#ffffff'); line(g, nlx, ny - nh - 4, nlx, ny + 2, '#2b2b33', 4); line(g, nrx, ny - nh - 4, nrx, ny + 2, '#2b2b33', 4);
      });
      const b = S.ball;
      // l'adversaire (au fond)
      const opX = b ? (b.dir === 1 ? b.from : lerp(b.from, b.side, clamp01((t - b.t0) / b.T))) * .9 : 0;
      const [ox, oy] = P(opX, opV); const os = W * .06, osw = t - S.opSwing < .25;
      ell(g, ox, oy + os * .2, os * .7, os * .2, '#0004'); rr(g, ox - os * .35, oy - os * 1.4, os * .7, os * 1.1, os * .3, '#f4f4f4'); circ(g, ox, oy - os * 1.65, os * .32, '#e0b089');
      line(g, ox + os * .3, oy - os * .9, ox + os * (osw ? .2 : .9), oy - os * (osw ? 1.6 : 1.2), '#6b4a2b', 3); ell(g, ox + os * (osw ? .2 : 1), oy - os * (osw ? 1.8 : 1.35), os * .3, os * .22, '#2a62d4');
      // la balle
      let bx = 0, bv = 0, bz = 0;
      if (b) {
        const k = clamp01((t - b.t0) / b.T), x0 = b.dir === 1 ? b.from * .9 : b.from, x1 = b.dir === 1 ? b.side * HX : b.side * .9;
        const v0 = b.dir === 1 ? opV + .02 : myV, v1 = b.dir === 1 ? myV : opV + .02, bounce = .62;
        bx = lerp(x0, x1, k); bv = lerp(v0, v1, k);
        bz = b.dir === 1 ? (k < bounce ? Math.sin(k / bounce * Math.PI) * .22 + (1 - k / bounce) * .05 : Math.sin((k - bounce) / (1 - bounce) * Math.PI * .5) * BZ) : Math.sin(k * Math.PI) * .25 + (1 - k) * BZ;
        if (b.dir === 1 && t >= b.t0 + b.T * bounce && !b.bounced) { b.bounced = 1; Lo.snd('bounce'); }
        if (b.dir === 1 && t > b.t0 + b.T) { const over = t - b.t0 - b.T; bv = myV + over * .3; bz = BZ - over * .3; }
      }
      // le rond où frapper (et son compte à rebours)
      if (b && b.dir === 1) {
        const [hx, hy0] = P(b.side * HX, myV), hy = hy0 - BZ * H + H * .05, arr = b.t0 + b.T, rem = arr - t, R0 = W * .085;
        const ok = Math.abs(rem) <= TN_WIN, rad = R0 * (1 + Math.max(0, rem) * 1.4);
        g.beginPath(); g.ellipse(hx, hy - H * .05, R0, R0 * .55, 0, 0, Math.PI * 2); g.strokeStyle = ok ? '#ffffff' : '#ffffff66'; g.lineWidth = ok ? 4 : 2; g.stroke();
        if (rem > -TN_WIN) { g.beginPath(); g.ellipse(hx, hy - H * .05, rad, rad * .55, 0, 0, Math.PI * 2); g.strokeStyle = ok ? MGOLD : '#ffffff99'; g.lineWidth = 2.5; g.stroke(); }
        g.fillStyle = b.side < 0 ? '#ffffff16' : '#ffffff00'; g.fillRect(0, H * .55, W / 2, H * .45); g.fillStyle = b.side > 0 ? '#ffffff16' : '#ffffff00'; g.fillRect(W / 2, H * .55, W / 2, H * .45);
      }
      if (b) {
        const [x, y] = P(bx, bv), r = W * (.012 + .022 * bv);
        ell(g, x, y, r * 1.1, r * .4, '#0005');
        circ(g, x, y - bz * H, r, '#e7f24a'); g.beginPath(); g.arc(x - r * .3, y - bz * H, r * .8, -.9, .9); g.strokeStyle = '#ffffffcc'; g.lineWidth = 1.2; g.stroke();
      }
      // moi, de dos, en bas
      const myX = b && b.dir === 1 ? b.side * .35 * clamp01((t - b.t0) / b.T * 1.3) : S.swing ? S.swing.side * .35 : 0;
      const [mx, my] = P(myX * .75, .99), ms = W * .12, sw = S.swing && t - S.swing.t < .3 ? (t - S.swing.t) / .3 : -1;
      ell(g, mx, my, ms * .6, ms * .16, '#0005');
      line(g, mx - ms * .18, my - ms * .1, mx - ms * .2, my - ms * .6, '#e0b089', ms * .16); line(g, mx + ms * .18, my - ms * .1, mx + ms * .2, my - ms * .6, '#e0b089', ms * .16);
      rr(g, mx - ms * .3, my - ms * .75, ms * .6, ms * .25, ms * .1, '#ffffff');
      rr(g, mx - ms * .36, my - ms * 1.35, ms * .72, ms * .66, ms * .25, col);
      circ(g, mx, my - ms * 1.55, ms * .25, '#5a3a22');
      const rs = S.swing ? S.swing.side : (b && b.dir === 1 ? b.side : 1), ang = sw >= 0 ? lerp(1.9, -.6, easeOut(sw)) : 1.3;
      const ax = mx + rs * ms * .36, ay = my - ms * 1.15, ex = ax + rs * Math.cos(ang) * ms * .9, ey = ay - Math.sin(ang) * ms * .7;
      line(g, ax, ay, ex, ey, '#e0b089', ms * .13); line(g, ex, ey, ex + rs * Math.cos(ang) * ms * .35, ey - Math.sin(ang) * ms * .3, '#6b4a2b', 3);
      g.beginPath(); g.ellipse(ex + rs * Math.cos(ang) * ms * .62, ey - Math.sin(ang) * ms * .55, ms * .26, ms * .18, ang * rs, 0, Math.PI * 2); g.fillStyle = '#2a62d4aa'; g.fill(); g.strokeStyle = '#1b2763'; g.lineWidth = 3; g.stroke();
      if (S.k >= 3) tx(g, `Échange : ${S.k}`, W / 2, H * .26, W * .05, '#fff', {sw: 4});
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.pts * 100 + Math.min(99, S.best), live: () => S.pts,
    scoreTxt: () => `${ic('tennis-ball')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => { const b = S.ball; return [t, S.pts, S.k, S.best, b ? b.t0 : -1, b ? b.T : 0, b ? b.side : 0, b ? b.dir : 0, b ? b.from : 0, S.swing ? S.swing.t : -1, S.swing ? S.swing.side : 0, S.opSwing, S.res === -1 ? 1 : 0]; },
    apply(a) {
      const [, pts, k, best, bt0, bT, side, dir, from, swt, sws, ops] = a;
      if (pts > S.pts) { const d = pts - S.pts; popTxt(W / 2, H * .7, d === 2 ? 'Parfait ! +2' : '+1', d === 2 ? MGOLD : MGOOD); }
      if (k < S.k && k === 0) ban.show('Faute !', MBAD, null, .9);
      S.pts = pts; S.k = k; S.best = best; S.opSwing = ops;
      S.ball = bt0 >= 0 ? {t0: bt0, T: bT, side, dir, from, bounced: S.ball && S.ball.t0 === bt0 ? S.ball.bounced : 0} : null;
      S.swing = swt >= 0 ? {t: swt, side: sws} : null;
    },
    ai(v, salt = 1) {                                          // un bot : des échanges de m coups, puis une faute ; des « parfaits » pour finir pile à son score
      const P0 = Math.floor(v / 100), r = seedR(cfg, 71 + salt);
      let pick = {m: 0, hits: 0};
      for (let m = 1; m < 40; m++) { const run = tennisRun(sides, (i, k) => k >= m ? 'miss' : 'good'); if (run.hits <= P0 && run.hits > pick.hits) pick = {m, hits: run.hits}; }
      let perf = Math.max(0, P0 - pick.hits); const dec = [];
      let k = 0; for (let i = 0; i < 200; i++) { if (pick.m === 0 || k >= pick.m) { dec.push('miss'); k = 0; } else { const pf = perf > 0 && r() < .6; if (pf) perf--; dec.push(pf ? 'perf' : 'good'); k++; } }
      for (let i = 0; perf > 0 && i < 200; i++) if (dec[i] === 'good') { dec[i] = 'perf'; perf--; }
      plan = {dec, P0}; S.misses = 0;
    },
  };
}
PLACE_GAMES.tennis = {
  name: 'L’échange', rule: 'La balle arrive à gauche ou à droite : touche ce côté de l’écran quand elle entre dans le rond. Pile dans le temps : 2 points, sinon 1. Ça accélère à chaque échange ; trop tôt, trop tard ou mauvais côté : faute ! 25 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 99999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => 'meilleur échange : ' + v % 100,
  bot: c => { const sk = .8 + R() * .14, run = tennisRun(tennisSides(c.seed), (i, k) => R() < sk - k * .012 ? (R() < .35 ? 'perf' : 'good') : 'miss'); return run.pts * 100 + Math.min(99, run.best); },
  sim: progSim(v => Math.floor(v / 100), TN_DUR * 1000), dur: () => TN_DUR * 1000,
  viz: s => lanePts(ic('tennis-ball'), { ...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined }, 40), scene: tennisScene,
};
