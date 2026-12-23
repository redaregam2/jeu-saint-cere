// « Tous chez Maury ! » en ligne : la table en 3D (three.js).
// Le moteur du jeu (index.html) reste maître des règles ; ce module ne fait qu'afficher et animer.
// Pensé pour le téléphone : rendu seulement quand quelque chose bouge, résolution adaptative,
// matériaux « plats » (le plateau garde les couleurs exactes de l'impression), ombres sur plans d'ombre.
import * as THREE from 'three';

const B3 = window.B3 = window.B3 || {};
B3.ok = false;

// ---------------------------------------------------------------- dimensions (1 unité = 42,5 mm)
const MM = 1 / 42.5;
const BW = 10, TOP = 0.07;                      // plateau 425 mm, épaisseur ~3 mm
const U = BW / 1000;                            // unité du plan du plateau (0-1000) -> monde
const PL_W = 297 * MM, PL_H = 210 * MM;         // plateaux perso A4
const CW = 63 * MM, CH = 88 * MM;               // cartes
const CHIP_R = 18.5 * MM, CHIP_T = 3.3 * MM;    // marqueurs (jetons de poker)
const CUBE = 8.5 * MM;                          // cubes de pintes
const NAMES = ['Reda', 'Lucas', 'Quentin', 'Nathan'];
const OBJ = {relance: 'O1', excuse: 'O2', de8: 'O3', coupbas: 'O4', truque: 'O5', platre: 'O6', piston: 'O7'};
const SEC = ['platre', 'piston'];
const MISS = {M2: 'MI28', Bexor: 'MI35', Quad: 'MI47'};
const TROPH_REF = {client: 'T1', intello: 'T2', coursier: 'T3', pilier: 'T4', crapule: 'T5', trouillard: 'T6', radin: 'T7', cancre: 'T8'};
const BAR_ORDER = [37, 60, 61, 59];
const TROPH_ORDER = ['client', 'intello', 'coursier', 'pilier', 'crapule', 'trouillard', 'radin', 'cancre'];   // même ordre que le moteur (2 premiers visibles)             // Dyonisos, Saro's, O'sam, Maury (ordre du plateau perso)

let renderer, scene, camera, canvas, host, opt, BOARD, maxAniso = 1;
let lightDir, shadowBoard, shadowTable;
const texCache = new Map();
const loader = new THREE.TextureLoader();
const isTouch = matchMedia('(pointer: coarse)').matches;
const lowEnd = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);

// ---------------------------------------------------------------- outils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const bw = (x, y, h = 0) => new THREE.Vector3((x - 500) * U, h, (y - 500) * U);   // plan du plateau -> monde
function loadTex(url) {                          // une seule requête par image, partagée
  if (texCache.has(url)) return texCache.get(url);
  const p = new Promise(res => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, maxAniso); res(t); }, undefined, () => res(null)));
  texCache.set(url, p); return p;
}
// matière dont l'image arrive plus tard : couleur d'attente (ou invisible) au lieu d'un carré noir
function texMat(url, {Kind = THREE.MeshBasicMaterial, wait = '#e9dcbf', hide = false, ...o} = {}) {
  const m = new Kind({color: wait, ...o});
  if (hide) m.visible = false;
  loadTex(url).then(t => { if (!t) return; m.map = t; m.color.set('#ffffff'); m.visible = true; m.needsUpdate = true; request(); });
  return m;
}
const cardUrl = ref => `img/cards/${ref}.webp`;
const fac = () => { try { const f = opt && opt.fac ? opt.fac() : 1; return isFinite(f) ? f : 1; } catch (e) { return 1; } };

// ---------------------------------------------------------------- boucle de rendu à la demande
const anims = new Set();          // fonctions (dt) => true tant que l'animation continue
let scheduled = false, lastT = 0, frameTimes = [], dprCap = 2, paused = false, lastDraw = 0;
function request() { if (!scheduled && renderer && !paused) { scheduled = true; requestAnimationFrame(frame); } }
function frame(t) {
  scheduled = false;
  const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 1 / 60; lastT = t;
  let busy = false;
  if (paused) { lastT = 0; return; }
  for (const a of [...anims]) { if (!a(dt)) anims.delete(a); else busy = true; }
  if (updateCamera(dt)) busy = true;
  // la caméra qui tourne derrière l'écran d'accueil : 30 images/s suffisent
  const onlySpin = B3._spin && anims.size === 1 && anims.has(B3._spin) && !fxList.length;
  if (!onlySpin || t - lastDraw > 31) { renderer.render(scene, camera); lastDraw = t; }
  updateFx();
  if (busy || fxList.length) { request(); if (!onlySpin) measure(dt); } else lastT = 0;
}
function measure(dt) {                           // résolution adaptative : si ça rame, on baisse la densité de pixels
  frameTimes.push(dt);
  if (frameTimes.length < 40) return;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length; frameTimes = [];
  const pr = renderer.getPixelRatio();
  if (avg > 1 / 34 && pr > 1) { renderer.setPixelRatio(Math.max(1, pr - .25)); resize(); }
  else if (avg < 1 / 55 && pr < dprCap) { renderer.setPixelRatio(Math.min(dprCap, pr + .25)); resize(); }
}
function animate(dur, step, done) {              // dur en s, step(t 0..1)
  return new Promise(res => {
    if (dur <= 0) { step(1); if (done) done(); res(); request(); return; }
    let t = 0;
    anims.add(dt => { t = Math.min(1, t + dt / dur); step(t); if (t >= 1) { if (done) done(); res(); return false; } return true; });
    request();
  });
}

