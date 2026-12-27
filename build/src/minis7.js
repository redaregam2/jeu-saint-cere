// ================================================================ 10. LE NOUVEAU GYMNASE : « Balle au prisonnier »
// Tu es au milieu du terrain : l'équipe d'en face te vise ! Glisse le doigt pour bouger et esquive les ballons.
// 3 vies, 30 secondes. Chaque lanceur vise l'endroit où tu es quand il arme son bras : bouge au dernier moment !
const BP_DUR = 30, BP_ARM = .6;
function prisonPlan(seed) {
  const r = mulberry(seed), out = []; let t = .9;
  while (t < BP_DUR) {
    const side = r() < .5 ? 0 : r() < .5 ? 1 : 2, u = .12 + r() * .76, sp = .55 + .55 * (t / BP_DUR) + r() * .15;
    out.push({t, side, u, sp, jx: (r() - .5) * .12, jy: (r() - .5) * .12});
    if (t > 6 && r() < .3) out.push({t: t + .12, side: (side + 1) % 3, u: .12 + r() * .76, sp: sp * .95, jx: (r() - .5) * .2, jy: (r() - .5) * .2});
    t += Math.max(.42, 1.15 - t * .04) * (.75 + r() * .5);
  }
  return out;
}
// ---- les personnages vus d'en haut (un peu de biais) : (x, y) = les pieds, s = la taille ; contour encre, maillot avec texte
function drawTopKid(g, x, y, s, shirt, skin, hair, run, armAng, name, txt) {
  const ink = DS.ink, lw = Math.max(1.2, s * .028);
  const limb = (x1, y1, x2, y2, w1, w2, c) => { tnLimb(g, x1, y1, x2, y2, w1 + lw * 2, w2 + lw * 2, ink); tnLimb(g, x1, y1, x2, y2, w1, w2, c); };
  dsShadow(g, x, y + s * .04, s * .46, s * .16, .34);
  const sw = Math.sin(run) * s * .14, skD = shade(skin, -.12);
  // les jambes, chaussettes et baskets
  for (const sd of [-1, 1]) { const fx0 = x + sd * s * .14 - sd * sw * .6 * (sd > 0 ? 1 : -1); limb(x + sd * s * .12, y - s * .45, fx0, y - s * .06, s * .14, s * .11, skD); limb(fx0, y - s * .16, fx0, y - s * .05, s * .12, s * .11, '#f6f6f2');
    g.beginPath(); g.ellipse(fx0, y - s * .02, s * .1, s * .055, 0, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); line(g, fx0 - s * .07, y - s * .02, fx0 + s * .07, y - s * .02, shade(shirt, -.1), Math.max(1, s * .025)); }
  // le short
  rr(g, x - s * .26, y - s * .6, s * .52, s * .22, s * .07, '#1f2b4a', ink, lw); line(g, x, y - s * .5, x, y - s * .38, 'rgba(255,255,255,.18)', lw);
  // le maillot (volume, col en V, texte)
  g.beginPath(); g.moveTo(x - s * .3, y - s * .95); g.quadraticCurveTo(x - s * .35, y - s * .62, x - s * .27, y - s * .5); g.lineTo(x + s * .27, y - s * .5); g.quadraticCurveTo(x + s * .35, y - s * .62, x + s * .3, y - s * .95); g.quadraticCurveTo(x, y - s * 1.03, x - s * .3, y - s * .95); g.closePath();
  const sg = g.createLinearGradient(x - s * .3, 0, x + s * .3, 0); sg.addColorStop(0, shade(shirt, -.22)); sg.addColorStop(.45, shade(shirt, .12)); sg.addColorStop(1, shade(shirt, -.3)); g.fillStyle = sg; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.beginPath(); g.moveTo(x - s * .1, y - s * .97); g.lineTo(x, y - s * .86); g.lineTo(x + s * .1, y - s * .97); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = Math.max(1.2, s * .035); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(x - s * .3, y - s * .58, s * .6, s * .035);
  if (txt) dsText(g, txt, x, y - s * .72, s * .16, 'rgba(255,255,255,.92)', {f: DS.title, sh: 'rgba(0,0,0,.25)', mw: s * .5});
  // les bras (manches courtes à la couleur du maillot) ; l'un peut armer le ballon
  const ar = armAng === undefined ? null : armAng;
  const arm = (sd, ex, ey) => { limb(x + sd * s * .3, y - s * .9, ex, ey, s * .13, s * .1, skin); limb(x + sd * s * .3, y - s * .9, lerp(x + sd * s * .3, ex, .3), lerp(y - s * .9, ey, .3), s * .16, s * .15, shirt); };
  arm(-1, x - s * .38 - sw * .4, y - s * .58);
  if (ar === null) arm(1, x + s * .38 + sw * .4, y - s * .58); else arm(1, x + s * .3 + Math.cos(ar) * s * .45, y - s * .9 + Math.sin(ar) * s * .45);
  // la tête : la vraie photo du joueur ; les adversaires de Figeac, eux, ont la tête des mauvais jours
  if (name) dsPortrait(g, name, x, y - s * 1.2, s * .3, {col: shirt});
  else {
    const hx = x, hy = y - s * 1.2, r = s * .28;
    circ(g, hx, hy, r + lw, ink); const sk = g.createRadialGradient(hx - r * .3, hy - r * .35, r * .1, hx, hy, r * 1.1); sk.addColorStop(0, shade(skin, .12)); sk.addColorStop(1, shade(skin, -.12)); circ(g, hx, hy, r, sk);
    g.beginPath(); g.arc(hx, hy - s * .04, r * 1.04, Math.PI * .93, Math.PI * 2.07); g.closePath(); g.fillStyle = hair; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    for (const sd of [-1, 1]) { circ(g, hx + sd * r * .34, hy + r * .12, r * .1, ink); g.save(); g.translate(hx + sd * r * .34, hy - r * .1); g.rotate(sd * .45); line(g, -r * .16, 0, r * .16, 0, ink, Math.max(1.2, r * .1)); g.restore(); }
    g.beginPath(); g.arc(hx, hy + r * .62, r * .2, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = Math.max(1, r * .08); g.stroke();
  }
}
function drawDodgeBall(g, x, y, r, spin) {
  circ(g, x, y, r + Math.max(1.2, r * .1), DS.ink);
  const bg = g.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); bg.addColorStop(0, '#ff9a7a'); bg.addColorStop(.6, '#e8402a'); bg.addColorStop(1, '#a3220f'); circ(g, x, y, r, bg);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.translate(x, y); g.rotate(spin);
  g.strokeStyle = '#ffd23f'; g.lineWidth = r * .22; for (const a of [0, Math.PI * 2 / 3, Math.PI * 4 / 3]) { g.beginPath(); g.arc(Math.cos(a) * r * .9, Math.sin(a) * r * .9, r * .8, a + Math.PI * .6, a + Math.PI * 1.4); g.stroke(); }
  g.restore(); circ(g, x - r * .35, y - r * .38, r * .22, 'rgba(255,255,255,.55)');
}
// ---- le nouveau gymnase, en couches (dessiné une fois) : grandes baies vitrées, gradins, banderole, protections, parquet verni
// qui reflète les fenêtres, lignes des autres sports, et le terrain bleu de la balle au prisonnier avec le blason au centre
function bpPaintGym(g, W, H, z) {
  const ink = DS.ink;
  g.fillStyle = vgrad(g, 0, H * .2, ['#e8eef4', '#cfd9e2']); g.fillRect(0, 0, W, H * .2);
  for (let i = 0; i < 4; i++) { const wx = W * (.02 + i * .25) + (i > 1 ? W * .02 : 0) - (i < 2 ? W * .0 : 0), ww = W * .2; if (i === 1 || i === 2) continue;
    rr(g, wx, H * .008, ww, H * .058, 3, vgrad(g, H * .008, H * .066, ['#8fd0ff', '#e4f5ff']), ink, 1.6);
    for (let k = 1; k < 3; k++) line(g, wx + ww * k / 3, H * .008, wx + ww * k / 3, H * .066, '#8a96a3', 1.5);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(wx + ww * .15, H * .012); g.lineTo(wx + ww * .3, H * .012); g.lineTo(wx + ww * .15, H * .06); g.lineTo(wx + ww * .02, H * .06); g.closePath(); g.fill(); }
  // les gradins (les gens sont dessinés à part : ils bougent)
  for (let row = 0; row < 2; row++) { const y = H * (.074 + row * .036); rr(g, 0, y, W, H * .036, 0, row ? '#56606c' : '#68737f'); line(g, 0, y, W, y, 'rgba(255,255,255,.25)', 1.5); }
  // la banderole et les protections murales
  { const bx = W * .26, bw = W * .48, by = H * .148, bh = H * .032; rr(g, bx + 2, by + 3, bw, bh, 4, 'rgba(0,0,0,.25)'); rr(g, bx, by, bw, bh, 4, '#1d3f8a', ink, 1.6); for (const sd of [0, 1]) { const ex = sd ? bx + bw : bx; g.fillStyle = '#16326e'; g.beginPath(); g.moveTo(ex, by + 3); g.lineTo(ex + (sd ? W * .03 : -W * .03), by + bh / 2); g.lineTo(ex, by + bh - 3); g.closePath(); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); }
    dsText(g, 'GYMNASE DE SAINT-CÉRÉ', W / 2, by + bh / 2 + 1, W * .032, DS.gold, {sh: 'rgba(0,0,0,.35)', mw: bw * .92}); }
  for (let i = 0; i < 8; i++) rr(g, i * W / 8 + 2, H * .185, W / 8 - 4, H * .013, 3, i % 2 ? '#2f6fb5' : '#e63946', ink, 1.2);
  // le parquet verni : lames, veinures, reflets des baies vitrées
  g.fillStyle = vgrad(g, H * .2, H, ['#e7bb7f', '#d6a062', '#c98f52']); g.fillRect(0, H * .2, W, H * .8);
  const r = mulberry(13);
  for (let x = 0, k = 0; x < W; x += W * .05, k++) { g.fillStyle = k % 3 === 0 ? 'rgba(120,70,30,.07)' : k % 3 === 1 ? 'rgba(255,240,210,.06)' : 'rgba(0,0,0,0)'; g.fillRect(x, H * .2, W * .05, H * .8); line(g, x, H * .2, x, H, 'rgba(130,80,40,.25)', 1); }
  for (let y = H * .2; y < H; y += H * .06) for (let x = ((y / (H * .06)) % 2) * W * .025; x < W; x += W * .1) line(g, x, y, x, y + H * .06, 'rgba(130,80,40,.2)', 1);
  for (let i = 0; i < 40; i++) { const x0 = r() * W, y0 = H * (.2 + r() * .8); g.strokeStyle = 'rgba(120,70,30,.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + 3, y0 + H * .02, x0 - 1, y0 + H * .04); g.stroke(); }
  for (const wx of [.12, .78]) { const gr = g.createLinearGradient(0, H * .2, 0, H * .75); gr.addColorStop(0, 'rgba(255,255,255,.22)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(W * wx, H * .2); g.lineTo(W * (wx + .2), H * .2); g.lineTo(W * (wx + .3), H * .75); g.lineTo(W * (wx + .06), H * .75); g.closePath(); g.fill(); }
  // les lignes des autres sports (hand, volley, badminton)
  g.strokeStyle = 'rgba(54,196,106,.55)'; g.lineWidth = 2; g.strokeRect(W * .05, H * .25, W * .9, H * .7);
  g.strokeStyle = 'rgba(255,210,63,.6)'; g.strokeRect(W * .18, H * .35, W * .64, H * .5);
  // le terrain : peinture bleue (avec son reflet), lignes blanches, cercle central et blason
  rr(g, z.x0 + 3, z.y0 + 5, z.x1 - z.x0, z.y1 - z.y0, 2, 'rgba(40,20,0,.18)');
  g.fillStyle = vgrad(g, z.y0, z.y1, ['#3d86d6', '#2f6fbe', '#2a62ac']); g.fillRect(z.x0, z.y0, z.x1 - z.x0, z.y1 - z.y0);
  for (const wx of [.12, .78]) { const gr = g.createLinearGradient(0, z.y0, 0, H * .75); gr.addColorStop(0, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(Math.max(z.x0, W * wx), z.y0); g.lineTo(W * (wx + .2), z.y0); g.lineTo(Math.min(z.x1, W * (wx + .3)), H * .75); g.lineTo(W * (wx + .06), H * .75); g.closePath(); g.fill(); }
  const cy = (z.y0 + z.y1) / 2;
  g.beginPath(); g.arc(W / 2, cy, W * .14, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.08)'; g.fill();
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3; g.strokeRect(z.x0, z.y0, z.x1 - z.x0, z.y1 - z.y0);
  g.beginPath(); g.arc(W / 2, cy, W * .14, 0, Math.PI * 2); g.stroke(); line(g, z.x0, cy, z.x1, cy, 'rgba(255,255,255,.6)', 2);
  dsText(g, 'SC', W / 2, cy + 1, W * .11, 'rgba(255,255,255,.16)', {sh: false});
  g.strokeStyle = ink; g.lineWidth = 1.2; g.strokeRect(z.x0 - 2, z.y0 - 2, z.x1 - z.x0 + 4, z.y1 - z.y0 + 4);
  // un chariot de ballons et des plots dans les coins
  for (const [cx0, cy0] of [[W * .045, H * .975], [W * .955, H * .975]]) { g.beginPath(); g.moveTo(cx0 - W * .02, cy0); g.lineTo(cx0, cy0 - H * .028); g.lineTo(cx0 + W * .02, cy0); g.closePath(); g.fillStyle = '#ff8a1e'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); line(g, cx0 - W * .011, cy0 - H * .012, cx0 + W * .011, cy0 - H * .012, '#fff', 2); }
  dsGrain(g, W, H, .04); dsVignette(g, W, H, .22);
}
function prisonScene(cfg, q) {
  let W, H, pat, S, fx, ban, drag = null, plan = null; const L = mkLoud(), BG = {};
  const col = pcol(q), SKN = ['#e0b089', '#c98d66', '#f1c7a5', '#8d5a3b'], HR = ['#3a2618', '#1a1a1a', '#a0692e', '#5a3a22'];
  const name = q && q.n;
  const Z = () => ({x0: W * .08, x1: W * .92, y0: H * .2, y1: H * .95});
  const PR = () => W * .065, BR = () => W * .042;
  const from = b => { const z = Z(); return b.side === 0 ? [lerp(z.x0, z.x1, b.u), z.y0 - H * .07] : b.side === 1 ? [z.x0 - W * .05, lerp(z.y0, z.y1 - H * .2, b.u)] : [z.x1 + W * .05, lerp(z.y0, z.y1 - H * .2, b.u)]; };
  // la position d'un ballon : il part au moment du lancer vers la cible visée, et continue tout droit
  function ballAt(i, t) {
    const b = pat[i], A = S.aim[i]; if (!A || t < b.t + BP_ARM) return null;
    const [x0, y0] = from(b), dx = A[0] - x0, dy = A[1] - y0, d = Math.hypot(dx, dy) || 1, u = (t - b.t - BP_ARM) * b.sp * H;
    const x = x0 + dx / d * u, y = y0 + dy / d * u;
    return x < -60 || x > W + 60 || y > H + 60 || y < -80 ? null : [x, y];
  }
  function hit(t) {
    S.lives--; S.inv = t + 1.3; S.lastHit = t;
    if (S.lives <= 0) { S.out = t; ban.show('Prisonnier !', DS.bad, null, 1.4); L.snd('crash'); L.vib([80, 40, 120]); }
    else { ban.show('Touché !', DS.bad, `encore ${S.lives} vie${S.lives > 1 ? 's' : ''}`, .9); L.snd('thump'); L.vib(90); }
    fx.burst(S.x, S.y, 16, {kind: 'dot', cols: ['#ff6a55', '#ffffff', '#ffd23f'], sp: 200, life: .5, grav: 0, sz: 4}); fx.burst(S.x, S.y - PR(), 6, {kind: 'star', cols: ['#ffd23f', '#fff6b0'], sp: 150, life: .6, grav: 100, sz: 6});
  }
  return {
    dur: BP_DUR, hint: 'Glisse le doigt n’importe où pour bouger', skin: 'ds',
    init(w, h) { W = w; H = h; pat = prisonPlan(cfg.seed); const z = Z(); S = {x: W / 2, y: lerp(z.y0, z.y1, .62), tx: W / 2, ty: lerp(z.y0, z.y1, .62), lives: 3, inv: 0, out: 0, lastHit: -9, aim: {}, hits: new Set()}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y) { if (this.mode) return; drag = [x, y, S.tx, S.ty]; },
    move(x, y) { if (this.mode || !drag) return; const z = Z(); S.tx = Math.max(z.x0 + PR(), Math.min(z.x1 - PR(), drag[2] + (x - drag[0]) * 1.15)); S.ty = Math.max(z.y0 + PR(), Math.min(z.y1 - PR(), drag[3] + (y - drag[1]) * 1.15)); },
    up() { drag = null; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.now = t;
      const z = Z();
      if (this.mode === 'ai' && plan && !S.out) {                  // un bot : il esquive… sauf quand il doit se faire toucher
        const want = plan.hits.find(h => !h.done && t >= h.t - .5);
        let best = null;
        for (let k = 0; k < 13; k++) {
          const a = k * Math.PI * 2 / 12, rr0 = k === 12 ? 0 : W * .14, cx = Math.max(z.x0 + PR(), Math.min(z.x1 - PR(), S.x + Math.cos(a) * rr0)), cy = Math.max(z.y0 + PR(), Math.min(z.y1 - PR(), S.y + Math.sin(a) * rr0));
          let md = 1e9; for (let i = 0; i < pat.length; i++) { if (pat[i].t > t + 1 || pat[i].t + BP_ARM + 3 < t) continue; for (const f of [.1, .25, .45]) { const p = ballAt(i, t + f); if (p) md = Math.min(md, Math.hypot(p[0] - cx, p[1] - cy)); } }
          if (want) md = -md;
          const sc = md - Math.hypot(cx - W / 2, cy - lerp(z.y0, z.y1, .6)) * .15;
          if (!best || sc > best.sc) best = {sc, cx, cy};
        }
        S.tx = best.cx; S.ty = best.cy;
        if (want && t >= want.t) { want.done = 1; hit(want.t); }          // à l'instant prévu : son temps tombe pile
      }
      if (!S.out) { const sp = W * 1.6 * dt, dx = S.tx - S.x, dy = S.ty - S.y, d = Math.hypot(dx, dy); if (d > sp) { S.x += dx / d * sp; S.y += dy / d * sp; } else { S.x = S.tx; S.y = S.ty; } S.run = (S.run || 0) + Math.min(d, sp) * .09; }
      // les lanceurs visent là où tu es quand ils arment
      pat.forEach((b, i) => { if (!S.aim[i] && t >= b.t) S.aim[i] = [S.x + b.jx * W, S.y + b.jy * H]; });
      if (this.mode === 'tv' || this.mode === 'ai' || S.out) { if (S.out && t - S.out > 1.4) this.over = true; return; }
      if (t > S.inv) for (let i = 0; i < pat.length; i++) { if (S.hits.has(i)) continue; const p = ballAt(i, t); if (p && Math.hypot(p[0] - S.x, p[1] - S.y) < PR() + BR() * .8) { S.hits.add(i); hit(t); break; } }
    },
    draw(g, t) {
      const dt = Math.max(0, Math.min(.1, t - (this._lt || 0))), z = Z(); this._lt = t;
      bgLayer(g, W, H, BG, 'gym3' + (dsFonts() ? 1 : 0), x => bpPaintGym(x, W, H, z));
      // les gradins pleins : ça bouge, et ça se lève quand tu te fais toucher
      { const cheer = clamp01(1 - (t - S.lastHit) / 1.4);
        for (let row = 0; row < 2; row++) { const y = H * (.074 + row * .036); for (let i = 0; i < 17; i++) { const x = (i + row * .5) * W / 16.5, k = (i * 7 + row * 3) % 5, up = cheer > 0 && (i + row) % 2 === 0 ? Math.abs(Math.sin(t * 9 + i)) * H * .008 * cheer : 0, bob = Math.sin(t * 2.2 + i * 1.3 + row) * H * .0015;
          const shirt = ['#e63946', '#1d3f8a', '#ffd23f', '#36c46a', '#8e6bbf'][k], hy = y + H * .007 + bob - up;
          rr(g, x - W * .019, y + H * .015 - up, W * .038, H * .021, 4, shirt, 'rgba(28,27,58,.6)', 1);
          if (up > 0) { line(g, x - W * .016, y + H * .017 - up, x - W * .024, y + H * .002 - up * 1.6, SKN[(i + row) % 4], 2.5); line(g, x + W * .016, y + H * .017 - up, x + W * .024, y + H * .002 - up * 1.6, SKN[(i + row) % 4], 2.5); }
          circ(g, x, hy, W * .0145 + 1, 'rgba(28,27,58,.6)'); circ(g, x, hy, W * .0145, SKN[(i + row) % 4]); g.beginPath(); g.arc(x, hy - 1, W * .015, Math.PI, 0); g.fillStyle = HR[(i * 3 + row) % 4]; g.fill(); } } }
      // le tableau d'affichage : les vies de Saint-Céré, le chrono, Figeac
      { const bx = W * .29, bw = W * .42, by = H * .008, bh = H * .062, el = Math.min(BP_DUR, S.out || t);
        rr(g, bx + 2, by + 3, bw, bh, 6, 'rgba(0,0,0,.3)'); rr(g, bx, by, bw, bh, 6, '#1b1d29', DS.ink, 2); rr(g, bx + 4, by + 4, bw - 8, bh - 8, 4, '#0e1018');
        dsText(g, 'ST-CÉRÉ', bx + bw * .2, by + bh * .3, W * .022, '#9ad1ff', {f: DS.body, w: 900, sh: false}); dsText(g, 'FIGEAC', bx + bw * .8, by + bh * .3, W * .022, '#d6b0ff', {f: DS.body, w: 900, sh: false});
        for (let i = 0; i < 3; i++) { const on = i < S.lives, lost = !on && i === S.lives && t - S.lastHit < .5, hx = bx + bw * (.09 + i * .11), hy = by + bh * .68, hs = W * .016 * (lost ? 1 + (t - S.lastHit) * 1.2 : 1);
          g.save(); if (lost) g.globalAlpha = 1 - (t - S.lastHit) * 2; g.beginPath(); g.moveTo(hx, hy + hs * .9); g.bezierCurveTo(hx - hs * 1.6, hy - hs * .2, hx - hs * .6, hy - hs * 1.3, hx, hy - hs * .4); g.bezierCurveTo(hx + hs * .6, hy - hs * 1.3, hx + hs * 1.6, hy - hs * .2, hx, hy + hs * .9); g.fillStyle = on || lost ? '#ff4d6d' : 'rgba(255,255,255,.14)'; g.fill(); if (on) { g.strokeStyle = 'rgba(255,190,200,.6)'; g.lineWidth = 1; g.stroke(); } g.restore(); }
        const low = !S.out && BP_DUR - el < 5;
        g.save(); g.shadowColor = '#ffb02e'; g.shadowBlur = 8; dsText(g, nf(el, 1), bx + bw * .5, by + bh * .55, W * .055, low && (t * 4) % 1 < .5 ? '#ff6a55' : '#ffb02e', {sh: false}); g.restore();
        for (let i = 0; i < 3; i++) circ(g, bx + bw * (.69 + i * .1), by + bh * .68, W * .011, '#e8402a'); }
      // les adversaires de Figeac : ils arment leur bras, la cible au sol, puis ils lancent
      pat.forEach((b, i) => {
        if (t < b.t - .4 || t > b.t + BP_ARM + .4) return;
        const [x, y] = from(b), arm = t >= b.t && t < b.t + BP_ARM, A = S.aim[i], s0 = W * .1;
        const k = clamp01((t - b.t) / BP_ARM), toA = A ? Math.atan2(A[1] - y, A[0] - x) : Math.PI / 2, armAng = arm ? toA + Math.PI - k * 1.2 : t >= b.t + BP_ARM ? toA : undefined;
        if (arm && A) {
          g.setLineDash([6, 8]); g.lineDashOffset = -t * 40; line(g, x, y - s0 * .8, A[0], A[1], 'rgba(255,255,255,.5)', 2); g.setLineDash([]); g.lineDashOffset = 0;
          const rr0 = W * .045 * (1.2 - k * .4), pul = 1 + Math.sin(t * 20) * .06;
          g.beginPath(); g.ellipse(A[0], A[1], rr0 * 1.25 * pul, rr0 * .7 * pul, 0, 0, Math.PI * 2); g.fillStyle = `rgba(255,60,40,${.12 + k * .18})`; g.fill();
          g.save(); g.translate(A[0], A[1]); g.scale(1, .6); g.rotate(t * 3); g.setLineDash([rr0 * .5, rr0 * .3]); g.beginPath(); g.arc(0, 0, rr0 * 1.1 * pul, 0, Math.PI * 2); g.strokeStyle = `rgba(255,60,40,${.5 + k * .5})`; g.lineWidth = 3; g.stroke(); g.setLineDash([]); g.restore();
          line(g, A[0] - rr0 * 1.4, A[1], A[0] - rr0 * .5, A[1], 'rgba(255,60,40,.85)', 2.5); line(g, A[0] + rr0 * .5, A[1], A[0] + rr0 * 1.4, A[1], 'rgba(255,60,40,.85)', 2.5);
        }
        drawTopKid(g, x, y + s0 * .3, s0 * .9, '#5b2a86', SKN[i % 4], HR[i % 4], 0, armAng, null, 'FIGEAC');
        if (arm && A) drawDodgeBall(g, x + Math.cos(armAng) * s0 * .45, y + s0 * .3 - s0 * .81 + Math.sin(armAng) * s0 * .45, BR() * .9, 0);
      });
      // les ballons en vol : ombre au sol, traînée, rotation
      for (let i = 0; i < pat.length; i++) { const p = ballAt(i, t); if (!p) continue;
        dsShadow(g, p[0] + 4, p[1] + BR() * 1.6, BR() * 1.1, BR() * .45, .32);
        for (let k = 3; k >= 1; k--) { const q0 = ballAt(i, t - .025 * k); if (q0) { g.globalAlpha = .12 * (4 - k); circ(g, q0[0], q0[1], BR() * (1 - k * .1), '#ffd2c4'); g.globalAlpha = 1; } }
        drawDodgeBall(g, p[0], p[1], BR(), t * 12 + i); }
      // moi : le corps et ma tête (ma vraie photo), qui court quand je bouge ; quand je suis touché, des étoiles
      const blink = t < S.inv && Math.floor(t * 12) % 2 === 0;
      if (!blink) drawTopKid(g, S.x, S.y + PR() * 1.0, PR() * 1.7, col, '#e8b48c', '#3b2a20', S.run || 0, undefined, name, 'ST-CÉRÉ');
      if (t - S.lastHit < 1.2 && !S.out) for (let i = 0; i < 3; i++) { const a = t * 6 + i * 2.1, hy = S.y - PR() * 1.05; g.save(); g.translate(S.x + Math.cos(a) * PR() * .7, hy + Math.sin(a) * PR() * .25); g.rotate(a); g.fillStyle = DS.gold; g.beginPath(); for (let k = 0; k < 10; k++) { const aa = k * Math.PI / 5, rr0 = k % 2 ? PR() * .09 : PR() * .2; g.lineTo(Math.cos(aa) * rr0, Math.sin(aa) * rr0); } g.closePath(); g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1; g.stroke(); g.restore(); }
      if (!this.mode && t < 2.4 && !S.out) { g.save(); g.globalAlpha = 1 - clamp01((t - 1.7) / .7); dsPill(g, W / 2, H * .9, H * .044, 'glisse le doigt pour esquiver', {fill: DS.gold}); g.restore(); }
      if (S.out) { g.fillStyle = `rgba(10,8,30,${(clamp01((t - S.out) / .5) * .4).toFixed(3)})`; g.fillRect(0, 0, W, H); }
      if (t - S.lastHit < .25) { g.fillStyle = `rgba(255,60,40,${.3 * (1 - (t - S.lastHit) / .25)})`; g.fillRect(0, 0, W, H); }
      fx.draw(g); ban.draw(g, W, H * .45, dt, W * .1); drawPops(g, dt);
    },
    value: t => Math.round(Math.min(BP_DUR, S.out || t) * 1000) * 10 + Math.max(0, S.lives), live: () => Math.floor(Math.min(BP_DUR, S.out || S.now || 0)),
    scoreTxt: () => `${ic('volleyball')} ${'♥'.repeat(Math.max(0, S.lives))}`, endTxt: v => (v % 10 ? `${v % 10} vie${v % 10 > 1 ? 's' : ''} sauvée${v % 10 > 1 ? 's' : ''}` : `${nf(Math.floor(v / 10) / 1000, 1)} s`),
    snap: t => [t, S.x / W, S.y / H, S.lives, S.out, ...Object.entries(S.aim).filter(([i]) => pat[i].t > t - 3).flatMap(([i, a]) => [+i, a[0] / W, a[1] / H])],
    apply(a) {
      const [, x, y, lives, out, ...am] = a;
      if (lives < S.lives) { S.lastHit = a[0]; S.inv = a[0] + 1.3; ban.show(lives ? 'Touché !' : 'Prisonnier !', DS.bad, null, .9); fx.burst(S.x, S.y, 14, {kind: 'dot', cols: ['#ff6a55', '#ffffff'], sp: 200, life: .5, grav: 0, sz: 4}); }
      S.tx = x * W; S.ty = y * H; S.lives = lives; S.out = out;
      for (let i = 0; i + 2 < am.length; i += 3) S.aim[am[i]] = [am[i + 1] * W, am[i + 2] * H];
    },
    ai(v, salt = 1) {                                          // un bot : il tient « s » secondes et se fait toucher le bon nombre de fois
      const lives = v % 10, surv = Math.floor(v / 10) / 1000, n = 3 - lives, r = seedR(cfg, 211 + salt);
      const hits = [];
      if (lives === 0) { for (let i = 0; i < 2; i++) hits.push({t: surv * (.25 + i * .35) + r() * .5}); hits.push({t: surv}); }
      else for (let i = 0; i < n; i++) hits.push({t: 2 + (i + r() * .8) * (BP_DUR - 3) / Math.max(1, n)});
      plan = {hits: hits.sort((a, b) => a.t - b.t)};
    },
  };
}
PLACE_GAMES.prisonnier = {
  name: 'Balle au prisonnier', rule: 'Tu es seul sur le terrain et l’équipe d’en face te vise ! Glisse le doigt pour bouger et esquiver les ballons. Ils visent là où tu es quand ils armeront leur bras : bouge au dernier moment ! 3 vies, tiens 30 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, BP_DUR * 10000 + 3, 0)), key: v => v,
  fmt: v => Math.floor(v / 10) >= BP_DUR * 1000 ? (v % 10) + ' vie' + (v % 10 > 1 ? 's' : '') : nf(Math.floor(v / 10) / 1000, 1) + ' s', sub: v => Math.floor(v / 10) >= BP_DUR * 1000 ? 'a tenu jusqu’au bout' : 'fait prisonnier',
  bot: () => { let t = 0, l = 3; while (t < BP_DUR && l > 0) { t += .1; if (R() < .1 * (.05 + .16 * t / BP_DUR)) l--; } return Math.round(Math.min(BP_DUR, t) * 1000) * 10 + l; },
  sim: (v, c, t) => { const end = Math.floor(v / 10); return t >= end ? {fin: v} : {v: Math.floor(Math.max(0, t) / 1000)}; }, dur: v => Math.floor(v / 10) + 300,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('volleyball')} ${esc(PLACE_GAMES.prisonnier.fmt(s.fin))}</span>` : `<span class="mv-txt">${s.wait ? '…' : (s.v || 0) + ' s'}</span>`, scene: prisonScene,
};

// ================================================================ 11. LE COLLÈGE : « Le contrôle surprise »
// Du calcul mental, le plus vite possible : 4 réponses, une seule bonne. Une bonne : +1, une fausse : −1. 30 secondes.
const CT_DUR = 30;
function controlePlan(seed) {
  const r = mulberry(seed), I = (a, b) => a + Math.floor(r() * (b - a + 1)), out = [];
  for (let i = 0; i < 40; i++) {
    let s, c;
    if (i < 4) { if (r() < .6) { const a = I(3, 19), b = I(2, 15); s = `${a} + ${b}`; c = a + b; } else { const a = I(10, 30), b = I(2, a - 1); s = `${a} − ${b}`; c = a - b; } }
    else if (i < 9) { const a = I(3, 9), b = I(3, 9); s = `${a} × ${b}`; c = a * b; }
    else if (i < 14) { const k = r(); if (k < .35) { const a = I(14, 68), b = I(13, 49); s = `${a} + ${b}`; c = a + b; } else if (k < .7) { const b = I(3, 9), c0 = I(3, 9); s = `${b * c0} ÷ ${b}`; c = c0; } else { const a = I(42, 95), b = I(13, a - 8); s = `${a} − ${b}`; c = a - b; } }
    else { const k = r(); if (k < .4) { const a = I(3, 9), b = I(3, 9), d = I(2, 12); s = `${a} × ${b} + ${d}`; c = a * b + d; } else if (k < .7) { const a = I(11, 15), b = I(3, 7); s = `${a} × ${b}`; c = a * b; } else { const a = I(120, 250), b = I(35, 99); s = `${a} − ${b}`; c = a - b; } }
    const opts = new Set([c]), cand = [c + 1, c - 1, c + 10, c - 10, c + 2, c - 2, +String(c).split('').reverse().join(''), c + 5, c - 5];
    while (opts.size < 4) { const x = cand[Math.floor(r() * cand.length)]; if (x >= 0 && x !== c) opts.add(x); else opts.add(c + 3 + Math.floor(r() * 9)); }
    out.push({s, c, o: [...opts].sort(() => r() - .5)});
  }
  return out;
}
const ctNote = pts => Math.max(0, Math.min(20, Math.round(pts * 1.2)));   // 17 bonnes réponses nettes : 20/20
// ---- la refonte « Maury 2.5D » du contrôle : la salle de classe (tableau, horloge, le prof qui surveille), la copie sur la table
const CT_PROF = {skin: '#f1c9a5', hair: '#6a4a36', style: 'bun', top: '#7a5a8a', collar: '#ffffff', glasses: true, pearls: true, ph: .6};       // Mme Belvédère
function ctPaintClass(g, W, H, me) {
  const ink = DS.ink, DY = H * .245;
  // le mur de la classe, le tableau vert, la frise de l'alphabet
  g.fillStyle = vgrad(g, 0, DY, ['#f3e6c8', '#e6d4ae']); g.fillRect(0, 0, W, DY);
  for (let i = 0; i < 14; i++) { const x = W * (.03 + i * .07); rr(g, x, H * .006, W * .055, H * .016, 2, ['#ff7a6e', '#ffd23f', '#6ec5ff', '#7cd18a'][i % 4], ink, 1); dsText(g, 'ABCDEFGHIJKLMN'[i], x + W * .0275, H * .0145, H * .011, ink, {sh: false}); }
  const bx = W * .24, by = H * .035, bw = W * .73, bh = H * .155;
  rr(g, bx - 5, by - 5, bw + 10, bh + 10, 6, ink); rr(g, bx - 3.5, by - 3.5, bw + 7, bh + 7, 5, '#b77a42'); rr(g, bx, by, bw, bh, 3, vgrad(g, by, by + bh, ['#3a6b55', '#2b5443']));
  g.save(); rrect(g, bx, by, bw, bh, 3); g.clip(); for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,255,255,.035)'; g.beginPath(); g.ellipse(bx + bw * (.1 + i * .14), by + bh * (.3 + (i % 3) * .2), bw * .12, bh * .12, .3, 0, Math.PI * 2); g.fill(); } g.restore();
  dsText(g, 'Cours de Mme Belvédère', bx + bw * .34, by + bh * .2, bh * .15, 'rgba(246,243,234,.9)', {f: DS.hand, w: 400, sh: false, mw: bw * .62});
  dsText(g, 'Contrôle surprise !', bx + bw * .34, by + bh * .47, bh * .2, '#fff3a6', {f: DS.hand, w: 400, sh: false, mw: bw * .62});
  line(g, bx + bw * .05, by + bh * .62, bx + bw * .63, by + bh * .61, 'rgba(255,243,166,.75)', 2);
  dsText(g, 'calcul mental · 30 s', bx + bw * .33, by + bh * .8, bh * .12, 'rgba(246,243,234,.7)', {f: DS.hand, w: 400, sh: false, mw: bw * .58});
  rr(g, bx, by + bh + 2, bw, H * .009, 2, '#a86a38', ink, 1.2); rr(g, bx + bw * .1, by + bh - H * .002, W * .04, H * .006, 2, '#fffaf0'); rr(g, bx + bw * .16, by + bh - H * .003, W * .025, H * .007, 2, '#ffd2dc'); rr(g, bx + bw * .25, by + bh - H * .006, W * .07, H * .01, 2, '#3a3a48', ink, 1);
  // la table : bois clair verni, son bord, quelques gravures
  g.fillStyle = vgrad(g, DY, H, ['#d39a5e', '#c08548', '#a96f3a']); g.fillRect(0, DY, W, H - DY);
  for (let i = 0; i < 18; i++) { const y = DY + H * .02 + i * H * .042; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * .3, y + H * .006 * Math.sin(i), W * .7, y - H * .006 * Math.cos(i), W, y + H * .004); g.strokeStyle = 'rgba(90,45,15,.14)'; g.lineWidth = 1.4; g.stroke(); }
  rr(g, -4, DY - H * .012, W + 8, H * .018, 3, '#e0aa6c', ink, 1.8); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, DY - H * .01, W, 1.5);
  g.fillStyle = vgrad(g, DY + H * .006, DY + H * .03, ['rgba(60,30,10,.3)', 'rgba(60,30,10,0)']); g.fillRect(0, DY + H * .006, W, H * .024);
  // la trousse et la règle, au bord de la table
  // la copie : feuille Seyès, marge rouge, un peu de travers
  const px = W * .05, py = H * .265, pw = W * .9, ph = H * .7;
  dsShadow(g, px + pw / 2, py + ph + 4, pw * .55, H * .015, .45);
  g.save(); g.translate(px + pw / 2, py + ph / 2); g.rotate(-.012); g.translate(-pw / 2, -ph / 2);
  rr(g, 4, 6, pw, ph, 4, 'rgba(60,30,10,.25)'); rr(g, 0, 0, pw, ph, 4, '#fdfdfa', ink, 1.6);
  g.save(); rrect(g, 0, 0, pw, ph, 4); g.clip();
  for (let y = H * .03; y < ph; y += H * .0068) { const big = Math.round((y - H * .03) / (H * .0068)) % 4 === 0; line(g, 0, y, pw, y, big ? '#9cb8e2' : '#d4e2f4', big ? 1.2 : .8); }
  for (let x = pw * .12; x < pw; x += H * .0272) line(g, x, 0, x, ph, '#eaf0f9', .8);
  line(g, pw * .1, 0, pw * .1, ph, '#e8737a', 2);
  for (let i = 0; i < 4; i++) { circ(g, pw * .045, ph * (.15 + i * .23), W * .012, '#e9e2d0'); circ(g, pw * .045, ph * (.15 + i * .23), W * .012 - 1.5, '#c8b99a'); }
  g.restore();
  dsText(g, 'Nom : ' + me, pw * .14, H * .035, H * .024, '#2a3a8e', {f: DS.hand, w: 400, a: 'left', sh: false, mw: pw * .5});
  dsText(g, 'Classe : 4e B', pw * .14, H * .07, H * .018, '#2a3a8e', {f: DS.hand, w: 400, a: 'left', sh: false});
  g.restore();
  // le crayon posé sur la copie
  g.save(); g.translate(W * .14, H * .975); g.rotate(-.35);
  rr(g, -W * .2, -H * .009, W * .3, H * .018, 3, '#ffc93a', ink, 1.6); g.fillStyle = '#e8a31a'; g.fillRect(-W * .19, -H * .002, W * .28, H * .006);
  rr(g, W * .1, -H * .009, W * .03, H * .018, 2, '#c9ced6', ink, 1.4); rr(g, W * .13, -H * .009, W * .035, H * .018, 4, '#ff8fa0', ink, 1.4);
  g.beginPath(); g.moveTo(-W * .2, -H * .009); g.lineTo(-W * .25, 0); g.lineTo(-W * .2, H * .009); g.closePath(); g.fillStyle = '#f2d2a8'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); circ(g, -W * .243, 0, H * .003, '#333');
  g.restore();
  dsGrain(g, W, H, .04); dsVignette(g, W, H, .22);
}
function ctClock(g, x, y, r, fr, t) {                           // l'horloge de la classe : le temps qui reste en rouge, la trotteuse qui tourne
  const ink = DS.ink;
  dsShadow(g, x, y + r * 1.05, r * .8, r * .16, .3);
  circ(g, x, y, r + 3, ink); circ(g, x, y, r, '#fffaf0');
  if (fr > 0) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * .86, -Math.PI / 2 + Math.PI * 2 * (1 - fr), -Math.PI / 2 + Math.PI * 2 * 1); g.closePath(); g.fillStyle = fr < .25 ? 'rgba(255,90,78,.55)' : 'rgba(255,90,78,.25)'; g.fill(); }
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(g, x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, ink, i % 3 ? 1.4 : 2.6); }
  const a = -Math.PI / 2 + Math.PI * 2 * (1 - fr); line(g, x, y, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, '#d8323e', 2.2);
  line(g, x, y, x + Math.cos(-Math.PI / 3) * r * .45, y + Math.sin(-Math.PI / 3) * r * .45, ink, 3);
  circ(g, x, y, r * .09, ink);
}
function controleScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {}, me = (q && q.n) || 'Reda', bump = dsBump();
  const btn = k => ({x: W * (k % 2 ? .73 : .27), y: H * (.665 + Math.floor(k / 2) * .148), w: W * .4, h: H * .118});
  function answer(k, t) {
    if (S.lock > t) return;
    const pb = P[S.i], ok = pb.o[k] === pb.c; S.last = {k, t, ok, i: S.i};
    if (ok) { S.good++; S.streak++; popTxt(btn(k).x, btn(k).y - H * .07, S.streak >= 3 ? `+1 · série ${S.streak}` : '+1', DS.good); L.snd('ding', Math.min(6, S.streak)); L.vib(10); S.lock = t + .3; if (S.streak % 5 === 0) fx.burst(W / 2, H * .44, 18, {kind: 'star', cols: [DS.gold, '#fff6b0', '#ff9a3d'], sp: 220, life: .9, grav: 200, sz: 6}); }
    else { S.bad++; S.streak = 0; popTxt(btn(k).x, btn(k).y - H * .07, '−1', DS.bad); L.snd('buzz'); L.vib(70); S.lock = t + .75; }
    S.next = S.lock;
  }
  return {
    dur: CT_DUR, hint: 'Touche la bonne réponse, le plus vite possible', skin: 'ds',
    init(w, h) { W = w; H = h; P = controlePlan(cfg.seed); S = {i: 0, good: 0, bad: 0, streak: 0, last: null, lock: 0, next: 0}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode) return;
      for (let k = 0; k < 4; k++) { const b = btn(k); if (Math.abs(x - b.x) < b.w / 2 && Math.abs(y - b.y) < b.h / 2) { answer(k, t); return; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (S.last && S.last.i === S.i && t >= S.next) S.i++;
      if (this.mode === 'ai' && plan) { const a = plan[S.i]; if (a && S.lock <= t && t >= a.t) { const pb = P[S.i]; answer(a.ok ? pb.o.indexOf(pb.c) : pb.o.findIndex(x => x !== pb.c), t); } }
    },
    draw(g, t, done) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean;
      const bk = 'cl' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, x => ctPaintClass(x, W, H, me));
      // l'horloge, et le prof qui surveille devant le tableau
      ctClock(g, W * .115, H * .115, W * .085, clamp01(1 - t / CT_DUR), t);
      const L0 = S.last && t - S.last.t < .9 ? S.last : null, mood = L0 ? (L0.ok ? (S.streak >= 3 ? 'happy' : 'ok') : 'angry') : t < 1.6 ? 'talk' : 'idle';
      dsBust(g, W * .85, H * .25, W * .078, CT_PROF, t, mood);
      const say = t < 1.6 ? 'Sortez une feuille !' : L0 && !L0.ok ? 'Faux !' : L0 && S.streak >= 5 && S.streak % 5 === 0 ? 'Bravo !' : null;
      if (say && !clean) { dsBubble(g, W * .3, H * .05, W * .44, H * .068, [W * .77, H * .1]); dsText(g, say, W * .52, H * .084, H * .026, ink, {f: DS.body, w: 900, sh: false, mw: W * .4}); }
      // la question, au stylo (elle tremble quand on se trompe)
      const pb = P[S.i], sh = S.last && S.last.i === S.i && !S.last.ok ? Math.sin((t - S.last.t) * 50) * 6 * clamp01(1 - (t - S.last.t) / .4) : 0;
      dsText(g, `Question ${S.i + 1}`, W * .17, H * .385, H * .02, '#6b7a99', {f: DS.hand, w: 400, a: 'left', sh: false});
      dsText(g, pb.s + ' = ?', W / 2 + sh, H * .455, Math.min(W * .12, H * .068), '#1d2a7a', {f: DS.hand, w: 400, sh: 'rgba(29,42,122,.15)', mw: W * .8});
      if (S.last && S.last.i === S.i && t - S.last.t < .6) {           // la correction au stylo rouge, à côté de la question
        const k = clamp01((t - S.last.t) / .25), x = W * .86, y = H * .385;
        g.save(); g.strokeStyle = '#d62828'; g.lineWidth = 5; g.lineCap = 'round'; g.globalAlpha = 1 - clamp01((t - S.last.t - .4) / .2);
        g.beginPath(); if (S.last.ok) { g.moveTo(x - 18, y); g.lineTo(x - 18 + 12 * Math.min(1, k * 2), y + 12 * Math.min(1, k * 2)); if (k > .5) g.lineTo(x - 6 + 26 * (k - .5) * 2, y + 12 - 34 * (k - .5) * 2); }
        else { g.moveTo(x - 14, y - 14); g.lineTo(x - 14 + 28 * Math.min(1, k * 2), y - 14 + 28 * Math.min(1, k * 2)); if (k > .5) { g.moveTo(x + 14, y - 14); g.lineTo(x + 14 - 28 * (k - .5) * 2, y - 14 + 28 * (k - .5) * 2); } }
        g.stroke(); g.restore();
      }
      if (S.streak >= 3 && !clean) dsPill(g, W / 2, H * .54, H * .038, `Série de ${S.streak} !`, {fill: DS.gold, s: bump(S.streak, t)});
      // les 4 réponses : des touches façon accueil (verte si juste, rouge si faux, la bonne montrée en clair)
      for (let k = 0; k < 4; k++) {
        const b = btn(k), Lk = S.last && S.last.i === S.i ? S.last : null, mine = Lk && Lk.k === k, good = Lk && pb.o[k] === pb.c && !Lk.ok;
        const col = mine ? (Lk.ok ? '#22a447' : '#e8453c') : good ? '#bdf0cc' : null, down = mine && t - Lk.t < .15;
        dsButton(g, b, '', {kind: mine ? 'main' : 'sec', col: col || undefined, down});
        dsText(g, String(pb.o[k]), b.x, b.y + 1 + (down ? 3 : 0), Math.min(W * .1, b.h * .46), mine ? '#fff' : ink, mine ? {out: ink, ow: 4, sh: false} : {sh: false});
      }
      // la note, entourée au stylo rouge
      const pts = Math.max(0, S.good - S.bad), ns = bump(ctNote(pts), t);
      g.save(); g.translate(W * .79, H * .32); g.rotate(-.12); g.scale(ns, ns);
      g.beginPath(); g.ellipse(0, 0, W * .13, H * .036, 0, 0, Math.PI * 2); g.strokeStyle = '#d62828'; g.lineWidth = 2.8; g.stroke(); g.beginPath(); g.ellipse(2, -2, W * .128, H * .034, .05, Math.PI * .1, Math.PI * 1.6); g.lineWidth = 1.4; g.stroke();
      dsText(g, `${ctNote(pts)}/20`, 0, 1, H * .03, '#d62828', {f: DS.hand, w: 400, sh: false}); g.restore();
      fx.draw(g); ban.draw(g, W, H * .45, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.max(0, S.good - S.bad) * 100 + Math.min(99, S.good), live: () => Math.max(0, S.good - S.bad),
    scoreTxt: () => `${ic('exam')} ${Math.max(0, S.good - S.bad)}`, endTxt: v => `Note : ${ctNote(Math.floor(v / 100))}/20`,
    snap: t => [t, S.i, S.good, S.bad, S.streak, S.last ? S.last.k : -1, S.last ? S.last.t : -1, S.last && S.last.ok ? 1 : 0, S.last ? S.last.i : -1],
    apply(a) {
      const [, i, good, bad, streak, lk, lt, lok, li] = a;
      if (good > S.good) popTxt(W / 2, H * .5, '+1', MGOOD); if (bad > S.bad) popTxt(W / 2, H * .5, '−1', MBAD);
      Object.assign(S, {i, good, bad, streak, last: lk >= 0 ? {k: lk, t: lt, ok: !!lok, i: li} : null, next: 1e9});
    },
    ai(v, salt = 1) {                                          // un bot : ses bonnes et fausses réponses, à un rythme régulier
      const pts = Math.floor(v / 100), good = Math.max(pts, v % 100), bad = good - pts, n = good + bad, r = seedR(cfg, 231 + salt);
      const wrong = new Set([...Array(n).keys()].sort(() => r() - .5).slice(0, bad)), gap = (CT_DUR - 1.5) / Math.max(1, n + bad * .5);
      let t = .8; plan = [...Array(n)].map((_, i) => { const a = {t, ok: !wrong.has(i)}; t += gap * (a.ok ? 1 : 1.5) * (.85 + r() * .3); return a; });
    },
  };
}
PLACE_GAMES.controle = {
  name: 'Le contrôle surprise', rule: 'Interro surprise de calcul mental en cours de Mme Belvédère, au collège ! 4 réponses, une seule est bonne : touche-la le plus vite possible. Bonne réponse : +1, fausse : −1. Ça devient de plus en plus dur. 30 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => ctNote(Math.floor(v / 100)) + '/20', sub: v => (v % 100) + ' bonne' + (v % 100 > 1 ? 's' : '') + ' réponse' + (v % 100 > 1 ? 's' : ''),
  bot: () => { let gd = 0, bd = 0, t = .8; while (t < CT_DUR) { const ok = R() < .86 - gd * .012; if (ok) gd++; else bd++; t += (1.15 + R() * .9) * (ok ? 1 : 1.5) + gd * .03; } return Math.max(0, gd - bd) * 100 + Math.min(99, gd); },
  sim: progSim(v => Math.floor(v / 100), CT_DUR * 1000), dur: () => CT_DUR * 1000,
  viz: s => lanePts(ic('exam'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 16), scene: controleScene,
};

// ================================================================ 12. LES TOURS DE SAINT-LAURENT : « Le guetteur »
// Du haut des tours, tu surveilles la place du marché : trouve le pote demandé dans la foule, le plus vite possible !
// Attention, les autres potes sont aussi dans la foule… 3 manches.
const GT_ROUND = 8, GT_N = 3, GT_PEN = 1.5;
const GT_SKIN = ['#f1c7a5', '#e0ac85', '#c68863', '#8d5a3b', '#f6d5b8'], GT_HAIR = ['#2b1d14', '#5a3a22', '#a0692e', '#d9b25f', '#1a1a1a', '#7a4a2a', '#c0c0c0'];
const GT_SHIRT = ['#e63946', '#2a62d4', '#36c46a', '#ffd23f', '#9b5de5', '#f15bb5', '#00bbf9', '#f4a261', '#ffffff', '#3d405b'];
function guetteurPlan(seed, names) {
  const r = mulberry(seed), pool = names.filter(n => PHOTO[n]).sort(() => r() - .5);
  return [...Array(GT_N)].map((_, ri) => {
    const tgt = pool[ri % pool.length], decoys = pool.filter(n => n !== tgt), people = [];
    const n = 34 + ri * 8, nf0 = Math.min(decoys.length, 4 + ri * 2);
    for (let i = 0; i < n; i++) people.push({x: r(), y: r(), vx: (r() - .5) * .08, vy: (r() - .5) * .06, skin: GT_SKIN[Math.floor(r() * 5)], hair: GT_HAIR[Math.floor(r() * 7)], shirt: GT_SHIRT[Math.floor(r() * 10)], bald: r() < .12, hat: r() < .1});
    for (let i = 0; i < nf0; i++) people[i].who = decoys[i % decoys.length];
    people[nf0].who = tgt; people[nf0].tgt = true;
    return {tgt, people: people.sort(() => r() - .5)};
  });
}
const gtTri = v => { const m = ((v % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
function guetteurScene(cfg, q) {
  let W, H, plan, S, fx, ban, ai = null, pp = [], pig = [], miss = []; const L = mkLoud(), BG = {};
  const Z = () => ({x0: W * .05, x1: W * .95, y0: H * .2, y1: H * .9}), HR = () => W * .042;
  const at = (p, t) => { const z = Z(); return [lerp(z.x0 + HR(), z.x1 - HR(), gtTri(p.x + p.vx * t)), lerp(z.y0 + HR(), z.y1 - HR(), gtTri(p.y + p.vy * t))]; };
  const RD = () => plan[Math.min(GT_N - 1, S.r)];
  const pop = (x, y, txt, col, who) => pp.push({x, y, txt, col, who, t: 0});
  function found(t) { const e = t - S.phT; S.tot += e + S.pen; S.times.push(e + S.pen); S.ph = 'got'; S.phT = t; ban.show('Trouvé !', DS.good, `${nf(e + S.pen, 1)} s`, 1); L.snd('quizOk'); L.vib(25); }
  function scare(x, y, t) { for (const p of pig) if (!p.fly && Math.hypot(p.x * W - x, p.y * H - y) < W * .22) { p.fly = t; p.dir = Math.atan2(p.y * H - y, p.x * W - x) + (Math.random() - .5) * .6; } }
  function tapAt(x, y, t) {
    if (S.ph !== 'look') return;
    scare(x, y, t);
    const P = RD(); let best = null;
    for (const p of P.people) { const [px, py] = at(p, t - S.phT), d = Math.hypot(px - x, py - y); if (d < HR() * 1.6 && (!best || d < best.d)) best = {p, d, px, py}; }
    if (!best) return;
    if (best.p.tgt) { S.hitP = [best.px, best.py]; found(t); fx.burst(best.px, best.py, 26, {kind: 'confetti', cols: [DS.gold, '#ffffff', DS.good], sp: 200, life: .9, grav: 220}); fx.ring(best.px, best.py, DS.gold, HR() * 3, .5, 4); }
    else { S.pen += GT_PEN; S.wrongs++; miss.push({x: best.px, y: best.py, t}); pop(best.px, best.py - HR() * 2.2, best.p.who ? `Non, c’est ${best.p.who} !` : 'Raté !', DS.bad, best.p.who); L.snd('buzz'); L.vib(60); }
  }
  // un passant vu d'en haut, un peu de biais : ombre, épaules, bras qui balancent, tête (ou la vraie photo du pote), contour encre
  function walker(g, p, i, x, y, r0, tt) {
    const ink = DS.ink, sw = Math.sin(tt * 7 + i) * r0 * .22, bob = Math.abs(Math.sin(tt * 7 + i)) * r0 * .08;
    dsShadow(g, x + r0 * .35, y + r0 * .9, r0 * 1.35, r0 * .55, .3);
    for (const [sx, s2] of [[-1, sw], [1, -sw]]) { g.beginPath(); g.ellipse(x + sx * r0 * 1.02, y + r0 * .42 + s2, r0 * .3, r0 * .4, 0, 0, Math.PI * 2); g.fillStyle = p.skin; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); }
    const sg = g.createLinearGradient(x - r0 * 1.2, 0, x + r0 * 1.2, 0); sg.addColorStop(0, shade(p.shirt, -.22)); sg.addColorStop(.45, shade(p.shirt, .08)); sg.addColorStop(1, shade(p.shirt, -.3));
    g.beginPath(); g.ellipse(x, y + r0 * .5 - bob, r0 * 1.15, r0 * .72, 0, 0, Math.PI * 2); g.fillStyle = sg; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
    if (i % 7 === 3) { rrect(g, x + r0 * .85, y + r0 * .45 - sw, r0 * .75, r0 * .52, 3); g.fillStyle = '#d4a865'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); circ(g, x + r0 * 1.05, y + r0 * .55 - sw, r0 * .12, '#e63946'); circ(g, x + r0 * 1.3, y + r0 * .6 - sw, r0 * .12, '#7cc243'); }
    else if (i % 9 === 5) { g.save(); g.translate(x - r0 * 1.1, y + r0 * .2 + sw); g.rotate(-.5); rrect(g, -r0 * .12, -r0 * .9, r0 * .24, r0 * 1.3, r0 * .12); g.fillStyle = '#e8b56a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.1; g.stroke(); g.restore(); }
    const hy = y - r0 * .12 - bob;
    if (p.who) { dsPortrait(g, p.who, x, hy, r0 * .86, {col: (PERSO[p.who] && PERSO[p.who].c) || '#888'}); return; }
    circ(g, x, hy, r0 * .9 + 1.4, ink); circ(g, x, hy, r0 * .9, p.skin);
    if (!p.bald) { g.beginPath(); g.arc(x, hy, r0 * .9, Math.PI * .92, Math.PI * 2.08); g.closePath(); g.fillStyle = p.hair; g.fill(); }
    if (p.hat) { circ(g, x, hy - r0 * .28, r0 * .84 + 1.2, ink); circ(g, x, hy - r0 * .28, r0 * .84, '#232331'); circ(g, x, hy - r0 * .28, r0 * .14, '#4a4a5c'); }
    circ(g, x - r0 * .3, hy + r0 * .18, r0 * .09, ink); circ(g, x + r0 * .3, hy + r0 * .18, r0 * .09, ink);
    circ(g, x - r0 * .34, hy - r0 * .22, r0 * .18, 'rgba(255,255,255,.22)');
  }
  // la place du Mercadial vue du haut des tours : pavés en éventail autour de la fontaine, platanes, étals, terrasse, bancs
  function paintBg(g) {
    const ink = DS.ink, z = Z(), fx0 = W / 2, fy0 = (z.y0 + z.y1) / 2;
    g.fillStyle = '#d3c5a8'; g.fillRect(0, 0, W, H);
    const rnd = mulberry(77);
    for (let y = 0, j = 0; y < H; y += 12, j++) for (let x = (j % 2) * 8 - 8; x < W; x += 16) {
      const d = Math.hypot(x - fx0, y - fy0); if (d < W * .3) continue;
      const k = rnd(); rrect(g, x + 1, y + 1, 14, 10, 4); g.fillStyle = k < .3 ? '#c3b496' : k < .6 ? '#d9ccb0' : k < .8 ? '#cbbd9f' : '#e0d4ba'; g.fill();
      g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x + 3, y + 2, 10, 2); g.fillStyle = 'rgba(90,70,40,.12)'; g.fillRect(x + 2, y + 9, 12, 2);
    }
    for (let ring = 0; ring < 9; ring++) { const rr0 = W * (.13 + ring * .019), n = Math.round(rr0 * Math.PI * 2 / 15); for (let i = 0; i < n; i++) { const a = (i + (ring % 2) * .5) / n * Math.PI * 2, x = fx0 + Math.cos(a) * rr0, y = fy0 + Math.sin(a) * rr0; g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2); rrect(g, -6.5, -4.5, 13, 9, 3.5); g.fillStyle = (i + ring) % 3 ? '#cfc1a3' : '#bfb091'; g.fill(); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(-5, -3.5, 10, 1.6); g.restore(); } }
    // le caniveau autour de la place
    rrect(g, z.x0 - 6, z.y0 - 6, z.x1 - z.x0 + 12, z.y1 - z.y0 + 12, 10); g.strokeStyle = 'rgba(110,92,64,.4)'; g.lineWidth = 4; g.stroke();
    // la fontaine : la vasque de pierre en relief (l'eau qui bouge est dessinée à chaque image)
    dsShadow(g, fx0 + 6, fy0 + 10, W * .13, W * .1, .3);
    circ(g, fx0, fy0 + 5, W * .108, '#8a7f6a'); circ(g, fx0, fy0, W * .108 + 1.5, ink); circ(g, fx0, fy0, W * .108, '#b9ae97'); circ(g, fx0, fy0, W * .09, '#8a7f6a');
    circ(g, fx0 - W * .025, fy0 - W * .03, W * .06, 'rgba(255,255,255,.08)');
    // les platanes, vus d'en haut : de gros feuillages en boules, ombre portée, reflets
    for (const [x, y] of [[.12, .27], [.88, .27], [.12, .83], [.88, .83]]) {
      const cx = W * x, cy = H * y; dsShadow(g, cx + W * .05, cy + W * .07, W * .14, W * .11, .35);
      const blobs = []; for (let i = 0; i < 8; i++) blobs.push([cx + Math.cos(i * .8 + x * 9) * W * .055, cy + Math.sin(i * .8 + x * 9) * W * .05, W * (.05 + (i % 3) * .008)]);
      blobs.push([cx, cy, W * .065]);
      for (const [bx, by, r] of blobs) circ(g, bx, by, r + 1.8, ink);
      for (const [bx, by, r] of blobs) { const gr = g.createRadialGradient(bx - r * .3, by - r * .35, r * .1, bx, by, r); gr.addColorStop(0, '#7cb653'); gr.addColorStop(1, '#3f7a32'); g.fillStyle = gr; g.beginPath(); g.arc(bx, by, r, 0, Math.PI * 2); g.fill(); }
      for (let i = 0; i < 10; i++) circ(g, cx + (rnd() - .5) * W * .14, cy + (rnd() - .5) * W * .12, W * .008, 'rgba(255,255,220,.35)');
    }
    // les étals du marché, en haut de la place : auvents rayés en relief, cagettes de fruits et légumes devant
    [['#e63946', .16], ['#2a62d4', .5], ['#2f9a55', .84]].forEach(([c, x], si) => {
      const ax = W * x - W * .13, ay = z.y0 - H * .036, aw = W * .26, ah = H * .05;
      rrect(g, ax + 2, ay + 4, aw, ah + H * .012, 4); g.fillStyle = 'rgba(30,20,10,.25)'; g.fill();
      for (let k = 0; k < 4; k++) { const cx = ax + aw * (.14 + k * .24), cy = ay + ah + H * .016; rrect(g, cx - W * .026, cy - H * .008, W * .052, H * .02, 2); g.fillStyle = '#b07a44'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.1; g.stroke();
        const fc = [['#e63946', '#ff6b5a'], ['#ffd23f', '#f4b02a'], ['#7cc243', '#4f9a2f'], ['#f48b29', '#e36b10']][(k + si) % 4]; for (let m = 0; m < 5; m++) circ(g, cx - W * .018 + m * W * .009, cy - H * .002 + (m % 2) * 2, W * .0055, fc[m % 2]); }
      rrect(g, ax, ay, aw, ah, 5); g.fillStyle = c; g.fill();
      g.save(); rrect(g, ax, ay, aw, ah, 5); g.clip(); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 8; i++) if (i % 2) g.fillRect(ax + i * aw / 8, ay, aw / 8, ah);
      const sh = g.createLinearGradient(0, ay, 0, ay + ah); sh.addColorStop(0, 'rgba(255,255,255,.22)'); sh.addColorStop(1, 'rgba(0,0,0,.18)'); g.fillStyle = sh; g.fillRect(ax, ay, aw, ah); g.restore();
      g.beginPath(); for (let i = 0; i <= 8; i++) { const sx = ax + i * aw / 8; i ? g.arc(sx - aw / 16, ay + ah, aw / 16, 0, Math.PI) : g.moveTo(sx, ay + ah); } g.fillStyle = shade(c, -.1); g.fill();
      rrect(g, ax, ay, aw, ah, 5); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    });
    // la terrasse du café, en bas : parasols rouges et blancs en relief
    for (let i = 0; i < 3; i++) { const x = W * (.3 + i * .2), y = z.y1 - H * .035, r = W * .058; dsShadow(g, x + 5, y + 7, r * 1.15, r * .9, .3);
      for (let k = 0; k < 8; k++) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, k * Math.PI / 4, (k + 1) * Math.PI / 4); g.closePath(); g.fillStyle = k % 2 ? '#f6f1e6' : '#d0202f'; g.fill(); }
      const sh = g.createRadialGradient(x - r * .3, y - r * .3, r * .1, x, y, r); sh.addColorStop(0, 'rgba(255,255,255,.25)'); sh.addColorStop(1, 'rgba(0,0,0,.15)'); g.fillStyle = sh; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke(); circ(g, x, y, 3, ink); }
    // des bancs et des bacs à fleurs le long des bords
    for (const [x, y] of [[.08, .55], [.92, .55]]) { rrect(g, W * x - W * .02, H * y - H * .05, W * .04, H * .1, 4); g.fillStyle = '#9b6a3e'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke(); for (let k = 1; k < 4; k++) line(g, W * x - W * .02, H * y - H * .05 + k * H * .025, W * x + W * .02, H * y - H * .05 + k * H * .025, 'rgba(60,35,15,.4)', 1); }
    dsVignette(g, W, H, .22);
  }
  return {
    dur: GT_N * (GT_ROUND + 1.9) + .5, skin: 'ds', hint: 'Touche le pote demandé dans la foule',
    init(w, h) { W = w; H = h; plan = guetteurPlan(cfg.seed, cfg.names || NAMES); S = {r: 0, ph: 'in', phT: 0, tot: 0, pen: 0, wrongs: 0, times: [], hitP: null}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; pp = []; miss = [];
      const r = mulberry((cfg.seed ^ 0x9161) >>> 0); pig = []; for (let i = 0; i < 7; i++) { let x, y; do { x = .12 + r() * .76; y = .25 + r() * .6; } while (Math.hypot((x - .5) * W, (y - .55) * H) < W * .16); pig.push({x, y, ph: r() * 6, fly: 0, dir: 0}); } },
    down(x, y, t) { if (this.mode) return; tapAt(x, y, t); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = t - S.phT;
      if (this.mode === 'ai' && ai && S.ph === 'look' && ai[S.r] != null && e >= ai[S.r]) { const p = RD().people.find(x => x.tgt), [px, py] = at(p, ai[S.r]); S.hitP = [px, py]; found(S.phT + ai[S.r]); }
      if (S.ph === 'in' && e >= .9) { S.ph = 'look'; S.phT = S.phT + .9; S.pen = 0; }
      else if (S.ph === 'look' && e >= GT_ROUND) { S.tot += GT_ROUND + S.pen; S.times.push(GT_ROUND + S.pen); const p = RD().people.find(x => x.tgt); S.hitP = at(p, e); S.ph = 'got'; S.phT = t; ban.show('Raté…', DS.bad, `${RD().tgt} était là !`, 1.1); L.snd('quizKo'); }
      else if (S.ph === 'got' && e >= 1) { if (S.r >= GT_N - 1) { this.over = true; S.ph = 'end'; } else { S.r++; S.ph = 'in'; S.phT = t; S.hitP = null; miss = []; } }
    },
    bar(t) { return S.ph === 'look' ? 1 - (t - S.phT) / GT_ROUND : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, z = Z(), P = RD(), ink = DS.ink, clean = !!window.__thumbClean, fx0 = W / 2, fy0 = (z.y0 + z.y1) / 2;
      const bk = 'place3' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, paintBg);
      // l'eau de la fontaine qui frémit, le jet au milieu
      { const wr = W * .09, gr = g.createRadialGradient(fx0 - wr * .3, fy0 - wr * .3, wr * .1, fx0, fy0, wr); gr.addColorStop(0, '#8fd3f0'); gr.addColorStop(1, '#3f95c4'); g.fillStyle = gr; g.beginPath(); g.arc(fx0, fy0, wr, 0, Math.PI * 2); g.fill();
        for (let i = 0; i < 3; i++) { const k = ((t * .45 + i / 3) % 1); g.beginPath(); g.arc(fx0, fy0, wr * (.3 + k * .68), 0, Math.PI * 2); g.strokeStyle = `rgba(255,255,255,${.5 * (1 - k)})`; g.lineWidth = 1.6; g.stroke(); }
        circ(g, fx0, fy0, W * .03 + 1.5, ink); circ(g, fx0, fy0, W * .03, '#c9bea7'); circ(g, fx0, fy0, W * .014, '#dff3ff');
        for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + t * .6, k = (t * 1.6 + i * .37) % 1, d = W * (.018 + k * .045); circ(g, fx0 + Math.cos(a) * d, fy0 + Math.sin(a) * d - Math.sin(k * Math.PI) * W * .02, 1.6, 'rgba(255,255,255,.85)'); } }
      // les pigeons : ils picorent, et s'envolent quand on tape près d'eux
      for (const p of pig) {
        let x = p.x * W + Math.sin(t * .4 + p.ph) * W * .02, y = p.y * H + Math.cos(t * .3 + p.ph) * H * .01, s = W * .018, a = 1, fl = 0;
        if (p.fly) { const k = t - p.fly; if (k > 2.5) { p.fly = 0; p.x = .12 + Math.random() * .76; p.y = .25 + Math.random() * .6; } x += Math.cos(p.dir) * k * W * .7; y += Math.sin(p.dir) * k * W * .7 - k * H * .05; s *= 1 + k * .6; a = clamp01(1.4 - k * .7); fl = 1; }
        g.save(); g.globalAlpha = a; g.translate(x, y); dsShadow(g, 3, 5 + fl * 10, s, s * .45, .25);
        if (fl) { const fw = Math.sin(t * 30) * .6; for (const sd of [-1, 1]) { g.save(); g.scale(sd, 1); g.rotate(fw); g.beginPath(); g.ellipse(s * .7, 0, s * .8, s * .3, -.2, 0, Math.PI * 2); g.fillStyle = '#9aa3b2'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1; g.stroke(); g.restore(); } }
        g.beginPath(); g.ellipse(0, 0, s * .45, s * .65, 0, 0, Math.PI * 2); g.fillStyle = '#a7b0be'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.1; g.stroke();
        const hy = -s * .55 + (fl ? 0 : Math.max(0, Math.sin(t * 6 + p.ph * 3)) * s * .25); circ(g, 0, hy, s * .28 + 1, ink); circ(g, 0, hy, s * .28, '#6d7891'); circ(g, 0, hy - s * .22, s * .07, '#f0a030');
        g.restore();
      }
      // la foule
      const tt = S.ph === 'look' ? t - S.phT : S.ph === 'got' ? S.times[S.r] - S.pen : 0;
      if (S.ph === 'look' || S.ph === 'got') {
        const ppl = P.people.map((p, i) => { const [x, y] = at(p, Math.max(0, tt)); return {p, i, x, y}; }).sort((a, b) => a.y - b.y);
        for (const o of ppl) walker(g, o.p, o.i, o.x, o.y, HR(), tt);
      }
      // les erreurs : une croix rouge là où on s'est trompé
      for (const m of miss) { const k = t - m.t; if (k > 1.2) continue; g.save(); g.globalAlpha = k > .8 ? (1.2 - k) / .4 : 1; g.translate(m.x, m.y); const s = HR() * 1.1 * (k < .12 ? .5 + k / .12 * .5 : 1); g.lineCap = 'round'; for (const [c, w] of [[ink, 7], [DS.bad, 4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(-s, -s); g.lineTo(s, s); g.moveTo(s, -s); g.lineTo(-s, s); g.stroke(); } g.restore(); }
      // trouvé (ou raté) : le cercle qui se resserre sur le pote
      if (S.ph === 'got' && S.hitP) { const k = clamp01((t - S.phT) / .3), r = HR() * (2.7 - k * .9), bad = S.times[S.r] >= GT_ROUND; circ(g, S.hitP[0], S.hitP[1], r + 4, 'rgba(255,255,255,.0)'); g.beginPath(); g.arc(S.hitP[0], S.hitP[1], r, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 8; g.stroke(); g.strokeStyle = bad ? DS.bad : DS.gold; g.lineWidth = 4.5; g.stroke(); }
      // le parapet crénelé de la tour, au premier plan, et les jumelles posées dessus
      { const y0 = H * .9; g.fillStyle = vgrad(g, y0, H, ['#b9a888', '#8a7a5e']); g.fillRect(0, y0 + H * .025, W, H - y0); line(g, 0, y0 + H * .025, W, y0 + H * .025, ink, 2);
        for (let i = 0; i < 7; i++) { const x = i * W / 6 - W * .045, w = W * .09, h = H * .055, y = y0 - H * .015;
          rrect(g, x, y + h * .78, w, h * .32, 2); g.fillStyle = '#8a7a5e'; g.fill();
          rrect(g, x, y, w, h, 3); g.fillStyle = vgrad(g, y, y + h, ['#cdbd9c', '#a8977a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
          g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 3, y + 2, w - 6, 2.5); line(g, x, y + h * .5, x + w, y + h * .5, 'rgba(90,75,55,.35)', 1);
          if (i % 3 === 1) { circ(g, x + w * .25, y + h * .2, 3, 'rgba(110,150,70,.6)'); circ(g, x + w * .35, y + h * .15, 2.2, 'rgba(110,150,70,.6)'); } }
        // les jumelles du guetteur
        const bx = W * .79, by = H * .955; dsShadow(g, bx, by + H * .02, W * .08, H * .008, .35);
        for (const sx of [-1, 1]) { rrect(g, bx + sx * W * .03 - W * .025, by - H * .02, W * .05, H * .04, 6); g.fillStyle = '#2b2b38'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke(); circ(g, bx + sx * W * .03, by - H * .02, W * .022, ink); circ(g, bx + sx * W * .03, by - H * .02, W * .017, '#6fa8d8'); circ(g, bx + sx * W * .03 - 2, by - H * .022, W * .006, 'rgba(255,255,255,.8)'); }
        rrect(g, bx - W * .012, by - H * .012, W * .024, H * .018, 3); g.fillStyle = '#44445a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); }
      // l'avis de recherche, en haut : papier, scotch, la vraie photo, le tampon rouge, le chrono
      { const x = W * .03, y = H * .012, w = W * .94, h = H * .158;
        dsPanel(g, x, y, w, h, {fill: '#fbf1d6', r: 8, lip: 4});
        for (const [tx, ta] of [[x + w * .08, -.35], [x + w * .92, .35]]) { g.save(); g.translate(tx, y + 2); g.rotate(ta); g.fillStyle = 'rgba(245,235,200,.85)'; g.fillRect(-W * .045, -H * .009, W * .09, H * .018); g.strokeStyle = 'rgba(160,140,90,.5)'; g.lineWidth = 1; g.strokeRect(-W * .045, -H * .009, W * .09, H * .018); g.restore(); }
        if (S.ph === 'in' || S.ph === 'look' || S.ph === 'got') {
          const ph = h * .78, pw = ph * .86, px = x + W * .04, py = y + (h - ph) / 2;
          g.save(); g.translate(px + pw / 2, py + ph / 2); g.rotate(-.04); rrect(g, -pw / 2, -ph / 2, pw, ph, 3); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
          g.save(); rrect(g, -pw / 2 + 4, -ph / 2 + 4, pw - 8, ph - 8, 2); g.clip(); const im = faceI(P.tgt);
          if (im && im.complete && im.naturalWidth) { const s0 = Math.min(im.naturalWidth, im.naturalHeight); g.drawImage(im, (im.naturalWidth - s0) / 2, (im.naturalHeight - s0) / 2, s0, s0, -pw / 2 + 4, -ph / 2 + 4, pw - 8, ph - 8); } else { g.fillStyle = '#ccc'; g.fillRect(-pw / 2, -ph / 2, pw, ph); }
          g.restore(); g.restore();
          const tx0 = px + pw + W * .035;
          g.save(); g.translate(tx0 + W * .14, y + h * .28); g.rotate(-.06); g.font = `400 ${H * .026}px ${DS.title}`; const sw2 = g.measureText('RECHERCHÉ').width + 14;
          rrect(g, -sw2 / 2, -H * .019, sw2, H * .038, 5); g.strokeStyle = '#c8302a'; g.lineWidth = 2.5; g.stroke(); dsText(g, 'RECHERCHÉ', 0, 1, H * .026, '#c8302a', {sh: false}); g.restore();
          dsText(g, P.tgt, tx0, y + h * .58, Math.min(H * .04, W * .08), ink, {a: 'left', sh: false, mw: W * .42});
          dsText(g, `Manche ${S.r + 1}/${GT_N} · trouve-le sur la place !`, tx0, y + h * .84, H * .0165, DS.ink2, {f: DS.body, a: 'left', sh: false, mw: W * .5});
          // le chrono de la manche
          const cx = x + w - W * .1, cy = y + h * .5, cr = h * .3, left = S.ph === 'look' ? Math.max(0, GT_ROUND - (t - S.phT)) : S.ph === 'in' ? GT_ROUND : 0, k = left / GT_ROUND;
          circ(g, cx, cy + 2, cr + 2.5, 'rgba(20,14,50,.2)'); circ(g, cx, cy, cr + 2.5, ink); circ(g, cx, cy, cr, '#fff');
          g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, cr * .86, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.closePath(); g.fillStyle = k < .3 ? DS.bad : k < .6 ? DS.gold : DS.good; g.fill();
          circ(g, cx, cy, cr * .58, '#fff'); dsText(g, String(Math.ceil(left)), cx, cy + 1, cr * .7, ink, {sh: false});
        }
      }
      if (S.ph === 'look' && S.pen && !clean) dsPill(g, W * .955, H * .192, H * .032, `+${nf(S.pen, 1)} s de pénalité`, {a: 'right', fill: '#ffd0c8', col: DS.bad});
      // le début de manche : la photo en grand, « Où est … ? »
      if (S.ph === 'in') { const k = clamp01((t - S.phT) / .25), s = .6 + easeOut(k) * .4;
        g.fillStyle = 'rgba(16,14,48,.55)'; g.fillRect(0, H * .175, W, H * .825);
        g.save(); g.translate(W / 2, H * .5); g.scale(s, s); g.globalAlpha = k;
        dsPortrait(g, P.tgt, 0, -H * .05, W * .15, {col: (PERSO[P.tgt] && PERSO[P.tgt].c) || DS.gold});
        dsText(g, `Où est ${P.tgt} ?`, 0, H * .1, W * .085, '#fff', {out: ink, ow: 6, mw: W * .9}); g.restore(); }
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > 1.1 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .8 ? (1.1 - p.t) / .3 : 1;
        const sz = W * .052, y = p.y - p.t * 24, xx = Math.max(W * .2, Math.min(W * .8, p.x)); g.font = `400 ${sz}px ${DS.title}`; const tw = g.measureText(p.txt).width, pw = tw + (p.who ? sz * 1.7 : sz) ;
        dsPanel(g, xx - pw / 2, y - sz * .75, pw, sz * 1.5, {fill: '#fff', r: sz * .75, lip: 2.5, ew: 1.8});
        if (p.who) dsPortrait(g, p.who, xx - pw / 2 + sz * .8, y, sz * .5, {col: (PERSO[p.who] && PERSO[p.who].c) || '#888'});
        dsText(g, p.txt, xx - pw / 2 + (p.who ? sz * 1.45 : sz * .5) + tw / 2, y + 1, sz, p.col, {sh: false}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .55, dt, W * .09);
    },
    value: () => Math.round(S.tot * 1000), live: () => S.times.length,
    scoreTxt: () => `${ic('binoculars')} ${nf(S.tot, 1)} s`, endTxt: v => `${nf(v / 1000, 1)} s au total`,
    snap: t => [t, S.r, ['in', 'look', 'got', 'end'].indexOf(S.ph), S.phT, S.tot, S.pen, ...S.times],
    apply(a) {
      const [, r, ph, phT, tot, pen, ...times] = a, P = ['in', 'look', 'got', 'end'][ph] || 'in';
      if (P === 'got' && S.ph !== 'got') { const tm = times[r] || GT_ROUND, p = plan[Math.min(GT_N - 1, r)].people.find(x => x.tgt); S.hitP = at(p, tm - pen); ban.show(tm >= GT_ROUND ? 'Raté…' : 'Trouvé !', tm >= GT_ROUND ? DS.bad : DS.good, `${nf(tm, 1)} s`, .9); }
      if (P === 'in') S.hitP = null;
      Object.assign(S, {r, ph: P, phT, tot, pen, times});
    },
    ai(v, salt = 1) {                                          // un bot : ses trois temps (en ms) font pile son total ; au-delà, des manches ratées (8 s)
      const r = seedR(cfg, 251 + salt), lo = 600, hi = GT_ROUND * 1000 - 50; let k = 0;
      while (k < GT_N && v - k * GT_ROUND * 1000 > (GT_N - k) * hi) k++;
      const fails = new Set([...Array(GT_N).keys()].sort(() => r() - .5).slice(0, k)), idx = [...Array(GT_N).keys()].filter(i => !fails.has(i));
      let rest = Math.max(idx.length * lo, v - k * GT_ROUND * 1000); const w = idx.map(() => .6 + r());
      ai = [...Array(GT_N)].map(() => null);
      idx.forEach((i, j) => { const left = idx.length - 1 - j, x = j === idx.length - 1 ? rest : Math.max(lo, rest - left * hi, Math.min(hi, rest - left * lo, Math.round(rest * w[j] / w.slice(j).reduce((a, b) => a + b, 0)))); ai[i] = x / 1000; rest -= x; });
    },
  };
}
PLACE_GAMES.guetteur = {
  name: 'Le guetteur', rule: 'Du haut des tours de Saint-Laurent, tu surveilles la place du marché : trouve le pote demandé dans la foule, le plus vite possible ! Attention, les autres potes sont là aussi : te tromper coûte 1,5 s. 3 manches.',
  cfg: () => ({seed: Math.floor(R() * 2e9), names: NAMES.slice()}), ok: v => Math.round(mgNum(v, 0, 99999, 99999)), key: v => -v,
  fmt: v => nf(v / 1000, 1) + ' s', sub: () => 'pour trouver les 3 potes',
  bot: () => { let s = 0; for (let i = 0; i < GT_N; i++) s += R() < .1 ? GT_ROUND : 1.4 + R() * 3.6 + (R() < .25 ? GT_PEN : 0); return Math.round(s * 1000); },
  sim: (v, c, t) => { const end = v + GT_N * 1900; return t >= end ? {fin: v} : {v: Math.min(GT_N - 1, Math.floor(Math.max(0, t) / (end / GT_N)))}; }, dur: v => v + GT_N * 1900 + 200,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('binoculars')} ${nf(s.fin / 1000, 1)} s</span>` : `<span class="mv-dots">${[0, 1, 2].map(i => `<i class="${i < (s.v || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
  scene: guetteurScene,
};

// ================================================================ LE LYCÉE : « Pile à l'heure », sur la grande horloge de la façade
// Trois manches : « pile 4 s », « pile 7 s »… L'aiguille part, puis on ne la voit plus : les pigeons se posent dessus, le surveillant
// se plante devant toi, puis une banderole de manif (un drap peint à la main) la recouvre pendant que la sonnerie et les élèves te font perdre le compte.
// Le score : l'écart total sur les trois manches (le plus petit gagne).
// Chaque manche commence par l'objectif en grand (carte), puis « Prêt ? », puis TOP : l'aiguille part, se voit un instant, et se cache.
const lyBack = k => { const c = 1.70158; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const LY_N = 3, LY_HIDE = 1.2, LY_IN = 3.2, LY_CARD = 2.1, LY_OUT = 1.5, LY_MAX = 4;
function lyceePlan(seed) {
  const r = mulberry(seed), pick = a => a[Math.floor(r() * a.length)];
  const tg = [pick([3, 4, 5]), pick([5, 6, 7]), pick([7, 8, 9])];
  const bells = [1.8 + r() * 1.5, 3.6 + r() * 2.4].map(x => Math.min(x, tg[2] - .6));
  const shouts = [...Array(6)].map((_, i) => ({t: 1.6 + i * (.55 + r() * .5), n: 1 + Math.floor(r() * 9), w: Math.floor(r() * 4)}));
  return {tg, bells, shouts};
}
let lySheetCv = null, lySheetKey = '';
const LY_BAN = ['MACRON,', 'TU CASSES L’ÉCOLE !', 'MOBILISATION', 'GÉNÉRALE !'];
function lySheet(ww, hh) {                                        // le drap peint (dessiné une fois, gardé tant que la taille ne change pas)
  const ok = !document.fonts || document.fonts.check('400 40px "Permanent Marker"');
  if (!ok && document.fonts) document.fonts.load('400 40px "Permanent Marker"').catch(() => {});
  const dpr = Math.min(2.5, window.devicePixelRatio || 1), key = `${Math.round(ww)}x${Math.round(hh)}x${dpr}:${ok}`;
  if (lySheetCv && lySheetKey === key) return lySheetCv;
  const c = document.createElement('canvas'); c.width = Math.ceil(ww * dpr); c.height = Math.ceil(hh * dpr);
  const g = c.getContext('2d'); g.scale(dpr, dpr);
  const r = mulberry(7177), font = ok ? '"Permanent Marker"' : '"Comic Sans MS","Chalkboard SE","Marker Felt",cursive';
  // le drap : blanc cassé, les plis du placard (en croix) et les tirages des coins
  g.fillStyle = '#f4f2eb'; g.fillRect(0, 0, ww, hh);
  const band = (x, y, w, h, vert) => { const gr = vert ? g.createLinearGradient(x, 0, x + w, 0) : g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.47, 'rgba(60,50,40,.08)'); gr.addColorStop(.53, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x, y, w, h); };
  for (const f of [.26, .51, .76]) band(0, hh * f - hh * .035, ww, hh * .07, false);
  for (const f of [.34, .67]) band(ww * f - ww * .02, 0, ww * .04, hh, true);
  g.lineCap = 'round';
  for (const sd of [0, 1]) for (let i = 0; i < 5; i++) {
    const a = (sd ? Math.PI - .5 : .5) + (r() - .5) * .5, L = hh * (.25 + r() * .35), xs = sd ? ww : 0;
    g.strokeStyle = `rgba(60,50,40,${.04 + r() * .04})`; g.lineWidth = 3 + r() * 6; g.beginPath(); g.moveTo(xs, 0); g.quadraticCurveTo(xs + Math.cos(a) * L * .5 + (r() - .5) * 20, Math.sin(a) * L * .5, xs + Math.cos(a) * L, Math.sin(a) * L); g.stroke();
  }
  // les lettres, une par une : taille, pente et ligne qui dansent un peu, une deuxième couche de peinture, quelques coulures
  let fs = hh * .19; g.font = `400 ${fs}px ${font}`;
  fs = Math.min(fs, fs * ww * .93 / Math.max(...LY_BAN.map(l => g.measureText(l).width)));
  g.textAlign = 'center'; g.textBaseline = 'middle';
  LY_BAN.forEach((ln, li) => {
    g.font = `400 ${fs}px ${font}`;
    const ch = [...ln], wd = ch.map(c2 => g.measureText(c2).width), tot = wd.reduce((a, b) => a + b, 0), slope = (r() - .5) * .05;
    let x = (ww - tot) / 2 + (r() - .5) * ww * .03; const yl = hh * (.17 + li * .215);
    ch.forEach((c2, i) => {
      const cx = x + wd[i] / 2, cy = yl + slope * (cx - ww / 2) + (r() - .5) * fs * .09, sz = fs * (.9 + r() * .18);
      g.save(); g.translate(cx, cy); g.rotate((r() - .5) * .13); g.font = `400 ${sz}px ${font}`;
      g.fillStyle = g.strokeStyle = 'rgba(24,22,20,.92)'; g.lineJoin = 'round'; g.lineWidth = sz * (.03 + r() * .025); g.strokeText(c2, 0, 0); g.fillText(c2, 0, 0);
      g.globalAlpha = .3 + r() * .2; g.fillText(c2, fs * .018, fs * .012); g.restore();
      if (c2.trim() && /[A-ZÉ]/.test(c2) && r() < .13) {
        const dx = x + wd[i] * (.25 + r() * .5), dy = cy + sz * .3, L = fs * (.18 + r() * .5), lw = Math.max(1.2, fs * .035);
        g.strokeStyle = 'rgba(24,22,20,.85)'; g.lineWidth = lw; g.beginPath(); g.moveTo(dx, dy); g.lineTo(dx + (r() - .5) * 2, dy + L); g.stroke();
        g.beginPath(); g.arc(dx, dy + L, lw * .9, 0, Math.PI * 2); g.fillStyle = 'rgba(24,22,20,.85)'; g.fill();
      }
      x += wd[i] * (1 + (r() - .5) * .07);
    });
  });
  lySheetCv = c; lySheetKey = key; return c;
}
function paintLycee(g, cx, cy, R0) {
  const W = g.canvas.width / dsK(g), H = g.canvas.height / dsK(g), ink = DS.ink;
  g.fillStyle = vgrad(g, 0, H * .7, ['#86c4ef', '#d8eefb']); g.fillRect(0, 0, W, H * .7);
  for (const [x, y, s] of [[.15, .07, 1], [.7, .12, .8]]) { for (const [dx, dy, r] of [[0, 0, .05], [.05, .01, .04], [-.045, .012, .035]]) circ(g, W * (x + dx), H * (y + dy), W * r * s, 'rgba(255,255,255,.85)'); }
  // la cour : bitume, marelle à la craie
  g.fillStyle = vgrad(g, H * .72, H, ['#a19c92', '#7f7a71']); g.fillRect(0, H * .72, W, H * .28);
  const r = mulberry(31); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(${r() < .5 ? '60,55,50' : '230,225,215'},${.06 + r() * .06})`; g.fillRect(r() * W, H * .72 + r() * H * .28, 2, 2); }
  for (let i = 0; i < 4; i++) { rr(g, W * (.04 + i * .05), H * .755, W * .045, H * .03, 2, null, 'rgba(255,255,255,.7)', 2.5); dsText(g, String(i + 1), W * (.0625 + i * .05), H * .771, W * .022, 'rgba(255,255,255,.7)', {f: DS.hand, w: 400, sh: false}); }
  // la façade en pierre de taille
  rr(g, W * .03, H * .17, W * .94, H * .555, 3, '#efe5cf', ink, 3);
  for (let y = H * .2; y < H * .72; y += H * .028) line(g, W * .03 + 2, y, W * .97 - 2, y, 'rgba(160,140,105,.25)', 1);
  for (let y = H * .2, j = 0; y < H * .72; y += H * .028, j++) for (let x = W * .03 + (j % 2) * W * .05; x < W * .97; x += W * .1) line(g, x, y, x, y + H * .028, 'rgba(160,140,105,.18)', 1);
  g.beginPath(); g.moveTo(W * .08, H * .17); g.lineTo(W / 2, H * .02); g.lineTo(W * .92, H * .17); g.closePath(); g.fillStyle = '#e6d9bd'; g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();
  g.beginPath(); g.moveTo(W * .15, H * .155); g.lineTo(W / 2, H * .045); g.lineTo(W * .85, H * .155); g.closePath(); g.strokeStyle = 'rgba(150,125,85,.5)'; g.lineWidth = 2; g.stroke();
  rr(g, W * .015, H * .162, W * .97, H * .02, 3, '#d8c8a2', ink, 2.5); rr(g, W * .015, H * .468, W * .97, H * .016, 3, '#d8c8a2', ink, 2.5);
  for (const x of [.03, .26, .74, .97]) rr(g, W * x - W * .02, H * .182, W * .04, H * .286, 2, '#e6dabf', ink, 2);
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {                // les fenêtres à volets verts
    if (row === 0 && (i === 2 || i === 3)) continue;
    const x = W * (.07 + i * .147), y = H * (.21 + row * .3) + (row ? 0 : H * .04), ww = W * .085, wh = H * .1;
    for (const sx of [x - W * .02, x + ww + W * .002]) { rr(g, sx, y, W * .018, wh, 2, '#4f7f68', ink, 2); for (let k = 1; k < 5; k++) line(g, sx + 2, y + wh * k / 5, sx + W * .016, y + wh * k / 5, 'rgba(20,40,30,.35)', 1); }
    const gl = g.createLinearGradient(0, y, 0, y + wh); gl.addColorStop(0, '#8fb6d6'); gl.addColorStop(1, '#4c7398'); rr(g, x, y, ww, wh, 3, gl, ink, 2.5);
    g.save(); rrect(g, x, y, ww, wh, 3); g.clip(); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.moveTo(x, y + wh * .7); g.lineTo(x + ww * .45, y); g.lineTo(x + ww * .7, y); g.lineTo(x, y + wh); g.fill(); g.restore();
    line(g, x + ww / 2, y + 2, x + ww / 2, y + wh - 2, '#efe5cf', 2.5); line(g, x + 2, y + wh * .45, x + ww - 2, y + wh * .45, '#efe5cf', 2.5);
    rr(g, x - W * .012, y + wh, ww + W * .024, H * .011, 2, '#d8c8a2', ink, 1.6);
  }
  // l'enseigne, la porte en arc, ses marches
  dsPanel(g, W * .18, H * .44, W * .64, H * .058, {fill: '#fbf7ec', r: 10, lip: 4}); dsText(g, 'LYCÉE JEAN LURÇAT', W / 2, H * .469, W * .05, '#4a3a22', {sh: false, mw: W * .6});
  g.beginPath(); g.moveTo(W * .39, H * .72); g.lineTo(W * .39, H * .615); g.arc(W / 2, H * .615, W * .11, Math.PI, 0); g.lineTo(W * .61, H * .72); g.closePath(); g.fillStyle = '#6a4325'; g.fill(); g.strokeStyle = ink; g.lineWidth = 3; g.stroke();
  line(g, W / 2, H * .56, W / 2, H * .72, ink, 2.5); for (const sd of [-1, 1]) circ(g, W / 2 + sd * W * .025, H * .66, W * .008, '#e0b24a');
  rr(g, W * .36, H * .715, W * .28, H * .014, 2, '#cfc6b6', ink, 2); rr(g, W * .34, H * .727, W * .32, H * .014, 2, '#c4bba9', ink, 2);
  line(g, W * .86, H * .02, W * .86, H * .17, ink, 4); line(g, W * .86, H * .02, W * .86, H * .17, '#9aa0aa', 2); circ(g, W * .86, H * .018, 4, '#e0b24a');
  // les platanes de la cour
  for (const x of [.08, .92]) { rr(g, W * x - 5, H * .64, 10, H * .14, 3, '#8a7a5a', ink, 2); const blob = [[0, -.02, .065], [-.045, .01, .05], [.045, .012, .05], [0, .03, .05]];
    for (const [dx, dy, rr2] of blob) circ(g, W * (x + dx), H * (.64 + dy), W * rr2 + 2.5, ink); for (const [dx, dy, rr2] of blob) circ(g, W * (x + dx), H * (.64 + dy), W * rr2, ['#4f8a3a', '#5e9a44', '#457a33', '#55913f'][(dx > 0) + (dy > 0) * 2]); circ(g, W * (x - .02), H * .615, W * .02, 'rgba(255,255,255,.15)'); }
  // la grande horloge (un tour = 10 s) : cadre de pierre, lunette dorée, cadran crème
  circ(g, cx, cy, R0 + 17, ink); circ(g, cx, cy, R0 + 15, '#d8c8a2'); circ(g, cx, cy, R0 + 9, ink);
  const bz = g.createLinearGradient(cx - R0, cy - R0, cx + R0, cy + R0); bz.addColorStop(0, '#f0cf6a'); bz.addColorStop(1, '#a8771c'); circ(g, cx, cy, R0 + 7, bz); circ(g, cx, cy, R0 + 1.5, ink);
  const fc = g.createRadialGradient(cx - R0 * .3, cy - R0 * .3, R0 * .1, cx, cy, R0); fc.addColorStop(0, '#fffdf6'); fc.addColorStop(1, '#efe6cf'); circ(g, cx, cy, R0, fc);
  for (let i = 0; i < 100; i++) { const a = -Math.PI / 2 + i / 100 * Math.PI * 2, big = i % 10 === 0; line(g, cx + Math.cos(a) * R0 * (big ? .8 : .9), cy + Math.sin(a) * R0 * (big ? .8 : .9), cx + Math.cos(a) * R0 * .96, cy + Math.sin(a) * R0 * .96, ink, big ? 3.5 : 1.2);
    if (big) dsText(g, String(i / 10), cx + Math.cos(a) * R0 * .66, cy + Math.sin(a) * R0 * .66 + 1, R0 * .17, ink, {sh: false}); }
  dsText(g, 'secondes', cx, cy + R0 * .36, R0 * .1, '#7a6a52', {f: DS.body, w: 900, sh: false});
  dsGrain(g, W, H, .04);
}
function lyceeScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const birds = [...Array(9)].map((_, i) => ({a: i / 9 * Math.PI * 2 + .3, r: .3 + (i % 3) * .28, s: .8 + (i % 4) * .12, side: i % 2 ? 1 : -1, d: i * .04}));
  const CX = () => W / 2, CY = () => H * .3, CR = () => W * .25;
  const rt = t => t - S.t0 - LY_IN;                              // le temps de la manche (0 quand l'aiguille part)
  function stop(t, auto) {
    if (S.ph !== 'run') return;
    const tg = P.tg[S.r] * 1000, st = Math.round(Math.min(P.tg[S.r] + LY_MAX, Math.max(0, rt(t))) * 1000), d = Math.abs(st - tg);
    S.stops.push(st); S.dev += d; S.ph = 'res'; S.phT = t;
    ban.show(d <= 50 ? 'PILE !' : d <= 150 ? 'Très bien !' : d <= 400 ? 'Pas mal' : auto ? 'Trop tard !' : 'Raté…', d <= 150 ? MGOLD : d <= 400 ? '#ffffff' : MBAD, d <= 50 ? `${mgSec(st)} s` : `${mgSec(d)} s trop ${st < tg ? 'tôt' : 'tard'}`, 1.3);
    L.snd('stamp'); L.vib(40); if (d <= 150) L.snd('quizOk');
    fx.burst(CX(), CY(), 16, {kind: 'star', cols: d <= 150 ? [DS.gold, '#ffffff', '#fff3b0'] : ['#ffffff', '#c9ced6'], sp: 220, life: .7});
  }
  // le surveillant, de très près : il se plante devant l'horloge, bras croisés, avec son trousseau
  function drawSurveillant(g, t, k) {                          // (refonte : les mêmes formes, en autocollant contour encre)
    const x = lerp(-W * .6, W * .5, easeOut(k)), y = CY() + W * .02, s = W * .95, ink = DS.ink, lw = Math.max(2.5, s * .008);
    g.save(); g.translate(x, y); g.lineJoin = 'round';
    g.beginPath(); g.moveTo(-s * .5, H); g.lineTo(-s * .5, s * .38); g.quadraticCurveTo(-s * .48, s * .2, -s * .22, s * .16); g.lineTo(s * .22, s * .16); g.quadraticCurveTo(s * .48, s * .2, s * .5, s * .38); g.lineTo(s * .5, H); g.closePath();
    const jg = g.createLinearGradient(-s * .5, 0, s * .5, 0); jg.addColorStop(0, '#2b3a55'); jg.addColorStop(.5, '#40568a'); jg.addColorStop(1, '#24324a'); g.fillStyle = jg; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * 1.4; g.stroke();
    g.beginPath(); g.moveTo(-s * .1, s * .16); g.lineTo(0, s * .34); g.lineTo(s * .1, s * .16); g.fillStyle = '#e9edf3'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    g.beginPath(); g.moveTo(-s * .03, s * .2); g.lineTo(0, s * .42); g.lineTo(s * .03, s * .2); g.fillStyle = '#c0392b'; g.fill(); g.stroke();
    rr(g, -s * .44, s * .46, s * .88, s * .16, s * .07, '#3a4f7a', ink, lw);                                         // les bras croisés
    for (const sd of [-1, 1]) { circ(g, sd * s * .3, s * .54, s * .06 + lw * .5, ink); circ(g, sd * s * .3, s * .54, s * .06, '#e3ad86'); }
    for (let i = 0; i < 4; i++) { const a = Math.sin(t * 6 + i) * .2; line(g, s * .36, s * .6, s * .36 + Math.sin(a + i * .4) * s * .05, s * .68 + i * s * .015, '#d9cfa0', 3); }   // le trousseau
    rr(g, -s * .07, s * .06, s * .14, s * .12, 4, '#d9a07c', ink, lw);
    circ(g, 0, -s * .06, s * .2 + lw * .6, ink); circ(g, 0, -s * .06, s * .2, '#e8b48e'); g.beginPath(); g.arc(0, -s * .1, s * .205, Math.PI * 1.05, Math.PI * 1.95); g.fillStyle = '#5a4a3a'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * s * .075, -s * .07, s * .05, 0, Math.PI * 2); g.fillStyle = 'rgba(220,235,255,.5)'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); circ(g, sd * s * .075, -s * .07, s * .016, ink); }
    line(g, -s * .025, -s * .07, s * .025, -s * .07, ink, lw);
    g.beginPath(); g.moveTo(-s * .09, s * .02); g.quadraticCurveTo(0, -s * .02, s * .09, s * .02); g.quadraticCurveTo(0, s * .04, -s * .09, s * .02); g.fillStyle = '#4a3a2a'; g.fill();
    line(g, -s * .12, -s * .14, -s * .04, -s * .125, '#4a3a2a', 4); line(g, s * .04, -s * .125, s * .12, -s * .14, '#4a3a2a', 4);
    g.restore();
    if (k >= 1) { const bx = W * .62, by = H * .135; dsBubble(g, bx - W * .33, by - H * .03, W * .66, H * .06, [bx - W * .08, by + H * .07]); dsText(g, ['Tu fais quoi, là ?', 'T’es pas en cours, toi ?', 'Carnet de correspondance !'][Math.floor(t / 1.6) % 3], bx, by + 1, W * .042, ink, {f: DS.body, w: 900, sh: false, mw: W * .6}); }
  }
  // la banderole de la 3e manche : un drap blanc froissé, accroché par les coins, peint à la main au marqueur noir (comme dans
  // les vraies manifs). Le drap et ses lettres sont dessinés une fois dans une image, puis on la déroule par-dessus l'horloge.
  function drawBanner(g, t, k) {
    const y0 = H * .12, hf = CR() * 2.6, hh = hf * easeOut(k), x0 = W * .12, ww = W * .76;
    if (hh <= 2) return;
    const sheet = lySheet(ww, hf), sw = Math.sin(t * 1.3) * W * .006, wave = Math.sin(t * 2) * 4;
    // les cordes aux coins, nouées à la corniche
    for (const [cx0, d] of [[x0, -1], [x0 + ww, 1]]) { line(g, cx0, y0, cx0 + d * W * .025, y0 - H * .02, '#8a6a3a', 3); circ(g, cx0, y0 + 1, 4, '#7a5a2e'); }
    g.save();
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x0 + ww / 2, y0 + H * .008, x0 + ww, y0);
    g.lineTo(x0 + ww + sw, y0 + hh + wave); g.quadraticCurveTo(x0 + ww / 2 + sw, y0 + hh - wave + H * .01, x0 + sw, y0 + hh + wave); g.closePath();
    g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 12; g.shadowOffsetY = 5; g.fillStyle = '#f3f1ea'; g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = DS.ink; g.lineWidth = 2.5; g.stroke();
    g.clip(); g.drawImage(sheet, x0 + sw * .5, y0, ww, hf);
    g.restore();
    if (k < 1) {                                                // le rouleau qui reste en bas pendant qu'on déroule
      const ry = y0 + hh + wave, rh = Math.max(6, H * .014) * (1 - easeOut(k) * .6);
      rr(g, x0 - 2 + sw, ry - rh / 2, ww + 4, rh, rh / 2, '#e9e5da', 'rgba(0,0,0,.25)', 1.5);
    }
  }
  return {
    dur: 40, skin: 'ds', hint: 'Compte dans ta tête, et touche STOP pile au bon moment',
    init(w, h) { if (document.fonts) document.fonts.load('400 40px "Permanent Marker"').catch(() => {}); W = w; H = h; P = lyceePlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, t0: 0, stops: [], dev: 0, bell: -9}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) { if (this.mode) return; stop(t); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (S.ph === 'in' && t - S.t0 >= LY_IN) { S.ph = 'run'; S.phT = t; L.snd('tok'); }
      if (S.ph === 'run' && S.r === 2) for (const b of P.bells) if (rt(t) >= b && rt(t - dt) < b) { S.bell = t; L.snd('whistle'); L.vib([60, 40, 60]); }
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && S.ph === 'run' && rt(t) * 1000 >= plan[S.r]) stop(S.t0 + LY_IN + plan[S.r] / 1000);
      if (S.ph === 'run' && rt(t) >= P.tg[S.r] + LY_MAX) stop(t, true);
      if (S.ph === 'res' && t - S.phT >= LY_OUT) { if (S.r >= LY_N - 1) { S.ph = 'end'; this.over = true; } else { S.r++; S.ph = 'in'; S.t0 = t; } }
    },
    bar: () => 1,
    draw(g, t) {
      const dt = 1 / 60, cx = CX(), cy = CY(), R0 = CR(), tg = P.tg[Math.min(S.r, LY_N - 1)], ink = DS.ink, clean = !!window.__thumbClean;
      const run = S.ph === 'run' ? rt(t) : S.ph === 'res' || S.ph === 'end' ? S.stops[S.stops.length - 1] / 1000 : 0;
      bgLayer(g, W, H, BG, 'lycee3' + (dsFonts() ? 'f' : ''), x => paintLycee(x, cx, cy, R0));
      // le drapeau qui flotte au mât
      const fx0 = W * .86, fy0 = H * .03; g.save(); for (const [k, c] of [[0, '#1d4fb8'], [1, '#ffffff'], [2, '#e02b3a']]) { const wv = Math.sin(t * 5 + k * .8) * H * .004; g.fillStyle = c; g.beginPath(); g.moveTo(fx0 + k * W * .04, fy0 + wv); g.lineTo(fx0 + (k + 1) * W * .04, fy0 + Math.sin(t * 5 + (k + 1) * .8) * H * .004); g.lineTo(fx0 + (k + 1) * W * .04, fy0 + H * .045 + Math.sin(t * 5 + (k + 1) * .8) * H * .004); g.lineTo(fx0 + k * W * .04, fy0 + H * .045 + wv); g.closePath(); g.fill(); }
      g.beginPath(); g.moveTo(fx0, fy0); for (let k = 1; k <= 3; k++) g.lineTo(fx0 + k * W * .04, fy0 + Math.sin(t * 5 + k * .8) * H * .004); for (let k = 3; k >= 0; k--) g.lineTo(fx0 + k * W * .04, fy0 + H * .045 + Math.sin(t * 5 + k * .8) * H * .004); g.closePath(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); g.restore();
      // les élèves dans la cour : de petits autocollants qui papotent
      for (let i = 0; i < 7; i++) { const x = W * (.2 + i * .1) + Math.sin(t * .7 + i * 2) * W * .03, y = H * (.8 + (i % 3) * .022), s0 = W * .034, bob = Math.abs(Math.sin(t * 2.4 + i)) * s0 * .12;
        dsShadow(g, x, y + s0 * .9, s0 * .9, s0 * .25, .3); const top = ['#e63946', '#2f6fd6', '#ffd23f', '#36c46a', '#8e6bbf', '#f4a261', '#ffffff'][i], skin = ['#f1c7a5', '#c98d66', '#e8b48c', '#8d5a3a'][i % 4];
        rr(g, x - s0 * .55, y - s0 * .5 - bob, s0 * 1.1, s0 * 1.25, s0 * .3, top, ink, 2); rr(g, x + (i % 2 ? -s0 * .85 : s0 * .45), y - s0 * .35 - bob, s0 * .4, s0 * .7, s0 * .12, ['#3b4250', '#7a4a26', '#2f6f7e'][i % 3], ink, 1.6);
        circ(g, x, y - s0 * .9 - bob, s0 * .45 + 1.5, ink); circ(g, x, y - s0 * .9 - bob, s0 * .45, skin); g.beginPath(); g.arc(x, y - s0 * 1.0 - bob, s0 * .46, Math.PI, 0); g.fillStyle = ['#2b2420', '#5a3a1a', '#e8c06a', '#1f1a16'][i % 4]; g.fill(); }
      // le repère de l'objectif sur le cadran, l'écart au résultat, l'aiguille
      const aT = -Math.PI / 2 + (tg % 10) / 10 * Math.PI * 2;
      line(g, cx + Math.cos(aT) * R0 * .55, cy + Math.sin(aT) * R0 * .55, cx + Math.cos(aT) * R0 * .97, cy + Math.sin(aT) * R0 * .97, ink, 9); line(g, cx + Math.cos(aT) * R0 * .55, cy + Math.sin(aT) * R0 * .55, cx + Math.cos(aT) * R0 * .97, cy + Math.sin(aT) * R0 * .97, '#e63946', 5);
      if (S.ph === 'res' || S.ph === 'end') { const st = S.stops[S.stops.length - 1] / 1000, a1 = -Math.PI / 2 + st / 10 * Math.PI * 2, d = Math.abs(st - tg) * 1000; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R0 * .95, Math.min(aT, a1), Math.max(aT, a1)); g.closePath(); g.fillStyle = d <= 150 ? 'rgba(255,210,63,.6)' : 'rgba(255,106,85,.5)'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); }
      const hidden = S.ph === 'run' && rt(t) >= LY_HIDE, ah = -Math.PI / 2 + run / 10 * Math.PI * 2;
      if (!hidden) { const x0 = cx - Math.cos(ah) * R0 * .15, y0 = cy - Math.sin(ah) * R0 * .15, x1 = cx + Math.cos(ah) * R0 * .88, y1 = cy + Math.sin(ah) * R0 * .88; line(g, x0, y0, x1, y1, ink, 9); line(g, x0, y0, x1, y1, '#2a2946', 5); }
      circ(g, cx, cy, R0 * .065 + 2, ink); circ(g, cx, cy, R0 * .065, '#c9a34a'); circ(g, cx - R0 * .02, cy - R0 * .02, R0 * .02, '#fff3c0');
      const hk = S.ph === 'run' ? clamp01((rt(t) - LY_HIDE) / .35) : S.ph === 'res' ? 1 - clamp01((t - S.phT) / .4) : 0;
      // manche 1 : les pigeons se posent sur l'horloge
      if (S.r === 0 && hk > 0) {
        const gone = S.ph === 'res' ? clamp01((t - S.phT) / .5) : 0, land = S.ph === 'run' ? hk : 1;
        for (const b of birds) { const k = clamp01((land - b.d) / (1 - b.d)), fly = 1 - easeOut(k), x = cx + Math.cos(b.a) * b.r * R0 + b.side * fly * W * .8 + gone * b.side * W * .9, y = cy + Math.sin(b.a) * b.r * R0 - fly * H * .1 - gone * H * .5;
          atPigeon(g, x, y, R0 * .2 * b.s, -b.side, (fly > .02 || gone > 0) ? t : t * .05); }
      }
      if (S.r === 1 && hk > 0) drawSurveillant(g, t, hk);                          // manche 2 : le surveillant (l'aiguille tourne derrière lui)
      if (S.r === 2 && hk > 0) {                                                    // manche 3 : la banderole, la sonnerie, les élèves qui comptent à voix haute
        drawBanner(g, t, hk);
        if (S.ph === 'run') for (const sh of P.shouts) { const u = rt(t) - sh.t; if (u > 0 && u < .7) { const x = W * (.14 + sh.w * .24), y = H * .62, pp = 1 + Math.max(0, .2 - u) * 1.5; g.save(); g.translate(x, y); g.scale(pp, pp); dsBubble(g, -W * .075, -H * .03, W * .15, H * .055, [0, H * .05]); dsText(g, `${sh.n} !`, 0, 0, W * .055, ink, {sh: false}); g.restore(); } }
        if (t - S.bell < .9) { const sh2 = Math.sin(t * 60) * 4 * (1 - (t - S.bell) / .9); dsText(g, 'DRIIIIING !', W / 2 + sh2, H * .55, W * .1, DS.gold, {out: ink, ow: W * .016}); }
      }
      if (S.ph === 'run' && rt(t) < .55) { const k = rt(t) / .55; g.save(); g.globalAlpha = 1 - k * k; g.translate(cx, cy); g.scale(1 + k * .5, 1 + k * .5); dsText(g, 'TOP !', 0, 0, W * .14, DS.gold, {out: ink, ow: W * .02}); g.restore(); }
      // l'afficheur du haut : l'objectif (toujours là), le chrono (visible, puis « ?,?? » quand l'aiguille se cache), les 3 manches
      const res = S.ph === 'res' || S.ph === 'end', last = S.stops[S.stops.length - 1];
      if (!clean) {
        dsPanel(g, W * .15, H * .01, W * .7, H * .084, {fill: '#1f1d3a', r: 16, lip: 5}); line(g, W / 2, H * .024, W / 2, H * .08, 'rgba(255,255,255,.2)', 2);
        dsText(g, 'OBJECTIF', W * .325, H * .03, W * .032, '#cfc8e8', {f: DS.body, w: 900, sh: false}); dsText(g, `${tg} s`, W * .325, H * .063, W * .068, DS.gold, {sh: false});
        dsText(g, res ? 'TON STOP' : 'CHRONO', W * .675, H * .03, W * .032, '#cfc8e8', {f: DS.body, w: 900, sh: false});
        const shown = res ? mgSec(last) + ' s' : S.ph === 'run' ? (rt(t) < LY_HIDE ? mgSec(rt(t) * 1000) : '?,??') + ' s' : '0,00 s';
        dsText(g, shown, W * .675, H * .063, W * .06, res ? (Math.abs(last - tg * 1000) <= 150 ? DS.gold : Math.abs(last - tg * 1000) <= 400 ? '#ffffff' : '#ff7a6a') : '#ff7a6a', {sh: false});
        for (let i = 0; i < LY_N; i++) { const st = S.stops[i], x = W * (.46 + i * .04), y = H * .115, rr0 = W * .016 * (i === S.r && S.ph !== 'end' && st === undefined ? 1 + Math.sin(t * 7) * .1 : 1);
          circ(g, x, y, rr0 + 2, ink); circ(g, x, y, rr0, st === undefined ? (i === S.r && S.ph !== 'end' ? '#fff3c0' : '#e6dfd0') : Math.abs(st - P.tg[i] * 1000) <= 150 ? DS.gold : Math.abs(st - P.tg[i] * 1000) <= 400 ? '#ffffff' : DS.bad); }
      }
      // le début de manche : la carte avec l'objectif en grand (et ce qui va cacher l'aiguille), puis « Prêt ? »
      if (S.ph === 'in') {
        const it = t - S.t0, out = clamp01((it - (LY_IN - .25)) / .25);
        g.fillStyle = `rgba(20,14,50,${.55 * (1 - out)})`; g.fillRect(0, 0, W, H);
        if (it < LY_CARD) {
          const k = lyBack(clamp01(it / .4)), lv = clamp01((it - (LY_CARD - .3)) / .3), pw = W * .82, ph = H * .38;
          g.save(); g.globalAlpha = 1 - lv; g.translate(W / 2, H * .44); g.scale(k * (1 - lv * .3), k * (1 - lv * .3));
          dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
          dsText(g, `MANCHE ${S.r + 1} / ${LY_N}`, 0, -ph * .4, W * .045, '#7a6a52', {f: DS.body, w: 900, sh: false});
          dsText(g, 'PILE', 0, -ph * .27, W * .07, ink, {sh: false}); dsText(g, String(tg), 0, -ph * .06, W * .2, '#e63946', {out: ink, ow: W * .014}); dsText(g, 'SECONDES', 0, ph * .13, W * .065, ink, {sh: false});
          const ico = [(gg, sz) => atPigeon(gg, 0, 0, sz * .3, 1, t * .05), (gg, sz) => { circ(gg, 0, 0, sz * .32 + 1.5, ink); circ(gg, 0, 0, sz * .32, '#e8b48e'); for (const sd of [-1, 1]) { gg.beginPath(); gg.arc(sd * sz * .12, -sz * .02, sz * .08, 0, 7); gg.strokeStyle = ink; gg.lineWidth = 2; gg.stroke(); } gg.beginPath(); gg.arc(0, -sz * .05, sz * .33, Math.PI * 1.05, Math.PI * 1.95); gg.fillStyle = '#5a4a3a'; gg.fill(); },
            (gg, sz) => { rr(gg, -sz * .45, -sz * .28, sz * .9, sz * .56, 4, '#f3f1ea', ink, 2); dsText(gg, 'GRÈVE !', 0, 0, sz * .2, '#1c1b3a', {f: '"Permanent Marker", cursive', w: 400, sh: false}); }][S.r];
          dsLegend(g, 0, ph * .33, H * .05, [[ico, ['les pigeons cachent l’aiguille', 'le surveillant cache l’aiguille', 'banderole, sonnerie, élèves…'][S.r], ink]], t, pw * .92);
          g.restore();
        } else {
          const pk = clamp01((it - LY_CARD) / .25), pulse = 1 + Math.sin((it - LY_CARD) * 9) * .04;
          g.save(); g.globalAlpha = pk * (1 - out); g.translate(W / 2, H * .44); g.scale(pulse, pulse);
          dsText(g, 'Prêt ?', 0, -H * .02, W * .13, '#ffffff', {out: ink, ow: W * .02}); dsText(g, `compte ${tg} secondes dans ta tête`, 0, H * .055, W * .046, DS.gold, {f: DS.body, w: 900, out: ink, ow: 3});
          g.restore();
        }
      }
      if (S.ph === 'run' && !this.mode) { const pz = 1 + Math.sin(t * 6) * .02; dsButton(g, {x: W / 2, y: H * .93, w: W * .6 * pz, h: H * .08 * pz}, 'STOP', {kind: 'main', col: '#e63946'}); }
      fx.draw(g); ban.draw(g, W, H * .66, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.min(30000, S.dev + (LY_N - S.stops.length) * LY_MAX * 1000), live: () => S.stops.length,
    scoreTxt: () => `${ic('timer')} ${S.stops.length ? 'écart ' + mgSec(S.dev) + ' s' : '?,??'}`, endTxt: v => `écart total ${mgSec(v)} s`,
    snap: t => [t, S.r, ['in', 'run', 'res', 'end'].indexOf(S.ph), S.phT, S.t0, S.dev, S.bell, ...S.stops],
    apply(a) {
      const [, r, ph, phT, t0, dev, bell, ...stops] = a, P2 = ['in', 'run', 'res', 'end'][ph] || 'in';
      if (stops.length > S.stops.length) { const st = stops[stops.length - 1], d = Math.abs(st - P.tg[stops.length - 1] * 1000); ban.show(d <= 150 ? 'Très bien !' : d <= 400 ? 'Pas mal' : 'Raté…', d <= 150 ? MGOLD : d <= 400 ? '#fff' : MBAD, `${mgSec(d)} s d’écart`, 1.2); }
      Object.assign(S, {r, ph: P2, phT, t0, dev, bell, stops});
    },
    ai(v, salt = 1) {                                          // un bot : ses trois STOP, un peu tôt ou un peu tard, pour faire son écart total
      const r = seedR(cfg, 291 + salt), w = [...Array(LY_N)].map(() => .4 + r()), sw = w.reduce((a, b) => a + b, 0);
      plan = w.map((x, i) => { const d = Math.min(LY_MAX * 1000 - 10, Math.round(v * x / sw)), tg = P.tg[i] * 1000; return Math.max(50, r() < .5 && tg - d > 300 ? tg - d : tg + d); });
      const fixd = plan.reduce((s, p, i) => s + Math.abs(p - P.tg[i] * 1000), 0) - v; if (fixd) plan[LY_N - 1] += (plan[LY_N - 1] > P.tg[LY_N - 1] * 1000 ? -fixd : fixd);
    },
  };
}
Object.assign(MINI.chrono, {
  name: 'Pile à l’heure', rule: 'Trois manches sur la grande horloge du lycée : « pile 4 secondes », « pile 7 secondes »… L’objectif s’affiche en grand, puis TOP : l’aiguille part, et tu ne la vois bientôt plus : les pigeons se posent dessus, le surveillant se plante devant toi, puis une banderole la recouvre pendant que la sonnerie et les élèves te font perdre le compte. Touche l’écran pile au bon moment ! Le plus petit écart total gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 30000, 30000)), key: v => -v,
  fmt: v => mgSec(v) + ' s', sub: () => 'd’écart sur 3 manches',
  bot: c => { const P = lyceePlan(c.seed); let s = 0; P.tg.forEach((tg, i) => { s += Math.min(LY_MAX * 1000, Math.abs(mgGauss()) * tg * (i === 2 ? 85 : 70)); }); return Math.round(s); },
  sim: (v, c, t) => { const P = lyceePlan(c.seed), end = (P.tg.reduce((a, b) => a + b, 0) + LY_N * (LY_IN + LY_OUT)) * 1000; return t >= end ? {fin: v} : {v: 0}; },
  dur: (v, c) => { const P = lyceePlan(c.seed); return (P.tg.reduce((a, b) => a + b, 0) + LY_N * (LY_IN + LY_OUT)) * 1000 + 300; },
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('timer')} ${mgSec(s.fin)} s</span>` : s.wait ? '<span class="mv-txt dim">…</span>' : '<span class="mv-chrono">' + ic('timer') + ' ?,??</span>',
  play: (cfg, send, head, q) => runCanvas(head, lyceeScene(cfg, q), send),
});
TV_SCENE.chrono = lyceeScene;
