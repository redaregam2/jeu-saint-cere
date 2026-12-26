// ================================================================ LE COUVENT : « L'Inquisition »
// La cour du couvent de la Visitation, pleine de monde : des gens d'Église (sœurs, curés, l'évêque)… et des hérétiques en robe
// de bure, leur livre interdit sous le bras. On est l'Inquisition : on trace un cercle au doigt autour des hérétiques pour les
// attraper (1 point, 3 pour le grand hérétique doré, + 1 de bonus par hérétique en plus dans le même cercle). Mais un cercle qui
// entoure quelqu'un d'Église, c'est raté : −2 par personne d'Église, et les hérétiques filent. 30 secondes.
// Tout le monde joue la même cour (même graine : mêmes passants, mêmes chemins) et voit les prises des autres en haut.
const IQ_DUR = 30, IQ_KIND = [{h: 1, v: 1}, {h: 1, v: 3}, {h: 0}, {h: 0}, {h: 0}];   // 0 hérétique, 1 grand hérétique (doré), 2 sœur, 3 curé, 4 évêque
function inqPlan(seed) {
  const r = mulberry((seed ^ 0x1a9b) >>> 0), C = [];
  const edge = () => { const e = r(); return e < .45 ? [.1 + r() * .8, -.05] : e < .7 ? [-.06, .2 + r() * .7] : e < .95 ? [1.06, .2 + r() * .7] : [.2 + r() * .6, 1.08]; };
  for (let t0 = -7; t0 < IQ_DUR - 1.5; t0 += .34 + r() * .32) {
    const x = r(); let k = x < .5 ? 0 : x < .54 ? 1 : x < .76 ? 2 : x < .95 ? 3 : 4;
    if (k === 4 && C.some(c => c.k === 4 && Math.abs(c.t0 - t0) < 9)) k = 3;
    const sp = k === 1 ? .34 + r() * .06 : k === 0 ? .13 + r() * .08 : .1 + r() * .06, pts = [edge()];
    const nw = k === 1 ? 4 : 2 + Math.floor(r() * 3); for (let i = 0; i < nw; i++) pts.push([.08 + r() * .84, .1 + r() * .82]);
    pts.push(edge());
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], (pts[i][1] - pts[i - 1][1]) * .8));
    C.push({k, t0, sp, pts, cum, t1: t0 + cum[cum.length - 1] / sp, ph: r() * 6.28, seed: Math.floor(r() * 1e6)});
  }
  return C;
}
// où est un passant (coordonnées de la cour, 0…1) ; null s'il n'est pas dans la cour
function iqAt(c, t) {
  if (t < c.t0 || t > c.t1) return null;
  const d = (t - c.t0) * c.sp, P = c.pts, cum = c.cum; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++;
  const k = (d - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]); return [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k), P[i][0] < P[i - 1][0] ? -1 : 1];
}
// un passant de la cour : (x, y) ses pieds, s sa taille ; k son genre ; o = {t, dir, a, mood: '' | 'caught' | 'angry'}
function iqPerson(g, x, y, s, k, o) {
  const ink = DS.ink, lw = Math.max(1.2, s * .025), t = o.t || 0, step = Math.sin(t * 9 + (o.ph || 0)), dir = o.dir || 1;
  g.save(); g.globalAlpha *= o.a === undefined ? 1 : o.a; g.translate(x, y - Math.abs(step) * s * .03); g.scale(dir, 1);
  dsShadow(g, 0, Math.abs(step) * s * .03, s * .3, s * .07, .3);
  const robe = k === 1 ? ['#ffe27a', '#e0a92a'] : k === 0 ? ['#9a7446', '#74552f'] : k === 4 ? ['#8a4fc0', '#64338f'] : ['#2d3147', '#1b1e2e'];
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * s * .09 + (sd * step) * s * .05, -s * .02, s * .07, s * .035, 0, 0, Math.PI * 2); g.fillStyle = k <= 1 ? '#6b4a2a' : '#141418'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  g.beginPath(); g.moveTo(-s * .16, -s * .62); g.quadraticCurveTo(-s * .26, -s * .3, -s * .27, -s * .03); g.quadraticCurveTo(0, s * .03, s * .27, -s * .03); g.quadraticCurveTo(s * .26, -s * .3, s * .16, -s * .62); g.closePath();
  g.fillStyle = vgrad(g, -s * .62, 0, robe); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  if (k <= 1) { line(g, -s * .19, -s * .36, s * .19, -s * .36, k === 1 ? '#a8741a' : '#d8c08a', s * .04); rr(g, s * .02, -s * .26, s * .1, s * .09, 2, k === 1 ? '#fff3b0' : '#b08a58'); }
  if (k === 3) for (let i = 0; i < 5; i++) circ(g, 0, -s * (.52 - i * .09), s * .016, '#e9e9ef');
  if (k === 2) { g.beginPath(); g.ellipse(0, -s * .58, s * .17, s * .07, 0, 0, Math.PI); g.fillStyle = '#f3f6fb'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  if (k === 4) { g.fillStyle = '#ffd23f'; g.fillRect(-s * .02, -s * .5, s * .04, s * .2); g.fillRect(-s * .07, -s * .44, s * .14, s * .035); }
  if (k <= 1) { g.save(); g.translate(s * .2, -s * .4); g.rotate(-.25); rr(g, -s * .1, -s * .07, s * .2, s * .14, 2, '#b3261e', ink, lw); line(g, 0, -s * .07, 0, s * .07, '#f4ead2', lw); g.restore(); }
  if (k === 4) { line(g, s * .25, -s * .02, s * .25, -s * .95, ink, s * .05); line(g, s * .25, -s * .02, s * .25, -s * .95, '#ffd23f', s * .03); g.beginPath(); g.arc(s * .2, -s * .95, s * .06, -Math.PI * .1, Math.PI * 1.1, true); g.strokeStyle = '#ffd23f'; g.lineWidth = s * .03; g.stroke(); }
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * s * .2, -s * .38 + (sd > 0 && k <= 1 ? -s * .02 : 0), s * .05, s * .05, 0, 0, Math.PI * 2); g.fillStyle = '#e9b48c'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  const hy = -s * .74;
  if (k <= 1) { g.beginPath(); g.arc(0, hy, s * .17, Math.PI * .95, Math.PI * 2.05); g.lineTo(s * .17, hy + s * .1); g.lineTo(-s * .17, hy + s * .1); g.closePath(); g.fillStyle = robe[1]; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  if (k === 2) { g.beginPath(); g.moveTo(-s * .2, hy + s * .14); g.quadraticCurveTo(-s * .22, hy - s * .2, 0, hy - s * .2); g.quadraticCurveTo(s * .22, hy - s * .2, s * .2, hy + s * .14); g.closePath(); g.fillStyle = '#1b1e2e'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  g.beginPath(); g.arc(0, hy, s * .13, 0, Math.PI * 2); g.fillStyle = '#f0c49e'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  if (k === 2) { g.beginPath(); g.arc(0, hy, s * .14, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = '#f3f6fb'; g.lineWidth = s * .05; g.stroke(); }
  if (k === 3) { g.beginPath(); g.ellipse(0, hy - s * .12, s * .15, s * .05, 0, 0, Math.PI * 2); g.fillStyle = '#1b1e2e'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); rr(g, -s * .07, hy - s * .2, s * .14, s * .08, 3, '#1b1e2e'); circ(g, 0, hy - s * .22, s * .025, '#1b1e2e'); }
  if (k === 4) { g.beginPath(); g.moveTo(-s * .12, hy - s * .07); g.lineTo(-s * .09, hy - s * .32); g.lineTo(0, hy - s * .4); g.lineTo(s * .09, hy - s * .32); g.lineTo(s * .12, hy - s * .07); g.closePath(); g.fillStyle = '#f7f4ea'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); g.fillStyle = '#ffd23f'; g.fillRect(-s * .012, hy - s * .3, s * .024, s * .14); g.fillRect(-s * .05, hy - s * .25, s * .1, s * .024); }
  if (k <= 1 && o.mood !== 'caught') { g.beginPath(); g.moveTo(-s * .17, hy - s * .02); g.quadraticCurveTo(-s * .1, hy - s * .16, s * .04, hy - s * .14); g.lineTo(s * .12, hy - s * .04); g.quadraticCurveTo(0, hy - s * .1, -s * .17, hy - s * .02); g.fillStyle = robe[1]; g.fill(); }
  const mood = o.mood || '';
  for (const sd of [-1, 1]) { if (mood === 'angry') line(g, sd * s * .03, hy - s * .05, sd * s * .08, hy - s * .03, ink, lw); circ(g, sd * s * .05, hy - s * .01, s * (mood === 'caught' ? .028 : .02), '#1c1b3a'); }
  g.beginPath();
  if (mood === 'caught') { g.ellipse(0, hy + s * .065, s * .035, s * .04, 0, 0, Math.PI * 2); g.fillStyle = '#5a1e1e'; g.fill(); }
  else if (mood === 'angry') { g.moveTo(-s * .05, hy + s * .08); g.quadraticCurveTo(0, hy + s * .04, s * .05, hy + s * .08); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  else if (k <= 1) { g.moveTo(-s * .05, hy + s * .05); g.quadraticCurveTo(s * .01, hy + s * .1, s * .07, hy + s * .03); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  else { g.moveTo(-s * .03, hy + s * .065); g.lineTo(s * .03, hy + s * .065); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  if (k === 1) { g.globalCompositeOperation = 'lighter'; const gl = g.createRadialGradient(0, -s * .45, 0, 0, -s * .45, s * .6); gl.addColorStop(0, 'rgba(255,220,120,.35)'); gl.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, -s * .45, s * .6, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
function iqInside(poly, x, y) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
function iqCross(a, b, c, d) {                                  // le point où [ab] coupe [cd] (ou null)
  const r1 = b[0] - a[0], r2 = b[1] - a[1], s1 = d[0] - c[0], s2 = d[1] - c[1], den = r1 * s2 - r2 * s1; if (Math.abs(den) < 1e-9) return null;
  const u = ((c[0] - a[0]) * s2 - (c[1] - a[1]) * s1) / den, v = ((c[0] - a[0]) * r2 - (c[1] - a[1]) * r1) / den;
  return u > 0 && u < 1 && v > 0 && v < 1 ? [a[0] + r1 * u, a[1] + r2 * u] : null;
}
function inqScene(cfg, q) {
  let W, H, C, S, fx, ban, plan = null, rivals = [], shake = 0, pp = [], this_ = null, stroke = null, loops = [], flying = [];
  const L = mkLoud(), BG = {}, mcol = pcol(q);
  const CX = () => W * .05, CY = () => H * .34, CW = () => W * .9, CHh = () => H * .6;
  const scr = p => [CX() + p[0] * CW(), CY() + p[1] * CHh()], size = v => Math.min(W * .15, H * .095) * (.85 + .3 * v);
  const pop = (x, y, txt, col, big) => pp.push({x, y, txt, col, big, t: 0});
  // le résultat d'un cercle : qui est dedans ? (ids : les passants pris dedans)
  function judge(ids, t, poly) {
    const her = ids.filter(i => IQ_KIND[C[i].k].h), ch = ids.filter(i => !IQ_KIND[C[i].k].h);
    let cx = 0, cy = 0; if (poly) { for (const p of poly) { cx += p[0]; cy += p[1]; } cx /= poly.length; cy /= poly.length; }
    if (ch.length) {
      const pen = 2 * ch.length; S.score = Math.max(0, S.score - pen); S.bad += ch.length; for (const i of ch) S.angry[i] = t;
      if (!S.ghost) { if (poly) { loops.push({poly, t, ok: false}); pop(cx, cy, `Pas l’Église ! −${pen}`, DS.bad, true); } shake = .6; if (!this_.mode) { L.snd('buzz'); L.vib([50, 30, 50]); } }
    } else if (her.length) {
      let pts = her.length - 1; for (const i of her) { pts += IQ_KIND[C[i].k].v; S.got[i] = t; S.list.push(i); }
      S.score += pts; S.n += her.length;
      if (!S.ghost) {
        if (poly) loops.push({poly, t, ok: true});
        for (const i of her) { const p = iqAt(C[i], t); if (p) { const [x, y] = scr(p); flying.push({i, x, y, t, k: C[i].k}); fx.burst(x, y - size(p[1]) * .5, 10, {kind: 'star', cols: [DS.gold, '#fff', mcol], sp: 160, life: .6, grav: 140, sz: 5}); if (!poly) { cx += x / her.length; cy += (y - size(p[1])) / her.length; } } }
        const txt = her.length >= 4 ? `Rafle ! +${pts}` : her.length === 3 ? `Triplé ! +${pts}` : her.length === 2 ? `Doublé ! +${pts}` : C[her[0]].k === 1 ? `Grand hérétique ! +${pts}` : `+${pts}`;
        if (her.length >= 3) ban.show(txt, DS.gold, null, 1.1); else pop(cx || W / 2, cy || H / 2, txt, her.length > 1 || C[her[0]].k === 1 ? DS.gold : '#fff', her.length > 1);
        if (!this_.mode) { L.snd('ding', Math.min(7, her.length * 2)); L.snd('pop'); L.vib(20); }
      }
    } else if (poly && !S.ghost) loops.push({poly, t, ok: null});
    this_.urgent = true;
  }
  function closeLoop(poly, t) {
    if (poly.length < 6) return;
    let area = 0; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) area += (poly[j][0] + poly[i][0]) * (poly[j][1] - poly[i][1]); if (Math.abs(area) / 2 < W * W * .006) return;
    const ids = [];
    for (let i = 0; i < C.length; i++) { if (S.got[i] !== undefined) continue; const p = iqAt(C[i], t); if (!p) continue; const [x, y] = scr(p), s = size(p[1]); if (iqInside(poly, x, y - s * .4)) ids.push(i); }
    judge(ids, t, poly);
  }
  function paintBg(g) {
    const ink = DS.ink, cy0 = CY();
    g.fillStyle = vgrad(g, 0, H * .2, ['#5d9de0', '#a9d2f2']); g.fillRect(0, 0, W, H * .2);
    // la colline et les tours de Saint-Laurent, derrière le couvent
    g.beginPath(); g.moveTo(W * .2, H * .2); g.quadraticCurveTo(W * .42, H * .06, W * .62, H * .075); g.quadraticCurveTo(W * .82, H * .09, W * .95, H * .2); g.closePath(); g.fillStyle = vgrad(g, H * .06, H * .2, ['#6f9a48', '#4f7a35']); g.fill(); g.strokeStyle = hexA(ink, .5); g.lineWidth = 1.4; g.stroke();
    for (const [x, w, h] of [[.5, .03, .055], [.585, .04, .035]]) { g.fillStyle = vgrad(g, H * (.08 - h), H * .085, ['#e4d2a8', '#cdb98c']); g.fillRect(W * (x - w / 2), H * (.085 - h), W * w, H * h); g.strokeStyle = hexA(ink, .7); g.lineWidth = 1.2; g.strokeRect(W * (x - w / 2), H * (.085 - h), W * w, H * h); }
    // le bâtiment du couvent : façade crème, toit d'ardoise et lucarnes, les arcades du rez-de-chaussée
    const fy0 = H * .14, fy1 = cy0 + H * .005;
    g.beginPath(); g.moveTo(-5, fy0 + H * .03); g.lineTo(W * .04, fy0 - H * .035); g.lineTo(W * .96, fy0 - H * .035); g.lineTo(W + 5, fy0 + H * .03); g.closePath(); g.fillStyle = vgrad(g, fy0 - H * .035, fy0 + H * .03, ['#6a7382', '#4e5663']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < 6; i++) { const x = W * (.12 + i * .155); g.beginPath(); g.moveTo(x - W * .025, fy0 + H * .01); g.lineTo(x - W * .025, fy0 - H * .015); g.lineTo(x, fy0 - H * .03); g.lineTo(x + W * .025, fy0 - H * .015); g.lineTo(x + W * .025, fy0 + H * .01); g.closePath(); g.fillStyle = '#e8dcc0'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke(); g.fillStyle = '#3a4250'; g.fillRect(x - W * .012, fy0 - H * .012, W * .024, H * .018); }
    g.fillStyle = vgrad(g, fy0 + H * .03, fy1, ['#efe4c8', '#ddcfae']); g.fillRect(-5, fy0 + H * .03, W + 10, fy1 - fy0 - H * .03);
    for (let i = 0; i < 9; i++) { const x = W * (.07 + i * .108); g.fillStyle = '#4a5262'; g.fillRect(x - W * .018, fy0 + H * .045, W * .036, H * .035); g.fillStyle = '#c9c2ae'; g.fillRect(x - W * .025, fy0 + H * .045, W * .007, H * .035); g.fillRect(x + W * .018, fy0 + H * .045, W * .007, H * .035); }
    for (let i = 0; i < 8; i++) { const x0 = W * (.02 + i * .122), w = W * .1, yb = fy1, ya = fy0 + H * .1;
      g.beginPath(); g.moveTo(x0, yb); g.lineTo(x0, ya + w * .5); g.arc(x0 + w / 2, ya + w * .5, w / 2, Math.PI, 0); g.lineTo(x0 + w, yb); g.closePath(); g.fillStyle = vgrad(g, ya, yb, ['#2a2f3c', '#3d4352']); g.fill(); g.strokeStyle = hexA(ink, .8); g.lineWidth = 1.5; g.stroke(); }
    line(g, 0, fy1, W, fy1, ink, 2);
    // la cour : la pelouse tondue en bandes, l'allée de gravier, les hauts murs sur les côtés, les grands arbres, le pigeonnier
    g.fillStyle = vgrad(g, cy0, H, ['#5fa64a', '#6fb655', '#5d9f47']); g.fillRect(0, cy0, W, H - cy0);
    for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.035)'; g.fillRect(W * i / 8, cy0, W / 8, H - cy0); }
    g.fillStyle = 'rgba(214,196,150,.85)'; g.beginPath(); g.moveTo(W * .44, cy0); g.lineTo(W * .56, cy0); g.lineTo(W * .6, H); g.lineTo(W * .4, H); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(W / 2, cy0 + H * .3, W * .16, H * .055, 0, 0, Math.PI * 2); g.fill();
    const r0 = mulberry(9); for (let i = 0; i < 90; i++) { const yy = cy0 + r0() * (H - cy0), xx = W * .5 + (r0() - .5) * W * (.12 + (yy - cy0) / (H - cy0) * .08); circ(g, xx, yy, 1 + r0(), 'rgba(150,130,90,.35)'); }
    for (let i = 0; i < 26; i++) { const xx = r0() * W, yy = cy0 + r0() * (H - cy0); for (let j = 0; j < 3; j++) line(g, xx + j * 2, yy, xx + j * 2 + (j - 1), yy - 4 - r0() * 3, 'rgba(40,90,30,.4)', 1.2); }
    for (const sd of [0, 1]) { const x0 = sd ? W * .965 : 0; g.fillStyle = vgrad(g, cy0, H, ['#c9b896', '#a89574']); g.fillRect(x0, cy0, W * .035, H - cy0); g.strokeStyle = hexA(ink, .6); g.lineWidth = 1.5; g.strokeRect(x0, cy0, W * .035, H - cy0); for (let y = cy0 + 8; y < H; y += 12) line(g, x0 + 2, y, x0 + W * .033, y, 'rgba(90,70,40,.3)', 1); }
    { const px = W * .1, py = cy0 + H * .1, pw = W * .07; dsShadow(g, px, py + 2, pw * .9, pw * .25, .35); rr(g, px - pw / 2, py - pw * 1.1, pw, pw * 1.1, 3, '#e8dcc0', ink, 1.5); g.beginPath(); g.moveTo(px - pw * .7, py - pw * 1.05); g.lineTo(px, py - pw * 1.9); g.lineTo(px + pw * .7, py - pw * 1.05); g.closePath(); g.fillStyle = '#5a6270'; g.fill(); g.strokeStyle = ink; g.stroke(); g.fillStyle = '#3a3f4a'; g.fillRect(px - pw * .12, py - pw * .8, pw * .24, pw * .3); }
    for (const [x, y, r] of [[.9, .38, .085], [.06, .7, .07], [.94, .82, .075]]) { const X = W * x, Y = H * y, R = W * r; dsShadow(g, X, Y + R * .9, R * 1.1, R * .3, .3); rr(g, X - R * .12, Y, R * .24, R * .9, 2, '#6b4a2f', ink, 1.2); for (const [dx, dy, k] of [[0, -.2, 1], [-.45, .1, .75], [.45, .1, .75], [0, -.7, .7]]) circ(g, X + dx * R, Y + dy * R, R * k * .75, '#3f7a30'); for (const [dx, dy, k] of [[-.2, -.45, .4], [.25, -.3, .35]]) circ(g, X + dx * R, Y + dy * R, R * k * .75, 'rgba(255,255,255,.12)'); }
    dsGrain(g, W, H, .06); dsVignette(g, W, H, .2);
  }
  return {
    dur: IQ_DUR, skin: 'ds', hint: 'Trace un cercle autour des hérétiques (robe de bure) ; jamais autour des gens d’Église !',
    init(w, h) {
      W = w; H = h; this_ = this; C = inqPlan(cfg.seed);
      S = {score: 0, n: 0, bad: 0, got: {}, angry: {}, list: [], ghost: !!this._ghost, now: 0, end: 0};
      fx = mkFx2(); ban = dsBanner(); pp = []; loops = []; flying = []; stroke = null; if (!this._ghost) pops.length = 0; this._bump = dsBump();
      rivals = mpRivals(this, q, inqScene, cfg, W, H);
      if (!this._ghost && !this.mode) ban.show('Au nom de l’Inquisition !', '#7a2bb8', 'entoure les hérétiques, pas les gens d’Église', 2);
    },
    down(x, y) { if (this.mode || S.end) return; stroke = [[x, y, S.now]]; },
    move(x, y) {
      if (this.mode || !stroke || S.end) return;
      const l = stroke[stroke.length - 1]; if (Math.hypot(x - l[0], y - l[1]) < 5) return;
      const np = [x, y, S.now];
      // le trait coupe un bout de lui-même : la boucle est fermée
      for (let i = 0; i < stroke.length - 3; i++) { const X = iqCross(stroke[i], stroke[i + 1], l, np); if (X) { const poly = [X, ...stroke.slice(i + 1).map(p => [p[0], p[1]]), X]; closeLoop(poly, S.now); stroke = [[x, y, S.now]]; return; } }
      stroke.push(np);
      while (stroke.length > 2 && S.now - stroke[0][2] > 1.5) stroke.shift();      // le trait s'efface derrière le doigt : il faut faire vite
    },
    up() {
      if (this.mode || !stroke || S.end) return;
      const a = stroke[0], b = stroke[stroke.length - 1]; let len = 0; for (let i = 1; i < stroke.length; i++) len += Math.hypot(stroke[i][0] - stroke[i - 1][0], stroke[i][1] - stroke[i - 1][1]);
      if (len > W * .35 && Math.hypot(a[0] - b[0], a[1] - b[1]) < W * .14) closeLoop(stroke.map(p => [p[0], p[1]]), S.now);
      stroke = null;
    },
    step(dt, t) {                                               // rejoué (bot) : s'il y a un trou dans le temps, on le rattrape pas à pas
      const lt = this._lt === undefined ? 0 : this._lt;
      if (this.mode === 'ai' && t - lt > .07) for (let tt = lt + 1 / 30; tt < t - 1e-6; tt += 1 / 30) this._step(1 / 30, tt);
      this._lt = t; this._step(dt, t);
    },
    _step(dt, t) {
      S.now = t; fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (S.end) { if (t - S.end > 1.2) this.over = true; return; }
      if (this.mode === 'ai' && plan) for (const e of plan) if (!e.done && t >= e.t) { e.done = 1; judge(e.ids.filter(i => S.got[i] === undefined), t, null); }
      if (stroke && stroke.length > 1) while (stroke.length > 2 && t - stroke[0][2] > 1.5) stroke.shift();
      if (t >= IQ_DUR - .05) { S.end = t; stroke = null; if (!S.ghost && !this.mode) { ban.show('La cour est vidée !', DS.gold, `${Math.max(0, S.score)} points`, 1.6); L.snd('cheer'); } }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean;
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 7 * shake, (Math.random() - .5) * 5 * shake); shake = Math.max(0, shake - .05); }
      const bk = 'inq' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, paintBg);
      // les cercles fermés : un flash doré (prise), rouge (raté), blanc (vide)
      for (let i = loops.length - 1; i >= 0; i--) { const lp = loops[i], k = (t - lp.t) / .6; if (k > 1 || k < 0) { if (k > 1) loops.splice(i, 1); continue; }
        g.save(); g.globalAlpha = 1 - k; g.beginPath(); lp.poly.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath();
        g.fillStyle = lp.ok ? 'rgba(255,210,63,.35)' : lp.ok === false ? 'rgba(255,90,78,.35)' : 'rgba(255,255,255,.18)'; g.fill(); g.lineWidth = 4; g.strokeStyle = lp.ok ? DS.gold : lp.ok === false ? DS.bad : '#fff'; g.stroke(); g.restore(); }
      // les passants, triés de haut en bas (les plus bas devant)
      const vis = [];
      for (let i = 0; i < C.length; i++) { const c = C[i]; if (S.got[i] !== undefined) continue; const p = iqAt(c, t); if (!p) continue; vis.push({i, c, p}); }
      vis.sort((a, b) => a.p[1] - b.p[1]);
      for (const v of vis) { const [x, y] = scr(v.p), s = size(v.p[1]), ang = S.angry[v.i] !== undefined && t - S.angry[v.i] < 1.2;
        iqPerson(g, x, y, s, v.c.k, {t: t + v.c.ph, ph: v.c.ph, dir: v.p[2], mood: ang ? 'angry' : ''});
        if (ang && !clean) { dsBubble(g, x - s * .55, y - s * 1.55, s * 1.1, s * .4, [x, y - s * .9]); dsText(g, 'Hérésie ?!', x, y - s * 1.35, s * .2, DS.bad, {sh: false, mw: s}); } }
      // ceux qu'on vient d'attraper s'envolent vers mon compteur
      for (let i = flying.length - 1; i >= 0; i--) { const f = flying[i], k = (t - f.t) / .7; if (k > 1 || k < 0) { if (k > 1) flying.splice(i, 1); continue; }
        const tx = W * .86, ty = H * .045, x = lerp(f.x, tx, easeOut(k)), y = lerp(f.y, ty, easeOut(k)) - Math.sin(k * Math.PI) * H * .12;
        iqPerson(g, x, y, size(.5) * (1 - k * .6), f.k, {t: t * 3, mood: 'caught'}); }
      // le trait du doigt : à ma couleur, cerné d'encre ; pour un bot, son cercle qui se dessine autour de ses cibles
      if (stroke && stroke.length > 1) { g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
        for (const [w, c] of [[9, ink], [5.5, mcol], [2, 'rgba(255,255,255,.7)']]) { g.beginPath(); stroke.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
        g.restore(); }
      if (this.mode === 'ai' && plan && !S.ghost) for (const e of plan) { const k = (t - (e.t - .55)) / .55; if (k < 0 || k > 1) continue; const ps = e.ids.map(i => iqAt(C[i], t)).filter(Boolean).map(scr); if (!ps.length) continue;
        let cx = 0, cy = 0; for (const p of ps) { cx += p[0]; cy += p[1]; } cx /= ps.length; cy /= ps.length; cy -= size(.5) * .4;
        const rad = Math.max(W * .09, ...ps.map(p => Math.hypot(p[0] - cx, p[1] - cy) + W * .07)); g.save(); g.lineCap = 'round';
        for (const [w, c] of [[9, ink], [5.5, mcol]]) { g.beginPath(); g.ellipse(cx, cy, rad, rad * .85, 0, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2.05); g.strokeStyle = c; g.lineWidth = w; g.stroke(); } g.restore(); }
      g.restore();
      // en haut : mon score, et les prises de tout le monde
      if (!clean) {
        dsPill(g, W * .955, H * .045, H * .044, `${Math.max(0, S.score)} pt${Math.max(0, S.score) > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.score, t) : 1});
        const rows = rivals.map(R => ({n: R.nm || R.n, col: R.col, v: R.sc ? Math.max(0, R.sc.state().score) : R.a ? R.a[1] : 0})).sort((a, b) => b.v - a.v);
        rows.slice(0, 5).forEach((r2, i) => { const x = W * .07 + i * W * .135, y = H * .045, pr = Math.min(W, H) * .024; dsPortrait(g, r2.n, x, y, pr, {col: r2.col}); dsText(g, String(r2.v), x + pr * 1.9, y + 1, pr * 1.1, '#fff', {out: ink, ow: 3, sh: false}); });
        if (!this.mode && !S.end && !S.n && t > 2.2 && t < 10) {
          const y = H * .935; dsPanel(g, W * .05, y - H * .04, W * .9, H * .068, {fill: DS.paper, r: 14});
          iqPerson(g, W * .12, y + H * .022, H * .055, 0, {t}); dsText(g, '+1', W * .21, y - H * .005, H * .026, DS.good, {sh: false});
          iqPerson(g, W * .32, y + H * .022, H * .055, 1, {t}); dsText(g, '+3', W * .41, y - H * .005, H * .026, '#c8901a', {sh: false});
          iqPerson(g, W * .55, y + H * .022, H * .055, 2, {t}); iqPerson(g, W * .65, y + H * .022, H * .055, 3, {t}); iqPerson(g, W * .75, y + H * .022, H * .055, 4, {t}); dsText(g, '−2', W * .86, y - H * .005, H * .026, DS.bad, {sh: false});
        }
      }
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, (p.big ? W * .06 : W * .055) * (p.t < .12 ? .6 + p.t / .12 * .4 : 1), p.col, {out: ink, ow: 4, sh: false, mw: W * .9}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .3, dt, W * .075);
    },
    value: () => Math.max(0, S.score),
    live: () => Math.max(0, S.score), scoreTxt: () => `${ic('church')} ${Math.max(0, S.score)} pts`,
    endTxt: v => `${v} point${v > 1 ? 's' : ''}`,
    snap: t => [t, Math.max(0, S.score), S.n, S.score, ...S.list],
    apply(a) {
      const [t, , n, sc] = a; S.score = sc; S.n = n;
      for (const i of a.slice(4)) if (S.got[i] === undefined) { S.got[i] = t; S.list.push(i); const p = iqAt(C[i], t); if (p) { const [x, y] = scr(p); flying.push({i, x, y, t, k: C[i].k}); } }
    },
    ai(v, salt = 1) {                                          // un bot : quels hérétiques il entoure (seuls, à deux, ou le grand doré), et quand, pour finir pile à v
      const r = seedR(cfg, 433 + salt), win = i => { const c = C[i]; return [Math.max(.6, c.t0 + 1.1), Math.min(IQ_DUR - .4, c.t1 - .6)]; };
      const H0 = [], G = []; C.forEach((c, i) => { const [a, b] = win(i); if (b - a < .5) return; if (c.k === 0) H0.push(i); else if (c.k === 1) G.push(i); });
      H0.sort(() => r() - .5);
      const used = new Set(), pairs = [];
      for (const i of H0) { if (used.has(i)) continue; const [a1, b1] = win(i); for (const j of H0) { if (j === i || used.has(j)) continue; const [a2, b2] = win(j), a = Math.max(a1, a2), b = Math.min(b1, b2); if (b - a > .5) { used.add(i); used.add(j); pairs.push({ids: [i, j], t: a + (b - a) * (.3 + r() * .4)}); break; } } }
      const one = i => { const [a, b] = win(i); return {ids: [i], t: a + (b - a) * (.3 + r() * .4)}; };
      const singles = H0.filter(i => !used.has(i)).map(one), golds = G.map(one), threes = [...golds, ...pairs];
      v = Math.max(0, Math.round(v));
      const maxOnes = m => singles.length + 2 * pairs.length - 2 * Math.max(0, m - golds.length);   // les paires pas prises donnent des seuls
      let m3 = Math.min(threes.length, Math.floor(v / 3 * (.45 + r() * .3))), m1 = v - 3 * m3;
      while (m1 > maxOnes(m3) && m3 < threes.length && v - 3 * (m3 + 1) >= 0) { m3++; m1 = v - 3 * m3; }
      const extra = [...singles]; for (const p of threes.slice(m3)) if (p.ids.length === 2) for (const i of p.ids) extra.push(one(i));
      extra.sort(() => r() - .5);
      plan = [...threes.slice(0, m3), ...extra.slice(0, Math.max(0, m1))].sort((a, b) => a.t - b.t);
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    _vis(t) { const o = []; for (let i = 0; i < C.length; i++) { if (S.got[i] !== undefined) continue; const p = iqAt(C[i], t); if (!p) continue; const [x, y] = scr(p); o.push({i, k: C[i].k, x, y: y - size(p[1]) * .4}); } return o; },   // (tests) qui est dans la cour
    endT: () => IQ_DUR,
  };
}
PLACE_GAMES.couvent = {
  name: 'L’Inquisition', rule: 'Dans la cour du couvent, c’est la foule : des gens d’Église (les sœurs, les curés, l’évêque)… et des hérétiques en robe de bure, leur livre interdit sous le bras. Tu es l’Inquisition ! Trace un cercle avec le doigt autour des hérétiques pour les attraper : 1 point chacun, 3 pour le grand hérétique doré, et 1 de bonus par hérétique en plus dans le même cercle. Mais si ton cercle entoure quelqu’un d’Église, c’est raté : −2 par personne d’Église, et les hérétiques filent. Le trait s’efface vite : fais des petits cercles rapides. 30 secondes, le plus de points gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 300, 0)), key: v => v,
  fmt: v => `${v} pt${v > 1 ? 's' : ''}`, sub: () => 'en 30 secondes',
  bot: c => { const C = inqPlan(c.seed), ok = x => Math.min(IQ_DUR - .4, x.t1 - .6) - Math.max(.6, x.t0 + 1.1) >= .5, n = C.filter(x => x.k === 0 && ok(x)).length, gd = C.filter(x => x.k === 1 && ok(x)).length, sk = .25 + R() * .4;
    return Math.min(n + 3 * gd, Math.max(0, Math.round((n + 3 * gd) * sk))); },
  sim: progSim(v => v, IQ_DUR * 1000), dur: () => IQ_DUR * 1000,
  viz: s => `<span class="mv-txt">${ic('church')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: inqScene,
};
