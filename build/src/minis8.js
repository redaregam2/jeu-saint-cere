// ================================================================ 13. L'ÉGLISE SAINTE-SPÉRIE : « Le vitrail »
// Le vitrail de l'église est en morceaux. D'abord la rosace : tourne ses trois anneaux pour que chaque pétale retrouve sa couleur,
// du centre jusqu'au bord. Puis la grande fenêtre (les tours de Saint-Laurent, les toits, la Bave) : remets chaque carreau droit.
// Les deux sont dessinés comme de vrais vitraux : morceaux de verre teinté, plombs, barlotières, pierre sculptée autour.
const VT_DUR = 45, VT_COLS = 3, VT_ROWS = 4, VT_RINGS = [[.235, .47], [.5, .725], [.755, .985]];
const VT_JEWEL = [[178, 26, 50], [226, 120, 28], [236, 186, 42], [34, 140, 78], [22, 134, 140], [36, 84, 190], [108, 48, 160], [196, 58, 112]];
function vitrailPlan(seed) {
  const r = mulberry(seed), rings = VT_RINGS.map(() => 1 + Math.floor(r() * 7));
  let tiles; do { tiles = [...Array(VT_COLS * VT_ROWS)].map(() => r() < .25 ? 0 : 1 + Math.floor(r() * 3)); } while (tiles.filter(x => x).length < 8);
  return {rings, tiles};
}
// ---- le verrier : regionAt(x, y) donne la couleur de verre (index dans cols) de chaque pixel, 255 = pas de verre.
// Chaque zone de couleur est recoupée en morceaux (un Voronoï grossier), avec du plomb entre les morceaux et sur tous les contours.
function vtGlass(Wp, Hp, regionAt, cols, seed, cell, lead) {
  const r = mulberry(seed), reg = new Uint8Array(Wp * Hp);
  for (let y = 0; y < Hp; y++) for (let x = 0; x < Wp; x++) reg[y * Wp + x] = regionAt(x, y);
  const gx = Math.ceil(Wp / cell) + 2, gy = Math.ceil(Hp / cell) + 2, n = gx * gy, sx = new Float32Array(n), sy = new Float32Array(n), tint = new Float32Array(n);
  for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const k = j * gx + i; sx[k] = (i + .12 + r() * .76) * cell; sy[k] = (j + .12 + r() * .76) * cell; tint[k] = .86 + r() * .28; }
  const c = document.createElement('canvas'); c.width = Wp; c.height = Hp;
  const g = c.getContext('2d'), img = g.createImageData(Wp, Hp), d = img.data, L = Math.max(1, Math.round(lead));
  const offs = [[L, 0], [-L, 0], [0, L], [0, -L], [L, L], [-L, -L], [L, -L], [-L, L]];
  for (let y = 0; y < Hp; y++) for (let x = 0; x < Wp; x++) {
    const p = y * Wp + x, rg = reg[p]; if (rg === 255) continue;
    let edge = false;
    for (const [dx, dy] of offs) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= Wp || yy >= Hp || reg[yy * Wp + xx] !== rg) { edge = true; break; } }
    const ci = Math.floor(x / cell), cj = Math.floor(y / cell); let d1 = 1e12, d2 = 1e12, k1 = 0;
    for (let j = cj - 1; j <= cj + 1; j++) { if (j < 0 || j >= gy) continue; for (let i = ci - 1; i <= ci + 1; i++) { if (i < 0 || i >= gx) continue; const k = j * gx + i, ex = sx[k] - x, ey = sy[k] - y, dd = ex * ex + ey * ey; if (dd < d1) { d2 = d1; d1 = dd; k1 = k; } else if (dd < d2) d2 = dd; } }
    const e = Math.sqrt(d2) - Math.sqrt(d1), q = p * 4;
    if (edge || e < lead * 1.25) { const hi = edge ? 0 : Math.max(0, 1 - e / (lead * 1.25)) * 10; d[q] = 40 + hi; d[q + 1] = 38 + hi; d[q + 2] = 44 + hi; d[q + 3] = 255; continue; }
    const base = cols[rg], h = ((x * 73856093) ^ (y * 19349663)) >>> 0, noise = 1 + ((h & 31) - 16) / 260;
    const f = tint[k1] * (1.14 - .32 * Math.min(1, Math.sqrt(d1) / cell)) * noise;
    d[q] = Math.min(255, base[0] * f); d[q + 1] = Math.min(255, base[1] * f); d[q + 2] = Math.min(255, base[2] * f); d[q + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}