// ---------------------------------------------------------------- caméra (cible, distance, inclinaison, rotation) + gestes
const cam = {tx: 0, tz: .4, dist: 16, pol: .62, az: 0};
const goal = {...cam};
let followName = null, userUntil = 0, mode = 'overview';
function fitDist(radius) {
  const vf = THREE.MathUtils.degToRad(camera.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  return radius / Math.sin(Math.min(vf, hf) / 2);
}
function overviewGoal() {
  const portrait = camera.aspect < .9;
  Object.assign(goal, {tx: 0, tz: portrait ? .5 : .7, pol: portrait ? .5 : .62, dist: fitDist(portrait ? 5.9 : 6.3)});
}
function followGoal(p) {
  const v = pawnTarget(p);
  const portrait = camera.aspect < .9;
  Object.assign(goal, {tx: v.x, tz: v.z + (portrait ? .55 : .35), pol: portrait ? .6 : .7, dist: fitDist(portrait ? 2.05 : 3.1)});
}
function updateCamera(dt) {
  const k = 1 - Math.exp(-dt * 5.5);
  let moving = false;
  for (const key of ['tx', 'tz', 'dist', 'pol', 'az']) {
    const d = goal[key] - cam[key];
    if (Math.abs(d) > (key === 'dist' ? .002 : .0004)) { cam[key] += d * k; moving = true; } else cam[key] = goal[key];
  }
  const s = Math.sin(cam.pol) * cam.dist;
  camera.position.set(cam.tx + s * Math.sin(cam.az), Math.cos(cam.pol) * cam.dist, cam.tz + s * Math.cos(cam.az));
  camera.lookAt(cam.tx, 0, cam.tz);
  return moving;
}
function setupGestures() {
  const pts = new Map(); let last = null;
  const groundPerPx = () => 2 * cam.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / canvas.clientHeight;
  const touch = () => { userUntil = performance.now() + 6000; mode = 'free'; showRecenter(true); };
  const pan = (dx, dy) => {
    const g = groundPerPx(), c = Math.cos(goal.az), s = Math.sin(goal.az);
    const wx = -dx * g, wz = -dy * g / Math.max(.45, Math.cos(goal.pol));
    goal.tx = clamp(goal.tx + wx * c + wz * s, -9, 9); goal.tz = clamp(goal.tz - wx * s + wz * c, -9, 10);
  };
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY, b: e.button}); last = null; touch(); });
  canvas.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (pts.size === 1) {
      if (p.b === 2 || e.shiftKey) { goal.az -= dx * .006; goal.pol = clamp(goal.pol - dy * .004, .18, 1.12); }
      else pan(dx, dy);
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const before = {d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), my: (a.y + b.y) / 2};
      p.x = e.clientX; p.y = e.clientY;
      const [a2, b2] = [...pts.values()];
      const after = {d: Math.hypot(a2.x - b2.x, a2.y - b2.y), ang: Math.atan2(b2.y - a2.y, b2.x - a2.x), my: (a2.y + b2.y) / 2};
      if (before.d > 10) goal.dist = clamp(goal.dist * before.d / Math.max(10, after.d), 1.8, 30);
      let da = after.ang - before.ang; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
      goal.az -= da; goal.pol = clamp(goal.pol - (after.my - before.my) * .003, .18, 1.12);
      touch(); request(); return;
    }
    p.x = e.clientX; p.y = e.clientY; touch(); request();
  });
  const up = e => { pts.delete(e.pointerId); };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { e.preventDefault(); goal.dist = clamp(goal.dist * Math.exp(e.deltaY * .0012), 1.8, 30); touch(); request(); }, {passive: false});
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  let lastTap = 0;
  canvas.addEventListener('pointerup', e => { const n = performance.now(); if (n - lastTap < 300) B3.overview(); lastTap = n; });
}
function showRecenter(on) { const b = document.getElementById('recenter'); if (b) b.hidden = !on; }

