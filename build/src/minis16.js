// ================================================================ 14. LE GOLF DE MONTAL (en vraie 3D)
// Les 9 trous du golf de Montal (par 33, au pied du château Renaissance de Jeanne de Balsac, face aux falaises du Causse,
// avec les Tours de Saint-Laurent et Castelnau à l'horizon). Une partie : 3 trous qui se suivent.
// Glisse pour viser, maintiens le bouton : la jauge de puissance monte (et redescend). Lâche pour la puissance, puis touche
// quand l'aiguille repasse sur la ligne : pile dessus, la balle part droit ; trop tôt ou trop tard, elle tourne (slice, hook).
// Attention au vent, aux bunkers, à l'eau (+1) et au hors-limites (+1). Sur le green, le putter : juste la puissance.
// Le moins de coups gagne. La 3D utilise three.js (le même que le plateau) ; sans WebGL, le même parcours est vu de dessus.
const GF_N = 3, GF_CAP = 4, GF_PUTT = 24;
const GF_HOLES = [
  {name: 'Le château', par: 3, L: 140, gx: 0, cx: 0, cf: .5, fw: 20, fs: .55, gr: 13, sand: [[.92, -12.5, 5, 3.5], [.95, 13, 4.5, 3]], water: [], sl: [.12, -.08], hd: 10, chateau: 1},
  {name: 'La plaine', par: 4, L: 300, gx: -34, cx: 5, cf: .62, fw: 30, gr: 12, sand: [[.6, -17, 7, 5], [.97, 11.5, 4, 3]], water: [], sl: [-.14, .06], hd: 300},
  {name: 'Le ruisseau', par: 4, L: 285, gx: 14, cx: 6, cf: .5, fw: 28, gr: 12, sand: [[1.01, -12.5, 4, 3]], water: [{b: .74, w: 8}], sl: [.1, .1], hd: 40},
  {name: 'Les Tours', par: 4, L: 330, gx: 40, cx: -3, cf: .62, fw: 22, gr: 11, sand: [[.58, 14, 6, 5], [.96, -10.5, 4, 3], [1.04, 8, 3.5, 3]], water: [], sl: [.16, 0], hd: 60, trees: 1.6},
  {name: 'L’étang', par: 3, L: 160, gx: -6, cx: -3, cf: .5, fw: 22, fs: .78, gr: 12, sand: [[1.03, 12, 4, 3]], water: [{f: .5, off: 0, rx: 24, rz: 32}], sl: [-.12, -.1], hd: 200},
  {name: 'Le Causse', par: 4, L: 310, gx: -14, cx: -4, cf: .5, fw: 24, gr: 12, sand: [[.63, 15, 7, 5], [.97, 11.5, 4, 3]], water: [{f: .45, off: -23, rx: 9, rz: 55}], sl: [.14, .12], hd: 180},
  {name: 'Castelnau', par: 3, L: 125, gx: 4, cx: 2, cf: .5, fw: 18, fs: .6, gr: 11, sand: [[.92, -10, 4, 2.5], [.96, 10.5, 3.5, 3], [1.1, 0, 6, 2.5]], water: [], sl: [0, -.16], hd: 120},
  {name: 'La longue', par: 4, L: 345, gx: 8, cx: 0, cf: .5, fw: 30, gr: 12, sand: [[.5, -16.5, 7, 5], [.66, 16.5, 7, 5], [.96, -11.5, 4, 3]], water: [], sl: [.12, -.12], hd: 240},
  {name: 'Le club-house', par: 4, L: 302, gx: -22, cx: 2, cf: .55, fw: 28, gr: 12, sand: [[1.02, 12.5, 4, 3]], water: [{f: .87, off: -3, rx: 15, rz: 7}], sl: [-.1, .14], hd: 330, chateau: 1},
];
const GF_CLUBS = [
  {n: 'Driver', c: 225, h: .13, r: .16}, {n: 'Bois 3', c: 200, h: .15, r: .13}, {n: 'Fer 5', c: 170, h: .18, r: .1}, {n: 'Fer 7', c: 145, h: .21, r: .08},
  {n: 'Fer 9', c: 118, h: .25, r: .06}, {n: 'Wedge', c: 90, h: .3, r: .045}, {n: 'Sand', c: 60, h: .34, r: .03}, {n: 'Putter', c: GF_PUTT, putt: 1}];
