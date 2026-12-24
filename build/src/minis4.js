// ================================================================ 2. LA PISCINE : « 1, 2, 3… Moussette ! »
// La nuit, on se baigne en douce chez Moussette. Garde le doigt appuyé pour nager. Moussette, au bout du bassin, compte dos tourné…
// et se retourne d'un coup avec sa lampe torche : si tu bouges encore, t'es grillé, retour au mur. Le plus de mètres possible en 20 s.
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
  const col = pcol(q), dust = [...Array(26)].map((_, i) => ({u: (i * 37 % 100) / 100, v: (i * 61 % 100) / 100, s: .5 + (i % 5) * .25}));
  const Y0 = () => H * .27, Y1 = () => H * .95, PX = () => W * .06, PW = () => W * .88;
  const swY = () => { const k = S.p / MS_LEN; return S.L % 2 === 0 ? lerp(Y1() - H * .075, Y0() + H * .06, k) : lerp(Y0() + H * .075, Y1() - H * .06, k); };
  const total = () => S.L * MS_LEN + S.p;
  const MX = () => W * .34, MY = () => H * .245;                      // les pieds de Moussette, au bout du bassin
  function caught(t) {
    S.caught++; S.back = .65; S.p0 = S.p; S.vel = 0; S.needUp = true; S.lastC = t; S.spot = [W / 2, swY()];
    ban.show('GRILLÉ !', MBAD, 'retour au mur'); Lo.snd('whistle', 1.3); Lo.vib([60, 40, 60]); fx.burst(W / 2, swY(), 14, ['#ffffff', '#bfe9ff'], 120, .6, 0, 4);
  }
  function phys(dt, t) {
    if (S.back > 0) { S.back -= dt; S.p = S.p0 * easeIO(Math.max(0, S.back) / .65); S.vel = 0; return; }
    const on = S.hold && !S.needUp, k = 1 - Math.exp(-dt / (on ? .12 : .09));
    S.vel += ((on ? MS_VMAX : 0) - S.vel) * k; if (S.vel < .02) S.vel = 0;
    S.p += S.vel * dt; S.ph += S.vel * dt * 1.15;
    if (S.vel > 1 && Math.random() < dt * 22) { const sd = Math.random() < .5 ? -1 : 1; wake.push({x: W / 2 + sd * W * .03, y: swY() + (S.L % 2 ? -1 : 1) * H * .05, sd, t: 0}); }
    if (S.p >= MS_LEN) { S.p -= MS_LEN; S.L++; popTxt(W / 2, swY() + (S.L % 2 ? 40 : -40), 'Longueur !', MGOLD); Lo.snd('ding', 2); fx.burst(W / 2, S.L % 2 ? Y0() : Y1(), 18, ['#ffffff', '#9fdcff'], 150, .6, 0, 4); }
  }
  // ---- le décor de nuit, dessiné une fois : ciel étoilé, cabanon, haies, plage, bassin éclairé par ses projecteurs
  function paintNight(g) {
    const y0 = Y0(), y1 = Y1(), px = PX(), pw = PW();
    g.fillStyle = vgrad(g, 0, H * .1, ['#060b1f', '#101a3a']); g.fillRect(0, 0, W, H * .1);
    for (let i = 0; i < 40; i++) { const x = (i * 97 % 100) / 100 * W, y = (i * 53 % 100) / 100 * H * .09; circ(g, x, y, i % 7 ? .7 : 1.3, '#ffffff' + (i % 3 ? '99' : 'ee')); }
    const mg = g.createRadialGradient(W * .84, H * .04, 2, W * .84, H * .04, W * .12); mg.addColorStop(0, '#fff8dc'); mg.addColorStop(.18, '#fff3c8'); mg.addColorStop(.22, '#ffffff33'); mg.addColorStop(1, '#ffffff00'); g.fillStyle = mg; g.fillRect(W * .6, 0, W * .4, H * .12);
    // le cabanon de la piscine, sa fenêtre allumée, la lampe au mur
    g.fillStyle = '#1b2233'; g.fillRect(0, H * .085, W, H * .1);
    g.fillStyle = '#141a28'; g.beginPath(); g.moveTo(0, H * .085); g.lineTo(W * .5, H * .06); g.lineTo(W, H * .085); g.closePath(); g.fill();
    for (let x = 0; x < W; x += 9) { g.fillStyle = '#ffffff06'; g.fillRect(x, H * .088, 1, H * .095); }
    rr(g, W * .66, H * .105, W * .13, H * .055, 2, '#ffc86b', '#0e121c', 3); line(g, W * .725, H * .105, W * .725, H * .16, '#0e121c', 2);
    const wg = g.createRadialGradient(W * .725, H * .13, 4, W * .725, H * .13, W * .25); wg.addColorStop(0, '#ffb44a2a'); wg.addColorStop(1, '#ffb44a00'); g.fillStyle = wg; g.fillRect(W * .4, H * .06, W * .6, H * .2);
    const lg = g.createRadialGradient(W * .18, H * .115, 2, W * .18, H * .115, W * .18); lg.addColorStop(0, '#fff2c0aa'); lg.addColorStop(.08, '#ffe6a03a'); lg.addColorStop(1, '#ffe6a000'); g.fillStyle = lg; g.fillRect(0, H * .04, W * .45, H * .2);
    rr(g, W * .17, H * .108, W * .02, H * .014, 3, '#fff6d8');
    // la plage de carrelage, sombre et bleutée
    g.fillStyle = vgrad(g, H * .185, H, ['#1d2535', '#151b28']); g.fillRect(0, H * .185, W, H * .815);
    g.strokeStyle = '#ffffff0b'; g.lineWidth = 1; for (let x = 0; x < W; x += 20) { g.beginPath(); g.moveTo(x, H * .185); g.lineTo(x, H); g.stroke(); } for (let y = H * .185; y < H; y += 20) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    // les haies sur les côtés du bassin
    for (const sx of [0, W]) for (let y = H * .2; y < H; y += H * .05) { circ(g, sx, y, W * .07, '#0f2a1d'); circ(g, sx + (sx ? -1 : 1) * W * .02, y - H * .012, W * .04, '#173a28'); }
    // le bassin : margelle, eau profonde, halos des projecteurs
    rr(g, px - 6, y0 - 6, pw + 12, y1 - y0 + 12, 10, '#c9cfd8'); rr(g, px - 3, y0 - 3, pw + 6, y1 - y0 + 6, 8, '#8f98a6');
    g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
    g.fillStyle = vgrad(g, y0, y1, ['#032536', '#053a50', '#042d40']); g.fillRect(px, y0, pw, y1 - y0);
    g.strokeStyle = '#ffffff10'; for (let x = px; x < px + pw; x += 16) { g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.stroke(); } for (let y = y0; y < y1; y += 16) { g.beginPath(); g.moveTo(px, y); g.lineTo(px + pw, y); g.stroke(); }
    g.globalCompositeOperation = 'lighter';
    for (const k of [.18, .5, .82]) for (const sx of [px, px + pw]) { const ly = lerp(y0, y1, k), rg = g.createRadialGradient(sx, ly, 2, sx, ly, W * .36); rg.addColorStop(0, '#7ff3ff88'); rg.addColorStop(.2, '#2fc9e638'); rg.addColorStop(1, '#00000000'); g.fillStyle = rg; g.fillRect(px, ly - W * .45, pw, W * .9); }
    g.globalCompositeOperation = 'source-over';
    rr(g, W / 2 - 4, y0 + H * .06, 8, y1 - y0 - H * .12, 4, '#03283a'); rr(g, W / 2 - 18, y0 + H * .06, 36, 7, 3, '#03283a'); rr(g, W / 2 - 18, y1 - H * .06 - 7, 36, 7, 3, '#03283a');
    g.restore();
    for (const k of [.18, .5, .82]) for (const sx of [px + 2, px + pw - 2]) { const ly = lerp(y0, y1, k); ell(g, sx, ly, 3.5, 7, '#eaffff'); }
  }
  // ---- le nageur, vu de dessus : bonnet, épaules, crawl (un bras devant, l'autre qui tire), battements de jambes
  function drawSwimmer(g, t) {
    const x = W / 2, y = swY(), up = S.L % 2 === 0 ? -1 : 1, s = W * .062, sw = S.vel > .4, ph = S.ph * 2.3;
    g.save(); g.translate(x, y); if (up > 0) g.rotate(Math.PI);
    const skin = '#e7b58f', skinD = '#c98f68', under = 'rgba(10,70,100,.35)';
    // les jambes (sous l'eau : un peu bleutées), battements alternés
    for (const sd of [-1, 1]) {
      const kick = sw ? Math.sin(t * 18 + (sd > 0 ? Math.PI : 0)) * s * .14 : 0;
      g.beginPath(); g.moveTo(sd * s * .26, s * 1.55); g.quadraticCurveTo(sd * s * .34 + kick * .5, s * 2.2, sd * s * .2 + kick, s * 2.85);
      g.strokeStyle = skinD; g.lineWidth = s * .3; g.lineCap = 'round'; g.stroke();
      ell(g, sd * s * .2 + kick, s * 2.95, s * .12, s * .2, skinD);
    }
    if (sw) for (let i = 0; i < 4; i++) circ(g, (Math.random() - .5) * s * .9, s * 3.05 + Math.random() * s * .45, s * (.08 + Math.random() * .12), '#ffffffbb');
    // le torse et le maillot
    g.beginPath(); g.moveTo(-s * .64, s * .42); g.bezierCurveTo(-s * .7, s * .9, -s * .42, s * 1.15, -s * .38, s * 1.4); g.lineTo(s * .38, s * 1.4); g.bezierCurveTo(s * .42, s * 1.15, s * .7, s * .9, s * .64, s * .42); g.bezierCurveTo(s * .4, s * .25, -s * .4, s * .25, -s * .64, s * .42); g.closePath();
    const tg = g.createLinearGradient(-s * .7, 0, s * .7, 0); tg.addColorStop(0, skinD); tg.addColorStop(.5, skin); tg.addColorStop(1, skinD); g.fillStyle = tg; g.fill();
    line(g, 0, s * .45, 0, s * 1.3, '#00000018', s * .06);
    g.beginPath(); g.moveTo(-s * .4, s * 1.32); g.lineTo(s * .4, s * 1.32); g.quadraticCurveTo(s * .44, s * 1.62, s * .3, s * 1.72); g.lineTo(-s * .3, s * 1.72); g.quadraticCurveTo(-s * .44, s * 1.62, -s * .4, s * 1.32); g.closePath();
    g.fillStyle = shade(col, -.15); g.fill(); g.fillStyle = '#ffffff22'; g.fillRect(-s * .38, s * 1.34, s * .76, s * .06);
    g.fillStyle = under; g.fillRect(-s, s * 1.1, s * 2, s * 2.2);
    // les bras : celui qui tire sous l'eau, puis celui qui revient au-dessus (plus clair)
    const arm = (sd, a) => {
      const sx = sd * s * .58, sy = s * .45, back = a > Math.PI;                 // a : 0 = bras tendu devant, π = bras au niveau de la hanche
      const u = back ? 1 - (a - Math.PI) / Math.PI : a / Math.PI, reach = lerp(-1.35, 1.2, u);
      const out = back ? .3 + Math.sin(u * Math.PI) * .45 : .12 + Math.sin(u * Math.PI) * .12, ex = sx + sd * s * out, ey = sy + reach * s * .5, hx = sx + sd * s * (back ? .1 + Math.sin(u * Math.PI) * .25 : .02), hy = sy + reach * s;
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(ex, ey, hx, hy); g.strokeStyle = back ? skin : skinD; g.lineWidth = s * (back ? .22 : .19); g.stroke();
      ell(g, hx, hy + (reach < 0 ? -s * .07 : s * .07), s * .1, s * .15, back ? skin : skinD);
      if (back && sw) for (let i = 0; i < 3; i++) circ(g, lerp(sx, hx, .3 + i * .3) + sd * s * .1, lerp(sy, hy, .3 + i * .3), s * .045, '#e8fbffcc');
    };
    const a1 = sw ? ph % (Math.PI * 2) : .4, a2 = (a1 + Math.PI) % (Math.PI * 2);
    const draw2 = [[-1, a1], [1, a2]].sort((p, q) => (p[1] > Math.PI) - (q[1] > Math.PI));
    for (const [sd, a] of draw2) if (a <= Math.PI) arm(sd, a);
    // la tête : bonnet de bain (couleur du joueur), élastique des lunettes, oreilles
    ell(g, -s * .44, -s * .1, s * .08, s * .13, skinD); ell(g, s * .44, -s * .1, s * .08, s * .13, skinD);
    g.beginPath(); g.ellipse(0, -s * .15, s * .44, s * .52, 0, 0, Math.PI * 2); const cg = g.createRadialGradient(-s * .15, -s * .35, s * .05, 0, -s * .15, s * .55); cg.addColorStop(0, shade(col, .35)); cg.addColorStop(1, shade(col, -.25)); g.fillStyle = cg; g.fill();
    line(g, -s * .44, -s * .02, s * .44, -s * .02, '#1b1d24', s * .07);
    for (const [sd, a] of draw2) if (a > Math.PI) arm(sd, a);
    if (sw) { for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * .2, -s * .68); g.quadraticCurveTo(sd * s * .62, -s * .35, sd * s * .9, s * .2); g.strokeStyle = 'rgba(235,252,255,.55)'; g.lineWidth = s * .09; g.lineCap = 'round'; g.stroke(); for (let i = 0; i < 3; i++) circ(g, sd * s * (.4 + Math.random() * .5), -s * (.4 - Math.random() * .6), s * .06, '#ffffff99'); } ell(g, 0, -s * .72, s * .22, s * .06, 'rgba(235,252,255,.6)'); }
    g.restore();
  }
  // ---- Moussette, le gardien : blouson, jean, moustache… et sa lampe torche
  function drawMoussette(g, t) {
    const c = msAt(cyc, t), x = MX(), fy = MY(), s = H * .19;            // s : sa taille, des pieds à la tête
    const since = t - c.t0, k = Math.min(1, since / .2);
    let face = c.ph === 'watch'; const flip = k < .5; if (flip) face = !face;
    const sx = Math.max(.18, Math.abs(Math.cos(k * Math.PI)));
    // l'ombre au sol, éclairée par la lampe du mur
    ell(g, x, fy, s * .22, s * .045, '#00000066');
    g.save(); g.translate(x, fy); g.scale(sx, 1);
    const jacket = '#4f5b3a', jacketD = '#3a442a', jeans = '#2c3c63', skin = '#e2b08a', hair = '#5a4a3e';
    // les jambes (jean) et les chaussures
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * s * .02, -s * .46); g.lineTo(sd * s * .14, -s * .46); g.lineTo(sd * s * .12, -s * .05); g.lineTo(sd * s * .04, -s * .05); g.closePath(); g.fillStyle = jeans; g.fill(); ell(g, sd * s * .09, -s * .03, s * .075, s * .035, '#1a1a1e'); }
    // le blouson (un peu de ventre)
    g.beginPath(); g.moveTo(-s * .17, -s * .82); g.bezierCurveTo(-s * .24, -s * .7, -s * .22, -s * .5, -s * .16, -s * .44); g.lineTo(s * .16, -s * .44); g.bezierCurveTo(s * .22, -s * .5, s * .24, -s * .7, s * .17, -s * .82); g.bezierCurveTo(s * .08, -s * .86, -s * .08, -s * .86, -s * .17, -s * .82); g.closePath();
    const jg = g.createLinearGradient(-s * .22, 0, s * .22, 0); jg.addColorStop(0, jacketD); jg.addColorStop(.45, jacket); jg.addColorStop(1, jacketD); g.fillStyle = jg; g.fill();
    rr(g, -s * .165, -s * .48, s * .33, s * .04, 3, jacketD);
    if (face) { line(g, 0, -s * .82, 0, -s * .48, '#2a3120', 1.5); rr(g, -s * .13, -s * .72, s * .07, s * .05, 2, null, '#2a3120', 1); rr(g, s * .06, -s * .72, s * .07, s * .05, 2, null, '#2a3120', 1); }
    else { line(g, -s * .1, -s * .8, -s * .08, -s * .5, '#2a312066', 1.2); line(g, s * .1, -s * .8, s * .08, -s * .5, '#2a312066', 1.2); }
    // le cou et la tête
    rr(g, -s * .04, -s * .87, s * .08, s * .05, 2, skin);
    ell(g, 0, -s * .95, s * .1, s * .115, skin);
    if (face) {
      g.beginPath(); g.ellipse(0, -s * 1.0, s * .105, s * .085, 0, Math.PI, Math.PI * 2); g.fillStyle = hair; g.fill();
      ell(g, -s * .1, -s * .95, s * .02, s * .03, skin); ell(g, s * .1, -s * .95, s * .02, s * .03, skin);
      ell(g, -s * .037, -s * .96, s * .012, s * .015, '#1b1b1f'); ell(g, s * .037, -s * .96, s * .012, s * .015, '#1b1b1f');
      line(g, -s * .06, -s * .985, -s * .02, -s * .98, hair, 2); line(g, s * .02, -s * .98, s * .06, -s * .985, hair, 2);
      g.beginPath(); g.moveTo(-s * .055, -s * .905); g.quadraticCurveTo(0, -s * .935, s * .055, -s * .905); g.quadraticCurveTo(0, -s * .9, -s * .055, -s * .905); g.fillStyle = '#4a3a30'; g.fill();   // la moustache
      ell(g, 0, -s * .935, s * .016, s * .014, '#d39a78');
    } else { g.beginPath(); g.ellipse(0, -s * .96, s * .102, s * .11, 0, Math.PI * .9, Math.PI * 2.1); g.fillStyle = hair; g.fill(); ell(g, -s * .1, -s * .95, s * .02, s * .03, skin); ell(g, s * .1, -s * .95, s * .02, s * .03, skin); }
    // les bras : de face, la lampe braquée sur nous ; de dos, la lampe pointe vers le cabanon
    const armC = jacket;
    if (face) {
      g.beginPath(); g.moveTo(-s * .17, -s * .78); g.quadraticCurveTo(-s * .26, -s * .62, -s * .2, -s * .5); g.strokeStyle = armC; g.lineWidth = s * .075; g.lineCap = 'round'; g.stroke(); circ(g, -s * .2, -s * .49, s * .035, skin);
      g.beginPath(); g.moveTo(s * .17, -s * .78); g.quadraticCurveTo(s * .24, -s * .62, s * .13, -s * .56); g.stroke(); circ(g, s * .12, -s * .56, s * .035, skin);
      rr(g, s * .06, -s * .6, s * .1, s * .07, 3, '#2a2a30'); circ(g, s * .11, -s * .565, s * .05, '#3a3a42');
    } else {
      g.beginPath(); g.moveTo(-s * .17, -s * .78); g.quadraticCurveTo(-s * .25, -s * .62, -s * .2, -s * .5); g.strokeStyle = armC; g.lineWidth = s * .075; g.lineCap = 'round'; g.stroke();
      g.beginPath(); g.moveTo(s * .17, -s * .78); g.quadraticCurveTo(s * .27, -s * .7, s * .25, -s * .6); g.stroke();
    }
    g.restore();
    return {face: c.ph === 'watch' && k >= .5, turning: k < 1, torch: [x + s * .11 * sx, fy - s * .565]};
  }
  // ---- la lampe torche : de dos elle éclaire le cabanon ; de face, le faisceau balaie le bassin et nous éblouit
  function drawBeam(g, t, M) {
    const c = msAt(cyc, t), [tx0, ty0] = M.torch;
    g.save(); g.globalCompositeOperation = 'lighter';
    if (!M.face) {
      const rg = g.createRadialGradient(W * .44, H * .12, 4, W * .44, H * .12, W * .22); rg.addColorStop(0, '#fff6d088'); rg.addColorStop(1, '#fff6d000'); g.fillStyle = rg; g.fillRect(W * .15, 0, W * .6, H * .25);
    } else {
      const since = t - c.t0, sweep = clamp01((since - .1) / .25), aim = lerp(-.9, 0, easeOut(sweep)) + Math.sin(t * 1.3) * .05;
      const spread = W * .62, bx = W / 2 + aim * W, by = H * 1.02;
      const gr = g.createLinearGradient(tx0, ty0, bx, by); gr.addColorStop(0, 'rgba(255,248,215,.75)'); gr.addColorStop(.35, 'rgba(255,245,200,.28)'); gr.addColorStop(1, 'rgba(255,245,200,.05)');
      g.beginPath(); g.moveTo(tx0 - 3, ty0); g.lineTo(bx - spread / 2, by); g.lineTo(bx + spread / 2, by); g.lineTo(tx0 + 3, ty0); g.closePath(); g.fillStyle = gr; g.fill();
      for (const d of dust) { const yy = lerp(ty0, by, d.v), xx = lerp(tx0, bx, d.v) + (d.u - .5) * spread * d.v + Math.sin(t * .8 + d.u * 9) * 6; circ(g, xx, yy - ((t * 12 * d.s) % 30), 1.1 * d.s, '#ffffff55'); }
      // l'éblouissement quand il se retourne : on est pile dans la lampe
      const glare = since < .55 ? 1 - since / .55 : 0;
      const fl = g.createRadialGradient(tx0, ty0, 1, tx0, ty0, W * (.07 + glare * .45)); fl.addColorStop(0, '#ffffff'); fl.addColorStop(.15, '#fff7d8dd'); fl.addColorStop(1, '#fff7d800'); g.fillStyle = fl; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 6 + t * .3; line(g, tx0 - Math.cos(a) * W * .09, ty0 - Math.sin(a) * W * .09, tx0 + Math.cos(a) * W * .09, ty0 + Math.sin(a) * W * .09, '#fff7d844', 1.3); }
      if (glare > 0) { g.fillStyle = `rgba(255,250,230,${glare * .32})`; g.fillRect(0, 0, W, H); }
    }
    g.restore();
  }
  function drawWater(g, t) {
    const y0 = Y0(), y1 = Y1(), px = PX(), pw = PW();
    g.save(); rrect(g, px, y0, pw, y1 - y0, 6); g.clip();
    g.strokeStyle = '#8ff4ff26'; g.lineWidth = 2;                               // les reflets des projecteurs qui dansent au fond
    for (let i = 0; i < 8; i++) { g.beginPath(); for (let x = px; x <= px + pw; x += 8) { const y = y0 + (i + .5) * (y1 - y0) / 8 + Math.sin(x * .045 + t * 1.4 + i * 1.7) * 6 + Math.sin(x * .021 - t * .9 + i) * 5; x === px ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    // le reflet de la lune
    for (let i = 0; i < 5; i++) { const yy = y0 + (y1 - y0) * .2 + i * 7, w = W * (.1 - i * .012) * (1 + Math.sin(t * 2 + i) * .15); ell(g, W * .78 + Math.sin(t * 1.5 + i) * 3, yy, w, 2.2, '#fff7d855'); }
    // le canard du couloir d'à côté
    const dx = W * .2 + Math.sin(t * .7) * W * .04, dy = y0 + (y1 - y0) * (.55 + Math.sin(t * .4) * .05);
    ell(g, dx, dy + 6, 14, 5, '#0006'); ell(g, dx, dy, 13, 9, '#f2c230'); circ(g, dx + 8, dy - 7, 6.5, '#f2c230'); ell(g, dx + 15, dy - 6, 4, 2.2, '#ff8a1e'); circ(g, dx + 9, dy - 9, 1.4, MINK);
    for (const w of wake) { w.t += 1 / 60; const k = w.t / 1.1; if (k < 1) { g.globalAlpha = .22 * (1 - k); ell(g, w.x + w.sd * k * W * .07, w.y, 4 + k * 10, 2 + k * 4, '#e6fbff'); g.globalAlpha = 1; } }
    wake = wake.filter(w => w.t < 1.1);
    g.restore();
    // les lignes d'eau (bouées), les fanions
    bgLayer(g, W, H, BG, 'ropes', g => { for (const lx of [W * .34, W * .66]) for (let y = y0 + 6, i = 0; y < y1; y += 11, i++) { const edge = y < y0 + (y1 - y0) * .2 || y > y1 - (y1 - y0) * .2; circ(g, lx, y, 4.6, edge ? (i % 2 ? '#c8283a' : '#e9eef2') : (i % 3 ? '#1d4fa8' : '#e9eef2')); circ(g, lx - 1.3, y - 1.3, 1.4, '#ffffff66'); } for (const fy of [y0 + (y1 - y0) * .2, y1 - (y1 - y0) * .2]) { line(g, px - 4, fy, px + pw + 4, fy, '#ffffff55', 1); for (let i = 0; i < 14; i++) { const x = px + (i + .5) * pw / 14; g.beginPath(); g.moveTo(x - 6, fy); g.lineTo(x + 6, fy); g.lineTo(x, fy + 10); g.closePath(); g.fillStyle = ['#b8283a', '#d7dde3', '#1d4fa8'][i % 3]; g.fill(); } } });
  }
  return {
    dur: MS_DUR, hint: 'Appuie pour nager · lâche quand Moussette se retourne !',
    init(w, h) { W = w; H = h; cyc = moussettePlan(cfg.seed); S = {L: 0, p: 0, vel: 0, hold: false, needUp: false, back: 0, p0: 0, caught: 0, ph: 0, lastC: -9, spot: null}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down() { if (this.mode) return; S.hold = true; if (!S.needUp) SND.stroke(); },
    up() { if (this.mode) return; S.hold = false; S.needUp = false; },
    step(dt, t) {
      fx.step(dt); Lo.quiet = !!this.mode;
      if (this.mode === 'ai' && plan) {                              // un bot : il nage quand Moussette compte, s'arrête à « Mous… »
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
      bgLayer(g, W, H, BG, 'nuit', paintNight);
      drawWater(g, t); drawSwimmer(g, t);
      const M = drawMoussette(g, t);
      drawBeam(g, t, M);
      // pris dans la lumière : un rond de lumière sur le nageur
      if (t - S.lastC < 1.2 && S.spot) { const k = clamp01((t - S.lastC) / 1.2); g.save(); g.globalCompositeOperation = 'lighter'; const rg = g.createRadialGradient(W / 2, swY(), 4, W / 2, swY(), W * .2); rg.addColorStop(0, `rgba(255,250,220,${.6 * (1 - k)})`); rg.addColorStop(1, 'rgba(255,250,220,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); g.restore(); }
      // la bulle : « 1, 2, 3, Mous… sette ! »
      const c = msAt(cyc, t), since = t - c.t0;
      if (c.ph === 'say' || since < .7) {
        const say = c.ph === 'say', k = say ? since / c.d : 1;
        const txt = !say ? 'Moussette !' : k < .25 ? '1…' : k < .5 ? '1, 2…' : k < .72 ? '1, 2, 3…' : 'Mous…';
        const bx = W * .72, by = H * .155, warn = say && k >= .72;
        g.font = `400 ${W * .062}px "Titan One"`; const tw = g.measureText(txt).width + 28;
        rr(g, bx - tw / 2, by - 23, tw, 46, 20, !say ? '#ffd23f' : warn ? '#ffe1d6' : '#ffffff', MINK, 3);
        g.beginPath(); g.moveTo(bx - tw / 2 + 10, by + 8); g.lineTo(bx - tw / 2 - 16, by + 22); g.lineTo(bx - tw / 2 + 20, by + 16); g.fillStyle = !say ? '#ffd23f' : warn ? '#ffe1d6' : '#ffffff'; g.fill();
        tx(g, txt, bx, by + 1, W * .062, warn || !say ? '#d7263d' : MINK, {st: false});
      }
      if (c.ph === 'watch' && S.vel > .5 && S.back <= 0 && t - c.t0 < MS_GRACE) tx(g, 'STOP !', W / 2, swY() - (S.L % 2 ? -50 : 50), W * .08, MBAD, {sw: 5});
      if (t - S.lastC < .5) { g.fillStyle = `rgba(224,43,58,${.18 * (1 - (t - S.lastC) / .5)})`; g.fillRect(0, 0, W, H); }
      // un léger voile sombre sur les bords (la nuit)
      const vg = g.createRadialGradient(W / 2, H * .55, H * .3, W / 2, H * .55, H * .75); vg.addColorStop(0, 'rgba(0,0,20,0)'); vg.addColorStop(1, 'rgba(0,0,20,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
      tx(g, `${nf(total())} m`, W * .86, H * .975, W * .055, '#fff', {sw: 4});
      fx.draw(g); ban.draw(g, W, H * .55, dt, W * .14); drawPops(g, dt);
    },
    value: () => Math.round(total() * 100), live: () => Math.round(total()),
    scoreTxt: () => `${ic('person-simple-swim')} ${nf(total())} m`, endTxt: v => `${nf(v / 100)} mètres`,
    snap: t => [t, S.L, S.p, S.vel, S.hold && !S.needUp ? 1 : 0, S.caught, S.back],
    apply(a) {
      const [, L, p, vel, hold, cn] = a;
      if (cn > S.caught) { S.caught = cn; S.lastC = a[0]; S.spot = [W / 2, swY()]; ban.show('GRILLÉ !', MBAD, 'retour au mur'); fx.burst(W / 2, swY(), 14, ['#ffffff', '#bfe9ff'], 120, .6, 0, 4); }
      if (L > S.L) popTxt(W / 2, H / 2, 'Longueur !', MGOLD);
      S.L = L; S.vel = vel; S.hold = !!hold; S.needUp = false; S.back = 0; S.p = p;
    },
    ai(v, salt = 1) { const r = seedR(cfg, 53 + salt); plan = {dist: v / 100, react: .22 + r() * .15, margin: .02 + r() * .12}; },
  };
}
PLACE_GAMES.moussette = {
  name: '1, 2, 3… Moussette !', rule: 'C’est la nuit, on se baigne en douce chez Moussette… Appuie pour nager, lâche pour t’arrêter. Moussette compte dos tourné, puis se retourne d’un coup avec sa lampe torche : si tu bouges encore, t’es grillé, retour au mur ! Nage le plus loin possible en 20 secondes.',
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