// ---------------------------------------------------------------- décor : table, plateau, boîte
function woodTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#5a321b'; g.fillRect(0, 0, 1024, 1024);
  const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
  for (let plank = 0; plank < 4; plank++) {
    const y0 = plank * 256, tint = 0.9 + rnd() * .2;
    g.fillStyle = `rgba(${Math.round(110 * tint)},${Math.round(64 * tint)},${Math.round(34 * tint)},1)`; g.fillRect(0, y0, 1024, 256);
    for (let i = 0; i < 140; i++) {
      const y = y0 + rnd() * 256, a = .05 + rnd() * .12, w = 1 + rnd() * 3, ph = rnd() * 6, amp = 2 + rnd() * 5;
      g.strokeStyle = rnd() < .5 ? `rgba(40,20,8,${a})` : `rgba(170,110,60,${a * .7})`; g.lineWidth = w; g.beginPath();
      for (let x = 0; x <= 1024; x += 32) { const yy = y + Math.sin(x / 160 + ph) * amp; x ? g.lineTo(x, yy) : g.moveTo(x, yy); }
      g.stroke();
    }
    g.fillStyle = 'rgba(20,10,4,.55)'; g.fillRect(0, y0, 1024, 3);
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, maxAniso);
  return t;
}
function buildScene(boardSize) {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#1b0f08');
  scene.fog = new THREE.Fog('#1b0f08', 26, 58);
  // lumière : seuls les objets en volume (pions, dés, cubes, jetons, boîte) sont éclairés ; le papier reste « à plat »
  scene.add(new THREE.HemisphereLight('#fff2de', '#3a2414', 2.1));
  lightDir = new THREE.DirectionalLight('#fff1dc', 2.4);
  lightDir.position.set(-4.5, 13, 6.5); lightDir.target.position.set(0, 0, 0);
  lightDir.castShadow = true;
  const sm = lowEnd ? 1024 : isTouch ? 1536 : 2048;
  lightDir.shadow.mapSize.set(sm, sm);
  Object.assign(lightDir.shadow.camera, {left: -14, right: 14, top: 14, bottom: -14, near: 2, far: 30});
  lightDir.shadow.bias = -0.0004; lightDir.shadow.normalBias = .02; lightDir.shadow.radius = 3;
  scene.add(lightDir, lightDir.target);
  // table
  const table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshBasicMaterial({map: woodTexture(), color: '#c9b09a'}));
  table.rotation.x = -Math.PI / 2; scene.add(table);
  shadowTable = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({opacity: .34, depthWrite: false}));
  shadowTable.rotation.x = -Math.PI / 2; shadowTable.position.y = .004; shadowTable.receiveShadow = true; scene.add(shadowTable);
  // plateau : le dessus garde les couleurs exactes du fichier imprimé
  const top = texMat(`img/board_${boardSize}.webp`, {wait: '#7f9446'});
  const edge = new THREE.MeshBasicMaterial({color: '#20160f'});
  const board = new THREE.Mesh(new THREE.BoxGeometry(BW, TOP, BW), [edge, edge, top, edge, edge, edge]);
  board.position.y = TOP / 2; scene.add(board); B3.boardMesh = board;
  // ombre portée du plateau sur la table (douce, bon marché)
  const soft = document.createElement('canvas'); soft.width = soft.height = 128; const sg = soft.getContext('2d');
  const gr = sg.createRadialGradient(64, 64, 30, 64, 64, 64); gr.addColorStop(0, 'rgba(0,0,0,.55)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = gr; sg.fillRect(0, 0, 128, 128);
  const softT = new THREE.CanvasTexture(soft);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(BW * 1.25, BW * 1.25), new THREE.MeshBasicMaterial({map: softT, transparent: true, depthWrite: false}));
  under.rotation.x = -Math.PI / 2; under.position.set(.35, .002, .45); scene.add(under);
  shadowBoard = new THREE.Mesh(new THREE.PlaneGeometry(BW, BW), new THREE.ShadowMaterial({opacity: .38, depthWrite: false}));
  shadowBoard.rotation.x = -Math.PI / 2; shadowBoard.position.y = TOP + .002; shadowBoard.receiveShadow = true; scene.add(shadowBoard);
  // la boîte, posée à côté du plateau
  const lidW = 230 * MM, lidH = 36 * MM;
  const side = n => texMat(`img/ui/tranche_${n}.webp`, {wait: '#5b8fc4'});
  const lid = new THREE.Mesh(new THREE.BoxGeometry(lidW, lidH, lidW), [side('riviere'), side('cafe'), texMat('img/ui/boite_logo.webp', {wait: '#5b8fc4'}), edge, side('village'), side('collines')]);
  lid.position.set(BW / 2 + 4.4, lidH / 2, -BW / 2 - 3.6); lid.rotation.y = -.42; lid.castShadow = true; scene.add(lid);
}

// ---------------------------------------------------------------- pions, avatars, anneau du joueur actif
const pawns = {};
function pawnGeometry() {
  const pts = [[0, 0], [.27, 0], [.29, .03], [.27, .075], [.2, .1], [.15, .2], [.12, .32], [.105, .4], [.16, .43], [.165, .46], [.11, .48], [.13, .52], [.165, .58], [.17, .64], [.15, .7], [.1, .75], [0, .77]];
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 28);
}
function avatarTexture(name) {
  const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d');
  const col = opt.colors[name];
  const draw = img => {
    g.clearRect(0, 0, 160, 160);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(82, 84, 72, 0, 7); g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(80, 80, 72, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(80, 80, 60, 0, 7); g.clip();
    if (img) g.drawImage(img, 20, 20, 120, 120); else { g.fillStyle = '#fff'; g.fillRect(0, 0, 160, 160); g.fillStyle = col; g.font = '900 70px sans-serif'; g.textAlign = 'center'; g.fillText(name[0], 80, 104); }
    g.restore(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.beginPath(); g.arc(80, 80, 69, 0, 7); g.stroke();
    t.needsUpdate = true; request();
  };
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  draw(null);
  if (opt.photos && opt.photos[name]) { const i = new Image(); i.onload = () => draw(i); i.src = opt.photos[name]; }
  return t;
}
function makePawns() {
  const geo = pawnGeometry();
  for (const n of NAMES) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: opt.pawnColors[n] || opt.colors[n], roughness: .5, metalness: 0}));
    body.castShadow = true; g.add(body);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: avatarTexture(n), depthWrite: false}));
    sp.scale.set(.5, .5, 1); sp.position.y = 1.12; sp.renderOrder = 5; g.add(sp);
    const mau = new THREE.Mesh(chipGeo, chipMats); mau.scale.setScalar(.62); mau.position.set(.28, 1.5, 0); mau.rotation.set(.9, 0, .3); mau.visible = false; mau.castShadow = true; g.add(mau);
    g.position.copy(bw(728, 768, TOP)); scene.add(g);
    pawns[n] = {g, body, sp, mau, at: g.position.clone(), key: null};
  }
  const ring = new THREE.Mesh(new THREE.RingGeometry(.33, .43, 40), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .95, depthWrite: false}));
  ring.rotation.x = -Math.PI / 2; ring.visible = false; scene.add(ring); B3.ring = ring;
}
let lastS = null;
function spotKey(p) { return p.hosp ? 'h' : p.jail ? 'j' : p.rank ? 'end' : p.pos; }
function pawnTarget(p) {
  const S = lastS; const key = spotKey(p);
  const base = key === 'h' ? BOARD.hosp : key === 'j' ? BOARD.comico : key === 'end' ? BOARD.pos[59] : BOARD.pos[key];
  const same = S ? S.players.filter(q => spotKey(q) === key) : [p];
  const k = same.indexOf(p), n = same.length;
  let ox = 0, oy = 8;
  if (n > 1) { const a = (k / n) * Math.PI * 2 - Math.PI / 4, r = key === 'end' ? 24 : 17; ox = Math.cos(a) * r; oy = Math.sin(a) * r; }
  return bw(base[0] + ox, base[1] + oy, TOP);
}
function movePawn(p, hop) {
  const P = pawns[p.n]; const to = pawnTarget(p); const key = spotKey(p);
  if (P.at.distanceTo(to) < .001) return;
  const from = P.g.position.clone(); P.at = to.clone();
  const far = from.distanceTo(to), k = fac();
  const dur = k === 0 ? 0 : hop ? .26 * Math.max(.35, k) : far > 2.2 ? .7 * Math.max(.4, k) : .35 * Math.max(.4, k);
  const h = hop ? .42 : far > 2.2 ? 1.3 : .12;
  P.key = key; if (P.anim) anims.delete(P.anim);
  const step = t => {
    const e = hop ? easeInOut(t) : easeOut(t);
    P.g.position.lerpVectors(from, to, e); P.g.position.y = TOP + Math.sin(Math.PI * t) * h;
    const sq = hop ? 1 + Math.sin(Math.PI * t) * .08 : 1; P.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
  };
  if (dur <= 0) { step(1); P.anim = null; request(); return; }
  let t = 0;
  P.anim = dt => { t = Math.min(1, t + dt / dur); step(t); if (t >= 1) { P.anim = null; return false; } return true; };
  anims.add(P.anim); request();
}

