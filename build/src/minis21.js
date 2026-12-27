// ================================================================ LYCÉE JEAN LURÇAT : « Le baby-foot du lycée »
// Sous le préau du lycée, le baby-foot… mais que des tirs au but. Cinq tirs : ton avant-centre tient la balle, tu glisses
// pour la placer (le gardien d'en face suit comme il peut) et tu lâches pour frapper ; plus ton doigt file au moment où tu
// lâches, plus la frappe part en biais (la « pissette »). Cinq arrêts : leur avant feinte à droite, à gauche, puis frappe ;
// tu glisses pour placer ton gardien. Les défenses sont relevées : c'est un duel avant-centre contre gardien.
// Un but : 100 points (+ jusqu'à 19 s'il rase le poteau) ; un arrêt : 100 points.
const BF_N = 5, BF_GO = 4.2, BF_RDY = .8, BF_AIM = 3.6, BF_RES = 1.4, BF_OUT = 1.7;
const BF_X = .34, BF_Z = .6, BF_BR = .017, BF_GW = .1, BF_IN = BF_GW - BF_BR, BF_POST = BF_GW + BF_BR;
const BF_ROD = [.525, .375, .225, .075, -.075, -.225, -.375, -.525];           // les 8 barres, de notre but (z > 0) vers le leur
const BF_MEN = [[0], [-.12, .12], [-.2, 0, .2], [-.24, -.12, 0, .12, .24], [-.24, -.12, 0, .12, .24], [-.2, 0, .2], [-.12, .12], [0]];
const BF_TEAM = [0, 0, 1, 0, 1, 0, 1, 1];                                     // 0 : nous (bleu), 1 : le lycée (rouge)
const BF_SMAX = .115, BF_GMAX = .105, BF_KW = .037, BF_KWME = .042, BF_VS = 1.6, BF_ZB = -.3, BF_ZT = .255, BF_KZ = -.525, BF_MZ = .525;
const BF_PX = .46;                                                             // mètres de barre pour une largeur d'écran glissée (× W)
// le gardien d'en face, tir après tir : [il regarde la balle toutes les … s, vitesse (m/s), anticipation (s), réaction au tir (s), plongeon (m/s)]
const BF_AI = [[.42, .55, 0, .2, .7, .05], [.38, .62, .03, .19, .75, .042], [.34, .7, .06, .18, .8, .034], [.3, .78, .09, .17, .85, .026], [.27, .86, .12, .16, .9, .018]];   // (+ son imprécision, en m)
const BF_END = BF_GO + BF_N * (BF_RDY + BF_AIM + .7 + BF_RES) + BF_N * (BF_RDY + 3 + .7 + BF_RES) + BF_OUT;
const bfBonus = x => Math.round(19 * Math.max(0, Math.min(1, (Math.abs(x) - .03) / (BF_IN - .03))));
const bfVal = res => res.reduce((s, r) => s + (!r ? 0 : r.r === 'but' ? 100 + (r.b || 0) : r.r === 'arret' ? 100 : 0), 0);
const BF_RC = ['', 'but', 'arret', 'poteau', 'cadre', 'encaisse', 'arrete'];   // arret : TON arrêt ; arrete : ton tir arrêté
function bfAt(x0, vx, dt) {                                                    // où sera la balle (rebonds sur les bandes compris)
  const L = BF_X - BF_BR; let x = x0 + vx * dt;
  for (let i = 0; i < 4 && Math.abs(x) > L; i++) x = Math.sign(x) * 2 * L - x;
  return x;
}
// leurs cinq tirs (les mêmes feintes pour tout le monde) : l'avant promène la balle, de plus en plus vite ; passé Tmin,
// dès qu'il voit une ouverture entre la balle et ton gardien, il frappe (en biais, du côté ouvert) ; à Tmax il frappe quand même
function bfPlan(seed) {
  const r = mulberry(((seed || 1) ^ 0x62616279) >>> 0), cl = x => Math.max(-.105, Math.min(.105, x));
  const sp = [.2, .27, .34, .41, .48], vz = [1, 1.1, 1.2, 1.32, 1.45], ang = [.03, .07, .12, .17, .22];
  return [0, 1, 2, 3, 4].map(j => {
    let x = (r() - .5) * .08, tt = .35; const way = [[0, x], [tt, x]];
    const nm = 2 + Math.floor(r() * 2) + (j >= 3 ? 1 : 0);
    for (let m = 0; m < nm; m++) {
      let nx = cl((r() * 2 - 1) * .105); if (Math.abs(nx - x) < .06) nx = cl(x + (nx >= x ? .07 : -.07)); if (Math.abs(nx - x) < .03) nx = cl(x - Math.sign(nx - x || 1) * .07);
      tt += Math.abs(nx - x) / (sp[j] * (.8 + r() * .45)); way.push([tt, nx]); x = nx;
      if (m < nm - 1) { tt += .08 + r() * (j >= 2 ? .22 : .38); way.push([tt, x]); }
    }
    const T = Math.max(1.3, way[way.length - 1][0] + .1 + r() * .3), Tmin = Math.min(T - .2, Math.max(1.05, way[1][0] + .5 + r() * .4));
    return {way, T, Tmin, Tmax: T + .7, vz: vz[j], ang: ang[j], need: [.08, .07, .06, .05, .045][j], j};
  });
}
function bfWay(way, t) {                                                       // la position de leur avant au temps t (glissés adoucis)
  if (t <= way[0][0]) return way[0][1];
  for (let i = 1; i < way.length; i++) if (t <= way[i][0]) { const a = way[i - 1], b = way[i], u = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1, e = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * e; }
  return way[way.length - 1][1];
}
// le gardien d'en face : il suit la balle avec du retard (et, aux derniers tirs, il anticipe le mouvement) ;
// une fois la frappe partie, il plonge vers l'endroit où elle va passer, passé son temps de réaction
function bfHist(h, t) {
  if (!h.length) return 0; if (t <= h[0][0]) return h[0][1];
  for (let i = h.length - 1; i > 0; i--) if (h[i - 1][0] <= t) { const a = h[i - 1], b = h[i], u = b[0] > a[0] ? Math.min(1, (t - a[0]) / (b[0] - a[0])) : 1; return a[1] + (b[1] - a[1]) * u; }
  return h[h.length - 1][1];
}
function bfKeeper(K, lvl, t, dt) {                                             // K : {g, h (historique de la balle), next, tg, rk, shotT, pred}
  const [dec, vmax, lead, rea, dive, err] = BF_AI[Math.max(0, Math.min(4, lvl))];
  let sp = vmax;
  if (K.shotT !== undefined && t - K.shotT >= rea) { K.tg = K.pred; sp = dive; }   // la frappe est partie : il plonge
  else if (K.next === undefined || t >= K.next) {                                  // un coup d'œil : il va là où est la balle (et un peu plus loin s'il anticipe)
    const x = bfHist(K.h, t - .03), v = (x - bfHist(K.h, t - .13)) / .1; K.tg = x + v * lead + (K.rk ? (K.rk() - .5) * 2 * err : 0);
    K.next = t + dec * (.75 + .5 * (K.rk ? K.rk() : .5));
  }
  const tg = Math.max(-BF_GMAX, Math.min(BF_GMAX, K.tg === undefined ? 0 : K.tg));
  const d = tg - K.g, m = sp * dt; K.g += Math.abs(d) <= m ? d : Math.sign(d) * m;
  return K.g;
}
// leur frappe : du côté où ton gardien n'est pas, toujours cadrée
function bfTheir(p, t, x, gk) {
  const dir = Math.abs(x - gk) > .004 ? Math.sign(x - gk) : (x > 0 ? -1 : 1), mv = (bfWay(p.way, t + .02) - bfWay(p.way, t - .02)) / .04;
  let vx = dir * p.ang + mv * .35; const fl = (BF_Z - BF_ZT) / p.vz;
  const land = bfAt(x, vx, fl); if (Math.abs(land) > .075) vx = (Math.sign(land) * .072 - x) / fl;
  return vx;
}
// ---------------------------------------------------------------- la scène 3D : le baby-foot sous le préau du lycée
let BF3 = null;
const BF_CAM = {intro: [[0, 1.05, 2], [0, .95, -3], 50], tir: [[0, 1.06, .05], [0, -.05, -.3], 46], def: [[0, .8, .76], [0, -.05, .25], 58], end: [[0, 1.5, 1.62], [0, -.02, -.12], 54]};
function bf3View(K) {
  const T = K.T, sc = new T.Scene(), bin = [], keep = o => { bin.push(o); return o; };
  const cam = new T.PerspectiveCamera(54, .56, .03, 90);
  const MAT = {}, M = (c, o = {}) => { const k = c + JSON.stringify(o); return MAT[k] || (MAT[k] = keep(new T.MeshStandardMaterial(Object.assign({color: c, roughness: .66, metalness: 0}, o)))); };
  const GEO = {}, G = (k, f) => GEO[k] || (GEO[k] = keep(f()));
  const box = (w, h, d) => G(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d));
  const outline = w => keep(new T.ShaderMaterial({uniforms: {w: {value: w}, c: {value: new T.Color('#1c1b3a')}}, side: T.BackSide,
    vertexShader: 'uniform float w; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 n = normalize(normalMatrix * normal); mv.xyz += n * w * (0.5 + 0.5 * -mv.z); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 c; void main() { gl_FragColor = vec4(c, 1.0); }'}));
  const OUT = outline(.0035), OUTb = outline(.012);
  const ctex = (w, h, f, rep) => { const t = keep(K.ctex(w, h, f)); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const mesh = (geo, mat, par, x = 0, y = 0, z = 0, ol = null, sh = true) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); if (sh) { m.castShadow = true; m.receiveShadow = true; } par.add(m); if (ol) m.add(new T.Mesh(geo, ol)); return m; };
  const grain = (x, w, h, base, n, a) => { x.fillStyle = base; x.fillRect(0, 0, w, h); const r = mulberry(n); for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(${r() < .5 ? '40,20,8' : '255,220,170'},${a * (.3 + r() * .7)})`; x.lineWidth = 1 + r() * 2; x.beginPath(); const y = r() * h; x.moveTo(0, y); x.bezierCurveTo(w * .3, y + (r() - .5) * 14, w * .7, y + (r() - .5) * 14, w, y + (r() - .5) * 8); x.stroke(); } };
  // -- le sol du préau (béton, joints), la cour au soleil plus loin
  const floorT = ctex(512, 512, (x, w, h) => { x.fillStyle = '#b4aea3'; x.fillRect(0, 0, w, h); const r = mulberry(5); for (let i = 0; i < 2600; i++) { x.fillStyle = `rgba(${r() < .5 ? '90,84,76' : '235,230,220'},${.05 + r() * .09})`; x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3); }
    for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(80,74,66,${.05 + r() * .05})`; x.beginPath(); x.ellipse(r() * w, r() * h, 20 + r() * 50, 10 + r() * 30, r() * 3, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(70,64,58,.55)'; x.lineWidth = 3; x.strokeRect(0, 0, w, h); }, [12, 12]);
  const floor = mesh(G('fl', () => new T.PlaneGeometry(36, 36)), M('#ffffff', {map: floorT, roughness: .95}), sc, 0, -.83, -6, null, false); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  // -- le préau : poteaux peints, toit et poutres
  const roofT = ctex(256, 256, (x, w, h) => { x.fillStyle = '#d9d4ca'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,112,100,.25)'; for (let i = 0; i < 8; i++) x.fillRect(i * w / 8, 0, 3, h); }, [8, 6]);
  const roof = mesh(G('rf', () => new T.PlaneGeometry(9.5, 7)), M('#ffffff', {map: roofT, side: T.DoubleSide}), sc, 0, 2.55, -.3, null, false); roof.rotation.x = Math.PI / 2;
  for (const z of [2.6, -.4, -3.4]) { for (const s of [-1, 1]) mesh(box(.2, 3.4, .2), M('#2f6f7e'), sc, s * 3.3, .86, z, OUTb); mesh(box(6.8, .22, .14), M('#2f6f7e'), sc, 0, 2.45, z, OUTb); }
  mesh(box(6.8, .3, .1), M('#2f6f7e'), sc, 0, 2.62, -3.6, OUTb);
  // une affiche sur un poteau, un banc, une poubelle
  const posterT = ctex(256, 360, (x, w, h) => { x.fillStyle = '#fff4d6'; x.fillRect(0, 0, w, h); x.fillStyle = '#e8453c'; x.fillRect(0, 0, w, 84); x.fillStyle = '#fff'; x.font = '900 46px Nunito, sans-serif'; x.textAlign = 'center'; x.fillText('TOURNOI', w / 2, 58);
    x.fillStyle = '#1c1b3a'; x.font = '900 40px Nunito, sans-serif'; x.fillText('DE BABY', w / 2, 140); x.font = '800 26px Nunito, sans-serif'; x.fillText('vendredi midi', w / 2, 196); x.fillText('au foyer', w / 2, 230);
    x.fillStyle = '#2f6fd6'; x.beginPath(); x.arc(w / 2, 296, 30, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(w / 2, 296, 12, 0, 7); x.fill(); });
  for (const s of [-1, 1]) { const p = mesh(G('ps', () => new T.PlaneGeometry(.5, .7)), M('#ffffff', {map: posterT}), sc, s * 3.19, .75, -.4, null, false); p.rotation.y = -s * Math.PI / 2; }
  const bench = new T.Group(); bench.position.set(-2.1, -.83, -2.2); sc.add(bench);
  mesh(box(1.8, .06, .4), M('#7a5230'), bench, 0, .45, 0, OUT); for (const s of [-1, 1]) mesh(box(.06, .45, .36), M('#3d3d48'), bench, s * .8, .22, 0, OUT);
  mesh(G('bin', () => new T.CylinderGeometry(.22, .2, .7, 16)), M('#2f9b5a'), sc, 2.3, -.48, -2.6, OUT);
  // -- la cour : des platanes, puis le lycée (façade ocre, trois étages de fenêtres, l'enseigne)
  const barkT = ctex(128, 256, (x, w, h) => { x.fillStyle = '#b9ad8f'; x.fillRect(0, 0, w, h); const r = mulberry(9); for (let i = 0; i < 40; i++) { x.fillStyle = ['#8f8468', '#d8d0b6', '#a19476', '#6f6650'][i % 4]; x.beginPath(); x.ellipse(r() * w, r() * h, 6 + r() * 14, 8 + r() * 22, 0, 0, 7); x.fill(); } });
  for (const [tx, tz, ts] of [[-6.6, -7, 1.1], [-3.9, -8.4, 1], [3.9, -7.6, 1.15], [6.9, -8.8, .95]]) {
    mesh(G('tr', () => new T.CylinderGeometry(.16, .24, 3.6, 10)), M('#ffffff', {map: barkT}), sc, tx, .97, tz, null, false);
    for (const [fx2, fy, fz, fr] of [[0, 3.6, 0, 1.5], [-.9, 3.1, .3, 1.1], [.95, 3.25, -.2, 1.15], [.2, 4.3, -.3, 1.05]]) mesh(G('fo', () => new T.IcosahedronGeometry(1, 1)), M('#5f9440', {flatShading: true, roughness: .9}), sc, tx + fx2 * ts, fy * ts - .83 + .2, tz + fz, null, false).scale.setScalar(fr * ts);
  }
  const facT = ctex(2048, 640, (x, w, h) => {                  // la même façade que dans « Pile à l'heure » : pierre de taille claire, volets verts, plaque crème
    x.fillStyle = '#efe5cf'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(160,140,105,.3)'; x.lineWidth = 2;
    for (let y = 20, j = 0; y < h; y += 26, j++) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); for (let xx = (j % 2) * 40; xx < w; xx += 80) { x.beginPath(); x.moveTo(xx, y); x.lineTo(xx, y + 26); x.stroke(); } }
    x.fillStyle = '#d8c8a2'; x.fillRect(0, 0, w, 30); x.fillRect(0, 300, w, 16); x.strokeStyle = '#1c1b3a'; x.lineWidth = 4; x.strokeRect(0, 300, w, 16);
    const win = (cx, cy, ww, hh) => { for (const sx of [cx - ww / 2 - 24, cx + ww / 2 + 2]) { x.fillStyle = '#4f7f68'; x.fillRect(sx, cy - hh / 2, 22, hh); x.strokeStyle = '#1c1b3a'; x.lineWidth = 3; x.strokeRect(sx, cy - hh / 2, 22, hh); }
      const gr = x.createLinearGradient(0, cy - hh / 2, 0, cy + hh / 2); gr.addColorStop(0, '#8fb6d6'); gr.addColorStop(1, '#4c7398'); x.fillStyle = gr; x.fillRect(cx - ww / 2, cy - hh / 2, ww, hh); x.strokeRect(cx - ww / 2, cy - hh / 2, ww, hh);
      x.fillStyle = '#efe5cf'; x.fillRect(cx - 3, cy - hh / 2, 6, hh); x.fillRect(cx - ww / 2, cy - 3, ww, 6); x.fillStyle = '#d8c8a2'; x.fillRect(cx - ww / 2 - 10, cy + hh / 2, ww + 20, 10); };
    for (let f = 0; f < 2; f++) for (let i = 0; i < 11; i++) { const cx = 110 + i * (w - 220) / 10; if (f === 1 && Math.abs(cx - w / 2) < 200) continue; win(cx, 140 + f * 280, 92, 120); }
    x.fillStyle = '#6a4325'; x.beginPath(); x.moveTo(w / 2 - 150, h); x.lineTo(w / 2 - 150, 470); x.arc(w / 2, 470, 150, Math.PI, 0); x.lineTo(w / 2 + 150, h); x.closePath(); x.fill(); x.strokeStyle = '#1c1b3a'; x.lineWidth = 5; x.stroke();
    x.beginPath(); x.moveTo(w / 2, 330); x.lineTo(w / 2, h); x.stroke();
    x.fillStyle = '#fbf7ec'; x.fillRect(w / 2 - 360, 250, 720, 72); x.strokeStyle = '#1c1b3a'; x.lineWidth = 5; x.strokeRect(w / 2 - 360, 250, 720, 72);
    x.fillStyle = '#4a3a22'; x.font = '900 52px Nunito, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('LYCÉE JEAN LURÇAT', w / 2, 288);
  });
  mesh(G('fac', () => new T.PlaneGeometry(30, 9.4)), M('#ffffff', {map: facT, roughness: .9}), sc, 0, 3.87, -13.5, null, false);
  mesh(box(30.6, .5, 1), M('#d8c8a2'), sc, 0, 8.6, -13.7, null, false);
  sc.background = new T.Color('#a9d4f2'); sc.fog = keep(new T.Fog('#cfe5f3', 9, 34));
  // -- la table : terrain (feutrine), bandes en bois, buts, caisse, pieds
  const tb = new T.Group(); sc.add(tb);
  const feltT = ctex(512, 904, (x, w, h) => {
    x.fillStyle = '#2f8d47'; x.fillRect(0, 0, w, h); const r = mulberry(3);
    for (let i = 0; i < 5000; i++) { x.fillStyle = `rgba(${r() < .5 ? '10,60,25' : '140,220,150'},${.05 + r() * .06})`; x.fillRect(r() * w, r() * h, 1.5, 1.5); }
    const sx = w / .68, sz = h / 1.2, X = v => w / 2 + v * sx, Z = v => h / 2 + v * sz; x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 4;
    x.strokeRect(X(-.33), Z(-.59), .66 * sx, 1.18 * sz); x.beginPath(); x.moveTo(X(-.33), Z(0)); x.lineTo(X(.33), Z(0)); x.stroke();
    x.beginPath(); x.arc(X(0), Z(0), .085 * sx, 0, 7); x.stroke(); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(X(0), Z(0), 5, 0, 7); x.fill();
    for (const s of [-1, 1]) { x.strokeRect(X(-.17), s < 0 ? Z(-.59) : Z(.59) - .11 * sz, .34 * sx, .11 * sz); x.strokeRect(X(-.09), s < 0 ? Z(-.59) : Z(.59) - .045 * sz, .18 * sx, .045 * sz); }
    // les petits coins relevés (dessinés) et un peu d'usure au centre
    const v = x.createRadialGradient(w / 2, h / 2, w * .2, w / 2, h / 2, w * .9); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,30,10,.35)'); x.fillStyle = v; x.fillRect(0, 0, w, h);
  });
  const field = mesh(G('fd', () => new T.PlaneGeometry(.68, 1.2)), M('#ffffff', {map: feltT, roughness: .95}), tb, 0, 0, 0, null, false); field.rotation.x = -Math.PI / 2; field.receiveShadow = true;
  const woodT = ctex(256, 128, (x, w, h) => grain(x, w, h, '#9a6434', 11, .25)), wood = M('#ffffff', {map: woodT, roughness: .45}), woodD = M('#6e4423', {roughness: .5});
  for (const s of [-1, 1]) { mesh(box(.05, .18, 1.32), wood, tb, s * .365, .06, 0, OUT); mesh(box(.07, .02, 1.34), M('#3b2a1c', {roughness: .4}), tb, s * .365, .16, 0, OUT); }
  for (const s of [-1, 1]) {
    for (const sx of [-1, 1]) mesh(box(.29, .18, .05), wood, tb, sx * .245, .06, s * .625, OUT);
    mesh(box(.2, .08, .05), wood, tb, 0, .11, s * .625, OUT);
    mesh(box(.2, .07, .02), M('#120f18', {roughness: .9}), tb, 0, .035, s * .632, null, false);
    mesh(box(.84, .02, .07), M('#3b2a1c', {roughness: .4}), tb, 0, .16, s * .625, OUT);
    for (const sx of [-1, 1]) mesh(box(.012, .072, .012), M('#d9dde4', {metalness: .8, roughness: .25}), tb, sx * .1, .034, s * .6, null);   // les poteaux (chromés)
  }
  mesh(box(.8, .34, 1.34), woodD, tb, 0, -.2, 0, OUT); mesh(box(.84, .04, 1.38), M('#3b2a1c', {roughness: .4}), tb, 0, -.37, 0, OUT);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) mesh(box(.07, .46, .07), woodD, tb, sx * .35, -.6, sz * .6, OUT);
  mesh(box(.06, .05, 1.1), woodD, tb, 0, -.72, 0, OUT);
  // les compteurs à boules (sur les bandes) : nos buts en bleu à droite, les leurs en rouge à gauche
  const beads = [[], []];
  for (const tm of [0, 1]) { const sx = tm ? -1 : 1, z0 = tm ? -.5 : .3; mesh(G('wire', () => new T.CylinderGeometry(.002, .002, .26, 6)), M('#d9dde4', {metalness: .8, roughness: .3}), tb, sx * .365, .185, z0 + .1, null, false).rotation.x = Math.PI / 2;
    for (let i = 0; i < 5; i++) beads[tm].push(mesh(G('bead', () => new T.SphereGeometry(.011, 12, 10)), M(tm ? '#e0453c' : '#2f6fd6', {roughness: .35}), tb, sx * .365, .185, z0, OUT)); }
  // -- les barres et les joueurs (bleus : nous ; rouges : le lycée)
  const COL = ['#2f6fd6', '#e0453c'], skin = M('#f1c7a0', {roughness: .55}), hairM = ['#3a2414', '#5a3a1a', '#1f1a16', '#8a5a2a'].map(c => M(c, {roughness: .8})), chrome = M('#e4e8ee', {metalness: .9, roughness: .18});
  const rods = BF_ROD.map((z, k) => {
    const tm = BF_TEAM[k], g = new T.Group(); g.position.set(0, .085, z); tb.add(g);
    mesh(G('rod', () => new T.CylinderGeometry(.0075, .0075, 1.1, 12)), chrome, g, 0, 0, 0, null).rotation.z = Math.PI / 2;
    const hs = tm ? -1 : 1; mesh(G('hdl', () => new T.CylinderGeometry(.017, .015, .11, 14)), M('#1c1b3a', {roughness: .5}), g, hs * .6, 0, 0, OUT).rotation.z = Math.PI / 2;
    mesh(G('hdr', () => new T.CylinderGeometry(.018, .018, .012, 14)), M(COL[tm]), g, hs * .54, 0, 0, null).rotation.z = Math.PI / 2;
    BF_MEN[k].forEach((mx, i) => {
      const m = new T.Group(); m.position.x = mx; if (tm) m.rotation.y = Math.PI; g.add(m); const team = M(COL[tm], {roughness: .45});
      mesh(G('hd', () => new T.SphereGeometry(.0155, 16, 12)), skin, m, 0, .053, 0, OUT);
      const hr = mesh(G('hr', () => new T.SphereGeometry(.0162, 16, 10, 0, Math.PI * 2, 0, Math.PI * .55)), hairM[(k * 3 + i) % 4], m, 0, .055, .002, null); hr.rotation.x = -.25;
      mesh(box(.038, .05, .022), team, m, 0, .014, 0, OUT);
      mesh(box(.056, .012, .016), team, m, 0, .032, 0, null);
      mesh(box(.034, .02, .023), M('#f4f4f4'), m, 0, -.02, 0, OUT);
      mesh(box(.028, .036, .017), team, m, 0, -.047, 0, OUT);
      mesh(box(.03, .012, .036), M('#1c1b3a', {roughness: .5}), m, 0, -.071, -.006, OUT);
    });
    return {g, tm};
  });
  // -- la balle (liège blanc), son ombre douce, la ligne de visée
  const ball = mesh(G('ball', () => new T.SphereGeometry(BF_BR, 20, 16)), M('#fbf6ea', {roughness: .5}), tb, 0, BF_BR, 0, OUT);
  const blobT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(0,20,5,.5)'); gr.addColorStop(1, 'rgba(0,20,5,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
  const blob = mesh(G('blob', () => new T.PlaneGeometry(1, 1)), keep(new T.MeshBasicMaterial({map: blobT, transparent: true, depthWrite: false})), tb, 0, .001, 0, null, false); blob.rotation.x = -Math.PI / 2; blob.scale.set(.05, .05, 1);
  const haloT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,225,90,.95)'); gr.addColorStop(.55, 'rgba(255,210,60,.45)'); gr.addColorStop(1, 'rgba(255,210,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
  const halo = mesh(G('blob', () => new T.PlaneGeometry(1, 1)), keep(new T.MeshBasicMaterial({map: haloT, transparent: true, depthWrite: false})), tb, 0, .0012, 0, null, false); halo.rotation.x = -Math.PI / 2; halo.scale.set(.09, .09, 1);   // sous ton joueur
  const aimT = ctex(32, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#fff'; for (let y = 0; y < h; y += 32) x.fillRect(6, y, w - 12, 18); });
  const aimM = keep(new T.MeshBasicMaterial({map: aimT, transparent: true, opacity: .75, depthWrite: false}));
  const aim = mesh(G('aim', () => new T.PlaneGeometry(1, 1)), aimM, tb, 0, .0015, 0, null, false); aim.rotation.x = -Math.PI / 2;
  // -- la lumière : le ciel, le soleil de la cour (ombres), les néons du préau
  sc.add(new T.HemisphereLight('#eef6ff', '#8f8676', 1.15));
  const sun = new T.DirectionalLight('#fff1dc', 1.55); sun.position.set(-1.6, 3.2, -1.4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {left: -.9, right: .9, top: .9, bottom: -.9, near: .5, far: 8}); sun.shadow.bias = -.0005; sc.add(sun); sc.add(sun.target);
  const neon = new T.PointLight('#ffffff', .9, 4, 1.6); neon.position.set(0, 1.9, 0); sc.add(neon);
  for (const z of [-.5, .5]) mesh(box(1.2, .04, .08), M('#ffffff', {emissive: '#ffffff', emissiveIntensity: 1.2}), sc, 0, 2.42, z, null, false);
  return {sc, cam, rods, ball, blob, halo, aim, aimM, beads, K,
    dispose() { for (const o of bin) { try { o.dispose(); } catch (e) { /* rien */ } } }};
}
// la pose de la table à un instant : barres (décalage, rotation), balle, visée, compteurs, caméra
function bf3Pose(V, P) {
  V.rods.forEach((r, k) => { r.g.position.x = P.off[k]; r.g.rotation.x = P.ang[k]; });
  V.ball.visible = V.blob.visible = P.bon; V.ball.position.set(P.bx, BF_BR + (P.by || 0), P.bz); V.ball.rotation.set(P.bz / BF_BR, 0, -P.bx / BF_BR);
  V.blob.position.set(P.bx + .006, .001, P.bz + .006);
  V.halo.visible = !!P.ctl; if (P.ctl) { V.halo.position.x = P.ctl[0]; V.halo.position.z = P.ctl[1]; const k = .085 * (1 + .08 * Math.sin(P.t * 7)); V.halo.scale.set(k, k, 1); }
  V.aim.visible = !!P.aim; if (P.aim) { const z0 = P.bz - .03, z1 = -BF_Z, l = Math.abs(z1 - z0); V.aim.position.set(P.bx, .0015, (z0 + z1) / 2); V.aim.scale.set(.008, l, 1); V.aimM.color.set(Math.abs(P.bx) < BF_IN ? '#ffffff' : '#ffb347'); }
  for (const tm of [0, 1]) V.beads[tm].forEach((b, i) => { const n = Math.min(5, P.sc[tm]), z0 = tm ? -.5 : .3; b.position.z = i < 5 - n ? z0 + i * .024 : z0 + .2 - (4 - i) * .024; });   // les buts marqués glissent au bout du fil
  const c = P.cam; V.cam.fov = c[2]; V.cam.position.set(...c[0]); V.cam.lookAt(c[1][0], c[1][1], c[1][2]); V.cam.updateProjectionMatrix();
}
function bf3Scr(V, x, y, z, W, H) { const v = new V.K.T.Vector3(x, y, z).project(V.cam); return v.z > 1 ? null : [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H]; }
function bfOk(v) { v = Math.round(mgNum(v, 0, 1095, 0)); const n = Math.min(2 * BF_N, Math.floor(v / 100)), b = Math.min(v % 100, 19 * Math.min(BF_N, n)); return n * 100 + b; }
// ---------------------------------------------------------------- le jeu
function babyScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, P = null, K3;
  const L = mkLoud(), me = q && q.n ? q.n : 'Reda', ink = DS.ink, PH = ['intro', 'ready', 'aim', 'fly', 'res', 'end'];
  const tirK = k => k % 2 === 0, lv = k => k >> 1, cl = (v, m) => Math.max(-m, Math.min(m, v)), r3 = v => Math.round((v || 0) * 1000), age = (t, a) => Math.max(0, Math.min(999, Math.round((t - a) * 100)));
  const value = () => bfVal(S.res);
  const score = res => [res.filter(r => r && r.r === 'but').length, res.filter(r => r && r.r === 'encaisse').length];
  const ctrl = () => tirK(S.k) ? S.s : S.me;
  // l'écran : où tombe un point de la table (3D, ou la vue de dessus de secours)
  const d2 = () => { const fw = Math.min(W * .8, H * .7 * .68 / 1.2), sx = fw / .68; return {sx, X: x => W / 2 + x * sx, Z: z => H * .56 + z * sx}; };
  const scr = (x, y, z) => { if (S.three && BF3) { const p = bf3Scr(BF3, x, y, z, W, H); if (p) return p; } const m = d2(); return [m.X(x), m.Z(z)]; };
  function setCtrl(v, t) {
    if (tirK(S.k)) { if (S.shot) return; S.s = cl(v, BF_SMAX); S.bx = S.s; } else S.me = cl(v, BF_GMAX);
    const h = S.fd && S.fd.h; if (h) { h.push([t, ctrl()]); while (h.length > 2 && t - h[1][0] > .25) h.shift(); }
  }
  function start(k, t) {
    const tir = tirK(k), j = lv(k);
    Object.assign(S, {k, ph: 'ready', t0: t, shot: false, out: null, pend: null, bon: true, ain: false, bvx: 0, bvz: 0, kickT: -9, kickR: -1, saveT: -9, wind: -9});
    if (tir) { S.s = 0; S.bx = 0; S.bz = BF_ZB; S.KP = {g: S.g, h: [], rk: mulberry(((cfg.seed || 1) ^ (k * 7919 + 13)) >>> 0)}; }
    else { S.p = P[j]; S.o = S.p.way[0][1]; S.bx = S.o; S.bz = BF_ZT; S.me = 0; S.gh = []; }
    if (S.fd) { S.fd.x0 = S.fd.x; S.fd.s0 = ctrl(); S.fd.h = [[t, ctrl()]]; }
    if (!this_.mode) { ban.show(tir ? `Tir ${j + 1} / ${BF_N}` : `Arrêt ${j + 1} / ${BF_N}`, tir ? DS.gold : '#8fd0ff', tir ? 'À toi de frapper !' : 'Garde ta cage !', 1.2); L.snd('tok'); }
  }
  function shoot(t, x0, vx) {
    S.shot = true; S.ph = 'fly'; S.t0 = t; S.kickT = t; S.kickR = 5; S.bx = x0; S.bvx = vx; S.bvz = -BF_VS;
    const xc = bfAt(x0, vx, (BF_ZB - BF_KZ) / BF_VS); S.KP.shotT = t; S.KP.pred = xc;
    if (this_.mode === 'ai' && plan) { const o = plan.out[S.k]; if (o.r === 'arrete') S.KP.shotT = t - 1; else S.KP.pred = cl(xc + (xc >= 0 ? -1 : 1) * .09, BF_GMAX); }
    L.snd('kick'); L.vib(25); this_.urgent = true;
  }
  function launch(t) {                                          // leur frappe part
    const p = S.p, x = S.pend.x, vx = S.pend.vx; S.pend = null; S.ph = 'fly'; S.t0 = t; S.kickT = t; S.kickR = 2; S.bx = S.o = x; S.bvx = vx; S.bvz = p.vz;
    if (this_.mode === 'ai' && plan) { const xc = bfAt(x, vx, (BF_MZ - BF_ZT) / p.vz); S.meT = plan.out[S.k].r === 'arret' ? xc : cl(xc + (xc >= 0 ? -1 : 1) * .1, BF_GMAX); }
    L.snd('kick'); this_.urgent = true;
  }
  function result(t, out) {
    S.out = out; S.res[S.k] = out; S.ph = 'res'; S.t0 = t; this_.urgent = true;
    const tir = tirK(S.k); if (this_.mode) return;
    const [sx, sy] = scr(S.bx, .03, Math.max(-BF_Z, Math.min(BF_Z, S.bz)));
    if (out.r === 'but') { L.snd('cheer'); L.vib([30, 40, 30]); ban.show('BUT !', DS.gold, out.b ? `+${100 + out.b} (au ras du poteau !)` : '+100', 1.3); fx.burst(sx, sy, 26, {kind: 'star', cols: [DS.gold, '#ffffff', '#2f6fd6'], sp: 260, life: .8}); }
    else if (out.r === 'arrete') { L.snd('ooh'); ban.show('Arrêté…', '#f4ecd8', 'Le gardien l’a sortie', 1.15); }
    else if (out.r === 'poteau') { L.snd('boing'); ban.show('Poteau !', '#ffb347', null, 1.15); }
    else if (out.r === 'cadre') { L.snd('thump'); ban.show('À côté !', '#ffb347', 'Vise entre les poteaux', 1.15); }
    else if (out.r === 'arret') { L.snd('cheer'); L.vib(30); ban.show('ARRÊT !', '#8fd0ff', '+100', 1.25); fx.burst(sx, sy, 20, {kind: 'star', cols: ['#8fd0ff', '#ffffff'], sp: 220, life: .7}); }
    else { L.snd('ooh'); L.vib(90); ban.show('But du lycée…', '#e8453c', null, 1.15); }
  }
  function fly(t, dt) {
    const px = S.bx, pz = S.bz; S.bx += S.bvx * dt; S.bz += S.bvz * dt;
    const Lx = BF_X - BF_BR; if (Math.abs(S.bx) > Lx) { S.bx = Math.sign(S.bx) * 2 * Lx - S.bx; S.bvx = -S.bvx * .85; }
    if (S.out) {                                                // après l'issue : la balle file au fond du but, ou rebondit et ralentit
      if (S.ain) { if (Math.abs(S.bz) >= .67) { S.bz = Math.sign(S.bz) * .67; S.bvx = S.bvz = 0; S.bon = false; } }
      else { if (Math.abs(S.bz) > BF_Z - BF_BR) { S.bz = Math.sign(S.bz) * (BF_Z - BF_BR); S.bvz = -S.bvz * .5; } const f = Math.exp(-1.7 * dt); S.bvx *= f; S.bvz *= f; }
      return;
    }
    const ai = this_.mode === 'ai' && plan ? plan.out[S.k] : null, at = z => px + (S.bx - px) * (S.bz !== pz ? (z - pz) / (S.bz - pz) : 1);
    if (S.bvz < 0) {                                            // notre tir
      if (pz > BF_KZ && S.bz <= BF_KZ) { const xc = at(BF_KZ);
        if (ai ? ai.r === 'arrete' : Math.abs(xc - S.g) < BF_KW) { if (ai) S.g = S.KP.g = xc + (S.g - xc) * .3; S.bz = BF_KZ + .022; S.bx = xc; S.bvz = .5; S.bvx = (xc - S.g) * 7 + (S.KP.rk() - .5) * .3; S.saveT = t; return result(t, {r: 'arrete'}); } }
      if (pz > -BF_Z && S.bz <= -BF_Z) { const xg = at(-BF_Z), ax = Math.abs(xg);
        if (ai ? ai.r === 'but' : ax < BF_IN) { S.ain = true; S.bvz *= .5; return result(t, {r: 'but', b: ai ? ai.b : bfBonus(xg)}); }
        if (ai ? ai.r === 'poteau' : ax < BF_POST) { S.bz = -BF_Z + .012; S.bvz = .55; S.bvx = Math.sign(xg || 1) * .3; return result(t, {r: 'poteau'}); }
        S.bz = -BF_Z + BF_BR; S.bvz = .3; S.bvx *= .4; return result(t, {r: 'cadre'}); }
    } else {                                                    // leur tir
      if (pz < BF_MZ && S.bz >= BF_MZ) { const xc = at(BF_MZ);
        if (ai ? ai.r === 'arret' : Math.abs(xc - S.me) < BF_KWME) { if (ai) S.me = xc + (S.me - xc) * .3; S.bz = BF_MZ - .022; S.bx = xc; S.bvz = -.55; S.bvx = (xc - S.me) * 7; S.saveT = t; return result(t, {r: 'arret'}); } }
      if (pz < BF_Z && S.bz >= BF_Z) { S.ain = true; S.bvz *= .5; return result(t, {r: 'encaisse'}); }
    }
    if (t - S.t0 > 1.2) result(t, {r: S.bvz < 0 ? 'cadre' : 'arret'});   // (sécurité)
  }
  function pose(t) {
    const off = [], ang = [], tir = tirK(S.k), act = S.ph !== 'intro' && S.ph !== 'end';
    for (let k = 0; k < 8; k++) { off[k] = Math.sin(t * .6 + k * 1.7) * .012; ang[k] = Math.sin(t * .9 + k) * .05; }
    ang[1] = -1.45; ang[6] = 1.45; off[1] = off[6] = 0;                 // les défenses sont relevées : duel avant contre gardien
    if (act && tir) { off[5] = S.s; off[7] = S.g; } else { off[7] *= .5; }
    if (act && !tir) { off[2] = S.o; off[0] = S.me; } else { off[0] *= .5; }
    const kick = u => u < 0 ? 0 : u < .07 ? -.35 + 1.75 * u / .07 : u < .45 ? 1.4 * Math.pow(1 - (u - .07) / .38, 2) : 0;
    if (S.kickR === 5) ang[5] += kick(t - S.kickT);
    if (S.kickR === 2) ang[2] -= kick(t - S.kickT);
    if (!tir && S.ph === 'aim' && S.wind > 0 && t >= S.wind) ang[2] += Math.min(1, (t - S.wind) / .1) * .75;   // il arme
    const su = t - S.saveT; if (su >= 0 && su < .35) { const a = .9 * Math.sin(su / .35 * Math.PI); if (tir) ang[7] -= a; else ang[0] += a; }
    let bx = S.bx, bz = S.bz;
    if (this_.mode === 'tv' && (S.ph === 'fly' || S.ph === 'res') && S.snapT !== undefined) { const e = Math.max(0, Math.min(.3, t - S.snapT)); bx += S.bvx * e; bz = Math.max(-.67, Math.min(.67, bz + S.bvz * e)); }
    const ctl = act && !this_.mode && S.ph !== 'res' ? (tir ? (S.shot ? null : [S.s, BF_ROD[5]]) : [S.me, BF_ROD[0]]) : null;
    return {t, ctl, off, ang, bx, bz, bon: S.bon !== false && S.ph !== 'intro', aim: tir && !S.shot && !this_.mode && (S.ph === 'aim' || S.ph === 'ready'), sc: score(S.res), cam: S.cam};
  }
  function draw2D(g, t, P2) {                                   // sans WebGL : la table vue de dessus
    const {sx, X, Z} = d2();
    g.fillStyle = vgrad(g, 0, H, ['#c9c3b8', '#a9a397']); g.fillRect(0, 0, W, H);
    rr(g, X(-.4), Z(-.67), .8 * sx, 1.34 * sx, 12, '#8a5a2e', ink, 3); g.fillStyle = '#2f8d47'; g.fillRect(X(-.34), Z(-.6), .68 * sx, 1.2 * sx);
    g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2; g.strokeRect(X(-.33), Z(-.59), .66 * sx, 1.18 * sx); g.beginPath(); g.moveTo(X(-.33), Z(0)); g.lineTo(X(.33), Z(0)); g.stroke(); g.beginPath(); g.arc(X(0), Z(0), .085 * sx, 0, 7); g.stroke();
    g.fillStyle = '#15131f'; g.fillRect(X(-.1), Z(-.6) - 7, .2 * sx, 7); g.fillRect(X(-.1), Z(.6), .2 * sx, 7);
    if (P2.aim) { g.setLineDash([6, 6]); g.strokeStyle = Math.abs(P2.bx) < BF_IN ? 'rgba(255,255,255,.7)' : 'rgba(255,180,70,.8)'; g.beginPath(); g.moveTo(X(P2.bx), Z(P2.bz)); g.lineTo(X(P2.bx), Z(-BF_Z)); g.stroke(); g.setLineDash([]); }
    BF_ROD.forEach((z, k) => {
      g.strokeStyle = '#d9dde4'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(-.4), Z(z)); g.lineTo(X(.4), Z(z)); g.stroke();
      const tm = BF_TEAM[k], up = Math.abs(P2.ang[k]) > 1, fwd = (tm ? 1 : -1) * Math.sin(P2.ang[k]) * (tm ? -1 : 1);
      for (const mx of BF_MEN[k]) { const x = X(P2.off[k] + mx); g.globalAlpha = up ? .45 : 1; rr(g, x - 6, Z(z) - 7 + (up ? 0 : fwd * 6 * (tm ? -1 : 1)), 12, 14, 4, tm ? '#e0453c' : '#2f6fd6', ink, 1.5); circ(g, x, Z(z), 4, '#f1c7a0'); g.globalAlpha = 1; }
    });
    if (P2.bon) { circ(g, X(P2.bx) + 2, Z(P2.bz) + 2, Math.max(4, BF_BR * sx), 'rgba(0,0,0,.25)'); circ(g, X(P2.bx), Z(P2.bz), Math.max(4, BF_BR * sx), '#fbf6ea'); }
  }
  function dot(g, x, y, r, res, cur, t) {
    if (!res) { g.strokeStyle = cur ? DS.gold : 'rgba(255,255,255,.35)'; g.lineWidth = cur ? 2.5 : 1.8; g.beginPath(); g.arc(x, y, r * (cur ? 1 + .15 * Math.sin(t * 8) : 1), 0, Math.PI * 2); g.stroke(); return; }
    const ok = res.r === 'but' || res.r === 'arret'; circ(g, x, y, r, ok ? '#2fb35a' : '#e8453c'); g.strokeStyle = '#fff'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath();
    if (ok) { g.moveTo(x - r * .45, y); g.lineTo(x - r * .1, y + r * .38); g.lineTo(x + r * .5, y - r * .4); } else { g.moveTo(x - r * .38, y - r * .38); g.lineTo(x + r * .38, y + r * .38); g.moveTo(x + r * .38, y - r * .38); g.lineTo(x - r * .38, y + r * .38); }
    g.stroke(); g.lineCap = 'butt';
  }
  function board(g, t) {                                        // le tableau des tirs au but
    const y0 = H * .07, h = H * .1, x0 = W * .04, w = W * .92, [a, b] = score(S.res), cy = y0 + h * .36;
    rr(g, x0, y0 + 3, w, h, 14, 'rgba(0,0,0,.35)'); rr(g, x0, y0, w, h, 14, 'rgba(24,22,46,.9)', ink, 2.5);
    dsPortrait(g, me, x0 + h * .32, cy, h * .21, {col: '#2f6fd6'}); dsText(g, 'TOI', x0 + h * .62, cy + 1, h * .2, '#cfe2ff', {a: 'left', f: DS.body, w: 900, sh: false});
    rr(g, W / 2 - h * .92, cy - h * .21, h * .66, h * .42, 8, '#2f6fd6', ink, 2); dsText(g, String(a), W / 2 - h * .59, cy + 1, h * .3, '#fff', {sh: false});
    rr(g, W / 2 + h * .26, cy - h * .21, h * .66, h * .42, 8, '#e0453c', ink, 2); dsText(g, String(b), W / 2 + h * .59, cy + 1, h * .3, '#fff', {sh: false});
    dsText(g, '–', W / 2, cy, h * .3, '#fff', {sh: false}); dsText(g, 'LYCÉE', x0 + w - h * .2, cy + 1, h * .2, '#ffd0cc', {a: 'right', f: DS.body, w: 900, sh: false});
    const dy = y0 + h * .78, r = h * .085, cur = S.ph !== 'intro' && S.ph !== 'end';
    for (let k = 0; k < 2 * BF_N; k++) { const j = lv(k), x = tirK(k) ? x0 + w * (.07 + j * .066) : x0 + w * (.666 + j * .066); dot(g, x, dy, r, S.res[k], cur && k === S.k, t); }
    dsText(g, 'TIRS', x0 + w * .375, dy + 1, h * .15, 'rgba(255,255,255,.6)', {a: 'left', f: DS.body, w: 900, sh: false});
    dsText(g, 'ARRÊTS', x0 + w * .625, dy + 1, h * .15, 'rgba(255,255,255,.6)', {a: 'right', f: DS.body, w: 900, sh: false});
  }
  function camUpd(dt) {                                         // la caméra glisse d'un bout à l'autre : vers leur but quand tu tires, vers le tien quand tu gardes
    const tir = tirK(S.k), ct = S.ph === 'intro' ? BF_CAM.intro : S.ph === 'end' ? BF_CAM.end : tir ? BF_CAM.tir : BF_CAM.def;
    if (!S.cam) { S.cam = JSON.parse(JSON.stringify(ct)); return; }
    const kc = 1 - Math.exp(-dt * (S.ph === 'intro' ? 1.5 : 3.4)); for (let i = 0; i < 2; i++) for (let a = 0; a < 3; a++) S.cam[i][a] += (ct[i][a] - S.cam[i][a]) * kc; S.cam[2] += (ct[2] - S.cam[2]) * kc;
  }
  function rivRes(R) {
    if (R.sc) return R.sc.state().res;
    if (R.a) { const out = []; for (let k = 0; k < 2 * BF_N; k++) { const c = R.a[18 + k]; out.push(c >= 0 ? {r: BF_RC[Math.floor(c / 100)], b: c % 100} : null); } return out; }
    return [];
  }
  return {
    dur: BF_END, skin: 'ds', hint: 'Tir : glisse puis lâche. Arrêt : glisse ton gardien.',
    bar: t => S && tirK(S.k) && S.ph === 'aim' ? Math.max(0, 1 - (t - S.t0) / BF_AIM) : 1,
    init(w, h) {
      W = w; H = h; this_ = this; P = bfPlan(cfg.seed);
      S = {k: 0, ph: 'intro', t0: 0, res: Array(2 * BF_N).fill(null), s: 0, o: 0, g: 0, me: 0, bx: 0, bz: BF_ZB, bvx: 0, bvz: 0, bon: true, kickT: -9, kickR: -1, saveT: -9, wind: -9, gh: [], KP: {g: 0, h: []}, said: {}, cam: null};
      fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0;
      rivals = mpRivals(this, q, babyScene, cfg, W, H, 7);
      dsFonts();
    },
    down(x, y, t) { if (this.mode || !S) return; S.fd = {x, x0: x, s0: ctrl(), h: [[t, ctrl()]]}; },
    move(x, y, t) {
      if (this.mode || !S || !S.fd) return; S.fd.x = x;
      const ok = tirK(S.k) ? (S.ph === 'ready' || S.ph === 'aim') && !S.shot : S.ph === 'ready' || S.ph === 'aim' || S.ph === 'fly';
      if (ok) setCtrl(S.fd.s0 + (x - S.fd.x0) * BF_PX / W, t); else { S.fd.x0 = x; S.fd.s0 = ctrl(); }
    },
    up(x, y, t) {
      if (this.mode || !S || !S.fd) return; const fd = S.fd; S.fd = null;
      if (tirK(S.k) && S.ph === 'aim' && !S.shot) { const dtt = .07, pv = bfHist(fd.h, t - dtt), fv = (S.s - pv) / dtt; shoot(t, S.s, cl(fv * .5, .3)); }
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.now = t;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (!this._ghost) camUpd(dt);
      if (this.mode === 'tv') return;
      if (!this.mode && !S.said.go && t > .25) { S.said.go = 1; L.snd('whistle'); }
      if (S.ph === 'intro') { if (t >= BF_GO) start(0, t); else return; }
      const el = t - S.t0, tir = tirK(S.k), ai = this.mode === 'ai' && plan;
      if (S.ph === 'end') { if (el >= BF_OUT) this.over = true; return; }
      if (tir) {
        if (ai && !S.shot) { const pl = plan.tir[lv(S.k)]; S.s = cl(bfWay(pl.way, S.ph === 'aim' ? el : 0), BF_SMAX); S.bx = S.s; }
        if (S.ph === 'ready') { S.g += cl(-S.g, .4 * dt); S.KP.g = S.g; if (el >= BF_RDY) { S.ph = 'aim'; S.t0 = t; } }
        else {
          if (S.ph !== 'res' || S.KP.shotT !== undefined) { if (S.ph !== 'res') { S.KP.h.push([t, S.bx]); if (S.KP.h.length > 240) S.KP.h.splice(0, 60); } S.g = bfKeeper(S.KP, lv(S.k), t, dt); }
          if (S.ph === 'aim') { if (ai) { const pl = plan.tir[lv(S.k)]; if (el >= pl.A) shoot(t, pl.x0, pl.vx); } else if (el >= BF_AIM) shoot(t, S.s, 0); }
        }
      } else {
        const p = S.p;
        S.gh.push([t, S.me]); if (S.gh.length > 60) S.gh.shift();
        if (S.ph === 'ready') { if (el >= BF_RDY) { S.ph = 'aim'; S.t0 = t; } }
        else if (S.ph === 'aim') {
          if (!S.pend) { S.o = bfWay(p.way, el); S.bx = S.o; const gs = bfHist(S.gh, t - .1);
            const go = ai ? el >= plan.def[lv(S.k)] : (el >= p.Tmin && Math.abs(S.o - gs) > p.need) || el >= p.Tmax;
            if (go) { S.pend = {at: t + .1, x: S.o, vx: bfTheir(p, el, S.o, gs)}; S.wind = t; } }
          else if (t >= S.pend.at) launch(t);
        }
        if (ai) { const fl = S.ph === 'fly' || S.ph === 'res', tg = fl ? S.meT : cl(S.ph === 'aim' ? bfWay(p.way, el - .2) : 0, BF_GMAX), m = (fl ? 1.6 : 1) * dt; S.me += cl(tg - S.me, m); }
      }
      if (S.ph === 'fly') fly(t, dt);
      else if (S.ph === 'res') { fly(t, dt); if (el >= BF_RES) {
        if (S.k + 1 >= 2 * BF_N) { S.ph = 'end'; S.t0 = t; this.urgent = true; if (!this.mode) { const [a, b] = score(S.res); ban.show(a > b ? 'Victoire !' : a === b ? 'Égalité' : 'Le lycée gagne…', a > b ? DS.gold : a === b ? '#f4ecd8' : '#e8453c', `${a} – ${b} aux tirs au but`, 1.7); L.snd(a > b ? 'fanfare' : 'ooh'); } }
        else start(S.k + 1, t); } }
      if (t >= this.dur) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, clean = !!window.__thumbClean, tir = tirK(S.k);
      if (!S.cam) camUpd(0);
      const P2 = pose(t);
      if (K3 === undefined) K3 = /[?&]no3d\b/.test(location.search) ? false : ch3Kit() || false;
      let three = false;
      if (K3) { try { if (!BF3 || BF3.K !== K3) BF3 = bf3View(K3); bf3Pose(BF3, P2); gf3Out(K3, BF3, g, W, H); three = true; S.three = true; } catch (e) { console.warn('baby-foot 3D', e); K3 = false; S.three = false; } }
      if (!three) draw2D(g, t, P2);
      if (!clean) {
        const j = lv(S.k), lab = S.ph === 'intro' ? 'Tirs au but' : S.ph === 'end' ? 'Terminé' : tir ? `Tir ${j + 1}/${BF_N}` : `Arrêt ${j + 1}/${BF_N}`;
        dsPill(g, W * .04, H * .025, H * .036, lab, {a: 'left', fill: DS.paper}); dsPill(g, W * .96, H * .025, H * .036, `${value()} pts`, {a: 'right', fill: DS.gold});
        board(g, t);
        if (!this.mode && (S.ph === 'aim' || S.ph === 'ready') && !ban.on()) { const txt = tir ? (S.shot ? '' : S.fd ? 'Lâche pour frapper !' : 'Glisse… et lâche pour tirer !') : 'Glisse pour bouger ton gardien !'; if (txt) dsPill(g, W / 2, H * .875, H * .042, txt, {fill: hexA('#fffaf0', .94)}); }
        let x = W * .06; for (const R of rivals) { if (R.rec) continue; const [a, b] = score(rivRes(R)); dsPortrait(g, R.nm, x, H * .955, W * .028, {col: R.col}); dsText(g, `${a}–${b}`, x + W * .036, H * .956, W * .03, '#fff', {a: 'left', f: DS.body, w: 900, sh: 'rgba(0,0,0,.6)'}); x += W * .13; }
      }
      if (S.ph === 'intro' && t < BF_GO - .35 && !clean) {      // la règle en images
        const ballI = (gg, sz, x, y) => { circ(gg, x, y, sz * .16 + 1.5, DS.ink); circ(gg, x, y, sz * .16, '#fbf6ea'); circ(gg, x, y, sz * .05, DS.ink); };
        const man = (gg, sz, x, y, col) => { circ(gg, x, y - sz * .2, sz * .09, '#f1c7a0'); rr(gg, x - sz * .09, y - sz * .12, sz * .18, sz * .22, 4, col, DS.ink, 2); line(gg, x, y + sz * .1, x, y + sz * .26, col, sz * .07); line(gg, x - sz * .42, y - sz * .05, x + sz * .42, y - sz * .05, '#9aa3b2', 2.5); };
        const arrow = (gg, x0, y0, x1, y1, col) => { line(gg, x0, y0, x1, y1, col, 4); const a = Math.atan2(y1 - y0, x1 - x0); gg.beginPath(); gg.moveTo(x1, y1); gg.lineTo(x1 - Math.cos(a - .5) * 10, y1 - Math.sin(a - .5) * 10); gg.lineTo(x1 - Math.cos(a + .5) * 10, y1 - Math.sin(a + .5) * 10); gg.closePath(); gg.fillStyle = col; gg.fill(); };
        dsRules(g, W, H, t, t, {title: 'Tirs au but', txt: `${BF_N} tirs, puis ${BF_N} arrêts, à tour de rôle`, y: .56, left: BF_GO - .35 - t, cards: [
          {ico: (gg, sz) => { man(gg, sz, 0, sz * .25, '#2f6fd6'); ballI(gg, sz, 0, -sz * .05); arrow(gg, -sz * .3, -sz * .05, sz * .3, -sz * .05, '#f08a24'); arrow(gg, 0, -sz * .22, 0, -sz * .55, '#2fb35a'); }, ok: true, cap: 'glisse, puis lâche : tir !'},
          {ico: (gg, sz) => { man(gg, sz, -sz * .25, -sz * .2, '#e0453c'); ballI(gg, sz, sz * .22, -sz * .25); arrow(gg, sz * .22, sz * .4, sz * .22, -sz * .05, '#2fb35a'); }, ok: true, cap: 'feinte le gardien'},
          {ico: (gg, sz) => { man(gg, sz, 0, sz * .05, '#2f6fd6'); arrow(gg, sz * .12, sz * .38, sz * .42, sz * .38, '#f08a24'); arrow(gg, -sz * .12, sz * .38, -sz * .42, sz * .38, '#f08a24'); ballI(gg, sz, sz * .1, -sz * .45); }, cap: 'arrêt : glisse ton gardien'}]});
      }
      fx.draw(g); ban.draw(g, W, H * (S.ph === 'intro' ? .66 : S.ph === 'end' ? .42 : tir ? .73 : .3), dt, W * .1); drawPops(g, dt);
    },
    value,
    live: () => value(),
    scoreTxt: () => `${ic('soccer-ball')} ${value()} pts`,
    endTxt: v => v > 0 ? `${v} points` : 'Pas un but, pas un arrêt…',
    snap: t => [Math.round(t * 100) / 100, value(), S.k, PH.indexOf(S.ph), age(t, S.t0), r3(S.s), r3(S.o), r3(S.g), r3(S.me), r3(S.bx), r3(S.bz), r3(S.bvx), r3(S.bvz), S.bon === false ? 0 : 1, age(t, S.kickT), S.kickR, age(t, S.saveT), age(t, S.wind),
      ...S.res.map(r => r ? BF_RC.indexOf(r.r) * 100 + (r.b || 0) : -1)],
    apply(a) {
      const t = a[0]; S.k = a[2]; S.ph = PH[a[3]] || 'intro'; S.t0 = t - a[4] / 100; [S.s, S.o, S.g, S.me, S.bx, S.bz, S.bvx, S.bvz] = a.slice(5, 13).map(v => v / 1000); S.bon = !!a[13];
      S.kickT = t - a[14] / 100; S.kickR = a[15]; S.saveT = t - a[16] / 100; S.wind = t - a[17] / 100; S.snapT = t;
      for (let k = 0; k < 2 * BF_N; k++) { const c = a[18 + k]; S.res[k] = c >= 0 ? {r: BF_RC[Math.floor(c / 100)], b: c % 100} : null; }
    },
    ai(v, salt = 1) {                                           // un bot : ses buts (et à quel point ils rasent le poteau) et ses arrêts font pile v
      const rr2 = seedR(cfg, 451 + salt), Pl = P || bfPlan(cfg.seed); v = bfOk(v);
      const n = Math.floor(v / 100), b = v % 100, lo = Math.max(Math.ceil(b / 19), n - BF_N), hi = Math.min(BF_N, n);
      const ng = Math.max(lo, Math.min(hi, lo + Math.floor(rr2() * (hi - lo + 1)))), ns = n - ng;
      const pick = m => [0, 1, 2, 3, 4].map(i => [rr2(), i]).sort((x, y) => x[0] - y[0]).slice(0, m).map(x => x[1]);
      const GL = pick(ng), SV = pick(ns), bs = GL.map(() => 0); let rest = b;
      for (let gd = 0; rest > 0 && gd < 400; gd++) { const i = Math.floor(rr2() * ng), add = Math.min(rest, 19 - bs[i], 1 + Math.floor(rr2() * 8)); if (add > 0) { bs[i] += add; rest -= add; } }
      const out = [], tir = [], def = [], fg = (BF_Z + BF_ZB) / BF_VS;
      for (let j = 0; j < BF_N; j++) {
        const gi = GL.indexOf(j), side = rr2() < .5 ? -1 : 1; let r, xg;
        if (gi >= 0) { r = 'but'; xg = side * (bs[gi] > 0 ? .03 + bs[gi] / 19 * (BF_IN - .03) - .001 : rr2() * .028); }
        else { const u = rr2(); r = u < .72 ? 'arrete' : u < .86 ? 'poteau' : 'cadre'; xg = side * (r === 'arrete' ? rr2() * .07 : r === 'poteau' ? BF_IN + .015 : BF_POST + .02); }
        let vx = (rr2() - .5) * .36, x0 = xg - vx * fg; if (Math.abs(x0) > BF_SMAX) { x0 = Math.sign(x0) * BF_SMAX * .95; vx = (xg - x0) / fg; }
        const way = [[0, 0]]; let tt = .15, x = 0; const nm = 1 + Math.floor(rr2() * 3);
        for (let m = 0; m < nm; m++) { const nx = (rr2() * 2 - 1) * .1; tt += Math.abs(nx - x) / .35 + .05; way.push([tt, nx]); x = nx; }
        const A = Math.min(BF_AIM - .2, Math.max(tt + .3, .9 + rr2() * 2.1)); way.push([A, x0]);
        out.push({r, b: gi >= 0 ? bs[gi] : 0}, {r: SV.includes(j) ? 'arret' : 'encaisse'}); tir.push({A, way, x0, vx});
        def.push(Math.min(Pl[j].Tmax, Math.max(Pl[j].Tmin, Pl[j].T * (.9 + rr2() * .2))));
      }
      plan = {v, out, tir, def};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => BF_END,
  };
}
PLACE_GAMES.babyfoot = {
  ghostRec: r => r.k,
  name: 'Le baby-foot du lycée', rule: 'Sous le préau du lycée Jean Lurçat, une séance de tirs au but au baby-foot, défenses relevées : ton avant-centre contre leur gardien, puis leur avant contre le tien. Cinq tirs : glisse pour promener la balle, lâche pour frapper (si ton doigt file encore au moment de lâcher, la frappe part en biais). Le gardien suit la balle : feinte-le ! Cinq arrêts : leur avant promène la balle et frappe dès qu’il voit un trou ; glisse pour placer ton gardien. Un but : 100 points (+ jusqu’à 19 s’il rase le poteau). Un arrêt : 100 points.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}),
  ok: v => bfOk(v), key: v => v,
  fmt: v => `${v} pts`, sub: () => `${BF_N} tirs, ${BF_N} arrêts`,
  bot: () => { const sk = .3 + R() * .45; let s = 0; for (let i = 0; i < BF_N; i++) { if (R() < sk) s += 100 + Math.floor(R() * 20); if (R() < sk + .25) s += 100; } return s; },
  sim: (v, c, t) => t >= 46000 ? {fin: v} : {v: Math.round(v * Math.max(0, Math.min(1, (t / 1000 - BF_GO) / 42)))},
  dur: () => 46000,
  viz: s => `<span class="mv-txt">${ic('soccer-ball')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: babyScene,
};
window.__bfT = {bfPlan, bfKeeper, bfAt, bfTheir, bfWay, bfOk, cam: BF_CAM, view: () => BF3};   // crochets de test
