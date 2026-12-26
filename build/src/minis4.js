// ================================================================ 2. LA PISCINE : « 1, 2, 3… Moussette ! »
// La nuit, on se baigne en douce chez Moussette. Garde le doigt appuyé pour nager. Moussette, au bout du bassin, compte dos tourné…
// et se retourne d'un coup avec sa lampe torche : si tu bouges encore, t'es grillé, retour au mur. Le plus de mètres possible en 30 s.
const MS_DUR = 30, MS_LEN = 25, MS_VMAX = 7, MS_GRACE = .16;
function moussettePlan(seed) {
  const r = mulberry(seed), cyc = [];
  let t = .7;                                       // au début elle regarde (le temps de comprendre)
  cyc.push({ph: 'watch', t0: 0, d: t});
  while (t < MS_DUR + 4) {
    const fast = cyc.length > 5 && r() < .22, say = fast ? 1.6 + r() * .6 : 2.6 + r() * 2, watch = .9 + r() * .7;   // il compte longtemps : on a le temps de nager
    cyc.push({ph: 'say', t0: t, d: say}); t += say;
    cyc.push({ph: 'watch', t0: t, d: watch}); t += watch;
  }
  return cyc;
}
const msAt = (cyc, t) => { let c = cyc[0]; for (const x of cyc) { if (x.t0 <= t) c = x; else break; } return c; };
function moussetteScene(cfg, q) {
  let W, H, cyc, S, fx, ban, plan = null, wake = [], ghost = false, rivals = null, NL = 3, duckLane = 0; const Lo = mkLoud(), BG = {};
  const laneX = i => PX() + (i + .5) * PW() / NL, myLane = () => (NL - 1) / 2;
  const mcol = pcol(q), dust = [...Array(26)].map((_, i) => ({u: (i * 37 % 100) / 100, v: (i * 61 % 100) / 100, s: .5 + (i % 5) * .25}));
  const Y0 = () => H * .27, Y1 = () => H * .95, PX = () => W * .06, PW = () => W * .88;
  const swYof = (L, p) => { const k = p / MS_LEN; return L % 2 === 0 ? lerp(Y1() - H * .075, Y0() + H * .06, k) : lerp(Y0() + H * .075, Y1() - H * .06, k); };
  const swY = () => swYof(S.L, S.p);
  // les autres joueurs de la manche, dans les couloirs d'à côté : les bots nagent pour de vrai (même Moussette, même
  // plan que chez les spectateurs), les joueurs en ligne d'après ce que leur téléphone publie ; en arcade, ton record en fantôme
  function setupRivals(self) {
    rivals = [];
    const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx;   // (__thumbCtx : seulement pour fabriquer les vignettes de la salle d'arcade)
    if (self.mode || ghost || !CTX) return;
    const list = CTX.list.filter(e => e.rec || (e.q !== q && !(q && e.q.n === q.n))).slice(0, 8);
    NL = Math.max(3, list.length + 1 + (list.length % 2));            // toujours impair : tu restes au milieu (3, 5, 7 ou 9 couloirs)
    const c = (NL - 1) / 2, order = []; for (let d = 1; order.length < NL - 1; d++) order.push(c + d, c - d);   // les plus proches de toi d'abord
    list.forEach((e, i) => {
      const R = {n: e.rec ? 'Ton record' : e.q.n, col: pcol(e.q), lane: order[i], rec: !!e.rec, L: 0, p: 0, vel: 0, ph: 0, caught: 0, at: 0, sc: null, nm: e.q.n};
      if (e.q.bot && e.v !== undefined) { const sc = moussetteScene(cfg, e.q); sc.ghostly(); sc.init(W, H); sc.ai(e.v, i + 1); R.sc = sc; }
      rivals.push(R);
    });
    duckLane = [...Array(NL).keys()].reverse().find(k => k !== myLane() && !rivals.some(r => r.lane === k)) ?? -1;
  }
  function stepRivals(dt, t) {
    for (const R of rivals) {
      if (R.sc) { R.sc.step(dt, t); const G = R.sc.state(); if (G.caught > R.caught) popTxt(laneX(R.lane), swYof(G.L, G.p), 'grillé !', MBAD); Object.assign(R, {L: G.L, p: G.p, vel: G.vel, ph: G.ph, caught: G.caught}); continue; }
      const Lv = LIVE[R.nm];
      if (Lv && Lv.k === MG_CTX_gk && Lv.s && Lv !== R.lastL) {
        R.lastL = Lv; const a = Lv.s.split(',').map(Number);
        if (a.length >= 7 && a.every(isFinite)) { if (a[5] > R.caught && R.at) popTxt(laneX(R.lane), swYof(a[1], a[2]), 'grillé !', MBAD); Object.assign(R, {L: a[1], p: a[2], vel: a[3], caught: a[5], at: Lv.at}); }
      } else if (R.at) { R.p = Math.min(MS_LEN - .01, R.p + R.vel * dt * .9); R.vel *= Math.exp(-dt * 1.5); }   // entre deux nouvelles : il continue sur sa lancée
      R.ph += R.vel * dt * 1.15;
    }
  }
  let MG_CTX_gk = typeof MG_CTX !== 'undefined' && MG_CTX ? MG_CTX.gk : -1;
  const total = () => S.L * MS_LEN + S.p;
  const MX = () => W * .34, MY = () => H * .245;                      // les pieds de Moussette, au bout du bassin
  function caught(t) {
    S.caught++; S.back = .65; S.p0 = S.p; S.vel = 0; S.needUp = true; S.lastC = t; S.spot = [W / 2, swY()];
    ban.show('GRILLÉ !', DS.bad, 'retour au mur'); Lo.snd('whistle', 1.3); Lo.vib([60, 40, 60]); fx.burst(W / 2, swY(), 16, {kind: 'dot', cols: ['#ffffff', '#bfe9ff'], sp: 130, life: .6, grav: 0, sz: 4});
  }
  function phys(dt, t) {
    if (S.back > 0) { S.back -= dt; S.p = S.p0 * easeIO(Math.max(0, S.back) / .65); S.vel = 0; return; }
    const on = S.hold && !S.needUp, k = 1 - Math.exp(-dt / (on ? .12 : .09));
    S.vel += ((on ? MS_VMAX : 0) - S.vel) * k; if (S.vel < .02) S.vel = 0;
    S.p += S.vel * dt; S.ph += S.vel * dt * 1.15;
    if (S.vel > 1 && Math.random() < dt * 22) { const sd = Math.random() < .5 ? -1 : 1; wake.push({x: W / 2 + sd * W * .03, y: swY() + (S.L % 2 ? -1 : 1) * H * .05, sd, t: 0}); }
    if (S.p >= MS_LEN) { S.p -= MS_LEN; S.L++; if (!ghost) popTxt(W / 2, swY() + (S.L % 2 ? 40 : -40), 'Longueur !', MGOLD); Lo.snd('ding', 2); fx.burst(W / 2, S.L % 2 ? Y0() : Y1(), 18, {kind: 'dot', cols: ['#ffffff', '#9fdcff'], sp: 150, life: .6, grav: 0, sz: 4}); fx.burst(W / 2, S.L % 2 ? Y0() + 20 : Y1() - 20, 8, {kind: 'star', cols: ['#ffd23f', '#fff6b0'], sp: 120, life: .8, grav: 60, sz: 5}); }
  }
  // ---- le décor de nuit, en couches (dessiné une fois) : le ciel, la lune, les toits de Saint-Céré et les tours de Saint-Laurent
  // au loin, le cabanon de la piscine et son enseigne, le grillage, les haies, la plage carrelée, le bassin et ses projecteurs
  function paintNight(g) {
    const y0 = Y0(), y1 = Y1(), px = PX(), pw = PW(), ink = DS.ink;
    g.fillStyle = vgrad(g, 0, H * .2, ['#050a22', '#0d1a44', '#1d2c5e']); g.fillRect(0, 0, W, H * .2);
    for (let i = 0; i < 46; i++) { const x = (i * 97 % 100) / 100 * W, y = (i * 53 % 100) / 100 * H * .085; circ(g, x, y, i % 7 ? .7 : 1.3, i % 3 ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.9)'); }
    const mg = g.createRadialGradient(W * .86, H * .036, 2, W * .86, H * .036, W * .2); mg.addColorStop(0, 'rgba(255,248,220,.55)'); mg.addColorStop(.25, 'rgba(200,220,255,.18)'); mg.addColorStop(1, 'rgba(200,220,255,0)'); g.fillStyle = mg; g.fillRect(W * .5, 0, W * .5, H * .16);
    circ(g, W * .86, H * .036, W * .045, '#fff6d6'); circ(g, W * .845, H * .03, W * .012, 'rgba(210,200,170,.55)'); circ(g, W * .875, H * .046, W * .008, 'rgba(210,200,170,.5)');
    // la colline et les tours de Saint-Laurent, puis les toits de la ville, quelques fenêtres encore allumées
    g.fillStyle = '#1c2a55'; g.beginPath(); g.moveTo(0, H * .1); for (let i = 0; i <= 20; i++) g.lineTo(W * i / 20, H * (.072 - .022 * Math.sin(i / 20 * Math.PI * 1.1 + .2))); g.lineTo(W, H * .1); g.closePath(); g.fill();
    { const tX = W * .3, tY = H * .052; g.fillStyle = '#18234a'; g.fillRect(tX, tY - H * .03, W * .022, H * .032); g.fillRect(tX + W * .036, tY - H * .022, W * .018, H * .025); for (let i = 0; i < 3; i++) { g.fillRect(tX + i * W * .008, tY - H * .034, W * .005, H * .005); g.fillRect(tX + W * .036 + i * W * .007, tY - H * .026, W * .004, H * .005); } }
    g.fillStyle = '#141d3e'; g.beginPath(); g.moveTo(0, H * .1);
    let xx = 0; const rr0 = mulberry(5); while (xx < W) { const w = W * (.07 + rr0() * .06), hgt = H * (.012 + rr0() * .016); g.lineTo(xx, H * .088 - hgt * .3); g.lineTo(xx + w * .5, H * .088 - hgt); g.lineTo(xx + w, H * .088 - hgt * .3); xx += w; }
    g.lineTo(W, H * .1); g.closePath(); g.fill();
    for (let i = 0; i < 9; i++) rr(g, W * (.05 + i * .107 + (i % 2) * .02), H * (.084 + (i % 3) * .004), W * .012, H * .007, 1, i % 3 ? 'rgba(255,200,110,.75)' : 'rgba(255,230,160,.5)');
    // le cabanon de la piscine (à gauche) : crépi, toit de tuiles, porte, fenêtre allumée, enseigne
    const cb0 = H * .095, cb1 = H * .19;
    g.fillStyle = vgrad(g, cb0, cb1, ['#3a4566', '#2b3452']); g.fillRect(0, cb0, W * .58, cb1 - cb0);
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,255,255,.03)'; g.fillRect((i * 37 % 58) / 100 * W, cb0 + (i * 13 % 9) / 100 * H, 2, 2); }
    g.fillStyle = '#5c3b34'; g.beginPath(); g.moveTo(-W * .02, cb0 + 2); g.lineTo(W * .05, H * .072); g.lineTo(W * .55, H * .072); g.lineTo(W * .6, cb0 + 2); g.closePath(); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
    g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 1; for (let k = 1; k < 3; k++) { const yy = H * .072 + (cb0 - H * .072) * k / 3; g.beginPath(); g.moveTo(W * (.05 - k * .02), yy); g.lineTo(W * (.55 + k * .017), yy); g.stroke(); }
    rr(g, W * .07, H * .118, W * .1, H * .072, 2, '#4a3328', ink, 1.6); circ(g, W * .155, H * .155, 1.6, '#d8c08a');
    { const wg = g.createRadialGradient(W * .44, H * .135, 4, W * .44, H * .135, W * .25); wg.addColorStop(0, 'rgba(255,180,80,.35)'); wg.addColorStop(1, 'rgba(255,180,80,0)'); g.fillStyle = wg; g.fillRect(W * .15, H * .07, W * .55, H * .2); }
    rr(g, W * .39, H * .112, W * .11, H * .045, 2, '#ffcf7a', ink, 2); line(g, W * .445, H * .112, W * .445, H * .157, ink, 1.6); line(g, W * .39, H * .1345, W * .5, H * .1345, ink, 1.4);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(W * .395, H * .115, W * .015, H * .015);
    // le grillage et la bouée accrochée, à droite
    g.fillStyle = 'rgba(20,28,56,.6)'; g.fillRect(W * .58, H * .13, W * .42, cb1 - H * .13);
    g.strokeStyle = 'rgba(190,200,220,.28)'; g.lineWidth = 1; for (let x = W * .58; x < W + 20; x += 7) { g.beginPath(); g.moveTo(x, H * .13); g.lineTo(x + 18, cb1); g.moveTo(x + 18, H * .13); g.lineTo(x, cb1); g.stroke(); }
    for (const fx0 of [.58, .79, 1]) rr(g, W * fx0 - 2, H * .125, 4, cb1 - H * .125, 1, '#8a94ac');
    line(g, W * .58, H * .13, W, H * .13, '#8a94ac', 2.5);
    { const bx = W * .9, by = H * .158, r = W * .038; g.lineWidth = W * .02; for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(bx, by, r, i * Math.PI / 4, (i + 1) * Math.PI / 4); g.strokeStyle = i % 2 ? '#f4f4f0' : '#e03a3a'; g.stroke(); } g.strokeStyle = ink; g.lineWidth = 1.4; g.beginPath(); g.arc(bx, by, r + W * .01, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(bx, by, r - W * .01, 0, Math.PI * 2); g.stroke(); }
    // la plage carrelée
    g.fillStyle = vgrad(g, cb1, H, ['#26324f', '#1b2440']); g.fillRect(0, cb1, W, H - cb1);
    g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = 1; for (let x = 0; x < W; x += W * .055) { g.beginPath(); g.moveTo(x, cb1); g.lineTo(x, H); g.stroke(); } for (let y = cb1; y < H; y += W * .055) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = vgrad(g, cb1, cb1 + H * .02, ['rgba(0,0,0,.35)', 'rgba(0,0,0,0)']); g.fillRect(0, cb1, W, H * .02);
    // les haies au clair de lune, sur les côtés
    for (const sx of [0, W]) for (let y = H * .2, i = 0; y < H + 20; y += H * .046, i++) { const ox = (sx ? -1 : 1) * (i % 2 ? W * .012 : 0); circ(g, sx + ox, y, W * .066, '#0c2419'); circ(g, sx + ox + (sx ? -1 : 1) * W * .018, y - H * .012, W * .04, '#16402b'); circ(g, sx + ox + (sx ? -1 : 1) * W * .03, y - H * .02, W * .016, 'rgba(150,200,255,.16)'); }
    // le bassin : la margelle en pierre (avec son épaisseur), la paroi du fond, l'eau profonde, les projecteurs
    rr(g, px - 9, y0 - 9, pw + 18, y1 - y0 + 18, 12, 'rgba(0,0,0,.35)');
    rr(g, px - 8, y0 - 10, pw + 16, y1 - y0 + 16, 12, '#c7cdd8', ink, 2);
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px - 2, y0 - 8); g.lineTo(px + pw + 2, y0 - 8); g.stroke();
    for (let x = px + 10; x < px + pw; x += W * .07) line(g, x, y0 - 10, x, y0 - 2, 'rgba(80,90,110,.25)', 1);
    rr(g, px - 2, y0 - 2, pw + 4, y1 - y0 + 4, 7, '#7d8798');
    g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
    g.fillStyle = vgrad(g, y0, y1, ['#05344b', '#06506a', '#053d55']); g.fillRect(px, y0, pw, y1 - y0);
    g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 1; for (let x = px; x < px + pw; x += 15) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0; y < y1; y += 15) { g.beginPath(); g.moveTo(px, y); g.lineTo(px + pw, y); g.stroke(); }
    g.fillStyle = vgrad(g, y0, y0 + H * .03, ['#0e6f8c', 'rgba(14,111,140,0)']); g.fillRect(px, y0, pw, H * .03);                         // la paroi du fond, vue de haut
    g.fillStyle = vgrad(g, y1 - H * .02, y1, ['rgba(0,0,0,0)', 'rgba(0,10,20,.35)']); g.fillRect(px, y1 - H * .02, pw, H * .02);
    g.globalCompositeOperation = 'lighter';
    for (const k of [.18, .5, .82]) for (const sx of [px, px + pw]) { const ly = lerp(y0, y1, k), rg = g.createRadialGradient(sx, ly, 2, sx, ly, W * .36); rg.addColorStop(0, 'rgba(127,243,255,.5)'); rg.addColorStop(.2, 'rgba(47,201,230,.2)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = rg; g.fillRect(px, ly - W * .45, pw, W * .9); }
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < NL; i++) { const lx = laneX(i); rr(g, lx - 4, y0 + H * .06, 8, y1 - y0 - H * .12, 4, 'rgba(2,30,46,.85)'); rr(g, lx - 18, y0 + H * .06, 36, 7, 3, 'rgba(2,30,46,.85)'); rr(g, lx - 18, y1 - H * .06 - 7, 36, 7, 3, 'rgba(2,30,46,.85)');
      dsText(g, String(i + 1), lx, y1 - H * .025, W * .05, 'rgba(160,230,255,.22)', {sh: false}); }
    g.restore();
    for (const k of [.18, .5, .82]) for (const sx of [px + 2, px + pw - 2]) { const ly = lerp(y0, y1, k); ell(g, sx, ly, 4, 8, '#eaffff'); ell(g, sx, ly, 6.5, 11, 'rgba(180,250,255,.25)'); }
    // l'échelle chromée (en haut à droite) et la petite enseigne « interdit la nuit »
    for (const dx of [0, W * .045]) { g.strokeStyle = ink; g.lineWidth = 4.5; g.lineCap = 'round'; g.beginPath(); g.moveTo(px + pw - W * .1 + dx, y0 - 12); g.quadraticCurveTo(px + pw - W * .1 + dx, y0 - 1, px + pw - W * .1 + dx, y0 + H * .03); g.stroke(); g.strokeStyle = '#dfe7f2'; g.lineWidth = 2.5; g.stroke(); }
    for (let k = 0; k < 2; k++) line(g, px + pw - W * .1, y0 + H * (.012 + k * .012), px + pw - W * .055, y0 + H * (.012 + k * .012), 'rgba(220,230,242,.55)', 2);
    rr(g, W * .64, H * .2, W * .2, H * .034, 3, '#f2efe6', ink, 1.4); dsText(g, 'INTERDIT', W * .74, H * .211, W * .028, '#c0392b', {sh: false}); dsText(g, 'après 20 h', W * .74, H * .226, W * .022, '#3a3a4a', {f: DS.body, w: 800, sh: false});
    rr(g, W * .69, H * .234, W * .012, H * .012, 1, '#8a94ac'); rr(g, W * .78, H * .234, W * .012, H * .012, 1, '#8a94ac');
    dsGrain(g, W, H, .04);
  }
  // l'enseigne au néon du cabanon : elle grésille de temps en temps
  function drawNeon(g, t) {
    const flick = (t % 7.3) > 7 ? (Math.sin(t * 90) > 0 ? .25 : 1) : 1, x = W * .15, y = H * .066;
    g.save(); g.globalAlpha = flick;
    const gl = g.createRadialGradient(x, y, 2, x, y, W * .22); gl.addColorStop(0, 'rgba(90,220,255,.35)'); gl.addColorStop(1, 'rgba(90,220,255,0)'); g.fillStyle = gl; g.fillRect(x - W * .25, y - H * .05, W * .5, H * .1);
    dsText(g, 'PISCINE', x, y, W * .05, '#e8fbff', {out: 'rgba(70,200,255,.9)', ow: 4, sh: 'rgba(60,190,255,.6)'});
    g.restore();
  }
  // les reflets de lumière qui dansent au fond (un motif fait une fois, qui glisse)
  let CAUS = null;
  function caustics() {
    if (CAUS) return CAUS; const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N), a = Math.PI * 2 / N;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const v = Math.abs(Math.sin(a * 3 * i + 1.8 * Math.sin(a * 2 * j)) + Math.sin(a * 3 * j + 1.8 * Math.sin(a * 2 * i + 1))), al = Math.max(0, 1 - v * 2.6), p = (j * N + i) * 4; im.data[p] = 170; im.data[p + 1] = 245; im.data[p + 2] = 255; im.data[p + 3] = Math.round(al * 200); }
    x.putImageData(im, 0, 0); return (CAUS = c);
  }
  // ---- le nageur, vu de dessus : son ombre au fond, bonnet, épaules, crawl (un bras devant, l'autre qui tire), battements de jambes
  function drawSwimmer(g, t, o) {
    const x = o ? o.x : laneX(myLane()), y = o ? o.y : swY(), up = (o ? o.L : S.L) % 2 === 0 ? -1 : 1, s = W * .062 * (o ? o.k : 1), sw = (o ? o.vel : S.vel) > .4, ph = (o ? o.ph : S.ph) * 2.3, col = o ? o.col : mcol, ink = 'rgba(8,24,40,.75)';
    g.save(); g.translate(x, y); if (up > 0) g.rotate(Math.PI);
    g.save(); g.translate(s * .3 * -up, s * .45); g.fillStyle = 'rgba(0,16,30,.35)'; g.beginPath(); g.ellipse(0, s * 1.1, s * .62, s * 1.9, 0, 0, Math.PI * 2); g.fill(); g.restore();   // l'ombre au fond du bassin
    const skin = '#e9b892', skinD = '#c9906a', under = 'rgba(10,80,110,.32)';
    for (const sd of [-1, 1]) {
      const kick = sw ? Math.sin(t * 18 + (sd > 0 ? Math.PI : 0)) * s * .14 : 0;
      g.beginPath(); g.moveTo(sd * s * .26, s * 1.55); g.quadraticCurveTo(sd * s * .34 + kick * .5, s * 2.2, sd * s * .2 + kick, s * 2.85);
      g.strokeStyle = ink; g.lineWidth = s * .3 + 2; g.lineCap = 'round'; g.stroke(); g.strokeStyle = skinD; g.lineWidth = s * .3; g.stroke();
      ell(g, sd * s * .2 + kick, s * 2.95, s * .12, s * .2, skinD);
    }
    if (sw) { const k = (t * 3) % 1; for (let i = 0; i < 5; i++) { const a = i * 1.3 + t * 9; circ(g, Math.sin(a) * s * .45, s * 3.05 + ((k + i * .2) % 1) * s * .6, s * (.07 + (i % 3) * .04), 'rgba(255,255,255,.75)'); } }
    g.beginPath(); g.moveTo(-s * .64, s * .42); g.bezierCurveTo(-s * .7, s * .9, -s * .42, s * 1.15, -s * .38, s * 1.4); g.lineTo(s * .38, s * 1.4); g.bezierCurveTo(s * .42, s * 1.15, s * .7, s * .9, s * .64, s * .42); g.bezierCurveTo(s * .4, s * .25, -s * .4, s * .25, -s * .64, s * .42); g.closePath();
    const tg = g.createLinearGradient(-s * .7, 0, s * .7, 0); tg.addColorStop(0, skinD); tg.addColorStop(.45, skin); tg.addColorStop(1, skinD); g.fillStyle = tg; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.3; g.stroke();
    line(g, 0, s * .45, 0, s * 1.3, 'rgba(0,0,0,.1)', s * .06);
    g.beginPath(); g.moveTo(-s * .4, s * 1.32); g.lineTo(s * .4, s * 1.32); g.quadraticCurveTo(s * .44, s * 1.62, s * .3, s * 1.72); g.lineTo(-s * .3, s * 1.72); g.quadraticCurveTo(-s * .44, s * 1.62, -s * .4, s * 1.32); g.closePath();
    g.fillStyle = shade(col, -.15); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(-s * .36, s * 1.36, s * .72, s * .07);
    g.fillStyle = under; g.fillRect(-s, s * 1.1, s * 2, s * 2.2);
    const arm = (sd, a) => {
      const sx = sd * s * .58, sy = s * .45, back = a > Math.PI;
      const u = back ? 1 - (a - Math.PI) / Math.PI : a / Math.PI, reach = lerp(-1.35, 1.2, u);
      const out = back ? .3 + Math.sin(u * Math.PI) * .45 : .12 + Math.sin(u * Math.PI) * .12, ex = sx + sd * s * out, ey = sy + reach * s * .5, hx = sx + sd * s * (back ? .1 + Math.sin(u * Math.PI) * .25 : .02), hy = sy + reach * s;
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.strokeStyle = ink; g.lineWidth = s * (back ? .22 : .19) + 2; g.stroke(); g.strokeStyle = back ? skin : skinD; g.lineWidth = s * (back ? .22 : .19); g.stroke();
      ell(g, hx, hy + (reach < 0 ? -s * .07 : s * .07), s * .1, s * .15, back ? skin : skinD);
      if (back && sw) for (let i = 0; i < 3; i++) circ(g, lerp(sx, hx, .3 + i * .3) + sd * s * .1, lerp(sy, hy, .3 + i * .3), s * .05, 'rgba(232,251,255,.85)');
    };
    const a1 = sw ? ph % (Math.PI * 2) : .4, a2 = (a1 + Math.PI) % (Math.PI * 2);
    const draw2 = [[-1, a1], [1, a2]].sort((p, q2) => (p[1] > Math.PI) - (q2[1] > Math.PI));
    for (const [sd, a] of draw2) if (a <= Math.PI) arm(sd, a);
    ell(g, -s * .44, -s * .1, s * .08, s * .13, skinD); ell(g, s * .44, -s * .1, s * .08, s * .13, skinD);
    g.beginPath(); g.ellipse(0, -s * .15, s * .45, s * .53, 0, 0, Math.PI * 2); const cg = g.createRadialGradient(-s * .15, -s * .38, s * .05, 0, -s * .15, s * .58); cg.addColorStop(0, shade(col, .45)); cg.addColorStop(.6, col); cg.addColorStop(1, shade(col, -.3)); g.fillStyle = cg; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
    g.save(); g.clip(); line(g, -s * .5, -s * .3, s * .5, -s * .3, 'rgba(255,255,255,.35)', s * .08); g.restore();
    ell(g, -s * .14, -s * .4, s * .12, s * .07, 'rgba(255,255,255,.55)');
    line(g, -s * .45, -s * .02, s * .45, -s * .02, '#14161e', s * .08);
    for (const [sd, a] of draw2) if (a > Math.PI) arm(sd, a);
    if (sw) { for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * .2, -s * .7); g.quadraticCurveTo(sd * s * .62, -s * .35, sd * s * .92, s * .22); g.strokeStyle = 'rgba(235,252,255,.6)'; g.lineWidth = s * .1; g.lineCap = 'round'; g.stroke(); }
      for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 4; circ(g, Math.cos(a) * s * .6, -s * .2 + Math.sin(a) * s * .62, s * .055, 'rgba(255,255,255,.7)'); } ell(g, 0, -s * .74, s * .24, s * .07, 'rgba(235,252,255,.7)'); }
    g.restore();
  }
  // ---- Moussette, le gardien : casquette, grosse moustache, blouson kaki (« GARDIEN » dans le dos), sifflet… et sa lampe torche
  function drawMoussette(g, t) {
    const c = msAt(cyc, t), x = MX(), fy = MY(), s = H * .19, ink = DS.ink, lw = Math.max(1.5, s * .012);
    const since = t - c.t0, k = Math.min(1, since / .2);
    let face = c.ph === 'watch'; const flip = k < .5; if (flip) face = !face;
    const sx = Math.max(.18, Math.abs(Math.cos(k * Math.PI))), shout = t - S.lastC < 1;
    // il compte en hochant la tête (1… 2… 3…), il respire
    const cnt = c.ph === 'say' ? Math.floor(clamp01(since / c.d) * 4) : 0, nod = c.ph === 'say' ? Math.max(0, Math.sin((since / c.d * 4 - cnt) * Math.PI)) * .05 : 0, br = Math.sin(t * 2.4) * .006;
    dsShadow(g, x, fy, s * .26, s * .05, .55);
    g.save(); g.translate(x, fy); g.scale(sx * (1 + br), 1 - br);
    const jk = '#5f6e3c', jkD = '#434e2a', jkL = '#7d8c50', jeans = '#2f4a7a', skin = '#e8b48e', cap = '#24315c';
    const P = (pts, fill, st = true) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a * s, b * s) : g.moveTo(a * s, b * s)); g.closePath(); g.fillStyle = fill; g.fill(); if (st) { g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); } };
    // les jambes (jean) et les baskets
    for (const sd of [-1, 1]) { P([[sd * .015, -.47], [sd * .145, -.47], [sd * .13, -.05], [sd * .035, -.05]], vgrad(g, -s * .47, -s * .05, [shade(jeans, .1), jeans])); line(g, sd * .08 * s, -.44 * s, sd * .083 * s, -.08 * s, 'rgba(255,255,255,.12)', 1.2);
      g.beginPath(); g.ellipse(sd * .09 * s, -.028 * s, .085 * s, .036 * s, 0, 0, Math.PI * 2); g.fillStyle = '#f2f2f4'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); line(g, sd * .03 * s, -.02 * s, sd * .15 * s, -.02 * s, '#c0392b', 1.4); }
    // le blouson (un peu de ventre), bord-côte en bas et au col
    g.beginPath(); g.moveTo(-.17 * s, -.83 * s); g.bezierCurveTo(-.25 * s, -.7 * s, -.25 * s, -.52 * s, -.17 * s, -.44 * s); g.lineTo(.17 * s, -.44 * s); g.bezierCurveTo(.25 * s, -.52 * s, .25 * s, -.7 * s, .17 * s, -.83 * s); g.bezierCurveTo(.08 * s, -.87 * s, -.08 * s, -.87 * s, -.17 * s, -.83 * s); g.closePath();
    { const jg = g.createLinearGradient(-.24 * s, 0, .24 * s, 0); jg.addColorStop(0, jkD); jg.addColorStop(.4, jkL); jg.addColorStop(1, jkD); g.fillStyle = jg; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
    rr(g, -.17 * s, -.49 * s, .34 * s, .05 * s, 3, jkD, ink, lw * .8);
    if (face) {
      line(g, 0, -.84 * s, 0, -.49 * s, '#2a3120', 1.6);
      rr(g, -.14 * s, -.7 * s, .08 * s, .06 * s, 2, jkD, ink, lw * .7); rr(g, .06 * s, -.7 * s, .08 * s, .06 * s, 2, jkD, ink, lw * .7);
      g.strokeStyle = '#d63b3b'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-.06 * s, -.84 * s); g.quadraticCurveTo(-.02 * s, -.7 * s, .02 * s, -.66 * s); g.stroke();       // le cordon du sifflet
      rr(g, 0, -.68 * s, .05 * s, .03 * s, 2, '#d8dde6', ink, 1);
    } else {
      dsText(g, 'GARDIEN', 0, -.66 * s, s * .065, '#ffd23f', {sh: 'rgba(0,0,0,.35)', mw: .3 * s});
      line(g, -.1 * s, -.8 * s, -.08 * s, -.52 * s, 'rgba(0,0,0,.15)', 1.2); line(g, .1 * s, -.8 * s, .08 * s, -.52 * s, 'rgba(0,0,0,.15)', 1.2);
    }
    rr(g, -.09 * s, -.875 * s, .18 * s, .05 * s, 4, jkD, ink, lw * .8);
    // le cou, la tête (un peu grosse : c'est un dessin), la casquette
    rr(g, -.045 * s, -.9 * s, .09 * s, .05 * s, 2, shade(skin, -.1));
    g.save(); g.translate(0, -.98 * s); g.rotate(face ? 0 : nod);
    const hr = .12 * s;
    if (face) for (const sd of [-1, 1]) { circ(g, sd * hr * .95, hr * .1, hr * .22 + lw * .5, ink); circ(g, sd * hr * .95, hr * .1, hr * .22, shade(skin, -.06)); }
    { const sk = g.createRadialGradient(-hr * .35, -hr * .4, hr * .1, 0, 0, hr * 1.15); sk.addColorStop(0, shade(skin, .14)); sk.addColorStop(1, shade(skin, -.12)); g.beginPath(); g.ellipse(0, 0, hr * .95, hr, 0, 0, Math.PI * 2); g.fillStyle = sk; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
    if (face) {
      circ(g, -hr * .55, hr * .35, hr * .17, 'rgba(240,110,110,.3)'); circ(g, hr * .55, hr * .35, hr * .17, 'rgba(240,110,110,.3)');
      const sq = c.ph === 'watch' && k >= .5;
      for (const sd of [-1, 1]) { const ex = sd * hr * .36, ey = -hr * .05;
        if (sq) line(g, ex - hr * .12, ey, ex + hr * .12, ey + sd * 0, ink, lw * 1.4); else { g.beginPath(); g.ellipse(ex, ey, hr * .1, hr * .14, 0, 0, Math.PI * 2); g.fillStyle = ink; g.fill(); circ(g, ex - hr * .03, ey - hr * .05, hr * .04, '#fff'); }
        g.save(); g.translate(ex, -hr * .32); g.rotate(sd * (sq ? .45 : .1)); line(g, -hr * .16, 0, hr * .16, 0, '#3a2a20', lw * 2); g.restore(); }
      g.beginPath(); g.ellipse(0, hr * .18, hr * .17, hr * .14, 0, 0, Math.PI * 2); g.fillStyle = shade(skin, -.08); g.fill(); g.strokeStyle = 'rgba(28,27,58,.5)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#4a3326'; g.beginPath(); g.moveTo(0, hr * .3); g.bezierCurveTo(-hr * .3, hr * .2, -hr * .7, hr * .3, -hr * .72, hr * .55); g.bezierCurveTo(-hr * .4, hr * .5, -hr * .2, hr * .52, 0, hr * .46); g.bezierCurveTo(hr * .2, hr * .52, hr * .4, hr * .5, hr * .72, hr * .55); g.bezierCurveTo(hr * .7, hr * .3, hr * .3, hr * .2, 0, hr * .3); g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke();
      if (shout) { g.beginPath(); g.ellipse(0, hr * .68, hr * .2, hr * .15, 0, 0, Math.PI * 2); g.fillStyle = '#6b1f28'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); }
    } else {                                                                     // de dos : des cheveux courts partout, les oreilles, la nuque
      for (const sd of [-1, 1]) { circ(g, sd * hr * .95, hr * .12, hr * .2 + lw * .5, ink); circ(g, sd * hr * .95, hr * .12, hr * .2, shade(skin, -.06)); }
      g.beginPath(); g.ellipse(0, 0, hr * .95, hr, 0, 0, Math.PI * 2); g.fillStyle = vgrad(g, -hr, hr, ['#5a3e2e', '#3e2a1f']); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * hr * .3, -hr * .1); g.quadraticCurveTo(i * hr * .32, hr * .4, i * hr * .25, hr * .75); g.stroke(); }
      g.beginPath(); g.ellipse(0, hr * .86, hr * .45, hr * .16, 0, 0, Math.PI * 2); g.fillStyle = shade(skin, -.12); g.fill(); }
    // la casquette (visière devant ; de dos, la patte de réglage)
    g.beginPath(); g.ellipse(0, -hr * .45, hr * 1.0, hr * .62, 0, Math.PI, Math.PI * 2); g.lineTo(hr, -hr * .3); g.lineTo(-hr, -hr * .3); g.closePath(); g.fillStyle = cap; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    if (face) { g.beginPath(); g.ellipse(0, -hr * .32, hr * 1.12, hr * .2, 0, 0, Math.PI); g.fillStyle = shade(cap, -.15); g.fill(); g.strokeStyle = ink; g.stroke(); circ(g, 0, -hr * .78, hr * .14, '#ffd23f'); }
    else { rr(g, -hr * .3, -hr * .45, hr * .6, hr * .18, 2, 'rgba(255,255,255,.15)'); }
    g.restore();
    // les bras : de face, la lampe braquée sur le bassin (et l'autre bras qui montre, s'il a grillé quelqu'un) ; de dos, la lampe vers le cabanon
    const arm = (x1, y1, x2, y2, x3, y3) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x1 * s, y1 * s); g.quadraticCurveTo(x2 * s, y2 * s, x3 * s, y3 * s); g.strokeStyle = ink; g.lineWidth = .085 * s + lw * 2; g.stroke(); g.strokeStyle = jk; g.lineWidth = .085 * s; g.stroke(); };
    if (face) {
      if (shout) { arm(-.17, -.79, -.3, -.78, -.36, -.92); circ(g, -.36 * s, -.93 * s, .036 * s, skin); }
      else { arm(-.17, -.79, -.27, -.62, -.2, -.5); circ(g, -.2 * s, -.49 * s, .036 * s, skin); }
      arm(.17, -.79, .25, -.63, .13, -.57); circ(g, .12 * s, -.565 * s, .036 * s, skin);
      rr(g, .05 * s, -.6 * s, .12 * s, .07 * s, 3, '#2c2c34', ink, lw); circ(g, .115 * s, -.565 * s, .052 * s, '#3c3c46'); circ(g, .115 * s, -.565 * s, .035 * s, '#fff8dc');
    } else {
      arm(-.17, -.79, -.26, -.62, -.2, -.5); arm(.17, -.79, .28, -.7, .26, -.58);
      rr(g, .22 * s, -.6 * s, .08 * s, .1 * s, 3, '#2c2c34', ink, lw);
    }
    g.restore();
    return {face: c.ph === 'watch' && k >= .5, turning: k < 1, torch: [x + s * .11 * sx, fy - s * .565]};
  }
  // ---- la lampe torche : de dos elle éclaire le cabanon ; de face, le faisceau balaie le bassin et nous éblouit
  function drawBeam(g, t, M) {
    const c = msAt(cyc, t), [tx0, ty0] = M.torch;
    g.save(); g.globalCompositeOperation = 'lighter';
    if (!M.face) {
      const rg = g.createRadialGradient(W * .44, H * .12, 4, W * .44, H * .12, W * .24); rg.addColorStop(0, 'rgba(255,246,208,.4)'); rg.addColorStop(1, 'rgba(255,246,208,0)'); g.fillStyle = rg; g.fillRect(W * .15, 0, W * .6, H * .25);
    } else {
      const since = t - c.t0, sweep = clamp01((since - .1) / .25), aim = lerp(-.9, 0, easeOut(sweep)) + Math.sin(t * 1.3) * .05;
      const spread = W * .62, bx = W / 2 + aim * W, by = H * 1.02;
      for (const [sp, a] of [[1.15, .1], [1, .2], [.7, .2]]) {                     // trois couches : un faisceau aux bords doux
        const gr = g.createLinearGradient(tx0, ty0, bx, by); gr.addColorStop(0, `rgba(255,248,215,${a * 3})`); gr.addColorStop(.35, `rgba(255,245,200,${a})`); gr.addColorStop(1, `rgba(255,245,200,${a * .2})`);
        g.beginPath(); g.moveTo(tx0 - 3, ty0); g.lineTo(bx - spread * sp / 2, by); g.lineTo(bx + spread * sp / 2, by); g.lineTo(tx0 + 3, ty0); g.closePath(); g.fillStyle = gr; g.fill(); }
      for (const d of dust) { const yy = lerp(ty0, by, d.v), xx = lerp(tx0, bx, d.v) + (d.u - .5) * spread * d.v + Math.sin(t * .8 + d.u * 9) * 6; circ(g, xx, yy - ((t * 12 * d.s) % 30), 1.1 * d.s, 'rgba(255,255,255,.35)'); }
      const glare = since < .55 ? 1 - since / .55 : 0;
      const fl = g.createRadialGradient(tx0, ty0, 1, tx0, ty0, W * (.07 + glare * .45)); fl.addColorStop(0, '#ffffff'); fl.addColorStop(.15, 'rgba(255,247,216,.85)'); fl.addColorStop(1, 'rgba(255,247,216,0)'); g.fillStyle = fl; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + t * .3; line(g, tx0 - Math.cos(a) * W * .09, ty0 - Math.sin(a) * W * .09, tx0 + Math.cos(a) * W * .09, ty0 + Math.sin(a) * W * .09, 'rgba(255,247,216,.27)', 1.3); }
      if (glare > 0) { g.fillStyle = `rgba(255,250,230,${glare * .32})`; g.fillRect(0, 0, W, H); }
    }
    g.restore();
  }
  function drawWater(g, t) {
    const y0 = Y0(), y1 = Y1(), px = PX(), pw = PW();
    g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
    // les reflets des projecteurs qui dansent au fond (deux couches de motif qui glissent)
    g.globalCompositeOperation = 'lighter'; const pat = g.createPattern(caustics(), 'repeat');
    for (const [sc, sp, a] of [[1.4, 7, .2], [2.1, -5, .13]]) { g.save(); g.globalAlpha = a; g.translate(px + t * sp, y0 + t * sp * .6); g.scale(sc, sc); g.fillStyle = pat; g.fillRect(-(t * sp) / sc - 40, -(t * sp * .6) / sc - 40, pw / sc + 80, (y1 - y0) / sc + 80); g.restore(); }
    g.globalCompositeOperation = 'source-over';
    g.strokeStyle = 'rgba(143,244,255,.12)'; g.lineWidth = 2;
    for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = px; x <= px + pw; x += 8) { const y = y0 + (i + .5) * (y1 - y0) / 8 + Math.sin(x * .045 + t * 1.4 + i * 1.7) * 6 + Math.sin(x * .021 - t * .9 + i) * 5; x === px ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < 5; i++) { const yy = y0 + (y1 - y0) * .2 + i * 7, w = W * (.1 - i * .012) * (1 + Math.sin(t * 2 + i) * .15); ell(g, W * .78 + Math.sin(t * 1.5 + i) * 3, yy, w, 2.2, 'rgba(255,247,216,.33)'); }
    // le canard du couloir d'à côté (il tangue)
    if (duckLane >= 0) { const dx = laneX(duckLane) + Math.sin(t * .7) * W * .04 * 3 / NL, dy = y0 + (y1 - y0) * (.55 + Math.sin(t * .4) * .05), ro = Math.sin(t * 2.2) * .12;
      ell(g, dx + 5, dy + 8, 14, 6, 'rgba(0,16,30,.4)'); g.save(); g.translate(dx, dy); g.rotate(ro);
      g.beginPath(); g.ellipse(0, 0, 13, 9, 0, 0, Math.PI * 2); g.fillStyle = '#f6c934'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1.5; g.stroke();
      g.beginPath(); g.ellipse(-3, -1, 6, 4, -.3, 0, Math.PI * 2); g.fillStyle = '#e8b21e'; g.fill();
      circ(g, 8, -7, 7.5, DS.ink); circ(g, 8, -7, 6.5, '#f6c934'); g.beginPath(); g.ellipse(15, -6, 4.5, 2.4, 0, 0, Math.PI * 2); g.fillStyle = '#ff8a1e'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1; g.stroke();
      circ(g, 9.5, -9, 1.5, DS.ink); circ(g, 5, -10, 2, 'rgba(255,255,255,.6)'); g.restore(); }
    for (const w of wake) { w.t += 1 / 60; const k = w.t / 1.1; if (k < 1) { g.globalAlpha = .26 * (1 - k); ell(g, w.x + w.sd * k * W * .07, w.y, 4 + k * 10, 2 + k * 4, '#e6fbff'); g.globalAlpha = 1; } }
    wake = wake.filter(w => w.t < 1.1);
    g.restore();
    // les lignes d'eau (bouées, avec leur ombre au fond), les fanions de virage
    bgLayer(g, W, H, BG, 'ropes' + NL, g => { const lanesX = [...Array(NL - 1)].map((_, k) => PX() + (k + 1) * PW() / NL);
      for (const lx of lanesX) for (let y = y0 + 6; y < y1; y += 11) circ(g, lx + 4, y + 6, 4.6, 'rgba(0,16,30,.3)');
      for (const lx of lanesX) for (let y = y0 + 6, i = 0; y < y1; y += 11, i++) { const edge = y < y0 + (y1 - y0) * .2 || y > y1 - (y1 - y0) * .2, c0 = edge ? (i % 2 ? '#d62f40' : '#eef2f5') : (i % 3 ? '#2058b8' : '#eef2f5');
        const rg = g.createRadialGradient(lx - 1.5, y - 1.5, .5, lx, y, 5); rg.addColorStop(0, shade(c0, .35)); rg.addColorStop(1, shade(c0, -.25)); circ(g, lx, y, 5, 'rgba(8,24,40,.6)'); circ(g, lx, y, 4.4, rg); circ(g, lx - 1.5, y - 1.6, 1.3, 'rgba(255,255,255,.75)'); }
      for (const fy of [y0 + (y1 - y0) * .2, y1 - (y1 - y0) * .2]) { line(g, px - 4, fy, px + pw + 4, fy, 'rgba(255,255,255,.4)', 1); for (let i = 0; i < 14; i++) { const x = px + (i + .5) * pw / 14; g.beginPath(); g.moveTo(x - 6, fy); g.lineTo(x + 6, fy); g.lineTo(x, fy + 10); g.closePath(); g.fillStyle = ['#d62f40', '#eef2f5', '#2058b8'][i % 3]; g.fill(); g.strokeStyle = 'rgba(8,24,40,.5)'; g.lineWidth = 1; g.stroke(); } } });
  }
  // l'étiquette d'un nageur : sa vraie photo + son prénom, dans une pastille à sa couleur
  function swimTag(g, x, y, name, photo, col, fs, alpha = 1, gold = false) {
    g.save(); g.globalAlpha *= alpha; g.font = `800 ${fs}px ${DS.body}`;
    const r = fs * .78, tw = Math.min(PW() / NL + fs * 2, g.measureText(name).width + fs * 1.1 + r * 2), h = fs * 1.7, x0 = x - tw / 2;
    dsPanel(g, x0, y - h / 2, tw, h, {fill: gold ? DS.gold : col, r: h / 2, lip: 2, gloss: false, ew: 1.6});
    dsPortrait(g, photo, x0 + h / 2, y, r * .82, {col});
    dsText(g, name, x0 + h + (tw - h) / 2 - fs * .15, y + 1, fs, gold ? DS.ink : '#fff', {f: DS.body, w: 800, sh: gold ? false : 'rgba(0,0,0,.35)', mw: tw - h - fs * .4});
    g.restore();
  }
  const bumpL = dsBump();
  return {
    dur: MS_DUR, hint: 'Appuie pour nager · lâche quand Moussette se retourne !', skin: 'ds',
    init(w, h) { W = w; H = h; cyc = moussettePlan(cfg.seed); S = {L: 0, p: 0, vel: 0, hold: false, needUp: false, back: 0, p0: 0, caught: 0, ph: 0, lastC: -9, spot: null}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down() { if (this.mode) return; S.hold = true; if (!S.needUp) SND.stroke(); },
    up() { if (this.mode) return; S.hold = false; S.needUp = false; },
    step(dt, t) {
      if (rivals === null) setupRivals(this);
      fx.step(dt); Lo.quiet = !!this.mode;
      if (rivals.length) stepRivals(dt, t);
      if (this.mode === 'ai' && plan) {                              // un bot : il nage quand Moussette compte, s'arrête à « Mous… »
        const c = msAt(cyc, t), want = total() < plan.dist - S.vel * .09 - .05;
        S.hold = want && c.ph === 'say' && t - c.t0 > plan.react && t < c.t0 + c.d * .72 - plan.margin; S.needUp = false;
      }
      phys(dt, t);
      if (this.mode === 'ai' && plan) {                              // il s'arrête pile à sa distance (c'est son score, au centimètre)
        const d = total() > plan.dist || t >= MS_DUR - .05 ? plan.dist : -1;
        if (d >= 0 && Math.abs(total() - d) > 1e-9) { S.L = Math.floor(d / MS_LEN + 1e-9); S.p = d - S.L * MS_LEN; if (total() >= plan.dist) S.vel = 0; }
      }
      if (this.mode === 'tv') return;
      const c = msAt(cyc, t);
      if (c.ph === 'watch' && t - c.t0 > MS_GRACE && S.vel > .5 && S.back <= 0) caught(t);
    },
    draw(g, t) {
      const dt = Math.max(0, Math.min(.1, t - (this._lt || 0))); this._lt = t;
      if (rivals === null) setupRivals(this);
      bgLayer(g, W, H, BG, 'nuit' + NL + (dsFonts() ? 1 : 0), paintNight);
      for (let i = 0; i < 12; i++) { const a = .35 + .65 * Math.abs(Math.sin(t * (1.3 + i * .37) + i * 2.1)); circ(g, ((i * 61 + 13) % 100) / 100 * W, ((i * 29 + 7) % 100) / 100 * H * .06, i % 4 ? 1 : 1.5, `rgba(255,255,255,${(a * .9).toFixed(2)})`); }
      drawNeon(g, t);
      drawWater(g, t);
      const me = (q && q.n) || 'Reda', kk = {3: .88, 5: .74, 7: .6, 9: .5}[NL] || .5, fsT = W * ({3: .03, 5: .026, 7: .022, 9: .019}[NL] || .019);
      for (const R of rivals) {                                   // les autres nageurs, et leur étiquette (photo + prénom) devant le bonnet
        const x = laneX(R.lane), y = swYof(R.L, R.p), up = R.L % 2 === 0 ? -1 : 1;
        g.save(); if (R.rec) g.globalAlpha = .5; drawSwimmer(g, t, {x, y, L: R.L, vel: R.vel, ph: R.ph, col: R.col, k: kk}); g.restore();
        swimTag(g, x, y + up * W * .062 * kk * 1.45, R.n, R.nm, R.col, fsT, R.rec ? .6 : 1);
      }
      if (NL >= 7) { g.save(); const lx = laneX(myLane()), ly = swY(), k2 = NL === 7 ? .82 : .72; g.translate(lx, ly); g.scale(k2, k2); g.translate(-lx, -ly); drawSwimmer(g, t); g.restore(); } else drawSwimmer(g, t);
      if (rivals.length && !this.mode) { const up = S.L % 2 === 0 ? -1 : 1; swimTag(g, laneX(myLane()), swY() + up * W * .062 * (NL >= 7 ? .8 : 1) * 1.45, 'TOI', me, mcol, fsT * 1.05, 1, true); }
      { const c0 = msAt(cyc, t), k0 = Math.min(1, (t - c0.t0) / .2); if (!(c0.ph === 'watch' && k0 >= .5)) drawBeam(g, t, {face: false, torch: [0, 0]}); }   // de dos : la lampe éclaire le cabanon, derrière lui
      const M = drawMoussette(g, t);
      if (M.face) drawBeam(g, t, M);
      if (t - S.lastC < 1.2 && S.spot) { const k = clamp01((t - S.lastC) / 1.2); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(W / 2, swY(), 4, W / 2, swY(), W * .2); rg.addColorStop(0, `rgba(255,250,220,${.6 * (1 - k)})`); rg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); }
      // la bulle de BD : « 1, 2, 3… Mous… sette ! »
      const c = msAt(cyc, t), since = t - c.t0;
      if (c.ph === 'say' || since < .7) {
        const say = c.ph === 'say', k = say ? since / c.d : 1;
        const txt = !say ? 'Moussette !' : k < .25 ? '1…' : k < .5 ? '1, 2…' : k < .72 ? '1, 2, 3…' : 'Mous…';
        const warn = say && k >= .72, bx = W * .72, by = H * .155, sz = W * .062, shake = warn ? Math.sin(t * 40) * 1.6 : 0, pop = !say ? 1 + Math.max(0, .25 - since) * 1.2 : 1;
        g.font = `400 ${sz}px ${DS.title}`; const tw = g.measureText(txt).width + sz * 1.1, bh = sz * 1.55;
        g.save(); g.translate(bx + shake, by); g.scale(pop, pop); g.translate(-bx, -by);
        dsBubble(g, bx - tw / 2, by - bh / 2, tw, bh, [MX() + W * .06, MY() - H * .19 * .98], {fill: !say ? DS.gold : warn ? '#ffe1d6' : DS.paper});
        dsText(g, txt, bx, by + 1, sz, warn || !say ? '#d7263d' : DS.ink, {sh: false});
        g.restore();
      }
      if (c.ph === 'watch' && S.vel > .5 && S.back <= 0 && t - c.t0 < MS_GRACE) { const pu = 1 + Math.sin(t * 30) * .06; g.save(); g.translate(W / 2, swY() - (S.L % 2 ? -50 : 50)); g.scale(pu, pu); dsText(g, 'STOP !', 0, 0, W * .08, DS.bad, {out: DS.ink, ow: 5}); g.restore(); }
      if (t - S.lastC < .5) { g.fillStyle = `rgba(224,43,58,${.18 * (1 - (t - S.lastC) / .5)})`; g.fillRect(0, 0, W, H); }
      const vg = g.createRadialGradient(W / 2, H * .55, H * .3, W / 2, H * .55, H * .75); vg.addColorStop(0, 'rgba(0,0,20,0)'); vg.addColorStop(1, 'rgba(0,0,20,.5)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      // en bas : ta distance (elle rebondit à chaque longueur), et ta place dans la course
      if (!window.__thumbClean) {
        dsPill(g, W * .975, H * .972, H * .044, `${nf(total())} m`, {a: 'right', s: bumpL(S.L, t), icon: (gg, x, y, s2, col) => { gg.save(); gg.strokeStyle = col; gg.lineWidth = s2 * .14; gg.lineCap = 'round'; for (const dy of [-.18, .18]) { gg.beginPath(); for (let i = 0; i <= 8; i++) { const u = i / 8; gg.lineTo(x - s2 * .45 + u * s2 * .9, y + dy * s2 + Math.sin(u * Math.PI * 2) * s2 * .1); } gg.stroke(); } gg.restore(); }});
        if (rivals.length && !this.mode) { const mine = total(), rk = 1 + rivals.filter(R => !R.rec && R.L * MS_LEN + R.p > mine).length, n = 1 + rivals.filter(R => !R.rec).length;
          dsPill(g, W * .025, H * .972, H * .044, `${rk === 1 ? '1er' : rk + 'e'} / ${n}`, {a: 'left', fill: rk === 1 ? DS.gold : DS.paper}); }
      }
      fx.draw(g); ban.draw(g, W, H * .55, dt, W * .12); drawPops(g, dt);
    },
    value: () => Math.round(total() * 100), live: () => Math.round(total()),
    scoreTxt: () => `${ic('person-simple-swim')} ${nf(total())} m`, endTxt: v => `${nf(v / 100)} mètres`,
    snap: t => [t, S.L, S.p, S.vel, S.hold && !S.needUp ? 1 : 0, S.caught, S.back],
    apply(a) {
      const [, L, p, vel, hold, cn] = a;
      if (cn > S.caught) { S.caught = cn; S.lastC = a[0]; S.spot = [W / 2, swY()]; ban.show('GRILLÉ !', DS.bad, 'retour au mur'); fx.burst(W / 2, swY(), 16, {kind: 'dot', cols: ['#ffffff', '#bfe9ff'], sp: 130, life: .6, grav: 0, sz: 4}); }
      if (L > S.L) popTxt(W / 2, H / 2, 'Longueur !', MGOLD);
      S.L = L; S.vel = vel; S.hold = !!hold; S.needUp = false; S.back = 0; S.p = p;
    },
    ai(v, salt = 1) { const r = seedR(cfg, 53 + salt); plan = {dist: v / 100, react: .16 + r() * .1, margin: .02 + r() * .06}; },
    ghostly() { ghost = true; this.mode = 'ai'; rivals = []; },       // un adversaire qu'on fait nager dans le couloir d'à côté
    state: () => ({L: S.L, p: S.p, vel: S.vel, ph: S.ph, caught: S.caught}),
  };
}
PLACE_GAMES.moussette = {
  ghostRec: r => r.k,                                       // en arcade : ton record nage en fantôme dans le couloir d'à côté
  name: '1, 2, 3… Moussette !', rule: 'C’est la nuit, on se baigne en douce chez Moussette… Appuie pour nager, lâche pour t’arrêter. Moussette compte dos tourné, puis se retourne d’un coup avec sa lampe torche : si tu bouges encore, t’es grillé, retour au mur ! Nage le plus loin possible en 30 secondes.',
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
  viz: s => { const n = s.fin !== undefined ? s.fin / 100 : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / 110 * 88).toFixed(1)}%">${ic('person-simple-swim')}</i></span><span class="mv-txt">${s.wait ? '…' : nf(n) + ' m'}</span>`; },
  scene: moussetteScene,
};