// ---------------------------------------------------------------- jetons (marqueurs) et cubes
let chipGeo, chipMats;
function makeChipAssets() {
  chipGeo = new THREE.CylinderGeometry(CHIP_R, CHIP_R, CHIP_T, 40);
  const sideC = document.createElement('canvas'); sideC.width = 256; sideC.height = 16; const sg = sideC.getContext('2d');
  for (let i = 0; i < 16; i++) { sg.fillStyle = i % 2 ? '#f5ead2' : '#c8372b'; sg.fillRect(i * 16, 0, 16, 16); }
  const sideT = new THREE.CanvasTexture(sideC); sideT.colorSpace = THREE.SRGBColorSpace;
  chipMats = [new THREE.MeshStandardMaterial({map: sideT, roughness: .5}),
    texMat('img/ui/marker_pleine.webp', {Kind: THREE.MeshStandardMaterial, wait: '#d94a3a', roughness: .55}),
    texMat('img/ui/marker_vide.webp', {Kind: THREE.MeshStandardMaterial, wait: '#d94a3a', roughness: .55})];
}
function chip(face = 'pleine') {
  const m = new THREE.Mesh(chipGeo, chipMats); m.castShadow = true;
  if (face === 'vide') m.rotation.x = Math.PI;
  return m;
}
const cubeGeo = () => new THREE.BoxGeometry(CUBE, CUBE, CUBE);
const CUBE_COL = {y: new THREE.Color('#ffc21a'), o: new THREE.Color('#ff7a12')};

// ---------------------------------------------------------------- cartes à plat
const cardGeo = new THREE.PlaneGeometry(CW, CH);
const cardMats = new Map();
const cardMat = ref => { if (!cardMats.has(ref)) cardMats.set(ref, texMat(cardUrl(ref), {alphaTest: .4, hide: true})); return cardMats.get(ref); };
function flatCard(ref, back) {
  const g = new THREE.Group();
  const f = new THREE.Mesh(cardGeo, cardMat(ref));
  f.rotation.x = -Math.PI / 2; g.add(f);
  if (back) { const b = new THREE.Mesh(cardGeo, cardMat(back)); b.rotation.x = Math.PI / 2; b.rotation.z = Math.PI; b.position.y = -.002; g.add(b); }
  g.userData.ref = ref; return g;
}

