// ================================================================ VIEUX GYMNASE : « La pétanque du vieux gymnase »
// Les terrains de pétanque devant le vieux gymnase. 3 mènes, 3 boules chacune. Glisse vers le haut : le rond sur le gravier montre
// où ta boule va tomber (geste long = loin, l'angle vise) ; lâche pour lancer. Elle roule encore un peu après, et le gravier
// n'est pas tout plat. Les boules se cognent (le cochonnet aussi). À la fin de la mène, on mesure : jusqu'à 100 points par
// boule selon sa distance au cochonnet (0 au-delà de 1,20 m), et 130 pour une boule qui le touche (« Biberon ! »).
// Mène 2 et 3 : les boules des anciens du boulodrome sont déjà en place (on peut les taper).
const PQ_M = 3, PQ_B = 3, PQ_IN = 3, PQ_AIM = 7, PQ_LOOK = 1.1, PQ_MES = 2.6;
const PQ_RB = .055, PQ_RC = .024, PQ_BIB = PQ_RB + PQ_RC + .006, PQ_X = 1.95, PQ_Z0 = 1.4, PQ_Z1 = -13.4;
const PQ_END = PQ_M * (PQ_IN + PQ_B * (PQ_AIM + 1.2 + 3 + PQ_LOOK) + PQ_MES) + 1;
const pqPts = d => d <= PQ_BIB ? 130 : Math.max(0, Math.round(100 * (1 - (d - PQ_BIB) / 1.2)));
function pqPlan(seed) {                                         // les trois mènes : où est le cochonnet, où sont les boules des anciens
  const r = mulberry(((seed || 1) ^ 0x70657461) >>> 0);
  return [0, 1, 2].map(m => {
    const cz = [-6.6, -8, -9.3][m] + (r() - .5) * .8, cx = (r() - .5) * 1.1, papy = [];
    const spots = m === 1 ? [[-.32, .45], [.4, -.35]] : m === 2 ? [[.03, .4], [-.45, -.2], [.5, .25]] : [];
    for (const [dx, dz] of spots) papy.push([cx + dx + (r() - .5) * .12, cz + dz + (r() - .5) * .12]);
    return {cx, cz, papy, rk: [r(), r(), r(), r(), r(), r()]};
  });
}
// ---------------------------------------------------------------- la scène 3D
let PQ3 = null;
function pq3View(K) {
  const T = K.T, sc = new T.Scene(), bin = [], keep = o => { bin.push(o); return o; };
  const cam = new T.PerspectiveCamera(50, .56, .05, 120);
  const MAT = {}, M = (c, o = {}) => { const k = c + JSON.stringify(o); return MAT[k] || (MAT[k] = keep(new T.MeshStandardMaterial(Object.assign({color: c, roughness: .8, metalness: 0}, o)))); };
  const GEO = {}, G = (k, f) => GEO[k] || (GEO[k] = keep(f()));
  const box = (w, h, d) => G(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d));
  const ctex = (w, h, f, rep) => { const t = keep(K.ctex(w, h, f)); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const mesh = (geo, mat, par, x = 0, y = 0, z = 0) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); par.add(m); return m; };
  const flat = (geo, mat, x, y, z) => { const m = mesh(geo, mat, sc, x, y, z); m.rotation.x = -Math.PI / 2; return m; };
  // le sol autour (terre battue et herbe pelée), les terrains en gravier, les traverses en bois
  const dirtT = ctex(256, 256, (x, w, h) => { x.fillStyle = '#b9a37e'; x.fillRect(0, 0, w, h); const r = mulberry(2); for (let i = 0; i < 1600; i++) { x.fillStyle = `rgba(${r() < .5 ? '120,100,70' : '230,215,185'},${.1 + r() * .15})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); } for (let i = 0; i < 10; i++) { x.fillStyle = `rgba(110,140,70,${.15 + r() * .15})`; x.beginPath(); x.ellipse(r() * w, r() * h, 10 + r() * 30, 6 + r() * 16, r() * 3, 0, 7); x.fill(); } }, [20, 20]);
  flat(G('gr', () => new T.PlaneGeometry(80, 80)), M('#ffffff', {map: dirtT}), 0, 0, -10);
  const gravT = ctex(512, 512, (x, w, h) => { x.fillStyle = '#c4a678'; x.fillRect(0, 0, w, h); const r = mulberry(7); for (let i = 0; i < 9000; i++) { const c = r(); x.fillStyle = c < .3 ? 'rgba(130,105,70,.55)' : c < .6 ? 'rgba(240,225,195,.6)' : c < .8 ? 'rgba(175,150,110,.55)' : 'rgba(95,80,60,.5)'; x.beginPath(); x.ellipse(r() * w, r() * h, 1 + r() * 2.2, 1 + r() * 1.6, r() * 3, 0, 7); x.fill(); } }, [3, 12]);
  for (const ox of [0, -4.4, 4.4]) { flat(G('ter', () => new T.PlaneGeometry(4, 15)), M('#ffffff', {map: gravT}), ox, .004, -6);
    const wood = M('#8b5a2e', {roughness: .7}); for (const s of [-1, 1]) mesh(box(.14, .13, 15.3), wood, sc, ox + s * 2.07, .06, -6); for (const z of [1.57, -13.57]) mesh(box(4.28, .13, .14), wood, sc, ox, .06, z); }
  const ring = mesh(G('ring', () => new T.TorusGeometry(.25, .018, 8, 32)), M('#e0453c', {roughness: .5}), sc, 0, .02, .1); ring.rotation.x = Math.PI / 2;
  // le vieux gymnase au fond (murs blancs, bandeau bleu et son enseigne, toit gris), des platanes sur les côtés
  const facT = ctex(1024, 330, (x, w, h) => {
    x.fillStyle = '#ece7dc'; x.fillRect(0, 0, w, h); const r = mulberry(12); for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(150,140,120,${.04 + r() * .05})`; x.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 3); }
    x.fillStyle = '#2f6fb3'; x.fillRect(0, 0, w, 58); x.fillStyle = '#ffffff'; x.font = '900 40px Nunito, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('VIEUX GYMNASE', w / 2, 31);
    for (let i = 0; i < 9; i++) { const cx = 70 + i * 110; x.fillStyle = '#c9c2b2'; x.fillRect(cx - 40, 86, 80, 66); x.fillStyle = '#3f5f7f'; x.fillRect(cx - 36, 90, 72, 58); x.fillStyle = 'rgba(255,255,255,.25)'; x.fillRect(cx - 36, 90, 24, 58); }
    x.fillStyle = '#3d4a57'; x.fillRect(w * .26, 190, 150, 140); x.fillStyle = '#56616d'; x.fillRect(w * .26 + 8, 198, 64, 132); x.fillRect(w * .26 + 78, 198, 64, 132);
    x.fillStyle = 'rgba(80,70,60,.15)'; x.fillRect(0, h - 20, w, 20);
  });
  mesh(G('fac', () => new T.PlaneGeometry(24, 7.7)), M('#ffffff', {map: facT}), sc, 0, 3.85, -20);
  const rf = mesh(box(25, .5, 12), M('#9aa2aa', {roughness: .6}), sc, 0, 7.9, -26); rf.rotation.x = .12;
  const hoop = new T.Group(); hoop.position.set(7.5, 0, -15); sc.add(hoop); mesh(box(.2, 3.6, .2), M('#cfcfcf'), hoop, 0, 1.8, 0); mesh(box(1.6, 1.1, .1), M('#ffffff'), hoop, 0, 3.3, .2); const hr = mesh(G('hr', () => new T.TorusGeometry(.3, .025, 6, 20)), M('#ff7a1a'), hoop, 0, 3, .55); hr.rotation.x = Math.PI / 2;
  const barkT = ctex(128, 256, (x, w, h) => { x.fillStyle = '#b9ad8f'; x.fillRect(0, 0, w, h); const r = mulberry(9); for (let i = 0; i < 40; i++) { x.fillStyle = ['#8f8468', '#d8d0b6', '#a19476', '#6f6650'][i % 4]; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 14, 8 + r() * 22, 0, 0, 7); x.fill(); } });
  for (const [tx, tz] of [[-4.6, -1], [4.6, -3.5], [-4.4, -8], [4.4, -10.5], [-7.5, -15], [7.8, -6]]) { mesh(G('tr', () => new T.CylinderGeometry(.2, .28, 4.2, 10)), M('#ffffff', {map: barkT}), sc, tx, 2.1, tz);
    for (const [fx2, fy, fz, fr] of [[0, 4.6, 0, 1.7], [-1, 4.1, .4, 1.25], [1.1, 4.25, -.3, 1.3], [.2, 5.4, -.3, 1.2]]) mesh(G('fo', () => new T.IcosahedronGeometry(1, 1)), M('#5f9440', {flatShading: true, roughness: .9}), sc, tx + fx2, fy, tz + fz).scale.setScalar(fr); }
  const bench = new T.Group(); bench.position.set(-2.9, 0, -4.5); bench.rotation.y = Math.PI / 2; sc.add(bench); mesh(box(1.8, .06, .4), M('#7a5230'), bench, 0, .45, 0); mesh(box(1.8, .3, .05), M('#7a5230'), bench, 0, .7, -.2); for (const s of [-1, 1]) mesh(box(.06, .45, .36), M('#3d3d48'), bench, s * .8, .22, 0);
  sc.background = new T.Color('#a9d4f2'); sc.fog = keep(new T.Fog('#cfe5f3', 18, 60));
  // les boules (acier, stries), le cochonnet (buis peint), leurs ombres douces, le rond de visée et la ligne
  const stripeT = ctex(128, 64, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(60,60,70,.75)'; for (const y of [.3, .5, .7]) x.fillRect(0, h * y - 1.5, w, 3); });
  const steel = keep(new T.MeshPhongMaterial({color: '#c9ced6', specular: '#ffffff', shininess: 90, map: stripeT})), bronze = keep(new T.MeshPhongMaterial({color: '#8a6a44', specular: '#ffe0b0', shininess: 50, map: stripeT}));
  const coM = M('#ff9a2e', {roughness: .5}), bgeo = G('boule', () => new T.SphereGeometry(PQ_RB, 24, 18)), cgeo = G('co', () => new T.SphereGeometry(PQ_RC, 16, 12));
  const blobT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(40,30,15,.55)'); gr.addColorStop(1, 'rgba(40,30,15,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); }), blobM = keep(new T.MeshBasicMaterial({map: blobT, transparent: true, depthWrite: false}));
  const pool = [];                                              // des boules prêtes à servir : [mesh, ombre]
  const get = (i, kind) => { while (pool.length <= i) { const m = mesh(bgeo, steel, sc), sh = flat(G('blob', () => new T.PlaneGeometry(1, 1)), blobM, 0, .006, 0); pool.push([m, sh]); }
    const [m, sh] = pool[i]; m.geometry = kind === 'co' ? cgeo : bgeo; m.material = kind === 'co' ? coM : kind === 'papy' ? bronze : steel; return [m, sh]; };
  const markT = ctex(128, 128, (x, w) => { x.strokeStyle = '#ffffff'; x.lineWidth = 10; x.beginPath(); x.arc(w / 2, w / 2, w * .38, 0, 7); x.stroke(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(w / 2, w / 2, 8, 0, 7); x.fill(); });
  const mark = flat(G('mk', () => new T.PlaneGeometry(1, 1)), keep(new T.MeshBasicMaterial({map: markT, transparent: true, depthWrite: false, opacity: .9})), 0, .01, 0); mark.scale.set(.32, .32, 1);
  const dotT = ctex(32, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#ffffff'; for (let y = 0; y < h; y += 32) x.fillRect(8, y, w - 16, 16); });
  const aimL = flat(G('al', () => new T.PlaneGeometry(1, 1)), keep(new T.MeshBasicMaterial({map: dotT, transparent: true, opacity: .55, depthWrite: false})), 0, .008, 0);
  sc.add(new T.HemisphereLight('#eef6ff', '#9a8a6a', 1.25));
  const sun = new T.DirectionalLight('#fff1dc', 1.3); sun.position.set(-4, 8, 3); sc.add(sun);
  return {sc, cam, K, get, pool, mark, aimL,
    dispose() { for (const o of bin) { try { o.dispose(); } catch (e) { /* rien */ } } }};
}
function pq3Pose(V, P) {
  P.objs.forEach((o, i) => { const [m, sh] = V.get(i, o.k); m.visible = sh.visible = o.on; if (!o.on) return; m.position.set(o.x, (o.y || 0) + o.r, o.z); m.rotation.set(o.rx || 0, 0, o.rz || 0); sh.position.set(o.x + .01, .006, o.z + .01); const k = o.r * 2.6 * Math.max(.3, 1 - (o.y || 0) / 3); sh.scale.set(k, k, 1); });
  for (let i = P.objs.length; i < V.pool.length; i++) { V.pool[i][0].visible = V.pool[i][1].visible = false; }
  V.mark.visible = V.aimL.visible = !!P.aim; if (P.aim) { const [lx, lz] = P.aim; V.mark.position.set(lx, .01, lz); const dx = lx, dz = lz - .1, l = Math.hypot(dx, dz); V.aimL.position.set(dx / 2, .008, .1 + dz / 2); V.aimL.rotation.z = Math.atan2(dx, -dz) * -1; V.aimL.scale.set(.05, l, 1); }
  const c = P.cam; V.cam.fov = c[2]; V.cam.position.set(...c[0]); V.cam.lookAt(...c[1]); V.cam.updateProjectionMatrix();
}
function pq3Scr(V, x, y, z, W, H) { const v = new V.K.T.Vector3(x, y, z).project(V.cam); return v.z > 1 ? null : [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
// ---------------------------------------------------------------- le jeu
function petanqueScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, P = null, K3; const L = mkLoud(), me = (q && q.n) || 'Reda', ink = DS.ink;
  const PH = ['in', 'aim', 'fly', 'roll', 'look', 'mes', 'end'];
  const co = () => S.objs[0], mine = () => S.objs.filter(o => o.k === 'me' && o.on);
  const dist = o => Math.hypot(o.x - co().x, o.z - co().z) - (o.k === 'me' ? 0 : 0);
  const aimOf = (dx, dy) => { const D = 2 + Math.max(0, Math.min(1, -dy / (H * .45))) * 10.5, a = Math.max(-.5, Math.min(.5, Math.atan2(dx, -dy) * .4)); return [Math.max(-PQ_X + .1, Math.min(PQ_X - .1, Math.sin(a) * D)), .1 - Math.cos(a) * D]; };
  function newMene(m, t) {
    const pl = P[m]; S.m = m; S.b = 0; S.ph = 'in'; S.t0 = t; S.th = null; S.mres = null;
    S.objs = [{k: 'co', x: pl.cx, z: pl.cz, vx: 0, vz: 0, r: PQ_RC, on: true}, ...pl.papy.map(([x, z]) => ({k: 'papy', x, z, vx: 0, vz: 0, r: PQ_RB, on: true}))];
  }
  function launch(t, lx, lz, rk) {                              // la boule part : vol en cloche jusqu'au point de chute, puis elle roulera
    const D = Math.hypot(lx, lz - .1), Tf = .55 + D * .045, n1 = Math.sin(rk * 91.7), n2 = Math.sin(rk * 37.3 + 1.3);
    const o = {k: 'me', x: 0, z: .1, vx: 0, vz: 0, r: PQ_RB, on: true, y: 1};
    S.objs.push(o); S.th = {lx, lz, D, t0: t, T: Tf, apex: 1.1 + D * .16, roll: .15 * D * (1 + .25 * n1), dev: .07 * n2, o: S.objs.length - 1};
    S.ph = 'fly'; S.t0 = t; this_.urgent = true; if (!this_.mode) { L.snd('swish'); L.vib(10); }
  }
  function land(t) {                                            // elle touche le gravier : elle roule (ou elle tombe pile sur une boule : carreau)
    const th = S.th, o = S.objs[th.o], dirx = th.lx / th.D, dirz = (th.lz - .1) / th.D, a = Math.atan2(dirx, dirz) + th.dev;
    o.x = th.lx; o.z = th.lz; o.y = 0; const v0 = Math.sqrt(2 * 1.25 * Math.max(.05, th.roll));
    o.vx = Math.sin(a) * v0; o.vz = Math.cos(a) * v0;
    if (!(this_.mode === 'ai' && plan)) { const hit = S.objs.find(p => p !== o && p.on && Math.hypot(p.x - o.x, p.z - o.z) < (p.r + o.r) * 1.25);
      if (hit) { const sp = hit.k === 'co' ? 3.2 : 2.3; hit.vx = Math.sin(a) * sp; hit.vz = Math.cos(a) * sp; o.vx *= .15; o.vz *= .15; if (!this_.mode) { L.snd('tok'); ban.show(hit.k === 'co' ? 'Le cochonnet a valsé !' : 'Carreau !', '#ffe9b0', null, .9); } } }
    else { const pl = plan.th[S.m * PQ_B + S.b]; o.vx = o.vz = 0; S.aiRoll = {x0: o.x, z0: o.z, x1: pl.x, z1: pl.z, t0: t, T: .9 + Math.hypot(pl.x - o.x, pl.z - o.z) * .6}; }
    S.ph = 'roll'; S.t0 = t; if (!this_.mode) L.snd('thump');
  }
  function physics(dt) {                                        // tout ce qui roule : frottement du gravier, bosses, chocs, traverses
    const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n;
    for (let s = 0; s < n; s++) {
      for (const o of S.objs) { if (!o.on || o.y > 0) continue; const v = Math.hypot(o.vx, o.vz); if (v < .015) { o.vx = o.vz = 0; continue; }
        const k = (o.k === 'co' ? 2.2 : 1.25) * h, f = Math.max(0, v - k) / v; o.vx *= f; o.vz *= f;
        const bump = Math.sin(o.x * 9.1 + o.z * 3.7 + (cfg.seed % 97)) * Math.cos(o.z * 5.3) * .12 * h; o.vx += bump * Math.min(1, v);
        o.x += o.vx * h; o.z += o.vz * h; o.rx = (o.rx || 0) - o.vz * h / o.r; o.rz = (o.rz || 0) + o.vx * h / o.r;
        if (Math.abs(o.x) > PQ_X - o.r) { o.x = Math.sign(o.x) * (PQ_X - o.r); o.vx *= -.4; } if (o.z > PQ_Z0 - o.r || o.z < PQ_Z1 + o.r) { o.z = Math.max(PQ_Z1 + o.r, Math.min(PQ_Z0 - o.r, o.z)); o.vz *= -.4; } }
      for (let i = 0; i < S.objs.length; i++) for (let j = i + 1; j < S.objs.length; j++) {
        const a = S.objs[i], b = S.objs[j]; if (!a.on || !b.on || a.y > 0 || b.y > 0) continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), md = a.r + b.r; if (d >= md || d < 1e-6) continue;
        const nx = dx / d, nz = dz / d, ma = a.k === 'co' ? .05 : 1, mb = b.k === 'co' ? .05 : 1, rv = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz, ov = md - d;
        a.x -= nx * ov * mb / (ma + mb); a.z -= nz * ov * mb / (ma + mb); b.x += nx * ov * ma / (ma + mb); b.z += nz * ov * ma / (ma + mb);
        if (rv < 0) { const jj = -(1 + .7) * rv / (1 / ma + 1 / mb); a.vx -= jj * nx / ma; a.vz -= jj * nz / ma; b.vx += jj * nx / mb; b.vz += jj * nz / mb; if (!this_.mode && -rv > .25) L.snd('tok'); }
      }
    }
  }
  const moving = () => S.objs.some(o => o.on && (Math.abs(o.vx) > .015 || Math.abs(o.vz) > .015));
  function settle(t) {                                          // tout s'est arrêté : on regarde où est la boule
    const o = S.objs[S.th.o], d = dist(o); S.last = d; S.ph = 'look'; S.t0 = t; this_.urgent = true;
    if (this_.mode) return;
    if (d <= PQ_BIB) { L.snd('cheer'); L.vib([30, 40, 30]); ban.show('Biberon !', DS.gold, 'elle touche le cochonnet', 1.1); }
    else ban.show(d < 1 ? `À ${Math.round(d * 100)} cm` : `À ${nf(d, 2)} m`, d < .2 ? DS.good : d < .6 ? '#ffe9b0' : '#ffb347', null, 1);
  }
  function measure(t) {                                         // fin de mène : la mesure, et les points
    const res = mine().map(o => { const d = dist(o); return {d, p: pqPts(d), x: o.x, z: o.z}; });
    if (this_.mode === 'ai' && plan) res.forEach((r, i) => { r.p = plan.th[S.m * PQ_B + i].p; });
    const tot = res.reduce((a, r) => a + r.p, 0); S.mres = res; S.pts += tot; S.mp[S.m] = tot; S.ph = 'mes'; S.t0 = t; this_.urgent = true;
    if (!this_.mode) { ban.show(`Mène ${S.m + 1} : ${tot} points`, tot >= 200 ? DS.gold : '#ffe9b0', res.some(r => r.p === 130) ? 'avec un biberon !' : null, 1.6); L.snd(tot >= 200 ? 'fanfare' : 'ding'); }
  }
  const camOf = () => {                                         // derrière le rond pour viser ; près du cochonnet quand ça roule et pour la mesure
    const c = co(), o = S.th && S.objs[S.th.o] && S.objs[S.th.o].on ? S.objs[S.th.o] : c, mx = (o.x + c.x) / 2, mz = (o.z + c.z) / 2, sep = Math.min(4, Math.hypot(o.x - c.x, o.z - c.z));
    const aim = [[c.x * .4, 3.5, c.z + 5], [c.x * .6, 0, c.z + .3], 34], near = [[mx * .8, 1.4 + sep * .55, mz + 2.2 + sep * .5], [mx, 0, mz - .1], 42], ms = mine(), ax = ms.length ? (c.x + ms.reduce((a, b) => a + b.x, 0) / ms.length) / 2 : c.x, az = ms.length ? (c.z + ms.reduce((a, b) => a + b.z, 0) / ms.length) / 2 : c.z, spr = Math.min(3, Math.max(.6, ...ms.map(b => Math.hypot(b.x - ax, b.z - az)))), mes = [[ax, 1.3 + spr * 1.9, az + .7 + spr * .6], [ax, 0, az - .05], 50];
    if (window.__pqCam) return window.__pqCam(c);                // (vignettes)
    return S.ph === 'in' ? [[0, 2.3, 3.4], [0, 1.2, -14], 52] : S.ph === 'roll' || S.ph === 'look' ? near : S.ph === 'mes' || S.ph === 'end' ? mes : aim;
  };
  function camUpd(dt) { const ct = camOf(); if (!S.cam) { S.cam = JSON.parse(JSON.stringify(ct)); return; } const kc = 1 - Math.exp(-dt * (S.ph === 'roll' ? 1.8 : 3)); for (let i = 0; i < 2; i++) for (let a = 0; a < 3; a++) S.cam[i][a] += (ct[i][a] - S.cam[i][a]) * kc; S.cam[2] += (ct[2] - S.cam[2]) * kc; }
  function draw2D(g, t) {                                       // sans WebGL : le terrain vu de dessus, autour du cochonnet
    const c = co(), sx = W / 4.4, X = x => W / 2 + x * sx, Z = z => H * .5 + (z - c.z) * sx;
    g.fillStyle = '#b9a37e'; g.fillRect(0, 0, W, H); g.fillStyle = '#d8c7a4'; g.fillRect(X(-2), Z(-13.5), 4 * sx, 15 * sx); g.strokeStyle = '#8b5a2e'; g.lineWidth = 5; g.strokeRect(X(-2), Z(-13.5), 4 * sx, 15 * sx);
    for (const o of S.objs) { if (!o.on) continue; const r = Math.max(o.k === 'co' ? 3 : 6, o.r * sx), y = (o.y || 0) * sx * .5; circ(g, X(o.x) + 2, Z(o.z) + 2, r, 'rgba(0,0,0,.25)'); circ(g, X(o.x), Z(o.z) - y, r + 1.5, ink); circ(g, X(o.x), Z(o.z) - y, r, o.k === 'co' ? '#ff9a2e' : o.k === 'papy' ? '#8a6a44' : '#c9ced6'); }
    if (S.aimP) { const [lx, lz] = S.aimP; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(X(lx), Z(lz), 14, 0, 7); g.stroke(); }
  }
  function boule(g, x, y, r, kind) { circ(g, x, y + r * .15, r * 1.05, 'rgba(0,0,0,.2)'); circ(g, x, y, r + 1.6, ink); const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); gr.addColorStop(0, kind === 'papy' ? '#e8c99a' : '#ffffff'); gr.addColorStop(1, kind === 'papy' ? '#7a5a34' : '#9aa1ab'); circ(g, x, y, r, gr);
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); for (const k of [-.35, 0, .35]) { g.beginPath(); g.ellipse(x, y + k * r, r, r * .18, 0, 0, 7); g.strokeStyle = 'rgba(40,40,50,.6)'; g.lineWidth = Math.max(1, r * .08); g.stroke(); } g.restore(); }
  function introCards(g, t, e) {                                // l'annonce de la mène, en images
    const pk = e < .28 ? .55 + .55 * easeOut(e / .28) : 1.1 - .1 * clamp01((e - .28) / .15), pw = W * .9, ph = H * .36, c = co();
    const txt = ['Trois boules au plus près du cochonnet', 'Les anciens ont déjà joué : tu peux les taper', 'Plus loin… et une boule juste devant !'][S.m];
    const cards = [['near', 'au plus près'], S.m ? ['papy', S.m === 1 ? 'les boules des anciens' : 'une est devant'] : ['roll', 'vise court : elle roule'], ['bib', 'au contact : 130']];
    g.save(); g.translate(W / 2, H * .42); g.scale(pk, pk); dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
    dsText(g, `MÈNE ${S.m + 1}/${PQ_M}`, 0, -ph * .38, W * .085, DS.gold, {out: ink, ow: W * .016, sh: 'rgba(20,14,50,.45)'});
    dsText(g, txt, 0, -ph * .22, W * .043, ink, {f: DS.body, w: 900, sh: false, mw: pw * .9});
    const cw = pw * .3, ch = ph * .5, cy = ph * .13;
    cards.forEach(([k, cap], i) => { const cx = (i - 1) * (cw + W * .02), pop = clamp01((e - .25 - i * .18) / .25); if (pop <= 0) return; const sk = pop < 1 ? easeOut(pop) : 1;
      g.save(); g.translate(cx, cy); g.scale(sk, sk); rr(g, -cw / 2, -ch / 2, cw, ch, 14, '#f6efe1', '#b9935a', 3); const s0 = cw * .13, by = -ch * .05;
      if (k === 'near') { circ(g, 0, by, s0 * .45 + 1.5, ink); circ(g, 0, by, s0 * .45, '#ff9a2e'); boule(g, -s0 * 1.4, by + s0 * .3, s0, 'me'); boule(g, s0 * 1.6, by - s0 * .6, s0, 'me'); line(g, 0, by, -s0 * 1.4, by + s0 * .3, '#ffd34a', 3); }
      else if (k === 'roll') { boule(g, s0 * 1.2, by - s0 * .2, s0, 'me'); for (const d of [1, 2, 3]) circ(g, s0 * 1.2 - d * s0 * .9, by - s0 * .2 + d * s0 * .15, s0 * .12, 'rgba(28,27,58,.4)'); circ(g, -s0 * 1.6, by + s0 * .5, s0 * .4, 'rgba(255,255,255,.0)'); g.strokeStyle = ink; g.lineWidth = 2.5; g.beginPath(); g.arc(-s0 * 1.7, by + s0 * .45, s0 * .55, 0, 7); g.stroke(); }
      else if (k === 'papy') { circ(g, 0, by - s0 * .6, s0 * .45 + 1.5, ink); circ(g, 0, by - s0 * .6, s0 * .45, '#ff9a2e'); boule(g, S.m === 2 ? 0 : -s0 * 1.4, S.m === 2 ? by + s0 * .7 : by + s0 * .2, s0, 'papy'); boule(g, s0 * 1.5, by - s0 * .4, s0, 'papy'); }
      else { circ(g, s0 * .75, by, s0 * .45 + 1.5, ink); circ(g, s0 * .75, by, s0 * .45, '#ff9a2e'); boule(g, -s0 * .55, by, s0, 'me'); dsText(g, '130', 0, by + s0 * 1.5, s0 * .9, DS.gold, {out: ink, ow: 3}); }
      dsText(g, cap, 0, ch * .37, Math.min(W * .034, cw * .14), ink, {f: DS.body, w: 900, sh: false, mw: cw * .92}); g.restore(); });
    g.restore();
  }
  const scr = (x, y, z) => { if (S.three && PQ3) { const p = pq3Scr(PQ3, x, y, z, W, H); if (p) return p; } const c = co(), sx = W / 4.4; return [W / 2 + x * sx, H * .5 + (z - c.z) * sx]; };
  return {
    dur: PQ_END, skin: 'ds', hint: 'Glisse vers le haut : le rond montre où tombe la boule. Lâche pour lancer.',
    bar: t => S && S.ph === 'aim' ? Math.max(0, 1 - (t - S.t0) / PQ_AIM) : 1,
    init(w, h) { W = w; H = h; this_ = this; P = pqPlan(cfg.seed); S = {m: 0, b: 0, ph: 'in', t0: 0, pts: 0, mp: [], objs: [], th: null, fd: null, mres: null, last: null, cam: null}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; newMene(0, 0); rivals = mpRivals(this, q, petanqueScene, cfg, W, H, 7); dsFonts(); },
    down(x, y) { if (this.mode || S.ph !== 'aim') return; S.fd = {x0: x, y0: y, x, y}; },
    move(x, y) { if (S.fd) { S.fd.x = x; S.fd.y = y; S.aimP = S.fd.y0 - y > H * .02 ? aimOf(x - S.fd.x0, y - S.fd.y0) : null; } },
    up(x, y, t) { if (this.mode || !S.fd) return; const fd = S.fd; S.fd = null; S.aimP = null; if (S.ph !== 'aim' || fd.y0 - y < H * .02) return; const [lx, lz] = aimOf(x - fd.x0, y - fd.y0); launch(t, lx, lz, P[S.m].rk[S.b] + S.b * .37); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; if (!this._ghost) camUpd(dt);
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      const el = t - S.t0, ai = this.mode === 'ai' && plan;
      if (S.ph === 'in' && el >= PQ_IN) { S.ph = 'aim'; S.t0 = t; }
      else if (S.ph === 'aim') {
        if (ai) { const pl = plan.th[S.m * PQ_B + S.b]; if (el >= pl.A) launch(t, pl.lx, pl.lz, .5); }
        else if (el >= PQ_AIM) { S.fd = null; S.aimP = null; S.objs.push({k: 'me', x: 0, z: .1, vx: 0, vz: 0, r: PQ_RB, on: false}); S.th = {o: S.objs.length - 1}; S.last = 99; S.ph = 'look'; S.t0 = t; if (!this.mode) ban.show('Trop tard !', '#ffb347', 'boule perdue', .9); }
      }
      else if (S.ph === 'fly') { const th = S.th, o = S.objs[th.o], u = Math.min(1, el / th.T); o.x = th.lx * u; o.z = .1 + (th.lz - .1) * u; o.y = Math.max(0, 4 * u * (1 - u) * th.apex + (1 - u) * 1); o.rx = (o.rx || 0) - dt * 9; if (u >= 1) land(S.t0 + th.T); }
      else if (S.ph === 'roll') {
        if (ai && S.aiRoll) { const R0 = S.aiRoll, o = S.objs[S.th.o], u = Math.min(1, (t - R0.t0) / R0.T), e = 1 - Math.pow(1 - u, 2); o.x = lerp(R0.x0, R0.x1, e); o.z = lerp(R0.z0, R0.z1, e); o.rx = (o.rx || 0) - dt * 6 * (1 - u); if (u >= 1) settle(t); }
        else { physics(dt); if (!moving() || el > 6) { for (const o of S.objs) o.vx = o.vz = 0; settle(t); } }
      }
      else if (S.ph === 'look' && el >= PQ_LOOK) { if (S.b < PQ_B - 1) { S.b++; S.ph = 'aim'; S.t0 = t; S.th = null; } else measure(t); }
      else if (S.ph === 'mes' && el >= PQ_MES) { if (S.m < PQ_M - 1) newMene(S.m + 1, t); else { S.ph = 'end'; S.t0 = t; } }
      else if (S.ph === 'end' && el >= 1) this.over = true;
      if (t >= this.dur) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, clean = !!window.__thumbClean; if (!S.cam) camUpd(0);
      const objs = S.objs.map(o => ({k: o.k, x: o.x, z: o.z, y: o.y || 0, r: o.r, on: o.on, rx: o.rx, rz: o.rz}));
      if (K3 === undefined) K3 = /[?&]no3d\b/.test(location.search) ? false : ch3Kit() || false;
      let three = false;
      if (K3) { try { if (!PQ3 || PQ3.K !== K3) PQ3 = pq3View(K3); pq3Pose(PQ3, {objs, aim: S.aimP && !this.mode ? S.aimP : null, cam: S.cam}); gf3Out(K3, PQ3, g, W, H); three = true; S.three = true; } catch (e) { console.warn('pétanque 3D', e); K3 = false; S.three = false; } }
      if (!three) draw2D(g, t);
      // la mesure : un mètre ruban du cochonnet à chacune de tes boules
      if ((S.ph === 'mes' || S.ph === 'end') && S.mres) { const c = co(), [cx, cy] = scr(c.x, .02, c.z);
        S.mres.forEach((r, i) => { const k = clamp01((t - S.t0 - .2 - i * .35) / .3); if (k <= 0) return; const [bx, by] = scr(r.x, .02, r.z), ex = lerp(cx, bx, k), ey = lerp(cy, by, k);
          line(g, cx, cy, ex, ey, ink, 5); line(g, cx, cy, ex, ey, '#ffd34a', 3); if (k >= 1) dsPill(g, bx, by - H * .035, H * .03, r.p === 130 ? 'biberon · 130' : `${Math.round(r.d * 100)} cm · ${r.p}`, {fill: r.p >= 80 ? DS.good : r.p >= 40 ? DS.gold : '#e6dfd0', col: r.p >= 80 ? '#fff' : ink}); }); }
      if (!clean) {
        const lab = S.ph === 'end' ? 'Terminé' : `Mène ${S.m + 1}/${PQ_M} · boule ${Math.min(PQ_B, S.b + 1)}/${PQ_B}`;
        dsPill(g, W * .04, H * .03, H * .036, lab, {a: 'left', fill: DS.paper}); dsPill(g, W * .96, H * .03, H * .036, `${S.pts} pts`, {a: 'right', fill: DS.gold});
        const left = S.ph === 'end' || S.ph === 'mes' ? 0 : PQ_B - S.b - (S.ph === 'aim' || S.ph === 'in' ? 0 : 1); for (let i = 0; i < PQ_B; i++) { const x = W * (.08 + i * .06), y = H * .085; circ(g, x, y, W * .022 + 1.5, ink); circ(g, x, y, W * .022, i < left ? '#c9ced6' : 'rgba(0,0,0,.25)'); if (i < left) circ(g, x - W * .007, y - W * .007, W * .007, '#ffffff'); }
        const best = S.ph === 'in' ? undefined : mine().filter(o => !(o.y > 0)).map(dist).sort((a, b) => a - b)[0];
        if (best !== undefined && S.ph !== 'mes' && S.ph !== 'end') dsPill(g, W * .96, H * .085, H * .032, best <= PQ_BIB ? 'ta meilleure : au contact !' : `ta meilleure : ${best < 1 ? Math.round(best * 100) + ' cm' : nf(best, 2) + ' m'}`, {a: 'right', fill: hexA('#fffaf0', .92)});
        if (S.ph === 'aim' && !this.mode && !S.fd) dsPill(g, W / 2, H * .9, H * .042, 'Glisse vers le haut… et lâche !', {fill: hexA('#fffaf0', .94)});
        if (S.fd && S.aimP) { const D = Math.hypot(S.aimP[0], S.aimP[1] - .1), c = co(), dc = Math.hypot(S.aimP[0] - c.x, S.aimP[1] - c.z); dsPill(g, W / 2, H * .9, H * .042, S.aimP[1] > c.z + 3 ? `chute à ${nf(D, 1)} m… plus loin ↑` : `chute à ${nf(dc, 1)} m du cochonnet · ça roule après`, {fill: hexA('#fffaf0', .94)}); }
        let x = W * .06; for (const R of rivals) { if (R.rec) continue; const v = R.sc ? R.sc.value() : R.a ? R.a[1] : 0; dsPortrait(g, R.nm, x, H * .955, W * .028, {col: R.col}); dsText(g, String(v), x + W * .036, H * .956, W * .03, '#fff', {a: 'left', f: DS.body, w: 900, sh: 'rgba(0,0,0,.6)'}); x += W * .15; }
      }
      if (S.ph === 'in' && !clean) introCards(g, t, t - S.t0);
      fx.draw(g); ban.draw(g, W, H * (S.ph === 'in' || S.ph === 'aim' ? .74 : .3), dt, W * .09); drawPops(g, dt);
    },
    value: () => S.pts, live: () => S.pts,
    scoreTxt: () => `${ic('circle')} ${S.pts} pts`, endTxt: v => `${v} points`,
    snap: t => { const a = [Math.round(t * 100) / 100, S.pts, S.m, S.b, PH.indexOf(S.ph), Math.round((t - S.t0) * 100), S.objs.length]; for (const o of S.objs) a.push(Math.round(o.x * 1000), Math.round(o.z * 1000), Math.round((o.y || 0) * 1000), o.on ? 1 : 0); return a; },
    apply(a) {
      const t = a[0]; if (a[2] !== S.m) newMene(a[2], t); S.pts = a[1]; S.b = a[3]; const ph = PH[a[4]] || 'in'; S.t0 = t - a[5] / 100;
      const n = a[6]; while (S.objs.length < n) S.objs.push({k: 'me', x: 0, z: 0, vx: 0, vz: 0, r: PQ_RB, on: true}); S.objs.length = n;
      for (let i = 0; i < n; i++) { const o = S.objs[i], b = 7 + i * 4; o.x = a[b] / 1000; o.z = a[b + 1] / 1000; o.y = a[b + 2] / 1000; o.on = !!a[b + 3]; }
      if (ph === 'mes' && S.ph !== 'mes') S.mres = mine().map(o => { const d = dist(o); return {d, p: pqPts(d), x: o.x, z: o.z}; });
      S.ph = ph;
    },
    ai(v, salt = 1) {                                           // un bot : où finit chacune de ses 9 boules pour faire pile v
      const rr2 = seedR(cfg, 811 + salt), PL = P || pqPlan(cfg.seed); v = pqOk(v);
      let b = v > 900 ? Math.ceil((v - 900) / 30) : 0; while (b > 0 && 130 * b > v) b--;
      const ps = Array(9).fill(0), bi = [...Array(9).keys()].sort(() => rr2() - .5).slice(0, b); bi.forEach(i => { ps[i] = 130; });
      let rest = v - 130 * b; const others = [...Array(9).keys()].filter(i => !bi.includes(i));
      for (let g = 0; rest > 0 && g < 2000; g++) { const i = others[Math.floor(rr2() * others.length)]; const add = Math.min(rest, 100 - ps[i], 1 + Math.floor(rr2() * 35)); if (add > 0) { ps[i] += add; rest -= add; } }
      plan = {th: ps.map((p, i) => { const m = Math.floor(i / PQ_B), c = PL[m], d = p === 130 ? PQ_BIB * .8 : PQ_BIB + 1.2 * (1 - p / 100) + (p === 0 ? .4 + rr2() : 0), an = rr2() * Math.PI * 2, x = Math.max(-PQ_X + .1, Math.min(PQ_X - .1, c.cx + Math.cos(an) * d)), z = c.cz + Math.sin(an) * d;
        const back = .8 + rr2() * .9; return {p, x, z, lx: x * .92, lz: z + back, A: 1 + rr2() * 2}; })};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
  };
}
function pqOk(v) { v = Math.round(mgNum(v, 0, 1170, 0)); for (; v > 0; v--) { let b = v > 900 ? Math.ceil((v - 900) / 30) : 0; while (b > 0 && 130 * b > v) b--; if (v - 130 * b <= 100 * (9 - b)) return v; } return 0; }
PLACE_GAMES.petanque = {
  name: 'La pétanque du vieux gymnase', rule: 'Sur les terrains devant le vieux gymnase : 3 mènes de 3 boules. Glisse vers le haut, le rond sur le gravier montre où ta boule va tomber (geste long = loin, l’angle vise) ; lâche pour lancer. Elle roule encore un peu après, et le gravier n’est pas tout plat. Les boules se cognent, le cochonnet aussi. À la fin de chaque mène on mesure : jusqu’à 100 points par boule (0 au-delà de 1,20 m), 130 si elle touche le cochonnet. Mènes 2 et 3 : les boules des anciens sont déjà là.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => pqOk(v), key: v => v,
  fmt: v => `${v} pts`, sub: () => `${PQ_M} mènes, ${PQ_B} boules`,
  bot: () => { const sk = .35 + R() * .45; let s = 0; for (let i = 0; i < PQ_M * PQ_B; i++) { const d = Math.abs((R() + R() - 1) * (1.6 - sk * 1.2)); s += pqPts(d); } return pqOk(s); },
  sim: (v, c, t) => t >= 50000 ? {fin: v} : {v: Math.round(v * Math.max(0, Math.min(1, t / 50000)))},
  dur: () => 50000,
  viz: s => `<span class="mv-txt">${ic('circle')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: petanqueScene,
};
window.__pqT = {pqPlan, pqPts, pqOk, view: () => PQ3};