// ================================================================ 3. LE TENNIS : « L'échange »
// La balle arrive à gauche ou à droite : touche ce côté de l'écran au moment où elle entre dans le rond.
// Pile dans le temps : 2 points, sinon 1. Ça accélère à chaque échange ; une faute et on reprend au service.
const TN_DUR = 30, TN_WIN = .17, TN_PERF = .06;
const tnFly = k => Math.max(.5, 1.15 * Math.pow(.94, k));      // durée du trajet vers moi, au k-ième échange
function tennisSides(seed) { const r = mulberry(seed), out = []; let last = 0; for (let i = 0; i < 200; i++) { let s = r() < .5 ? -1 : 1; if (i > 1 && s === last && r() < .35) s = -s; out.push(s); last = s; } return out; }
// ---- les dessins du tennis : un membre arrondi (bras, jambe), la raquette, un joueur de dos ou de face, ses gestes
function tnLimb(g, x1, y1, x2, y2, w1, w2, c) {
  const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a);
  g.beginPath(); g.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); g.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2); g.arc(x2, y2, w2 / 2, a + Math.PI / 2, a - Math.PI / 2, true); g.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); g.arc(x1, y1, w1 / 2, a - Math.PI / 2, a + Math.PI / 2, true); g.closePath();
  g.fillStyle = c; g.fill(); g.strokeStyle = 'rgba(60,30,15,.22)'; g.lineWidth = 1; g.stroke();
}
function tnRacket(g, hx, hy, ang, L, flat, frame) {          // manche à grip, cœur en V, tamis cordé
  const ca = Math.cos(ang), sa = Math.sin(ang), at = d => [hx + ca * d * L, hy + sa * d * L];
  const [e1x, e1y] = at(-.08), [e2x, e2y] = at(.36), [tx, ty] = at(.52), [cx, cy] = at(.76);
  line(g, e1x, e1y, e2x, e2y, '#202128', L * .075); for (let k = 0; k < 4; k++) { const [a1, b1] = at(-.04 + k * .09); line(g, a1 - sa * L * .035, b1 + ca * L * .035, a1 + sa * L * .035, b1 - ca * L * .035, '#ffffff55', 1); }
  for (const sd of [-1, 1]) line(g, e2x, e2y, tx + sa * sd * L * .1 * flat, ty - ca * sd * L * .1 * flat, frame, L * .045);
  g.save(); g.translate(cx, cy); g.rotate(ang);
  g.beginPath(); g.ellipse(0, 0, L * .25, L * .17 * flat, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.12)'; g.fill();
  g.save(); g.clip(); g.strokeStyle = 'rgba(245,245,235,.75)'; g.lineWidth = .9;
  for (let k = -5; k <= 5; k++) { g.beginPath(); g.moveTo(k * L * .045, -L * .2); g.lineTo(k * L * .045, L * .2); g.stroke(); g.beginPath(); g.moveTo(-L * .3, k * L * .032 * flat); g.lineTo(L * .3, k * L * .032 * flat); g.stroke(); }
  g.restore();
  g.beginPath(); g.ellipse(0, 0, L * .25, L * .17 * flat, 0, 0, Math.PI * 2); g.strokeStyle = frame; g.lineWidth = L * .05; g.stroke();
  g.beginPath(); g.ellipse(0, 0, L * .25, L * .17 * flat, 0, Math.PI * 1.1, Math.PI * 1.6); g.strokeStyle = '#ffffff66'; g.lineWidth = L * .015; g.stroke();
  g.restore();
}
// un joueur : (x, y) = entre ses pieds, s = sa taille ; pose = {hand:[x,y], ang, flat, two} en fractions de s
function tnPlayer(g, x, y, s, back, shirt, hair, pose, bob) {
  const skin = '#e3ad86', skinD = '#c98d66', X = v => x + v * s, Y = v => y - v * s + bob;
  ell(g, x, y + 2, s * .2, s * .04, 'rgba(60,25,10,.3)');
  // les jambes (genoux pliés), chaussettes et chaussures
  for (const sd of [-1, 1]) {
    tnLimb(g, X(sd * .07), Y(.47), X(sd * .1), Y(.25), s * .085, s * .07, skin);
    tnLimb(g, X(sd * .1), Y(.25), X(sd * .085), Y(.06), s * .07, s * .05, skinD);
    tnLimb(g, X(sd * .085), Y(.1), X(sd * .085), Y(.05), s * .055, s * .052, '#f4f4f2');
    ell(g, X(sd * .09), Y(.025), s * .055, s * .028, back ? '#e9e9ee' : '#ffffff'); ell(g, X(sd * .09), Y(.02), s * .05, s * .012, '#4a5ad8');
  }
  // le short blanc
  g.beginPath(); g.moveTo(X(-.13), Y(.57)); g.lineTo(X(.13), Y(.57)); g.lineTo(X(.15), Y(.42)); g.lineTo(X(.02), Y(.43)); g.lineTo(X(0), Y(.47)); g.lineTo(X(-.02), Y(.43)); g.lineTo(X(-.15), Y(.42)); g.closePath(); g.fillStyle = '#f6f6f3'; g.fill(); g.strokeStyle = '#00000018'; g.stroke();
  // le bras qui ne tient pas la raquette (derrière, s'il est de dos)
  const sh = sd => [X(sd * .15), Y(.77)], [hx, hy] = [X(pose.hand[0]), Y(pose.hand[1])];
  const arm = (sd, tx, ty) => { const [sx, sy] = sh(sd), mx = (sx + tx) / 2 + sd * s * .07, my = (sy + ty) / 2 + s * .04; tnLimb(g, sx, sy, mx, my, s * .07, s * .06, skin); tnLimb(g, mx, my, tx, ty, s * .06, s * .05, skin); circ(g, tx, ty, s * .035, skinD); tnLimb(g, sx, sy, sx + (mx - sx) * .45, sy + (my - sy) * .45, s * .085, s * .078, shirt); };
  const free = pose.two ? [hx - s * .02, hy + s * .03] : [X(-.19 * (pose.hand[0] > 0 ? 1 : -1)), Y(.55)];
  const freeSd = pose.hand[0] > 0 ? -1 : 1;
  if (back) arm(freeSd, free[0], free[1]);
  // le torse (t-shirt à la couleur du joueur)
  g.beginPath(); g.moveTo(X(-.17), Y(.79)); g.quadraticCurveTo(X(-.19), Y(.66), X(-.13), Y(.55)); g.lineTo(X(.13), Y(.55)); g.quadraticCurveTo(X(.19), Y(.66), X(.17), Y(.79)); g.quadraticCurveTo(X(0), Y(.84), X(-.17), Y(.79)); g.closePath();
  const tg = g.createLinearGradient(X(-.18), 0, X(.18), 0); tg.addColorStop(0, shade(shirt, -.22)); tg.addColorStop(.5, shirt); tg.addColorStop(1, shade(shirt, -.28)); g.fillStyle = tg; g.fill();
  if (!back) { g.beginPath(); g.moveTo(X(-.05), Y(.81)); g.lineTo(X(0), Y(.76)); g.lineTo(X(.05), Y(.81)); g.strokeStyle = '#ffffff99'; g.lineWidth = 2; g.stroke(); }
  else { line(g, X(0), Y(.78), X(0), Y(.58), '#00000014', 2); }
  // le cou et la tête
  tnLimb(g, X(0), Y(.8), X(0), Y(.85), s * .055, s * .05, skinD);
  circ(g, X(0), Y(.91), s * .075, skin);
  ell(g, X(-.074), Y(.905), s * .014, s * .022, skinD); ell(g, X(.074), Y(.905), s * .014, s * .022, skinD);
  if (back) { g.beginPath(); g.arc(X(0), Y(.915), s * .076, Math.PI * .9, Math.PI * 2.1); g.fillStyle = hair; g.fill(); rr(g, X(-.076), Y(.935), s * .152, s * .018, 2, '#ffffff'); }
  else { g.beginPath(); g.arc(X(0), Y(.925), s * .077, Math.PI, Math.PI * 2); g.fillStyle = hair; g.fill(); circ(g, X(-.026), Y(.905), s * .009, '#2a1c14'); circ(g, X(.026), Y(.905), s * .009, '#2a1c14'); g.beginPath(); g.arc(X(0), Y(.89), s * .022, .2, Math.PI - .2); g.strokeStyle = '#8a4b38'; g.lineWidth = 1.2; g.stroke(); }
  // le bras de la raquette, et la raquette
  const racketFirst = back && pose.behind;
  if (racketFirst) tnRacket(g, hx, hy, pose.ang, s * .36, pose.flat, '#e8452e');
  arm(-freeSd, hx, hy);
  if (pose.two && back) { const [sx, sy] = sh(freeSd); tnLimb(g, sx, sy, hx - s * .015, hy + s * .02, s * .06, s * .05, skin); }
  if (!racketFirst) tnRacket(g, hx, hy, pose.ang, s * .36, pose.flat, '#e8452e');
  if (!back) arm(freeSd, free[0], free[1]);
}
// la pose du joueur (de dos) : prêt, préparation du coup du côté de la balle, frappe et accompagnement
function tnPose(t, b, sw) {
  const ready = {hand: [.2, .57], ang: -Math.PI / 2 + .4, flat: .75};
  const prep = sd => sd > 0 ? {hand: [.33, .7], ang: -.35, flat: .35, behind: true} : {hand: [-.3, .68], ang: Math.PI + .35, flat: .35, two: true, behind: true};
  const follow = sd => sd > 0 ? {hand: [-.14, .84], ang: -Math.PI + .5, flat: .6, behind: true} : {hand: [.14, .84], ang: -.5, flat: .6, two: true, behind: true};
  const TAU = Math.PI * 2, lerpA = (x, y, k) => x + ((((y - x) % TAU) + TAU * 1.5) % TAU - Math.PI) * k;   // l'angle tourne par le plus court
  const mix = (a, c, k) => ({hand: [lerp(a.hand[0], c.hand[0], k), lerp(a.hand[1], c.hand[1], k)], ang: lerpA(a.ang, c.ang, k), flat: lerp(a.flat, c.flat, k), two: k < .5 ? a.two : c.two, behind: k < .5 ? a.behind : c.behind});
  if (sw && t - sw.t < .35) { const u = easeOut((t - sw.t) / .35), sd = sw.side, hit = {hand: [sd * .24, .64], ang: sd > 0 ? -.1 : Math.PI + .1, flat: .95, two: sd < 0}; return u < .3 ? mix(prep(sd), hit, u / .3) : mix(hit, follow(sd), (u - .3) / .7); }
  if (sw && t - sw.t < .7) return mix(follow(sw.side), ready, (t - sw.t - .35) / .35);
  if (b && b.dir === 1) { const arr = b.t0 + b.T, k = clamp01((t - (arr - .6)) / .45); return mix(ready, prep(b.side), easeIO(k)); }
  return ready;
}
const TN_LOB = 1.35, TN_SMASH_T = .6, TN_SW = .065;             // la chandelle (plus lente, plus haute) ; le smash part très vite ; le glissé qui fait smasher
// la suite des balles de la machine : de temps en temps, une chandelle à smasher (jamais deux d'affilée, jamais au début)
function tennisTypes(seed) { const r = mulberry((seed ^ 0x10b5) >>> 0), out = []; for (let i = 0; i < 200; i++) out.push(i > 2 && out[i - 1] !== 'lob' && r() < .2 ? 'lob' : 'n'); return out; }
// le déroulé d'une partie selon les décisions (pour les bots) : renvoie points et meilleur échange
function tennisRun(sides, decide, types) {
  let t = .75, k = 0, i = 0, pts = 0, best = 0, hits = 0;        // t : départ de la balle vers moi (comme dans la scène)
  while (t < TN_DUR) {
    const lob = !!types && types[i % types.length] === 'lob', T = tnFly(k) * (lob ? TN_LOB : 1), arr = t + T;
    if (arr + TN_WIN > TN_DUR) break;
    const d = decide(i, k, hits, lob);
    if (d === 'miss') { t = arr + TN_WIN + 1.35; k = 0; if (t - .75 > TN_DUR - 1.2) break; }
    else { pts += d === 'smash' ? 3 : d === 'perf' ? 2 : 1; hits++; best = Math.max(best, k + 1); t = arr + (d === 'perf' || d === 'smash' ? 0 : .09) + tnFly(k) * .75 * (d === 'smash' ? TN_SMASH_T : 1); k++; }
    i++;
  }
  return {pts, best, hits};
}
// la machine lance-balles du club, au fond du court : un caisson sur roulettes, le panier de balles, le canon qui vise
function tnMachine(g, x, y, s, aim, lob, shotK) {
  const ink = DS.ink, rec = shotK < 1 ? Math.sin(shotK * Math.PI) * s * .05 : 0;
  dsShadow(g, x, y + s * .02, s * .5, s * .09, .35);
  for (const sd of [-1, 1]) { circ(g, x + sd * s * .3, y - s * .02, s * .07 + 1.4, ink); circ(g, x + sd * s * .3, y - s * .02, s * .07, '#2a2a33'); circ(g, x + sd * s * .3, y - s * .02, s * .025, '#9aa0aa'); }
  rr(g, x - s * .38, y - s * .42, s * .76, s * .36, s * .06, '#2f6fd0', ink, 1.6); rr(g, x - s * .34, y - s * .4, s * .68, s * .08, s * .04, 'rgba(255,255,255,.25)');
  rr(g, x - s * .22, y - s * .3, s * .44, s * .12, s * .03, '#fffaf0', ink, 1.2); dsText(g, 'MAURY', x, y - s * .24, s * .08, '#2f6fd0', {sh: false});
  g.beginPath(); g.moveTo(x - s * .3, y - s * .42); g.lineTo(x - s * .36, y - s * .62); g.lineTo(x + s * .36, y - s * .62); g.lineTo(x + s * .3, y - s * .42); g.closePath(); g.fillStyle = 'rgba(220,236,246,.55)'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
  for (let i = 0; i < 7; i++) { const bx = x + (i - 3) * s * .09, by = y - s * (.5 + (i % 2) * .05); circ(g, bx, by, s * .05 + 1, ink); circ(g, bx, by, s * .05, '#e2ec3a'); }
  g.save(); g.translate(x, y - s * .38 + rec * .3); g.rotate(aim * .35); const L = s * (lob ? .32 : .26) - rec;
  rr(g, -s * .07, -s * .02, s * .14, L * .2 + s * .08, s * .03, '#2a2a33', ink, 1.4);
  g.rotate(Math.PI); rr(g, -s * .06, 0, s * .12, L, s * .04, '#3a3a46', ink, 1.6); rr(g, -s * .075, L - s * .05, s * .15, s * .06, s * .02, '#e8453c', ink, 1.2);
  g.restore();
  if (shotK < .5) { const k = shotK / .5; g.globalAlpha = 1 - k; circ(g, x + aim * s * .1, y - s * .38 + s * .3 * (1 + k), s * (.08 + k * .12), 'rgba(255,255,255,.85)'); g.globalAlpha = 1; }
}
function tnCourt(g, W, H, P) {                      // le court de terre battue sous la colline des Tours de Saint-Laurent (mis en cache)
  const PY = v => H * (.2 + .72 * v), ink = DS.ink;
  // le ciel de fin d'après-midi, la colline boisée et les deux tours, les arbres, le brise-vent vert du club
  g.fillStyle = vgrad(g, 0, H * .2, ['#7fbcea', '#bfe0f4', '#ffe6bd']); g.fillRect(0, 0, W, H * .2);
  g.beginPath(); g.moveTo(0, H * .14); g.bezierCurveTo(W * .2, H * .11, W * .42, H * .05, W * .62, H * .055); g.bezierCurveTo(W * .8, H * .06, W * .92, H * .1, W, H * .12); g.lineTo(W, H * .2); g.lineTo(0, H * .2); g.closePath();
  g.fillStyle = vgrad(g, H * .05, H * .2, ['#7d9a5e', '#5f7f4c']); g.fill(); g.strokeStyle = 'rgba(28,27,58,.5)'; g.lineWidth = 1.5; g.stroke();
  const rnd = mulberry(5); for (let i = 0; i < 40; i++) { const x = rnd() * W, top = H * (.14 - .085 * Math.sin(Math.PI * Math.min(1, x / (W * 1.25)))), y = top + H * (.008 + rnd() * .05); circ(g, x, y, W * (.012 + rnd() * .01), ['#6f8a52', '#8a9a62', '#5a744a'][i % 3]); }
  for (const [dx, hh, ww] of [[-.035, .055, .042], [.03, .045, .036]]) { const x = W * (.62 + dx), top = H * (.06 - hh * .55), w = W * ww; rr(g, x - w / 2 - 1.2, top - 1.2, w + 2.4, H * hh + 2.4, 2, ink); rr(g, x - w / 2, top, w, H * hh, 1, vgrad(g, top, top + H * hh, ['#e0cca4', '#b9a37c'])); for (let k = 0; k < 4; k++) { rr(g, x - w / 2 + k * w / 3.5 - .8, top - H * .007 - .8, w / 7 + 1.6, H * .007 + .8, 1, ink); rr(g, x - w / 2 + k * w / 3.5, top - H * .007, w / 7, H * .007, 1, '#d8c49c'); } rr(g, x - w * .08, top + H * hh * .3, w * .16, H * hh * .2, w * .08, '#3a3040'); }
  for (let i = 0; i < 9; i++) { const x = (i + .3) * W / 8, y = H * (.11 + (i % 3) * .012), r = W * .085; circ(g, x, y, r + 1.5, ink); circ(g, x, y, r, i % 2 ? '#3d7f46' : '#4b8f4f'); circ(g, x - r * .3, y - r * .35, r * .3, 'rgba(255,255,255,.12)'); }
  g.fillStyle = vgrad(g, H * .115, H * .205, ['#24694a', '#1a5038']); g.fillRect(0, H * .115, W, H * .09); line(g, 0, H * .115, W, H * .115, ink, 1.6);
  for (let x = 0; x <= W; x += W / 6) line(g, x, H * .115, x, H * .205, '#123a26', 3);
  for (const [cx, t1] of [[W * .16, 'TENNIS CLUB'], [W * .84, 'SAINT-CÉRÉ']]) { rr(g, cx - W * .13, H * .138, W * .26, H * .036, 7, '#fffaf0', ink, 1.6); dsText(g, t1, cx, H * .156, H * .016, '#1a5038', {sh: false, mw: W * .24}); }
  // la terre battue, brossée
  g.fillStyle = vgrad(g, H * .2, H, ['#c25c2c', '#dc773e']); g.fillRect(0, H * .2, W, H * .8); line(g, 0, H * .2, W, H * .2, ink, 1.6);
  for (let i = 0; i < 60; i++) { const v = (i * 37 % 100) / 100, x = ((i * 61) % 100) / 100; ell(g, x * W, PY(v), 14 + v * 34, 2 + v * 3, i % 2 ? '#cc6835' : '#b9562a'); }
  g.lineJoin = 'round';
  const quad = (x0, x1, v0, v1) => { const a = P(x0, v0), b = P(x1, v0), c = P(x1, v1), d = P(x0, v1); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...d); g.closePath(); g.stroke(); };
  const lines = (col, w) => { g.strokeStyle = col; g.lineWidth = w; quad(-1, 1, 0, 1); quad(-.78, .78, 0, 1); g.beginPath(); g.moveTo(...P(-.78, .26)); g.lineTo(...P(.78, .26)); g.moveTo(...P(-.78, .74)); g.lineTo(...P(.78, .74)); g.moveTo(...P(0, .26)); g.lineTo(...P(0, .74)); g.moveTo(...P(0, 0)); g.lineTo(...P(0, .02)); g.moveTo(...P(0, 1)); g.lineTo(...P(0, .97)); g.stroke(); };
  lines('rgba(120,50,20,.35)', 4.4); lines('#f8f1e6', 2.6);
  // le filet : ombre, mailles, bande blanche, poteaux
  const [nlx, ny] = P(-1.1, .5), [nrx] = P(1.1, .5), nh = H * .055;
  g.fillStyle = 'rgba(80,30,10,.3)'; g.beginPath(); g.moveTo(nlx, ny); g.lineTo(nrx, ny); g.lineTo(nrx + 6, ny + 9); g.lineTo(nlx - 6, ny + 9); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(25,25,30,.75)'; g.lineWidth = .8; for (let x = nlx; x < nrx; x += 4.5) { g.beginPath(); g.moveTo(x, ny - nh); g.lineTo(x, ny); g.stroke(); } for (let y = ny - nh; y < ny; y += 4.5) { g.beginPath(); g.moveTo(nlx, y); g.lineTo(nrx, y); g.stroke(); }
  rr(g, nlx, ny - nh - 3, nrx - nlx, 5, 2, '#fbfbf7', ink, 1.2); rr(g, nlx - 3, ny - nh - 5, 6, nh + 7, 2, '#2c3a33', ink, 1.2); rr(g, nrx - 3, ny - nh - 5, 6, nh + 7, 2, '#2c3a33', ink, 1.2);
  const ux = nrx + W * .04; line(g, ux, ny, ux + 4, ny - H * .1, ink, 5); line(g, ux, ny, ux + 4, ny - H * .1, '#24694a', 3); line(g, ux + 14, ny, ux + 10, ny - H * .1, ink, 5); line(g, ux + 14, ny, ux + 10, ny - H * .1, '#24694a', 3); rr(g, ux - 2, ny - H * .12, 20, H * .025, 3, '#24694a', ink, 1.4); line(g, ux, ny - H * .06, ux + 14, ny - H * .06, '#24694a', 2);
  dsGrain(g, W, H, .04); dsVignette(g, W, H, .22);
}
// la balle de tennis (ombre au sol, traînée, reflet) ; gold : la balle du smash, en feu
function tnBall(g, ball, trail, hot) {
  trail.forEach(([px, py], i) => circ(g, px, py, ball.r * (.4 + i * .1), hot ? `rgba(255,${150 + i * 15},60,${i * .1})` : `rgba(255,255,225,${i * .07})`));
  ell(g, ball.x, ball.y, ball.r * 1.1, ball.r * .4, 'rgba(70,25,5,.35)');
  circ(g, ball.x, ball.y - ball.z, ball.r + 1.4, DS.ink);
  const bg2 = g.createRadialGradient(ball.x - ball.r * .3, ball.y - ball.z - ball.r * .3, 1, ball.x, ball.y - ball.z, ball.r); bg2.addColorStop(0, '#f7ff9a'); bg2.addColorStop(1, '#c8d62a');
  g.beginPath(); g.arc(ball.x, ball.y - ball.z, ball.r, 0, Math.PI * 2); g.fillStyle = bg2; g.fill();
  g.beginPath(); g.arc(ball.x - ball.r * .9, ball.y - ball.z, ball.r * .85, -.8, .8); g.strokeStyle = '#ffffffdd'; g.lineWidth = Math.max(1, ball.r * .14); g.stroke();
}
// la bulle de la chandelle, dessinée par-dessus le joueur
function tnLobPill(g, W, H, b, t) {
  const incoming = b && b.dir === 1 && !b.dead && t > b.t0 + b.T * .35, inWin = incoming && Math.abs(b.t0 + b.T - t) <= TN_WIN;
  if (incoming && (b.lob || b.q === 3)) dsPill(g, W / 2, H * .935, H * .042, inWin ? 'SMASH ! Glisse vers le haut' : 'Chandelle ! Prépare le smash', {fill: inWin ? DS.gold : DS.paper});
}
// le guide pour frapper : la moitié d'écran du côté de la balle, ou (chandelle) le rond du smash au milieu, avec la flèche vers le haut
function tnGuide(g, W, H, P, b, t, HX, myV, BZ) {
  const ink = DS.ink, incoming = b && b.dir === 1 && !b.dead && t > b.t0 + b.T * .35, arr = b ? b.t0 + b.T : 0, rem = arr - t, inWin = incoming && Math.abs(rem) <= TN_WIN, lob = b && (b.lob || b.q === 3);
  if (incoming && lob) {
    const pul = 1 + Math.sin(t * 14) * .06, c = inWin ? DS.gold : '#ffffff';
    const gg = g.createLinearGradient(0, H, 0, H * .62); gg.addColorStop(0, `rgba(255,210,63,${inWin ? .4 : .18})`); gg.addColorStop(1, 'rgba(255,210,63,0)');
    g.fillStyle = gg; g.fillRect(0, H * .62, W, H * .38);
    for (const cx of [W * .13, W * .87]) for (let k = 0; k < 3; k++) { const yy = H * .86 - k * H * .045 - ((t * 2) % 1) * H * .02, s2 = W * .055 * pul; g.beginPath(); g.moveTo(cx - s2, yy + s2 * .5); g.lineTo(cx, yy - s2 * .3); g.lineTo(cx + s2, yy + s2 * .5); g.strokeStyle = ink; g.lineWidth = 9; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); }
  } else {
    for (const sd of [-1, 1]) {
      const on = incoming && b.side === sd, ex = sd < 0 ? 0 : W, c = on ? (inWin ? '124,240,138' : '255,255,255') : '';
      if (on) {
        const gg = g.createLinearGradient(ex, 0, W / 2, 0); gg.addColorStop(0, `rgba(${c},${inWin ? .38 : .22})`); gg.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = gg; g.fillRect(Math.min(ex, W / 2), H * .66, W / 2, H * .34);
        const ax = sd < 0 ? W * .06 : W * .94, ay = H * .84, pul = 1 + Math.sin(t * 14) * .08;
        for (let k = 0; k < 3; k++) { const xx = ax - sd * k * W * .035, s2 = W * .03 * pul; g.beginPath(); g.moveTo(xx - sd * s2 * .6, ay - s2); g.lineTo(xx + sd * s2 * .4, ay); g.lineTo(xx - sd * s2 * .6, ay + s2); g.strokeStyle = ink; g.lineWidth = 8; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(); g.strokeStyle = `rgba(${c},${.95 - k * .28})`; g.lineWidth = 4.5; g.stroke(); }
        if (inWin) dsText(g, 'TAPE !', sd < 0 ? W * .17 : W * .83, H * .76, W * .065, DS.good, {out: ink, ow: 4});
      }
      dsPill(g, sd < 0 ? W * .16 : W * .84, H * .972, H * .03, sd < 0 ? '◀ REVERS' : 'COUP DROIT ▶', {fill: on ? DS.gold : 'rgba(255,250,240,.6)'});
    }
  }
  if (incoming) {
    const [hx, hy0] = lob ? [W / 2, P(0, myV)[1]] : P(b.side * HX, myV), hy = hy0 - BZ * H * (lob ? 2.2 : 1), R0 = W * (lob ? .09 : .075), rad = R0 * (1 + Math.max(0, rem) * 1.5);
    const colr = inWin ? (lob || Math.abs(rem) <= TN_PERF ? DS.gold : '#7cf08a') : '#ffffff';
    g.beginPath(); g.arc(hx, hy, R0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = inWin ? 7 : 5; g.stroke(); g.strokeStyle = colr; g.lineWidth = inWin ? 4 : 2.5; g.stroke();
    if (rem > -TN_WIN) { g.beginPath(); g.arc(hx, hy, rad, 0, Math.PI * 2); g.strokeStyle = inWin ? colr : 'rgba(255,255,255,.75)'; g.lineWidth = 2.5; g.stroke(); }
  }
}
// ---------------------------------------------------------------- le vrai match, en duel : l'un contre l'autre, premier à 5 points
// En ligne, chaque téléphone ne décide que de SES coups (frappe réussie ou faute) et les publie dans son état « live » ;
// l'autre voit la balle partir vers lui dès qu'il le reçoit. À la fin, chacun annonce ses fautes : sa parole fait foi.
// Contre un bot, c'est le téléphone du joueur qui fait jouer le bot. Bots entre eux : la partie sort de la graine.
const TNV_PTS = 5, TNV_DUR = 120, TNV_BASE = 200000;
const tnvSide = () => Math.random() < .5 ? -1 : 1;
const tnvEnc = (p, c) => TNV_BASE + 10 * Math.min(9, p) + Math.min(9, c);
const tnvDec = v => v >= TNV_BASE ? {p: Math.floor((v - TNV_BASE) / 10) % 10, c: (v - TNV_BASE) % 10} : {p: 0, c: TNV_PTS};
const tnvOn = (cfg, q) => !!(cfg && Array.isArray(cfg.vs) && q && cfg.vs.indexOf(q.n) >= 0);
// tout le monde joue par matchs à deux : le match de ce joueur (sa graine, son adversaire), sinon la config telle quelle
const tnvCfg = (cfg, q) => { const p = cfg && cfg.pairs && q && cfg.pairs.find(x => x.vs.includes(q.n)); return p ? {...cfg, ...p, pairs: null, order: null} : cfg; };
// une partie entière, avec ses temps : win = la suite des gagnants des points (0/1, index dans cfg.vs), sinon tirée aux niveaux
function tnvMatch(cfg, win) {
  const r = seedR(cfg, win ? 909 : 404), sk = cfg.sk || [.86, .86], pts = [0, 0], pp = [];
  let t = 0;
  for (let n = 0; pts[0] < TNV_PTS && pts[1] < TNV_PTS && n < (win ? win.length : 2 * TNV_PTS); n++) {
    const srv = n % 2, by = j => j % 2 ? srv : 1 - srv;   // la frappe j (1 = le service) : le serveur sur les impaires
    let L = 1;                                            // frappes réussies ; la suivante est ratée
    if (win) { L = 1 + Math.floor(r() * 7); if (by(L + 1) === win[n]) L++; }
    else { let pf = 0; while (L < 24) { const pr = sk[by(L + 1)] - L * .02 - (pf ? .12 : 0); if (r() >= pr) break; pf = r() < .25; L++; } }
    const hits = []; let th = t + .9;
    for (let j = 1; j <= L; j++) {
      const q = j > 1 && r() < .25 ? 2 : 1, T = tnFly(j - 1) * (q === 2 ? .85 : 1);
      hits.push({t: th, T, by: by(j), sd: r() < .5 ? -1 : 1, q});
      th += T + (j < L ? -.03 + r() * .08 : 0);
    }
    const w = 1 - by(L + 1), end = th + TN_WIN;
    pp.push({srv, hits, w, end}); pts[w]++; t = end + 1.3;
  }
  return {pts, pp, end: t + .6};
}
// l'état du match à l'instant t, vu par le joueur me (même forme que snap)
function tnvAt(M, t, me, HX, OX) {
  let p = 0, c = 0, ptT = -9, ptW = 0, cur = null;
  for (const pt of M.pp) { if (t >= pt.end) { if (pt.w === me) p++; else c++; ptT = pt.end; ptW = pt.w === me ? 1 : -1; } else { cur = pt; break; } }
  let h = 0, sd = 0, q = 0, ball = [-1, 0, 0, 0, 0, 0, 0, 0], swt = -1, sws = 0, swsv = 0, ops = -9, oside = 0, prev = null, lq = 0;
  if (cur) cur.hits.forEach((hh, j) => {
    if (hh.t > t) return;
    const mine = hh.by === me, x0 = prev ? (prev.mine ? -prev.sd * OX : prev.sd * HX) : (mine ? .3 : .2);
    if (mine) { h++; sd = hh.sd; q = hh.q; swt = hh.t; sws = prev ? prev.sd : 1; swsv = prev ? 0 : 1; }
    else { ops = hh.t; oside = prev ? prev.sd : 1; }
    const last = j === cur.hits.length - 1; lq = hh.q;
    ball = [hh.t, hh.T, mine ? -1 : 1, x0, mine ? -hh.sd * OX : hh.sd * HX, hh.sd, last && t > hh.t + hh.T ? 1 : 0, 0];
    prev = {mine, sd: hh.sd};
  });
  return [t, 1, p, c, p + c, h, sd, q, ...ball, swt, sws, swsv, ops, oside, ptT, ptW, cur ? 0 : 1, lq];
}
function tennisVsScene(cfg, q, send) {
  let W, H, S, fx, ban, M = null, lastL = null, trail = [];
  const Lo = mkLoud(), BG = {}, sc = {};
  const me = cfg.vs.indexOf(q.n), opN = cfg.vs[1 - me], opBot = !!(cfg.vb && cfg.vb[1 - me]);
  const col = pcol(q), ocol = pcol({n: opN}), first = n => String(n).split(' ')[0], myName = first(q.n), opName = first(opN);
  const sk = cfg.sk ? cfg.sk[1 - me] : .86, gk = send ? send.gk : undefined;
  const net = !opBot && gk !== undefined && typeof NET !== 'undefined' && !!NET;   // deux humains : par le réseau
  const PY = v => H * (.2 + .72 * v), PW = v => W * (.27 + .43 * v), P = (x, v) => [W / 2 + x * PW(v), PY(v)];
  const myV = .9, opV = .03, HX = .45, OX = .55, BZ = .1;
  const nPt = () => S.p + S.c, iServe = () => nPt() % 2 === me;
  function point(t, w, why) {                             // un point vient de se jouer (S.p ou S.c déjà compté)
    S.ptT = t; S.ptW = w; S.h = 0; S.oh = 0; S.sd = 0; S.q = 0; S.pend = null;
    const fin = S.p >= TNV_PTS || S.c >= TNV_PTS;
    if (fin) ban.show(S.p > S.c ? 'Jeu, set et match !' : `${opName} gagne le set`, S.p > S.c ? DS.gold : DS.bad, `${S.p} – ${S.c}`, 2.3);
    else ban.show(w > 0 ? 'Point pour toi !' : why || `Point pour ${opName}`, w > 0 ? DS.good : DS.bad, why && w < 0 ? `point pour ${opName}` : `${S.p} – ${S.c}`, 1.3);
    Lo.snd(w > 0 ? 'quizOk' : 'quizKo'); Lo.vib(w > 0 ? 25 : 70);
    if (fin) { S.over = 1; S.endAt = t + 2.6; } else S.next = t + 1.8;
    sc.urgent = true;
  }
  function serve(t) {
    S.h = 1; S.q = 1; S.sd = tnvSide(); S.swing = {t, side: 1, sv: 1};
    S.ball = {t0: t + .22, T: tnFly(0) + (net ? .1 : 0), dir: -1, x0: .3, x1: -S.sd * OX, side: S.sd, q: 1, dead: 0, hold: 0};
    Lo.snd('whoosh'); sc.urgent = true;
  }
  function myHit(t, kind) {                               // kind : perf (balle rapide), good (parfois une chandelle : l'autre peut smasher !), smash
    const b = S.ball, lobIn = b.q === 3; S.h++; S.q = kind === 'smash' ? 4 : kind === 'perf' ? 2 : Math.random() < .22 ? 3 : 1; S.sd = tnvSide(); S.pd = null;
    const k = S.h + S.oh - 1, T = tnFly(k) * (S.q === 2 ? .85 : S.q === 3 ? TN_LOB : S.q === 4 ? .55 : 1) + (net ? .1 : 0);
    S.ball = {t0: t, T, dir: -1, x0: lobIn ? 0 : b.side * HX, x1: -S.sd * OX, side: S.sd, q: S.q, dead: 0, hold: 0};
    S.swing = {t, side: lobIn ? 1 : b.side, sm: kind === 'smash'};
    const [hx, hy0] = lobIn ? [W / 2, P(0, myV)[1]] : P(b.side * HX, myV), hy = hy0 - BZ * H * (lobIn ? 2.2 : 1);
    if (kind === 'smash') { popTxt(hx, hy - 40, 'SMASH !', DS.gold); S.shake = 1; fx.burst(hx, hy, 22, {kind: 'star', cols: [DS.gold, '#ff9a3d', '#fff6b0'], sp: 260, life: .8, grav: 200, sz: 7}); Lo.snd('bar'); Lo.vib([30, 20, 50]); }
    else { popTxt(hx, hy - 50, kind === 'perf' ? 'Parfait !' : S.q === 3 ? 'Chandelle…' : 'Bien !', kind === 'perf' ? DS.gold : S.q === 3 ? '#ffb347' : DS.good); fx.burst(hx, hy - 20, kind === 'perf' ? 12 : 7, {kind: 'dot', cols: ['#f4e04d', '#ffffff'], sp: 140, life: .4, grav: 200, sz: 3}); Lo.snd('tok', kind === 'perf' ? 1.3 : 1); Lo.vib(kind === 'perf' ? 25 : 12); }
    sc.urgent = true;
  }
  function opHit(t, side, qq) {
    const b = S.ball, sv = S.oh === 0, x0 = !sv && b && b.dir === -1 ? b.x1 : .2;
    S.oh++; const k = S.h + S.oh - 1;
    S.ball = {t0: t, T: tnFly(k) * (qq === 2 ? .85 : qq === 3 ? TN_LOB : qq === 4 ? .55 : 1), dir: 1, x0, x1: side * HX, side, q: qq, dead: 0, hold: 0};
    S.opSwing = t; S.opSide = b && b.dir === -1 ? b.side : 1; Lo.snd(qq === 4 ? 'bar' : 'tok', qq === 2 ? 1.1 : .7); if (qq === 4) { ban.show(`Smash de ${opName} !`, '#ff7a1a', null, .8); S.shake = .6; }
  }
  function readOpp(t) {                                   // ce que l'autre téléphone a publié : ses fautes, ses frappes
    const L = LIVE[opN]; if (!L || L === lastL || L.k !== gk || !L.s) return; lastL = L;
    const a = L.s.split(',').map(Number); if (a[1] !== 1 || !a.every(isFinite)) return;
    S.seen = t;
    const [, , , oc, oN, oh, osd, oq] = a;
    while (S.p < oc && !S.over) { S.p++; if (S.ball && S.ball.dir === -1) S.ball.dead = 1; point(t, 1); }
    if (!S.over && oN === nPt() && oh > S.oh) { S.oh = oh - 1; opHit(t, osd < 0 ? -1 : 1, oq >= 2 && oq <= 4 ? oq : 1); }
  }
  function myMiss(t, why) { if (S.ball) S.ball.dead = 1; S.c++; point(t, -1, why); }
  // les positions et les gestes (déduits de la balle : les spectateurs les retrouvent pareil)
  function opPos(t) {
    const b = S.ball;
    if (!b) return nPt() % 2 !== me ? .2 : 0;
    const k = clamp01((t - b.t0) / b.T);
    if (b.dir === -1) return lerp(b.x0 * -.3, b.x1 * (b.dead ? .7 : 1), easeOut(Math.min(1, k * 1.25)));
    return lerp(b.x0, b.x0 * .3, clamp01((t - b.t0) / .7));
  }
  function myPos(t) {
    const b = S.ball;
    if (S.swing && S.swing.sv && t - S.swing.t < .8) return .3;
    if (b && b.dir === 1) return b.side * .25 * clamp01((t - b.t0) / b.T * 1.4);
    if (b && b.dir === -1) return lerp(b.x0 / HX * .25, 0, clamp01((t - b.t0) / .8));
    return iServe() && (!S.swing || t - S.swing.t > .8) ? .3 : 0;
  }
  function serveBallZ(t) {                                // la balle lancée en l'air au service (avant la frappe)
    const sw = S.swing; if (!sw || !sw.sv) return null;
    const u = (t - sw.t) / .22; return u >= 0 && u < 1 ? u : null;
  }
  function myPoseNow(t) {
    const sw = S.swing;
    if (sw && sw.sv && t - sw.t < .7) {                  // le service : raquette derrière le dos, frappe en haut, accompagnement
      const u = (t - sw.t) / .7, up = {hand: [.2, 1.0], ang: -Math.PI / 2 - 1.1, flat: .5, behind: true}, hit = {hand: [.14, 1.16], ang: -Math.PI / 2 + .15, flat: .95}, fol = {hand: [-.12, .62], ang: Math.PI - .4, flat: .6};
      const mix = (a, c, k) => ({hand: [lerp(a.hand[0], c.hand[0], k), lerp(a.hand[1], c.hand[1], k)], ang: lerp(a.ang, c.ang, k), flat: lerp(a.flat, c.flat, k), behind: k < .5 ? a.behind : c.behind});
      return u < .32 ? up : u < .45 ? mix(up, hit, (u - .32) / .13) : mix(hit, fol, easeOut((u - .45) / .55));
    }
    return tnPose(t, S.ball && S.ball.dir === 1 && !S.ball.dead ? S.ball : null, sw && !sw.sv ? sw : null);
  }
  function opPoseNow(t, opX) {
    const hs = opX >= 0 ? 1 : -1, u = clamp01((t - S.opSwing) / .3);
    if (t - S.opSwing < .3) return {hand: [lerp(hs * .28, -hs * .15, u), lerp(.68, .82, u)], ang: hs > 0 ? lerp(-.3, -Math.PI + .4, u) : lerp(-Math.PI + .3, -.4, u), flat: .6};
    return {hand: [hs * .24, .62], ang: hs > 0 ? -.6 : -Math.PI + .6, flat: .6};
  }
  Object.assign(sc, {
    dur: TNV_DUR, hint: `Renvoie la balle chez ${opName}, premier à ${TNV_PTS} points !`,
    init(w, h) {
      W = w; H = h; fx = mkFx2(); ban = dsBanner(); pops.length = 0; trail = []; dsFonts();
      S = {p: 0, c: 0, h: 0, oh: 0, sd: 0, q: 0, ball: null, swing: null, opSwing: -9, opSide: 1, next: 1.1, ptT: -9, ptW: 0, over: 0, endAt: 0, pend: null, seen: 0, pd: null, shake: 0, now: 0};
    },
    down(x, y, t) {
      if (this.mode || S.over || S.pd) return;
      const b = S.ball; if (!b || b.dir !== 1 || b.dead) return;
      const arr = b.t0 + b.T, d = t - arr, side = x < W / 2 ? -1 : 1;
      if (t < Math.max(b.t0 + b.T * .55, arr - .32)) return;   // bien trop tôt : on ne compte pas
      if (d < -TN_WIN) { S.swing = {t, side}; return myMiss(t, 'Trop tôt !'); }
      if (b.q === 3) { S.pd = {t, x, y}; return; }            // une chandelle : on regarde si le doigt glisse vers le haut (smash)
      if (side !== b.side) { S.swing = {t, side}; return myMiss(t, 'Mauvais côté !'); }
      myHit(t, Math.abs(d) <= TN_PERF ? 'perf' : 'good');
    },
    move(x, y) { if (this.mode || !S.pd) return; if (S.pd.y - y >= H * TN_SW) myHit(S.pd.t, 'smash'); },
    up() { if (this.mode || !S.pd) return; myHit(S.pd.t, 'good'); },
    step(dt, t) {
      fx.step(dt); Lo.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai') { if (M) this.apply(tnvAt(M, t, me, HX, OX)); return; }
      if (window.__tnDbg && !this.mode) window.__tnDbg = {S, t};   // pour les tests
      S.now = t; if (net) readOpp(t);
      if (S.over) { if (t >= S.endAt) sc.over = true; return; }
      if (S.pd && t - S.pd.t > .22) myHit(S.pd.t, 'good');
      if (S.pend) { if (t >= S.pend.at) { S.p++; point(t, 1); } return; }
      const b = S.ball;
      if (!b || b.dead) {
        if (t >= S.next) { if (iServe()) serve(t); else if (opBot) opHit(t, tnvSide(), 1); }
        return;
      }
      const arr = b.t0 + b.T;
      if (b.dir === 1 && t > arr + TN_WIN && !S.pd) myMiss(t, 'Raté !');
      else if (b.dir === -1 && t >= arr && !b.hold) {
        if (opBot) {                                      // le bot renvoie… ou pas (plus dur sur un coup parfait, et quand ça va vite)
          const k = S.h + S.oh, pr = Math.max(.2, Math.min(.97, sk - k * .02 - (b.q === 2 ? .12 : 0)));
          if (Math.random() < pr) opHit(t, tnvSide(), Math.random() < .22 ? 2 : 1);
          else { b.dead = 1; S.pend = {at: t + .45}; }
        } else b.hold = 1;                                // en ligne : la balle attend sa réponse
      }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink;
      g.save(); if (S.shake > 0) { g.translate((Math.random() - .5) * 10 * S.shake, (Math.random() - .5) * 8 * S.shake); S.shake = Math.max(0, S.shake - .06); }
      const bk = 'court2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => tnCourt(x, W, H, P));
      const b = S.ball;
      // l'adversaire, au fond
      const opX = opPos(t), [ox, oy] = P(opX * .85, opV);
      tnPlayer(g, ox, oy, H * .12, false, ocol, '#3a2a1f', opPoseNow(t, opX), 0);
      // la balle
      let ball = null;
      if (b) {
        const k = (t - b.t0) / b.T, kk = clamp01(k), bounce = .62;
        let bx, bv, bz;
        if (b.dir === 1) {
          const lb = b.q === 3, hz = lb ? .5 : b.q === 4 ? .1 : .22, ez = lb ? BZ * 2.2 : BZ;
          bx = lerp(b.x0 * .9, lb ? 0 : b.x1, kk); bv = lerp(opV + .02, myV, kk);
          bz = kk < bounce ? Math.sin(kk / bounce * Math.PI) * hz + (1 - kk / bounce) * .05 : Math.sin((kk - bounce) / (1 - bounce) * Math.PI * .5) * ez;
          if (k >= bounce && !b.bounced && t >= b.t0) { b.bounced = 1; Lo.snd('bounce'); const [px0, py0] = P(lerp(b.x0 * .9, b.x1, bounce), lerp(opV + .02, myV, bounce)); fx.ring(px0, py0, '#f3c08a', W * .05, .4, 2, .35); }
          if (k > 1) { const over = (k - 1) * b.T; bv = myV + over * .3; bz = BZ - over * .3; bx = b.x1 + over * b.side * .2; }
        } else {
          const ke = b.hold ? 1 : kk;
          bx = lerp(b.x0, b.x1, ke); bv = lerp(myV, opV + .03, ke);
          const hz = b.q === 3 ? .5 : b.q === 4 ? .08 : .2;
          bz = ke < .45 ? Math.sin(ke / .45 * Math.PI * .5) * hz + (1 - ke) * BZ * .6 : Math.max(.05, Math.cos((ke - .45) / .55 * Math.PI * .5) * hz) + .04;
          if (b.hold) bz += Math.sin(t * 9) * .004;
          if (k > 1 && b.dead) { const over = (k - 1) * b.T; bv = opV + .03 - over * .25; bz = .09 - over * .1; }
          if (t < b.t0) { const u = serveBallZ(t); bx = .34; bv = .99; bz = u == null ? .27 : .27 + Math.sin(u * Math.PI) * .12; }
        }
        const over = k > 1 ? (k - 1) * b.T : 0;
        if (!(b.dead && over > .9) && bv > -.15 && bv < 1.25) { const [x, y] = P(bx, Math.min(bv, 1.2)); ball = {x, y, z: bz * H, r: W * (.011 + .02 * Math.max(0, bv))}; }
      }
      tnGuide(g, W, H, P, b, t, HX, myV, BZ);
      if (ball) { trail.push([ball.x, ball.y - ball.z]); if (trail.length > 6) trail.shift(); tnBall(g, ball, trail, b && b.q === 4); } else trail = [];
      // moi, de dos
      const [mx] = P(myPos(t), .99), my = H * .985, bob = Math.sin(t * 7) * H * .002;
      dsShadow(g, mx, my, H * .06, H * .012, .3);
      tnPlayer(g, mx, my, H * .27, true, col, '#3b2a20', S.swing && S.swing.sm && t - S.swing.t < .5 ? {hand: [lerp(.18, -.1, (t - S.swing.t) / .5), lerp(1.15, .62, easeOut((t - S.swing.t) / .5))], ang: lerp(-Math.PI / 2 - .3, Math.PI - .4, (t - S.swing.t) / .5), flat: .9} : myPoseNow(t), bob);
      g.restore();
      if (!this.mode) tnLobPill(g, W, H, b, t);
      // le tableau d'affichage : les deux potes, le service, les points (premier à 5)
      { const x0 = W * .03, y0 = H * .012, w = W * .5, rh = H * .038, srvMe = nPt() % 2 === me && !S.over;
        dsPanel(g, x0, y0, w, rh * 2 + 10, {fill: DS.paper, r: 12, lip: 4});
        [[q.n, col, S.p, srvMe], [opN, ocol, S.c, !srvMe && !S.over]].forEach(([nm, cc, v, sv], i) => {
          const yy = y0 + 5 + rh * (i + .5);
          dsPortrait(g, nm, x0 + rh * .62, yy, rh * .36, {col: cc});
          dsText(g, first(nm), x0 + rh * 1.2, yy + 1, Math.min(rh * .5, W * .036), ink, {a: 'left', sh: false, mw: w * .45});
          if (sv) { circ(g, x0 + w - rh * 1.6, yy, rh * .17 + 1.2, ink); circ(g, x0 + w - rh * 1.6, yy, rh * .17, '#e2ec3a'); }
          rr(g, x0 + w - rh * 1.25, yy - rh * .4, rh * 1.05, rh * .8, 6, v >= TNV_PTS ? DS.gold : i ? '#e6dfd0' : '#fff3c0', ink, 1.4);
          dsText(g, String(v), x0 + w - rh * .72, yy + 1, rh * .58, ink, {sh: false});
        });
        dsPill(g, W * .96, H * .03, H * .03, `premier à ${TNV_PTS}`, {a: 'right', fill: DS.paper});
      }
      // les aides
      if (!this.mode) {
        if (nPt() === 0 && S.h === 0 && b && b.dir === 1 && !b.dead) dsPill(g, W / 2, H * .245, H * .036, 'Touche le côté qui s’allume quand le rond est vert !', {fill: DS.paper});
        const wait = net && !S.over && ((b && b.hold && t - (b.t0 + b.T) > 2.5) || ((!b || b.dead) && !iServe() && t > S.next + 3));
        if (wait) dsPill(g, W / 2, H * .32, H * .04, `En attente de ${opName}…`, {fill: DS.paper});
      }
      fx.draw(g); ban.draw(g, W, H * .46, dt, W * .085); drawPops(g, dt);
    },
    value: () => tnvEnc(S.p, S.c), live: () => S.p,
    scoreTxt: () => `${ic('tennis-ball')} ${S.p} – ${S.c}`,
    endTxt: v => { const d = tnvDec(v); return d.p > d.c ? `Gagné ${d.p} – ${d.c} !` : d.p < d.c ? `Perdu ${d.p} – ${d.c}` : `${d.p} – ${d.c}`; },
    snap: t => { const b = S.ball, sw = S.swing; return [t, 1, S.p, S.c, nPt(), S.h, S.sd, S.q, b ? b.t0 : -1, b ? b.T : 0, b ? b.dir : 0, b ? b.x0 : 0, b ? b.x1 : 0, b ? b.side : 0, b && b.dead ? 1 : 0, b && b.hold ? 1 : 0, sw ? sw.t : -1, sw ? sw.side : 0, sw && sw.sv ? 1 : 0, S.opSwing, S.opSide, S.ptT, S.ptW, S.over ? 1 : 0, b ? b.q || 1 : 0]; },
    apply(a, mir) {                                     // les spectateurs (mir : le bot d'en face, vu de son côté)
      if (a[1] !== 1) return;
      let [, , p, c, , , , , bt0, bT, bdir, bx0, bx1, bside, bdead, bhold, swt, sws, swsv, ops, oside, ptT, ptW, over, bq] = a;
      if (mir) { [p, c] = [c, p]; bdir = -bdir; bx0 = -bx0; bx1 = -bx1; [swt, ops] = [ops, swt]; [sws, oside] = [oside, sws]; swsv = 0; ptW = -ptW; bhold = 0; }
      if (ptT !== S.ptT && ptT > 0) {
        S.p = p; S.c = c;
        const fin = over || p >= TNV_PTS || c >= TNV_PTS;
        if (fin) ban.show(p > c ? 'Jeu, set et match !' : `${opName} gagne le set`, p > c ? DS.gold : DS.bad, `${p} – ${c}`, 2.3);
        else ban.show(`Point pour ${ptW > 0 ? myName : opName}`, ptW > 0 ? DS.good : DS.bad, `${p} – ${c}`, 1.3);
      }
      S.p = p; S.c = c; S.ptT = ptT; S.ptW = ptW; S.over = over;
      const same = S.ball && S.ball.t0 === bt0;
      S.ball = bt0 >= 0 && bT > 0 ? {t0: bt0, T: bT, dir: bdir, x0: bx0, x1: bx1, side: bside, dead: bdead, hold: bhold, q: bq || 1, bounced: same ? S.ball.bounced : 0} : null;
      S.swing = swt >= 0 ? {t: swt, side: sws, sv: swsv} : null; S.opSwing = ops; S.opSide = oside;
    },
    endT: () => M ? M.end : 0,
    ai(v) {                                             // rejoué : bots entre eux (la vraie partie), sinon d'après le score
      if (cfg.vb && cfg.vb[0] && cfg.vb[1]) { M = tnvMatch(cfg); return; }
      const d = tnvDec(v), r = seedR(cfg, 77), wins = [];
      const a = Array(d.p).fill(me).concat(Array(d.c).fill(1 - me)), lastW = d.p > d.c ? me : d.c > d.p ? 1 - me : null;
      if (lastW !== null) a.splice(a.indexOf(lastW), 1);
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      if (lastW !== null) a.push(lastW);
      wins.push(...a); M = tnvMatch(cfg, wins.length ? wins : [me]);
    },
  });
  return sc;
}
function tennisScene(cfg, q, send) {
  { const vc = tnvCfg(cfg, q); if (tnvOn(vc, q)) return tennisVsScene(vc, q, send); }   // contre un vrai pote (en ligne) : le vrai match, un set
  // sinon : la machine lance-balles du club. Elle accélère à chaque échange, envoie parfois une chandelle : SMASH !
  let W, H, sides, types, S, fx, ban, plan = null; const Lo = mkLoud(), BG = {}, bump = dsBump();
  const col = pcol(q);
  const PY = v => H * (.2 + .72 * v), PW = v => W * (.27 + .43 * v);
  const P = (x, v) => [W / 2 + x * PW(v), PY(v)];
  const myV = .9, opV = .03, HX = .45, BZ = .1;
  const isLob = i => types[i % types.length] === 'lob';
  function serve(t) { const i = S.i; S.ball = {t0: t + .75, T: tnFly(0) * (isLob(i) ? TN_LOB : 1), side: sides[i % sides.length], dir: 1, from: 0, lob: isLob(i)}; S.k = 0; S.shot = t + .75; }
  function resolve(t, kind) {
    const b = S.ball; S.pd = null;
    if (kind === 'miss') {
      S.res = -1; S.k = 0; Lo.snd('quizKo'); Lo.vib(70);
      ban.show(S.why || 'Faute !', DS.bad, null, .9);
      S.ball = null; S.wait = t + 1.1; S.i++;
    } else {
      const p = kind === 'smash' ? 3 : kind === 'perf' ? 2 : 1; S.pts += p; S.hits++;
      const kb = S.k; S.k++; S.best = Math.max(S.best, S.k);
      const [hx, hy0] = b.lob ? [W / 2, P(0, myV)[1]] : P(b.side * HX, myV), hy = hy0 - BZ * H * (b.lob ? 2.2 : 1);
      if (kind === 'smash') { popTxt(hx, hy - 40, 'SMASH ! +3', DS.gold); ban.show('SMASH !', '#ff7a1a', '+3', .9); S.shake = 1; Lo.snd('bar'); Lo.vib([30, 20, 50]); fx.burst(hx, hy, 22, {kind: 'star', cols: [DS.gold, '#ff9a3d', '#fff6b0'], sp: 260, life: .8, grav: 200, sz: 7}); }
      else { popTxt(hx, hy - 50, kind === 'perf' ? 'Parfait ! +2' : '+1', kind === 'perf' ? DS.gold : DS.good); Lo.snd('tok', kind === 'perf' ? 1.3 : 1); Lo.vib(kind === 'perf' ? 25 : 12); fx.burst(hx, hy - 20, 8, {kind: 'dot', cols: ['#f4e04d', '#ffffff'], sp: 140, life: .4, grav: 200, sz: 3}); }
      if (S.k > 0 && S.k % 5 === 0) { ban.show(`${S.k} d’affilée !`, DS.gold, null, .9); fx.burst(W / 2, H * .45, 18, {kind: 'confetti', cols: [DS.gold, '#fff', DS.good], sp: 220, up: 100, life: .9}); }
      S.swing = {t, side: b.lob ? 1 : b.side, sm: kind === 'smash'};
      const T = tnFly(kb) * .75 * (kind === 'smash' ? TN_SMASH_T : 1);
      S.ball = {t0: t, T, side: (Math.random() - .5) * .8, dir: -1, from: b.lob ? 0 : b.side * HX, sm: kind === 'smash'}; S.i++;
      S.next = t + T;
    }
  }
  // une chandelle : on attend de voir si le doigt glisse vers le haut (smash) ou s'il tape simplement (renvoi)
  function judge(t0, x, kind) {
    const b = S.ball; if (!b || b.dir !== 1) return;
    const arr = b.t0 + b.T, d = t0 - arr, side = x < W / 2 ? -1 : 1;
    if (d < -TN_WIN) { S.why = 'Trop tôt !'; S.swing = {t: t0, side}; return resolve(S.now, 'miss'); }
    if (b.lob) return resolve(t0, kind === 'swipe' ? 'smash' : 'good');
    if (side !== b.side) { S.why = 'Mauvais côté !'; S.swing = {t: t0, side}; return resolve(S.now, 'miss'); }
    resolve(t0, Math.abs(d) <= TN_PERF ? 'perf' : 'good');
  }
  const myPose = t => { const sw = S.swing; if (sw && sw.sm && t - sw.t < .5) { const u = (t - sw.t) / .5; return {hand: [lerp(.18, -.1, u), lerp(1.15, .62, easeOut(u))], ang: lerp(-Math.PI / 2 - .3, Math.PI - .4, u), flat: .9}; } return tnPose(t, S.ball && !S.ball.lob ? S.ball : null, S.swing); };
  let trail = [];
  return {
    dur: TN_DUR, hint: 'Touche le côté qui s’allume quand le rond devient vert · chandelle : glisse vers le haut pour smasher !', skin: 'ds',
    init(w, h) { W = w; H = h; sides = tennisSides(cfg.seed); types = tennisTypes(cfg.seed); S = {pts: 0, k: 0, best: 0, hits: 0, i: 0, ball: null, wait: 0, next: 0, swing: null, shot: -9, why: '', pd: null, now: 0, shake: 0}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); serve(0); },
    down(x, y, t) {
      if (this.mode) return;
      const b = S.ball; if (!b || b.dir !== 1 || S.pd) return;
      const arr = b.t0 + b.T;
      if (t < Math.max(b.t0 + b.T * .55, arr - .32)) return;                     // la balle n'a pas encore rebondi : on ne compte pas
      if (b.lob && t - arr >= -TN_WIN) { S.pd = {t, x, y}; return; }            // chandelle : on regarde si ça glisse
      judge(t, x, 'tap');
    },
    move(x, y) { if (this.mode || !S.pd) return; if (S.pd.y - y >= H * TN_SW) { const pd = S.pd; judge(pd.t, pd.x, 'swipe'); } },
    up() { if (this.mode || !S.pd) return; const pd = S.pd; judge(pd.t, pd.x, 'tap'); },
    step(dt, t) {
      fx.step(dt); Lo.quiet = !!this.mode; S.now = t;
      if (window.__tnDbg && !this.mode) window.__tnDbg = {S, t};   // pour les tests
      if (this.mode === 'tv') return;
      if (S.pd && t - S.pd.t > .22) { const pd = S.pd; judge(pd.t, pd.x, 'tap'); }
      const b = S.ball;
      if (!b) { if (t >= S.wait && t < TN_DUR - 1.2) serve(S.wait - .5); return; }
      if (b.dir === -1 && t >= S.next) {                     // la machine renvoie (toujours) : une balle normale ou une chandelle
        const i = S.i; S.shot = S.next; Lo.snd('tok', .6);
        S.ball = {t0: S.next, T: tnFly(S.k) * (isLob(i) ? TN_LOB : 1), side: sides[i % sides.length], dir: 1, from: 0, lob: isLob(i)};
      } else if (b.dir === 1) {
        const arr = b.t0 + b.T;
        if (this.mode === 'ai' && plan) {
          let d = S.pts >= plan.P0 ? 'miss' : plan.dec[S.hits + S.misses] || 'miss';
          if (d === 'perf' && S.pts + 2 > plan.P0) d = 'good'; if (d === 'smash' && S.pts + 3 > plan.P0) d = 'good'; if (d === 'smash' && !b.lob) d = 'good'; if (d === 'perf' && b.lob) d = 'good';
          if (d !== 'miss' && t >= arr + (d === 'perf' || d === 'smash' ? 0 : .09)) resolve(arr + (d === 'perf' || d === 'smash' ? 0 : .09), d);    // aux instants exacts : la partie
          else if (d === 'miss' && t > arr + TN_WIN) { S.misses++; S.why = 'Raté !'; resolve(arr + TN_WIN, 'miss'); }   // retombe pile sur son score
          return;
        }
        if (t > arr + TN_WIN && !S.pd) { S.why = 'Raté !'; resolve(t, 'miss'); }
      }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean;
      g.save(); if (S.shake > 0) { g.translate((Math.random() - .5) * 10 * S.shake, (Math.random() - .5) * 8 * S.shake); S.shake = Math.max(0, S.shake - .06); }
      const bk = 'court2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => tnCourt(x, W, H, P));
      const b = S.ball;
      // la machine lance-balles, au fond : elle vise le côté de la prochaine balle, tire (fumée, recul)
      { const nb = b && b.dir === 1 ? b : null, aim = nb ? (nb.lob ? 0 : -nb.side) : 0, [mx0, my0] = P(0, opV - .005);
        tnMachine(g, mx0, my0, H * .11, aim, nb && nb.lob, clamp01((t - S.shot) / .4) * 1 + (t < S.shot ? 1 : 0)); }
      // la balle (ombre, traînée) : la chandelle monte très haut ; le smash file
      let ball = null;
      if (b) {
        const k = clamp01((t - b.t0) / b.T), x0 = b.dir === 1 ? b.from * .9 : b.from, x1 = b.dir === 1 ? (b.lob ? 0 : b.side * HX) : b.side * .9;
        const v0 = b.dir === 1 ? opV + .02 : myV, v1 = b.dir === 1 ? myV : opV + .02, bounce = b.lob ? .7 : .62;
        let bx = lerp(x0, x1, k), bv = lerp(v0, v1, k), bz;
        if (b.dir === 1) bz = b.lob ? (k < bounce ? Math.sin(k / bounce * Math.PI) * .5 + (1 - k / bounce) * .05 : Math.sin((k - bounce) / (1 - bounce) * Math.PI * .5) * BZ * 2.2) : (k < bounce ? Math.sin(k / bounce * Math.PI) * .22 + (1 - k / bounce) * .05 : Math.sin((k - bounce) / (1 - bounce) * Math.PI * .5) * BZ);
        else bz = b.sm ? (1 - k) * BZ * 2 : Math.sin(k * Math.PI) * .25 + (1 - k) * BZ;
        if (b.dir === 1 && t >= b.t0 + b.T * bounce && !b.bounced) { b.bounced = 1; Lo.snd('bounce'); const [px0, py0] = P(lerp(x0, x1, bounce), lerp(v0, v1, bounce)); fx.ring(px0, py0, '#f3c08a', W * .05, .4, 2, .35); }
        if (b.dir === 1 && t > b.t0 + b.T) { const over = t - b.t0 - b.T; bv = myV + over * .3; bz = (b.lob ? BZ * 2.2 : BZ) - over * .3; }
        if (t >= b.t0 - .02) { const [x, y] = P(bx, bv); ball = {x, y, z: bz * H, r: W * (.011 + .02 * bv)}; }
        if (b.dir === 1 && b.lob && !clean && t < b.t0 + b.T * bounce) { const [lx, ly] = P(lerp(x0, x1, bounce), lerp(v0, v1, bounce)); g.beginPath(); g.ellipse(lx, ly, W * .04, W * .012, 0, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2; g.setLineDash([4, 4]); g.stroke(); g.setLineDash([]); }
      }
      if (!clean) tnGuide(g, W, H, P, b, t, HX, myV, BZ);
      if (ball) { trail.push([ball.x, ball.y - ball.z]); if (trail.length > 6) trail.shift(); tnBall(g, ball, trail, b && b.sm); } else trail = [];
      // moi, de dos, au premier plan : je me décale vers la balle
      const myX = b && b.dir === 1 ? (b.lob ? 0 : b.side * .25 * clamp01((t - b.t0) / b.T * 1.4)) : S.swing && !S.swing.sm && t - S.swing.t < .7 ? S.swing.side * .25 : 0;
      const [mx] = P(myX, .99), my = H * .985, bob = Math.sin(t * 7) * H * .002;
      dsShadow(g, mx, my, H * .06, H * .012, .3);
      tnPlayer(g, mx, my, H * .27, true, col, '#3b2a20', myPose(t), bob);
      g.restore();
      if (!clean) {
        tnLobPill(g, W, H, b, t);
        if (S.i === 0 && S.hits === 0 && b && b.dir === 1) dsPill(g, W / 2, H * .245, H * .036, 'Touche le côté qui s’allume quand le rond est vert !', {fill: DS.paper});
        if (S.k >= 3) dsPill(g, W / 2, H * .29, H * .04, `Échange : ${S.k}`, {fill: S.k >= 8 ? DS.gold : DS.paper, s: bump(S.k, t)});
        dsPill(g, W * .96, H * .04, H * .042, `${S.pts} pt${S.pts > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: bump(S.pts * 1000, t)});
        dsPill(g, W * .04, H * .04, H * .034, 'Machine lance-balles', {a: 'left', fill: DS.paper});
      }
      fx.draw(g); ban.draw(g, W, H * .46, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.pts * 100 + Math.min(99, S.best), live: () => S.pts,
    scoreTxt: () => `${ic('tennis-ball')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => { const b = S.ball; return [t, S.pts, S.k, S.best, b ? b.t0 : -1, b ? b.T : 0, b ? b.side : 0, b ? b.dir : 0, b ? b.from : 0, S.swing ? S.swing.t : -1, S.swing ? S.swing.side : 0, S.shot, S.res === -1 ? 1 : 0, b && b.lob ? 1 : 0, b && b.sm ? 1 : 0]; },
    apply(a) {
      const [, pts, k, best, bt0, bT, side, dir, from, swt, sws, shot, , lob, sm] = a;
      if (pts > S.pts) { const d = pts - S.pts; popTxt(W / 2, H * .7, d === 3 ? 'SMASH ! +3' : d === 2 ? 'Parfait ! +2' : '+1', d >= 2 ? DS.gold : DS.good); }
      if (k < S.k && k === 0) ban.show('Faute !', DS.bad, null, .9);
      S.pts = pts; S.k = k; S.best = best; S.shot = shot;
      S.ball = bt0 >= 0 ? {t0: bt0, T: bT, side, dir, from, lob: !!lob, sm: !!sm, bounced: S.ball && S.ball.t0 === bt0 ? S.ball.bounced : 0} : null;
      S.swing = swt >= 0 ? {t: swt, side: sws} : null;
    },
    ai(v, salt = 1) {                                          // un bot : ses points ET son meilleur échange, pile (les deux se voient)
      const P0 = Math.floor(v / 100), B = v % 100;
      let dec = null;
      // des échanges de B coups au plus ; les « u » premiers coups qui le peuvent sont améliorés (smash sur une chandelle, sinon parfait)
      for (const mode of ['all', 'perf', 'smash']) for (let u = 0; u <= P0 && !dec; u++) {
        let pts = 0, used = 0; const d = [];
        const run = tennisRun(sides, (i, k, h, lob) => { let x;
          if (pts >= P0 || k >= B) x = 'miss';
          else if (used < u && lob && mode !== 'perf' && pts + 3 <= P0) { x = 'smash'; used++; pts += 3; }
          else if (used < u && !lob && mode !== 'smash' && pts + 2 <= P0) { x = 'perf'; used++; pts += 2; }
          else { x = 'good'; pts++; }
          d.push(x); return x; }, types);
        if (run.pts === P0 && Math.min(99, run.best) === B) dec = d;
      }
      if (!dec) {                                              // (secours) les points justes, l'échange à peu près
        const r = seedR(cfg, 71 + salt); let pick = {m: 0, hits: 0};
        for (let m = 1; m < 40; m++) { const run = tennisRun(sides, (i, k) => k >= m ? 'miss' : 'good', types); if (run.hits <= P0 && run.hits > pick.hits) pick = {m, hits: run.hits}; }
        let perf = Math.max(0, P0 - pick.hits); dec = [];
        let k = 0; for (let i = 0; i < 200; i++) { if (pick.m === 0 || k >= pick.m) { dec.push('miss'); k = 0; } else { const pf = perf > 0 && r() < .6; if (pf) perf--; dec.push(pf ? 'perf' : 'good'); k++; } }
      }
      plan = {dec, P0}; S.misses = 0;
    },
  };
}
PLACE_GAMES.tennis = {
  name: 'L’échange', rule: 'Contre la machine lance-balles du club, sous les Tours de Saint-Laurent : la balle arrive en coup droit ou en revers, le côté de l’écran où elle arrive s’allume, touche-le quand le rond devient vert. Pile dans le temps (rond doré) : +2. Parfois la machine envoie une chandelle : glisse le doigt vers le haut pour SMASHER (+3) ! Elle accélère à chaque échange ; le plus de points en 30 secondes. Contre un vrai pote en ligne, c’est un vrai set : premier à 5 points, et une balle mal frappée part en chandelle… que l’autre peut smasher !',
  cfg: duo => {                                              // en duel (duo) : le vrai match, à deux humains en ligne ou contre un bot
    const c = {seed: Math.floor(R() * 2e9)}, net = typeof NET !== 'undefined' && !!NET;
    if (Array.isArray(duo) && duo.length === 2) {
      const sk = [.8 + R() * .12, .8 + R() * .12];          // tirés à chaque duel : même suite de R() partout
      if (duo.every(q => !q.bot) && net) Object.assign(c, {vs: duo.map(q => q.n), vb: duo.map(q => q.bot ? 1 : 0), sk});   // deux vrais potes en ligne : le set ; contre un bot : la machine
    } else if (Array.isArray(duo) && duo.length >= 4 && duo.length % 2 === 0 && duo.every(q => !q.bot) && net) {
      // tout le monde joue, en nombre pair : des matchs en même temps ; les humains d'abord entre eux, puis les bots
      const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
      const ord = [...mix(duo.filter(q => !q.bot)), ...mix(duo.filter(q => q.bot))];
      c.order = duo.map(q => q.n); c.pairs = [];
      for (let i = 0; i < ord.length; i += 2) { const d = [ord[i], ord[i + 1]]; c.pairs.push({vs: d.map(q => q.n), vb: d.map(q => q.bot ? 1 : 0), sk: [.8 + R() * .12, .8 + R() * .12], seed: Math.floor(R() * 2e9)}); }
    }
    return c;
  },
  ok: v => Math.round(mgNum(v, 0, 999999, 0)), key: v => { if (v < TNV_BASE) return v; const d = tnvDec(v); return 100 + d.p - d.c; },
  fmt: v => { const n = v >= TNV_BASE ? tnvDec(v).p : Math.floor(v / 100); return n + ' pt' + (n > 1 ? 's' : ''); },
  sub: v => { if (v >= TNV_BASE) { const d = tnvDec(v); return `set ${d.p}–${d.c}`; } return 'meilleur échange : ' + v % 100; },
  // les deux résultats d'un vrai match, mis d'accord : chacun fait foi pour ses fautes ; contre un bot, le joueur fait foi pour tout
  fix: (c, vals) => {
    if (c.pairs) { const out = vals.slice(); for (const p of c.pairs) { const i = c.order.indexOf(p.vs[0]), j = c.order.indexOf(p.vs[1]); if (i < 0 || j < 0) continue; [out[i], out[j]] = PLACE_GAMES.tennis.fix(p, [vals[i], vals[j]]); } return out; }
    if (!c.vs || vals.length !== 2) return vals;
    const d = vals.map(tnvDec), hu = c.vb.map(b => !b); let A = d[0], B = d[1];
    if (hu[0] && hu[1]) { A = {p: d[1].c, c: d[0].c}; B = {p: d[0].c, c: d[1].c}; }
    else if (hu[0]) B = {p: d[0].c, c: d[0].p};
    else if (hu[1]) A = {p: d[1].c, c: d[1].p};
    return [tnvEnc(A.p, A.c), tnvEnc(B.p, B.c)];
  },
  mirror: v => { const d = tnvDec(v); return tnvEnc(d.c, d.p); },
  bot: (c, q) => {
    c = tnvCfg(c, q);
    if (c.vs) { if (!(c.vb[0] && c.vb[1])) return tnvEnc(0, 0); const m = tnvMatch(c), i = Math.max(0, c.vs.indexOf(q && q.n)); return tnvEnc(m.pts[i], m.pts[1 - i]); } const sk = .8 + R() * .14, run = tennisRun(tennisSides(c.seed), (i, k, h, lob) => R() < sk - k * .012 - (lob ? .06 : 0) ? (lob ? (R() < .6 ? 'smash' : 'good') : R() < .35 ? 'perf' : 'good') : 'miss', tennisTypes(c.seed)); return run.pts * 100 + Math.min(99, run.best); },
  sim: progSim(v => v >= TNV_BASE ? tnvDec(v).p : Math.floor(v / 100), TN_DUR * 1000), dur: (v, c) => c && c.pairs ? Math.max(0, ...c.pairs.map(p => p.vb[0] && p.vb[1] ? tnvMatch(p).end * 1000 : 0)) : c && c.vs ? (c.vb[0] && c.vb[1] ? tnvMatch(c).end * 1000 : 0) : TN_DUR * 1000,
  viz: s => lanePts(ic('tennis-ball'), { ...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined }, 40), scene: tennisScene,
};