// ---------------------------------------------------------------- plateaux perso devant chaque joueur
const plates = {};
function seatOrder(me, order) { const o = order && order.length === 4 ? order : NAMES; const i = Math.max(0, o.indexOf(me)); return [0, 1, 2, 3].map(k => o[(i + k) % 4]); }
const SEATS = [{x: 0, z: BW / 2 + .55 + PL_H / 2, r: 0}, {x: -(BW / 2 + 2.4 + PL_H / 2), z: 0, r: -Math.PI / 2}, {x: 0, z: -(BW / 2 + .55 + PL_H / 2), r: Math.PI}, {x: BW / 2 + .6 + PL_H / 2, z: 0, r: Math.PI / 2}];
const local = (fx, fy, y = 0) => new THREE.Vector3((fx - .5) * PL_W, y, (fy - .5) * PL_H);
function makePlates(me, order) {
  for (const k in plates) { scene.remove(plates[k].g); delete plates[k]; }
  seatOrder(me, order).forEach((n, i) => {
    const s = SEATS[i], g = new THREE.Group();
    g.position.set(s.x, 0, s.z); g.rotation.y = s.r; scene.add(g);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(PL_W, PL_H), texMat(`img/ui/pb_${n.toLowerCase()}.webp`, {alphaTest: .3, wait: '#efe2c6'}));
    paper.rotation.x = -Math.PI / 2; paper.position.y = .003; g.add(paper);
    const cubes = new THREE.InstancedMesh(cubeGeo(), new THREE.MeshStandardMaterial({color: '#ffffff', roughness: .28, metalness: 0}), 70);
    cubes.castShadow = true; cubes.count = 0; g.add(cubes);
    plates[n] = {g, cubes, shown: {y: 0, o: 0}, chips: new THREE.Group(), cards: new THREE.Group(), sig: ''};
    g.add(plates[n].chips, plates[n].cards);
  });
}
const jit = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
function layoutCubes(n, nOrange, nYellow, animateNew) {
  const P = plates[n]; const total = Math.min(70, nOrange + nYellow);
  const c0 = local(.421, .389), cols = 7, rows = 3, pitch = CUBE * 1.32, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const prev = P.cubes.count;
  for (let i = 0; i < total; i++) {
    const layer = Math.floor(i / (cols * rows)), j = i % (cols * rows), cx = j % cols, cz = Math.floor(j / cols);
    const x = c0.x + (cx - (cols - 1) / 2) * pitch + (jit(i, 1) - .5) * .05, z = c0.z + (cz - (rows - 1) / 2) * pitch + (jit(i, 2) - .5) * .05;
    e.set(0, (jit(i, 3) - .5) * .7, 0); q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, .004 + CUBE / 2 + layer * CUBE, z), q, new THREE.Vector3(1, 1, 1));
    P.cubes.setMatrixAt(i, m); P.cubes.setColorAt(i, i < nOrange ? CUBE_COL.o : CUBE_COL.y);
  }
  P.cubes.count = total; P.cubes.instanceMatrix.needsUpdate = true; if (P.cubes.instanceColor) P.cubes.instanceColor.needsUpdate = true;
  if (animateNew && total > prev && fac() > 0) {                 // les nouveaux cubes tombent dans la caisse
    const base = []; for (let i = prev; i < total; i++) { P.cubes.getMatrixAt(i, m); base.push(m.clone()); }
    animate(.45, t => {
      for (let i = prev; i < total; i++) {
        const b = base[i - prev].clone(), tt = clamp(t * 1.4 - (i - prev) * .08, 0, 1);
        const lift = (1 - easeOut(tt)) * 1.2; b.elements[13] += lift; P.cubes.setMatrixAt(i, b);
      }
      P.cubes.instanceMatrix.needsUpdate = true;
    });
  }
}
function syncPlate(p) {
  const P = plates[p.n]; if (!P) return;
  const nO = Math.floor(Math.max(0, p.pintes) / 5), nY = Math.max(0, p.pintes) % 5;
  if (P.shown.o !== nO || P.shown.y !== nY) { layoutCubes(p.n, nO, nY, (nO + nY) > (P.shown.o + P.shown.y)); P.shown = {o: nO, y: nY}; }
  const items = p.items.filter(it => !SEC.includes(it)), sec = p.items.filter(it => SEC.includes(it));
  const sig = JSON.stringify([p.bars, p.deliv, p.stays, items, sec, p.mission, p.maurice]);
  if (sig === P.sig) return; P.sig = sig;
  P.chips.clear(); P.cards.clear();
  const put = (o, v) => { o.position.copy(v); return o; };
  BAR_ORDER.forEach((b, i) => { if (p.bars.includes(b)) P.chips.add(put(chip('pleine'), local([.468, .609, .751, .892][i], .133, .004 + CHIP_T / 2))); });
  for (let i = 0; i < (p.deliv || 0); i++) P.chips.add(put(chip('pleine'), local(.69 + (jit(i, 4) - .5) * .01, .389, .004 + CHIP_T * (i + .5))));
  for (let i = 0; i < (p.stays || 0); i++) P.chips.add(put(chip('vide'), local(.89 + (jit(i, 5) - .5) * .01, .389, .004 + CHIP_T * (i + .5))));
  if (p.maurice) { const c = chip('vide'); c.position.copy(local(.16, .2, .004 + CHIP_T / 2)); P.chips.add(c); }
  items.slice(0, 2).forEach((it, i) => { const c = flatCard(OBJ[it]); c.position.copy(local(i ? .374 : .147, .745, .006)); P.cards.add(c); });
  sec.forEach((it, i) => { const c = flatCard(OBJ[it]); c.position.copy(local(.613 + i * .012, .745 - i * .02, .006 + i * .003)); P.cards.add(c); });
  if (p.mission && MISS[p.mission]) { const c = flatCard(MISS[p.mission]); c.position.copy(local(.852, .745, .006)); P.cards.add(c); }
}

// ---------------------------------------------------------------- éléments posés sur le plateau
const boardBits = {missions: new THREE.Group(), maurice: null, troph: new THREE.Group(), trophSig: ''};
function syncBoard(S) {
  boardBits.missions.clear();
  for (const [m, c] of Object.entries(S.mcard || {})) {
    if (c == null || !BOARD.pos[c]) continue;
    const card = flatCard(MISS[m]); card.scale.setScalar(.56);
    const [x, y] = BOARD.pos[c]; card.position.copy(bw(x + 2, y - 3, TOP + .004)); card.rotation.y = (jit(c, 7) - .5) * .25;
    boardBits.missions.add(card);
  }
  if (S.maurice && BOARD.pos[S.maurice]) {
    const [x, y] = BOARD.pos[S.maurice]; boardBits.maurice.visible = true;
    boardBits.maurice.position.copy(bw(x + 16, y - 16, TOP + CHIP_T / 2));
  } else boardBits.maurice.visible = false;
  const tl = TROPH_ORDER.filter(k => (S.troph || []).includes(k)), sig = JSON.stringify([tl, !!S.over]);
  if (sig !== boardBits.trophSig) {
    boardBits.trophSig = sig; boardBits.troph.clear();
    [279, 433, 590, 744].forEach((y, k) => {
      const key = tl[k]; if (!key) return;
      const hidden = k >= 2 && !S.over;
      const c = flatCard(hidden ? 'DOS_trophee' : TROPH_REF[key]);
      c.rotation.y = -Math.PI / 2;
      c.position.copy(bw(46.5 - CH / U / 2 + 4, y, TOP + .003 + k * .0005));
      boardBits.troph.add(c);
    });
  }
}