const GF_LIE = {tee: 1, fairway: 1, fringe: .95, green: .9, rough: .82, deep: .62, sand: .5, water: .5, ob: .5};
const GF_LIEN = {tee: 'Départ', fairway: 'Fairway', fringe: 'Avant-green', green: 'Green', rough: 'Rough', deep: 'Sous les arbres', sand: 'Bunker', water: 'Eau', ob: 'Hors limites'};
const GF_DEC = {tee: 3.2, fairway: 3.2, fringe: 4.6, green: 1.35, rough: 11, deep: 22, sand: 99, water: 99, ob: 8};   // freinage au roulé (m/s²)
const gfTerm = d => d <= -3 ? 'Albatros !' : d === -2 ? 'Eagle !' : d === -1 ? 'Birdie !' : d === 0 ? 'Par' : d === 1 ? 'Bogey' : d === 2 ? 'Double bogey' : d === 3 ? 'Triple bogey' : `+${d}`;
function gfCfgHoles(cfg) { const r = mulberry((cfg.seed ^ 0x676f6c66) >>> 0), s = Math.floor(r() * 9); return [0, 1, 2].map(k => (s + k) % 9); }
function gfPlan(cfg) {
  const r = mulberry((cfg.seed ^ 0x77696e64) >>> 0), holes = gfCfgHoles(cfg);
  return holes.map(i => { const D = GF_HOLES[i], a = r() * Math.PI * 2, w = r() * 4.6, ca = r() * Math.PI * 2, cr = r() * D.gr * .45; return {i, wind: [Math.sin(a) * w, Math.cos(a) * w], cup: [Math.cos(ca) * cr, Math.sin(ca) * cr]}; });
}
// ---------- la géométrie d'un trou (coordonnées du trou : x à droite, z vers le green ; le départ en 0,0)
const GF_GEO = new Map();
function gfGeo(i, cup) {
  const key = i + ':' + cup[0].toFixed(2) + ':' + cup[1].toFixed(2); if (GF_GEO.has(key)) return GF_GEO.get(key);
  const D = GF_HOLES[i], gz = Math.sqrt(D.L * D.L - D.gx * D.gx), G = [D.gx, gz], C = [D.cx, gz * D.cf], N = 64, P = [], S = [0];
  for (let k = 0; k <= N; k++) { const u = k / N, a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u; P.push([b * C[0] + c * G[0], b * C[1] + c * G[1]]); if (k) S.push(S[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); }
  const len = S[N];
  const at = s => { s = Math.max(0, Math.min(len, s)); let k = 1; while (k < N && S[k] < s) k++; const f = (s - S[k - 1]) / (S[k] - S[k - 1] || 1), a = P[k - 1], b = P[k], tx = b[0] - a[0], tz = b[1] - a[1], tl = Math.hypot(tx, tz) || 1; return {x: a[0] + tx * f, z: a[1] + tz * f, tx: tx / tl, tz: tz / tl}; };
  const near = (x, z) => {
    let best = 1e9, bs = 0, bd = 0;
    for (let k = 1; k <= N; k++) { const a = P[k - 1], b = P[k], ex = b[0] - a[0], ez = b[1] - a[1], el = ex * ex + ez * ez, t = Math.max(0, Math.min(1, ((x - a[0]) * ex + (z - a[1]) * ez) / el)), px = a[0] + ex * t, pz = a[1] + ez * t, dd = Math.hypot(x - px, z - pz); if (dd < best) { best = dd; bs = S[k - 1] + Math.sqrt(el) * t; bd = ex * (z - a[1]) - ez * (x - a[0]) < 0 ? dd : -dd; } }
    return {s: bs, d: bd, ad: best};
  };
  const ellOf = (f, off, rx, rz) => { const p = at(f * len); return {x: p.x + p.tz * off, z: p.z - p.tx * off, rx, rz, nx: p.tz, nz: -p.tx, tx: p.tx, tz: p.tz}; };
  const inE = (e, x, z, m = 0) => { const dx = x - e.x, dz = z - e.z, lx = (dx * e.nx + dz * e.nz) / (e.rx + m), lz = (dx * e.tx + dz * e.tz) / (e.rz + m); return lx * lx + lz * lz < 1; };
  const sand = D.sand.map(a => ellOf(...a)), pond = D.water.filter(w => w.f != null).map(w => ellOf(w.f, w.off, w.rx, w.rz)), band = D.water.find(w => w.b != null);
  const bandS = band ? band.b * len : 0, bandW = band ? band.w : 0, wig = d => 2.2 * Math.sin(d * .09) + 1.2 * Math.sin(d * .23 + 1);
  const cupP = [G[0] + cup[0], G[1] + cup[1]];
  const surf = (x, z) => {
    for (const e of pond) if (inE(e, x, z)) return 'water';
    const dg = Math.hypot(x - G[0], z - G[1]);
    if (dg < D.gr) return 'green';
    if (band) { const n = near(x, z); if (Math.abs(n.s + wig(n.d) - bandS) < bandW / 2 && n.ad < D.fw / 2 + 44) return 'water'; }
    for (const e of sand) if (inE(e, x, z)) return 'sand';
    if (dg < D.gr + 2.2) return 'fringe';
    if (Math.abs(x) < 4.5 && z > -4 && z < 5) return 'tee';
    if (z < -14) return 'ob';
    const n = near(x, z);
    if (n.s >= len - .5) return dg < D.gr + 18 ? 'rough' : dg < D.gr + 40 ? 'deep' : 'ob';
    if (n.ad < D.fw / 2 && n.s > (D.fs || .05) * len) return 'fairway';
    if (n.ad < D.fw / 2 + 16) return 'rough';
    if (n.ad < D.fw / 2 + 42) return 'deep';
    return 'ob';
  };
  // les arbres : le long du trou, dans le rough profond (jamais sur le jeu)
  const rr = mulberry(i * 7919 + 13), trees = [], dens = D.trees || 1;
  for (let s = 12; s < len + 30; s += 7.5) for (const side of [-1, 1]) {
    if (rr() > .62 * dens) continue;
    const p = at(Math.min(s, len)), off = side * (D.fw / 2 + (dens > 1 && side > 0 ? 4 : 9) + rr() * 26), jz = (rr() - .5) * 6, x = p.x + p.tz * off + p.tx * jz, z = p.z - p.tx * off + p.tz * jz + (s > len ? s - len : 0);
    const sf = surf(x, z); if (sf !== 'deep' && sf !== 'ob' && !(sf === 'rough' && rr() < .15)) continue;
    trees.push({x, z, h: 7 + rr() * 6, r: 2.3 + rr() * 1.9, pine: rr() < .3});
  }
  for (let k = 0; k < 10; k++) { const a = Math.PI * (.15 + .7 * k / 9) + Math.PI, d = D.gr + 24 + rr() * 16, x = G[0] + Math.cos(a) * d * 1.2, z = G[1] - Math.sin(a) * d; if (surf(x, z) === 'deep' || surf(x, z) === 'ob') trees.push({x, z, h: 8 + rr() * 5, r: 2.6 + rr() * 1.6, pine: rr() < .3}); }
  let xmin = -40, xmax = 40, zmin = -30, zmax = G[1] + 60;
  for (const p of P) { xmin = Math.min(xmin, p[0] - D.fw / 2 - 58); xmax = Math.max(xmax, p[0] + D.fw / 2 + 58); }
  const geo = {i, D, G, C, P, S, len, at, near, surf, sand, pond, band, bandS, bandW, wig, cup: cupP, trees, ext: [xmin, xmax, zmin, zmax], inE};
  if (GF_GEO.size > 40) GF_GEO.clear(); GF_GEO.set(key, geo);
  return geo;
}
// ---------- le dessin du parcours vu de dessus (la texture du sol en 3D, et la carte)
function gfPaint(geo, maxPx = 2048) {
  if (geo.tex && geo.tex.width >= Math.min(maxPx, 2048) * .5) return geo.tex;
  const D = geo.D, [x0, x1, z0, z1] = geo.ext, ex = x1 - x0, ez = z1 - z0, k = maxPx / Math.max(ex, ez), W = Math.round(ex * k), H = Math.round(ez * k);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const X = x => (x - x0) * k, Z = z => (z1 - z) * k, rnd = mulberry(geo.i * 31 + 7);
  const poly = (s0, s1, off = 0) => { g.beginPath(); for (let s = s0, f = true; s <= s1 + .01; s += 2) { const p = geo.at(Math.min(s, s1)); const x = p.x + p.tz * off, z = p.z - p.tx * off; if (f) { g.moveTo(X(x), Z(z)); f = false; } else g.lineTo(X(x), Z(z)); } };
  g.fillStyle = '#3a7230'; g.fillRect(0, 0, W, H);                                 // hors limites
  g.lineCap = 'round'; g.lineJoin = 'round';
  poly(-10, geo.len + 8); g.lineWidth = (D.fw + 84) * k; g.strokeStyle = '#3f7a33'; g.stroke();   // le rough profond, sous les arbres
  g.beginPath(); g.arc(X(geo.G[0]), Z(geo.G[1]), (D.gr + 40) * k, 0, 7); g.fillStyle = '#3f7a33'; g.fill();
  poly(-6, geo.len); g.lineWidth = (D.fw + 32) * k; g.strokeStyle = '#5b9a43'; g.stroke();          // le rough
  g.beginPath(); g.arc(X(geo.G[0]), Z(geo.G[1]), (D.gr + 18) * k, 0, 7); g.fillStyle = '#5b9a43'; g.fill();
  for (let i = 0; i < W * H / 260; i++) { g.fillStyle = rnd() < .5 ? 'rgba(20,50,10,.16)' : 'rgba(170,220,120,.08)'; g.fillRect(rnd() * W, rnd() * H, 2, 2); }
  // le fairway et ses bandes de tonte
  { const fc = document.createElement('canvas'); fc.width = W; fc.height = H; const f = fc.getContext('2d');
    for (let z = Math.floor(z0 / 9) * 9; z < z1; z += 9) { f.fillStyle = Math.round(z / 9) % 2 ? '#7ec45a' : '#72b851'; f.fillRect(0, Z(z + 9), W, 9 * k + 1); }
    f.globalCompositeOperation = 'destination-in'; f.lineCap = 'round'; f.lineJoin = 'round';
    f.beginPath(); for (let s = (D.fs || .05) * geo.len, fi = true; s <= geo.len; s += 2) { const p = geo.at(s); if (fi) { f.moveTo(X(p.x), Z(p.z)); fi = false; } else f.lineTo(X(p.x), Z(p.z)); }
    f.lineWidth = D.fw * k; f.strokeStyle = '#000'; f.stroke(); g.drawImage(fc, 0, 0); }
  poly(6, geo.len - D.gr - 4, -(D.fw / 2 + 11)); g.lineWidth = 2.4 * k; g.strokeStyle = '#d6cba8'; g.stroke();   // le chemin des voiturettes
  // le départ
  g.fillStyle = '#93d36a'; g.fillRect(X(-4.5), Z(5), 9 * k, 9 * k); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(X(-4.5), Z(5), 9 * k, 3 * k);
  // l'eau
  const water = path => { g.fillStyle = '#2f6f9a'; path(1.2); g.fill(); g.fillStyle = '#3d93c8'; path(0); g.fill(); g.strokeStyle = 'rgba(255,255,255,.25)'; g.lineWidth = 1.5; path(-1.5); g.stroke(); };
  for (const e of geo.pond) water(m => { g.beginPath(); g.ellipse(X(e.x), Z(e.z), (e.rx + m) * k, (e.rz + m) * k, Math.atan2(e.tx, e.tz), 0, 7); });
  if (geo.band) { const B = geo.band; water(m => { g.beginPath(); const pts = []; for (let d = -D.fw / 2 - 46; d <= D.fw / 2 + 46; d += 3) { const p = geo.at(geo.bandS - geo.wig(d)); pts.push([p.x + p.tz * d, p.z - p.tx * d, p.tx, p.tz]); } pts.forEach(([x, z, tx, tz], i) => { const hw = B.w / 2 + m; i ? g.lineTo(X(x - tx * hw), Z(z - tz * hw)) : g.moveTo(X(x - tx * hw), Z(z - tz * hw)); }); for (let i = pts.length - 1; i >= 0; i--) { const [x, z, tx, tz] = pts[i], hw = B.w / 2 + m; g.lineTo(X(x + tx * hw), Z(z + tz * hw)); } g.closePath(); }); }
  // les bunkers
  for (const e of geo.sand) { g.beginPath(); g.ellipse(X(e.x), Z(e.z), (e.rx + .8) * k, (e.rz + .8) * k, Math.atan2(e.tx, e.tz), 0, 7); g.fillStyle = '#c7b07a'; g.fill(); g.beginPath(); g.ellipse(X(e.x), Z(e.z), e.rx * k, e.rz * k, Math.atan2(e.tx, e.tz), 0, 7); g.fillStyle = '#ead6a0'; g.fill(); }
  // le green
  g.beginPath(); g.arc(X(geo.G[0]), Z(geo.G[1]), (D.gr + 2.2) * k, 0, 7); g.fillStyle = '#6fbe4c'; g.fill();
  g.beginPath(); g.arc(X(geo.G[0]), Z(geo.G[1]), D.gr * k, 0, 7); g.fillStyle = '#8bd862'; g.fill();
  g.save(); g.clip(); for (let z = geo.G[1] - D.gr; z < geo.G[1] + D.gr; z += 4) { g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, Z(z + 2), W, 2 * k); } g.restore();
  g.beginPath(); g.arc(X(geo.cup[0]), Z(geo.cup[1]), Math.max(1.5, .3 * k), 0, 7); g.fillStyle = '#111'; g.fill();
  // les piquets blancs du hors-limites
  for (let s = 0; s < geo.len; s += 14) for (const side of [-1, 1]) { const p = geo.at(s), off = side * (D.fw / 2 + 42), x = p.x + p.tz * off, z = p.z - p.tx * off; g.fillStyle = '#f4f4f4'; g.fillRect(X(x) - 1.5, Z(z) - 1.5, 3, 3); }
  geo.tex = cv; return cv;
}
// ---------- la 3D : un seul contexte WebGL pour tous les golfs
let GF3 = null;
function gf3Kit() {
  if (GF3) return GF3; if (GF3 === false) return null;
  const T = window.B3 && B3.THREE; if (!T || /[?&]no3d\b/.test(location.search)) return null;
  try {
    const r = new T.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
    r.setPixelRatio(1); r.setSize(8, 8, false); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const ctex = (w, h, paint) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
    // le ciel, et l'horizon peint : falaises du Causse, Tours de Saint-Laurent, château de Montal, Castelnau
    const skyT = ctex(16, 256, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3f86cf'); gr.addColorStop(.55, '#9fcdf0'); gr.addColorStop(.62, '#dcefff'); gr.addColorStop(1, '#dcefff'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
    const panoT = ctex(4096, 512, (x, w, h) => {
      const HZ = 430, rnd = mulberry(4242), ridge = (y0, amp, col, f) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, h); for (let px = 0; px <= w; px += 16) x.lineTo(px, y0 - amp * (.5 + .5 * Math.sin(px * f) * Math.cos(px * f * .37 + 1.3))); x.lineTo(w, h); x.fill(); };
      ridge(HZ - 40, 50, 'rgba(120,150,175,.75)', .004);
      // les falaises du Causse (au sud)
      const ctop = px => 300 + 34 * Math.sin(px * .006) + 16 * Math.sin(px * .021 + 2) + 7 * Math.sin(px * .09) + (px < 2050 ? (2050 - px) * .9 : px > 3350 ? (px - 3350) * .9 : 0);
      x.fillStyle = '#b4aa92'; x.beginPath(); x.moveTo(1880, HZ); for (let px = 1880; px <= 3520; px += 10) x.lineTo(px, Math.min(HZ, ctop(px))); x.lineTo(3520, HZ); x.fill();
      for (let k = 0; k < 7; k++) { x.strokeStyle = `rgba(120,108,84,${.25 + rnd() * .2})`; x.lineWidth = 2 + rnd() * 3; x.beginPath(); for (let px = 1880; px <= 3520; px += 12) { const y = ctop(px) + 18 + k * 15 + 4 * Math.sin(px * .03 + k); if (y < HZ - 4) x.lineTo(px, y); else x.moveTo(px, HZ); } x.stroke(); }
      for (let i = 0; i < 260; i++) { const px = 1900 + rnd() * 1600, y = ctop(px) + 10 + rnd() * 90; if (y > HZ - 10) continue; x.fillStyle = `rgba(80,74,60,${.15 + rnd() * .2})`; x.fillRect(px, y, 1.5 + rnd() * 3, 6 + rnd() * 26); }
      for (let i = 0; i < 520; i++) { const px = 1880 + rnd() * 1640, y = ctop(px) + rnd() * 14 - 6; x.fillStyle = ['#5f8545', '#6c8f4c', '#4f763b'][i % 3]; x.beginPath(); x.arc(px, y, 3 + rnd() * 6, 0, 7); x.fill(); }
      ridge(HZ - 6, 26, '#5f8f4a', .006);
      // les Tours de Saint-Laurent sur leur colline
      x.fillStyle = '#6f9a52'; x.beginPath(); x.ellipse(700, HZ, 230, 120, 0, Math.PI, 0); x.fill();
      x.fillStyle = '#d9c9a6'; x.fillRect(672, 262, 26, 64); x.fillRect(716, 280, 30, 46); x.fillRect(650, 300, 120, 30);
      x.fillStyle = '#8a7c63'; for (let i = 0; i < 4; i++) { x.fillRect(672 + i * 7, 256, 4, 6); x.fillRect(716 + i * 8, 274, 4, 6); }
      // le château de Montal, tout près
      x.fillStyle = '#e3d3b0'; x.fillRect(160, 352, 120, 50); x.fillStyle = '#4b555f'; x.beginPath(); x.moveTo(154, 352); x.lineTo(220, 322); x.lineTo(286, 352); x.fill();
      for (const tx of [150, 284]) { x.fillStyle = '#ddc9a2'; x.fillRect(tx - 12, 340, 24, 62); x.fillStyle = '#4b555f'; x.beginPath(); x.moveTo(tx - 15, 340); x.lineTo(tx, 312); x.lineTo(tx + 15, 340); x.fill(); }
      x.fillStyle = '#3a3a3a'; for (let i = 0; i < 4; i++) { x.fillRect(176 + i * 26, 362, 8, 12); x.fillRect(176 + i * 26, 382, 8, 12); }
      // Castelnau, la forteresse rouge sur sa butte
      x.fillStyle = '#6a9150'; x.beginPath(); x.ellipse(1400, HZ, 210, 90, 0, Math.PI, 0); x.fill();
      x.fillStyle = '#b5623c'; x.fillRect(1340, 318, 130, 30); x.fillRect(1386, 286, 28, 34); x.fillRect(1338, 300, 18, 20); x.fillRect(1452, 302, 18, 18);
      x.fillStyle = '#8e4a2c'; for (let i = 0; i < 9; i++) x.fillRect(1340 + i * 15, 312, 7, 6);
      // les bois devant
      for (let px = 0; px < w; px += 7) { x.fillStyle = ['#3f6f33', '#4b7d3a', '#355f2c'][Math.floor(rnd() * 3)]; x.beginPath(); x.arc(px, HZ + 8 - rnd() * 22, 7 + rnd() * 12, 0, 7); x.fill(); }
      x.fillStyle = '#3f7a33'; x.fillRect(0, HZ + 6, w, h - HZ - 6);
    });
    panoT.wrapS = T.RepeatWrapping;
    const glowT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
    const flagT = ctex(128, 80, (x, w, h) => { x.fillStyle = '#e63946'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 44px "Titan One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('M', w / 2, h / 2 + 2); });
    GF3 = {T, r, cw: 8, ch: 8, skyT, panoT, glowT, flagT, ctex};
  } catch (e) { GF3 = false; return null; }
  return GF3;
}
function gf3Golfer(T, col) {                                    // un golfeur tout simple, à la couleur du joueur ; ses bras et son club tournent pour le swing
  const g = new T.Group(), M = c => new T.MeshStandardMaterial({color: c, roughness: .7}), skin = M('#e9b98e'), pants = M('#2b2f3a'), top = M(col), cap = M('#f4f4f4');
  for (const x of [-.13, .13]) { const l = new T.Mesh(new T.CylinderGeometry(.085, .075, .86, 8), pants); l.position.set(x, .43, 0); g.add(l); const s = new T.Mesh(new T.BoxGeometry(.13, .07, .26), M('#f4f4f4')); s.position.set(x, .035, .04); g.add(s); }
  const body = new T.Mesh(new T.CylinderGeometry(.2, .17, .62, 10), top); body.position.y = 1.17; body.rotation.x = .28; g.add(body);
  const head = new T.Mesh(new T.SphereGeometry(.14, 14, 10), skin); head.position.set(0, 1.6, .14); g.add(head);
  const hat = new T.Mesh(new T.CylinderGeometry(.15, .15, .08, 12), cap); hat.position.set(0, 1.71, .14); g.add(hat);
  const brim = new T.Mesh(new T.BoxGeometry(.24, .02, .14), cap); brim.position.set(0, 1.68, .27); g.add(brim);
  const arms = new T.Group(); arms.position.set(0, 1.36, .16); g.add(arms);
  for (const x of [-.09, .09]) { const a = new T.Mesh(new T.CylinderGeometry(.045, .04, .62, 6), top); a.position.set(x, -.27, .14); a.rotation.x = -.45; arms.add(a); }
  const hand = new T.Mesh(new T.SphereGeometry(.055, 8, 6), skin); hand.position.set(0, -.55, .27); arms.add(hand);
  const shaft = new T.Mesh(new T.CylinderGeometry(.012, .012, 1, 6), M('#9aa0a8')); shaft.position.set(0, -1.02, .44); shaft.rotation.x = -.36; arms.add(shaft);
  const head2 = new T.Mesh(new T.BoxGeometry(.11, .05, .07), M('#5a6068')); head2.position.set(0, -1.48, .6); arms.add(head2);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData.arms = arms;
  return g;
}
function gf3Hole(K, geo, col) {
  const {T} = K, D = geo.D, sc = new T.Scene(), dispose = [];
  const keep = o => { dispose.push(o); return o; };
  sc.background = new T.Color('#9fcdf0'); sc.fog = new T.Fog('#b9d4c4', 240, 2400);
  const cam = new T.PerspectiveCamera(50, 1, .05, 3000);
  sc.add(new T.HemisphereLight('#dcefff', '#4b6b30', .85));
  const sun = new T.DirectionalLight('#fff1d6', 2.4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  const sh = sun.shadow.camera; sh.left = -55; sh.right = 55; sh.top = 55; sh.bottom = -55; sh.near = 1; sh.far = 400; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02;
  sc.add(sun, sun.target);
  const sky = new T.Mesh(keep(new T.SphereGeometry(2400, 24, 12)), keep(new T.MeshBasicMaterial({map: K.skyT, side: T.BackSide, fog: false, depthWrite: false})));
  sc.add(sky);
  const pano = new T.Mesh(keep(new T.CylinderGeometry(1500, 1500, 420, 64, 1, true)), keep(new T.MeshBasicMaterial({map: K.panoT, side: T.BackSide, transparent: true, fog: false, depthWrite: false})));
  pano.position.y = 150; pano.rotation.y = -D.hd * Math.PI / 180; sc.add(pano);
  // le sol : le parcours peint, posé sur une grande pelouse
  const [x0, x1, z0, z1] = geo.ext, cv = gfPaint(geo, 2048), tex = keep(new T.CanvasTexture(cv)); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const big = new T.Mesh(keep(new T.PlaneGeometry(5000, 5000)), keep(new T.MeshStandardMaterial({color: '#3a7230', roughness: 1}))); big.rotation.x = -Math.PI / 2; big.position.y = -.05; big.receiveShadow = true; sc.add(big);
  const ground = new T.Mesh(keep(new T.PlaneGeometry(x1 - x0, z1 - z0)), keep(new T.MeshStandardMaterial({map: tex, roughness: .95}))); ground.rotation.x = -Math.PI / 2; ground.position.set((x0 + x1) / 2, 0, -(z0 + z1) / 2); ground.receiveShadow = true; sc.add(ground);
  // le green, en plus fin (pour le putt)
  const gT = K.ctex(512, 512, (x, w) => { x.fillStyle = '#6fbe4c'; x.fillRect(0, 0, w, w); const R = w / 2 * D.gr / (D.gr + 2.4); x.save(); x.beginPath(); x.arc(w / 2, w / 2, R, 0, 7); x.clip(); for (let i = 0; i < 14; i++) { x.fillStyle = i % 2 ? '#8ad762' : '#82cf5b'; x.fillRect(0, i * w / 14, w, w / 14 + 1); } const rn = mulberry(9); for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(255,255,255,${rn() * .05})`; x.fillRect(rn() * w, rn() * w, 1, 1); } x.restore(); });
  keep(gT); const green = new T.Mesh(keep(new T.CircleGeometry(D.gr + 2.4, 64)), keep(new T.MeshStandardMaterial({map: gT, roughness: .85, polygonOffset: true, polygonOffsetFactor: -2})));
  green.rotation.x = -Math.PI / 2; green.position.set(geo.G[0], .015, -geo.G[1]); green.receiveShadow = true; sc.add(green);
  const cup = new T.Mesh(keep(new T.CircleGeometry(.11, 20)), keep(new T.MeshBasicMaterial({color: '#0b0b0b', polygonOffset: true, polygonOffsetFactor: -4}))); cup.rotation.x = -Math.PI / 2; cup.position.set(geo.cup[0], .02, -geo.cup[1]); sc.add(cup);
  const pole = new T.Mesh(keep(new T.CylinderGeometry(.022, .022, 2.4, 6)), keep(new T.MeshStandardMaterial({color: '#f6f6f6', roughness: .4}))); pole.position.set(geo.cup[0], 1.2, -geo.cup[1]); pole.castShadow = true; sc.add(pole);
  const clothG = keep(new T.PlaneGeometry(.75, .46, 8, 3)), cloth = new T.Mesh(clothG, keep(new T.MeshStandardMaterial({map: K.flagT, side: T.DoubleSide, roughness: .8}))); cloth.position.set(geo.cup[0] + .38, 2.15, -geo.cup[1]); cloth.castShadow = true; sc.add(cloth);
  const clothP = clothG.attributes.position.array.slice();
  // l'eau (un peu brillante, au-dessus du dessin)
  const wM = keep(new T.MeshStandardMaterial({color: '#4aa6dc', roughness: .06, metalness: .15, transparent: true, opacity: .55, polygonOffset: true, polygonOffsetFactor: -3}));
  for (const e of geo.pond) { const m = new T.Mesh(keep(new T.CircleGeometry(1, 48)), wM); m.rotation.x = -Math.PI / 2; m.scale.set(e.rx, e.rz, 1); m.position.set(e.x, .03, -e.z); m.rotation.z = Math.atan2(e.tx, e.tz); sc.add(m); }
  if (geo.band) { const pts = []; for (let d = -D.fw / 2 - 46; d <= D.fw / 2 + 46; d += 3) { const p = geo.at(geo.bandS - geo.wig(d)); pts.push([p.x + p.tz * d, p.z - p.tx * d, p.tx, p.tz]); }
    const P = [], I = []; pts.forEach(([x, z, tx, tz], i) => { const hw = geo.band.w / 2; P.push(x - tx * hw, .03, -(z - tz * hw), x + tx * hw, .03, -(z + tz * hw)); if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); });
    const bg = keep(new T.BufferGeometry()); bg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); bg.setIndex(I); bg.computeVertexNormals(); sc.add(new T.Mesh(bg, wM)); }
  // les arbres (en instances : troncs, feuillages ronds, pins)
  const oaks = geo.trees.filter(t => !t.pine), pines = geo.trees.filter(t => t.pine), Mx = new T.Matrix4(), Qn = new T.Quaternion(), V = new T.Vector3(), S3 = new T.Vector3();
  const trunk = new T.InstancedMesh(keep(new T.CylinderGeometry(.22, .34, 1, 6)), keep(new T.MeshStandardMaterial({color: '#6b4a2f', roughness: .9})), geo.trees.length);
  geo.trees.forEach((t, i) => { Mx.compose(V.set(t.x, t.h * .3, -t.z), Qn.identity(), S3.set(1, t.h * .6, 1)); trunk.setMatrixAt(i, Mx); }); trunk.castShadow = true; sc.add(trunk);
  const crowns = new T.InstancedMesh(keep(new T.IcosahedronGeometry(1, 1)), keep(new T.MeshStandardMaterial({color: '#ffffff', roughness: .9, flatShading: true})), Math.max(1, oaks.length));
  const C3 = new T.Color(), tcol = ['#4f8a3a', '#3f7a32', '#5c9a45', '#477f36'];
  oaks.forEach((t, i) => { Mx.compose(V.set(t.x, t.h * .68, -t.z), Qn.setFromAxisAngle(new T.Vector3(0, 1, 0), i), S3.set(t.r, t.r * 1.05, t.r)); crowns.setMatrixAt(i, Mx); crowns.setColorAt(i, C3.set(tcol[i % 4])); });
  crowns.count = oaks.length; crowns.castShadow = true; sc.add(crowns);
  const cones = new T.InstancedMesh(keep(new T.ConeGeometry(1, 1, 8)), keep(new T.MeshStandardMaterial({color: '#2f5f2a', roughness: .9, flatShading: true})), Math.max(1, pines.length));
  pines.forEach((t, i) => { Mx.compose(V.set(t.x, t.h * .62, -t.z), Qn.identity(), S3.set(t.r * .85, t.h * .8, t.r * .85)); cones.setMatrixAt(i, Mx); }); cones.count = pines.length; cones.castShadow = true; sc.add(cones);
  // les marques de départ
  for (const [x, c] of [[-3, '#2f62d0'], [3, '#f4d03f']]) { const m = new T.Mesh(keep(new T.SphereGeometry(.16, 10, 8)), keep(new T.MeshStandardMaterial({color: c, roughness: .4}))); m.position.set(x, .16, -1); m.castShadow = true; sc.add(m); }
  // le château de Montal, derrière le green (trous 1 et 9)
  if (D.chateau) {
    const at = geo.at(geo.len), cx = geo.G[0] + at.tx * 135, cz = geo.G[1] + at.tz * 135, grp = new T.Group(), stone = keep(new T.MeshStandardMaterial({color: '#e6d6b3', roughness: .9, flatShading: true})), slate = keep(new T.MeshStandardMaterial({color: '#4b555f', roughness: .7, flatShading: true})), dark = keep(new T.MeshStandardMaterial({color: '#2c2a28', roughness: .8}));
    const add = (geo3, m, x, y, z, ry = 0) => { const o = new T.Mesh(keep(geo3), m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = true; o.receiveShadow = true; grp.add(o); return o; };
    add(new T.BoxGeometry(32, 14, 12), stone, 0, 7, 0); add(new T.BoxGeometry(12, 12, 26), stone, -16, 6, 7);
    const roof = add(new T.ConeGeometry(18, 9, 4, 1), slate, 0, 18.5, 0, Math.PI / 4); roof.scale.set(1.25, 1, .5);
    for (const x of [-21, 17]) { add(new T.CylinderGeometry(4.2, 4.2, 20, 14), stone, x, 10, 4); add(new T.ConeGeometry(5, 9, 14), slate, x, 24.5, 4); }
    for (let i = 0; i < 5; i++) for (const y of [4, 9.5]) add(new T.BoxGeometry(1.8, 2.6, .4), dark, -10 + i * 5, y, -6.1);
    grp.position.set(cx, 0, -cz); grp.rotation.y = Math.atan2(-at.tx, -at.tz) + Math.PI; grp.scale.setScalar(.62); sc.add(grp);
  }
  // la balle, son halo (pour la retrouver de loin), la cible et les pointillés
  const ball = new T.Mesh(keep(new T.SphereGeometry(1, 18, 12)), keep(new T.MeshStandardMaterial({color: '#ffffff', roughness: .35, emissive: '#333333'}))); ball.castShadow = true; sc.add(ball);
  const halo = new T.Sprite(keep(new T.SpriteMaterial({map: K.glowT, color: '#fff7c8', transparent: true, depthWrite: false, depthTest: false, opacity: .9}))); halo.renderOrder = 9; sc.add(halo);
  const ring = new T.Mesh(keep(new T.RingGeometry(.82, 1, 40)), keep(new T.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .85, depthWrite: false, side: T.DoubleSide}))); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 6; sc.add(ring);
  const dotM = keep(new T.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .8, depthWrite: false})), dotG = keep(new T.SphereGeometry(1, 8, 6)), dots = [];
  for (let i = 0; i < 26; i++) { const d = new T.Mesh(dotG, dotM); d.renderOrder = 7; sc.add(d); dots.push(d); }
  const golfer = gf3Golfer(T, col); sc.add(golfer); golfer.traverse(m => { if (m.isMesh) { dispose.push(m.geometry); dispose.push(m.material); } });
  return {sc, cam, sun, ball, halo, ring, dots, golfer, cloth, clothG, clothP, pano, i: geo.i, cp: new T.Vector3(0, 30, 40), ct: new T.Vector3(0, 0, -60), fov: 50,
    dispose() { for (const o of dispose) { try { o.dispose(); } catch (e) { /* rien */ } } }};
}
function gf3Draw(K, V, g, W, H) {
  const k = Math.min(2, (g.getTransform ? g.getTransform().a : 1) || 1); let w = Math.round(W * k), h = Math.round(H * k);
  const s = Math.sqrt(1.3e6 / (w * h)); if (s < 1) { w = Math.round(w * s); h = Math.round(h * s); }
  if (w > K.cw || h > K.ch) { K.cw = Math.max(K.cw, w); K.ch = Math.max(K.ch, h); K.r.setSize(K.cw, K.ch, false); }
  V.cam.aspect = w / h; V.cam.updateProjectionMatrix();
  K.r.setViewport(0, 0, w, h); K.r.setScissor(0, 0, w, h); K.r.setScissorTest(true);
  K.r.render(V.sc, V.cam);
  g.drawImage(K.r.domElement, 0, K.ch - h, w, h, 0, 0, W, H);
}
// ---------- un coup : la trajectoire (vol puis roulé), image par image à 60 i/s, et ce qui arrive à la fin
function gfShot(geo, from, th, club, power, acc, lie, wind, rnd) {
  const D = geo.D, dir = [Math.sin(th), Math.cos(th)], right = [Math.cos(th), -Math.sin(th)], pts = [];
  const res = {pts, rest: null, pen: 0, holed: false, msg: '', back: null};
  const rollFrom = (p, v, maxT, ptsOut) => {                       // le roulé, avec le freinage du terrain, la pente du green et le trou
    const vel = [...v]; let x = p[0], z = p[1];
    for (let i = 0; i < maxT * 240; i++) {
      const sf = geo.surf(x, z), sp = Math.hypot(vel[0], vel[1]), dec = GF_DEC[sf] || 4;
      if (sf === 'water') { res.pen = 1; res.msg = 'water'; break; }
      if (sf === 'ob') { res.pen = 1; res.msg = 'ob'; break; }
      if (sf === 'sand' && sp > 0) { vel[0] = vel[1] = 0; break; }
      if (sf === 'green') { vel[0] += D.sl[0] * 1.2 / 240; vel[1] += D.sl[1] * 1.2 / 240; }
      const dc = Math.hypot(x - geo.cup[0], z - geo.cup[1]);
      if (dc < .1) { if (sp < 1.45) { x = geo.cup[0]; z = geo.cup[1]; res.holed = true; break; } const a = (rnd() - .5) * 1.2, c = Math.cos(a), s = Math.sin(a); const nx = vel[0] * c - vel[1] * s, nz = vel[0] * s + vel[1] * c; vel[0] = nx * .6; vel[1] = nz * .6; }
      const ns = Math.max(0, sp - dec / 240); if (sp > 0) { vel[0] *= ns / sp; vel[1] *= ns / sp; }
      if (ns < .03 && (sf !== 'green' || Math.hypot(D.sl[0], D.sl[1]) < .3)) { vel[0] = vel[1] = 0; break; }
      x += vel[0] / 240; z += vel[1] / 240; if (i % 4 === 0) ptsOut.push([x, z, 0]);
    }
    ptsOut.push([x, z, 0]); return [x, z];
  };
  if (club.putt) {
    const v0 = Math.sqrt(2 * GF_DEC.green * Math.max(.05, power) * GF_PUTT);
    pts.push([from[0], from[1], 0]); res.rest = rollFrom(from, [dir[0] * v0, dir[1] * v0], 14, pts);
  } else {
    const lf = (GF_LIE[lie] || 1) * (club.n === 'Sand' && lie === 'sand' ? 1.85 : 1) * (club.n === 'Driver' && lie !== 'tee' ? .9 : 1);
    const err = acc + (lie === 'rough' ? (rnd() - .5) * .05 : lie === 'deep' ? (rnd() - .5) * .12 : lie === 'sand' ? (rnd() - .5) * .07 : 0);
    let Dc = Math.max(1, power * club.c * Math.min(1.2, lf));
    const T = 1.2 + Dc / 105, wa = wind[0] * dir[0] + wind[1] * dir[1];
    Dc = Math.max(1, Dc + wa * T * .55);
    const lat = err * Dc * 1.1, drift = [wind[0] * T * .5 - dir[0] * wa * T * .5, wind[1] * T * .5 - dir[1] * wa * T * .5], apex = Math.max(2, Dc * club.h);
    const P = k => [from[0] + dir[0] * Dc * k + right[0] * lat * k * k + drift[0] * k, from[1] + dir[1] * Dc * k + right[1] * lat * k * k + drift[1] * k, 4 * apex * k * (1 - k)];
    const n = Math.max(2, Math.round(T * 60)); let hit = null;
    for (let i = 0; i <= n; i++) {
      const p = P(i / n); pts.push(p);
      if (!hit && p[2] < 13) for (const t of geo.trees) { const dx = p[0] - t.x, dz = p[1] - t.z; if (dx * dx + dz * dz < t.r * t.r * .8 && p[2] > t.h * .35 && p[2] < t.h * 1.05) { hit = p; break; } }
      if (hit) break;
    }
    if (hit) {                                                    // dans les branches : la balle retombe au pied de l'arbre
      res.msg = 'tree'; const y0 = hit[2]; for (let i = 1; i <= 30; i++) pts.push([hit[0] - dir[0] * i * .06, hit[1] - dir[1] * i * .06, Math.max(0, y0 * (1 - i / 30) ** 2)]);
      const last = pts[pts.length - 1]; res.rest = [last[0], last[1]];
      const sf = geo.surf(last[0], last[1]); if (sf === 'water' || sf === 'ob') { res.pen = 1; res.msg = sf; }
    } else {
      const L = P(1), sf = geo.surf(L[0], L[1]);
      if (sf === 'water' || sf === 'ob') { res.pen = 1; res.msg = sf; res.rest = [L[0], L[1]]; }
      else {
        const rm = {tee: 1, fairway: 1, fringe: .7, green: .55, rough: .25, deep: .1, sand: 0}[sf] || .5, R = Dc * club.r * rm * (.85 + power * .3);
        const vd = [dir[0] * Dc + right[0] * lat * 2 + drift[0], dir[1] * Dc + right[1] * lat * 2 + drift[1]], vl = Math.hypot(vd[0], vd[1]) || 1, v0 = Math.sqrt(2 * (GF_DEC[sf] || 3.2) * Math.max(0, R));
        for (let i = 1; i <= 10; i++) pts.push([L[0] + vd[0] / vl * R * .06 * i / 10, L[1] + vd[1] / vl * R * .06 * i / 10, Math.max(0, apex * .05 * Math.sin(i / 10 * Math.PI))]);
        const p1 = pts[pts.length - 1];
        res.rest = R > .2 ? rollFrom([p1[0], p1[1]], [vd[0] / vl * v0 * .94, vd[1] / vl * v0 * .94], 10, pts) : [p1[0], p1[1]];
      }
    }
  }
  if (res.pen) {                                                  // dans l'eau : on rejoue au bord ; hors limites : on rejoue du même endroit
    if (res.msg === 'water') { let [x, z] = res.rest; const bx = from[0] - x, bz = from[1] - z, bl = Math.hypot(bx, bz) || 1; for (let i = 0; i < 200 && geo.surf(x, z) === 'water'; i++) { x += bx / bl; z += bz / bl; } res.back = [x + bx / bl * 2, z + bz / bl * 2]; }
    else res.back = [...from];
  }
  return res;
}
// le club conseillé, et où viser par défaut (le drapeau s'il est à portée, sinon le fairway à la bonne distance)
function gfAuto(geo, ball, lie) {
  const d = Math.hypot(geo.cup[0] - ball[0], geo.cup[1] - ball[1]);
  if (lie === 'green' || ((lie === 'fringe' || lie === 'fairway') && d < 16)) return {ci: 7, th: Math.atan2(geo.cup[0] - ball[0], geo.cup[1] - ball[1])};
  const lf = GF_LIE[lie] || 1; let ci = lie === 'tee' ? 0 : 1;
  for (let k = 6; k >= 0; k--) { if (k === 0 && lie !== 'tee') continue; if (lie === 'sand' && k < 5) { ci = 5; break; } const c = GF_CLUBS[k].c * lf * (k === 6 && lie === 'sand' ? 1.85 : 1); if (c >= d * .97) { ci = k; break; } }
  if (lie === 'sand' && d < 60) ci = 6;
  const reach = GF_CLUBS[ci].c * lf * (ci === 6 && lie === 'sand' ? 1.85 : 1) * .95;
  let tx = geo.cup[0], tz = geo.cup[1];
  if (d > reach) { const n = geo.near(ball[0], ball[1]); let best = null; for (let s = n.s; s <= geo.len; s += 2) { const p = geo.at(s), dd = Math.hypot(p.x - ball[0], p.z - ball[1]); if (dd >= reach) { best = p; break; } } if (best) { tx = best.x; tz = best.z; } }
  return {ci, th: Math.atan2(tx - ball[0], tz - ball[1])};
}
// les coups d'un bot qui fait pile n au trou (des arcs simples, sans la physique)
function gfBotHole(geo, n, r) {
  const D = geo.D, cup = geo.cup, shots = [], m0 = D.par - 2;
  let p = n === 1 ? 0 : n <= m0 ? 0 : Math.min(n - 1, n - m0 >= 2 ? (n >= D.par + 2 && r() < .35 ? 3 : 2) : 1);
  const f = n - p, pos = [];
  const greenPt = dd => { const a = r() * Math.PI * 2, d = Math.min(D.gr * .85, dd); let x = cup[0] + Math.cos(a) * d, z = cup[1] + Math.sin(a) * d; if (Math.hypot(x - geo.G[0], z - geo.G[1]) > D.gr * .9) { x = cup[0] + (geo.G[0] - cup[0]) * .5; z = cup[1] + (geo.G[1] - cup[1]) * .5; } return [x, z]; };
  const bad = Math.max(0, f - Math.max(1, m0));
  for (let j = 1; j <= f; j++) {
    if (j === f) { pos.push(p === 0 ? [...cup] : greenPt(p >= 2 ? 6 + r() * 8 : 1 + r() * 3)); break; }
    const fr = Math.min(.93, j / f * (.92 + r() * .06)), pt = geo.at(fr * geo.len), isBad = j <= bad && r() < .7, off = isBad ? (r() < .5 ? -1 : 1) * (D.fw / 2 + 3 + r() * 9) : (r() - .5) * D.fw * .55;
    pos.push([pt.x + pt.tz * off, pt.z - pt.tx * off]);
  }
  if (p >= 2) { const last = pos[pos.length - 1]; for (let q = 1; q < p; q++) { const k = q === p - 1 ? (.04 + r() * .1) : .35; pos.push([cup[0] + (last[0] - cup[0]) * k * (1 + r() * .2), cup[1] + (last[1] - cup[1]) * k]); } }
  if (p >= 1) pos.push([...cup]);
  let from = [0, 0];
  pos.forEach((to, i) => { const dd = Math.hypot(to[0] - from[0], to[1] - from[1]), putt = geo.surf(from[0], from[1]) === 'green' && i >= f; shots.push({from, to, putt, holed: i === pos.length - 1, T: putt ? .5 + dd / 6 : .7 + dd / 150, apex: putt ? 0 : Math.max(2, dd * .16), wait: .5 + r() * .35}); from = to; });
  return shots;
}
function golfScene(cfg, q) {
  const PL = gfPlan(cfg), geos = PL.map(h => gfGeo(h.i, h.cup)), parTot = PL.reduce((a, h) => a + GF_HOLES[h.i].par, 0);
  let W, H, S, fx, ban, K = null, V = null, plan = null, this_ = null; const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const btn = () => ({x: W * .5, y: H * .875, r: Math.min(W * .14, H * .075)}), inBtn = (x, y) => { const b = btn(); return Math.hypot(x - b.x, y - b.y) < b.r * 1.25; };
  const clubBox = () => [W * .04, H * .175, W * .46, H * .052], inClub = (x, y) => { const [bx, by, bw, bh] = clubBox(); return x > bx && x < bx + bw && y > by - 4 && y < by + bh + 4; };
  const geo = () => geos[Math.min(S.hi, GF_N - 1)], hole = () => GF_HOLES[PL[Math.min(S.hi, GF_N - 1)].i], wind = () => PL[Math.min(S.hi, GF_N - 1)].wind;
  const club = () => GF_CLUBS[S.ci];
  const loud = () => !this_._ghost && !this_.mode;
  function startHole(t) {
    S.ball = [0, 0]; S.lie = 'tee'; S.strokes = 0; S.ph = 'intro'; S.phT = t; S.pts = null; S.msg = ''; S.bi = 0;
    const a = gfAuto(geo(), S.ball, 'tee'); S.ci = a.ci; S.aim = a.th;
    if (loud()) { const D = hole(); ban.show(`Trou n° ${PL[S.hi].i + 1} · Par ${D.par}`, MGOLD, `« ${D.name} » · ${D.L} m`, 2); L.snd('whistle'); }
  }
  function toAim(t) { const a = gfAuto(geo(), S.ball, S.lie); S.ci = a.ci; S.aim = a.th; S.ph = 'aim'; S.phT = t; S.gauge = 0; }
  function shoot(t, power, acc) {
    S.strokes++; this_.urgent = true; S.power = power; S.acc = acc;
    const rnd = mulberry(((cfg.seed >>> 0) + S.hi * 977 + S.strokes * 131 + Math.round(power * 1000)) >>> 0);
    const r = gfShot(geo(), S.ball, S.aim, club(), power, acc, S.lie, wind(), rnd);
    S.shot = r; S.pts = r.pts; S.mvT = t; S.ph = 'move'; S.swingT = t;
    if (loud()) L.snd(club().putt ? 'tok' : 'swish');
  }
  function endShot(t) {
    const r = S.shot, D = hole();
    if (r.holed) {
      S.ball = [...geo().cup]; S.ph = 'holed'; S.phT = t; const d = S.strokes - D.par;
      if (loud()) { ban.show(S.strokes === 1 ? 'TROU EN UN !' : gfTerm(d), d < 0 ? MGOOD : d === 0 ? '#fff' : MBAD, `${S.strokes} coup${S.strokes > 1 ? 's' : ''}`, 2); L.snd(d <= 0 ? 'cheer' : 'ding'); if (d <= 0) L.snd('fanfare'); }
      return;
    }
    if (r.pen) { S.strokes++; S.ball = r.back; S.lie = geo().surf(S.ball[0], S.ball[1]); if (loud()) { ban.show(r.msg === 'water' ? 'Plouf !' : 'Hors limites !', MBAD, '+1 coup de pénalité', 1.5); L.snd(r.msg === 'water' ? 'splash' : 'buzz'); } }
    else { S.ball = [...r.rest]; S.lie = geo().surf(S.ball[0], S.ball[1]); if (loud()) { const m = r.msg === 'tree' ? 'Dans les arbres !' : S.lie === 'sand' ? 'Bunker…' : S.lie === 'green' ? (club().putt ? '' : 'Sur le green !') : S.lie === 'fairway' ? 'Fairway' : S.lie === 'rough' ? 'Rough' : S.lie === 'deep' ? 'Sous les arbres' : ''; if (m) popTxt(W / 2, H * .3, m, S.lie === 'green' || S.lie === 'fairway' ? MGOOD : '#ffd2a0'); } }
    if (S.strokes >= D.par + GF_CAP) { S.ph = 'holed'; S.phT = t; S.picked = true; S.strokes = D.par + GF_CAP; if (loud()) ban.show('Balle ramassée', MBAD, `${S.strokes} coups`, 1.6); return; }
    S.ph = 'rest'; S.phT = t;
  }
  function nextHole(t) { S.card.push(S.strokes); S.picked = false; S.hi++; if (S.hi >= GF_N) { S.ph = 'end'; S.phT = t; if (loud()) L.snd('fanfare'); } else startHole(t); }
  const total = () => S.card.reduce((a, b) => a + b, 0);
  const value = () => { if (S.card.length >= GF_N) return total(); let v = total(); for (let k = S.card.length; k < GF_N; k++) v += GF_HOLES[PL[k].i].par + GF_CAP; return v; };
  return {
    dur: 420, hint: 'Glisse pour viser · maintiens le bouton, lâche pour la puissance, retouche sur la ligne',
    init(w, h) { W = w; H = h; this_ = this; S = {hi: 0, card: [], ci: 0, aim: 0, gauge: 0, ph: 'intro', phT: 0, ball: [0, 0], lie: 'tee', strokes: 0, drag: null, swingT: -9}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; startHole(0); },
    down(x, y, t) {
      if (this.mode) return;
      if (S.ph === 'intro' && t - S.phT > .4) { toAim(t); return; }
      if (S.ph === 'aim') { if (inBtn(x, y)) { S.ph = 'power'; S.phT = t; S.gauge = 0; L.snd('tick'); return; } if (inClub(x, y)) { const n = club().putt ? 0 : (S.ci + 1) % 8; S.ci = n; L.snd('tok'); return; } S.drag = {x0: x, a0: S.aim}; return; }
      if (S.ph === 'acc') { const e = Math.max(-.25, Math.min(.25, S.needle)); shoot(t, S.pw, Math.abs(e) < .025 ? 0 : e); if (loud() && Math.abs(e) < .025) popTxt(W / 2, H * .62, 'Parfait !', MGOLD); return; }
      if ((S.ph === 'holed' && t - S.phT > .8) || (S.ph === 'rest' && t - S.phT > .3)) S.phT = -99;
    },
    move(x, y) { if (this.mode || !S.drag) return; S.aim = S.drag.a0 + (x - S.drag.x0) / W * (club().putt ? .55 : 1.25); },
    up(x, y, t) {
      if (this.mode) return; S.drag = null;
      if (S.ph === 'power') { const p = Math.max(.03, S.gauge); if (club().putt) shoot(t, p, 0); else { S.pw = p; S.ph = 'acc'; S.phT = t; S.needle = p; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) {                          // le bot : ses coups prévus, joués comme des arcs
        if (S.ph === 'intro' && t - S.phT > 1.4) { S.ph = 'aim'; S.phT = t; S.bi = 0; }
        const shots = plan.holes[S.hi];
        if (S.ph === 'aim' && shots && S.bi < shots.length) { const sh = shots[S.bi]; S.ci = sh.putt ? 7 : gfAuto(geo(), S.ball, S.lie).ci; S.aim = Math.atan2(sh.to[0] - sh.from[0], sh.to[1] - sh.from[1]); }
        if (S.ph === 'aim' && shots && t - S.phT > shots[S.bi].wait) { const sh = shots[S.bi]; S.strokes++; S.aim = Math.atan2(sh.to[0] - sh.from[0], sh.to[1] - sh.from[1]); S.ph = 'move'; S.mvT = t; S.swingT = t; S.botShot = sh; }
        if (S.ph === 'move' && S.botShot && t - S.mvT >= S.botShot.T) { const sh = S.botShot; S.ball = [...sh.to]; S.botShot = null; S.bi++; if (sh.holed) { S.ph = 'holed'; S.phT = t; } else { S.lie = geo().surf(S.ball[0], S.ball[1]); S.ph = 'aim'; S.phT = t; } }
        if (S.ph === 'holed' && t - S.phT > 1) nextHole(t);
        if (S.ph === 'end' && t - S.phT > 1) this.over = true;
        return;
      }
      if (S.ph === 'intro' && t - S.phT > 3) toAim(t);
      if (S.ph === 'power') { const u = (t - S.phT) / 1.05; S.gauge = u < 1 ? u : Math.max(0, 2 - u); if (u >= 2) { S.gauge = .05; this.up(0, 0, t); } }
      if (S.ph === 'acc') { S.needle = S.pw - (t - S.phT) * 1.7; if (S.needle < -.25) shoot(t, S.pw, -.25); }
      if (S.ph === 'move' && S.pts && (t - S.mvT) * 60 >= S.pts.length - 1) endShot(t);
      if (S.ph === 'rest' && (t - S.phT > 1.1 || S.phT < 0)) toAim(t);
      if (S.ph === 'holed' && (t - S.phT > 2.6 || S.phT < 0)) nextHole(t);
      if (S.ph === 'end' && t - S.phT > 3.2) this.over = true;
    },
    ballPos(t) {                                                 // où est la balle à l'écran (en vol, au roulé, ou posée)
      if (S.ph === 'move' && S.botShot) { const sh = S.botShot, k = clamp01((t - S.mvT) / sh.T), e = sh.putt ? 1 - (1 - k) * (1 - k) : k; return [lerp(sh.from[0], sh.to[0], e), lerp(sh.from[1], sh.to[1], e), 4 * sh.apex * k * (1 - k)]; }
      if (S.ph === 'move' && S.pts) { const f = Math.min(S.pts.length - 1, (t - S.mvT) * 60), i = Math.floor(f), a = S.pts[i], b = S.pts[Math.min(i + 1, S.pts.length - 1)], u = f - i; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
      return [S.ball[0], S.ball[1], 0];
    },
    draw(g, t) {
      const dt = 1 / 60, G = geo(), D = hole(), bp = this.ballPos(t);
      if (!K && K !== false) K = gf3Kit() || false;
      if (K) {
        try {
          if (!V || V.i !== G.i || V.gi !== S.hi) { if (V) V.dispose(); V = gf3Hole(K, G, mcol); V.gi = S.hi; V.snap = true; }
          this.draw3(t, G, D, bp); gf3Draw(K, V, g, W, H);
        } catch (e) { console.warn('golf 3D', e); K = false; V = null; }
      }
      if (!K) this.draw2(g, t, G, D, bp);
      this.hud(g, t, G, D, bp);
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .085); drawPops(g, dt);
    },
    draw3(t, G, D, bp) {
      const dt = V.lt === undefined ? 1 / 60 : Math.max(0, Math.min(.6, t - V.lt)); V.lt = t;
      const T = K.T, th = S.aim, dir = new T.Vector3(Math.sin(th), 0, -Math.cos(th)), putt = club().putt && S.ph !== 'move', B = new T.Vector3(bp[0], bp[2], -bp[1]);
      // la caméra
      let gp, gt, fov = 50, kk = 3.2;
      if (S.ph === 'intro') {
        const u = clamp01((t - S.phT) / 2.8), e = easeIO(u), s = G.len * (1 - e) + 0, p = G.at(s), alt = lerp(55, 6, e);
        gp = new T.Vector3(p.x - p.tx * 30 * (1 - e), alt, -(p.z - p.tz * (30 + 10 * e))); gt = new T.Vector3(p.x + p.tx * 60, 0, -(p.z + p.tz * 60)); if (u >= 1 || V.snap) kk = 40;
        if (e > .85) { const back = B.clone().addScaledVector(dir, -11); back.y = 3.4; gp.lerp(back, (e - .85) / .15); }
      } else if (S.ph === 'move' && (S.botShot ? S.botShot.putt : club().putt)) {                      // le putt roule : la caméra reste derrière
        const O = new T.Vector3(S.ball[0], 0, -S.ball[1]); gp = O.clone().addScaledVector(dir, -4.2); gp.y = 1.6; gt = B.clone(); fov = 46; kk = 3;
      } else if (S.ph === 'move') {
        const fd = new T.Vector3(Math.sin(S.aim), 0, -Math.cos(S.aim)); gp = B.clone().addScaledVector(fd, -16); gp.y = Math.max(5, bp[2] * .6 + 6); gt = B.clone(); kk = 4.5;
      } else if (S.ph === 'holed' || S.ph === 'end') {
        const a = t * .35; gp = new T.Vector3(G.cup[0] + Math.sin(a) * 7, 2.6, -G.cup[1] + Math.cos(a) * 7); gt = new T.Vector3(G.cup[0], .3, -G.cup[1]); kk = 2;
      } else if (putt) {
        const rv = new T.Vector3(Math.cos(th), 0, Math.sin(th)); gp = B.clone().addScaledVector(dir, -4.6).addScaledVector(rv, 1.5); gp.y = 2.5; gt = B.clone().addScaledVector(dir, 4); gt.y = 0; fov = 50; kk = 4;
      } else {
        gp = B.clone().addScaledVector(dir, -10.5); gp.y = 3.3; gt = B.clone().addScaledVector(dir, 40); gt.y = 1.5; kk = 4;
      }
      const a = V.snap ? 1 : 1 - Math.exp(-dt * kk); V.cp.lerp(gp, a); V.ct.lerp(gt, a); V.snap = false;
      V.cam.position.copy(V.cp); V.cam.lookAt(V.ct); V.fov = lerp(V.fov, fov, a); V.cam.fov = V.fov;
      // le soleil suit la scène (ombres nettes là où on regarde)
      const fc = V.ct.clone().lerp(B, .5); V.sun.position.set(fc.x - 70, 140, fc.z + 50); V.sun.target.position.copy(fc); V.sun.target.updateMatrixWorld();
      // la balle (un peu plus grosse de loin) et son halo
      const dc = V.cam.position.distanceTo(B), br = Math.max(.045, Math.min(.5, dc * .0042));
      V.ball.position.set(B.x, B.y + br, B.z); V.ball.scale.setScalar(br); V.ball.visible = !(S.ph === 'holed' && dc < 30 && false);
      V.halo.position.copy(V.ball.position); V.halo.scale.setScalar(Math.max(.4, dc * .028)); V.halo.material.opacity = clamp01((dc - 14) / 30) * .85;
      if (S.ph === 'holed' || S.ph === 'end') { V.ball.visible = false; V.halo.visible = false; } else { V.ball.visible = true; V.halo.visible = true; }
      // le golfeur : à côté de la balle, de profil, son swing
      const showG = S.ph === 'aim' || S.ph === 'power' || S.ph === 'acc' || (S.ph === 'move' && t - S.swingT < 1.2), gol = V.golfer; gol.visible = showG && !(this.mode === 'ai' && S.ph === 'aim' && false);
      if (showG) {
        const rv = new T.Vector3(Math.cos(S.aim), 0, Math.sin(S.aim)), base = new T.Vector3(S.ball[0], 0, -S.ball[1]).addScaledVector(rv, -(putt ? .55 : .78));
        gol.position.copy(base); gol.rotation.y = Math.atan2(rv.x, rv.z);
        let ang = 0; const pk = putt ? .45 : 1;
        if (S.ph === 'power') ang = -2.3 * S.gauge * pk; else if (S.ph === 'acc') ang = -2.3 * S.pw * pk; else if (S.ph === 'move') { const u = (t - S.swingT) / .22; ang = u < 1 ? lerp(-2.3 * (S.pw || S.power || .8) * pk, 0, u * u) : lerp(0, 2.4 * pk, Math.min(1, (u - 1) / 1.5)); }
        gol.userData.arms.rotation.z = ang;
      }
      // la cible : où la balle va retomber (pleine puissance ou jauge en cours, sans le vent)
      const aimOn = (S.ph === 'aim' || S.ph === 'power' || S.ph === 'acc') && !window.__thumbClean;
      V.ring.visible = aimOn; V.dots.forEach(d => { d.visible = aimOn; });
      if (aimOn) {
        const cl = club(), pw = S.ph === 'aim' ? 1 : S.ph === 'power' ? Math.max(.05, S.gauge) : S.pw, lf = (GF_LIE[S.lie] || 1) * (cl.n === 'Sand' && S.lie === 'sand' ? 1.85 : 1);
        const dist = cl.putt ? pw * GF_PUTT * (S.lie === 'green' ? 1 : GF_DEC.green / (GF_DEC[S.lie] || 3)) : pw * cl.c * Math.min(1.2, lf);
        const tp = new T.Vector3(S.ball[0] + Math.sin(th) * dist, .05, -(S.ball[1] + Math.cos(th) * dist));
        V.ring.position.copy(tp); const rs = cl.putt ? .35 : Math.max(1.2, dist * .03); V.ring.scale.setScalar(rs);
        V.dots.forEach((d, i) => { const k = (i + 1) / (V.dots.length + 1), h = cl.putt ? 0 : 4 * dist * cl.h * k * (1 - k); d.position.set(S.ball[0] + Math.sin(th) * dist * k, h + .06, -(S.ball[1] + Math.cos(th) * dist * k)); d.scale.setScalar(Math.max(.022, Math.min(.5, d.position.distanceTo(V.cam.position) * .005))); });
      }
      // le drapeau flotte au vent
      const P = V.clothG.attributes.position, wv = wind(), ws = Math.hypot(wv[0], wv[1]);
      for (let i = 0; i < P.count; i++) { const x0 = V.clothP[i * 3], y0 = V.clothP[i * 3 + 1], u = (x0 + .375) / .75; P.setXYZ(i, x0, y0 - u * .05, Math.sin(t * (4 + ws) - u * 5) * .08 * u * (.4 + ws * .15)); }
      P.needsUpdate = true; const fa = ws > .3 ? Math.atan2(wv[1], wv[0]) : 0; V.cloth.rotation.y = fa;
      V.cloth.position.set(G.cup[0] + Math.cos(fa) * .38, 2.15, -G.cup[1] - Math.sin(fa) * .38);
    },
    draw2(g, t, G, D, bp) {                                      // sans WebGL : le même parcours vu de dessus, tourné dans l'axe du tir
      const cv = gfPaint(G, 1024), [x0, x1, z0, z1] = G.ext, k = cv.width / (x1 - x0), putt = club().putt;
      const sc = (putt ? 9 : S.ph === 'move' ? 2.2 : 2.6) * W / 360, cx = bp[0], cz = bp[1];
      g.save(); g.fillStyle = '#3a7230'; g.fillRect(0, 0, W, H);
      g.translate(W / 2, H * .62); g.rotate(S.ph === 'intro' ? 0 : -S.aim); g.scale(sc / k, sc / k);
      g.drawImage(cv, -(cx - x0) * k, -(z1 - cz) * k);
      g.restore();
      const toS = (x, z) => { const dx = (x - cx) * sc, dz = (z - cz) * sc, c = Math.cos(S.ph === 'intro' ? 0 : -S.aim), s = Math.sin(S.ph === 'intro' ? 0 : -S.aim); return [W / 2 + dx * c + dz * s, H * .62 + (dx * s - dz * c)]; };
      for (const tr of G.trees) { const [x, y] = toS(tr.x, tr.z); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue; circ(g, x + 3, y + 3, tr.r * sc, 'rgba(0,0,0,.25)'); circ(g, x, y, tr.r * sc, tr.pine ? '#2f5f2a' : '#4a8538'); }
      const [fxp, fy] = toS(G.cup[0], G.cup[1]); line(g, fxp, fy, fxp, fy - 22, '#fff', 2); rr(g, fxp, fy - 22, 14, 9, 2, '#e63946');
      if (S.ph === 'aim' || S.ph === 'power' || S.ph === 'acc') { const cl = club(), pw = S.ph === 'aim' ? 1 : S.ph === 'power' ? S.gauge : S.pw, dist = cl.putt ? pw * GF_PUTT : pw * cl.c * (GF_LIE[S.lie] || 1); const [ax, ay] = toS(S.ball[0] + Math.sin(S.aim) * dist, S.ball[1] + Math.cos(S.aim) * dist); g.setLineDash([4, 6]); line(g, W / 2, H * .62, ax, ay, 'rgba(255,255,255,.8)', 2); g.setLineDash([]); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(ax, ay, 8, 0, 7); g.stroke(); }
      const [bx, by] = toS(bp[0], bp[1]); circ(g, bx + 2, by + 2, 4 + bp[2] * .25, 'rgba(0,0,0,.3)'); circ(g, bx, by - bp[2] * .8, 4 + bp[2] * .12, '#fff');
    },
    hud(g, t, G, D, bp) {
      if (window.__thumbClean) return;                            // la vignette de la salle d'arcade : la 3D seule
      const pane = (x, y, w, h, a = .55) => rr(g, x, y, w, h, Math.min(h * .35, 14), `rgba(8,22,12,${a})`);
      // en haut : le trou, le par, la distance, les coups
      pane(W * .03, H * .012, W * .94, H * .085);
      txf(g, `Trou n° ${PL[Math.min(S.hi, 2)].i + 1} · « ${D.name} »`, W * .06, H * .038, H * .021, '#fff', {w: 900, a: 'left', mw: W * .58});
      txf(g, `Par ${D.par} · ${D.L} m · ${Math.min(S.hi + 1, GF_N)}/${GF_N}`, W * .06, H * .072, H * .018, '#bfe6c4', {w: 800, a: 'left'});
      const rel = S.card.reduce((a, b, i) => a + b - GF_HOLES[PL[i].i].par, 0);
      txf(g, `${S.strokes}`, W * .86, H * .046, H * .04, '#fff', {w: 900}); txf(g, S.strokes > 1 ? 'coups' : 'coup', W * .86, H * .08, H * .014, '#bfe6c4', {w: 800});
      if (S.card.length) { txf(g, rel === 0 ? 'par' : (rel > 0 ? '+' : '') + rel, W * .72, H * .046, H * .026, rel < 0 ? '#8ff0b0' : rel > 0 ? '#ffb4b4' : '#fff', {w: 900}); txf(g, 'total', W * .72, H * .08, H * .014, '#bfe6c4', {w: 800}); }
      if (S.ph === 'end') { this.card(g, true); return; }
      if (S.ph === 'holed' && t - S.phT > 1.1) { this.card(g, false); return; }
      if (S.ph === 'intro') { txf(g, 'touche pour jouer', W / 2, H * .93, H * .02, 'rgba(255,255,255,.8)', {w: 800, st: true, sw: 3}); return; }
      // le vent, la distance au trou, le terrain, le club
      const wv = wind(), ws = Math.hypot(wv[0], wv[1]), wa = Math.atan2(wv[0], wv[1]) - S.aim, wx = W * .87, wy = H * .155, wr = W * .07;
      pane(wx - wr - 6, wy - wr - 6, wr * 2 + 12, wr * 2 + 30);
      g.save(); g.translate(wx, wy); g.rotate(wa); g.fillStyle = ws < .4 ? 'rgba(255,255,255,.4)' : '#7fd3ff'; g.beginPath(); g.moveTo(0, -wr * .85); g.lineTo(wr * .4, wr * .2); g.lineTo(wr * .12, wr * .1); g.lineTo(wr * .12, wr * .75); g.lineTo(-wr * .12, wr * .75); g.lineTo(-wr * .12, wr * .1); g.lineTo(-wr * .4, wr * .2); g.closePath(); g.fill(); g.restore();
      txf(g, `${Math.round(ws * 3.6)} km/h`, wx, wy + wr + 12, H * .016, '#fff', {w: 900});
      const dist = Math.hypot(G.cup[0] - S.ball[0], G.cup[1] - S.ball[1]);
      pane(W * .04, H * .108, W * .5, H * .058);
      txf(g, `${dist < 30 ? nf(dist, 1) : Math.round(dist)} m du trou`, W * .07, H * .127, H * .02, '#fff', {w: 900, a: 'left'});
      txf(g, GF_LIEN[S.lie] || '', W * .07, H * .152, H * .015, S.lie === 'sand' || S.lie === 'deep' ? '#ffd2a0' : '#bfe6c4', {w: 800, a: 'left'});
      const [bx, by, bw, bh] = clubBox(), cl = club(), lf = (GF_LIE[S.lie] || 1) * (cl.n === 'Sand' && S.lie === 'sand' ? 1.85 : 1);
      rr(g, bx, by, bw, bh, bh / 2, 'rgba(255,255,255,.92)', '#2a1a0c', 2);
      txf(g, `${cl.n} · ${cl.putt ? `jusqu’à ${GF_PUTT} m` : `${Math.round(cl.c * Math.min(1.2, lf))} m`}`, bx + bw * .44, by + bh / 2, bh * .42, '#1d3b24', {w: 900, mw: bw * .78});
      txf(g, '▸', bx + bw * .92, by + bh / 2, bh * .5, '#1d3b24', {w: 900});
      if (S.lie === 'green') { const sl = D.sl, sa = Math.atan2(sl[0], sl[1]) - S.aim; pane(W * .04, H * .238, W * .3, H * .045); g.save(); g.translate(W * .08, H * .26); g.rotate(sa); line(g, 0, 8, 0, -8, '#ffe28a', 3); g.beginPath(); g.moveTo(0, -11); g.lineTo(5, -4); g.lineTo(-5, -4); g.fillStyle = '#ffe28a'; g.fill(); g.restore(); txf(g, 'pente', W * .2, H * .26, H * .016, '#ffe28a', {w: 800}); }
      // la mini-carte du trou
      { const cv = gfPaint(G, 1024), mw = W * .2, mh = H * .2, mx = W * .77, my = H * .26, [x0, x1, z0, z1] = G.ext, s = Math.min(mw / (x1 - x0), mh / (z1 - z0));
        pane(mx - 4, my - 4, mw + 8, mh + 8, .45); g.save(); g.beginPath(); g.rect(mx, my, mw, mh); g.clip();
        const ox = mx + (mw - (x1 - x0) * s) / 2, oy = my + (mh - (z1 - z0) * s) / 2; g.drawImage(cv, ox, oy, (x1 - x0) * s, (z1 - z0) * s);
        const P2 = (x, z) => [ox + (x - x0) * s, oy + (z1 - z) * s], [bxm, bym] = P2(bp[0], bp[1]), [cxm, cym] = P2(G.cup[0], G.cup[1]);
        if (S.ph !== 'move') { const cl2 = club(), dd = cl2.putt ? GF_PUTT : cl2.c; const [ax, ay] = P2(S.ball[0] + Math.sin(S.aim) * dd, S.ball[1] + Math.cos(S.aim) * dd); line(g, bxm, bym, ax, ay, 'rgba(255,255,255,.7)', 1.5); }
        circ(g, cxm, cym, 3, '#e63946'); circ(g, bxm, bym, 3.2, '#fff'); g.restore(); }
      // le bouton, la jauge de puissance et l'aiguille de précision
      const b = btn(), aiming = S.ph === 'aim' || S.ph === 'power' || S.ph === 'acc';
      if (aiming && !this.mode) {
        const pul = S.ph === 'aim' ? 1 + .03 * Math.sin(t * 5) : 1;
        circ(g, b.x, b.y + 4, b.r * pul, 'rgba(0,0,0,.3)'); circ(g, b.x, b.y, b.r * pul, S.ph === 'aim' ? '#22b35e' : '#178a47'); circ(g, b.x, b.y, b.r * pul * .86, null);
        g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(b.x, b.y, b.r * pul, 0, 7); g.stroke();
        txf(g, S.ph === 'acc' ? 'TOUCHE !' : club().putt ? 'PUTT' : 'FRAPPE', b.x, b.y, b.r * .32, '#fff', {w: 900});
        const mx = W * .9, my0 = H * .78, mh = H * .32, mw = W * .055, Y = v => my0 - (v + .25) / 1.3 * mh;
        rr(g, mx - mw / 2 - 3, Y(1.05) - 3, mw + 6, mh + 6, 8, 'rgba(8,22,12,.65)');
        const gr = g.createLinearGradient(0, Y(0), 0, Y(1)); gr.addColorStop(0, '#2ec27e'); gr.addColorStop(.8, '#ffd23f'); gr.addColorStop(1, '#ff6b3c');
        const pv = S.ph === 'power' ? S.gauge : S.ph === 'acc' ? S.pw : 0; g.fillStyle = gr; g.fillRect(mx - mw / 2, Y(pv), mw, Y(0) - Y(pv));
        g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(mx - mw / 2, Y(.025), mw, Y(-.025) - Y(.025));
        line(g, mx - mw / 2 - 5, Y(0), mx + mw / 2 + 5, Y(0), '#fff', 2.5); txf(g, '100 %', mx, Y(1) - 10, H * .013, '#fff', {w: 800});
        if (!club().putt) { txf(g, 'hook', mx, Y(-.2), H * .012, '#ffb4b4', {w: 800}); }
        if (S.ph === 'acc') { const ny = Y(Math.max(-.25, S.needle)); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(mx - mw / 2 - 10, ny - 6); g.lineTo(mx - mw / 2 - 2, ny); g.lineTo(mx - mw / 2 - 10, ny + 6); g.fill(); line(g, mx - mw / 2, ny, mx + mw / 2, ny, '#fff', 2); }
        if (S.ph === 'aim') txf(g, club().putt ? 'glisse pour viser · maintiens, lâche à la bonne force' : 'glisse pour viser · maintiens le bouton', W / 2, b.y - b.r - H * .025, H * .017, '#fff', {w: 800, st: true, sw: 3, mw: W * .9});
        if (S.ph === 'power') txf(g, club().putt ? 'lâche à la bonne force' : 'lâche pour la puissance…', W / 2, b.y - b.r - H * .025, H * .019, MGOLD, {w: 900, st: true, sw: 3});
        if (S.ph === 'acc') txf(g, '…puis touche quand l’aiguille passe sur la ligne', W / 2, b.y - b.r - H * .025, H * .018, MGOLD, {w: 900, st: true, sw: 3, mw: W * .9});
      }
      if (this.mode === 'ai' || this.mode === 'tv') txf(g, me, W / 2, H * .93, H * .02, '#fff', {w: 900, st: true, sw: 3});
    },
    card(g, fin) {                                               // la carte de score
      const w = W * .84, h = H * (fin ? .36 : .3), x = W * .08, y = H * .34;
      rr(g, x, y, w, h, 18, 'rgba(250,247,238,.96)', '#2a1a0c', 3);
      txf(g, fin ? 'Carte de score · Golf de Montal' : 'Carte de score', W / 2, y + h * .12, H * .022, '#1d3b24', {w: 900});
      const cols = [W * .2, W * .42, W * .6, W * .78];
      ['Trou', 'Par', 'Coups', ''].forEach((s, i) => txf(g, s, cols[i], y + h * .27, H * .016, '#6b7a6e', {w: 800}));
      PL.forEach((pl, k) => {
        const yy = y + h * (.4 + k * .15), D = GF_HOLES[pl.i], sc2 = S.card[k] != null ? S.card[k] : (k === S.hi ? S.strokes : null);
        txf(g, `n° ${pl.i + 1}`, cols[0], yy, H * .02, '#1d3b24', {w: 900}); txf(g, String(D.par), cols[1], yy, H * .02, '#1d3b24', {w: 800});
        if (sc2 != null) { const d = sc2 - D.par; circ(g, cols[2], yy, H * .018, d < 0 ? '#22b35e' : d === 0 ? '#e9e4d6' : '#e5484d'); txf(g, String(sc2), cols[2], yy, H * .019, d === 0 ? '#1d3b24' : '#fff', {w: 900}); txf(g, gfTerm(d).replace(' !', ''), cols[3], yy, H * .015, '#1d3b24', {w: 800}); }
      });
      if (fin) { const v = total(), d = v - parTot; txf(g, `${v} coups · ${d === 0 ? 'par' : (d > 0 ? '+' : '') + d}`, W / 2, y + h * .9, H * .028, d <= 0 ? '#178a47' : '#a02c2c', {w: 900}); }
    },
    value,
    live: () => total() + (S.ph === 'end' ? 0 : S.strokes), scoreTxt: () => `${ic('golf')} ${total() + (S.ph === 'end' ? 0 : S.strokes)} coups`,
    endTxt: v => `${v} coups (${v - parTot === 0 ? 'par' : (v - parTot > 0 ? '+' : '') + (v - parTot)})`,
    snap: t => { const p = this_ ? [S.ball[0], S.ball[1]] : [0, 0]; return [t, S.hi, S.strokes, S.card.join('.'), Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100, ['intro', 'aim', 'power', 'acc', 'move', 'rest', 'holed', 'end'].indexOf(S.ph), Math.round(S.aim * 1000) / 1000, S.ci, S.lie]; },
    apply(a) { const [, hi, st, card, bx, bz, ph, aim, ci, lie] = a; S.hi = hi; S.strokes = st; S.card = card ? String(card).split('.').map(Number) : []; S.ball = [bx, bz]; S.ph = ['intro', 'aim', 'power', 'acc', 'move', 'rest', 'holed', 'end'][ph] || 'aim'; if (S.ph === 'move') S.ph = 'rest'; S.aim = aim; S.ci = ci; S.lie = lie; },
    ai(v, salt = 1) {                                            // combien de coups à chaque trou (pile v en tout), puis les coups eux-mêmes
      const r = seedR(cfg, 891 + salt), pars = PL.map(h => GF_HOLES[h.i].par), lo = pars.map(p => p === 3 ? 1 : 2), hi = pars.map(p => p + GF_CAP);
      v = Math.max(lo.reduce((a, b) => a + b, 0), Math.min(hi.reduce((a, b) => a + b, 0), Math.round(v)));
      const n = [...pars]; let d = v - n.reduce((a, b) => a + b, 0), guard = 0;
      while (d !== 0 && guard++ < 500) { const k = Math.floor(r() * GF_N), s = Math.sign(d); if (n[k] + s >= lo[k] && n[k] + s <= hi[k] && (s < 0 ? n[k] > pars[k] - 1 || r() < .2 : true)) { n[k] += s; d -= s; } }
      plan = {holes: geos.map((G, k) => gfBotHole(G, n[k], r))};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _holes: () => PL.map(h => h.i), _dbg: () => { const cl = GF_CLUBS[S.ci], lf = (GF_LIE[S.lie] || 1) * (cl.n === 'Sand' && S.lie === 'sand' ? 1.85 : 1); return {cup: geo().cup, carry: cl.c * Math.min(1.2, lf)}; },
    endT: () => plan ? plan.holes.reduce((a, hs) => a + 1.4 + hs.reduce((b, s) => b + s.wait + s.T + .05, 0) + 1.1, 0) + 1.5 : 60,
  };
}
PLACE_GAMES.golf = {
  ghostRec: r => -r.k,
  name: 'Le golf de Montal', rule: 'Trois trous du golf de Montal, au pied du château Renaissance, face aux falaises du Causse. Glisse le doigt pour viser (les pointillés montrent où la balle retombe, sans le vent). Maintiens le bouton : la jauge de puissance monte puis redescend ; lâche pour choisir la puissance. Puis touche quand l’aiguille repasse sur la ligne : pile dessus, la balle part droit ; à côté, elle tourne. Touche le club pour en changer. Attention au vent, aux arbres, aux bunkers, à l’eau et au hors-limites (+1 coup). Sur le green, le putter : juste la force, et regarde la pente. Le moins de coups gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 3, 40, 40)), key: v => -v,
  fmt: v => `${v} coups`, sub: (v, c) => { const p = gfCfgHoles(c || {seed: 0}).reduce((a, i) => a + GF_HOLES[i].par, 0), d = v - p; return d === 0 ? 'dans le par' : `${d > 0 ? '+' : ''}${d} sur le par`; },
  bot: c => { let v = 0; for (const i of gfCfgHoles(c)) { const p = GF_HOLES[i].par, u = R(); v += p + (u < .02 && p === 3 ? -2 : u < .14 ? -1 : u < .52 ? 0 : u < .82 ? 1 : u < .95 ? 2 : 3); } return v; },
  sim: progSim(v => v, 60000), dur: () => 60000,
  viz: s => `<span class="mv-txt">${ic('golf')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' coups'}</span>`,
  scene: golfScene,
};
