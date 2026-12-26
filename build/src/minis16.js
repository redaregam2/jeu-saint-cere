// ================================================================ 14. LE GOLF DE MONTAL (en vraie 3D)
// Les 9 trous du golf de Montal (par 33, au pied du château Renaissance de Jeanne de Balsac, face aux montagnes,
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
  poly(-6, geo.len); g.lineWidth = (D.fw + 32) * k; g.strokeStyle = '#5c9b42'; g.stroke(); poly(-6, geo.len); g.lineWidth = (D.fw + 6) * k; g.strokeStyle = '#64a446'; g.stroke();          // le rough
  g.beginPath(); g.arc(X(geo.G[0]), Z(geo.G[1]), (D.gr + 18) * k, 0, 7); g.fillStyle = '#5b9a43'; g.fill();
  for (let i = 0; i < W * H / 260; i++) { g.fillStyle = rnd() < .5 ? 'rgba(20,50,10,.16)' : 'rgba(170,220,120,.08)'; g.fillRect(rnd() * W, rnd() * H, 2, 2); }
  // le fairway et ses bandes de tonte
  { const fc = document.createElement('canvas'); fc.width = W; fc.height = H; const f = fc.getContext('2d');
    for (let z = Math.floor(z0 / 8) * 8; z < z1; z += 8) { f.fillStyle = Math.round(z / 8) % 2 ? '#86cc5e' : '#6fb54e'; f.fillRect(0, Z(z + 8), W, 8 * k + 1); }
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
  g.save(); g.clip(); for (let z = geo.G[1] - D.gr; z < geo.G[1] + D.gr; z += 3) { g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(0, Z(z + 1.5), W, 1.5 * k); } g.restore();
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
    const r = new T.WebGLRenderer({antialias: true, powerPreference: 'high-performance'});
    r.setPixelRatio(1); r.setSize(8, 8, false); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
    const ctex = (w, h, paint, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; };
    // le ciel : un bleu franc, plus pâle vers l'horizon, et des cumulus de dessin animé (dessous plat, ombré)
    const skyT = ctex(2048, 512, (x, w, h) => {
      const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a78d0'); gr.addColorStop(.3, '#4f9be0'); gr.addColorStop(.46, '#9dcdf0'); gr.addColorStop(.52, '#d9eefa'); gr.addColorStop(1, '#e8f4fc'); x.fillStyle = gr; x.fillRect(0, 0, w, h);
      const rn = mulberry(77);
      for (let c = 0; c < 22; c++) {
        const cx = rn() * w, cy = h * (.36 + rn() * .11), s = 9 + rn() * 15, n = 4 + Math.floor(rn() * 4), shape = new Path2D();
        let xl = 1e9, xr = -1e9;
        for (let i = 0; i < n; i++) { const r = s * (.6 + rn() * .5), px = cx + (i - (n - 1) / 2) * s * .9 + (rn() - .5) * s * .4, py = cy - s * .2 - Math.sin((i + .5) / n * Math.PI) * s * (.45 + rn() * .35); shape.moveTo(px + r, py); shape.arc(px, py, r, 0, Math.PI * 2); xl = Math.min(xl, px - r * .7); xr = Math.max(xr, px + r * .7); }
        shape.roundRect(xl, cy - s * .45, xr - xl, s * .6, s * .3);
        for (const ox of [0, -w, w]) { x.save(); x.translate(ox, cy); x.scale(1, .5); x.translate(0, -cy);
          x.save(); x.translate(0, s * .18); x.fillStyle = 'rgba(140,172,206,.5)'; x.fill(shape); x.restore();
          x.fillStyle = '#ffffff'; x.fill(shape);
          x.save(); x.clip(shape); const sh = x.createLinearGradient(0, cy - s * 1.2, 0, cy + s * .2); sh.addColorStop(0, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(176,200,228,.6)'); x.fillStyle = sh; x.fillRect(xl - 4, cy - s * 2, xr - xl + 8, s * 2.4); x.restore();
          x.restore(); }
      }
    });
    // l'horizon peint, tout autour : les montagnes en couches (les lointaines bleutées, les boisées, les collines),
    // les Tours de Saint-Laurent, le château de Montal, Castelnau
    const panoT = ctex(4096, 512, (x, w, h) => {
      const HZ = 430, rnd = mulberry(4242), TAU = Math.PI * 2;
      const wave = (px, terms) => terms.reduce((a, [k, amp, ph, sharp]) => a + amp * (sharp ? 1 - Math.abs(Math.sin(Math.PI * k * px / w + ph)) : .5 + .5 * Math.sin(TAU * k * px / w + ph)), 0);
      const near = (px, c, wd) => { let d = Math.abs(px - c) % w; d = Math.min(d, w - d); return Math.exp(-(d * d) / (2 * wd * wd)); };
      const layer = (top, cols, edge, base = h) => {
        const gr = x.createLinearGradient(0, 160, 0, HZ); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c));
        x.fillStyle = gr; x.beginPath(); x.moveTo(0, base); for (let px = 0; px <= w; px += 8) x.lineTo(px, top(px)); x.lineTo(w, base); x.closePath(); x.fill();
        if (edge) { x.strokeStyle = edge; x.lineWidth = 2; x.lineJoin = 'round'; x.beginPath(); for (let px = 0; px <= w; px += 8) px ? x.lineTo(px, top(px)) : x.moveTo(px, top(px)); x.stroke(); }
      };
      // les montagnes lointaines : de vrais sommets, surtout du côté où l'on voyait les falaises
      const far = px => 358 - (98 + 125 * near(px, 2700, 950) + 50 * near(px, 600, 500)) * (.4 + wave(px, [[3, .22, 1.1], [7, .22, .4], [13, .18, 2.3, 1], [23, .1, .9, 1], [41, .05, 1.7, 1]]));
      layer(far, ['#b3c8dc', '#93adc6', '#7f9bb6'], 'rgba(55,80,115,.45)');
      // un peu de lumière sur les faces des sommets lointains
      x.save(); x.globalAlpha = .35; x.strokeStyle = '#e6eef6'; x.lineWidth = 3;
      for (let px = 0; px < w; px += 8) { const y0 = far(px), y1 = far(px + 8); if (y1 > y0 + 1.5) { x.beginPath(); x.moveTo(px, y0 + 3); x.lineTo(px + 8, y1 + 3); x.stroke(); } } x.restore();
      { const hz = x.createLinearGradient(0, 250, 0, HZ); hz.addColorStop(0, 'rgba(214,230,244,0)'); hz.addColorStop(1, 'rgba(214,230,244,.35)'); x.fillStyle = hz; x.fillRect(0, 250, w, HZ - 250); }
      // les montagnes boisées
      const mid = px => 394 - (36 + 105 * near(px, 2550, 800) + 40 * near(px, 3500, 420) + 30 * near(px, 1000, 380)) * (.4 + wave(px, [[4, .3, 2.2], [9, .2, .3, 1], [17, .14, 1.4, 1], [31, .08, .2]]));
      layer(mid, ['#74978a', '#62876f', '#557c5f'], 'rgba(30,60,45,.45)');
      for (let i = 0; i < 1300; i++) { const px = rnd() * w, y = mid(px) + 4 + rnd() * (HZ - mid(px) - 4); if (y > HZ - 2) continue; x.fillStyle = ['rgba(70,105,80,.45)', 'rgba(95,130,100,.4)', 'rgba(60,95,72,.5)'][i % 3]; x.beginPath(); x.arc(px, y, 3 + rnd() * 5, 0, TAU); x.fill(); }
      { const hz = x.createLinearGradient(0, 330, 0, HZ); hz.addColorStop(0, 'rgba(214,230,244,0)'); hz.addColorStop(1, 'rgba(214,230,244,.35)'); x.fillStyle = hz; x.fillRect(0, 330, w, HZ - 330); }
      // les collines proches, couvertes de chênes
      const hill = px => 420 - (10 + 36 * near(px, 2300, 500) + 28 * near(px, 3200, 380) + 22 * near(px, 1800, 300)) * (.5 + wave(px, [[5, .3, .7], [11, .2, 1.9], [27, .1, .5]]));
      layer(hill, ['#6d9a52', '#5c8b47', '#4e7c3c'], 'rgba(25,55,25,.35)');
      for (let px = 0; px < w; px += 9) { const y = hill(px); x.fillStyle = ['#557f40', '#4a7537', '#60894a'][Math.floor(rnd() * 3)]; x.beginPath(); x.arc(px, y + 3, 5 + rnd() * 7, 0, TAU); x.fill(); }
      // les Tours de Saint-Laurent, sur leur colline
      x.fillStyle = '#6f9a52'; x.beginPath(); x.ellipse(700, HZ, 230, 120, 0, Math.PI, 0); x.fill(); x.strokeStyle = 'rgba(25,55,25,.35)'; x.lineWidth = 2; x.stroke();
      for (let i = 0; i < 60; i++) { const a = Math.PI + rnd() * Math.PI, r0 = .55 + rnd() * .42; x.fillStyle = ['#5f8a47', '#557f40'][i % 2]; x.beginPath(); x.arc(700 + Math.cos(a) * 230 * r0, HZ + Math.sin(a) * 120 * r0, 6 + rnd() * 6, 0, TAU); x.fill(); }
      x.fillStyle = '#d9c9a6'; x.fillRect(672, 262, 26, 64); x.fillRect(716, 280, 30, 46); x.fillRect(650, 300, 120, 30);
      x.fillStyle = 'rgba(120,100,70,.35)'; x.fillRect(690, 262, 8, 64); x.fillRect(738, 280, 8, 46);
      x.fillStyle = '#8a7c63'; for (let i = 0; i < 4; i++) { x.fillRect(672 + i * 7, 256, 4, 6); x.fillRect(716 + i * 8, 274, 4, 6); }
      x.strokeStyle = 'rgba(60,50,35,.5)'; x.lineWidth = 1.5; x.strokeRect(672, 262, 26, 64); x.strokeRect(716, 280, 30, 46);
      // le château de Montal
      x.fillStyle = '#e3d3b0'; x.fillRect(160, 352, 120, 50); x.fillStyle = '#4b555f'; x.beginPath(); x.moveTo(154, 352); x.lineTo(220, 322); x.lineTo(286, 352); x.fill();
      for (const tx of [150, 284]) { x.fillStyle = '#ddc9a2'; x.fillRect(tx - 12, 340, 24, 62); x.fillStyle = '#4b555f'; x.beginPath(); x.moveTo(tx - 15, 340); x.lineTo(tx, 312); x.lineTo(tx + 15, 340); x.fill(); }
      x.fillStyle = 'rgba(40,40,50,.45)'; for (let i = 0; i < 5; i++) x.fillRect(172 + i * 22, 366, 6, 9);
      // Castelnau : la forteresse rouge sur sa colline
      x.fillStyle = '#6a9150'; x.beginPath(); x.ellipse(1400, HZ, 210, 90, 0, Math.PI, 0); x.fill(); x.strokeStyle = 'rgba(25,55,25,.35)'; x.lineWidth = 2; x.stroke();
      { const st = '#a8735a', dk = '#8a5a45', rf = '#6b4a3e', b = (x0, y0, w2, h2, c) => { x.fillStyle = c; x.fillRect(x0, y0, w2, h2); };
        b(1330, 322, 150, 22, st); b(1352, 306, 104, 18, st); b(1392, 284, 22, 24, dk);
        for (const [tx, ty, tw] of [[1326, 300, 14], [1470, 302, 14], [1350, 296, 10], [1446, 294, 10]]) { b(tx, ty, tw, 340 - ty, st); x.fillStyle = rf; x.beginPath(); x.moveTo(tx - 2, ty); x.lineTo(tx + tw / 2, ty - 10); x.lineTo(tx + tw + 2, ty); x.fill(); }
        for (let i = 0; i < 8; i++) b(1394 + (i % 4) * 5, 280, 3, 4, dk);
        x.fillStyle = 'rgba(60,40,30,.5)'; for (let i = 0; i < 9; i++) x.fillRect(1338 + i * 15, 328, 3, 5); }
      // la lisière d'arbres, juste derrière le parcours
      for (let px = 0; px < w; px += 7) { x.fillStyle = ['#3f6f33', '#4b7d3a', '#355f2c'][Math.floor(rnd() * 3)]; x.beginPath(); x.arc(px, HZ + 8 - rnd() * 22, 7 + rnd() * 12, 0, TAU); x.fill(); }
      x.fillStyle = '#3f7a33'; x.fillRect(0, HZ + 6, w, h - HZ - 6);
    });
    panoT.wrapS = T.RepeatWrapping;
    // le grain de l'herbe (répété sur tout le sol : net de près)
    const detT = ctex(256, 256, (x, w) => { const rn = mulberry(5); x.fillStyle = '#8a8a8a'; x.fillRect(0, 0, w, w); for (let i = 0; i < 9000; i++) { const v = 100 + rn() * 70; x.fillStyle = `rgb(${v},${v},${v})`; const px = rn() * w, py = rn() * w; x.fillRect(px, py, 1, 2 + rn() * 3); } }, false);
    detT.wrapS = detT.wrapT = T.RepeatWrapping;
    const glowT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
    const flagT = ctex(128, 80, (x, w, h) => { x.fillStyle = '#e63946'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; x.font = '900 44px "Titan One", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('M', w / 2, h / 2 + 2); });
    GF3 = {T, r, cw: 0, ch: 0, skyT, panoT, detT, glowT, flagT, ctex};
  } catch (e) { GF3 = false; return null; }
  return GF3;
}
function gf3Golfer(T, col) {                                    // le golfeur, à la couleur du joueur : jambes écartées, buste penché, bras et club qui tournent pour le swing
  const g = new T.Group(), M = c => new T.MeshStandardMaterial({color: c, roughness: .65}), skin = M('#eab48c'), pants = M('#f1eee6'), top = M(col), cap = M(shade(col, -.25)), shoe = M('#ffffff');
  const cap3 = (r, l, m) => new T.Mesh(new T.CapsuleGeometry(r, l, 4, 10), m);
  for (const x of [-.16, .16]) { const l = cap3(.085, .62, pants); l.position.set(x, .48, 0); l.rotation.z = x > 0 ? -.08 : .08; g.add(l); const s = new T.Mesh(new T.BoxGeometry(.12, .08, .27), shoe); s.position.set(x * 1.15, .04, .05); g.add(s); }
  const hips = new T.Group(); hips.position.y = .9; g.add(hips);
  const body = cap3(.19, .36, top); body.position.set(0, .28, .08); body.rotation.x = .42; hips.add(body);
  const head = new T.Mesh(new T.SphereGeometry(.13, 16, 12), skin); head.position.set(0, .66, .3); hips.add(head);
  const hat = new T.Mesh(new T.SphereGeometry(.135, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), cap); hat.position.set(0, .69, .3); hips.add(hat);
  const brim = new T.Mesh(new T.CylinderGeometry(.11, .11, .02, 12, 1, false, -Math.PI / 2, Math.PI), cap); brim.position.set(0, .69, .4); hips.add(brim);
  const arms = new T.Group(); arms.position.set(0, .5, .26); hips.add(arms);   // le pivot du swing, entre les épaules
  for (const x of [-.1, .1]) { const a = cap3(.045, .42, top); a.position.set(x * .6, -.25, .08); a.rotation.x = -.3; a.rotation.z = x > 0 ? .12 : -.12; arms.add(a); }
  const hand = new T.Mesh(new T.SphereGeometry(.055, 10, 8), M('#f6f6f6')); hand.position.set(0, -.52, .14); arms.add(hand);
  const shaft = new T.Mesh(new T.CylinderGeometry(.011, .011, .95, 6), M('#b9bfc6')); shaft.position.set(0, -.98, .3); shaft.rotation.x = -.32; arms.add(shaft);
  const club = new T.Mesh(new T.BoxGeometry(.06, .05, .12), M('#30353b')); club.position.set(0, -1.42, .45); arms.add(club);
  g.traverse(m => { if (m.isMesh) m.castShadow = true; });
  g.userData = {arms, hips};
  return g;
}
function gf3Hole(K, geo, col) {
  const {T} = K, D = geo.D, sc = new T.Scene(), dispose = [];
  const keep = o => { dispose.push(o); return o; };
  sc.background = new T.Color('#cfe7f8'); sc.fog = new T.Fog('#c4dccb', 220, 2200);
  const cam = new T.PerspectiveCamera(52, .6, .3, 3000);
  sc.add(new T.HemisphereLight('#e3f1ff', '#4c6b2f', 1.05));
  const sun = new T.DirectionalLight('#fff0d2', 2.6); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  const sh = sun.shadow.camera; sh.left = -45; sh.right = 45; sh.top = 45; sh.bottom = -45; sh.near = 1; sh.far = 400; sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
  sc.add(sun, sun.target);
  sc.add(new T.Mesh(keep(new T.SphereGeometry(2400, 32, 16)), keep(new T.MeshBasicMaterial({map: K.skyT, side: T.BackSide, fog: false, depthWrite: false}))));
  const pano = new T.Mesh(keep(new T.CylinderGeometry(1500, 1500, 420, 64, 1, true)), keep(new T.MeshBasicMaterial({map: K.panoT, side: T.BackSide, transparent: true, fog: false, depthWrite: false})));
  pano.position.y = 150; pano.rotation.y = -D.hd * Math.PI / 180; sc.add(pano);
  // le sol : le parcours peint + le grain de l'herbe (plus net de près)
  const [x0, x1, z0, z1] = geo.ext, cv = gfPaint(geo, 2048), tex = keep(new T.CanvasTexture(cv)); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const detail = (m, rep) => { m.onBeforeCompile = s => { s.uniforms.detMap = {value: K.detT}; s.uniforms.detRep = {value: rep}; s.fragmentShader = 'uniform sampler2D detMap; uniform vec2 detRep;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb *= mix(vec3(1.0), texture2D(detMap, vMapUv * detRep).rgb * 1.55, .5);'); }; return m; };
  const bigM = keep(new T.MeshStandardMaterial({color: '#3c7331', roughness: 1})), big = new T.Mesh(keep(new T.PlaneGeometry(5000, 5000)), bigM); big.rotation.x = -Math.PI / 2; big.position.y = -.45; big.receiveShadow = true; sc.add(big);
  const ground = new T.Mesh(keep(new T.PlaneGeometry(x1 - x0, z1 - z0)), keep(detail(new T.MeshStandardMaterial({map: tex, roughness: .96}), new T.Vector2((x1 - x0) / 2.2, (z1 - z0) / 2.2))));
  ground.rotation.x = -Math.PI / 2; ground.position.set((x0 + x1) / 2, 0, -(z0 + z1) / 2); ground.receiveShadow = true; sc.add(ground);
  // le green, plus fin pour le putt
  const gT = keep(K.ctex(512, 512, (x, w) => { x.fillStyle = '#6fbe4c'; x.fillRect(0, 0, w, w); const R = w / 2 * D.gr / (D.gr + 2.4); x.save(); x.beginPath(); x.arc(w / 2, w / 2, R, 0, 7); x.clip(); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#93dc69' : '#86d05f'; x.fillRect(0, i * w / 16, w, w / 16 + 1); } x.restore(); x.strokeStyle = 'rgba(40,90,30,.35)'; x.lineWidth = 3; x.beginPath(); x.arc(w / 2, w / 2, R, 0, 7); x.stroke(); }));
  const green = new T.Mesh(keep(new T.CircleGeometry(D.gr + 2.4, 72)), keep(detail(new T.MeshStandardMaterial({map: gT, roughness: .8, polygonOffset: true, polygonOffsetFactor: -2}), new T.Vector2(8, 8))));
  green.rotation.x = -Math.PI / 2; green.position.set(geo.G[0], .015, -geo.G[1]); green.receiveShadow = true; sc.add(green);
  const cupR = new T.Mesh(keep(new T.RingGeometry(.11, .14, 24)), keep(new T.MeshBasicMaterial({color: '#ffffff', polygonOffset: true, polygonOffsetFactor: -4}))); cupR.rotation.x = -Math.PI / 2; cupR.position.set(geo.cup[0], .021, -geo.cup[1]); sc.add(cupR);
  const cup = new T.Mesh(keep(new T.CircleGeometry(.11, 24)), keep(new T.MeshBasicMaterial({color: '#0b0b0b', polygonOffset: true, polygonOffsetFactor: -4}))); cup.rotation.x = -Math.PI / 2; cup.position.set(geo.cup[0], .02, -geo.cup[1]); sc.add(cup);
  const pole = new T.Mesh(keep(new T.CylinderGeometry(.02, .02, 2.4, 6)), keep(new T.MeshStandardMaterial({color: '#fbfbfb', roughness: .4}))); pole.position.set(geo.cup[0], 1.2, -geo.cup[1]); pole.castShadow = true; sc.add(pole);
  const clothG = keep(new T.PlaneGeometry(.75, .46, 8, 3)), cloth = new T.Mesh(clothG, keep(new T.MeshStandardMaterial({map: K.flagT, side: T.DoubleSide, roughness: .8}))); cloth.position.set(geo.cup[0] + .38, 2.15, -geo.cup[1]); cloth.castShadow = true; sc.add(cloth);
  const clothP = clothG.attributes.position.array.slice();
  // l'eau, brillante
  const wM = keep(new T.MeshStandardMaterial({color: '#3f9fd8', roughness: .05, metalness: .2, transparent: true, opacity: .62, polygonOffset: true, polygonOffsetFactor: -3}));
  for (const e of geo.pond) { const m = new T.Mesh(keep(new T.CircleGeometry(1, 56)), wM); m.rotation.x = -Math.PI / 2; m.scale.set(e.rx, e.rz, 1); m.position.set(e.x, .03, -e.z); m.rotation.z = Math.atan2(e.tx, e.tz); sc.add(m); }
  if (geo.band) { const pts = []; for (let d = -D.fw / 2 - 46; d <= D.fw / 2 + 46; d += 3) { const p = geo.at(geo.bandS - geo.wig(d)); pts.push([p.x + p.tz * d, p.z - p.tx * d, p.tx, p.tz]); }
    const P = [], I = []; pts.forEach(([x, z, tx, tz], i) => { const hw = geo.band.w / 2; P.push(x - tx * hw, .03, -(z - tz * hw), x + tx * hw, .03, -(z + tz * hw)); if (i) I.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); });
    const bg = keep(new T.BufferGeometry()); bg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); bg.setIndex(I); bg.computeVertexNormals(); sc.add(new T.Mesh(bg, wM)); }
  // les arbres : des chênes ronds (trois boules) et des pins, en instances
  const oaks = geo.trees.filter(t => !t.pine), pines = geo.trees.filter(t => t.pine), Mx = new T.Matrix4(), Qn = new T.Quaternion(), V = new T.Vector3(), S3 = new T.Vector3(), C3 = new T.Color(), up = new T.Vector3(0, 1, 0);
  const trunk = new T.InstancedMesh(keep(new T.CylinderGeometry(.2, .32, 1, 7)), keep(new T.MeshStandardMaterial({color: '#5e4128', roughness: .9})), Math.max(1, geo.trees.length));
  geo.trees.forEach((t, i) => { Mx.compose(V.set(t.x, t.h * .3, -t.z), Qn.identity(), S3.set(1, t.h * .6, 1)); trunk.setMatrixAt(i, Mx); }); trunk.count = geo.trees.length; trunk.castShadow = true; sc.add(trunk);
  const crowns = new T.InstancedMesh(keep(new T.IcosahedronGeometry(1, 2)), keep(new T.MeshStandardMaterial({color: '#ffffff', roughness: .92, flatShading: true})), Math.max(1, oaks.length * 3));
  const tcol = ['#4f8a3a', '#447f33', '#5c9a45', '#3f7530', '#568f3e']; let ci = 0;
  oaks.forEach((t, i) => { for (let k = 0; k < 3; k++) { const a = i * 2.1 + k * 2.1, rr2 = t.r * (k ? .72 : 1), ox = k ? Math.cos(a) * t.r * .55 : 0, oz = k ? Math.sin(a) * t.r * .55 : 0, oy = k ? -t.r * .2 : 0;
    Mx.compose(V.set(t.x + ox, t.h * .68 + oy, -t.z + oz), Qn.setFromAxisAngle(up, a), S3.set(rr2, rr2 * .95, rr2)); crowns.setMatrixAt(ci, Mx); crowns.setColorAt(ci, C3.set(tcol[(i + k) % 5])); ci++; } });
  crowns.count = ci; crowns.castShadow = true; sc.add(crowns);
  const cones = new T.InstancedMesh(keep(new T.ConeGeometry(1, 1, 9)), keep(new T.MeshStandardMaterial({color: '#2f5f2a', roughness: .9, flatShading: true})), Math.max(1, pines.length * 2));
  let pi = 0; pines.forEach(t => { for (let k = 0; k < 2; k++) { Mx.compose(V.set(t.x, t.h * (.5 + k * .28), -t.z), Qn.identity(), S3.set(t.r * (.95 - k * .3), t.h * (.55 - k * .1), t.r * (.95 - k * .3))); cones.setMatrixAt(pi++, Mx); } }); cones.count = pi; cones.castShadow = true; sc.add(cones);
  // les marques de départ
  for (const [x, c] of [[-3.5, '#2f62d0'], [3.5, '#f4d03f']]) { const m = new T.Mesh(keep(new T.SphereGeometry(.12, 10, 8)), keep(new T.MeshStandardMaterial({color: c, roughness: .4}))); m.position.set(x, .12, -2.5); m.castShadow = true; sc.add(m); }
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
  // la balle (avec son ombre), son halo de loin, la cible et la trajectoire prévue
  const ball = new T.Mesh(keep(new T.SphereGeometry(1, 20, 14)), keep(new T.MeshStandardMaterial({color: '#ffffff', roughness: .3, emissive: '#2a2a2a'}))); ball.castShadow = true; sc.add(ball);
  const halo = new T.Sprite(keep(new T.SpriteMaterial({map: K.glowT, color: '#fff7c8', transparent: true, depthWrite: false, depthTest: false, opacity: .9}))); halo.renderOrder = 9; sc.add(halo);
  const ring = new T.Mesh(keep(new T.RingGeometry(.8, 1, 48)), keep(new T.MeshBasicMaterial({color: '#ffd23f', transparent: true, opacity: .9, depthWrite: false, side: T.DoubleSide}))); ring.rotation.x = -Math.PI / 2; ring.renderOrder = 6; sc.add(ring);
  const ring2 = new T.Mesh(keep(new T.CircleGeometry(1, 48)), keep(new T.MeshBasicMaterial({color: '#ffd23f', transparent: true, opacity: .22, depthWrite: false}))); ring2.rotation.x = -Math.PI / 2; ring2.renderOrder = 6; sc.add(ring2);
  const dotM = keep(new T.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .9, depthWrite: false})), dotG = keep(new T.SphereGeometry(1, 8, 6)), dots = [];
  for (let i = 0; i < 34; i++) { const d = new T.Mesh(dotG, dotM); d.renderOrder = 7; sc.add(d); dots.push(d); }
  const trail = []; for (let i = 0; i < 40; i++) { const sp = new T.Sprite(keep(new T.SpriteMaterial({map: K.glowT, color: '#ffc43a', transparent: true, depthWrite: false, opacity: 0}))); sp.visible = false; sp.renderOrder = 8; sc.add(sp); trail.push(sp); }
  { const sT = keep(K.ctex(512, 256, (x, w, h) => {                  // le panneau du départ : n° du trou, par, distance, nom
      x.fillStyle = '#8a5a32'; x.fillRect(0, 0, w, h); x.fillStyle = '#f7efdc'; x.fillRect(14, 14, w - 28, h - 28); x.strokeStyle = '#1c1b3a'; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28);
      x.fillStyle = '#2f8a4a'; x.fillRect(18, 18, 150, h - 36); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '400 120px "Lilita One", sans-serif'; x.fillText(String(geo.i + 1), 93, h / 2 + 6);
      x.fillStyle = '#1c1b3a'; x.textAlign = 'left'; x.font = '400 54px "Lilita One", sans-serif'; x.fillText(`Par ${D.par} · ${D.L} m`, 192, h * .36); x.font = '800 38px Nunito, sans-serif'; x.fillText(D.name, 192, h * .68); }));
    const sg = new T.Group(), wood = keep(new T.MeshStandardMaterial({color: '#6b4426', roughness: .9}));
    for (const px of [-.8, .8]) { const post = new T.Mesh(keep(new T.BoxGeometry(.12, 1.4, .12)), wood); post.position.set(px, .7, 0); post.castShadow = true; sg.add(post); }
    const board = new T.Mesh(keep(new T.BoxGeometry(2.1, 1.05, .08)), [wood, wood, wood, wood, keep(new T.MeshStandardMaterial({map: sT, roughness: .8})), wood]); board.position.y = 1.45; board.castShadow = true; sg.add(board);
    sg.position.set(-3.4, 0, -5.5); sg.rotation.y = .3; sc.add(sg); }
  const golfer = gf3Golfer(T, col); sc.add(golfer); golfer.traverse(m => { if (m.isMesh) { dispose.push(m.geometry); dispose.push(m.material); } });
  return {sc, cam, sun, ball, halo, ring, ring2, dots, golfer, trail, tr: [], cloth, clothG, clothP, i: geo.i, cp: new T.Vector3(0, 30, 40), ct: new T.Vector3(0, 0, -60), fov: 52,
    dispose() { for (const o of dispose) { try { o.dispose(); } catch (e) { /* rien */ } } }};
}
// la 3D à l'écran : posée sous le canvas du jeu quand on joue (pas de copie à chaque image), sinon recopiée dans le canvas
function gf3Out(K, V, g, W, H) {
  const c2 = g.canvas, host = c2 && c2.isConnected && c2.parentNode && c2.parentNode.classList && c2.parentNode.classList.contains('mg-zone') ? c2.parentNode : null, el = K.r.domElement;
  const dpr = host ? Math.min(2, window.devicePixelRatio || 1) : Math.min(2, (g.getTransform ? g.getTransform().a : 1) || 1);
  let w = Math.round(W * dpr), h = Math.round(H * dpr); const s = Math.sqrt(1.05e6 / (w * h)); if (s < 1) { w = Math.round(w * s); h = Math.round(h * s); }
  if (K.cw !== w || K.ch !== h) { K.r.setSize(w, h, false); K.cw = w; K.ch = h; }
  V.cam.aspect = w / h; V.cam.updateProjectionMatrix();
  K.r.setScissorTest(false); K.r.setViewport(0, 0, w, h);
  if (host) {
    if (el.parentNode !== host) {
      if (K.mo) K.mo.disconnect();
      K.mo = new MutationObserver(() => { if (!c2.isConnected || c2.parentNode !== host || [...host.querySelectorAll('canvas')].some(c => c !== c2 && c !== el)) { K.mo.disconnect(); K.mo = null; if (el.parentNode === host) host.removeChild(el); } });
      K.mo.observe(host, {childList: true});
      host.style.position = 'relative'; host.insertBefore(el, c2.nextSibling); el.dataset.gl = '1'; c2.style.position = 'relative'; c2.style.zIndex = '1'; el.style.cssText = `position:absolute;left:${c2.offsetLeft}px;top:${c2.offsetTop}px;width:${W}px;height:${H}px;border-radius:22px;display:block;pointer-events:none;z-index:0`; }
    K.r.render(V.sc, V.cam); return;
  }
  if (el.parentNode) el.parentNode.removeChild(el);
  K.r.render(V.sc, V.cam); g.drawImage(el, 0, 0, w, h, 0, 0, W, H);
}
// ---------- un coup : la trajectoire (vol puis roulé), image par image à 60 i/s, et ce qui arrive à la fin
function gfRoll(geo, p, v, maxT, out, res, rnd) {                // le roulé : freinage du terrain, pente du green, le trou (qui avale ou recrache)
  const D = geo.D, vel = [...v]; let x = p[0], z = p[1];
  for (let i = 0; i < maxT * 240; i++) {
    const sf = geo.surf(x, z), sp = Math.hypot(vel[0], vel[1]), dec = GF_DEC[sf] || 4;
    if (sf === 'water' || sf === 'ob') { res.pen = 1; res.msg = sf; break; }
    if (sf === 'sand') { vel[0] = vel[1] = 0; break; }
    if (sf === 'green') { vel[0] += D.sl[0] * 1.2 / 240; vel[1] += D.sl[1] * 1.2 / 240; }
    const dc = Math.hypot(x - geo.cup[0], z - geo.cup[1]);
    if (dc < .11) { if (sp < 1.6) { x = geo.cup[0]; z = geo.cup[1]; res.holed = true; break; } const a = (rnd() - .5) * 1.1, c = Math.cos(a), s = Math.sin(a), nx = vel[0] * c - vel[1] * s, nz = vel[0] * s + vel[1] * c; vel[0] = nx * .55; vel[1] = nz * .55; res.lip = true; }
    const ns = Math.max(0, sp - dec / 240); if (sp > 0) { vel[0] *= ns / sp; vel[1] *= ns / sp; }
    if (ns < .03) { vel[0] = vel[1] = 0; break; }
    x += vel[0] / 240; z += vel[1] / 240; if (i % 4 === 0) out.push([x, z, 0]);
  }
  out.push([x, z, 0]); return [x, z];
}
const gfPuttV = (pw, pmax) => Math.sqrt(2 * GF_DEC.green * Math.max(.02, pw) * pmax);
function gfShot(geo, from, th, club, power, err0, lie, wind, rnd, pmax) {
  const D = geo.D, dir = [Math.sin(th), Math.cos(th)], right = [Math.cos(th), -Math.sin(th)], pts = [];
  const res = {pts, rest: null, pen: 0, holed: false, msg: '', back: null, carry: 0};
  if (club.putt) {
    const v0 = gfPuttV(power, pmax); pts.push([from[0], from[1], 0]); res.rest = gfRoll(geo, from, [dir[0] * v0, dir[1] * v0], 14, pts, res, rnd);
  } else {
    const lf = (GF_LIE[lie] || 1) * (club.n === 'Sand' && lie === 'sand' ? 1.85 : 1) * (club.n === 'Driver' && lie !== 'tee' ? .9 : 1);
    const err = err0 + (lie === 'rough' ? (rnd() - .5) * .05 : lie === 'deep' ? (rnd() - .5) * .12 : lie === 'sand' ? (rnd() - .5) * .07 : 0);
    let Dc = Math.max(1, Math.min(power, 1) * club.c * Math.min(1.2, lf) * (1 + Math.max(0, power - 1) * .7));
    const T = 1.25 + Dc / 100, wa = wind[0] * dir[0] + wind[1] * dir[1];
    Dc = Math.max(1, Dc + wa * T * .5); res.carry = Dc;
    const lat = err * Dc * 1.1, drift = [(wind[0] - dir[0] * wa) * T * .48, (wind[1] - dir[1] * wa) * T * .48], apex = Math.max(2, Dc * club.h);
    const P = k => [from[0] + dir[0] * Dc * k + right[0] * lat * k * k + drift[0] * k, from[1] + dir[1] * Dc * k + right[1] * lat * k * k + drift[1] * k, 4 * apex * k * (1 - k)];
    const n = Math.max(2, Math.round(T * 60)); let hit = null;
    for (let i = 0; i <= n; i++) {
      const p = P(i / n); pts.push(p);
      if (!hit && p[2] < 14 && i > 3) for (const t of geo.trees) { const dx = p[0] - t.x, dz = p[1] - t.z; if (dx * dx + dz * dz < t.r * t.r * .7 && p[2] > t.h * .38 && p[2] < t.h * 1.02) { hit = p; break; } }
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
        const rm = {tee: 1, fairway: 1, fringe: .7, green: .5, rough: .25, deep: .1, sand: 0}[sf] || .5, R = Dc * club.r * rm * (.85 + Math.min(1, power) * .3);
        const vd = [dir[0] * Dc + right[0] * lat * 2 + drift[0], dir[1] * Dc + right[1] * lat * 2 + drift[1]], vl = Math.hypot(vd[0], vd[1]) || 1, v0 = Math.sqrt(2 * (GF_DEC[sf] || 3.2) * Math.max(0, R));
        for (let i = 1; i <= 10; i++) pts.push([L[0] + vd[0] / vl * R * .06 * i / 10, L[1] + vd[1] / vl * R * .06 * i / 10, Math.max(0, apex * .05 * Math.sin(i / 10 * Math.PI))]);
        const p1 = pts[pts.length - 1];
        res.rest = R > .2 ? gfRoll(geo, [p1[0], p1[1]], [vd[0] / vl * v0 * .94, vd[1] / vl * v0 * .94], 10, pts, res, rnd) : [p1[0], p1[1]];
      }
    }
  }
  if (res.pen) {                                                  // dans l'eau : on rejoue au bord (+1) ; hors limites : du même endroit (+1)
    if (res.msg === 'water') { let [x, z] = res.rest; const bx = from[0] - x, bz = from[1] - z, bl = Math.hypot(bx, bz) || 1; for (let i = 0; i < 300 && geo.surf(x, z) === 'water'; i++) { x += bx / bl; z += bz / bl; } res.back = [x + bx / bl * 2, z + bz / bl * 2]; }
    else res.back = [...from];
  }
  return res;
}
// le club conseillé, et où viser par défaut : le drapeau s'il est à portée, sinon le fairway à la bonne distance (devant soi)
function gfAuto(geo, ball, lie) {
  const d = Math.hypot(geo.cup[0] - ball[0], geo.cup[1] - ball[1]), toCup = Math.atan2(geo.cup[0] - ball[0], geo.cup[1] - ball[1]);
  if (lie === 'green' || ((lie === 'fringe' || lie === 'fairway' || lie === 'rough') && d < 14 && lie !== 'rough') || (lie === 'fringe' && d < 22)) return {ci: 7, th: toCup};
  const carry = k => GF_CLUBS[k].c * Math.min(1.2, (GF_LIE[lie] || 1) * (k === 6 && lie === 'sand' ? 1.85 : 1) * (k === 0 && lie !== 'tee' ? .9 : 1));
  let ci = -1; for (let k = 6; k >= 0; k--) { if (lie === 'sand' && k < 5) continue; if (carry(k) >= d * .98) { ci = k; break; } }
  if (ci < 0) ci = lie === 'tee' ? 0 : lie === 'sand' ? 5 : 1;
  const reach = carry(ci) * .96;
  if (d <= reach * 1.03) return {ci, th: toCup};
  const n = geo.near(ball[0], ball[1]); let best = null;
  for (let s = n.s + 5; s <= geo.len; s += 2) { const p = geo.at(s), dd = Math.hypot(p.x - ball[0], p.z - ball[1]); if (dd >= reach) { best = p; break; } }
  return {ci, th: best ? Math.atan2(best.x - ball[0], best.z - ball[1]) : toCup};
}
const gfPmax = (geo, ball) => Math.max(3, Math.min(25, Math.ceil(Math.hypot(geo.cup[0] - ball[0], geo.cup[1] - ball[1]) * 1.6 + 1)));
// les coups d'un bot qui fait pile n au trou (des arcs simples, sans la physique)
function gfBotHole(geo, n, r) {
  const D = geo.D, cup = geo.cup, shots = [], m0 = D.par - 2;
  const p = n === 1 ? 0 : n <= m0 ? 0 : Math.min(n - 1, n - m0 >= 2 ? (n >= D.par + 2 && r() < .35 ? 3 : 2) : 1);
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
  pos.forEach((to, i) => { const dd = Math.hypot(to[0] - from[0], to[1] - from[1]), putt = geo.surf(from[0], from[1]) === 'green' && i >= f; shots.push({from, to, putt, holed: i === pos.length - 1, T: putt ? .5 + dd / 6 : .7 + dd / 150, apex: putt ? 0 : Math.max(2, dd * .16), wait: .55 + r() * .35}); from = to; });
  return shots;
}
const GF_PH = ['intro', 'aim', 'drag', 'move', 'rest', 'holed', 'end'];
function golfScene(cfg, q) {
  const PL = gfPlan(cfg), geos = PL.map(h => gfGeo(h.i, h.cup)), parTot = PL.reduce((a, h) => a + GF_HOLES[h.i].par, 0);
  let W, H, S, fx, ban, K = null, V = null, plan = null, this_ = null, lastT = 0, fdt = 1 / 60; const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const clubBox = () => [W * .03, H * .905, W * .5, H * .068], cy0 = (by, bh) => by + bh / 2, pp = [];
  const pop = (x, y, txt, col) => pp.push({x, y, txt, col, t: 0});
  const inClub = (x, y) => { const [bx, by, bw, bh] = clubBox(); return x > bx - 6 && x < bx + bw + 6 && y > by - 8 && y < by + bh + 8; };
  const geo = () => geos[Math.min(S.hi, GF_N - 1)], hole = () => GF_HOLES[PL[Math.min(S.hi, GF_N - 1)].i], wind = () => PL[Math.min(S.hi, GF_N - 1)].wind;
  const club = () => GF_CLUBS[S.ci];
  const loud = () => !this_._ghost && !this_.mode;
  const lieF = () => { const cl = club(); return (GF_LIE[S.lie] || 1) * (cl.n === 'Sand' && S.lie === 'sand' ? 1.85 : 1) * (cl.n === 'Driver' && S.lie !== 'tee' ? .9 : 1); };
  const carryOf = pw => { const cl = club(); return cl.putt ? pw * S.pmax : Math.min(pw, 1) * cl.c * Math.min(1.2, lieF()) * (1 + Math.max(0, pw - 1) * .7); };
  function startHole(t) {
    S.ball = [0, 0]; S.lie = 'tee'; S.strokes = 0; S.ph = 'intro'; S.phT = t; S.pts = null; S.bi = 0; S.pull = 0;
    const a = gfAuto(geo(), S.ball, 'tee'); S.ci = a.ci; S.aim = a.th; S.pmax = gfPmax(geo(), S.ball);
    if (loud()) { const D = hole(); ban.show(`Trou ${S.hi + 1}/${GF_N} · Par ${D.par}`, DS.gold, `« ${D.name} » · ${D.L} m`, 2.2); L.snd('whistle'); }
  }
  function toAim(t) { const a = gfAuto(geo(), S.ball, S.lie); S.ci = a.ci; S.aim = a.th; S.pmax = gfPmax(geo(), S.ball); S.ph = 'aim'; S.phT = t; S.pull = 0; }
  function shoot(t, power) {
    S.strokes++; this_.urgent = true; S.power = power; S.swingT = t;
    const rnd = mulberry(((cfg.seed >>> 0) + S.hi * 977 + S.strokes * 131 + Math.round(power * 1000) + Math.round(S.aim * 1000)) >>> 0);
    const forced = !club().putt && power > 1, err = forced ? (rnd() < .5 ? -1 : 1) * (.04 + (power - 1) / .15 * .12) : 0;
    const r = gfShot(geo(), S.ball, S.aim, club(), power, err, S.lie, wind(), rnd, S.pmax);
    S.shot = r; S.pts = r.pts; S.mvT = t + (club().putt ? .12 : .2); S.ph = 'move';
    if (loud()) { L.snd(club().putt ? 'tok' : 'swish'); if (forced) pop(W / 2, H * .62, 'Forcé !', DS.bad); }
  }
  function endShot(t) {
    const r = S.shot, D = hole();
    if (r.holed) {
      S.ball = [...geo().cup]; S.ph = 'holed'; S.phT = t; const d = S.strokes - D.par;
      if (loud()) { ban.show(S.strokes === 1 ? 'TROU EN UN !' : gfTerm(d), d < 0 ? DS.good : d === 0 ? '#fff' : DS.bad, `${S.strokes} coup${S.strokes > 1 ? 's' : ''}`, 2); L.snd(d <= 0 ? 'cheer' : 'ding'); if (d < 0) L.snd('fanfare'); fx.burst(W / 2, H * .45, d < 0 ? 46 : 28, {kind: 'confetti', cols: [DS.gold, '#ffffff', DS.good, mcol], sp: 280, life: 1.2, grav: 260}); if (d < 0) fx.burst(W / 2, H * .45, 16, {kind: 'star', cols: [DS.gold, '#fff'], sp: 200, life: .9, grav: 120, sz: 7}); }
      return;
    }
    if (r.pen) { S.strokes++; S.ball = r.back; S.lie = geo().surf(S.ball[0], S.ball[1]); if (loud()) { ban.show(r.msg === 'water' ? 'Plouf !' : 'Hors limites !', DS.bad, '+1 coup de pénalité', 1.6); L.snd(r.msg === 'water' ? 'splash' : 'buzz'); } }
    else { S.ball = [...r.rest]; S.lie = geo().surf(S.ball[0], S.ball[1]); if (loud()) { const m = r.lip ? 'Il ressort !' : r.msg === 'tree' ? 'Dans les arbres !' : S.lie === 'sand' ? 'Bunker…' : S.lie === 'green' ? (club().putt ? '' : 'Sur le green !') : S.lie === 'fairway' ? 'Fairway' : S.lie === 'rough' ? 'Rough' : S.lie === 'deep' ? 'Sous les arbres' : ''; if (m) pop(W / 2, H * .36, m, S.lie === 'green' || S.lie === 'fairway' ? DS.good : '#ffb35a'); } }
    if (S.strokes >= D.par + GF_CAP) { S.ph = 'holed'; S.phT = t; S.strokes = D.par + GF_CAP; if (loud()) ban.show('Balle ramassée', DS.bad, `${S.strokes} coups`, 1.6); return; }
    S.ph = 'rest'; S.phT = t;
  }
  function nextHole(t) { S.card.push(S.strokes); S.shots++; S.hi++; if (S.hi >= GF_N) { S.ph = 'end'; S.phT = t; if (loud()) L.snd('fanfare'); } else startHole(t); }
  const total = () => S.card.reduce((a, b) => a + b, 0);
  const value = () => { if (S.card.length >= GF_N) return total(); let v = total(); for (let k = S.card.length; k < GF_N; k++) v += GF_HOLES[PL[k].i].par + GF_CAP; return v; };
  return {
    dur: 600, skin: 'ds', hint: 'Tire vers le bas pour armer (comme un lance-pierre), lâche pour frapper · glisse sur le côté pour viser',
    bar: () => 1 - Math.min(GF_N, S.hi) / GF_N,
    init(w, h) { W = w; H = h; this_ = this; S = {hi: 0, card: [], ci: 0, aim: 0, ph: 'intro', phT: 0, ball: [0, 0], lie: 'tee', strokes: 0, drag: null, swingT: -9, pull: 0, pmax: 10, shots: 0, firstDone: false}; fx = mkFx2(); ban = dsBanner(); pp.length = 0; this._bump = dsBump(); if (!this._ghost) pops.length = 0; startHole(0); },
    down(x, y, t) {
      if (this.mode) return;
      if (S.ph === 'intro') { if (t - S.phT > .3) toAim(t); return; }
      if ((S.ph === 'holed' && t - S.phT > 1) || (S.ph === 'rest' && t - S.phT > .3)) { S.phT = -99; return; }
      if (S.ph !== 'aim') return;
      if (inClub(x, y)) { const [bx, , bw] = clubBox(), back = x < bx + bw * .3; if (club().putt) S.ci = back ? 7 : 6; else S.ci = back ? Math.max(0, S.ci - 1) : Math.min(7, S.ci + 1); if (S.ci === 7) S.pmax = gfPmax(geo(), S.ball); L.snd('tok'); return; }
      S.drag = {x0: x, y0: y, x, y, a0: S.aim}; S.ph = 'drag'; S.pull = 0; ban.hide();
    },
    move(x, y) {
      if (this.mode || !S.drag || S.ph !== 'drag') return;
      S.drag.x = x; S.drag.y = y; const putt = club().putt;
      S.pull = Math.max(0, Math.min(putt ? 1 : 1.15, (y - S.drag.y0) / (H * (putt ? .3 : .32))));
      S.aim = S.drag.a0 - (x - S.drag.x0) / W * (putt ? .75 : .6);
    },
    up(x, y, t) {
      if (this.mode || S.ph !== 'drag') return;
      const p = S.pull; S.drag = null;
      if (p >= .05) { S.firstDone = true; shoot(t, p); } else { S.ph = 'aim'; S.pull = 0; }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) {                          // le bot : ses coups prévus, joués comme des arcs
        if (S.ph === 'intro' && t - S.phT > 1.4) { S.ph = 'aim'; S.phT = t; S.bi = 0; }
        const shots = plan.holes[S.hi];
        if (S.ph === 'aim' && shots && S.bi < shots.length) { const sh = shots[S.bi]; S.ci = sh.putt ? 7 : gfAuto(geo(), S.ball, S.lie).ci; S.aim = Math.atan2(sh.to[0] - sh.from[0], sh.to[1] - sh.from[1]); }
        if (S.ph === 'aim' && shots && t - S.phT > shots[S.bi].wait) { const sh = shots[S.bi]; S.strokes++; S.ph = 'move'; S.mvT = t + .2; S.swingT = t; S.power = .8; S.botShot = sh; }
        if (S.ph === 'move' && S.botShot && t - S.mvT >= S.botShot.T) { const sh = S.botShot; S.ball = [...sh.to]; S.botShot = null; S.bi++; if (sh.holed) { S.ph = 'holed'; S.phT = t; } else { S.lie = geo().surf(S.ball[0], S.ball[1]); S.ph = 'aim'; S.phT = t; } }
        if (S.ph === 'holed' && t - S.phT > 1) nextHole(t);
        if (S.ph === 'end' && t - S.phT > 1) this.over = true;
        return;
      }
      if (S.ph === 'intro' && S.lt !== undefined && t - S.lt > .3) S.phT += t - S.lt - dt;   // (la 3D met un moment à se monter : l'intro ne file pas pendant ce temps)
      S.lt = t;
      if (S.ph === 'intro' && t - S.phT > 2.8) toAim(t);
      if (S.ph === 'move' && S.pts && (t - S.mvT) * 60 >= S.pts.length - 1) endShot(t);
      if (S.ph === 'rest' && (t - S.phT > 1.2 || S.phT < 0)) toAim(t);
      if (S.ph === 'holed' && (t - S.phT > 3.2 || S.phT < 0)) nextHole(t);
      if (S.ph === 'end' && t - S.phT > 3.5) this.over = true;
    },
    ballPos(t) {                                                 // où est la balle (en vol, au roulé, ou posée)
      if (S.ph === 'move' && S.botShot) { const sh = S.botShot, k = clamp01((t - S.mvT) / sh.T), e = sh.putt ? 1 - (1 - k) * (1 - k) : k; return [lerp(sh.from[0], sh.to[0], e), lerp(sh.from[1], sh.to[1], e), 4 * sh.apex * k * (1 - k)]; }
      if (S.ph === 'move' && S.pts) { const f = Math.max(0, Math.min(S.pts.length - 1, (t - S.mvT) * 60)), i = Math.floor(f), a = S.pts[i], b = S.pts[Math.min(i + 1, S.pts.length - 1)], u = f - i; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
      return [S.ball[0], S.ball[1], 0];
    },
    preview() {                                                  // ce que le coup va donner (sans le vent) : le point de chute, ou le début du roulé du putt
      const cl = club(), pw = S.ph === 'drag' && S.pull >= .03 ? S.pull : 1, th = S.aim, dist = carryOf(pw);
      if (cl.putt) {
        const res = {}, pts = [[S.ball[0], S.ball[1], 0]], v0 = gfPuttV(pw, S.pmax);
        gfRoll(geo(), S.ball, [Math.sin(th) * v0, Math.cos(th) * v0], 14, pts, res, () => .5);
        const act = S.ph === 'drag' && S.pull >= .03, L0 = Math.min(S.pmax, Math.hypot(geo().cup[0] - S.ball[0], geo().cup[1] - S.ball[1]) + .6), idle = []; for (let i = 0; i <= 24; i++) idle.push([S.ball[0] + Math.sin(th) * L0 * i / 24, S.ball[1] + Math.cos(th) * L0 * i / 24, 0]);
        return {putt: true, pts: act ? pts.slice(0, Math.max(2, Math.floor(pts.length * .55))) : idle, end: pts[pts.length - 1], dist: pw * S.pmax, active: act};
      }
      const land = [S.ball[0] + Math.sin(th) * dist, S.ball[1] + Math.cos(th) * dist];
      return {putt: false, land, dist, apex: Math.max(2, dist * cl.h), active: S.ph === 'drag' && S.pull >= .03};
    },
    draw(g, t) {
      fdt = Math.max(0, Math.min(.15, t - lastT)); lastT = t;
      const G = geo(), D = hole(), bp = this.ballPos(t);
      if (!K && K !== false) K = gf3Kit() || false;
      if (K) {
        try {
          if (!V || V.dead || V.i !== G.i || V.gi !== S.hi) { if (V && !V.dead) { V.dead = true; V.dispose(); } V = gf3Hole(K, G, mcol); V.gi = S.hi; V.snap = true; K.live = (K.live || []).filter(o => !o.dead); K.live.push(V); while (K.live.length > 3) { const o = K.live.shift(); o.dead = true; o.dispose(); } }
          this.draw3(t, G, D, bp); gf3Out(K, V, g, W, H);
        } catch (e) { console.warn('golf 3D', e); K = false; V = null; }
      }
      if (!K) this.draw2(g, t, G, D, bp);
      this.hud(g, t, G, D, bp);
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += fdt; if (p.t > 1.1 || window.__thumbClean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .8 ? (1.1 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 30, W * .065 * (p.t < .12 ? .6 + p.t / .12 * .4 : 1), p.col, {out: DS.ink, ow: 4.5, sh: false}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .4, fdt, W * .08);
    },
    draw3(t, G, D, bp) {
      const dt = V.lt === undefined ? 1 / 60 : Math.max(0, Math.min(.6, t - V.lt)); V.lt = t;
      const T = K.T, th = S.aim, dir = new T.Vector3(Math.sin(th), 0, -Math.cos(th)), rv = new T.Vector3(Math.cos(th), 0, Math.sin(th)), B = new T.Vector3(bp[0], bp[2], -bp[1]), O = new T.Vector3(S.ball[0], 0, -S.ball[1]);
      const puttNow = club().putt && S.ph !== 'move', puttMove = S.ph === 'move' && (S.botShot ? S.botShot.putt : club().putt), aiming = S.ph === 'aim' || S.ph === 'drag';
      const pv = aiming ? this.preview() : null;
      // la caméra
      let gp, gt, fov = 52, kk = 3.5;
      if (S.ph === 'intro') {
        const u = clamp01((t - S.phT) / 2.7), e = easeIO(u), mid = G.at(G.len * .55), tg = Math.min(carryOf(1), 150) * .75;
        const p0 = O.clone().addScaledVector(dir, -40), p1 = O.clone().addScaledVector(dir, -12.5), t0 = new T.Vector3(mid.x, 0, -mid.z), t1 = O.clone().addScaledVector(dir, tg);
        p0.y = 95; p1.y = 5.2; gp = p0.lerp(p1, e); gp.y = lerp(95, 5.2, Math.pow(e, .8)); gt = t0.lerp(t1, e); fov = lerp(60, 54, e); kk = 30;
      } else if (puttMove) {
        gp = O.clone().addScaledVector(dir, -6.6).addScaledVector(rv, 1.5); gp.y = 3.1; gt = B.clone().lerp(O, .3); fov = 46; kk = 3;
      } else if (S.ph === 'move') {
        const fd = new T.Vector3(Math.sin(S.aim), 0, -Math.cos(S.aim)), end = S.botShot ? S.botShot.to : S.shot && S.shot.rest ? S.shot.rest : S.ball, Ld = new T.Vector3(end[0], 0, -end[1]);
        const fr = new T.Vector3(Math.cos(S.aim), 0, Math.sin(S.aim));
        gp = B.clone().addScaledVector(fd, -18).addScaledVector(fr, 5.5); gp.y = Math.max(6, bp[2] * .55 + 7); gt = B.clone().lerp(Ld, .35); gt.y = bp[2] * .6; kk = 4;
      } else if (S.ph === 'holed' || S.ph === 'end') {
        const a = t * .35; gp = new T.Vector3(G.cup[0] + Math.sin(a) * 7.5, 3, -G.cup[1] + Math.cos(a) * 7.5); gt = new T.Vector3(G.cup[0], .4, -G.cup[1]); kk = 2.2;
      } else if (puttNow) {
        const look = Math.min(Math.hypot(G.cup[0] - S.ball[0], G.cup[1] - S.ball[1]), 9);
        gp = O.clone().addScaledVector(dir, -6.6).addScaledVector(rv, 1.5); gp.y = 3.1; gt = O.clone().addScaledVector(dir, Math.max(1.5, look * .75)); gt.y = 0; fov = 46; kk = 5;
      } else {
        const tgt = pv ? Math.min(pv.dist, 150) : 60;
        gp = O.clone().addScaledVector(dir, -12.5); gp.y = 5.2; gt = O.clone().addScaledVector(dir, tgt * .75); gt.y = 0; fov = 54; kk = 5;
      }
      if (window.__golfThumbCam) { gp = O.clone().addScaledVector(dir, -4.5).addScaledVector(rv, 3.8); gp.y = 1.7; gt = O.clone().addScaledVector(dir, 10).addScaledVector(rv, -6.5); gt.y = 1.9; fov = 50; kk = 99; }   // (la vignette)
      if (S.ph !== 'intro' && S.ph !== 'holed' && S.ph !== 'end') {
        const from = (S.ph === 'move' ? B : O).clone(); from.y += 1.2; let hit = null;
        const hitAt = (x, y, z, m) => { for (const tr of G.trees) { const dx = x - tr.x, dz = -z - tr.z, rr2 = tr.r + m; if (dx * dx + dz * dz < rr2 * rr2 && y < tr.h * 1.08 + 1) return tr; } return null; }, blocked = p => hitAt(p.x, p.y, p.z, 2.2) || hitAt((p.x + from.x) / 2, (p.y + from.y) / 2, (p.z + from.z) / 2, .6);
        for (let k = 0; k < 7 && (hit = blocked(gp)); k++) { const y = gp.y; gp.lerp(from, .28); gp.y = Math.max(y * .9, from.y + 1); }
        if (hit) gp.y = Math.max(gp.y, hit.h * 1.12 + 2);
      }
      const a = V.snap ? 1 : 1 - Math.exp(-dt * kk); V.cp.lerp(gp, a); V.ct.lerp(gt, a); V.snap = false;
      V.cam.position.copy(V.cp); V.cam.lookAt(V.ct); V.fov = lerp(V.fov, fov, a); V.cam.fov = V.fov;
      const fc = V.ct.clone().lerp(B, .5); V.sun.position.set(fc.x - 70, 140, fc.z + 50); V.sun.target.position.copy(fc); V.sun.target.updateMatrixWorld();
      // la balle et son halo
      const dc = V.cam.position.distanceTo(B), br = Math.max(.05, Math.min(.42, dc * .0034));
      V.ball.position.set(B.x, B.y + br, B.z); V.ball.scale.setScalar(br);
      const vis = !(S.ph === 'holed' || S.ph === 'end'); V.ball.visible = vis; V.halo.visible = vis;
      V.halo.position.copy(V.ball.position); V.halo.scale.setScalar(Math.max(.4, dc * .026)); V.halo.material.opacity = clamp01((dc - 16) / 30) * .8;
      // la traînée de la balle en vol, et l'impact quand elle retombe (herbe, sable, eau)
      const flying = S.ph === 'move' && !puttMove && bp[2] > .05;
      if (flying) { V.tr.push(V.ball.position.clone()); if (V.tr.length > V.trail.length) V.tr.shift(); } else if (S.ph !== 'move') V.tr.length = 0;
      V.trail.forEach((sp, i) => { const p = V.tr[V.tr.length - 1 - i]; if (!p || !flying || window.__thumbClean) { sp.visible = false; return; } sp.visible = true; sp.position.copy(p); const k = 1 - i / V.trail.length, d2 = V.cam.position.distanceTo(p); sp.scale.setScalar(Math.max(.35, d2 * .016) * (.35 + k * .65)); sp.material.opacity = .9 * k; });
      if (S.ph === 'move' && V.pz > .5 && bp[2] <= .05 && !puttMove) V.landing = G.surf(bp[0], bp[1]);
      V.pz = S.ph === 'move' ? bp[2] : 0;
      // le golfeur et son swing
      const swingU = (t - S.swingT) / .2, showG = aiming || (S.ph === 'move' && t - S.swingT < 1.3) || (S.ph === 'intro' && t - S.phT > 2.1), gol = V.golfer; gol.visible = showG;
      if (showG) {
        const pk = puttNow || puttMove ? .42 : 1, base = O.clone().addScaledVector(rv, -(pk < 1 ? .55 : .8));
        gol.position.copy(base); gol.rotation.y = Math.atan2(rv.x, rv.z);
        let ang = 0, hip = 0;
        if (S.ph === 'drag') { ang = -2.4 * Math.min(1.1, S.pull) * pk; hip = -.45 * Math.min(1, S.pull) * pk; }
        else if (S.ph === 'move') { const p0 = -2.4 * Math.min(1.1, S.power || .8) * pk; if (swingU < 1) { ang = lerp(p0, 0, swingU * swingU); hip = lerp(-.45 * pk, 0, swingU); } else { const u2 = Math.min(1, (swingU - 1) / 1.6); ang = lerp(0, 2.5 * pk, easeOut(u2)); hip = lerp(0, .55 * pk, easeOut(u2)); } }
        gol.userData.arms.rotation.z = ang; gol.userData.hips.rotation.y = hip;
      }
      // la cible et la trajectoire prévue
      V.ring.visible = V.ring2.visible = !!pv && !window.__thumbClean; V.dots.forEach(d => { d.visible = false; });
      if (pv && !window.__thumbClean) {
        const op = pv.active ? 1 : .55;
        V.ring.material.opacity = .9 * op; V.dotM = V.dots[0].material; V.dotM.opacity = .85 * op;
        if (pv.putt) {
          const e = pv.end; V.ring.position.set(e[0], .04, -e[1]); V.ring.scale.setScalar(.28); V.ring2.position.copy(V.ring.position); V.ring2.scale.setScalar(.28); V.ring.visible = V.ring2.visible = pv.active;
          const n = Math.min(V.dots.length, pv.pts.length), step = Math.max(1, Math.floor(pv.pts.length / V.dots.length));
          for (let i = 0; i < n; i++) { const p = pv.pts[Math.min(pv.pts.length - 1, i * step)], d = V.dots[i]; d.visible = true; d.position.set(p[0], .04, -p[1]); d.scale.setScalar(Math.max(.035, d.position.distanceTo(V.cam.position) * .0075)); }
        } else {
          const rs = Math.max(1.4, pv.dist * .04); V.ring.position.set(pv.land[0], .05, -pv.land[1]); V.ring.scale.setScalar(rs); V.ring2.position.copy(V.ring.position); V.ring2.scale.setScalar(rs);
          const n = V.dots.length;
          for (let i = 0; i < n; i++) { const k = (i + 1) / (n + 1), d = V.dots[i]; d.visible = true; d.position.set(S.ball[0] + Math.sin(th) * pv.dist * k, 4 * pv.apex * k * (1 - k) + .08, -(S.ball[1] + Math.cos(th) * pv.dist * k)); d.scale.setScalar(Math.max(.03, Math.min(.45, d.position.distanceTo(V.cam.position) * .0045))); }
        }
      }
      // le drapeau flotte au vent
      const P = V.clothG.attributes.position, wv = wind(), ws = Math.hypot(wv[0], wv[1]);
      for (let i = 0; i < P.count; i++) { const x0 = V.clothP[i * 3], y0 = V.clothP[i * 3 + 1], u = (x0 + .375) / .75; P.setXYZ(i, x0, y0 - u * .05, Math.sin(t * (4 + ws) - u * 5) * .08 * u * (.4 + ws * .15)); }
      P.needsUpdate = true; const fa = ws > .3 ? Math.atan2(wv[1], wv[0]) : 0; V.cloth.rotation.y = fa; V.cloth.position.set(G.cup[0] + Math.cos(fa) * .38, 2.15, -G.cup[1] - Math.sin(fa) * .38);
      // où est la balle à l'écran (pour la repérer de loin)
      const sp = V.ball.position.clone().project(V.cam); V.bscr = [(sp.x * .5 + .5) * W, (-sp.y * .5 + .5) * H, sp.z < 1];
      if (V.landing && loud()) { const [sx, sy, ok] = V.bscr, sf = V.landing; V.landing = null;
        if (ok && sx > -20 && sx < W + 20 && sy > 0 && sy < H) {
          if (sf === 'water') { fx.burst(sx, sy, 22, {kind: 'dot', cols: ['#bfe6ff', '#ffffff', '#6fc0f0'], sp: 170, life: .7, grav: 420, up: 120, sz: 3.5}); fx.ring(sx, sy, '#ffffff', 26, .6, 3, .35); }
          else if (sf === 'sand') fx.puff(sx, sy, 9, 'rgba(240,214,160,.9)', 6);
          else { fx.burst(sx, sy, 10, {kind: 'dot', cols: ['#8fdc6a', '#5fae45', '#d8f0b0'], sp: 90, life: .5, grav: 300, up: 60, sz: 2.5}); fx.ring(sx, sy, 'rgba(255,255,255,.8)', 18, .45, 2, .35); }
        } }
    },
    draw2(g, t, G, D, bp) {                                      // sans WebGL : le même parcours vu de dessus, tourné dans l'axe du tir
      const cv = gfPaint(G, 1024), [x0, , , z1] = G.ext, k = cv.width / (G.ext[1] - x0), putt = club().putt;
      const sc = (putt ? 9 : S.ph === 'move' ? 2.2 : 2.6) * W / 360, cx = bp[0], cz = bp[1], rot = S.ph === 'intro' ? 0 : -S.aim;
      g.save(); g.fillStyle = '#3a7230'; g.fillRect(0, 0, W, H);
      g.translate(W / 2, H * .62); g.rotate(rot); g.scale(sc / k, sc / k); g.drawImage(cv, -(cx - x0) * k, -(z1 - cz) * k); g.restore();
      const toS = (x, z) => { const dx = (x - cx) * sc, dz = (z - cz) * sc, c = Math.cos(rot), s = Math.sin(rot); return [W / 2 + dx * c + dz * s, H * .62 + (dx * s - dz * c)]; };
      for (const tr of G.trees) { const [x, y] = toS(tr.x, tr.z); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue; circ(g, x + 3, y + 3, tr.r * sc, 'rgba(0,0,0,.25)'); circ(g, x, y, tr.r * sc, tr.pine ? '#2f5f2a' : '#4a8538'); }
      const [fxp, fy] = toS(G.cup[0], G.cup[1]); line(g, fxp, fy, fxp, fy - 22, '#fff', 2); rr(g, fxp, fy - 22, 14, 9, 2, '#e63946');
      if (S.ph === 'aim' || S.ph === 'drag') { const pv = this.preview(), e = pv.putt ? pv.end : pv.land, [ax, ay] = toS(e[0], e[1]); g.setLineDash([4, 6]); line(g, W / 2, H * .62, ax, ay, 'rgba(255,255,255,.85)', 2); g.setLineDash([]); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(ax, ay, 8, 0, 7); g.stroke(); }
      const [bx, by] = toS(bp[0], bp[1]); circ(g, bx + 2, by + 2, 4 + bp[2] * .25, 'rgba(0,0,0,.3)'); circ(g, bx, by - bp[2] * .8, 4 + bp[2] * .12, '#fff');
    },
    hud(g, t, G, D, bp) {
      if (window.__thumbClean) return;                            // la vignette de la salle d'arcade : la 3D seule
      const ink = DS.ink, f = DS.body;
      // en haut à gauche : moi, le trou, son nom
      { const x = W * .03, y = H * .014, w = W * .62, h = H * .08, r = h * .3;
        dsPanel(g, x, y, w, h, {fill: DS.paper, r: 14, lip: 3});
        dsPortrait(g, me, x + r + 9, y + h / 2, r, {col: mcol});
        dsText(g, `Trou ${Math.min(S.hi + 1, GF_N)}/${GF_N} · Par ${D.par}`, x + r * 2 + 18, y + h * .36, H * .026, ink, {a: 'left', sh: false, mw: w - r * 2 - 26});
        dsText(g, `« ${D.name} » · ${D.L} m · n° ${PL[Math.min(S.hi, 2)].i + 1} à Montal`, x + r * 2 + 18, y + h * .72, H * .0155, DS.ink2, {f, a: 'left', sh: false, mw: w - r * 2 - 26}); }
      // en haut à droite : les coups et le score sur le par
      { const x = W * .67, y = H * .014, w = W * .3, h = H * .08, rel = S.card.reduce((a, b, i) => a + b - GF_HOLES[PL[i].i].par, 0);
        dsPanel(g, x, y, w, h, {fill: DS.paper, r: 14, lip: 3});
        const n = S.ph === 'end' ? total() : S.strokes, bs = this._bump ? this._bump(n, t) : 1; g.save(); g.translate(x + w * .27, y + h * .43); g.scale(bs, bs); dsText(g, String(n), 0, 0, H * .036, ink, {sh: false}); g.restore();
        dsText(g, S.ph === 'end' ? 'total' : 'coups', x + w * .27, y + h * .8, H * .0135, DS.ink2, {f, sh: false});
        const rc = rel < 0 ? DS.good : rel > 0 ? DS.bad : '#e9e4d6', rw = w * .38, rh = h * .5;
        dsPanel(g, x + w * .56, y + h * .18, rw, rh, {fill: rc, r: rh / 2, lip: 2, ew: 1.8});
        dsText(g, rel === 0 ? 'par' : (rel > 0 ? '+' : '') + rel, x + w * .56 + rw / 2, y + h * .18 + rh / 2 + 1, rh * .55, rel === 0 ? ink : '#fff', {sh: false});
        dsText(g, 'score', x + w * .56 + rw / 2, y + h * .82, H * .0135, DS.ink2, {f, sh: false}); }
      if (S.ph === 'end') { this.card(g, true); return; }
      if (S.ph === 'holed' && t - S.phT > 1.3) { this.card(g, false); return; }
      if (S.ph === 'intro') { dsPill(g, W / 2, H * .94, H * .045, 'Touche pour jouer', {fill: DS.gold, s: 1 + Math.sin(t * 5) * .03}); return; }
      // la balle, repérée de loin
      if (K && V && V.bscr && (S.ph === 'move' || S.ph === 'rest')) { const [sx, sy, ok] = V.bscr; if (ok && sx > 0 && sx < W && sy > 0 && sy < H) { const rr0 = 10 + Math.sin(t * 8) * 1.5; g.strokeStyle = ink; g.lineWidth = 4; g.beginPath(); g.arc(sx, sy, rr0, 0, 7); g.stroke(); g.strokeStyle = DS.gold; g.lineWidth = 2.2; g.beginPath(); g.arc(sx, sy, rr0, 0, 7); g.stroke(); } }
      // la distance au trou et le terrain
      { const dist = Math.hypot(G.cup[0] - bp[0], G.cup[1] - bp[1]), x = W * .03, y = H * .108, h = H * .058;
        const ds = `${dist < 30 ? nf(dist, 1) : Math.round(dist)} m`; g.font = `400 ${h * .52}px ${DS.title}`; const tw = g.measureText(ds).width;
        const lieC = {tee: '#ffffff', fairway: '#8fdc6a', fringe: '#b6e88f', green: '#7fe0a0', rough: '#c9d77a', deep: '#c79a6a', sand: '#f0d49a', water: '#8fc9f0', ob: '#ff9b8f'}[S.lie] || '#fff', lt = GF_LIEN[S.lie] || '';
        g.font = `800 ${h * .3}px ${f}`; const lw = g.measureText(lt).width + h * .6, w = tw + h * .5 + 8 + Math.max(lw, h * 1.6) + h * .3;
        dsPanel(g, x, y, w, h, {fill: DS.paper, r: h / 2, lip: 3});
        dsText(g, ds, x + h * .32, y + h * .4, h * .5, ink, {a: 'left', sh: false}); dsText(g, 'du trou', x + h * .32, y + h * .8, h * .22, DS.ink2, {f, a: 'left', sh: false});
        const lx = x + tw + h * .5 + 6, lh = h * .5; dsPanel(g, lx, y + (h - lh) / 2 - 1, lw, lh, {fill: lieC, r: lh / 2, lip: 2, ew: 1.6, gloss: false}); dsText(g, lt, lx + lw / 2, y + h / 2, h * .3, ink, {f, sh: false}); }
      // la pente (sur le green)
      if (S.lie === 'green' || club().putt) { const sl = D.sl, sa = Math.atan2(sl[0], sl[1]) - S.aim, x = W * .03, y = H * .178, h = H * .044;
        dsPanel(g, x, y, W * .3, h, {fill: DS.paper, r: h / 2, lip: 2.5}); circ(g, x + h * .55, y + h / 2, h * .34, '#ffe9a8');
        g.save(); g.translate(x + h * .55, y + h / 2); g.rotate(sa); g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 3.5; g.beginPath(); g.moveTo(0, h * .26); g.lineTo(0, -h * .1); g.stroke(); g.fillStyle = ink; g.beginPath(); g.moveTo(0, -h * .32); g.lineTo(h * .17, -h * .06); g.lineTo(-h * .17, -h * .06); g.closePath(); g.fill(); g.restore();
        dsText(g, 'la pente du green', x + h * 1.05, y + h / 2 + 1, h * .36, ink, {f, a: 'left', sh: false, mw: W * .3 - h * 1.2}); }
      // le vent : une boussole, la flèche dans le sens du coup
      { const wv = wind(), ws = Math.hypot(wv[0], wv[1]), wa = Math.atan2(wv[0], wv[1]) - S.aim, wx = W * .895, wy = H * .155, wr = W * .058;
        dsShadow(g, wx, wy + wr + 3, wr, 4, .25); circ(g, wx, wy, wr + 2.5, ink); circ(g, wx, wy, wr, DS.paper); circ(g, wx, wy, wr * .78, '#e6f3fb');
        for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(g, wx + Math.sin(a) * wr * .8, wy - Math.cos(a) * wr * .8, wx + Math.sin(a) * wr * .92, wy - Math.cos(a) * wr * .92, 'rgba(28,27,58,.35)', 1.4); }
        g.save(); g.translate(wx, wy); g.rotate(wa); const ac = ws < .4 ? '#c9d2dc' : ws < 2.5 ? DS.blue : '#ff8a3d';
        const arrow = () => { g.beginPath(); g.moveTo(0, -wr * .72); g.lineTo(wr * .42, wr * .05); g.lineTo(wr * .14, wr * .02); g.lineTo(wr * .14, wr * .62); g.lineTo(-wr * .14, wr * .62); g.lineTo(-wr * .14, wr * .02); g.lineTo(-wr * .42, wr * .05); g.closePath(); };
        arrow(); g.fillStyle = ac; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke(); g.restore();
        dsPill(g, wx, wy + wr + 13, H * .03, `${Math.round(ws * 3.6)} km/h`, {fill: DS.paper}); }
      // la mini-carte (coups longs)
      if (!club().putt && (S.ph === 'aim' || S.ph === 'drag' || S.ph === 'rest')) {
        const cv = gfPaint(G, 1024), mw = W * .17, mh = H * .19, mx = W * .805, my = H * .245, [x0, x1, z0, z1] = G.ext, s = Math.min(mw / (x1 - x0), mh / (z1 - z0));
        dsPanel(g, mx - 5, my - 5, mw + 10, mh + 10, {fill: DS.paper, r: 10, lip: 3});
        g.save(); rrect(g, mx, my, mw, mh, 6); g.clip(); g.fillStyle = '#3a7230'; g.fillRect(mx, my, mw, mh);
        const ox = mx + (mw - (x1 - x0) * s) / 2, oy = my + (mh - (z1 - z0) * s) / 2; g.drawImage(cv, ox, oy, (x1 - x0) * s, (z1 - z0) * s);
        const P2 = (x, z) => [ox + (x - x0) * s, oy + (z1 - z) * s], [bxm, bym] = P2(S.ball[0], S.ball[1]), [cxm, cym] = P2(G.cup[0], G.cup[1]), pv = this.preview(), [lx, ly] = P2(pv.land[0], pv.land[1]);
        g.setLineDash([3, 3]); line(g, bxm, bym, lx, ly, '#ffffff', 1.6); g.setLineDash([]);
        circ(g, lx, ly, 3.6, ink); circ(g, lx, ly, 2.5, DS.gold);
        line(g, cxm, cym, cxm, cym - 9, ink, 1.6); g.fillStyle = '#e63946'; g.beginPath(); g.moveTo(cxm, cym - 9); g.lineTo(cxm + 6, cym - 7); g.lineTo(cxm, cym - 5); g.closePath(); g.fill(); circ(g, cxm, cym, 1.6, ink);
        circ(g, bxm, bym, 4, ink); circ(g, bxm, bym, 2.8, '#fff'); g.restore();
        rrect(g, mx, my, mw, mh, 6); g.strokeStyle = 'rgba(28,27,58,.5)'; g.lineWidth = 1.5; g.stroke();
      }
      if (this.mode) { dsPill(g, W / 2, H * .955, H * .042, me, {fill: DS.paper}); return; }
      // le club (◀ ▶ pour en changer)
      const [bx, by, bw, bh] = clubBox(), cl = club(), aim = S.ph === 'aim' || S.ph === 'drag';
      if (aim) {
        dsPanel(g, bx, by, bw, bh, {fill: DS.paper, r: bh / 2, lip: 4});
        for (const [cx0, dir] of [[bx + bh * .52, -1], [bx + bw - bh * .52, 1]]) { const rr0 = bh * .34; circ(g, cx0, cy0(by, bh) + 2, rr0 + 1.5, ink); circ(g, cx0, cy0(by, bh), rr0 + 1.5, ink); circ(g, cx0, cy0(by, bh), rr0, DS.gold);
          g.fillStyle = ink; g.beginPath(); g.moveTo(cx0 + dir * rr0 * .5, cy0(by, bh)); g.lineTo(cx0 - dir * rr0 * .3, cy0(by, bh) - rr0 * .45); g.lineTo(cx0 - dir * rr0 * .3, cy0(by, bh) + rr0 * .45); g.closePath(); g.fill(); }
        dsText(g, cl.n, bx + bw / 2, by + bh * .38, bh * .36, ink, {sh: false, mw: bw - bh * 1.8});
        dsText(g, cl.putt ? `jusqu’à ${S.pmax} m` : `${Math.round(carryOf(1))} m`, bx + bw / 2, by + bh * .74, bh * .25, DS.ink2, {f, sh: false});
      }
      // le geste : l'élastique
      if (S.ph === 'drag' && S.drag) {
        const d = S.drag, hot = S.pull > 1; circ(g, d.x0, d.y0, 13, ink); circ(g, d.x0, d.y0, 11, DS.paper);
        g.lineCap = 'round'; g.strokeStyle = ink; g.lineWidth = 6; g.beginPath(); g.moveTo(d.x0, d.y0); g.lineTo(d.x, d.y); g.stroke();
        g.setLineDash([7, 7]); g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.moveTo(d.x0, d.y0); g.lineTo(d.x, d.y); g.stroke(); g.setLineDash([]);
        circ(g, d.x, d.y + 2, 17.5, 'rgba(20,14,50,.25)'); circ(g, d.x, d.y, 17.5, ink); circ(g, d.x, d.y, 15, hot ? '#ff7a4d' : DS.gold); circ(g, d.x - 4, d.y - 5, 4.5, 'rgba(255,255,255,.6)');
      }
      // la jauge de puissance
      if (aim) {
        const mx = W * .9, mh = H * .3, my0 = H * .845, mw = W * .075, cap = cl.putt ? 1 : 1.15, Y = v => my0 - v / cap * mh, pw = S.ph === 'drag' ? S.pull : 0;
        rrect(g, mx - mw / 2 - 3, Y(cap) - 3, mw + 6, mh + 6, mw / 2 + 3); g.fillStyle = 'rgba(20,14,50,.22)'; g.fill();
        rrect(g, mx - mw / 2, Y(cap), mw, mh, mw / 2); g.fillStyle = DS.paper; g.fill();
        g.save(); rrect(g, mx - mw / 2, Y(cap), mw, mh, mw / 2); g.clip();
        if (!cl.putt) { g.fillStyle = 'rgba(255,90,78,.25)'; g.fillRect(mx - mw / 2, Y(cap), mw, Y(1) - Y(cap)); g.strokeStyle = 'rgba(255,90,78,.45)'; g.lineWidth = 3; for (let k = -2; k < 6; k++) { g.beginPath(); g.moveTo(mx - mw / 2 + k * 8, Y(1)); g.lineTo(mx - mw / 2 + k * 8 + 14, Y(cap)); g.stroke(); } }
        const gr = g.createLinearGradient(0, Y(0), 0, Y(1)); gr.addColorStop(0, '#2ec27e'); gr.addColorStop(.7, '#ffd23f'); gr.addColorStop(1, '#ffb13c');
        g.fillStyle = gr; g.fillRect(mx - mw / 2, Y(Math.min(pw, 1)), mw, Y(0) - Y(Math.min(pw, 1)));
        if (pw > 1) { g.fillStyle = '#ff6b3c'; g.fillRect(mx - mw / 2, Y(pw), mw, Y(1) - Y(pw)); }
        g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(mx - mw * .32, Y(cap), mw * .14, mh); g.restore();
        rrect(g, mx - mw / 2, Y(cap), mw, mh, mw / 2); g.strokeStyle = ink; g.lineWidth = 2.4; g.stroke();
        if (!cl.putt) { line(g, mx - mw / 2 - 5, Y(1), mx + mw / 2 + 5, Y(1), ink, 3); dsText(g, 'forcé', mx, Y(cap) - 10, H * .014, DS.bad, {f, sh: false, out: '#fff', ow: 3}); }
        if (pw) dsPill(g, mx - mw / 2 - 6, Y(Math.min(pw, cap)), H * .034, `${cl.putt ? nf(pw * S.pmax, 1) : Math.round(carryOf(pw))} m`, {a: 'right', fill: pw > 1 ? '#ffd0c0' : DS.paper});
        if (!S.firstDone || (S.ph === 'aim' && total() + S.strokes < 4)) {
          const u = (t * .9) % 1, hx = W * .5, hy = H * .66 + easeIO(Math.min(1, u * 1.4)) * H * .12;
          if (!S.firstDone) { g.save(); g.globalAlpha = u < .8 ? 1 : (1 - u) * 5; g.setLineDash([5, 6]); line(g, hx, H * .66, hx, hy, '#fff', 3); g.setLineDash([]); circ(g, hx, hy, 15, ink); circ(g, hx, hy, 13, '#fff'); g.restore(); }
          dsPill(g, W / 2, H * .595, H * .038, cl.putt ? 'Tire vers le bas pour doser, lâche pour putter' : 'Tire vers le bas pour armer, lâche pour frapper', {fill: DS.paper});
          dsPill(g, W / 2, H * .638, H * .03, 'Glisse sur le côté pour viser', {fill: '#e6f3fb'});
        }
      }
    },
    card(g, fin) {                                               // la carte de score
      const ink = DS.ink, w = W * .86, h = H * (fin ? .4 : .34), x = W * .07, y = H * .31;
      dsPanel(g, x, y, w, h, {fill: DS.paper, r: 20, lip: 6});
      rrect(g, x, y, w, h * .17, [20, 20, 0, 0]); g.fillStyle = '#2f8a4a'; g.fill(); line(g, x, y + h * .17, x + w, y + h * .17, ink, 2);
      dsText(g, fin ? 'Golf de Montal · carte de score' : 'Carte de score', W / 2, y + h * .088, H * .025, '#fff', {mw: w * .9});
      const cols = [W * .22, W * .4, W * .56, W * .76];
      ['Trou', 'Par', 'Coups', ''].forEach((s, i) => dsText(g, s, cols[i], y + h * .26, H * .016, DS.ink2, {f: DS.body, sh: false}));
      PL.forEach((pl, k) => {
        const yy = y + h * (.4 + k * .15), D = GF_HOLES[pl.i], sc2 = S.card[k] != null ? S.card[k] : (k === S.hi ? S.strokes : null);
        if (k % 2 === 0) { rrect(g, x + 10, yy - h * .065, w - 20, h * .13, 8); g.fillStyle = 'rgba(28,27,58,.05)'; g.fill(); }
        dsText(g, `${k + 1} · n° ${pl.i + 1}`, cols[0], yy, H * .019, ink, {sh: false}); dsText(g, String(D.par), cols[1], yy, H * .021, ink, {sh: false});
        if (sc2 != null) { const d = sc2 - D.par, rr0 = H * .022; circ(g, cols[2], yy, rr0 + 1.8, ink); circ(g, cols[2], yy, rr0, d < 0 ? DS.good : d === 0 ? '#ece6d6' : DS.bad); if (d < 0) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(cols[2], yy, rr0 - 3, 0, 7); g.stroke(); }
          dsText(g, String(sc2), cols[2], yy + 1, H * .021, d === 0 ? ink : '#fff', {sh: false}); dsText(g, gfTerm(d).replace(' !', ''), cols[3], yy, H * .017, ink, {f: DS.body, sh: false}); }
      });
      if (fin) { const v = total(), d = v - parTot; dsText(g, `${v} coups · ${d === 0 ? 'dans le par' : (d > 0 ? '+' : '') + d}`, W / 2, y + h * .9, H * .03, d <= 0 ? DS.good : DS.bad, {out: ink, ow: 3}); }
      else dsPill(g, W / 2, y + h + H * .03, H * .036, 'Touche pour continuer', {fill: DS.gold});
    },
    value,
    live: () => total() + (S.ph === 'end' ? 0 : S.strokes), scoreTxt: () => `${ic('golf')} ${total() + (S.ph === 'end' ? 0 : S.strokes)} coups`,
    endTxt: v => `${v} coups (${v - parTot === 0 ? 'par' : (v - parTot > 0 ? '+' : '') + (v - parTot)})`,
    snap: t => [t, S.hi, S.strokes, S.card.join('.'), Math.round(S.ball[0] * 100) / 100, Math.round(S.ball[1] * 100) / 100, GF_PH.indexOf(S.ph), Math.round(S.aim * 1000) / 1000, S.ci, S.lie],
    apply(a) { const [, hi, st, card, bx, bz, ph, aim, ci, lie] = a; S.hi = hi; S.strokes = st; S.card = card ? String(card).split('.').map(Number) : []; S.ball = [bx, bz]; S.ph = GF_PH[ph] || 'aim'; if (S.ph === 'move' || S.ph === 'drag') S.ph = 'aim'; S.aim = aim; S.ci = ci; S.lie = lie; },
    ai(v, salt = 1) {                                            // combien de coups à chaque trou (pile v en tout), puis les coups eux-mêmes
      const r = seedR(cfg, 891 + salt), pars = PL.map(h => GF_HOLES[h.i].par), lo = pars.map(p => p === 3 ? 1 : 2), hi = pars.map(p => p + GF_CAP);
      v = Math.max(lo.reduce((a, b) => a + b, 0), Math.min(hi.reduce((a, b) => a + b, 0), Math.round(v)));
      const n = [...pars]; let d = v - n.reduce((a, b) => a + b, 0), guard = 0;
      while (d !== 0 && guard++ < 500) { const k = Math.floor(r() * GF_N), s = Math.sign(d); if (n[k] + s >= lo[k] && n[k] + s <= hi[k] && (s < 0 ? n[k] > pars[k] - 1 || r() < .2 : true)) { n[k] += s; d -= s; } }
      plan = {holes: geos.map((G, k) => gfBotHole(G, n[k], r))};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _holes: () => PL.map(h => h.i), _dbg: () => ({cup: geo().cup, carry: carryOf(1), pmax: S.pmax}),
    endT: () => plan ? plan.holes.reduce((a, hs) => a + 1.4 + hs.reduce((b, s) => b + s.wait + s.T + .25, 0) + 1.1, 0) + 1.5 : 60,
  };
}
PLACE_GAMES.golf = {
  ghostRec: r => -r.k,
  name: 'Le golf de Montal', rule: 'Trois trous du golf de Montal, au pied du château Renaissance, face aux montagnes. Pour taper, pose le doigt n’importe où et tire vers le bas, comme un lance-pierre : plus tu tires, plus ça part loin (les pointillés et le cercle montrent où la balle retombe, sans le vent). Glisse en même temps sur le côté pour viser, et lâche pour frapper. Au-delà de 100 %, c’est « forcé » : un peu plus loin, mais la balle tourne. Le club est choisi pour toi (les flèches ◀ ▶ pour en changer). Attention au vent, aux arbres, aux bunkers, à l’eau et au hors-limites (+1 coup). Sur le green, le même geste dose le putt, et la flèche montre la pente. Le moins de coups gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 3, 40, 40)), key: v => -v,
  fmt: v => `${v} coups`, sub: (v, c) => { const p = gfCfgHoles(c || {seed: 0}).reduce((a, i) => a + GF_HOLES[i].par, 0), d = v - p; return d === 0 ? 'dans le par' : `${d > 0 ? '+' : ''}${d} sur le par`; },
  bot: c => { let v = 0; for (const i of gfCfgHoles(c)) { const p = GF_HOLES[i].par, u = R(); v += p + (u < .02 && p === 3 ? -2 : u < .14 ? -1 : u < .52 ? 0 : u < .82 ? 1 : u < .95 ? 2 : 3); } return v; },
  sim: progSim(v => v, 60000), dur: () => 60000,
  viz: s => `<span class="mv-txt">${ic('golf')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' coups'}</span>`,
  scene: golfScene,
};