// ---------------------------------------------------------------- dés (d6 bois, d8 noir) lancés sur la table
function dieFaceTexture(n, d8) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = d8 ? '#1c1a1a' : '#e2bd86'; g.fillRect(0, 0, 128, 128);
  if (!d8) { for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(120,70,30,${.05 + Math.random() * .08})`; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * 128; g.moveTo(0, y); g.bezierCurveTo(40, y + 6, 80, y - 6, 128, y + 3); g.stroke(); }
    const P = {1: [[64, 64]], 2: [[34, 34], [94, 94]], 3: [[30, 30], [64, 64], [98, 98]], 4: [[34, 34], [94, 34], [34, 94], [94, 94]], 5: [[32, 32], [96, 32], [64, 64], [32, 96], [96, 96]], 6: [[34, 30], [94, 30], [34, 64], [94, 64], [34, 98], [94, 98]]}[n];
    g.fillStyle = '#2a1a10'; for (const [x, y] of P) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); } }
  else { g.fillStyle = '#f4f1ea'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 70); if (n === 6 || n === 9) g.fillRect(44, 104, 40, 5); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let d6Mats, d8Geo, d8Mat, d8Normals;
const D6_FACES = [2, 5, 1, 6, 3, 4];             // ordre des faces de BoxGeometry : +x, -x, +y, -y, +z, -z
const D6_AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)];
function makeDiceAssets() {
  d6Mats = D6_FACES.map(n => new THREE.MeshStandardMaterial({map: dieFaceTexture(n), roughness: .6}));
  // octaèdre : 8 triangles, chacun avec son chiffre (atlas 4 x 2)
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#1c1a1a'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#f4f1ea'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 8; i++) { const cx = (i % 4) * 128 + 64, cy = Math.floor(i / 4) * 128 + 78; g.fillText(i + 1, cx, cy); if (i === 5) g.fillRect(cx - 16, cy + 26, 32, 5); }
  const at = new THREE.CanvasTexture(c); at.colorSpace = THREE.SRGBColorSpace; at.anisotropy = 4;
  const V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(a => new THREE.Vector3(...a));
  const faces = [];
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) faces.push([sx, sy, sz]);
  // chiffres opposés = 9
  const order = [[1, 1, 1], [-1, -1, -1], [1, 1, -1], [-1, -1, 1], [1, -1, 1], [-1, 1, -1], [-1, 1, 1], [1, -1, -1]];
  const val = {}; order.forEach((f, i) => { val[f.join()] = i % 2 === 0 ? i / 2 + 1 : 8 - (i - 1) / 2; });
  const pos = [], uv = []; d8Normals = {};
  for (const [sx, sy, sz] of faces) {
    let a = V[sx > 0 ? 0 : 1], b = V[sy > 0 ? 2 : 3], cc = V[sz > 0 ? 4 : 5];
    const nrm = new THREE.Vector3(sx, sy, sz).normalize();
    if (new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(cc, a)).dot(nrm) < 0) [b, cc] = [cc, b];
    const v = val[[sx, sy, sz].join()], i = v - 1, u0 = (i % 4) * .25, v0 = 1 - Math.floor(i / 4) * .5;
    pos.push(...a.toArray(), ...b.toArray(), ...cc.toArray());
    uv.push(u0 + .125, v0 - .06, u0 + .02, v0 - .47, u0 + .23, v0 - .47);
    d8Normals[v] = nrm;
  }
  d8Geo = new THREE.BufferGeometry(); d8Geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); d8Geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); d8Geo.computeVertexNormals();
  d8Mat = new THREE.MeshStandardMaterial({map: at, roughness: .35, metalness: .05, flatShading: true});
}
let diceOnTable = [];
function clearDice(fade = true) {
  const old = diceOnTable; diceOnTable = [];
  if (!old.length) return;
  if (!fade || fac() === 0) { old.forEach(d => scene.remove(d)); request(); return; }
  animate(.25, t => old.forEach(d => d.scale.setScalar(Math.max(.001, 1 - t))), () => old.forEach(d => scene.remove(d)));
}
function upQuat(localAxis, yaw) {
  const q = new THREE.Quaternion().setFromUnitVectors(localAxis.clone().normalize(), new THREE.Vector3(0, 1, 0));
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiply(q);
}
B3.roll = async (vals, faces, name) => {
  if (!B3.ok) return;
  clearDice(false);
  const k = fac();
  const p = lastS && lastS.players.find(q => q.n === name);
  const at = p ? pawnTarget(p) : new THREE.Vector3(cam.tx, TOP, cam.tz);
  // les dés atterrissent à côté du pion, du côté de la caméra
  const toCam = new THREE.Vector3(Math.sin(cam.az), 0, Math.cos(cam.az));
  const right = new THREE.Vector3(Math.cos(cam.az), 0, -Math.sin(cam.az));
  const land = at.clone().addScaledVector(toCam, .75).addScaledVector(right, .55);
  const dice = vals.map((v, i) => {
    const d8 = faces > 6;
    const size = d8 ? .26 : 16 * MM;
    const m = d8 ? new THREE.Mesh(d8Geo, d8Mat) : new THREE.Mesh(new THREE.BoxGeometry(size, size, size), d6Mats);
    if (d8) m.scale.setScalar(size);
    m.castShadow = true; scene.add(m);
    const end = land.clone().addScaledVector(right, (i - (vals.length - 1) / 2) * .5).addScaledVector(toCam, (i % 2) * .12);
    end.y = TOP + (d8 ? size * .58 : size / 2);
    const axis = d8 ? d8Normals[v] : D6_AXES[D6_FACES.indexOf(v)];
    const qEnd = upQuat(axis, (jit(v + i, 9) - .5) * 2.4);
    const start = end.clone().addScaledVector(toCam, 1.1 + i * .2).addScaledVector(right, -1.5); start.y = 1.5;
    const ax1 = new THREE.Vector3(jit(i, 11) - .5, .2, jit(i, 12) - .5).normalize(), ax2 = new THREE.Vector3(1, 0, 0);
    const A1 = 11 + jit(v, 13) * 5, A2 = 5 + jit(v, 14) * 3;
    return {m, start, end, qEnd, ax1, ax2, A1, A2};
  });
  diceOnTable = dice.map(d => d.m);
  const dur = k === 0 ? 0 : 1.05 * clamp(k, .45, 1.4);
  if (k > 0 && p) { followName = p.n; if (performance.now() > userUntil) { followGoal(p); goal.dist *= 1.08; } }
  await animate(dur, t => {
    for (const d of dice) {
      let y;
      if (t < .42) { const u = t / .42; y = lerp(d.start.y, d.end.y, u * u); }
      else { y = d.end.y; for (const [a, b, h] of [[.42, .7, .5], [.7, .87, .16], [.87, 1, .045]]) if (t >= a && t <= b) { const u = (t - a) / (b - a); y += h * 4 * u * (1 - u); } }
      d.m.position.lerpVectors(d.start, d.end, easeOut(Math.min(1, t * 1.1))); d.m.position.y = y;
      const r = 1 - easeOut(t);
      d.m.quaternion.copy(d.qEnd).multiply(new THREE.Quaternion().setFromAxisAngle(d.ax1, d.A1 * r)).multiply(new THREE.Quaternion().setFromAxisAngle(d.ax2, d.A2 * r * r));
    }
  });
  const keep = diceOnTable;
  setTimeout(() => { if (diceOnTable === keep) clearDice(true); }, 2200 * Math.max(.5, k));
};

// ---------------------------------------------------------------- le marqueur lancé comme une pièce (cases Lieu)
B3.coin = async (full, name) => {
  if (!B3.ok) return;
  const k = fac();
  const p = lastS && lastS.players.find(q => q.n === name);
  const at = p ? pawnTarget(p) : new THREE.Vector3(cam.tx, TOP, cam.tz);
  const toCam = new THREE.Vector3(Math.sin(cam.az), 0, Math.cos(cam.az)), right = new THREE.Vector3(Math.cos(cam.az), 0, -Math.sin(cam.az));
  const c = chip('pleine'); scene.add(c);
  const end = at.clone().addScaledVector(toCam, .7).addScaledVector(right, -.5); end.y = TOP + CHIP_T / 2;
  const start = end.clone().addScaledVector(toCam, .4); start.y = TOP + .3;
  const qEnd = new THREE.Quaternion().setFromEuler(new THREE.Euler(full ? 0 : Math.PI, jit(+full, 21) * 3, 0));
  const spins = 8 + Math.round(jit(+full, 22) * 3) * 2;      // nombre pair de demi-tours : on finit pile sur la bonne face
  const dur = k === 0 ? 0 : 1.15 * clamp(k, .45, 1.4);
  if (k > 0 && p && performance.now() > userUntil) { followGoal(p); }
  await animate(dur, t => {
    c.position.lerpVectors(start, end, easeOut(t));
    const u = Math.min(1, t / .84);
    c.position.y = lerp(start.y, end.y, u) + 2.3 * 4 * u * (1 - u) + (t > .84 ? .07 * Math.sin((t - .84) / .16 * Math.PI) : 0);
    const r = (1 - easeOut(t)) * spins * Math.PI;
    c.quaternion.copy(qEnd).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, .2).normalize(), r));
  });
  setTimeout(() => { animate(.3, t => c.scale.setScalar(Math.max(.001, 1 - t)), () => scene.remove(c)); }, 1800 * Math.max(.5, k));
};

// ---------------------------------------------------------------- petits textes flottants (+3, Hôpital…)
const fxList = [];
let fxLayer;
B3.fx = (name, txt, kind) => {
  if (!B3.ok || !fxLayer) return;
  const now = performance.now(), num = /^[+-]\d+$/.test(txt) ? +txt : null;
  // plusieurs paiements d'un coup (tournée, Mercadial) : un seul chiffre, le total
  const prev = num !== null && fxList.find(f => f.name === name && f.num !== null && Math.sign(f.num) === Math.sign(num) && now - f.t0 < 400);
  if (prev) { prev.num += num; prev.el.textContent = (prev.num > 0 ? '+' : '') + prev.num; prev.t0 = now; request(); return; }
  const el = document.createElement('div'); el.className = 'fx3 ' + (kind || ''); el.textContent = txt; fxLayer.appendChild(el);
  fxList.push({el, name, num, t0: now}); request();
};
const tmpV = new THREE.Vector3();
function updateFx() {
  const now = performance.now();
  for (let i = fxList.length - 1; i >= 0; i--) {
    const f = fxList[i], age = (now - f.t0) / 1600;
    if (age >= 1) { f.el.remove(); fxList.splice(i, 1); continue; }
    const P = pawns[f.name]; if (!P) continue;
    tmpV.copy(P.g.position); tmpV.y += 1.55 + age * .5; tmpV.project(camera);
    const x = (tmpV.x * .5 + .5) * canvas.clientWidth, y = (-tmpV.y * .5 + .5) * canvas.clientHeight;
    f.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${age < .15 ? .6 + age / .15 * .4 : 1})`;
    f.el.style.opacity = age > .7 ? (1 - age) / .3 : 1;
  }
}

