// ================================================================ 7. LE STADE : « La transformation »
// 5 pénalités de rugby, de plus en plus loin et de plus en plus de côté, avec du vent.
// Glisse le ballon vers les poteaux : la longueur du geste = la force, la direction = la visée.
const TF_N = 5, TF_FLY = 1.15, TF_AIM = 6, TF_RUN = .16;
function transfoPlan(seed) { const r = mulberry(seed); return [...Array(TF_N)].map((_, i) => ({off: i === 0 ? 0 : (r() < .5 ? -1 : 1) * (.08 + r() * .16 + i * .02), dist: .2 + i * .17 + r() * .06, wind: i === 0 ? 0 : Math.round((r() * 2 - 1) * (1 + i * .5) * 10) / 10})); }
// ---- un vrai ballon de rugby : ovale à bouts pointus, quatre panneaux, coutures, bandes aux couleurs du joueur
function drawRugbyBall(g, x, y, s, rot, col, tumble = 1) {
  const w = s * .62;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, tumble);
  const shape = () => { g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(w * 1.32, -s * .62, w * 1.32, s * .62, 0, s); g.bezierCurveTo(-w * 1.32, s * .62, -w * 1.32, -s * .62, 0, -s); g.closePath(); };
  shape(); const gr = g.createLinearGradient(-w, -s, w, s); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, '#eeeae2'); gr.addColorStop(1, '#bdb6aa'); g.fillStyle = gr; g.fill();
  g.save(); shape(); g.clip();
  for (const [yy, c] of [[-.62, col], [-.5, '#1d2a6b'], [.5, '#1d2a6b'], [.62, col]]) { g.fillStyle = c; g.fillRect(-w * 1.5, s * yy - s * .05, w * 3, s * .09); }
  g.strokeStyle = 'rgba(90,80,70,.55)'; g.lineWidth = Math.max(1, s * .035);
  g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(w * .45, -s * .5, w * .45, s * .5, 0, s); g.stroke();
  g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(-w * .55, -s * .5, -w * .55, s * .5, 0, s); g.stroke();
  if (s > 8) { g.strokeStyle = 'rgba(70,60,50,.7)'; g.lineWidth = Math.max(1, s * .03); for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(w * .08, i * s * .07); g.lineTo(w * .3, i * s * .07); g.stroke(); } }
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-w * .38, -s * .25, w * .14, s * .32, -.15, 0, Math.PI * 2); g.fill();
  g.restore();
  shape(); g.strokeStyle = 'rgba(80,70,60,.6)'; g.lineWidth = 1; g.stroke();
  g.restore();
}
// le buteur, vu de dos : il prend son élan et frappe (k : 0 = attend, 0…1 = la frappe)
function drawKicker(g, x, y, s, col, k, name) {
  const skin = '#e3ad86', skinD = '#c98d66', P = (a, b) => [x + a * s, y - b * s];
  const swing = k > 0 ? Math.sin(Math.min(1, k) * Math.PI) : 0, lean = k > 0 ? Math.min(1, k * 2) * .08 : 0;
  ell(g, x, y + 2, s * .25, s * .05, 'rgba(0,0,0,.3)');
  // la jambe d'appui (gauche), puis la jambe qui frappe (droite) : elle part en arrière puis balaie vers le ballon
  tnLimb(g, ...P(-.07 + lean, .5), ...P(-.1, .26), s * .09, s * .075, skin); tnLimb(g, ...P(-.1, .26), ...P(-.09, .05), s * .075, s * .055, skinD);
  rr(g, ...P(-.15, .14), s * .11, s * .1, 3, col); ell(g, ...P(-.09, .02), s * .065, s * .03, '#1b1b1b');
  const kx = .1 + swing * .18, ky = .26 + swing * .08, fx = .12 + swing * .3, fy = .06 + swing * .28;
  tnLimb(g, ...P(.07 + lean, .5), ...P(kx, ky), s * .09, s * .075, skin); tnLimb(g, ...P(kx, ky), ...P(fx, fy), s * .075, s * .055, skinD);
  ell(g, ...P(fx + .02, fy - .03), s * .065, s * .03, '#1b1b1b');
  // le short, le maillot (rayé), les bras pour l'équilibre
  rr(g, ...P(-.16 + lean, .6), s * .32, s * .14, 5, '#f6f6f3');
  g.save(); const [tx0, ty0] = P(lean, .78); g.translate(tx0, ty0);
  rr(g, -s * .18, 0, s * .36, s * .3, 8, col); g.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i < 3; i++) g.fillRect(-s * .18, s * (.05 + i * .09), s * .36, s * .035);
  txf(g, '10', 0, s * .14, s * .14, '#fff', {w: 800}); g.restore();
  tnLimb(g, ...P(-.16 + lean, .74), ...P(-.32 - swing * .1, .55 + swing * .15), s * .075, s * .06, skin);
  tnLimb(g, ...P(.16 + lean, .74), ...P(.28, .5 - swing * .05), s * .075, s * .06, skin);
  circ(g, ...P(lean, .86), s * .085, skin); g.beginPath(); g.arc(...P(lean, .87), s * .088, Math.PI * .9, Math.PI * 2.1); g.fillStyle = '#3b2a20'; g.fill();
}
function transfoScene(cfg, q) {
  let W, H, kicks, S, fx, ban, start = null, plan = null; const L = mkLoud(), BG = {};
  const col = pcol(q);
  const K = () => kicks[Math.min(TF_N - 1, S.i)];
  const postX = k => W / 2 - k.off * W * .9, postS = k => 1.25 - k.dist * .75, gap = k => W * .15 * postS(k);
  const BALL = () => [W / 2, H * .86];
  function kick(t, dx, dy) {
    const k = K(), p = -dy / (H * .38), need = .55 + k.dist * .5;
    const lat = dx * 1.05 + k.wind * W * .035, x1 = W / 2 + lat;
    const err = Math.abs(x1 - postX(k)) / gap(k);
    S.fly = {t0: t + TF_RUN, x1, p, ok: p >= need && err < 1, short: p < need, acc: Math.max(0, 1 - err), kt: t};
    L.snd('kick'); L.vib(20);
  }
  function result(t) {
    const f = S.fly; S.done.push(f.ok ? 1 : 0);
    if (f.ok) { S.goals++; S.acc += f.acc; ban.show('Transformée !', MGOOD, f.acc > .8 ? 'en plein milieu' : null, 1); L.snd('cheer', 1.8, .26); L.vib(30); fx.burst(postX(K()), H * .25, 22, ['#ffd23f', '#ffffff', '#e63946', '#2a62d4'], 200, .9, 260, 4); }
    else { ban.show(f.short ? 'Trop court !' : 'À côté !', MBAD, null, 1); L.snd('ooh'); }
    S.ph = 'res'; S.phT = t;
  }
  return {
    dur: TF_N * (TF_AIM + TF_FLY + TF_RUN + 1) + 1, hint: 'Glisse le ballon vers les poteaux et lâche',
    init(w, h) { W = w; H = h; kicks = transfoPlan(cfg.seed); S = {i: 0, ph: 'aim', phT: 0, goals: 0, acc: 0, fly: null, done: []}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode || S.ph !== 'aim') return; start = [x, y]; },
    up(x, y, t) {
      if (this.mode || !start || S.ph !== 'aim') return;
      const dx = x - start[0], dy = y - start[1]; start = null;
      if (dy > -25) return;
      kick(t, dx, dy); S.ph = 'fly'; S.phT = t;
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = t - S.phT;
      if (this.mode === 'ai' && plan && S.ph === 'aim' && e >= plan[S.i].t) {
        const k = K(), P = plan[S.i], want = (postX(k) - W / 2 - k.wind * W * .035) / 1.05;
        kick(t, want + P.dx * gap(k) / 1.05, -(P.short ? .35 : .55 + k.dist * .5 + .15) * H * .38); S.ph = 'fly'; S.phT = t;
      }
      if (S.ph === 'aim' && e >= TF_AIM) { S.fly = {t0: t, x1: W / 2, p: 0, ok: false, short: true, acc: 0, kt: t}; S.ph = 'fly'; S.phT = t - TF_FLY - TF_RUN; }
      else if (S.ph === 'fly' && e >= TF_FLY + TF_RUN) result(t);
      else if (S.ph === 'res' && e >= 1.2) { S.i++; S.fly = null; if (S.i >= TF_N) { this.over = true; S.ph = 'end'; } else { S.ph = 'aim'; S.phT = t; } }
    },
    bar(t) { return S.ph === 'aim' ? 1 - (t - S.phT) / TF_AIM : 0; },
    draw(g, t) {
      const dt = 1 / 60, k = K(), px = postX(k), ps = postS(k), hz = H * .34;
      bgLayer(g, W, H, BG, 'stade', g => {
        // le ciel, les deux tribunes couvertes pleines de supporters, les panneaux de pub, la pelouse rayée
        g.fillStyle = vgrad(g, 0, hz, ['#3d7fd1', '#a8d6f7']); g.fillRect(0, 0, W, hz);
        for (const [x, y, r] of [[.2, .08, .06], [.27, .07, .05], [.75, .12, .05]]) { circ(g, W * x, H * y, W * r, 'rgba(255,255,255,.85)'); circ(g, W * (x + .05), H * (y + .01), W * r * .8, 'rgba(255,255,255,.85)'); }
        const fans = ['#e63946', '#ffffff', '#2a62d4', '#ffd23f', '#5b2a86', '#f4a261'];
        for (const sd of [-1, 1]) {
          const x0 = sd < 0 ? 0 : W, x1 = W / 2 + sd * W * .14;
          g.fillStyle = '#6f7480'; g.beginPath(); g.moveTo(x0, hz * .2); g.lineTo(x1, hz * .62); g.lineTo(x1, hz); g.lineTo(x0, hz); g.closePath(); g.fill();
          g.fillStyle = '#3e4350'; g.beginPath(); g.moveTo(x0, hz * .08); g.lineTo(x1 + sd * W * .02, hz * .56); g.lineTo(x1 + sd * W * .02, hz * .6); g.lineTo(x0, hz * .2); g.closePath(); g.fill();
          for (let row = 0; row < 7; row++) for (let i = 0; i < 16; i++) { const u = i / 15, xx = lerp(x0 - sd * W * .02, x1, u), ytop = lerp(hz * .25, hz * .64, u), y = lerp(ytop, hz * .97, (row + .5) / 7); circ(g, xx, y, lerp(3.2, 1.8, u), fans[(i * 7 + row * 3 + (sd > 0 ? 2 : 0)) % 6]); }
        }
        g.fillStyle = vgrad(g, hz, H, ['#3c9442', '#4fae55']); g.fillRect(0, hz, W, H - hz);
        for (let i = 0; i < 10; i++) { const y0 = hz + (H - hz) * Math.pow(i / 10, 1.6), y1 = hz + (H - hz) * Math.pow((i + .5) / 10, 1.6); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, y0, W, y1 - y0); }
        ['MAURY', 'SPAR', 'CAHORS AOC', 'BOULANGERIE', 'TABAC', 'ROCAMADOUR'].forEach((t1, i) => { const x = i * W / 6; rr(g, x + 1, hz - H * .022, W / 6 - 2, H * .022, 2, ['#c8102e', '#1d7a3a', '#5b1220', '#d9a35b', '#1d3f8a', '#f4efe2'][i]); txf(g, t1, x + W / 12, hz - H * .011, W * .022, i === 5 ? '#5a3a22' : '#fff', {w: 800, mw: W / 6 - 6}); });
        // les lignes : en-but, 22 m, et les lignes de touche qui fuient
        g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, hz + 4); g.lineTo(W, hz + 4); g.stroke();
        g.lineWidth = 2.5; for (const yy of [.42, .58]) { g.beginPath(); g.moveTo(0, H * yy); g.lineTo(W, H * yy); g.stroke(); }
        line(g, W * .02, H, W * .3, hz + 4, 'rgba(255,255,255,.7)', 2); line(g, W * .98, H, W * .7, hz + 4, 'rgba(255,255,255,.7)', 2);
        txf(g, '22', W * .1, H * .575, W * .04, 'rgba(255,255,255,.6)', {w: 800});
      });
      // la foule se lève quand c'est transformé
      if (S.ph === 'res' && S.fly && S.fly.ok) for (let i = 0; i < 20; i++) { const x = (i * 37 % 100) / 100 * W, u = Math.abs(x - W / 2) / (W / 2); circ(g, x, lerp(hz * .97, hz * .45, u) - Math.abs(Math.sin(t * 12 + i)) * 6, 2.5, ['#ffd23f', '#fff', '#e63946'][i % 3]); }
      // les poteaux en H, avec leurs protections et le drapeau du vent
      const by = hz + 6, gw = gap(k), ph = H * .29 * ps, cb = by - H * .1 * ps, lw = Math.max(2.5, 5.5 * ps);
      for (const sx of [-1, 1]) { line(g, px + sx * gw + 2, by, px + sx * gw + 2, by - ph, 'rgba(0,0,0,.25)', lw); line(g, px + sx * gw, by, px + sx * gw, by - ph, '#ffffff', lw); rr(g, px + sx * gw - lw * 1.6, by - H * .045 * ps, lw * 3.2, H * .045 * ps, 3, '#5b2a86'); rr(g, px + sx * gw - lw * 1.6, by - H * .045 * ps, lw * 3.2, H * .01 * ps, 2, '#ffd23f'); }
      line(g, px - gw, cb, px + gw, cb, '#ffffff', lw);
      const wv = k.wind, fl = px + gw, fy = by - ph;
      line(g, fl, fy, fl, fy - H * .025, '#ffffff', 2);
      g.beginPath(); g.moveTo(fl, fy - H * .025); g.quadraticCurveTo(fl + (wv * 7 + (wv >= 0 ? 6 : -6)) * .6, fy - H * .025 + Math.sin(t * 9) * 3, fl + wv * 9 + (wv >= 0 ? 8 : -8), fy - H * .018); g.lineTo(fl, fy - H * .008); g.closePath(); g.fillStyle = '#e63946'; g.fill();
      // le tableau : le tir, les résultats, le vent (avec une manche à air)
      rr(g, W * .03, H * .03, W * .94, H * .068, 12, 'rgba(13,20,80,.82)');
      txf(g, `Tir ${Math.min(TF_N, S.i + 1)}/${TF_N}`, W * .14, H * .064, W * .042, '#fff', {w: 700});
      for (let i = 0; i < TF_N; i++) { const x = W * (.29 + i * .055); circ(g, x, H * .064, 8, S.done[i] === 1 ? '#36c46a' : S.done[i] === 0 ? '#e63946' : 'rgba(255,255,255,.25)'); if (S.done[i] === 1) txf(g, '✓', x, H * .065, 11, '#fff', {w: 800}); }
      { const wx = W * .66, wy = H * .064, a = Math.abs(wv) < .2 ? 0 : Math.min(1, Math.abs(wv) / 3); line(g, wx, wy - 9, wx, wy + 11, '#ccc', 2); for (let i = 0; i < 4; i++) { const u = i / 4; g.fillStyle = i % 2 ? '#fff' : '#ff7a1a'; g.beginPath(); g.moveTo(wx + Math.sign(wv || 1) * u * 26 * (.3 + a * .7), wy - 8 + u * 4 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * (u + .25) * 26 * (.3 + a * .7), wy - 7 + (u + .25) * 4 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * (u + .25) * 26 * (.3 + a * .7), wy + 1 + (u + .25) * 5 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * u * 26 * (.3 + a * .7), wy + 2 + u * 5 * (1 - a)); g.fill(); } }
      txf(g, Math.abs(wv) < .2 ? 'Pas de vent' : `${wv > 0 ? '→' : '←'} ${nf(Math.abs(wv), 1)}`, W * .86, H * .064, W * .04, '#fff', {w: 700});
      // le buteur et le ballon (sur son tee, puis en vol en tournant sur lui-même)
      const [bx, byy] = BALL(), f = S.fly, kk = f && f.kt !== undefined ? (t - f.kt) / TF_RUN : -1, ks = H * .19;
      const kickX = lerp(bx - W * .17, bx - W * .075, clamp01(kk * 1.4)), kickY = lerp(byy + H * .085, byy + H * .07, clamp01(kk));
      let x = bx, y = byy, s = W * .06, rot = -.25, tumble = 1;
      if (f && t >= f.t0 && S.ph !== 'aim') {
        const u = clamp01((t - f.t0) / TF_FLY), pw = Math.min(1.25, f.p);
        x = lerp(bx, f.x1, u); y = lerp(byy, f.short ? by - H * .02 : cb - H * .07 * ps, u) - Math.sin(u * Math.PI) * H * .3 * pw; s = W * .06 * (1 - .8 * u); rot = u * 16; tumble = .5 + .5 * Math.abs(Math.cos(u * 16));
        if (f.short && u > .7) y += (u - .7) * H * .2;
      }
      const flying = f && t >= f.t0 && S.ph !== 'aim';
      ell(g, flying ? x : bx, flying ? lerp(byy, by, clamp01((t - f.t0) / TF_FLY)) + s * .8 : byy + s * .95, s * .9, s * .2, 'rgba(0,0,0,.28)');
      if (!flying) { g.beginPath(); g.moveTo(bx - s * .45, byy + s * .95); g.lineTo(bx + s * .45, byy + s * .95); g.lineTo(bx + s * .2, byy + s * .55); g.lineTo(bx - s * .2, byy + s * .55); g.closePath(); g.fillStyle = '#ff8a1e'; g.fill(); }
      const kickerFirst = flying;                           // le ballon parti : il passe devant le buteur
      if (!kickerFirst) drawRugbyBall(g, x, y - (flying ? 0 : s * .15), s, rot, col, tumble);
      drawKicker(g, kickX, kickY, ks, col, kk >= 0 && kk < 2 ? kk : 0);
      if (kickerFirst) drawRugbyBall(g, x, y, s, rot, col, tumble);
      if (S.ph === 'aim' && S.i === 0 && !start) { const q2 = (t % 1.3) / 1.3; g.globalAlpha = 1 - q2; line(g, bx, byy - W * .1, bx, byy - W * .1 - q2 * H * .2, '#ffffff', 5); g.beginPath(); g.moveTo(bx - 12, byy - W * .1 - q2 * H * .2 + 10); g.lineTo(bx, byy - W * .1 - q2 * H * .2 - 6); g.lineTo(bx + 12, byy - W * .1 - q2 * H * .2 + 10); g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.goals * 1000 + Math.min(999, Math.round(S.acc * 199)), live: () => S.goals,
    scoreTxt: () => `${ic('football')} ${S.goals}/${TF_N}`, endTxt: v => `${Math.floor(v / 1000)} transformation${Math.floor(v / 1000) > 1 ? 's' : ''}`,
    snap: t => { const f = S.fly; return [t, S.i, ['aim', 'fly', 'res', 'end'].indexOf(S.ph), S.phT, S.goals, f ? f.t0 : -1, f ? f.x1 / W : 0, f ? f.p : 0, f && f.ok ? 1 : 0, f && f.short ? 1 : 0, f ? f.kt : -1, ...S.done]; },
    apply(a) {
      const [, i, ph, phT, goals, ft0, fx1, fp, ok, short, kt, ...done] = a;
      const P = ['aim', 'fly', 'res', 'end'][ph] || 'aim';
      if (P === 'res' && S.ph !== 'res') { ban.show(ok ? 'Transformée !' : short ? 'Trop court !' : 'À côté !', ok ? MGOOD : MBAD, null, 1); if (ok) fx.burst(postX(K()), H * .25, 22, ['#ffd23f', '#ffffff', '#e63946'], 200, .9, 260, 4); }
      S.i = i; S.ph = P; S.phT = phT; S.goals = goals; S.done = done;
      S.fly = ft0 >= 0 ? {t0: ft0, x1: fx1 * W, p: fp, ok: !!ok, short: !!short, kt} : null;
    },
    ai(v, salt = 1) {                                          // un bot : ses buts, et des tirs ratés (trop courts ou à côté)
      const G = Math.floor(v / 1000), r = seedR(cfg, 151 + salt), win = new Set([0, 1, 2, 3, 4].sort(() => r() - .5).slice(0, G));
      const acc = G ? Math.min(1, Math.max(.0004, (v % 1000) / 199 / G)) : 0;   // sa précision, pile : chaque but à la même distance du milieu
      plan = kicks.map((k, i) => win.has(i) ? {t: 1 + r() * 1.6, dx: (r() < .5 ? -1 : 1) * (1 - acc)} : {t: 1.2 + r() * 2, dx: (r() < .5 ? -1 : 1) * (1.2 + r() * .5), short: r() < .35});
    },
  };
}
PLACE_GAMES.transfo = {
  name: 'La transformation', rule: '5 tirs au but, de plus en plus loin et de côté. Glisse le ballon vers les poteaux et lâche : la longueur du geste règle la force, la direction règle la visée. Attention au vent !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 5999, 0)), key: v => v,
  fmt: v => Math.floor(v / 1000) + '/' + TF_N, sub: v => Math.floor(v / 1000) ? 'précision ' + Math.min(100, Math.round((v % 1000) / 199 / Math.floor(v / 1000) * 100)) + ' %' : 'aucun but',
  bot: () => { let gl = 0, acc = 0; for (let i = 0; i < TF_N; i++) if (R() < .78 - i * .1) { gl++; acc += .4 + R() * .55; } return gl * 1000 + Math.min(999, Math.round(acc * 199)); },
  sim: (v, c, t) => { const end = TF_N * 3600; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 1000) * Math.max(0, t) / end)}; }, dur: () => TF_N * 3600 + 200,
  viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 1000) : s.v || 0; return `<span class="mv-dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`; },
  scene: transfoScene,
};