const vtMix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
// la rosace : un disque de rayon R ; anneau ri = -1 pour le médaillon du centre, 0…2 pour les anneaux qui tournent
function vtRose(R, k, ri, seed) {
  const DB = 24, MB = 25, GO = 26, PA = 27, [r0, r1] = ri < 0 ? [0, .215] : VT_RINGS[ri], Rh = R * Math.min(1, r1 + .01), S = Math.ceil(2 * Rh * k), cols = [...VT_JEWEL, ...VT_JEWEL.map(c => vtMix(c, [255, 255, 255], .32)), ...VT_JEWEL.map(c => vtMix(c, [0, 0, 0], .22)), [18, 34, 96], [30, 58, 140], [232, 182, 56], [242, 232, 196]];
  return vtGlass(S, S, (x, y) => {
    const X = x / k - Rh, Y = y / k - Rh, rr = Math.hypot(X, Y) / R;
    if (rr < r0 || rr > r1) return 255;
    let th = Math.atan2(X, -Y); if (th < 0) th += Math.PI * 2;
    const s = Math.floor(th / (Math.PI / 4)) % 8, phi = th - (s + .5) * Math.PI / 4, qq = Math.abs(phi) / (Math.PI / 8);
    if (ri < 0) {                                         // le centre : une étoile dorée, et huit repères de couleur (ils ne tournent pas)
      if (rr < .06) return GO;
      if (rr < .06 + .085 * (1 - qq)) return PA;
      if (rr > .145) return qq < .58 ? s : DB;
      return DB;
    }
    const rn = (rr - r0) / (r1 - r0);
    if (ri === 0) { if (qq < .22 + .58 * rn) return s; if (rn > .35 && rn < .7 && qq > .82) return GO; return DB; }
    if (ri === 1) { if (qq < .72 - .18 * rn) return s + 8; if (qq > .76 && Math.abs(rn - .5) < .32) return GO; return MB; }
    if (qq < .62 && rn < .74) return s + 16; if (qq < .32 && rn < .96) return s + 8; if (qq > .8 && rn > .28 && rn < .8) return PA; return DB;
  }, cols, seed + ri * 17, 13 * k, 1.1 * k);
}
// la grande fenêtre : largeur ww, une ogive en haut (rayon ww/2), puis VT_ROWS rangées de carreaux carrés
function vtLancet(ww, k, seed) {
  const a = ww / 2, ts = ww / VT_COLS, wh = a + VT_ROWS * ts, Wp = Math.ceil(ww * k), Hp = Math.ceil(wh * k), bw = ww * .065;
  const cols = [[176, 26, 48], [234, 182, 46], [34, 76, 180], [250, 226, 140], [228, 132, 32], [140, 196, 236], [86, 150, 214], [40, 86, 170], [236, 240, 246], [214, 178, 122], [170, 132, 84], [40, 34, 46], [74, 150, 66], [46, 116, 56], [190, 58, 36], [222, 112, 40], [240, 226, 196], [32, 104, 170], [120, 186, 226], [30, 84, 44]];
  const clouds = [[.24, .33, .07], [.3, .31, .06], [.36, .335, .05], [.78, .4, .055], [.84, .385, .045]];
  const hill = u => .6 - .13 * u + .025 * Math.sin(u * 7);
  return {ww, wh, a, ts, k, img: vtGlass(Wp, Hp, (x, y) => {
    const X = x / k, Y = y / k, u = X / ww, v = Y / wh;
    let inner;
    if (Y < a) { const dd = Math.hypot(X - a, Y - a); if (dd > a) return 255; inner = a - dd; } else { if (X < 0 || X > ww || Y > wh) return 255; inner = Math.min(X, ww - X, wh - Y); }
    if (inner < bw) {                                     // la bordure : rouge, or, bleu, comme sur les vrais vitraux
      const idx = Y < a ? Math.floor((Math.atan2(Y - a, X - a) + Math.PI) / (Math.PI / 9)) : Math.floor((Y - a) / (bw * 1.7)) + (X > ww / 2 ? 1 : 0);
      return inner < bw * .32 ? 1 : [0, 2, 0, 1][((idx % 4) + 4) % 4] === 1 ? 2 : [0, 2][idx % 2];
    }
    const sd = Math.hypot(X - a, Y - a * 1.02);           // le soleil dans l'ogive
    if (sd < ww * .1) return 3;
    if (sd < ww * .175) return Math.floor((Math.atan2(Y - a, X - a) + Math.PI) / (Math.PI / 8)) % 2 ? 4 : 1;
    // les tours de Saint-Laurent, sur la colline
    for (const [x0, x1, top, shadow] of [[.24, .4, .29, .35], [.56, .69, .34, .65]]) {
      if (u >= x0 && u <= x1 && v >= top && v <= hill((x0 + x1) / 2) + .02) {
        if (v < top + .028) { const m = ((u - x0) / ((x1 - x0) / 5)) % 1; if (m > .5) return v < top + .012 ? 6 : 9; }
        const wx = (u - x0) / (x1 - x0), wy = (v - top) / .06;
        if (Math.abs(wx - .5) < .1 && wy % 1 > .45 && wy % 1 < .85 && v < hill(.5) - .03) return 11;
        return u > shadow ? 10 : 9;
      }
    }
    if (v < hill(u)) {                                    // le ciel et ses nuages
      for (const [cx, cy, cr] of clouds) if (Math.hypot(u - cx, (v - cy) * wh / ww) < cr) return 8;
      return v < .36 ? 7 : v < .48 ? 6 : 5;
    }
    if (v < .755) {                                       // la colline : deux verts, un chemin qui monte aux tours, quelques arbres
      if (Math.abs(v - (hill(u) + .035 + .09 * (1 - u))) < .011 && u > .12) return 9;
      for (const [tx, ty] of [[.14, .66], [.82, .6], [.9, .68], [.48, .7]]) if (Math.hypot(u - tx, (v - ty) * wh / ww) < .045) return 19;
      return (Math.sin(u * 23 + v * 40) > .35) ? 13 : 12;
    }
    if (v < .855) {                                       // les maisons de Saint-Céré : toits de tuiles, murs clairs
      const hw = ww / 4.5, xi = ((X + (v > .8 ? hw / 2 : 0)) % hw + hw) % hw, apex = .755 + .002, ry = apex + Math.abs(xi - hw / 2) / hw * .05;
      if (v < ry) return 12;
      if (v < ry + .035) return Math.floor((X + (v > .8 ? hw / 2 : 0)) / hw) % 2 ? 14 : 15;
      return (Math.abs(xi - hw * .3) < hw * .08 && v > ry + .05) ? 11 : 16;
    }
    if (v < .87) return 19;                               // la berge
    return (Math.sin(u * 30 + Math.floor(v * 40) * 1.7) > .6) ? 18 : 17;   // la Bave, avec ses vaguelettes
  }, cols, seed, 15 * k, 1.1 * k)};
}
function vitrailScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, IMG = null, drag = null; const L = mkLoud(), BG = {};
  const RC = () => [W / 2, H * .47], RR = () => Math.min(W * .44, H * .29);
  const LW = () => Math.min(W * .66, H * .7 / (.5 + VT_ROWS / VT_COLS)), LX = () => (W - LW()) / 2, LY = () => H * .15;
  const ringAt = (x, y) => { const [cx, cy] = RC(), rr = Math.hypot(x - cx, y - cy) / RR(); for (let i = 0; i < 3; i++) if (rr >= VT_RINGS[i][0] - .02 && rr <= VT_RINGS[i][1] + .02) return i; return -1; };
  const angAt = (x, y) => { const [cx, cy] = RC(); return Math.atan2(x - cx, -(y - cy)); };
  const tileAt = (x, y) => { const ww = LW(), ts = ww / VT_COLS, x0 = LX(), y0 = LY() + ww / 2; const c = Math.floor((x - x0) / ts), r = Math.floor((y - y0) / ts); return c >= 0 && c < VT_COLS && r >= 0 && r < VT_ROWS ? r * VT_COLS + c : -1; };
  const ringsOk = () => S.rk.every(v => ((v % 8) + 8) % 8 === 0), tilesOk = () => S.tk.every(v => v % 4 === 0);
  function build(g) {                                     // les verres, taillés une fois (à la bonne finesse pour l'écran)
    const k = Math.min(1.6, Math.max(1, (g.getTransform ? g.getTransform().a : 1) * .8)), R = RR();
    IMG = {k, center: vtRose(R, k, -1, cfg.seed), rings: [0, 1, 2].map(i => vtRose(R, k, i, cfg.seed)), lancet: null};
  }
  function check(t) {
    if (S.round === 0 && !drag && ringsOk() && !S.done1) { S.done1 = t; ban.show('La rosace s’illumine !', MGOLD, 'au tour de la grande fenêtre', 1.5); L.snd('fanfare'); L.vib([30, 40, 30]); const [cx, cy] = RC(); fx.burst(cx, cy, 34, ['#ffd84d', '#ffffff', '#7cc4ff', '#ff6a8a'], 260, 1, 0, 4); }
    if (S.round === 1 && tilesOk() && !S.done2) { S.done2 = t; ban.show('Le vitrail est complet !', MGOLD, `en ${nf(t, 1)} s`, 2); L.snd('fanfare'); L.snd('cheer'); L.vib([40, 60, 40]); fx.burst(W / 2, H * .45, 40, ['#ffd84d', '#ffffff', '#7cc4ff', '#ff6a8a', '#7cf08a'], 300, 1.2, 0, 4); }
  }
  function turnRing(i, t, steps) { const was = ((S.rk[i] % 8) + 8) % 8 === 0; S.rk[i] += steps; const now = ((S.rk[i] % 8) + 8) % 8 === 0; L.snd('tok', 1 + i * .15); if (now && !was) { L.snd('ding'); S.glow = {i, t}; } check(t); }
  function turnTile(i, t) { S.tk[i]++; L.snd('tok', 1.2); if (S.tk[i] % 4 === 0) L.snd('pop'); check(t); }
  // une pierre sculptée (dégradé, biseau)
  const stone = (g, path, c1, c2) => { path(); const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fill(); };
  function drawRose(g, t) {
    const [cx, cy] = RC(), R = RR(), k = IMG.k, lit = S.done1 ? clamp01((t - S.done1) / .6) : 0;
    stone(g, () => { g.beginPath(); g.arc(cx, cy, R * 1.12, 0, Math.PI * 2); }, '#cbb48a', '#8f7a58');
    for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; circ(g, cx + Math.cos(a) * R * 1.06, cy + Math.sin(a) * R * 1.06, R * .025, 'rgba(90,72,48,.55)'); }
    circ(g, cx, cy, R * 1.0, '#1a1622');
    const draw1 = (img, ang) => { const w = img.width / k; g.save(); g.translate(cx, cy); g.rotate(ang); g.drawImage(img, -w / 2, -w / 2, w, w); g.restore(); };
    draw1(IMG.center, 0);
    for (let i = 0; i < 3; i++) draw1(IMG.rings[i], S.va[i]);
    // la pierre entre les anneaux (fixe) et les rayons de pierre du centre
    for (const rr of [.225, .4875, .74]) { g.beginPath(); g.arc(cx, cy, R * rr, 0, Math.PI * 2); g.strokeStyle = '#b39c74'; g.lineWidth = R * .03; g.stroke(); g.beginPath(); g.arc(cx, cy, R * rr - R * .008, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,240,210,.35)'; g.lineWidth = 1.2; g.stroke(); }
    g.beginPath(); g.arc(cx, cy, R * .995, 0, Math.PI * 2); g.strokeStyle = '#b39c74'; g.lineWidth = R * .03; g.stroke();
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28 * lit * (.8 + .2 * Math.sin(t * 3)); draw1(IMG.center, 0); for (let i = 0; i < 3; i++) draw1(IMG.rings[i], S.va[i]); g.restore(); }
    // l'anneau remis en place brille un instant ; celui qu'on tient s'éclaire
    if (S.glow && t - S.glow.t < .6) { const [a0, a1] = VT_RINGS[S.glow.i], k2 = (t - S.glow.t) / .6; g.beginPath(); g.arc(cx, cy, R * (a0 + a1) / 2, 0, Math.PI * 2); g.strokeStyle = `rgba(255,236,170,${.5 * (1 - k2)})`; g.lineWidth = R * (a1 - a0) * (1 + k2 * .3); g.stroke(); }
    if (drag && drag.ring >= 0) { const [a0, a1] = VT_RINGS[drag.ring]; g.beginPath(); g.arc(cx, cy, R * (a0 + a1) / 2, 0, Math.PI * 2); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = R * (a1 - a0); g.stroke(); }
  }
  function drawLancet(g, t) {
    if (!IMG.lancet) IMG.lancet = vtLancet(LW(), IMG.k, cfg.seed);   // taillée seulement quand on y arrive
    const Lc = IMG.lancet, ww = LW(), x0 = LX(), y0 = LY(), a = ww / 2, ts = ww / VT_COLS, k = Lc.k, lit = S.done2 ? clamp01((t - S.done2) / .6) : 0;
    const arch = (pad) => { g.beginPath(); g.moveTo(x0 - pad, y0 + a + VT_ROWS * ts + pad); g.lineTo(x0 - pad, y0 + a); g.arc(x0 + a, y0 + a, a + pad, Math.PI, 0); g.lineTo(x0 + ww + pad, y0 + a + VT_ROWS * ts + pad); g.closePath(); };
    stone(g, () => arch(W * .07), '#cbb48a', '#8a7454'); stone(g, () => arch(W * .035), '#b8a07a', '#a08860');
    arch(0); g.fillStyle = '#1a1622'; g.fill();
    // l'ogive (fixe) puis les carreaux, chacun tourné
    g.save(); g.beginPath(); g.rect(x0 - 2, y0 - 2, ww + 4, a + 2); g.clip(); g.drawImage(Lc.img, x0, y0, Lc.img.width / k, Lc.img.height / k); g.restore();
    for (let i = 0; i < VT_COLS * VT_ROWS; i++) {
      const c = i % VT_COLS, r = Math.floor(i / VT_COLS), tx0 = x0 + c * ts, ty0 = y0 + a + r * ts;
      g.save(); g.beginPath(); g.rect(tx0, ty0, ts, ts); g.clip(); g.translate(tx0 + ts / 2, ty0 + ts / 2); g.rotate(S.tv[i]);
      g.drawImage(Lc.img, c * ts * k, (a + r * ts) * k, ts * k, ts * k, -ts / 2, -ts / 2, ts, ts); g.restore();
    }
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .3 * lit * (.8 + .2 * Math.sin(t * 3)); g.drawImage(Lc.img, x0, y0, Lc.img.width / k, Lc.img.height / k); g.restore(); }
    // les barlotières (barres de fer) entre les carreaux, et le meneau de pierre autour
    g.strokeStyle = '#26232b'; g.lineWidth = 4; for (let r = 0; r <= VT_ROWS; r++) { g.beginPath(); g.moveTo(x0, y0 + a + r * ts); g.lineTo(x0 + ww, y0 + a + r * ts); g.stroke(); }
    for (let c = 1; c < VT_COLS; c++) { g.beginPath(); g.moveTo(x0 + c * ts, y0 + a); g.lineTo(x0 + c * ts, y0 + a + VT_ROWS * ts); g.stroke(); }
    arch(0); g.strokeStyle = '#b39c74'; g.lineWidth = 4; g.stroke();
  }
  return {
    dur: VT_DUR, hint: 'Remets le vitrail en ordre, le plus vite possible',
    init(w, h) { W = w; H = h; P = vitrailPlan(cfg.seed); S = {round: 0, rk: P.rings.slice(), va: P.rings.map(v => v * Math.PI / 4), tk: P.tiles.slice(), tv: P.tiles.map(v => v * Math.PI / 2), done1: 0, done2: 0, r2: 0}; IMG = null; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.done2) return;
      if (S.round === 0) { const i = ringAt(x, y); if (i >= 0 && !S.done1) drag = {ring: i, a0: angAt(x, y), base: S.va[i], moved: false}; }
      else { const i = tileAt(x, y); if (i >= 0) turnTile(i, t); }
    },
    move(x, y, t) {
      if (this.mode || !drag) return;
      let d = angAt(x, y) - drag.a0; d = ((d + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
      if (Math.abs(d) > .1) drag.moved = true;
      if (drag.moved) S.va[drag.ring] = drag.base + d;
    },
    up(x, y, t) {
      if (this.mode || !drag) return;
      const i = drag.ring, dd = drag; drag = null;
      if (!dd.moved) return turnRing(i, t, 1);
      const steps = Math.round(S.va[i] / (Math.PI / 4)) - S.rk[i];
      if (steps) turnRing(i, t, steps); else check(t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      // les anneaux et les carreaux tournent jusqu'à leur place (sauf l'anneau qu'on tient)
      for (let i = 0; i < 3; i++) if (!drag || drag.ring !== i || !drag.moved) S.va[i] += (S.rk[i] * Math.PI / 4 - S.va[i]) * (1 - Math.exp(-dt / .07));
      for (let i = 0; i < S.tk.length; i++) S.tv[i] += (S.tk[i] * Math.PI / 2 - S.tv[i]) * (1 - Math.exp(-dt / .06));
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) for (const a of plan) if (!a.done && t >= a.t && a.round === S.round) { a.done = 1; if (a.ring !== undefined) { const m = ((S.rk[a.ring] % 8) + 8) % 8; if (m) turnRing(a.ring, a.t, m <= 4 ? -m : 8 - m); } else turnTile(a.tile, a.t); }   // à l'instant prévu : son temps tombe pile
      if (S.round === 0 && S.done1 && t - S.done1 > 1.7) { S.round = 1; S.r2 = t; }
      if (S.done2 && t - S.done2 > 2.2) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60;
      if (!IMG) build(g);
      bgLayer(g, W, H, BG, 'nef', g => {
        // la nef dans la pénombre : grands blocs de calcaire, deux colonnes, le dallage
        g.fillStyle = vgrad(g, 0, H, ['#2a2430', '#3b3238', '#241f26']); g.fillRect(0, 0, W, H);
        for (let y = 0, j = 0; y < H * .86; y += H * .045, j++) for (let x = (j % 2) * W * .09 - W * .09; x < W; x += W * .18) { rr(g, x + 1.5, y + 1.5, W * .18 - 3, H * .045 - 3, 2, `rgba(${150 + (x * 7 + y * 3) % 30},${128 + (x * 5) % 24},${100 + (y * 3) % 20},.16)`); }
        for (const x of [.04, .96]) { const cx = W * x; g.fillStyle = vgrad(g, 0, H, ['#5a4c44', '#3a3034']); g.fillRect(cx - W * .045, 0, W * .09, H * .86); for (let i = 0; i < 3; i++) line(g, cx - W * .045 + W * (.02 + i * .025), 0, cx - W * .045 + W * (.02 + i * .025), H * .86, 'rgba(0,0,0,.18)', 2); rr(g, cx - W * .06, H * .13, W * .12, H * .025, 3, '#6b5a4e'); }
        g.fillStyle = vgrad(g, H * .86, H, ['#4a4038', '#2c2622']); g.fillRect(0, H * .86, W, H * .14);
        for (let i = 0; i < 7; i++) line(g, W * (i / 6), H * .86, W * (-.3 + i * .27), H, 'rgba(0,0,0,.25)', 1.5);
        // le présentoir à cierges en fer forgé
        rr(g, W * .3, H * .93, W * .4, H * .012, 3, '#1c1a1e'); for (const x of [.32, .68]) line(g, W * x, H * .93, W * x, H * .99, '#1c1a1e', 3);
      });
      // la lumière colorée qui tombe sur les dalles quand un vitrail est complet
      const lit = S.round === 0 ? (S.done1 ? clamp01((t - S.done1) / .8) : 0) : (S.done2 ? clamp01((t - S.done2) / .8) : 0);
      if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; VT_JEWEL.forEach((c, i) => { const x = W * (.15 + i * .1), gr = g.createLinearGradient(0, H * .3, 0, H); gr.addColorStop(0, `rgba(${c},0)`); gr.addColorStop(1, `rgba(${c},${.16 * lit})`); g.fillStyle = gr; g.beginPath(); g.moveTo(W / 2 + (x - W / 2) * .3, H * .3); g.lineTo(W / 2 + (x - W / 2) * .3 + W * .03, H * .3); g.lineTo(x + W * .07, H); g.lineTo(x - W * .02, H); g.closePath(); g.fill(); }); g.restore(); }
      if (S.round === 0) drawRose(g, t); else drawLancet(g, t);
      // les cierges (flammes qui dansent)
      for (let i = 0; i < 7; i++) { const x = W * (.34 + i * .053), y = H * .93, hh = H * (.025 + (i % 3) * .008); rr(g, x - 4, y - hh, 8, hh, 2, '#f4efe2'); const fl = 1 + Math.sin(t * 9 + i * 2) * .15; g.beginPath(); g.ellipse(x, y - hh - 6 * fl, 3.2, 7 * fl, 0, 0, Math.PI * 2); g.fillStyle = '#ffd36a'; g.fill(); g.beginPath(); g.ellipse(x, y - hh - 5 * fl, 1.6, 4 * fl, 0, 0, Math.PI * 2); g.fillStyle = '#fff6d0'; g.fill(); const gl = g.createRadialGradient(x, y - hh - 6, 1, x, y - hh - 6, 22); gl.addColorStop(0, 'rgba(255,200,90,.35)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); g.fillStyle = gl; g.fillRect(x - 22, y - hh - 28, 44, 44); }
      // la plaque : l'étape et la consigne
      rr(g, W * .05, H * .015, W * .9, H * .1, 12, 'rgba(20,16,26,.82)', '#b39c74', 2);
      tx(g, S.round === 0 ? 'La rosace' : 'La grande fenêtre', W / 2, H * .045, W * .055, '#ffe6a8', {st: false});
      txf(g, S.round === 0 ? 'Tourne les anneaux : chaque pétale d’une seule couleur' : 'Touche les carreaux : le ciel en haut, la Bave en bas', W / 2, H * .087, W * .035, '#e8dcc4', {w: 600, mw: W * .84});
      for (let i = 0; i < 2; i++) circ(g, W * (.1 + i * .045), H * .045, 5, (i === 0 ? S.done1 : S.done2) ? MGOLD : i === S.round ? '#ffffff' : 'rgba(255,255,255,.25)');
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .085); drawPops(g, dt);
    },
    value: t => {
      if (S.done2) return 100000 + Math.round((VT_DUR - S.done2) * 100);
      const ok = S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + S.tk.filter(v => v % 4 === 0).length;
      return ok * 100;
    },
    live: () => S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + S.tk.filter(v => v % 4 === 0).length,
    scoreTxt: () => S.done2 ? `${ic('church')} ${nf(S.done2, 1)} s` : `${ic('church')} ${S.round === 0 ? S.rk.filter(v => ((v % 8) + 8) % 8 === 0).length : 3 + S.tk.filter(v => v % 4 === 0).length}/15`,
    endTxt: v => v >= 100000 ? `vitrail complet en ${nf(VT_DUR - (v - 100000) / 100, 1)} s` : `${Math.floor(v / 100)}/15 pièces en place`,
    snap: t => [t, S.round, S.done1, S.done2, ...S.rk, ...S.tk],
    apply(a) {
      const [, round, d1, d2, r0, r1, r2, ...tk] = a;
      if (d1 && !S.done1) { S.done1 = d1; ban.show('La rosace s’illumine !', MGOLD, null, 1.3); }
      if (d2 && !S.done2) { S.done2 = d2; ban.show('Le vitrail est complet !', MGOLD, null, 1.6); }
      S.round = round; S.rk = [r0, r1, r2]; S.tk = tk.slice(0, VT_COLS * VT_ROWS);
    },
    ai(v, salt = 1) {                                          // un bot : il remet les anneaux, puis les carreaux, pour finir à son temps (ou s'arrêter à son nombre de pièces)
      const r = seedR(cfg, 271 + salt), done = v >= 100000, T = done ? VT_DUR - (v - 100000) / 100 : VT_DUR - .5, want = done ? 99 : Math.floor(v / 100);
      plan = [];
      const nr = Math.min(3, want), T1 = Math.max(3, (T - 1.8) * .38);
      for (let i = 0; i < nr; i++) plan.push({round: 0, t: 1 + (i + .5) * (T1 - 1) / nr + r() * .3, ring: i});
      if (want >= 3) {
        const wrong = P.tiles.map((x, i) => [x, i]).filter(([x]) => x % 4), z = P.tiles.length - wrong.length;
        const fix = done ? wrong : wrong.slice(0, Math.max(0, Math.min(wrong.length - 1, want - 3 - z)));
        const taps = []; fix.sort(() => r() - .5).forEach(([x, i]) => { for (let n = 0; n < (4 - x % 4) % 4; n++) taps.push(i); });
        const t0 = T1 + 1.9, gap = taps.length ? Math.max(.12, (T - t0) / taps.length) : 1;
        taps.forEach((i, n) => plan.push({round: 1, t: t0 + (n + 1) * gap, tile: i}));
      }
    },
  };
}
PLACE_GAMES.vitrail = {
  name: 'Le vitrail', rule: 'Le vitrail de l’église Sainte-Spérie est en morceaux ! D’abord la rosace : tourne ses trois anneaux (fais-les glisser du doigt, ou touche-les) pour que chaque pétale ait une seule couleur, du centre jusqu’au bord. Puis la grande fenêtre : touche les carreaux pour les remettre droits (le ciel en haut, les tours de Saint-Laurent, la Bave en bas). Le plus vite possible !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 0)), key: v => v,
  fmt: v => v >= 100000 ? nf(VT_DUR - (v - 100000) / 100, 1) + ' s' : Math.floor(v / 100) + '/15', sub: v => v >= 100000 ? 'vitrail complet' : 'pièces en place',
  bot: () => { const T = 15 + R() * 33; return T <= VT_DUR - 1 ? 100000 + Math.round((VT_DUR - T) * 100) : (7 + Math.floor(R() * 7)) * 100; },
  sim: (v, c, t) => { const end = v >= 100000 ? (VT_DUR - (v - 100000) / 100) * 1000 : VT_DUR * 1000; return t >= end ? {fin: v} : {v: Math.floor(Math.max(0, t) / end * 15)}; },
  dur: v => (v >= 100000 ? (VT_DUR - (v - 100000) / 100) : VT_DUR) * 1000 + 2400,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('church')} ${s.fin >= 100000 ? nf(VT_DUR - (s.fin - 100000) / 100, 1) + ' s' : Math.floor(s.fin / 100) + '/15'}</span>` : `<span class="mv-txt">${ic('church')} ${s.v || 0}/15</span>`,
  scene: vitrailScene,
};