// ---------------------------------------------------------------- API utilisée par le moteur
let hopQueue = null;
B3.sync = (S, hopName) => {
  if (!B3.ok || !S) return;
  lastS = S;
  for (const p of S.players) {
    movePawn(p, hopName === p.n);
    const P = pawns[p.n];
    P.g.visible = true;
    P.mau.visible = !!p.maurice;
    syncPlate(p);
  }
  for (const n of NAMES) if (!S.players.some(p => p.n === n)) pawns[n].g.visible = false;
  syncBoard(S);
  const cur = S.players[S.cur];
  if (cur && !S.over && !cur.rank) {
    const to = pawnTarget(cur); B3.ring.visible = true; B3.ring.material.color.set(opt.colors[cur.n]);
    B3.ring.position.set(to.x, TOP + .006, to.z);
  } else B3.ring.visible = false;
  if (followName && mode !== 'free') { const p = S.players.find(q => q.n === followName); if (p) followGoal(p); }
  request();
};
B3.follow = name => {
  if (!B3.ok) return;
  followName = name;
  if (performance.now() < userUntil) return;
  mode = 'follow'; showRecenter(false);
  const p = lastS && lastS.players.find(q => q.n === name); if (p) followGoal(p);
  request();
};
B3.overview = () => { if (!B3.ok) return; mode = 'overview'; userUntil = 0; followName = null; overviewGoal(); showRecenter(false); request(); };
B3.recenter = () => { userUntil = 0; mode = 'follow'; showRecenter(false); if (followName && lastS) { const p = lastS.players.find(q => q.n === followName); if (p) { followGoal(p); request(); return; } } B3.overview(); };
B3.setMe = (me, order) => { if (B3.ok) { makePlates(me, order); if (lastS) B3.sync(lastS); } };
B3.reset = () => { if (!B3.ok) return; clearDice(false); lastS = null; for (const k in plates) { plates[k].shown = {y: 0, o: 0}; plates[k].cubes.count = 0; plates[k].sig = ''; } B3.overview(); };
B3.idleSpin = on => {                                     // la caméra tourne doucement derrière l'écran d'accueil
  if (!B3.ok) return;
  if (B3._spin) { anims.delete(B3._spin); B3._spin = null; }
  if (!on) return;
  overviewGoal(); goal.pol = .78; goal.dist = fitDist(camera.aspect < .9 ? 7.4 : 9.5);
  B3._spin = dt => { goal.az += dt * .09; cam.az = goal.az; return true; };
  anims.add(B3._spin); request();
};