// ================================================================ 8. LA MAIRIE : « Le tampon »
// Les papiers défilent sur le bureau du maire : tamponne seulement ceux qui sont EN RÈGLE.
// Les défauts arrivent petit à petit : pas signé, tache de bière, déchiré, pas rempli, puis « c'est pour Figeac ! » et « déjà tamponné ».
const TP_DOCS = ['Acte de naissance', 'Permis de construire', 'Demande de terrasse', 'Permis de pêche', 'Inscription à la cantine', 'Carte d’électeur', 'Déclaration de chien', 'Fête de la musique', 'Tournoi de pétanque', 'Buvette du stade', 'Demande de mariage', 'Carte grise de quad', 'Feu d’artifice du 14 juillet', 'Concours de belote', 'Location de la salle des fêtes'];
const TP_NAMES = ['Lucas V.', 'Quentin', 'Nathan', 'Reda', 'Isma', 'Momo', 'Lilian', 'Kilian', 'Lucas M.', 'Mme Lacombe', 'M. Delpech', 'Mamie Odette'];
const TP_BAD = {sign: ['Pas signé !', 'pas de signature'], tache: ['Tache de bière !', 'taché'], dechire: ['Déchiré !', 'déchiré'], vide: ['Pas rempli !', 'pas rempli'], figeac: ['C’est pour Figeac !', 'mairie de Figeac'], deja: ['Déjà tamponné !', 'déjà tamponné']};
const TP_N = 18;
function tamponPlan(seed) {
  const r = mulberry(seed), out = []; let t = .6;
  for (let i = 0; i < TP_N; i++) {
    const d = Math.max(.95, 1.8 - i * .05), pool = i < 4 ? ['sign', 'tache'] : i < 8 ? ['sign', 'tache', 'dechire', 'vide'] : ['sign', 'tache', 'dechire', 'vide', 'figeac', 'deja', 'figeac', 'deja'];
    const bad = i > 0 && r() < .45 ? pool[Math.floor(r() * pool.length)] : '';
    out.push({t, d, bad, doc: TP_DOCS[Math.floor(r() * TP_DOCS.length)], who: TP_NAMES[Math.floor(r() * TP_NAMES.length)], kind: Math.floor(r() * 3), seed: Math.floor(r() * 1e6)});
    t += d + .3;
  }
  return out;
}
// la marque du tampon : un cadre arrondi, le mot, la date, l'encre un peu passée
function tpMark(g, w, txt, col, seed, alpha = .9) {
  const r = mulberry(seed); g.save(); g.globalAlpha = alpha;
  rr(g, -w * .3, -w * .1, w * .6, w * .2, w * .04, null, col, w * .018); rr(g, -w * .27, -w * .075, w * .54, w * .15, w * .03, null, col, w * .007);
  tx(g, txt, 0, -w * .012, w * .085, col, {st: false}); txf(g, 'MAIRIE DE SAINT-CÉRÉ', 0, w * .052, w * .03, col, {w: 700});
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${.3 + r() * .5})`; g.fillRect((r() - .5) * w * .6, (r() - .5) * w * .2, 1 + r() * 2.5, 1 + r() * 2); }
  g.restore();
}
function tamponScene(cfg, q) {
  let W, H, pap, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const cur = t => { for (let i = 0; i < pap.length; i++) { const p = pap[i]; if (t >= p.t - .25 && t < p.t + p.d + .25) return i; } return -1; };
  const PW = () => W * .78, PH = () => H * .56, PY = () => H * .5, SPOT = () => [W * .5 + W * .09, PY() + H * .07];
  function stamp(i, t) {
    const p = pap[i]; if (!p || S.st.has(i)) return;
    S.st.add(i); S.hit = {i, t};
    if (p.bad) { S.score -= 2; S.errs++; popTxt(SPOT()[0], SPOT()[1] - H * .13, '−2', MBAD); ban.show(TP_BAD[p.bad][0], MBAD, '−2', 1); L.snd('buzz'); L.vib([50, 30, 50]); }
    else { S.score++; S.good++; popTxt(SPOT()[0], SPOT()[1] - H * .13, '+1', MGOOD); L.snd('stamp'); L.vib(25); }
  }
  function drawPaper(g, p, x, y, w, h, t, stamped, reveal) {
    const r = mulberry(p.seed), torn = p.bad === 'dechire', fig = p.bad === 'figeac';
    g.save(); g.translate(x, y); g.rotate((r() - .5) * .06);
    // la feuille (déchirée : un coin arraché en zigzag)
    const shape = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2); if (torn) { g.lineTo(w * .05, -h / 2); for (let k = 0; k < 7; k++) g.lineTo(w * (.08 + k * .06), -h / 2 + h * (.05 + k * .045) + (k % 2 ? h * .03 : -h * .015)); g.lineTo(w / 2, -h * .02); } else g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); };
    g.save(); g.translate(5, 7); shape(); g.fillStyle = 'rgba(0,0,0,.28)'; g.fill(); g.restore();
    shape(); const pg = g.createLinearGradient(0, -h / 2, 0, h / 2); pg.addColorStop(0, '#fffdf6'); pg.addColorStop(1, '#f4efe2'); g.fillStyle = pg; g.fill();
    g.save(); shape(); g.clip();
    // l'en-tête : Marianne, République, la mairie
    rr(g, -w * .44, -h * .47, w * .1, h * .075, 2, '#fff', '#cfd4e6', 1); for (const [dx, c] of [[-.43, '#1450b8'], [-.4, '#fff'], [-.37, '#e02b3a']]) g.fillStyle = c, g.fillRect(w * dx, -h * .455, w * .03, h * .02); txf(g, 'RF', -w * .39, -h * .415, w * .035, '#1d2a6b', {w: 800});
    txf(g, 'RÉPUBLIQUE FRANÇAISE', w * .06, -h * .45, w * .05, '#1d2a6b', {w: 700});
    txf(g, fig ? 'Mairie de FIGEAC' : 'Mairie de SAINT-CÉRÉ', w * .06, -h * .405, w * .052, fig ? '#1d7a3a' : '#555', {w: 800});
    tx(g, p.doc, 0, -h * .31, Math.min(w * .075, 20), '#1d2556', {st: false, mw: w * .86});
    line(g, -w * .4, -h * .265, w * .4, -h * .265, '#c8102e', 1.5);
    const ink = (x0, y0, len) => { g.strokeStyle = '#2b4aa0'; g.lineWidth = 1.5; g.beginPath(); let sx = x0; g.moveTo(sx, y0); for (let k = 0; k < len; k++) { sx += w * .03; g.lineTo(sx, y0 - (k % 2 ? 4 : -1) * (r() * .8 + .3)); } g.stroke(); };
    if (p.kind === 1) {                                   // une carte : photo + champs
      rr(g, -w * .42, -h * .23, w * .26, h * .28, 3, '#e9edf5', '#b9c1d6', 1); circ(g, -w * .29, -h * .14, w * .06, '#c8a68a'); g.beginPath(); g.ellipse(-w * .29, -h * .02, w * .1, h * .06, 0, Math.PI, 0); g.fillStyle = '#5a6d8a'; g.fill();
      for (let i = 0; i < 4; i++) { const ly = -h * .18 + i * h * .075; txf(g, ['Nom :', 'Prénom :', 'Né(e) le :', 'À :'][i], -w * .12, ly, w * .04, '#777', {a: 'left', w: 500}); line(g, w * .06, ly + 4, w * .42, ly + 4, '#d0cdc4', 1); if (p.bad !== 'vide') ink(w * .07, ly, 4 + Math.floor(r() * 6)); }
    } else if (p.kind === 2) {                            // une lettre : un paragraphe écrit à la main
      txf(g, `Monsieur le Maire,`, -w * .4, -h * .2, w * .045, '#2b4aa0', {a: 'left', w: 600});
      for (let i = 0; i < 6; i++) { const ly = -h * .13 + i * h * .055; line(g, -w * .4, ly + 4, w * .4, ly + 4, '#e3dfd4', 1); if (p.bad !== 'vide') ink(-w * .4, ly, 10 + Math.floor(r() * 16)); }
    } else {                                              // un formulaire
      for (let i = 0; i < 5; i++) { const ly = -h * .2 + i * h * .07; txf(g, ['Nom :', 'Adresse :', 'Né(e) le :', 'Motif :', 'Fait à :'][i], -w * .4, ly, w * .042, '#777', {a: 'left', w: 500}); line(g, -w * .12, ly + 4, w * .42, ly + 4, '#d0cdc4', 1); if (p.bad !== 'vide') ink(-w * .1, ly, 6 + Math.floor(r() * 8)); }
    }
    if (p.bad !== 'vide') txf(g, p.who, w * .06, h * .17, w * .05, '#2b4aa0', {w: 600, f: 'Georgia'});
    // la signature
    txf(g, 'Signature :', w * .02, h * .3, w * .042, '#777', {a: 'left', w: 500}); line(g, w * .02, h * .43, w * .42, h * .43, '#d0cdc4', 1);
    if (p.bad !== 'sign') { g.strokeStyle = '#1b3fa0'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(w * .08, h * .41); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * (.11 + k * .04), h * (.33 + (k % 2 ? .1 : -.02)), w * (.13 + k * .04), h * .4); g.stroke(); line(g, w * .1, h * .42, w * .36, h * .39, '#1b3fa0', 1.5); }
    // la tache de bière : un rond mouillé, des gouttes
    if (p.bad === 'tache') { const rt = mulberry(p.seed + 1), tx0 = (rt() - .5) * w * .4, ty0 = (rt() - .3) * h * .3; g.beginPath(); g.arc(tx0, ty0, w * .13, 0, Math.PI * 2); g.strokeStyle = 'rgba(176,122,42,.6)'; g.lineWidth = 6; g.stroke(); circ(g, tx0, ty0, w * .13, 'rgba(201,150,63,.18)'); circ(g, tx0 + w * .05, ty0 + w * .03, w * .07, 'rgba(201,150,63,.3)'); circ(g, tx0 - w * .16, ty0 + w * .1, w * .025, 'rgba(176,122,42,.45)'); circ(g, tx0 + w * .17, ty0 - w * .08, w * .018, 'rgba(176,122,42,.45)'); }
    // déjà tamponné : un vieux tampon, déjà là
    if (p.bad === 'deja') { g.save(); g.translate(-w * .12, h * .2); g.rotate(.18); tpMark(g, w, 'APPROUVÉ', '#2c56b8', p.seed + 3, .75); g.restore(); }
    // le coup de tampon (posé à l'impact)
    if (stamped && t >= stamped + .09) { const k = clamp01((t - stamped - .09) / .06); g.save(); g.translate(w * .12, h * .12); g.rotate(-.22); g.scale(1.25 - .25 * k, 1.25 - .25 * k); tpMark(g, w, p.bad ? 'REFUSÉ' : 'APPROUVÉ', p.bad ? '#5a5a5a' : '#c8102e', p.seed + 9, .92 * k); g.restore(); }
    g.restore();
    shape(); g.strokeStyle = 'rgba(120,100,70,.35)'; g.lineWidth = 1; g.stroke();
    // le défaut montré quand le papier s'en va (bien vu, ou raté)
    if (reveal && p.bad) {
      const at = {sign: [w * .22, h * .39], tache: [0, 0], dechire: [w * .3, -h * .38], vide: [0, -h * .08], figeac: [w * .06, -h * .405], deja: [-w * .12, h * .2]}[p.bad];
      if (p.bad === 'tache') { const rt = mulberry(p.seed + 1); at[0] = (rt() - .5) * w * .4; at[1] = (rt() - .3) * h * .3; }
      g.beginPath(); g.ellipse(at[0], at[1], w * .2, h * .07, 0, 0, Math.PI * 2); g.strokeStyle = reveal > 0 ? '#36c46a' : MBAD; g.lineWidth = 4; g.stroke();
    }
    g.restore();
  }
  // le tampon : poignée vernie, corps laiton, caoutchouc ; il part du tampon encreur, frappe, revient
  function drawStamp(g, t) {
    const rest = [W * .84, H * .905], spot = SPOT(), ht = S.hit ? t - S.hit.t : 9;
    let x = rest[0], y = rest[1], sq = 0, lift = 0;
    if (ht < .32) {
      if (ht < .09) { const k = easeOut(ht / .09); x = lerp(rest[0], spot[0], k); y = lerp(rest[1], spot[1], k); lift = Math.sin(k * Math.PI) * H * .08 + (1 - k) * 0; }
      else if (ht < .15) { x = spot[0]; y = spot[1]; sq = Math.sin((ht - .09) / .06 * Math.PI); }
      else { const k = easeIO((ht - .15) / .17); x = lerp(spot[0], rest[0], k); y = lerp(spot[1], rest[1], k); lift = Math.sin(k * Math.PI) * H * .08; }
    }
    const s = W * .09;
    ell(g, x, y + 3, s * 1.05, s * .32, `rgba(0,0,0,${.25 - lift / H})`);
    g.save(); g.translate(x, y - lift); g.scale(1 + sq * .08, 1 - sq * .1);
    rr(g, -s, -s * .28, s * 2, s * .28, 3, '#7a1220'); rr(g, -s * .92, -s * .5, s * 1.84, s * .24, 4, '#c9a24a', '#8a6a25', 1.5);
    rr(g, -s * .18, -s * 1.15, s * .36, s * .7, 5, '#5a3418'); const kg = g.createRadialGradient(-s * .12, -s * 1.42, 2, 0, -s * 1.3, s * .45); kg.addColorStop(0, '#d79a5c'); kg.addColorStop(1, '#6b3a17'); circ(g, 0, -s * 1.3, s * .42, kg);
    g.restore();
    if (sq > .3 && S.hit) fx.burst(spot[0], spot[1], 1, [pap[S.hit.i].bad ? '#5a5a5a' : '#c8102e'], 60, .3, 0, 2);
  }
  return {
    dur: 0, hint: 'Touche pour tamponner · seulement les papiers en règle',
    init(w, h) { W = w; H = h; pap = tamponPlan(cfg.seed); this.dur = pap[pap.length - 1].t + pap[pap.length - 1].d + .6; S = {score: 0, good: 0, errs: 0, st: new Set(), hit: null, miss: new Set(), seen: {}}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode) return;
      const i = cur(t); if (i < 0) return; const p = pap[i];
      if (t < p.t - .05 || t > p.t + p.d + .05) return;
      stamp(i, t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) for (const a of plan) if (!a.done && t >= a.t) { a.done = 1; stamp(a.i, t); }
      pap.forEach((p, i) => { if (!S.miss.has(i) && t > p.t + p.d) { S.miss.add(i); if (!p.bad && !S.st.has(i)) popTxt(W * .25, H * .5, 'Oublié !', '#e8e2d2'); else if (p.bad && !S.st.has(i)) popTxt(W * .75, H * .3, `Bien vu : ${TP_BAD[p.bad][1]}`, '#7cf08a'); } });
    },
    draw(g, t) {
      const dt = 1 / 60;
      bgLayer(g, W, H, BG, 'bureau', g => {
        g.fillStyle = vgrad(g, 0, H, ['#6b3e22', '#4e2b16']); g.fillRect(0, 0, W, H);                   // le bureau en chêne
        g.strokeStyle = 'rgba(255,255,255,.04)'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, i * H / 18 + Math.sin(i) * 6); g.bezierCurveTo(W * .3, i * H / 18 + 8, W * .7, i * H / 18 - 8, W, i * H / 18 + Math.cos(i) * 6); g.stroke(); }
        rr(g, W * .05, H * .19, W * .9, H * .63, 10, '#2f5a3c', '#1e3d28', 3); rr(g, W * .07, H * .205, W * .86, H * .6, 8, null, 'rgba(255,255,255,.12)', 1);   // le sous-main en cuir vert
        // la règle en haut, et les six défauts barrés
        rr(g, W * .05, H * .02, W * .9, H * .155, 14, '#f4f1ea', '#c9c2b2', 2);
        txf(g, 'Tamponne seulement les papiers', W / 2, H * .045, W * .04, '#1d2556', {w: 700}); txf(g, 'EN RÈGLE', W / 2, H * .078, W * .05, '#c8102e', {w: 800});
        const icons = [['sign', 'signé'], ['tache', 'propre'], ['dechire', 'entier'], ['vide', 'rempli'], ['figeac', 'Saint-Céré'], ['deja', 'pas déjà']];
        icons.forEach(([k, lab], i) => {
          const x = W * (.13 + i * .148), y = H * .123, s = W * .045;
          rr(g, x - s * .7, y - s * .75, s * 1.4, s * 1.2, 3, '#fffdf6', '#c9c2b2', 1);
          if (k === 'sign') { g.strokeStyle = '#1b3fa0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - s * .45, y); for (let j = 0; j < 4; j++) g.quadraticCurveTo(x - s * .3 + j * s * .22, y - s * .35, x - s * .2 + j * s * .22, y); g.stroke(); }
          if (k === 'tache') { g.beginPath(); g.arc(x, y - s * .15, s * .38, 0, Math.PI * 2); g.strokeStyle = 'rgba(176,122,42,.8)'; g.lineWidth = 2.5; g.stroke(); }
          if (k === 'dechire') { g.fillStyle = '#4e2b16'; g.beginPath(); g.moveTo(x + s * .7, y - s * .75); g.lineTo(x + s * .1, y - s * .75); g.lineTo(x + s * .25, y - s * .45); g.lineTo(x + s * .4, y - s * .55); g.lineTo(x + s * .5, y - s * .25); g.lineTo(x + s * .7, y - s * .3); g.fill(); }
          if (k === 'vide') { for (let j = 0; j < 3; j++) line(g, x - s * .45, y - s * .45 + j * s * .3, x + s * .45, y - s * .45 + j * s * .3, '#bbb', 1.2); }
          if (k === 'figeac') txf(g, 'Figeac', x, y - s * .15, s * .42, '#1d7a3a', {w: 800});
          if (k === 'deja') { rr(g, x - s * .5, y - s * .4, s, s * .45, 2, null, '#2c56b8', 1.6); }
          line(g, x - s * .55, y + s * .3, x + s * .55, y - s * .65, '#c8102e', 2.2);
          txf(g, lab, x, y + s * .78, W * .025, '#555', {w: 700});
        });
        // le tampon encreur, le café, le pot à crayons, le petit drapeau
        rr(g, W * .72, H * .875, W * .24, H * .06, 6, '#2b2b33'); rr(g, W * .735, H * .882, W * .21, H * .045, 4, '#7a1220');
        circ(g, W * .12, H * .9, W * .055, '#ffffff'); circ(g, W * .12, H * .9, W * .042, '#5a3218'); g.beginPath(); g.arc(W * .175, H * .9, W * .02, -1.2, 1.2); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
        rr(g, W * .3, H * .86, W * .09, H * .09, 6, '#2a62d4'); for (const [dx, c] of [[.32, '#ffd23f'], [.35, '#e63946'], [.37, '#36c46a']]) line(g, W * dx, H * .86, W * (dx - .01), H * .82, c, 4);
        line(g, W * .5, H * .95, W * .5, H * .85, '#c9a24a', 2); for (const [dy, c] of [[0, '#1450b8'], [1, '#fff'], [2, '#e02b3a']]) { g.fillStyle = c; g.fillRect(W * (.5 + dy * .02), H * .85, W * .02, H * .028); }
        rr(g, W * .55, H * .91, W * .14, H * .035, 4, '#c9a24a', '#8a6a25', 1); txf(g, 'LE MAIRE', W * .62, H * .928, W * .022, '#3a2a10', {w: 800});
      });
      for (let i = 0; i < pap.length; i++) {
        const p = pap[i]; if (t < p.t - .25 || t > p.t + p.d + .25) continue;
        const u = t < p.t ? (t - p.t + .25) / .25 : t > p.t + p.d ? 1 + (t - p.t - p.d) / .25 : 1;
        const x = u <= 1 ? lerp(W * 1.6, W / 2, easeOut(u)) : lerp(W / 2, -W * .6, easeIO(u - 1)), st = S.st.has(i) ? (S.hit && S.hit.i === i ? S.hit.t : t - 1) : 0;
        const reveal = u > 1 && p.bad ? (S.st.has(i) ? -1 : 1) : 0;
        drawPaper(g, p, x, PY(), PW(), PH(), t, st, reveal);
        if (t >= p.t && t <= p.t + p.d) { const k = 1 - (t - p.t) / p.d; rr(g, W * .2, H * .8, W * .6, 6, 3, 'rgba(0,0,0,.3)'); rr(g, W * .2, H * .8, W * .6 * k, 6, 3, k < .3 ? MBAD : '#ffd23f'); }
      }
      drawStamp(g, t);
      fx.draw(g); ban.draw(g, W, H * .26, dt, W * .09); drawPops(g, dt);
    },
    value: () => Math.max(0, S.score) * 100 + Math.min(99, S.good), live: () => Math.max(0, S.score),
    scoreTxt: () => `${ic('stamp')} ${Math.max(0, S.score)}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => [t, S.score, S.good, S.hit ? S.hit.i : -1, S.hit ? S.hit.t : -1, ...S.st],
    apply(a) {
      const [, score, good, hi, ht, ...st] = a;
      if (score !== S.score) { const d = score - S.score; popTxt(W / 2, H * .25, d > 0 ? '+' + d : '−' + -d, d > 0 ? MGOOD : MBAD); }
      S.score = score; S.good = good; S.hit = hi >= 0 ? {i: hi, t: ht} : null; S.st = new Set(st);
    },
    ai(v, salt = 1) {                                          // un bot : il tamponne une partie des bons papiers, et se trompe parfois
      const P0 = Math.floor(v / 100), r = seedR(cfg, 171 + salt), good = pap.map((p, i) => [p, i]).filter(([p]) => !p.bad), bad = pap.map((p, i) => [p, i]).filter(([p]) => p.bad);
      // ses bons coups (le chiffre qui départage) et ses erreurs : pile ce qu'il faut pour son score
      const ng = Math.min(good.length, v % 100), nb = Math.min(bad.length, P0 > 0 ? Math.max(0, Math.round((ng - P0) / 2)) : Math.ceil(ng / 2));
      plan = [...good.sort(() => r() - .5).slice(0, ng), ...bad.sort(() => r() - .5).slice(0, nb)].map(([p, i]) => ({i, t: p.t + Math.min(p.d * .8, .35 + r() * .45)}));
    },
  };
}
PLACE_GAMES.tampon = {
  name: 'Le tampon', rule: 'Les papiers défilent sur le bureau de la mairie : touche pour tamponner, seulement ceux qui sont EN RÈGLE (+1). Gare aux défauts, qui arrivent petit à petit : pas signé, tache de bière, déchiré, pas rempli, papier de la mairie de Figeac, déjà tamponné… Tamponner un mauvais papier : −2 ! Ça va de plus en plus vite.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => (v % 100) + ' bons coups de tampon',
  bot: c => { let s = 0, gd = 0; for (const p of tamponPlan(c.seed)) { if (!p.bad) { if (R() < .82) { s++; gd++; } } else if (R() < ({figeac: .22, deja: .18, vide: .15}[p.bad] || .1)) s -= 2; } return Math.max(0, s) * 100 + Math.min(99, gd); },
  sim: (v, c, t) => { const end = 26000; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100) * Math.max(0, t) / end)}; }, dur: () => 26200,
  viz: s => lanePts(ic('stamp'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 14), scene: tamponScene,
};
// ================================================================ 9. LA HALLE : « La balance »
// Une cliente du marché passe commande : « 1,25 kg, s'il vous plaît ! ». Le poids demandé et les produits du Lot sur l'étal
// changent à chaque partie (et les cagettes changent de place) : pas de combinaison à retenir, il faut lire l'aiguille.
// Chaque produit a son poids (le même pour tout le monde : le 2e rocamadour pèse pareil chez tout le monde).
const BL_PROD = {                                       // clé : [nom, poids mini, poids maxi (g), catégorie]
  cahors: ['Vin de Cahors', 1180, 1320, 0], jus: ['Jus de pomme maison', 1050, 1250, 0],
  melon: ['Melon du Quercy', 480, 700, 1], pain: ['Pain de campagne', 380, 560, 1], confit: ['Confit de canard', 430, 620, 1], miel: ['Miel du Ségala', 400, 540, 1],
  pomme: ['Pomme du Limargue', 150, 240, 2], foie: ['Foie gras', 130, 200, 2], saucisse: ['Saucisse sèche', 170, 260, 2], noixsac: ['Sachet de cerneaux', 110, 160, 2],
  rocamadour: ['Rocamadour', 30, 42, 3], truffe: ['Truffe noire', 25, 70, 3], prune: ['Prune', 32, 55, 3], figue: ['Figue', 40, 65, 3],
  noix: ['Noix', 9, 16, 4], chataigne: ['Châtaigne', 8, 18, 4], fraise: ['Fraise', 12, 22, 4], pruneau: ['Pruneau', 8, 14, 4],
};
const BL_TGT = [750, 900, 1000, 1100, 1250, 1400, 1500, 1750, 2000], BL_DUR = 18;
const BL_CAT = [0, 1, 2, 3, 4].map(c => Object.keys(BL_PROD).filter(k => BL_PROD[k][3] === c));
// la partie : le poids demandé, les 4 cagettes (une lourde, une moyenne, une petite, une toute petite), leurs places, les poids
function balancePlan(seed) {
  const r = mulberry(seed), pick = a => a[Math.floor(r() * a.length)];
  const T = pick(BL_TGT), big = T >= 1500 && r() < .65 ? pick(BL_CAT[0]) : pick(BL_CAT[1]);
  const ks = [big, pick(BL_CAT[2]), pick(BL_CAT[3]), pick(BL_CAT[4])];
  for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ks[i], ks[j]] = [ks[j], ks[i]]; }
  const wts = ks.map(k => { const [, a, b] = BL_PROD[k]; return [...Array(40)].map(() => Math.round(a + r() * (b - a))); });
  const mean = ks.map(k => (BL_PROD[k][1] + BL_PROD[k][2]) / 2), max = Math.max(1500, Math.ceil(T * 1.45 / 250) * 250);
  return {T, ks, wts, mean, max, who: Math.floor(r() * 4)};
}
const BL_WHO = [['Mme Lacombe', '#8e6bbf'], ['M. Delpech', '#3d7fbf'], ['Mamie Odette', '#c0587e'], ['Le cuisinier du Grand Hôtel', '#e8e8e8']];
const blKg = g => g >= 1000 ? (g / 1000).toLocaleString('fr-FR', {maximumFractionDigits: 2}) + ' kg' : g + ' g';
// ---- les produits du Lot, dessinés : (x, y) = le centre, s = le rayon à peu près
function drawProd(g, k, x, y, s) {
  const glass = (x0, y0, w, h, fill, lid, lab, labTxt, labCol) => {      // un bocal : verre, contenu, couvercle, étiquette
    rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, fill);
    const sh = g.createLinearGradient(x0 - w / 2, 0, x0 + w / 2, 0); sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(.3, 'rgba(255,255,255,0)'); sh.addColorStop(.85, 'rgba(0,0,0,.15)'); sh.addColorStop(1, 'rgba(255,255,255,.2)');
    rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, sh); rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, null, 'rgba(60,40,30,.35)', 1);
    rr(g, x0 - w * .54, y0 - h / 2 - h * .16, w * 1.08, h * .2, 3, lid);
    if (lab) { rr(g, x0 - w * .4, y0 - h * .12, w * .8, h * .36, 2, lab); if (labTxt && w > 22) txf(g, labTxt, x0, y0 + h * .06, w * .2, labCol || '#5a3a22', {w: 700}); }
  };
  switch (k) {
    case 'melon': {
      const gr = g.createRadialGradient(x - s * .35, y - s * .4, s * .1, x, y, s * 1.1); gr.addColorStop(0, '#eef0b0'); gr.addColorStop(1, '#a7b35a');
      g.beginPath(); g.ellipse(x, y, s * 1.05, s * .92, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
      g.save(); g.clip(); g.strokeStyle = 'rgba(70,105,45,.75)'; g.lineWidth = Math.max(1.5, s * .1);
      for (const d of [-.75, -.38, 0, .38, .75]) { g.beginPath(); g.ellipse(x + d * s * .9, y, s * .28 * (1 - Math.abs(d) * .4), s * .95, 0, 0, Math.PI * 2); g.stroke(); }
      g.restore(); circ(g, x - s * .35, y - s * .4, s * .18, 'rgba(255,255,255,.35)'); line(g, x, y - s * .9, x + s * .08, y - s * 1.08, '#6b5a2a', Math.max(2, s * .1)); break;
    }
    case 'pain': {
      const gr = g.createRadialGradient(x - s * .3, y - s * .4, s * .1, x, y, s * 1.1); gr.addColorStop(0, '#e9b56a'); gr.addColorStop(.7, '#b8722e'); gr.addColorStop(1, '#8a4f1c');
      g.beginPath(); g.ellipse(x, y, s * 1.1, s * .78, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
      g.strokeStyle = '#f3d9a4'; g.lineWidth = Math.max(2, s * .13); g.lineCap = 'round';
      for (const d of [-.45, 0, .45]) { g.beginPath(); g.moveTo(x + d * s - s * .25, y - s * .35); g.quadraticCurveTo(x + d * s, y - s * .05, x + d * s + s * .22, y + s * .35); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { g.fillRect(x - s * .8 + (i * 37 % 16) / 10 * s, y - s * .55 + (i * 53 % 11) / 10 * s * .9, 1.6, 1.6); } break;
    }
    case 'confit': glass(x, y + s * .1, s * 1.35, s * 1.5, 'rgba(222,170,110,.95)', '#c0392b', '#fdf6e3', 'Confit', '#8a2b1f'); rr(g, x - s * .62, y - s * .5, s * 1.24, s * .25, 3, 'rgba(250,240,210,.85)'); break;
    case 'miel': glass(x, y + s * .1, s * 1.35, s * 1.45, '#e09b1b', '#d8d8d8', '#fff7dc', 'Miel', '#9a5b00'); { g.fillStyle = 'rgba(255,235,140,.35)'; g.beginPath(); g.ellipse(x - s * .3, y - s * .1, s * .15, s * .45, 0, 0, Math.PI * 2); g.fill(); }
      for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#c0392b' : '#fff'; g.fillRect(x - s * .72 + i * s * .24, y - s * .76, s * .24, s * .1); } break;
    case 'cahors': case 'jus': {
      const wine = k === 'cahors', bw = s * .62, bh = s * 1.6, nk = s * .2, top = y - bh / 2 - s * .55;
      g.beginPath(); g.moveTo(x - nk, top); g.lineTo(x - nk, top + s * .35); g.quadraticCurveTo(x - bw, top + s * .55, x - bw, top + s * .9); g.lineTo(x - bw, y + bh / 2); g.quadraticCurveTo(x - bw, y + bh / 2 + s * .08, x - bw + s * .08, y + bh / 2 + s * .08); g.lineTo(x + bw - s * .08, y + bh / 2 + s * .08); g.quadraticCurveTo(x + bw, y + bh / 2 + s * .08, x + bw, y + bh / 2); g.lineTo(x + bw, top + s * .9); g.quadraticCurveTo(x + bw, top + s * .55, x + nk, top + s * .35); g.lineTo(x + nk, top); g.closePath();
      const gr = g.createLinearGradient(x - bw, 0, x + bw, 0); if (wine) { gr.addColorStop(0, '#1b0a0e'); gr.addColorStop(.35, '#4a1622'); gr.addColorStop(1, '#14070a'); } else { gr.addColorStop(0, '#c77d12'); gr.addColorStop(.35, '#f2b736'); gr.addColorStop(1, '#a8640c'); }
      g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x - bw * .62, top + s * .95, bw * .18, bh * .8);
      if (wine) rr(g, x - nk * 1.15, top - 2, nk * 2.3, s * .45, 2, '#7a1020'); else { rr(g, x - nk * 1.2, top - s * .12, nk * 2.4, s * .2, 2, '#e8e8e8'); line(g, x - nk * 1.2, top, x - nk * 1.6, top + s * .3, '#bbb', 2); }
      rr(g, x - bw * .82, y - s * .05, bw * 1.64, s * .72, 2, wine ? '#f4ead2' : '#fff8e8');
      if (s > 12) { txf(g, wine ? 'CAHORS' : 'Jus de', x, y + s * .14, bw * .42, wine ? '#6b0f1a' : '#7a4a00', {w: 800}); txf(g, wine ? 'AOC' : 'pomme', x, y + s * .45, bw * .34, wine ? '#8a6a3a' : '#c0392b', {w: 700}); }
      break;
    }
    case 'pomme': {
      const gr = g.createRadialGradient(x - s * .35, y - s * .35, s * .1, x, y, s * 1.05); gr.addColorStop(0, '#ff8a7a'); gr.addColorStop(.55, '#d62a2a'); gr.addColorStop(1, '#8e1414');
      g.beginPath(); g.moveTo(x, y - s * .6); g.bezierCurveTo(x + s * .55, y - s * 1.05, x + s * 1.15, y - s * .4, x + s * .9, y + s * .35); g.bezierCurveTo(x + s * .7, y + s * .95, x + s * .2, y + s * .95, x, y + s * .78); g.bezierCurveTo(x - s * .2, y + s * .95, x - s * .7, y + s * .95, x - s * .9, y + s * .35); g.bezierCurveTo(x - s * 1.15, y - s * .4, x - s * .55, y - s * 1.05, x, y - s * .6); g.fillStyle = gr; g.fill();
      for (let i = 0; i < 5; i++) line(g, x - s * .5 + i * s * .25, y - s * .2, x - s * .45 + i * s * .25, y + s * .5, 'rgba(255,210,120,.18)', 1.5);
      line(g, x, y - s * .55, x + s * .12, y - s * .95, '#5a3a22', Math.max(2, s * .1)); g.beginPath(); g.ellipse(x + s * .38, y - s * .85, s * .3, s * .13, -.5, 0, Math.PI * 2); g.fillStyle = '#4c9a3c'; g.fill();
      circ(g, x - s * .4, y - s * .2, s * .16, 'rgba(255,255,255,.45)'); break;
    }
    case 'foie': glass(x, y + s * .15, s * 1.4, s * 1.1, '#e9c2a0', '#d4af37', '#fff', 'Foie gras', '#8a5a2b'); rr(g, x - s * .66, y - s * .32, s * 1.32, s * .18, 3, '#f7e7b0'); break;
    case 'saucisse': {
      g.lineCap = 'round'; g.strokeStyle = '#7a2e22'; g.lineWidth = s * .6; g.beginPath(); g.arc(x, y + s * .05, s * .7, Math.PI * .95, Math.PI * 2.05); g.stroke();
      g.strokeStyle = '#a5483a'; g.lineWidth = s * .2; g.beginPath(); g.arc(x, y - s * .05, s * .7, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 14; i++) { const a = Math.PI * (1 + i / 14), rr0 = s * (.55 + (i * 7 % 5) / 20); g.fillRect(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0, 1.8, 1.8); }
      for (const sd of [-1, 1]) { line(g, x + sd * s * .7, y + s * .05, x + sd * s * .78, y + s * .45, '#e8dcc0', 2); circ(g, x + sd * s * .7, y + s * .08, s * .3, '#6a281d'); } break;
    }
    case 'noixsac': rr(g, x - s * .75, y - s * .85, s * 1.5, s * 1.7, 5, '#efe6cf', '#b9a47a', 1.5); for (let i = 0; i < 5; i++) { ell(g, x - s * .35 + (i % 3) * s * .35, y - s * .05 + Math.floor(i / 3) * s * .4, s * .2, s * .14, '#c2985e'); }
      rr(g, x - s * .78, y - s * .95, s * 1.56, s * .25, 3, '#8a5a2b'); if (s > 12) txf(g, 'Cerneaux', x, y - s * .45, s * .3, '#6b4423', {w: 700}); break;
    case 'rocamadour': {
      ell(g, x, y + s * .3, s * 1.0, s * .38, '#d9cfae'); g.fillStyle = '#efe7cf'; g.fillRect(x - s, y - s * .05, s * 2, s * .35);
      ell(g, x, y - s * .05, s * 1.0, s * .38, '#faf6e9'); g.strokeStyle = 'rgba(170,150,110,.45)'; g.lineWidth = 1;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + (i - 1.5) * s * .3, y - s * .05, s * .18, s * .08, .3, 0, Math.PI * 2); g.stroke(); } break;
    }
    case 'truffe': {
      const gr = g.createRadialGradient(x - s * .3, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#4a3b33'); gr.addColorStop(1, '#141010');
      g.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2, rr0 = s * (.85 + (i % 2 ? .12 : 0) + Math.sin(i * 2.3) * .05); g.lineTo(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0 * .9); } g.closePath(); g.fillStyle = gr; g.fill();
      g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 7; i++) g.fillRect(x - s * .5 + (i * 29 % 10) / 10 * s, y - s * .5 + (i * 17 % 10) / 10 * s, 1.5, 1.5); break;
    }
    case 'prune': { const gr = g.createRadialGradient(x - s * .25, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#9d6fc4'); gr.addColorStop(1, '#4a1f6e');
      g.beginPath(); g.ellipse(x, y, s * .82, s * .95, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.beginPath(); g.ellipse(x - s * .08, y, s * .06, s * .8, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(40,10,60,.4)'; g.fill(); circ(g, x - s * .3, y - s * .4, s * .15, 'rgba(255,255,255,.35)'); line(g, x, y - s * .9, x + s * .05, y - s * 1.15, '#5a3a22', 1.5); break; }
    case 'figue': { const gr = g.createRadialGradient(x - s * .25, y, s * .1, x, y + s * .2, s); gr.addColorStop(0, '#8a5a8a'); gr.addColorStop(1, '#3d1f3d');
      g.beginPath(); g.moveTo(x, y - s); g.bezierCurveTo(x + s * .35, y - s * .7, x + s * .95, y - s * .1, x + s * .8, y + s * .5); g.bezierCurveTo(x + s * .6, y + s * 1.0, x - s * .6, y + s * 1.0, x - s * .8, y + s * .5); g.bezierCurveTo(x - s * .95, y - s * .1, x - s * .35, y - s * .7, x, y - s); g.fillStyle = gr; g.fill();
      line(g, x, y - s, x + s * .1, y - s * 1.2, '#5b7a3a', 2); circ(g, x - s * .3, y + s * .1, s * .14, 'rgba(255,255,255,.25)'); break; }
    case 'noix': { const gr = g.createRadialGradient(x - s * .3, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#e0bd8a'); gr.addColorStop(1, '#9a6c3c');
      g.beginPath(); g.ellipse(x, y, s * .85, s * .95, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.strokeStyle = '#7a5230'; g.lineWidth = Math.max(1, s * .12); line(g, x, y - s * .95, x, y + s * .95, '#7a5230', Math.max(1, s * .12));
      g.lineWidth = Math.max(1, s * .07); for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * s * .35, y - s * .3, s * .22, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x + d * s * .4, y + s * .35, s * .2, 0, Math.PI * 2); g.stroke(); } break; }
    case 'chataigne': { const gr = g.createRadialGradient(x - s * .3, y - s * .2, s * .1, x, y, s); gr.addColorStop(0, '#b0643a'); gr.addColorStop(1, '#4e2412');
      g.beginPath(); g.moveTo(x, y - s * .95); g.quadraticCurveTo(x + s * .25, y - s * .75, x + s * .95, y + s * .15); g.quadraticCurveTo(x + s * .9, y + s * .8, x, y + s * .8); g.quadraticCurveTo(x - s * .9, y + s * .8, x - s * .95, y + s * .15); g.quadraticCurveTo(x - s * .25, y - s * .75, x, y - s * .95); g.fillStyle = gr; g.fill();
      g.beginPath(); g.ellipse(x, y + s * .62, s * .65, s * .22, 0, 0, Math.PI * 2); g.fillStyle = '#d9b98c'; g.fill(); circ(g, x - s * .3, y - s * .1, s * .14, 'rgba(255,255,255,.45)'); line(g, x, y - s * .95, x, y - s * 1.15, '#d9b98c', 2); break; }
    case 'fraise': { g.beginPath(); g.moveTo(x, y + s * .95); g.bezierCurveTo(x - s * 1.1, y + s * .1, x - s * .8, y - s * .75, x, y - s * .6); g.bezierCurveTo(x + s * .8, y - s * .75, x + s * 1.1, y + s * .1, x, y + s * .95); g.fillStyle = '#e02a35'; g.fill();
      g.fillStyle = '#ffe680'; for (let i = 0; i < 8; i++) g.fillRect(x - s * .45 + (i % 3) * s * .4, y - s * .25 + Math.floor(i / 3) * s * .35, 1.6, 1.6);
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(x + i * s * .22, y - s * .65, s * .25, s * .1, i * .4, 0, Math.PI * 2); g.fillStyle = '#3f8f3a'; g.fill(); } break; }
    case 'pruneau': { g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, rr0 = s * (.8 + Math.sin(i * 3.1) * .1); g.lineTo(x + Math.cos(a) * rr0 * 1.1, y + Math.sin(a) * rr0 * .8); } g.closePath(); g.fillStyle = '#2a1420'; g.fill();
      g.strokeStyle = 'rgba(120,70,100,.6)'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x - s * .2 + i * s * .2, y, s * .5, -1, .6); g.stroke(); } circ(g, x - s * .35, y - s * .25, s * .12, 'rgba(255,255,255,.3)'); break; }
  }
}
const blSize = (k, W) => W * [.085, .074, .052, .037, .028][BL_PROD[k][3]];
function balanceScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const crate = i => ({x: W * (.14 + i * .24), y: H * .875, w: W * .225, h: H * .125});
  const OK = () => ({x: W * .5, y: H * .7, w: W * .46, h: H * .065});
  const RM = () => ({x: W * .135, y: H * .7, w: W * .2, h: H * .06}), CL = () => ({x: W * .865, y: H * .7, w: W * .2, h: H * .06});   // « Retirer » (le dernier produit) et « Vider » (tout le plateau)
  function drop(i, t) {
    if (S.done || S.n >= 30) return;
    const w = P.wts[i][S.cnt[i]]; S.cnt[i]++; S.n++; S.tot += w;
    S.pile.push({k: P.ks[i], i, w, t, x: (Math.random() - .5) * .9, r: (Math.random() - .5) * .5});
    S.tap = {i, t};
    L.snd('scale', BL_PROD[P.ks[i]][3] < 2 ? .8 : 1.2); L.vib(BL_PROD[P.ks[i]][3] < 2 ? 18 : 8);
  }
  function takeBack(t, all) {                         // on remet dans la cagette : le dernier produit, ou tout le plateau
    if (S.done || !S.n) return;
    for (let m = all ? S.n : 1; m > 0 && S.pile.length; m--) { const f = S.pile.pop(); S.cnt[f.i]--; S.n--; S.tot -= f.w; }
    S.back = {t, all}; S.tap = null; L.snd('whoosh'); L.vib(12);
  }
  function finish(t) { if (S.done) return; S.done = t; S.dev = Math.abs(S.tot - P.T); const d = S.dev;
    ban.show(d === 0 ? 'PILE LE POIDS !' : d <= 10 ? 'Presque parfait !' : d <= 40 ? 'Pas mal !' : S.tot > P.T ? 'Trop lourd !' : 'Pas assez !', d <= 10 ? MGOLD : d <= 40 ? MGOOD : MBAD, `${S.tot} g pour ${P.T} g`, 1.8);
    L.snd(d <= 10 ? 'fanfare' : d <= 40 ? 'ding' : 'quizKo'); if (d <= 10) fx.burst(W / 2, H * .3, 30, ['#ffd84d', '#ffffff', '#7cf08a'], 260, .9, 300, 4); }
  const ang = v => Math.PI * .75 + clamp01(v / P.max) * Math.PI * 1.5;
  return {
    dur: BL_DUR + 1.8, hint: 'Touche les cagettes, « Retirer » ou « Vider » si c’est trop lourd, puis « C’est pesé ! »', bar: t => S.done ? 0 : 1 - t / BL_DUR,
    init(w, h) { W = w; H = h; P = balancePlan(cfg.seed); S = {cnt: [0, 0, 0, 0], n: 0, tot: 0, needle: 0, nv: 0, pile: [], done: 0, dev: 0, tap: null}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.done) return;
      for (let i = 0; i < 4; i++) { const c = crate(i); if (Math.abs(x - c.x) < c.w / 2 + 4 && Math.abs(y - c.y) < c.h / 2 + 12) { drop(i, t); return; } }
      for (const [b, all] of [[RM(), false], [CL(), true]]) if (Math.abs(x - b.x) < b.w / 2 + 4 && Math.abs(y - b.y) < b.h / 2 + 8) { takeBack(t, all); return; }
      const o = OK(); if (S.n && Math.abs(x - o.x) < o.w / 2 && Math.abs(y - o.y) < o.h / 2 + 8) finish(t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      // l'aiguille : un ressort amorti qui suit le poids (et qui tremble encore un peu)
      const goal = S.tot;
      for (let i = 0; i < 2; i++) { const h = dt / 2; S.nv += (60 * (goal - S.needle) - 4.6 * S.nv) * h; S.needle += S.nv * h; }
      S.needle = Math.max(-P.max * .02, Math.min(P.max * 1.04, S.needle));
      if (S.done && t - S.done > 1.7) this.over = true;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && !S.done) { const a = plan[S.n]; if (a && t >= a.t) drop(a.i, t); else if (!a && t >= (plan.end || 0)) finish(t); }
      if (!S.done && t >= BL_DUR) finish(t);
    },
    draw(g, t) {
      const dt = 1 / 60, cx = W / 2, cy = H * .43, R0 = W * .27;
      bgLayer(g, W, H, BG, 'halle' + cfg.seed, g => {
        // la halle de Saint-Céré : charpente de chêne, tuiles, piliers de pierre, la place au fond
        g.fillStyle = vgrad(g, 0, H, ['#2c2a33', '#4a4652', '#2a2830']); g.fillRect(0, 0, W, H);
        g.fillStyle = vgrad(g, H * .12, H * .3, ['#9fc4e6', '#e8d9b8']); g.fillRect(W * .08, H * .16, W * .84, H * .14);
        for (let i = 0; i < 6; i++) { const x = W * (.1 + i * .15); rr(g, x, H * .2 - (i % 3) * H * .015, W * .13, H * .1 + (i % 3) * H * .015, 3, ['#d9c6a1', '#c9b48c', '#e3d3b2'][i % 3]); for (let j = 0; j < 2; j++) rr(g, x + W * (.02 + j * .06), H * .23 - (i % 3) * H * .015, W * .035, H * .03, 2, '#5a6e86'); }
        g.fillStyle = '#5a3e2a'; g.beginPath(); g.moveTo(0, H * .15); g.lineTo(W / 2, 0); g.lineTo(W, H * .15); g.lineTo(W, H * .2); g.lineTo(W / 2, H * .055); g.lineTo(0, H * .2); g.closePath(); g.fill();
        for (let i = 1; i < 6; i++) line(g, W * i / 6, H * .02 + Math.abs(i - 3) * H * .045, W * i / 6, H * .21, '#7a5638', 5);
        line(g, 0, H * .205, W, H * .205, '#7a5638', 8); line(g, W * .08, H * .13, W * .92, H * .13, '#6b4a30', 4);
        for (const x of [.04, .96]) { rr(g, W * x - W * .04, H * .2, W * .08, H * .8, 4, '#bfae8c'); for (let y = H * .22; y < H; y += H * .045) line(g, W * x - W * .04, y, W * x + W * .04, y, '#a29274', 1); }
        // l'auvent rayé de l'étal
        for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? '#f4efe6' : '#2f7d4f'; g.beginPath(); g.moveTo(W * (.08 + i * .084), H * .735); g.lineTo(W * (.08 + (i + 1) * .084), H * .735); g.lineTo(W * (.08 + (i + 1) * .084), H * .765); g.arc(W * (.08 + (i + .5) * .084), H * .765, W * .042, 0, Math.PI); g.closePath(); g.fill(); }
        // l'étal : planches et nappe à carreaux
        rr(g, W * .06, H * .79, W * .88, H * .21, 4, '#8a5a32'); for (let y = H * .8; y < H; y += H * .035) line(g, W * .06, y, W * .94, y, '#6f4626', 1.5);
        g.fillStyle = 'rgba(193,18,31,.85)'; g.fillRect(W * .06, H * .79, W * .88, H * .035); g.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 22; i++) if (i % 2) g.fillRect(W * .06 + i * W * .04, H * .79, W * .04, H * .0175); for (let i = 0; i < 22; i++) if (!(i % 2)) g.fillRect(W * .06 + i * W * .04, H * .8075, W * .04, H * .0175);
        // les cagettes : bois, produits, ardoise à la craie
        for (let i = 0; i < 4; i++) {
          const c = crate(i), k = P.ks[i], [nm] = BL_PROD[k], s0 = Math.min(c.w * .2, blSize(k, W) * .85);
          rr(g, c.x - c.w / 2 + 3, c.y - c.h / 2 + 6, c.w, c.h, 5, 'rgba(0,0,0,.35)');
          rr(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 5, '#d9a35b', '#8a5a2b', 2);
          for (let j = 1; j < 3; j++) line(g, c.x - c.w / 2, c.y - c.h / 2 + j * c.h / 3, c.x + c.w / 2, c.y - c.h / 2 + j * c.h / 3, '#b98544', 1.5);
          const many = BL_PROD[k][3] >= 3 ? 5 : BL_PROD[k][3] === 2 ? 3 : 2;
          for (let j = 0; j < many; j++) { const u = many === 1 ? 0 : j / (many - 1) - .5; drawProd(g, k, c.x + u * c.w * .6, c.y - c.h * .2 + (j % 2) * c.h * .1, s0); }
          rr(g, c.x - c.w * .46, c.y + c.h * .14, c.w * .92, c.h * .34, 3, '#2b2f2a', '#7a5a3a', 2);
          txf(g, nm, c.x, c.y + c.h * .31, Math.min(c.w * .14, W * .032), '#f4f1e6', {w: 700, mw: c.w * .84});
        }
        // la balance : socle émaillé, cadran crème, cerclage laiton
        rr(g, cx - W * .13, cy + R0 * .72, W * .26, H * .095, 10, '#c43a2f', '#7d1f18', 2); rr(g, cx - W * .1, cy + R0 * .72 + H * .02, W * .2, H * .03, 6, '#f2e3c4'); txf(g, 'SAINT-CÉRÉ', cx, cy + R0 * .72 + H * .035, W * .028, '#7d1f18', {w: 800});
        circ(g, cx, cy, R0 + 13, '#b4882f'); circ(g, cx, cy, R0 + 8, '#e3c06a'); circ(g, cx, cy, R0, '#fbf6e6');
        for (let v = 0; v <= P.max; v += 50) { const a = ang(v), big = v % 250 === 0; line(g, cx + Math.cos(a) * R0 * (big ? .8 : .88), cy + Math.sin(a) * R0 * (big ? .8 : .88), cx + Math.cos(a) * R0 * .95, cy + Math.sin(a) * R0 * .95, '#2b2b2b', big ? 2.5 : 1.1); if (v % 500 === 0) txf(g, v / 1000 + '', cx + Math.cos(a) * R0 * .66, cy + Math.sin(a) * R0 * .66, W * .04, '#222', {w: 700}); }
        // la commande, en rouge sur le cadran
        const aT = ang(P.T); g.beginPath(); g.arc(cx, cy, R0 * .9, aT - .05, aT + .05); g.strokeStyle = 'rgba(200,16,46,.35)'; g.lineWidth = R0 * .14; g.stroke();
        line(g, cx + Math.cos(aT) * R0 * .7, cy + Math.sin(aT) * R0 * .7, cx + Math.cos(aT) * R0 * .98, cy + Math.sin(aT) * R0 * .98, '#c8102e', 4);
        txf(g, 'kg', cx, cy + R0 * .36, W * .034, '#777', {w: 700});
      });
      // la cliente et sa commande
      { const [who, wc] = BL_WHO[P.who], bx = W * .06, by = H * .025, bw = W * .62, bh = H * .085;
        circ(g, bx + W * .07, by + bh * .55, W * .055, '#f1c9a5'); g.beginPath(); g.arc(bx + W * .07, by + bh * .47, W * .058, Math.PI, 0); g.fillStyle = P.who === 3 ? '#fff' : P.who === 2 ? '#d8d8dc' : '#5a3a28'; g.fill();
        if (P.who === 3) rr(g, bx + W * .035, by + bh * .02, W * .07, H * .03, 4, '#fff', '#ccc', 1);
        circ(g, bx + W * .05, by + bh * .6, 1.8, '#2a1c14'); circ(g, bx + W * .09, by + bh * .6, 1.8, '#2a1c14');
        rr(g, bx + W * .14, by, bw, bh, 14, 'rgba(255,253,245,.96)', wc, 2);
        g.beginPath(); g.moveTo(bx + W * .14, by + bh * .55); g.lineTo(bx + W * .115, by + bh * .7); g.lineTo(bx + W * .145, by + bh * .72); g.fillStyle = 'rgba(255,253,245,.96)'; g.fill();
        txf(g, who, bx + W * .14 + bw / 2, by + bh * .3, W * .03, '#777', {w: 700});
        txf(g, `« ${blKg(P.T)}, s’il vous plaît ! »`, bx + W * .14 + bw / 2, by + bh * .68, W * .045, '#2a1c14', {w: 800});
      }
      const an = ang(S.needle);
      line(g, cx - Math.cos(an) * R0 * .14, cy - Math.sin(an) * R0 * .14, cx + Math.cos(an) * R0 * .86, cy + Math.sin(an) * R0 * .86, '#1d1d1d', 3.5); circ(g, cx, cy, 8, '#b4882f'); circ(g, cx, cy, 4, '#5a4a20');
      // le plateau en laiton au-dessus du cadran, et la pile de produits
      const py = cy - R0 - 20 + clamp01(S.needle / P.max) * 12;
      rr(g, cx - W * .02, py, W * .04, cy - R0 - py, 2, '#8a6a25');
      ell(g, cx, py + 2, W * .31, H * .028, '#8a6a25'); ell(g, cx, py - 1, W * .3, H * .024, '#e3c06a'); ell(g, cx, py - 3, W * .26, H * .016, '#f1d88f');
      // les produits se rangent sur le plateau : 5 par rangée, les rangées s'empilent
      S.pile.forEach((f, i) => { const u = clamp01((t - f.t) / .3), sz = blSize(f.k, W) * (BL_PROD[f.k][3] === 0 ? .8 : 1), row = Math.floor(i / 5), col = i % 5;
        const x = cx + ((col - 2) * .42 + f.x * .12 + (row % 2) * .2) * W * .26 * .5 * 1.9, ty = py - 4 - sz * (BL_PROD[f.k][3] === 0 ? 1.1 : .7) - row * W * .035;
        g.save(); g.translate(x, lerp(py - H * .32, ty, easeOut(u))); g.rotate(f.r * u * (BL_PROD[f.k][3] === 0 ? .2 : 1)); drawProd(g, f.k, 0, 0, sz); g.restore(); });
      // la cagette touchée s'enfonce un peu
      if (S.tap && t - S.tap.t < .15) { const c = crate(S.tap.i); rr(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 5, null, '#fff', 3); }
      // le bouton « C'est pesé ! »
      if (!S.done) {
        const o = OK(); rr(g, o.x - o.w / 2, o.y - o.h / 2 + 5, o.w, o.h, 16, S.n ? '#1f8a45' : '#566078'); rr(g, o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 16, S.n ? '#36c46a' : '#7c86a0'); tx(g, 'C’est pesé !', o.x, o.y + 1, W * .05, '#fff', {st: false});
        for (const [b, lab, all] of [[RM(), 'Retirer', false], [CL(), 'Vider', true]]) { const on = S.n > 0, hit = S.back && S.back.all === all && t - S.back.t < .15; rr(g, b.x - b.w / 2, b.y - b.h / 2 + 4, b.w, b.h, 14, on ? '#6f4626' : '#4c4f5e'); rr(g, b.x - b.w / 2, b.y - b.h / 2 + (hit ? 3 : 0), b.w, b.h, 14, on ? '#b07a45' : '#6c7086'); tx(g, lab, b.x, b.y + 1 + (hit ? 3 : 0), W * .036, '#fff', {st: false}); }
      }
      else { rr(g, W * .2, H * .66, W * .6, H * .08, 16, '#0d1450ee'); tx(g, `${S.tot} g`, W / 2, H * .7, W * .075, S.dev <= 10 ? MGOLD : '#fff', {st: false}); }
      if (S.n) tx(g, `${S.n} produit${S.n > 1 ? 's' : ''}`, W * .92, H * .245, W * .034, '#fff', {a: 'right', sw: 3});
      fx.draw(g); ban.draw(g, W, H * .16, dt, W * .085); drawPops(g, dt);
    },
    value: t => { const d = Math.min(9999, Math.abs(S.tot - P.T)); return d * 100 + Math.min(99, Math.round(((S.done || t) || 0) * 5)); }, live: () => S.n,
    scoreTxt: () => S.done ? `${ic('scales')} ${S.tot} g` : `${ic('scales')} ? g`, endTxt: v => Math.floor(v / 100) === 0 ? 'Pile le poids demandé !' : `à ${Math.floor(v / 100)} g de la commande`,
    snap: t => [t, S.tot, S.n, S.done, ...S.cnt, ...S.pile.slice(-8).map(f => P.ks.indexOf(f.k))],
    apply(a) {
      const [, tot, n, done, c0, c1, c2, c3, ...ks] = a;
      if (n < S.n) S.pile.length = Math.max(0, n);         // le joueur a retiré des produits
      if (n > S.n) { for (let i = S.n; i < n; i++) { const k = P.ks[ks[Math.max(0, ks.length - (n - i))]] || P.ks[0]; S.pile.push({k, t: a[0], x: (Math.random() - .5) * .9, r: (Math.random() - .5) * .5}); } }
      if (done && !S.done) { S.done = done; S.dev = Math.abs(tot - P.T); ban.show(S.dev <= 10 ? 'Presque parfait !' : `${tot} g`, S.dev <= 10 ? MGOLD : '#fff', `pour ${P.T} g`, 1.4); }
      S.tot = tot; S.n = n; S.cnt = [c0, c1, c2, c3];
    },
    ai(v, salt = 1) {                                          // un bot : il trouve une combinaison qui fait exactement son poids final
      const dev = Math.floor(v / 100), r = seedR(cfg, 191 + salt), ord = [0, 1, 2, 3].sort((a, b) => P.mean[b] - P.mean[a]);
      const pre = ord.map(i => { const s = [0]; P.wts[i].forEach(x => s.push(s[s.length - 1] + x)); return s; });
      let best = null;
      for (const tgt of [P.T - dev, P.T + dev]) for (let a = 0; a <= 4; a++) for (let b = 0; b <= 14; b++) for (let c = 0; c <= 26; c++) {
        const rest = tgt - pre[0][a] - pre[1][b] - pre[2][c]; if (rest < 0) break;
        let d = 0; while (d < 40 && pre[3][d] < rest) d++;
        const gap = Math.abs(pre[3][d] - rest), n = a + b + c + d;
        if (n <= 30 && (!best || gap < best.gap || (gap === best.gap && n < best.n))) best = {c: [a, b, c, d], n, gap};
      }
      const seq = []; if (best) best.c.forEach((n, j) => { for (let k = 0; k < n; k++) seq.push(ord[j]); });
      const tEnd = Math.min(BL_DUR - .3, (v % 100) / 5 || 9), gap = seq.length ? Math.min(.9, (tEnd - 1.2) / seq.length) : 1;
      plan = seq.map((i, k) => ({i, t: 1.2 + k * gap + r() * gap * .3})); plan.end = tEnd;
    },
  };
}
PLACE_GAMES.balance = {
  name: 'La balance', rule: 'Une cliente de la halle passe commande : « 1,25 kg, s’il vous plaît ! ». Touche les cagettes de produits du Lot pour remplir le plateau, en surveillant l’aiguille (elle bouge encore un peu après chaque produit). Trop lourd ? « Retirer » enlève le dernier produit, « Vider » remet tout dans les cagettes. Quand tu penses avoir pile le poids : « C’est pesé ! ». Le poids demandé et les produits changent à chaque partie.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 999999)), key: v => -v,
  fmt: v => (Math.floor(v / 100) === 0 ? 'Pile !' : 'à ' + Math.floor(v / 100) + ' g'), sub: v => 'en ' + nf((v % 100) / 5, 1) + ' s',
  bot: c => {                                          // le bot pèse vraiment, mais lit l'aiguille avec un peu d'erreur
    const P = balancePlan(c.seed), cnt = [0, 0, 0, 0], ord = [0, 1, 2, 3].sort((a, b) => P.mean[b] - P.mean[a]); let tot = 0, n = 0, t = 1.4;
    const eye = () => (R() - .5) * Math.max(80, P.T * .09);
    ord.forEach((i, j) => {                            // sans dépasser avec les gros produits, puis au plus près avec les tout petits
      const fill = j === 3 ? .5 : 1.02;
      while (n < 30 && cnt[i] < 40 && tot + eye() + P.mean[i] * fill < P.T) { tot += P.wts[i][cnt[i]++]; n++; t += .45 + R() * .25; }
      t += .3;
    });
    return Math.min(9999, Math.abs(tot - P.T)) * 100 + Math.min(99, Math.round(Math.min(BL_DUR, t + .8) * 5));
  },
  sim: (v, c, t) => { const end = ((v % 100) / 5) * 1000; return t >= end ? {fin: v} : {v: 0}; }, dur: v => ((v % 100) / 5) * 1000 + 300,
  viz: (s, c) => s.fin !== undefined ? `<span class="mv-tag">${ic('scales')} ${Math.floor(s.fin / 100)} g</span>` : s.wait ? '<span class="mv-txt dim">…</span>' : `<span class="mv-txt">${ic('scales')} pèse…</span>`,
  scene: balanceScene,
};