// ---------------------------------------------------------------- démarrage
function resize() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = camera.aspect < .9 ? 46 : 38; camera.updateProjectionMatrix();
  if (mode === 'overview') overviewGoal();
  request();
}
B3.init = async (o) => {
  opt = o; host = o.container;
  try {
    canvas = document.createElement('canvas'); canvas.className = 'stage3d'; host.appendChild(canvas);
    renderer = new THREE.WebGLRenderer({canvas, antialias: !lowEnd, powerPreference: 'high-performance', alpha: false});
  } catch (e) { B3.failed = true; return false; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); B3.ok = false; B3.failed = true; if (opt.onFail) opt.onFail(); });
  dprCap = lowEnd ? 1.5 : isTouch ? 2 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  maxAniso = renderer.capabilities.getMaxAnisotropy();
  camera = new THREE.PerspectiveCamera(40, 1, .1, 120);
  fxLayer = document.createElement('div'); fxLayer.className = 'fx3layer'; host.appendChild(fxLayer);
  BOARD = await fetch('data/board.json').then(r => r.json());
  const maxTex = renderer.capabilities.maxTextureSize;
  const big = maxTex >= 8192 && !lowEnd && !isTouch && Math.max(screen.width, screen.height) * (window.devicePixelRatio || 1) >= 1800;
  buildScene(512);                                         // image légère d'abord (85 Ko), la grande ensuite
  makeChipAssets(); makeDiceAssets(); makePawns();
  boardBits.maurice = chip('vide'); boardBits.maurice.visible = false; scene.add(boardBits.maurice, boardBits.missions, boardBits.troph);
  makePlates(o.me || 'Reda', o.order);
  resize(); window.addEventListener('resize', resize); new ResizeObserver(resize).observe(host);
  setupGestures();
  overviewGoal(); Object.assign(cam, goal);
  B3.ok = true; request();
  setTimeout(() => loadTex(`img/board_${big ? 4096 : 2048}.webp`).then(t => {
    if (!t) return; const top = B3.boardMesh.material[2]; top.map = t; top.color.set('#ffffff'); top.needsUpdate = true; request();
  }), 600);
  return true;
};
B3.pause = on => { paused = !!on; if (!paused) { lastT = 0; request(); } };
B3.cardUrl = cardUrl;
B3.TROPH_REF = TROPH_REF; B3.OBJ = OBJ; B3.MISS = MISS;
