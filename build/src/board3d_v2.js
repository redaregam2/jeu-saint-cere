// « Tous chez Maury ! » en ligne : la table en 3D (three.js), version « jeu vidéo ».
// Le moteur du jeu (index.html) reste maître des règles ; ce module ne fait qu'afficher et animer.
// Cases en relief, vraie lumière (ombres douces, reflets, halos), une soirée qui passe du soleil couchant
// à la nuit (le village s'allume, néons des bars), rivière animée, ombres de nuages, particules,
// confettis, gyrophares, cubes qui volent. Trois niveaux de qualité selon l'appareil.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const B3 = window.B3 = window.B3 || {};
B3.ok = false;

// ---------------------------------------------------------------- dimensions (1 unité = 42,5 mm)
const MM = 1 / 42.5;
const BW = 10, BT = .1;                          // plateau 425 mm, socle épais façon jeu vidéo
const TOP = BT;
const TH = .042, BEV = .007, TT = TH + 2 * BEV;   // cases en relief
const U = BW / 1000;                             // unité du plan du plateau (0-1000) -> monde
const PL_W = 297 * MM, PL_H = 210 * MM, PL_T = .055;   // plateaux perso A4, épais
const CW = 63 * MM, CH = 88 * MM, CT = .012;     // cartes
const CHIP_R = 18.5 * MM, CHIP_T = 3.3 * MM;     // marqueurs (jetons de poker)
const CUBE = 8.5 * MM;                           // cubes de pintes
const NAMES = ['Reda', 'Lucas', 'Quentin', 'Nathan'];
const OBJ = {relance: 'O1', excuse: 'O2', de8: 'O3', coupbas: 'O4', truque: 'O5', platre: 'O6', piston: 'O7'};
const SEC = ['platre', 'piston'];
const MISS = {M2: 'MI28', Bexor: 'MI35', Quad: 'MI47'};
const TROPH_REF = {client: 'T1', intello: 'T2', coursier: 'T3', pilier: 'T4', crapule: 'T5', trouillard: 'T6', radin: 'T7', cancre: 'T8'};
const BAR_ORDER = [37, 60, 61, 59];              // Dyonisos, Saro's, O'sam, Maury (ordre du plateau perso)
const TROPH_ORDER = ['client', 'intello', 'coursier', 'pilier', 'crapule', 'trouillard', 'radin', 'cancre'];
const ORD = {60: 9.5, 61: 50.5, 62: 40.6, 63: 40.3};

let renderer, scene, camera, canvas, host, opt, BOARD, TILES, RELIEF, maxAniso = 1;
let composer = null, bloom = null, grade = null;
let hemi, key, rim, evLight, boardTex = null;
const texCache = new Map();
const loader = new THREE.TextureLoader();
const isTouch = matchMedia('(pointer: coarse)').matches;
const lowEnd = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TIER = lowEnd ? 0 : isTouch ? 1 : 2;
const QS = location.search;
const Q = {post: TIER >= 1 && !/nopost/.test(QS), ambient: TIER >= 1 && !reduced, shadow: [1024, 1536, 2048][TIER], idleFps: TIER === 2 ? 45 : 30, msaa: TIER === 2 ? 4 : 2, dust: TIER === 2};
const U_TIME = {value: 0}, U_NIGHT = {value: 0}, U_CLOUD = {value: 1};

// ---------------------------------------------------------------- outils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const bw = (x, y, h = 0) => new THREE.Vector3((x - 500) * U, h, (y - 500) * U);   // plan du plateau -> monde
const jit = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
function loadTex(url) {                          // une seule requête par image, partagée
  if (texCache.has(url)) return texCache.get(url);
  const p = new Promise(res => loader.load(url, t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, maxAniso); res(t); }, undefined, () => res(null)));
  texCache.set(url, p); return p;
}
// matière dont l'image arrive plus tard : couleur d'attente (ou invisible) au lieu d'un carré noir
function texMat(url, {Kind = THREE.MeshStandardMaterial, wait = '#e9dcbf', hide = false, ...o} = {}) {
  const m = new Kind({color: wait, ...o});
  if (hide) m.visible = false;
  loadTex(url).then(t => { if (!t) return; m.map = t; m.color.set('#ffffff'); m.visible = true; m.needsUpdate = true; request(); });
  return m;
}
const cardUrl = ref => `img/cards/${ref}.webp`;
const fac = () => { try { const f = opt && opt.fac ? opt.fac() : 1; return isFinite(f) ? f : 1; } catch (e) { return 1; } };
const col3 = c => new THREE.Color(c);
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
let softDot = null;                              // disque doux pour halos et bokeh
const softTex = () => softDot || (softDot = canvasTex(128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
}));

// ---------------------------------------------------------------- boucle de rendu
const anims = new Set();          // fonctions (dt) => true tant que l'animation continue
let scheduled = false, lastT = 0, frameTimes = [], dprCap = 2, paused = false, lastDraw = 0, clock = 0;
function request() { if (!scheduled && renderer && !paused) { scheduled = true; requestAnimationFrame(frame); } }
function frame(t) {
  scheduled = false;
  if (paused) { lastT = 0; return; }
  const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 1 / 60; lastT = t;
  let busy = false;
  for (const a of [...anims]) { if (!a(dt)) anims.delete(a); else busy = true; }
  if (updateCamera(dt)) busy = true;
  if (fx.update(dt)) busy = true;
  if (fxList.length) busy = true;
  const idleGap = 1000 / Q.idleFps;
  if (busy || !Q.ambient || t - lastDraw >= idleGap - 2) {
    clock += Q.ambient ? (busy ? dt : Math.min(.08, (t - lastDraw) / 1000)) : dt;
    ambient(clock);
    draw(); lastDraw = t; if (busy) measure(dt);
  }
  updateFx();
  if (busy || Q.ambient) request(); else lastT = 0;
}
function draw() { if (composer) composer.render(); else renderer.render(scene, camera); }
function measure(dt) {                           // résolution adaptative : si ça rame, on baisse la densité de pixels
  frameTimes.push(dt);
  if (frameTimes.length < 40) return;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length; frameTimes = [];
  const pr = renderer.getPixelRatio();
  if (avg > 1 / 34 && pr > 1) setPR(Math.max(1, pr - .25));
  else if (avg < 1 / 55 && pr < dprCap) setPR(Math.min(dprCap, pr + .25));
}
function setPR(pr) { renderer.setPixelRatio(pr); if (composer) composer.setPixelRatio(pr); resize(); }
function animate(dur, step, done) {              // dur en s, step(t 0..1)
  return new Promise(res => {
    if (dur <= 0) { step(1); if (done) done(); res(); request(); return; }
    let t = 0;
    anims.add(dt => { t = Math.min(1, t + dt / dur); step(t); if (t >= 1) { if (done) done(); res(); return false; } return true; });
    request();
  });
}
const later = (s, f) => setTimeout(f, s * 1000);

// ---------------------------------------------------------------- caméra (cible, distance, inclinaison, rotation) + gestes
const cam = {tx: 0, tz: .4, dist: 16, pol: .62, az: 0};
const goal = {...cam};
let followName = null, userUntil = 0, mode = 'overview', camSpeed = 5.5, shakeAmp = 0;
function fitDist(radius) {
  const vf = THREE.MathUtils.degToRad(camera.fov), hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  return radius / Math.sin(Math.min(vf, hf) / 2);
}
// ma place à table : la caméra revient toujours de mon côté (az = 0 à un tour près), mon plateau perso devant moi
function homeAz() { const T = Math.PI * 2; return Math.round(cam.az / T) * T; }
function overviewGoal() {
  const portrait = camera.aspect < .9;
  Object.assign(goal, {tx: 0, tz: portrait ? 1.35 : 1.45, pol: portrait ? .52 : .6, az: homeAz(), dist: fitDist(portrait ? 6.6 : 7.05)});
}
function followGoal(p) {
  const v = pawnTarget(p);
  const portrait = camera.aspect < .9;
  Object.assign(goal, {tx: v.x, tz: v.z + (portrait ? .55 : .35), pol: portrait ? .62 : .74, az: homeAz(), dist: fitDist(portrait ? 2.05 : 3.1)});
}
function shake(a) { if (fac() > 0 && !reduced) { shakeAmp = Math.max(shakeAmp, a); request(); } }
function updateCamera(dt) {
  const k = 1 - Math.exp(-dt * camSpeed);
  let moving = false;
  for (const key of ['tx', 'tz', 'dist', 'pol', 'az']) {
    const d = goal[key] - cam[key];
    if (Math.abs(d) > (key === 'dist' ? .002 : .0004)) { cam[key] += d * k; moving = true; } else cam[key] = goal[key];
  }
  const s = Math.sin(cam.pol) * cam.dist;
  camera.position.set(cam.tx + s * Math.sin(cam.az), Math.cos(cam.pol) * cam.dist, cam.tz + s * Math.cos(cam.az));
  camera.lookAt(cam.tx, 0, cam.tz);
  if (shakeAmp > .0005) {
    const a = shakeAmp * cam.dist * .012;
    camera.position.x += (Math.random() - .5) * a; camera.position.y += (Math.random() - .5) * a; camera.position.z += (Math.random() - .5) * a;
    shakeAmp *= Math.exp(-dt * 9); moving = true;
  }
  return moving;
}
function setupGestures() {
  const pts = new Map();
  const groundPerPx = () => 2 * cam.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / canvas.clientHeight;
  const touch = () => { userUntil = performance.now() + 6000; mode = 'free'; camSpeed = 5.5; showRecenter(true); };
  const pan = (dx, dy) => {
    const g = groundPerPx(), c = Math.cos(goal.az), s = Math.sin(goal.az);
    const wx = -dx * g, wz = -dy * g / Math.max(.45, Math.cos(goal.pol));
    goal.tx = clamp(goal.tx + wx * c + wz * s, -9, 9); goal.tz = clamp(goal.tz - wx * s + wz * c, -9, 10);
  };
  canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY, b: e.button}); touch(); });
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

// ---------------------------------------------------------------- matières du plateau : rivière qui scintille, ombres de nuages
const NOISE = `
uniform float uTime; uniform float uNight; uniform float uCloud; varying vec3 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= .5; } return s; }`;
function patchBoardMat(mat, water) {
  mat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, {uTime: U_TIME, uNight: U_NIGHT, uCloud: U_CLOUD});
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>' + NOISE)
      .replace('#include <map_fragment>', `#include <map_fragment>
  float waterGlow = 0.;
  ${water ? `#ifdef USE_MAP
  float wm = 1. - smoothstep(.05, .14, distance(sampledDiffuseColor.rgb, vec3(.026, .33, .61)));
  vec2 q = vWP.xz * 5.5;
  float c1 = vn(q + vec2(uTime * .45, uTime * .25)), c2 = vn(q * 1.6 - vec2(uTime * .3, -uTime * .38));
  float caus = pow(clamp(1. - abs(c1 - c2), 0., 1.), 9.);
  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * (.88 + .3 * c1), wm);
  waterGlow = wm * caus;
  #endif` : ''}
  float cl = smoothstep(.52, .8, fbm(vWP.xz * .1 + uTime * vec2(.011, .004)));
  diffuseColor.rgb *= 1. - cl * .2 * uCloud;`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += waterGlow * vec3(.55, .85, 1.) * (.4 + uNight * .5);`);
  };
  mat.customProgramCacheKey = () => water ? 'boardW' : 'boardT';
  return mat;
}

// ---------------------------------------------------------------- décor : table, plateau en relief, fond de soirée
function woodTexture() {
  return canvasTex(1024, 1024, (g) => {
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
  });
}
let boardTop, tileMat;
const tileMesh = {};                               // index de case -> mesh en relief
function planarUV(geo) {                           // la texture du plateau, vue de dessus, sur n'importe quelle forme
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[2 * i] = p.getX(i) / BW + .5; uv[2 * i + 1] = .5 - p.getZ(i) / BW; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}
function buildScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color('#140b07');
  scene.fog = new THREE.Fog('#140b07', 24, 56);
  // lumière d'ambiance + reflets (studio virtuel), soleil couchant qui portera les ombres, contre-jour froid
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; pm.dispose();
  scene.environmentIntensity = .45;
  hemi = new THREE.HemisphereLight('#fff1dc', '#5a3a22', 1.0); scene.add(hemi);
  key = new THREE.DirectionalLight('#ffe2bd', 2.3);
  key.position.set(-5.5, 12, 7.5); key.target.position.set(0, 0, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(Q.shadow, Q.shadow);
  Object.assign(key.shadow.camera, {left: -11, right: 11, top: 11, bottom: -11, near: 2, far: 32});
  key.shadow.bias = -0.0005; key.shadow.normalBias = .02; key.shadow.radius = 4;
  scene.add(key, key.target);
  rim = new THREE.DirectionalLight('#9db4ff', .45); rim.position.set(6, 5, -9); scene.add(rim);
  evLight = new THREE.PointLight('#ff3b30', 0, 7, 2); evLight.position.set(0, 1, 0); scene.add(evLight);
  // table en bois
  const wood = woodTexture(); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(5, 5);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({map: wood, color: '#d8bea4', roughness: .62, metalness: 0}));
  table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
  // socle du plateau, arrondi, et dessus imprimé (rivière animée)
  const body = new THREE.Mesh(new RoundedBoxGeometry(BW + .08, BT, BW + .08, 3, .045), new THREE.MeshStandardMaterial({color: '#22170f', roughness: .45, metalness: .1}));
  body.position.y = BT / 2; body.castShadow = true; body.receiveShadow = true; scene.add(body);
  boardTop = patchBoardMat(new THREE.MeshStandardMaterial({color: '#7f9446', roughness: .82, metalness: 0}), true);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(BW, BW), boardTop);
  top.rotation.x = -Math.PI / 2; top.position.y = BT + .0008; top.receiveShadow = true; scene.add(top); B3.boardMesh = top;
  // la boîte, posée à côté du plateau
  const lidW = 230 * MM, lidH = 36 * MM;
  const side = n => texMat(`img/ui/tranche_${n}.webp`, {wait: '#5b8fc4', roughness: .55});
  const dark = new THREE.MeshStandardMaterial({color: '#20160f'});
  const lid = new THREE.Mesh(new THREE.BoxGeometry(lidW, lidH, lidW), [side('riviere'), side('cafe'), texMat('img/ui/boite_logo.webp', {wait: '#5b8fc4', roughness: .5}), dark, side('village'), side('collines')]);
  lid.position.set(BW / 2 + 4.4, lidH / 2, -BW / 2 - 3.6); lid.rotation.y = -.42; lid.castShadow = true; lid.receiveShadow = true; scene.add(lid);
  buildBokeh();
}
// les cases deviennent de vrais jetons en relief, découpés à la forme de la carte + bandeau + pastille
function buildTiles() {
  tileMat = patchBoardMat(new THREE.MeshStandardMaterial({color: '#e9dcbf', roughness: .62, metalness: 0}), false);
  for (const [k, v] of Object.entries(TILES)) {
    if (k[0] === '_') continue;
    const sh = new THREE.Shape(v.p.map(([x, y]) => new THREE.Vector2((x - 500) * U, -(y - 500) * U)));
    const geo = new THREE.ExtrudeGeometry(sh, {depth: TH, bevelEnabled: true, bevelThickness: BEV, bevelSize: .005, bevelSegments: 2, curveSegments: 4});
    geo.rotateX(-Math.PI / 2); geo.translate(0, BEV, 0);
    planarUV(geo); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, tileMat);
    m.position.y = TOP; m.castShadow = true; m.receiveShadow = true; scene.add(m);
    tileMesh[k] = m;
  }
}
// ---------------------------------------------------------------- le plateau en volume, façon maquette de train électrique :
// les toits rouges deviennent des maisons, les ronds verts des arbres qui ondulent, le chemin jaune une piste en relief.
const MMW = BW / 425;                               // 1 mm du vrai plateau, en unités 3D
const tP = (x, y) => [(x / 10 - 500) * U, (y / 10 - 500) * U];
const reliefParts = {};
function buildRelief() {
  if (!RELIEF) return;
  const pos = [], nor = [], colr = [];
  const roofCols = ['#c8673f', '#b95a37', '#d27a4c', '#a94f33', '#c06a49', '#b86343'].map(c => col3(c));
  const wall = col3('#efe2c8'), wallLow = col3('#b9a587'), gableC = col3('#e6d6b8');
  const tri = (a, b, c, ca, cb, cc) => {                         // un triangle à facettes nettes
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    for (const [p, q] of [[a, ca], [b, cb], [c, cc || cb]]) { pos.push(p[0], p[1], p[2]); nor.push(nx, ny, nz); colr.push(q.r, q.g, q.b); }
  };
  const quad = (a, b, c, d, ca, cb) => { tri(a, b, c, ca, ca, cb); tri(a, c, d, ca, cb, cb); };
  RELIEF.b.forEach((b, bi) => {
    const h = b[0] / 10 * MMW, y0 = TOP, y1 = TOP + h;
    let pts = []; for (let i = 1; i < b.length; i += 2) pts.push(tP(b[i], b[i + 1]));
    let area = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }
    if (area < 0) pts = pts.reverse();                          // sens trigonométrique (vu de dessus) : les murs regardent dehors
    const roof = roofCols[bi % roofCols.length].clone().multiplyScalar(.92 + jit(bi, 4) * .16);
    // murs (plus sombres en bas : petite occlusion ambiante peinte)
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length];
      quad([q[0], y0, q[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [q[0], y1, q[1]], wallLow, wall);
    }
    // petite maison rectangulaire : toit à deux pans ; sinon toit plat (îlots, immeubles)
    const A = Math.abs(area) / 2, rect = pts.length === 4 && A < (11 * MMW) * (11 * MMW);
    if (rect) {
      const e0 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]), e1 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
      const o = e0 >= e1 ? 0 : 1, P = k => pts[(k + o) % 4];        // P0-P1 et P2-P3 : les longs côtés
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], m0 = mid(P(3), P(0)), m1 = mid(P(1), P(2));
      const rise = Math.min(e0, e1) * .42, yr = y1 + rise;
      const v = (p, y) => [p[0], y, p[1]];
      quad(v(P(0), y1), v(P(1), y1), v(m1, yr), v(m0, yr), roof.clone().multiplyScalar(.86), roof);
      quad(v(P(2), y1), v(P(3), y1), v(m0, yr), v(m1, yr), roof.clone().multiplyScalar(1.05), roof.clone().multiplyScalar(1.12));
      tri(v(P(3), y1), v(P(0), y1), v(m0, yr), gableC, gableC, gableC);
      tri(v(P(1), y1), v(P(2), y1), v(m1, yr), gableC, gableC, gableC);
    } else {
      const flat = pts.map(p => new THREE.Vector2(p[0], p[1]));
      const tris = THREE.ShapeUtils.triangulateShape(flat, []);
      for (const [a, b2, c] of tris) tri([pts[a][0], y1, pts[a][1]], [pts[c][0], y1, pts[c][1]], [pts[b2][0], y1, pts[b2][1]], roof, roof, roof);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  // une face de toit plat qui regarderait vers le bas : on la retourne
  const P = g.attributes.position, N = g.attributes.normal;
  for (let i = 0; i < P.count; i += 3) if (N.getY(i) < -.5) {
    for (let k = 0; k < 3; k++) N.setXYZ(i + k, -N.getX(i + k), -N.getY(i + k), -N.getZ(i + k));
    const t = [P.getX(i + 1), P.getY(i + 1), P.getZ(i + 1)]; P.setXYZ(i + 1, P.getX(i + 2), P.getY(i + 2), P.getZ(i + 2)); P.setXYZ(i + 2, ...t);
  }
  // fenêtres peintes sur les murs (calculées dans le shader) ; la nuit, une sur deux s'allume
  const hm = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .78, metalness: 0});
  hm.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, {uNight: U_NIGHT, uMM: {value: MMW}, uTop: {value: TOP}});
    sh.vertexShader = 'varying vec3 vHP; varying vec3 vHN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHP = position; vHN = normal;');
    sh.fragmentShader = 'uniform float uNight, uMM, uTop; varying vec3 vHP; varying vec3 vHN;\nfloat hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n' +
      sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float isWall = 1. - step(.35, abs(vHN.y));
        vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
        float u = dot(vHP.xz, dirW) / (uMM * .95), v = (vHP.y - uTop) / uMM;
        vec2 cell = vec2(floor(u), floor(dot(vHP.xz, vec2(vHN.x, vHN.z)) / uMM * 3.));
        float win = isWall * step(.28, fract(u)) * step(fract(u), .72) * step(.42, v) * step(v, .9);
        float lit = step(.48, hh(cell + floor(vHP.y / uMM * .3)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .29, .36), win * .85);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`);
  };
  const houses = new THREE.Mesh(g, hm);
  houses.castShadow = true; houses.receiveShadow = true; scene.add(houses); reliefParts.houses = houses;

  // ---------------------------------------------------------------- arbres (2 maillages instanciés : feuillage + tronc), qui ondulent au vent
  const T = RELIEF.t, n = TIER === 0 ? Math.ceil(T.length / 1) : T.length;
  const crownG = new THREE.IcosahedronGeometry(1, TIER === 0 ? 0 : 1); crownG.scale(1, .82, 1);
  const trunkG = new THREE.CylinderGeometry(.2, .26, 1, 6, 1); trunkG.translate(0, .5, 0);
  const crownM = new THREE.MeshStandardMaterial({roughness: .72, metalness: 0, flatShading: TIER === 0});
  if (Q.ambient) crownM.onBeforeCompile = sh => {
    sh.uniforms.uTime = U_TIME;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 ip = instanceMatrix[3].xz; float sw = sin(uTime * 1.4 + ip.x * 2.3 + ip.y * 1.7) * .09 + sin(uTime * 2.3 + ip.x * 5.) * .04;
        transformed.x += sw * (position.y + .8); transformed.z += sw * .6 * (position.y + .8);
      #endif`);
  };
  const crowns = new THREE.InstancedMesh(crownG, crownM, n), trunks = new THREE.InstancedMesh(trunkG, new THREE.MeshStandardMaterial({color: '#6b4a2e', roughness: .9}), n);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const [x, y, r, hex] = T[i], [wx, wz] = tP(x, y), R = r / 10 * U * 1.18 * (.9 + jit(i, 11) * .25);
    const th = R * (.9 + jit(i, 12) * .5);                       // hauteur du tronc
    e.set(0, jit(i, 13) * 6.28, 0); q.setFromEuler(e);
    m.compose(new THREE.Vector3(wx, TOP + th + R * .62, wz), q, new THREE.Vector3(R, R * (.95 + jit(i, 14) * .3), R)); crowns.setMatrixAt(i, m);
    m.compose(new THREE.Vector3(wx, TOP, wz), q, new THREE.Vector3(R * .55, th + R * .3, R * .55)); trunks.setMatrixAt(i, m);
    c.set('#' + hex); const hsl = {}; c.getHSL(hsl);
    c.setHSL(hsl.h + (jit(i, 15) - .5) * .06, Math.min(1, hsl.s * .92), Math.min(.42, hsl.l * (.86 + jit(i, 16) * .3)));
    crowns.setColorAt(i, c);
  }
  for (const im of [crowns, trunks]) { im.castShadow = true; im.receiveShadow = true; im.instanceMatrix.needsUpdate = true; scene.add(im); }
  crowns.instanceColor.needsUpdate = true; reliefParts.trees = crowns;

  // ---------------------------------------------------------------- le chemin jaune : une piste légèrement en relief (les flèches restent gravées)
  const RH = .55 * MMW;
  const roadGeos = [];
  for (const poly of RELIEF.r) {
    const ring = a => { const v = []; for (let i = 0; i < a.length; i += 2) { const [x, z] = tP(a[i], a[i + 1]); v.push(new THREE.Vector2(x, -z)); } return v; };
    const sh = new THREE.Shape(ring(poly[0])); for (let k = 1; k < poly.length; k++) sh.holes.push(new THREE.Path(ring(poly[k])));
    const geo = new THREE.ExtrudeGeometry(sh, {depth: RH * .4, bevelEnabled: true, bevelThickness: RH * .3, bevelSize: RH * .5, bevelSegments: 1, curveSegments: 2});
    geo.rotateX(-Math.PI / 2); geo.translate(0, RH * .3, 0); roadGeos.push(geo);
  }
  if (roadGeos.length) {
    const rg = mergeGeos(roadGeos); planarUV(rg); rg.computeVertexNormals();
    const road = new THREE.Mesh(rg, tileMat); road.position.y = TOP - RH * .25; road.receiveShadow = true; road.castShadow = true; scene.add(road); reliefParts.road = road;
  }
}
function mergeGeos(list) {                         // fusion simple (positions + normales), sans dépendre des « addons »
  let n = 0; for (const g of list) n += (g.index ? g.index.count : g.attributes.position.count);
  const pos = new Float32Array(n * 3); let o = 0;
  for (const g0 of list) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position.array; pos.set(p, o); o += p.length; }
  const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); return out;
}
function setBoardTexture(t) {
  boardTex = t;
  for (const m of [boardTop, tileMat]) { m.map = t; m.color.set('#ffffff'); m.needsUpdate = true; }
  request();
}
// fond de soirée : guirlandes floues au loin
const bokeh = [];
function buildBokeh() {
  const cols = ['#ffb347', '#ff7aa2', '#ffd27a', '#7fd6ff', '#ff9a5a', '#ffe8b0', '#b892ff'];
  for (let i = 0; i < (TIER === 2 ? 34 : 22); i++) {
    const a = (i / 34) * Math.PI * 2 + jit(i, 1) * .5, r = 26 + jit(i, 2) * 12;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({map: softTex(), color: cols[i % cols.length], transparent: true, opacity: .5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false}));
    s.position.set(Math.cos(a) * r, 2 + jit(i, 3) * 9, Math.sin(a) * r); const sz = 1.6 + jit(i, 4) * 3.2; s.scale.set(sz, sz, 1);
    s.userData = {ph: jit(i, 5) * 6.28, sp: .4 + jit(i, 6) * .9, base: .35 + jit(i, 7) * .4};
    scene.add(s); bokeh.push(s);
  }
}

// ---------------------------------------------------------------- néons des bars, lumières du village
const signs = [];
function neonTex(text, col, w = 512, h = 160, size = 86) {
  return canvasTex(w, h, (g) => {
    g.fillStyle = 'rgba(14,8,6,.72)'; const r = 26; g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, r); g.fill();
    g.lineWidth = 5; g.strokeStyle = col; g.shadowColor = col; g.shadowBlur = 18; g.stroke();
    g.font = `400 ${size}px "Titan One", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const [blur, a] of [[28, .9], [12, 1], [0, 1]]) { g.shadowBlur = blur; g.fillStyle = blur ? col : '#fff8ee'; g.globalAlpha = a; g.fillText(text, w / 2, h / 2 + 6); }
  });
}
function buildSigns() {
  const list = [[37, 'DYONISOS', '#ff4fb4'], [60, "SARO'S", '#ff9a3c'], [61, "O'SAM", '#39e6d0'], [59, 'CHEZ MAURY', '#ffd34a', 1.5], ['hosp', 'HÔPITAL', '#ff4b4b'], ['comico', 'COMICO', '#5aa8ff']];
  for (const [c, txt, col, big] of list) {
    const at = c === 'hosp' ? BOARD.hosp : c === 'comico' ? BOARD.comico : BOARD.pos[c];
    if (!at) continue;
    const mat = new THREE.SpriteMaterial({map: neonTex(txt, col, big ? 640 : 512, 160, big ? 84 : 80), transparent: true, depthWrite: false, toneMapped: false, fog: false});
    const s = new THREE.Sprite(mat); const w = (big ? .95 : .66) * (big ? 1 : 1);
    s.scale.set(w, w * 160 / (big ? 640 : 512), 1);
    s.position.copy(bw(at[0], at[1] - (big ? 30 : 22), TOP + (big ? .42 : .34)));
    s.renderOrder = 4; s.userData = {base: s.position.y, ph: jit(signs.length, 8) * 6, col: col3(col), big: !!big};
    scene.add(s); signs.push(s);
  }
}
let townLights = null;
function buildTownLights() {
  const L = TILES._lights || []; if (!L.length) return;
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(L.length * 3), ph = new Float32Array(L.length), col = new Float32Array(L.length * 3);
  const pal = [[1, .7, .32], [1, .58, .22], [1, .8, .48], [.95, .5, .2]];
  L.forEach(([x, y], i) => { const v = bw(x, y, TOP + .02); pos.set([v.x, v.y, v.z], i * 3); ph[i] = jit(i, 30) * 6.28; col.set(pal[i % 4], i * 3); });
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('ph', new THREE.BufferAttribute(ph, 1)); geo.setAttribute('pcol', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: {uTime: U_TIME, uNight: U_NIGHT, uScale: {value: 600}, map: {value: softTex()}},
    vertexShader: `attribute float ph; attribute vec3 pcol; uniform float uTime, uNight, uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        float on = smoothstep(.25 + fract(ph * 3.1) * .45, .4 + fract(ph * 3.1) * .45, uNight);
        float fl = .85 + .15 * sin(uTime * (1.5 + fract(ph * 7.) * 2.) + ph * 9.);
        vA = on * fl; vC = pcol * 2.3; gl_PointSize = uScale * .06 / -mv.z; }`,
    fragmentShader: `uniform sampler2D map; varying vec3 vC; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  townLights = new THREE.Points(geo, mat); townLights.frustumCulled = false; townLights.renderOrder = 3; scene.add(townLights);
}

// ---------------------------------------------------------------- la soirée qui avance : du soleil couchant à la nuit
const PH = [   // jour (fin d'après-midi) -> coucher de soleil -> nuit
  {key: col3('#ffe6c4'), ki: 2.35, kp: [-5.5, 12, 7.5], sky: col3('#fff1dc'), gnd: col3('#5a3a22'), hi: 1.0, env: .45, rim: .45, bg: col3('#170d08'), exp: 1.0},
  {key: col3('#ffa860'), ki: 2.15, kp: [-9, 6.5, 4], sky: col3('#ffcf9e'), gnd: col3('#4a2416'), hi: .85, env: .38, rim: .7, bg: col3('#1c0b0a'), exp: 1.0},
  {key: col3('#86a0ff'), ki: .62, kp: [6.5, 13, 5], sky: col3('#4f5ca8'), gnd: col3('#120c1c'), hi: .36, env: .1, rim: 1.1, bg: col3('#06060d'), exp: .92}];
let nightGoal = 0;
const _c = new THREE.Color();
function applyNight(n) {
  U_NIGHT.value = n; U_CLOUD.value = 1 - .8 * n;
  const [A, B, t] = n < .5 ? [PH[0], PH[1], n * 2] : [PH[1], PH[2], (n - .5) * 2];
  key.color.lerpColors(A.key, B.key, t); key.intensity = lerp(A.ki, B.ki, t);
  key.position.set(lerp(A.kp[0], B.kp[0], t), lerp(A.kp[1], B.kp[1], t), lerp(A.kp[2], B.kp[2], t));
  hemi.color.lerpColors(A.sky, B.sky, t); hemi.groundColor.lerpColors(A.gnd, B.gnd, t); hemi.intensity = lerp(A.hi, B.hi, t);
  rim.intensity = lerp(A.rim, B.rim, t);
  scene.environmentIntensity = lerp(A.env, B.env, t);
  renderer.toneMappingExposure = lerp(A.exp, B.exp, t);
  scene.background.lerpColors(A.bg, B.bg, t); scene.fog.color.copy(scene.background);
  for (const s of signs) s.userData.glow = lerp(1.05, 2.8, smooth(.35, 1, n));
  if (grade) grade.uniforms.uNight.value = n;
}
function setNight(target) {
  target = clamp(target, 0, .92);
  if (Math.abs(target - nightGoal) < .01) return;
  const from = U_NIGHT.value; nightGoal = target;
  if (fac() === 0 || reduced) { applyNight(target); return; }
  animate(3.5, t => applyNight(lerp(from, target, easeInOut(t))));
}

// ---------------------------------------------------------------- particules : étincelles (additif), fumée (normal), confettis
class Sparks {
  constructor(n, additive) {
    this.n = n; this.add = additive;
    this.pos = new Float32Array(n * 3); this.col = new Float32Array(n * 3); this.size = new Float32Array(n); this.alpha = new Float32Array(n);
    this.vel = new Float32Array(n * 3); this.life = new Float32Array(n); this.max = new Float32Array(n); this.s0 = new Float32Array(n); this.s1 = new Float32Array(n);
    this.grav = new Float32Array(n); this.drag = new Float32Array(n); this.a0 = new Float32Array(n);
    this.geo = new THREE.BufferGeometry();
    for (const [k, a, s] of [['position', this.pos, 3], ['pcol', this.col, 3], ['psize', this.size, 1], ['palpha', this.alpha, 1]]) { const at = new THREE.BufferAttribute(a, s); at.setUsage(THREE.DynamicDrawUsage); this.geo.setAttribute(k, at); }
    this.mat = new THREE.ShaderMaterial({
      uniforms: {uScale: {value: 600}, map: {value: softTex()}},
      vertexShader: `attribute vec3 pcol; attribute float psize; attribute float palpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = psize * uScale / -mv.z; vC = pcol; vA = palpha; }`,
      fragmentShader: `uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(this.geo, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 6;
    this.alive = 0; this.cursor = 0;
  }
  emit(o) {
    const n = o.n || 10, c = col3(o.color || '#ffd34a'), hdr = o.hdr || 1;
    for (let k = 0; k < n; k++) {
      let i = -1; for (let j = 0; j < this.n; j++) { const q = (this.cursor + j) % this.n; if (this.life[q] <= 0) { i = q; break; } }
      if (i < 0) i = this.cursor; this.cursor = (i + 1) % this.n;
      const sp = (o.speed || 1) * (.4 + Math.random() * .8), th = Math.random() * Math.PI * 2, up = o.up == null ? .6 : o.up;
      const dirY = up + (Math.random() - .5) * (o.spreadY || .8);
      this.pos.set([o.at.x + (Math.random() - .5) * (o.r || .05), o.at.y + (Math.random() - .5) * (o.r || .05) * .4, o.at.z + (Math.random() - .5) * (o.r || .05)], i * 3);
      this.vel.set([Math.cos(th) * sp * (o.flat || 1), dirY * sp * (o.vy || 1), Math.sin(th) * sp * (o.flat || 1)], i * 3);
      const cc = o.palette ? col3(o.palette[k % o.palette.length]) : c;
      this.col.set([cc.r * hdr, cc.g * hdr, cc.b * hdr], i * 3);
      this.max[i] = this.life[i] = (o.life || .9) * (.7 + Math.random() * .6);
      this.s0[i] = (o.size || .08) * (.7 + Math.random() * .6); this.s1[i] = o.size1 != null ? o.size1 * this.s0[i] / (o.size || .08) : this.s0[i] * .2;
      this.grav[i] = o.grav == null ? -2 : o.grav; this.drag[i] = o.drag || 1.6; this.a0[i] = o.alpha || 1;
    }
    this.alive = 1; request();
  }
  update(dt) {
    if (!this.alive) return false;
    let any = 0;
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) { if (this.alpha[i]) this.alpha[i] = 0; continue; }
      any = 1; this.life[i] -= dt; const t = 1 - Math.max(0, this.life[i]) / this.max[i];
      const d = Math.exp(-this.drag[i] * dt);
      this.vel[i * 3] *= d; this.vel[i * 3 + 2] *= d; this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * d + this.grav[i] * dt;
      for (let a = 0; a < 3; a++) this.pos[i * 3 + a] += this.vel[i * 3 + a] * dt;
      if (this.pos[i * 3 + 1] < TOP) { this.pos[i * 3 + 1] = TOP; this.vel[i * 3 + 1] *= -.3; }
      this.size[i] = lerp(this.s0[i], this.s1[i], t); this.alpha[i] = this.a0[i] * (t < .1 ? t / .1 : 1 - smooth(.55, 1, t));
    }
    for (const k of ['position', 'psize', 'palpha', 'pcol']) this.geo.attributes[k].needsUpdate = true;
    this.alive = any; return !!any;
  }
}
class Confetti {
  constructor(n) {
    this.n = n; this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(.075, .042), new THREE.MeshStandardMaterial({side: THREE.DoubleSide, roughness: .45, metalness: .25}), n);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false; this.mesh.count = n;
    this.p = []; for (let i = 0; i < n; i++) { this.p.push({life: 0, pos: new THREE.Vector3(), vel: new THREE.Vector3(), ax: new THREE.Vector3(1, 0, 0), ang: 0, spin: 0}); this.mesh.setColorAt(i, col3('#fff')); }
    this.m4 = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.zero = new THREE.Vector3(0, 0, 0); this.one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < n; i++) { this.m4.compose(this.zero, this.q, new THREE.Vector3(0, 0, 0)); this.mesh.setMatrixAt(i, this.m4); }
    this.alive = 0; this.cur = 0;
  }
  burst(at, n, pal, power = 1) {
    for (let k = 0; k < n; k++) {
      const i = this.cur; this.cur = (this.cur + 1) % this.n; const p = this.p[i];
      p.life = 2.2 + Math.random() * 1.2; p.pos.copy(at);
      const th = Math.random() * Math.PI * 2, s = (1 + Math.random() * 1.8) * power;
      p.vel.set(Math.cos(th) * s * .55, (2.6 + Math.random() * 2.2) * power, Math.sin(th) * s * .55);
      p.ax.set(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(); p.ang = Math.random() * 6; p.spin = 6 + Math.random() * 10;
      this.mesh.setColorAt(i, col3(pal[k % pal.length]));
    }
    this.mesh.instanceColor.needsUpdate = true; this.alive = 1; request();
  }
  update(dt) {
    if (!this.alive) return false;
    let any = 0;
    for (let i = 0; i < this.n; i++) {
      const p = this.p[i]; if (p.life <= 0) continue;
      any = 1; p.life -= dt;
      p.vel.y -= 4.2 * dt; p.vel.multiplyScalar(Math.exp(-1.9 * dt)); p.vel.y = Math.max(p.vel.y, -.55);
      p.pos.addScaledVector(p.vel, dt); p.pos.x += Math.sin(p.ang * .7) * dt * .25;
      if (p.pos.y < TOP + .005) { p.pos.y = TOP + .005; p.vel.set(0, 0, 0); p.spin *= .9; }
      p.ang += p.spin * dt; this.q.setFromAxisAngle(p.ax, p.ang);
      const s = p.life < .5 ? Math.max(0, p.life / .5) : 1;
      this.m4.compose(p.pos, this.q, this.one.clone().multiplyScalar(s)); this.mesh.setMatrixAt(i, this.m4);
      if (p.life <= 0) { this.m4.compose(this.zero, this.q, new THREE.Vector3(0, 0, 0)); this.mesh.setMatrixAt(i, this.m4); }
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.alive = any; return !!any;
  }
}
const fx = {glow: null, puff: null, conf: null, update(dt) { let b = false; for (const s of [this.glow, this.puff, this.conf]) if (s && s.update(dt)) b = true; return b; }};
const PAL_PARTY = ['#ffcf3a', '#ff5a7a', '#4fd1ff', '#7cf08a', '#ffffff', '#c58bff', '#ff8a3a'];

// ---------------------------------------------------------------- pions, avatars, faisceau du joueur actif
const pawns = {};
let hopI = 0, hopAt = 0;            // les sauts d'un même déplacement montent la gamme
function pawnGeometry() {
  const pts = [[0, 0], [.27, 0], [.29, .03], [.27, .075], [.2, .1], [.15, .2], [.12, .32], [.105, .4], [.16, .43], [.165, .46], [.11, .48], [.13, .52], [.165, .58], [.17, .64], [.15, .7], [.1, .75], [0, .77]];
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r * .86, y)), 40);
}
function avatarTexture(name) {
  const c = document.createElement('canvas'); c.width = c.height = 192; const g = c.getContext('2d');
  const col = opt.colors[name];
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const draw = img => {
    g.clearRect(0, 0, 192, 192);
    const gr = g.createRadialGradient(96, 96, 60, 96, 96, 96); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(96, 96, 96, 0, 7); g.fill();
    g.fillStyle = col; g.beginPath(); g.arc(96, 96, 74, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(96, 96, 62, 0, 7); g.clip();
    if (img) g.drawImage(img, 34, 34, 124, 124); else { g.fillStyle = '#fff'; g.fillRect(0, 0, 192, 192); g.fillStyle = col; g.font = '900 76px sans-serif'; g.textAlign = 'center'; g.fillText(name[0], 96, 122); }
    g.restore(); g.lineWidth = 6; g.strokeStyle = '#fff'; g.beginPath(); g.arc(96, 96, 71, 0, 7); g.stroke();
    t.needsUpdate = true; request();
  };
  draw(null);
  if (opt.photos && opt.photos[name]) { const i = new Image(); i.onload = () => draw(i); i.src = opt.photos[name]; }
  return t;
}
let beam, beamMat, ringMat, ring, beacon;
function makePawns() {
  const geo = pawnGeometry();
  NAMES.forEach((n, i) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({color: opt.pawnColors[n] || opt.colors[n], roughness: .3, metalness: 0, clearcoat: 1, clearcoatRoughness: .18, sheen: .4, sheenColor: col3('#ffffff')}));
    body.castShadow = true; g.add(body);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: avatarTexture(n), depthWrite: false}));
    sp.scale.set(.52, .52, 1); sp.position.y = 1.1; sp.renderOrder = 5; g.add(sp);
    const mau = new THREE.Mesh(chipGeo, chipMats); mau.scale.setScalar(.62); mau.position.set(.3, 1.52, 0); mau.rotation.set(.9, 0, .3); mau.visible = false; mau.castShadow = true; g.add(mau);
    g.position.copy(bw(728, 768, TOP + TT)); scene.add(g);
    pawns[n] = {g, body, sp, mau, at: g.position.clone(), key: null, i, sq: 0, sqv: 0};
  });
  // faisceau lumineux sur le joueur dont c'est le tour + anneau qui pulse
  beamMat = new THREE.ShaderMaterial({
    uniforms: {uCol: {value: col3('#ffffff')}, uTime: U_TIME, uA: {value: 0}},
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uTime; uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.6); float fall = pow(clamp(1. - vUv.y, 0., 1.), 1.7);
        float stripes = .75 + .25 * sin(vUv.x * 40. + uTime * 2.5 - vUv.y * 8.);
        float a = (.18 + .55 * edge) * fall * stripes * uA; gl_FragColor = vec4(uCol * 1.6, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  beam = new THREE.Mesh(new THREE.CylinderGeometry(.27, .34, 2.4, 32, 1, true), beamMat); beam.position.y = TOP + 1.2; beam.renderOrder = 7; beam.visible = false; scene.add(beam);
  ringMat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .9, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false});
  ring = new THREE.Mesh(new THREE.RingGeometry(.3, .38, 48), ringMat); ring.rotation.x = -Math.PI / 2; ring.visible = false; ring.renderOrder = 6; scene.add(ring);
  // balise sur la case d'arrivée annoncée par le dé
  beacon = new THREE.Group(); beacon.visible = false; scene.add(beacon);
  const bmat = new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .95, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false});
  const chev = new THREE.Mesh(new THREE.ConeGeometry(.09, .16, 4), bmat); chev.rotation.x = Math.PI; chev.position.y = .38; beacon.add(chev);
  const bring = new THREE.Mesh(new THREE.RingGeometry(.2, .24, 40), bmat); bring.rotation.x = -Math.PI / 2; bring.position.y = .003; beacon.add(bring);
  beacon.userData = {mat: bmat, chev, bring, name: null, until: 0};
}
let lastS = null;
function spotKey(p) { return p.hosp ? 'h' : p.jail ? 'j' : p.rank ? 'end' : p.pos; }
function tileTop() { return TOP + TT; }
function pawnTarget(p) {
  const S = lastS; const key = spotKey(p);
  const base = key === 'h' ? BOARD.hosp : key === 'j' ? BOARD.comico : key === 'end' ? BOARD.pos[59] : BOARD.pos[key];
  const same = S ? S.players.filter(q => spotKey(q) === key) : [p];
  const k = same.indexOf(p), n = same.length;
  let ox = 0, oy = 8;
  if (n > 1) { const a = (k / n) * Math.PI * 2 - Math.PI / 4, r = key === 'end' ? 24 : 17; ox = Math.cos(a) * r; oy = Math.sin(a) * r; }
  return bw(base[0] + ox, base[1] + oy, tileTop());
}
function tileKey(p) { const k = spotKey(p); return k === 'h' ? 'hosp' : k === 'j' ? 'comico' : k === 'end' ? '59' : String(k); }
function pressTile(k, colr) {                     // la case s'enfonce et s'illumine quand on s'y pose
  const m = tileMesh[k]; if (!m || fac() === 0) return;
  let t = 0; const id = {};
  m.userData.press = id;
  anims.add(dt => { if (m.userData.press !== id) return false; t += dt; m.position.y = TOP - .014 * Math.exp(-t * 7) * Math.cos(t * 26); if (t > .7) { m.position.y = TOP; return false; } return true; });
  const v = BOARD.pos[k] ? bw(BOARD.pos[k][0], BOARD.pos[k][1], tileTop() + .01) : null;
  if (v) { flashRing(v, colr, .55); fx.puff.emit({at: v, n: 7, color: '#e9dcbf', size: .07, size1: .16, speed: .7, up: .15, flat: 1.4, grav: .2, life: .5, alpha: .5}); }
}
const rings = [];
function flashRing(at, colr, r = .6, dur = .55) {
  const m = new THREE.Mesh(new THREE.RingGeometry(.7, 1, 48), new THREE.MeshBasicMaterial({color: col3(colr).multiplyScalar(2), transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}));
  m.rotation.x = -Math.PI / 2; m.position.copy(at); m.renderOrder = 6; scene.add(m);
  animate(dur, t => { const s = lerp(.15, r, easeOut(t)); m.scale.set(s, s, s); m.material.opacity = 1 - t; }, () => { scene.remove(m); m.geometry.dispose(); m.material.dispose(); });
}
function movePawn(p, hop) {
  const P = pawns[p.n]; const to = pawnTarget(p); const key = spotKey(p);
  if (P.at.distanceTo(to) < .001) return;
  const from = P.g.position.clone(); P.at = to.clone();
  const far = from.distanceTo(to), k = fac();
  const dur = k === 0 ? 0 : hop ? .3 * Math.max(.35, k) : far > 2.2 ? .9 * Math.max(.4, k) : .4 * Math.max(.4, k);
  const h = hop ? .5 : far > 2.2 ? 1.8 : .15;
  P.key = key; if (P.anim) anims.delete(P.anim);
  const colr = opt.colors[p.n], tk = tileKey(p);
  const step = t => {
    const e = hop ? easeInOut(t) : easeOut(t);
    P.g.position.lerpVectors(from, to, e); P.g.position.y = to.y + (from.y - to.y) * (1 - e) + Math.sin(Math.PI * t) * h;
    // étirement en l'air, écrasement à l'atterrissage
    const air = Math.sin(Math.PI * t), sq = hop || far > 2.2 ? 1 + air * .14 - (t < .12 ? (1 - t / .12) * .12 : 0) : 1;
    P.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    if (far > 2.2) P.g.rotation.y = t * Math.PI * 2;
  };
  const land = () => {
    P.g.rotation.y = 0; P.sqv = -4.5;                 // rebond élastique
    if (k > 0) { pressTile(tk, colr); if (far > 2.2) shake(.6); }
    const snd = window.SND; if (snd && k > 0) { if (hop) { const n = performance.now(); if (n - hopAt > 900) hopI = 0; hopAt = n; snd.hop(hopI++); } else if (far > 2.2) snd.land(); }
  };
  if (dur <= 0) { step(1); P.anim = null; P.body.scale.set(1, 1, 1); request(); return; }
  let t = 0;
  if (Q.ambient && (hop || far > 2.2)) {           // traînée lumineuse
    P.trail = true;
  }
  P.anim = dt => { t = Math.min(1, t + dt / dur); step(t);
    if (P.trail && Math.random() < .7) fx.glow.emit({at: P.g.position.clone().setY(P.g.position.y + .25), n: 1, color: colr, hdr: 1.6, size: .09, size1: .01, speed: .05, grav: 0, life: .45, alpha: .8});
    if (t >= 1) { P.anim = null; P.trail = false; land(); return false; } return true; };
  anims.add(P.anim); request();
}

// ---------------------------------------------------------------- jetons (marqueurs) et cubes
let chipGeo, chipMats;
function makeChipAssets() {
  chipGeo = new THREE.CylinderGeometry(CHIP_R, CHIP_R, CHIP_T, 48);
  const sideT = canvasTex(256, 16, (sg) => { for (let i = 0; i < 16; i++) { sg.fillStyle = i % 2 ? '#f5ead2' : '#c8372b'; sg.fillRect(i * 16, 0, 16, 16); } });
  chipMats = [new THREE.MeshPhysicalMaterial({map: sideT, roughness: .35, clearcoat: .8}),
    texMat('img/ui/marker_pleine.webp', {Kind: THREE.MeshPhysicalMaterial, wait: '#d94a3a', roughness: .4, clearcoat: .8, clearcoatRoughness: .2}),
    texMat('img/ui/marker_vide.webp', {Kind: THREE.MeshPhysicalMaterial, wait: '#d94a3a', roughness: .4, clearcoat: .8, clearcoatRoughness: .2})];
}
function chip(face = 'pleine') {
  const m = new THREE.Mesh(chipGeo, chipMats); m.castShadow = true;
  if (face === 'vide') m.rotation.x = Math.PI;
  return m;
}
let cubeGeoShared = null, cubeMat = null;
const cubeGeo = () => cubeGeoShared || (cubeGeoShared = new RoundedBoxGeometry(CUBE, CUBE, CUBE, 2, CUBE * .16));
const CUBE_COL = {y: new THREE.Color('#ffc21a'), o: new THREE.Color('#ff7a12')};
const cubeMaterial = () => cubeMat || (cubeMat = new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, emissive: '#3a1a00', emissiveIntensity: .35, sheen: .6, sheenColor: col3('#fff0b0')}));

// ---------------------------------------------------------------- cartes avec épaisseur
const cardMats = new Map();
const cardMat = ref => { if (!cardMats.has(ref)) cardMats.set(ref, texMat(cardUrl(ref), {alphaTest: .4, hide: true, roughness: .55})); return cardMats.get(ref); };
let cardGeo, cardBodyGeo, cardEdgeMat;
function flatCard(ref, back) {
  if (!cardGeo) { cardGeo = new THREE.PlaneGeometry(CW, CH); cardBodyGeo = new RoundedBoxGeometry(CW * .985, CT, CH * .985, 2, .02); cardEdgeMat = new THREE.MeshStandardMaterial({color: '#f4ecdc', roughness: .7}); }
  const g = new THREE.Group();
  const b = new THREE.Mesh(cardBodyGeo, cardEdgeMat); b.position.y = CT / 2; b.castShadow = true; b.receiveShadow = true; g.add(b);
  const f = new THREE.Mesh(cardGeo, cardMat(ref)); f.rotation.x = -Math.PI / 2; f.position.y = CT + .0008; f.receiveShadow = true; g.add(f);
  if (back) { const bb = new THREE.Mesh(cardGeo, cardMat(back)); bb.rotation.x = Math.PI / 2; bb.rotation.z = Math.PI; bb.position.y = -.0008; g.add(bb); }
  g.userData.ref = ref; return g;
}
function popIn(o, delay = 0) {                     // apparition avec rebond
  if (fac() === 0) return;
  const y = o.position.y; o.scale.setScalar(.001);
  later(delay, () => animate(.45, t => { o.scale.setScalar(Math.max(.001, easeBack(t))); o.position.y = y + (1 - easeOut(t)) * .35; }));
}

// ---------------------------------------------------------------- plateaux perso devant chaque joueur
const plates = {};
function seatOrder(me, order) { const o = order && order.length === 4 ? order : NAMES; const i = Math.max(0, o.indexOf(me)); return [0, 1, 2, 3].map(k => o[(i + k) % 4]); }
const SEATS = [{x: 0, z: BW / 2 + .6 + PL_H / 2, r: 0}, {x: -(BW / 2 + 2.45 + PL_H / 2), z: 0, r: -Math.PI / 2}, {x: 0, z: -(BW / 2 + .6 + PL_H / 2), r: Math.PI}, {x: BW / 2 + .65 + PL_H / 2, z: 0, r: Math.PI / 2}];
const local = (fx_, fy, y = 0) => new THREE.Vector3((fx_ - .5) * PL_W, PL_T + y, (fy - .5) * PL_H);
function makePlates(me, order) {
  for (const k in plates) { scene.remove(plates[k].g); delete plates[k]; }
  seatOrder(me, order).forEach((n, i) => {
    const s = SEATS[i], g = new THREE.Group();
    g.position.set(s.x, 0, s.z); g.rotation.y = s.r; scene.add(g);
    const pc = col3(opt.colors[n]).multiplyScalar(.55);
    const body = new THREE.Mesh(new RoundedBoxGeometry(PL_W * .985, PL_T, PL_H * .975, 3, .06), new THREE.MeshPhysicalMaterial({color: pc, roughness: .4, clearcoat: .6}));
    body.position.y = PL_T / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(PL_W, PL_H), texMat(`img/ui/pb_${n.toLowerCase()}.webp`, {alphaTest: .3, wait: '#efe2c6', roughness: .7}));
    paper.rotation.x = -Math.PI / 2; paper.position.y = PL_T + .001; paper.receiveShadow = true; g.add(paper);
    const cubes = new THREE.InstancedMesh(cubeGeo(), cubeMaterial(), 70);
    cubes.castShadow = true; cubes.receiveShadow = true; cubes.count = 0; g.add(cubes);
    plates[n] = {g, cubes, shown: {y: 0, o: 0}, chips: new THREE.Group(), cards: new THREE.Group(), sig: '', items: []};
    g.add(plates[n].chips, plates[n].cards);
  });
}
function layoutCubes(n, nOrange, nYellow, animateNew) {
  const P = plates[n]; const total = Math.min(70, nOrange + nYellow);
  const c0 = local(.421, .389), cols = 7, rows = 3, pitch = CUBE * 1.32, m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const prev = P.cubes.count;
  for (let i = 0; i < total; i++) {
    const layer = Math.floor(i / (cols * rows)), j = i % (cols * rows), cx = j % cols, cz = Math.floor(j / cols);
    const x = c0.x + (cx - (cols - 1) / 2) * pitch + (jit(i, 1) - .5) * .05, z = c0.z + (cz - (rows - 1) / 2) * pitch + (jit(i, 2) - .5) * .05;
    e.set(0, (jit(i, 3) - .5) * .7, 0); q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, PL_T + .004 + CUBE / 2 + layer * CUBE, z), q, new THREE.Vector3(1, 1, 1));
    P.cubes.setMatrixAt(i, m); P.cubes.setColorAt(i, i < nOrange ? CUBE_COL.o : CUBE_COL.y);
  }
  P.cubes.count = total; P.cubes.instanceMatrix.needsUpdate = true; if (P.cubes.instanceColor) P.cubes.instanceColor.needsUpdate = true;
  if (animateNew && total > prev && fac() > 0) {                 // les nouveaux cubes tombent dans la caisse, en rebondissant
    const base = []; for (let i = prev; i < total; i++) { P.cubes.getMatrixAt(i, m); base.push(m.clone()); }
    animate(.75, t => {
      for (let i = prev; i < total; i++) {
        const b = base[i - prev].clone(), tt = clamp(t * 1.5 - (i - prev) * .07, 0, 1);
        const lift = (1 - easeBack(tt)) * 1.4 * (tt < 1 ? 1 : 0); b.elements[13] += Math.max(-.02, lift); P.cubes.setMatrixAt(i, b);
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
  if (sig === P.sig) return;
  const before = P.sigObj || {bars: [], items: [], sec: [], mission: null, deliv: 0, stays: 0};
  P.sig = sig; P.sigObj = {bars: [...p.bars], items: [...items], sec: [...sec], mission: p.mission, deliv: p.deliv || 0, stays: p.stays || 0};
  P.chips.clear(); P.cards.clear();
  const put = (o, v) => { o.position.copy(v); return o; };
  BAR_ORDER.forEach((b, i) => { if (p.bars.includes(b)) { const c = put(chip('pleine'), local([.468, .609, .751, .892][i], .133, .004 + CHIP_T / 2)); P.chips.add(c); if (!before.bars.includes(b)) popIn(c, .15); } });
  for (let i = 0; i < (p.deliv || 0); i++) { const c = put(chip('pleine'), local(.69 + (jit(i, 4) - .5) * .01, .389, .004 + CHIP_T * (i + .5))); P.chips.add(c); if (i >= before.deliv) popIn(c, .1); }
  for (let i = 0; i < (p.stays || 0); i++) { const c = put(chip('vide'), local(.89 + (jit(i, 5) - .5) * .01, .389, .004 + CHIP_T * (i + .5))); P.chips.add(c); if (i >= before.stays) popIn(c, .1); }
  if (p.maurice) { const c = chip('vide'); c.position.copy(local(.16, .2, .004 + CHIP_T / 2)); P.chips.add(c); }
  items.slice(0, 2).forEach((it, i) => { const c = flatCard(OBJ[it]); c.position.copy(local(i ? .374 : .147, .745, .002)); P.cards.add(c); if (!before.items.includes(it)) popIn(c, .2); });
  sec.forEach((it, i) => { const c = flatCard(OBJ[it]); c.position.copy(local(.613 + i * .012, .745 - i * .02, .002 + i * (CT + .002))); P.cards.add(c); if (!before.sec.includes(it)) popIn(c, .2); });
  if (p.mission && MISS[p.mission]) { const c = flatCard(MISS[p.mission]); c.position.copy(local(.852, .745, .002)); P.cards.add(c); if (before.mission !== p.mission) popIn(c, .2); }
}
function plateWorld(n, fx_ = .421, fy = .389) { const P = plates[n]; if (!P) return null; P.g.updateMatrixWorld(); return P.g.localToWorld(local(fx_, fy, .05)); }

// ---------------------------------------------------------------- éléments posés sur le plateau
const boardBits = {missions: new THREE.Group(), maurice: null, troph: new THREE.Group(), trophSig: '', missionSig: ''};
function syncBoard(S) {
  const msig = JSON.stringify(S.mcard || {});
  if (msig !== boardBits.missionSig) {
    boardBits.missionSig = msig; boardBits.missions.clear();
    for (const [m, c] of Object.entries(S.mcard || {})) {
      if (c == null || !BOARD.pos[c]) continue;
      // la mission disponible flotte au-dessus de sa case, comme un objet à ramasser
      const card = flatCard(MISS[m]); card.scale.setScalar(.5);
      const [x, y] = BOARD.pos[c]; card.position.copy(bw(x + 2, y - 3, tileTop() + .32)); card.rotation.x = -.55;
      card.userData.float = {y: card.position.y, ph: jit(c, 3) * 6};
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: softTex(), color: '#ffd34a', transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending}));
      halo.scale.set(1.25, 1.25, 1); halo.position.y = .05; card.add(halo);
      boardBits.missions.add(card);
    }
  }
  if (S.maurice && BOARD.pos[S.maurice]) {
    const [x, y] = BOARD.pos[S.maurice]; boardBits.maurice.visible = true;
    boardBits.maurice.userData.base = bw(x + 16, y - 16, tileTop() + .3);
  } else boardBits.maurice.visible = false;
  const tl = TROPH_ORDER.filter(k => (S.troph || []).includes(k)), sig = JSON.stringify([tl, !!S.over]);
  if (sig !== boardBits.trophSig) {
    const was = boardBits.trophSig; boardBits.trophSig = sig; boardBits.troph.clear();
    [279, 433, 590, 744].forEach((y, k) => {
      const key = tl[k]; if (!key) return;
      const hidden = k >= 2 && !S.over;
      const c = flatCard(hidden ? 'DOS_trophee' : TROPH_REF[key]);
      c.rotation.y = -Math.PI / 2;
      c.position.copy(bw(46.5 - CH / U / 2 + 4, y, TOP + .003 + k * .0005));
      boardBits.troph.add(c);
      if (was && !hidden && k >= 2) popIn(c, k * .25);
    });
  }
}

// ---------------------------------------------------------------- dés (d6 bois arrondi, d8 noir) lancés sur la table
function pipTexture(n) {
  return canvasTex(128, 128, (g) => {
    const P = {1: [[64, 64]], 2: [[36, 36], [92, 92]], 3: [[32, 32], [64, 64], [96, 96]], 4: [[36, 36], [92, 36], [36, 92], [92, 92]], 5: [[34, 34], [94, 34], [64, 64], [34, 94], [94, 94]], 6: [[36, 32], [92, 32], [36, 64], [92, 64], [36, 96], [92, 96]]}[n];
    for (const [x, y] of P) {
      g.fillStyle = 'rgba(255,240,210,.55)'; g.beginPath(); g.arc(x + 1.5, y + 2, 12, 0, 7); g.fill();
      g.fillStyle = '#24140b'; g.beginPath(); g.arc(x, y, 11.5, 0, 7); g.fill();
    }
  });
}
let d6Body, d6Mat, pipMats, d8Geo, d8Mat, d8Normals;
const D6_FACES = [2, 5, 1, 6, 3, 4];             // +x, -x, +y, -y, +z, -z
const D6_AXES = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)];
function makeDiceAssets() {
  const size = 16 * MM;
  d6Body = new RoundedBoxGeometry(size, size, size, 4, size * .17);
  const woodD = canvasTex(256, 256, (g) => { g.fillStyle = '#e2bd86'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 70; i++) { g.strokeStyle = `rgba(120,70,30,${.05 + Math.random() * .1})`; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); const y = Math.random() * 256; g.moveTo(0, y); g.bezierCurveTo(80, y + 10, 170, y - 10, 256, y + 4); g.stroke(); } });
  d6Mat = new THREE.MeshPhysicalMaterial({map: woodD, roughness: .45, clearcoat: .7, clearcoatRoughness: .25});
  pipMats = D6_FACES.map(n => new THREE.MeshStandardMaterial({map: pipTexture(n), transparent: true, depthWrite: false, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2}));
  // octaèdre : 8 triangles, chacun avec son chiffre (atlas 4 x 2)
  const at = canvasTex(512, 256, (g) => {
    g.fillStyle = '#1c1a1a'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#f4f1ea'; g.font = 'bold 54px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < 8; i++) { const cx = (i % 4) * 128 + 64, cy = Math.floor(i / 4) * 128 + 78; g.fillText(i + 1, cx, cy); if (i === 5) g.fillRect(cx - 16, cy + 26, 32, 5); }
  });
  const V = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map(a => new THREE.Vector3(...a));
  const faces = [];
  for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) faces.push([sx, sy, sz]);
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
  d8Mat = new THREE.MeshPhysicalMaterial({map: at, roughness: .25, metalness: .05, flatShading: true, clearcoat: 1, clearcoatRoughness: .1});
}
function makeD6() {
  const size = 16 * MM, g = new THREE.Group();
  const b = new THREE.Mesh(d6Body, d6Mat); b.castShadow = true; g.add(b);
  const pg = new THREE.PlaneGeometry(size * .86, size * .86);
  const rot = [[0, Math.PI / 2, 0], [0, -Math.PI / 2, 0], [-Math.PI / 2, 0, 0], [Math.PI / 2, 0, 0], [0, 0, 0], [0, Math.PI, 0]];
  D6_AXES.forEach((ax, i) => { const p = new THREE.Mesh(pg, pipMats[i]); p.rotation.set(...rot[i]); p.position.copy(ax).multiplyScalar(size / 2 + .0012); g.add(p); });
  return g;
}
let diceOnTable = [];
function clearDice(fade = true) {
  const old = diceOnTable; diceOnTable = [];
  if (!old.length) return;
  if (!fade || fac() === 0) { old.forEach(d => scene.remove(d)); request(); return; }
  animate(.3, t => old.forEach(d => d.scale.setScalar(Math.max(.001, 1 - easeInOut(t)))), () => old.forEach(d => scene.remove(d)));
}
function upQuat(localAxis, yaw) {
  const q = new THREE.Quaternion().setFromUnitVectors(localAxis.clone().normalize(), new THREE.Vector3(0, 1, 0));
  return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw).multiply(q);
}
// gros chiffre lumineux qui jaillit (résultat du dé, pinte pleine/vide…)
const labelCache = new Map();
function labelTex(text, col, w = 512, h = 192) {
  const k = text + col; if (labelCache.has(k)) return labelCache.get(k);
  const t = canvasTex(w, h, (g) => {
    g.font = `400 ${Math.round(h * .62)}px "Titan One", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.shadowColor = col; g.shadowBlur = 26; g.lineWidth = h * .11; g.strokeStyle = '#2a1a12'; g.strokeText(text, w / 2, h / 2 + 8);
    g.shadowBlur = 0; g.fillStyle = col; g.fillText(text, w / 2, h / 2 + 8);
    g.globalCompositeOperation = 'source-atop'; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.5, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  labelCache.set(k, t); return t;
}
function popLabel(at, text, col, size = .5, dur = 1.3) {
  if (fac() === 0) return;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({map: labelTex(text, col), transparent: true, depthWrite: false, depthTest: false, toneMapped: false}));
  s.material.color.setScalar(1.25); s.renderOrder = 20; s.position.copy(at); scene.add(s);
  const r = 512 / 192;
  animate(dur, t => { const k = t < .25 ? easeBack(t / .25) : 1; s.scale.set(size * r * k, size * k, 1); s.position.y = at.y + t * .45; s.material.opacity = t > .7 ? 1 - (t - .7) / .3 : 1; }, () => { scene.remove(s); s.material.dispose(); });
}
B3.roll = async (vals, faces, name) => {
  if (!B3.ok) return;
  clearDice(false);
  const k = fac();
  const p = lastS && lastS.players.find(q => q.n === name);
  const at = p ? pawnTarget(p) : new THREE.Vector3(cam.tx, TOP, cam.tz);
  const toCam = new THREE.Vector3(Math.sin(cam.az), 0, Math.cos(cam.az));
  const right = new THREE.Vector3(Math.cos(cam.az), 0, -Math.sin(cam.az));
  const land = at.clone().addScaledVector(toCam, .75).addScaledVector(right, .55); land.y = TOP;
  const dice = vals.map((v, i) => {
    const d8 = faces > 6;
    const size = d8 ? .26 : 16 * MM;
    const m = d8 ? new THREE.Mesh(d8Geo, d8Mat) : makeD6();
    if (d8) { m.scale.setScalar(size); m.castShadow = true; }
    scene.add(m);
    const end = land.clone().addScaledVector(right, (i - (vals.length - 1) / 2) * .5).addScaledVector(toCam, (i % 2) * .12);
    end.y = TOP + (d8 ? size * .58 : size / 2);
    const axis = d8 ? d8Normals[v] : D6_AXES[D6_FACES.indexOf(v)];
    const qEnd = upQuat(axis, (jit(v + i, 9) - .5) * 2.4);
    const start = end.clone().addScaledVector(toCam, 1.3 + i * .2).addScaledVector(right, -1.7); start.y = 1.9;
    const ax1 = new THREE.Vector3(jit(i, 11) - .5, .2, jit(i, 12) - .5).normalize(), ax2 = new THREE.Vector3(1, 0, 0);
    const A1 = 13 + jit(v, 13) * 5, A2 = 6 + jit(v, 14) * 3;
    return {m, start, end, qEnd, ax1, ax2, A1, A2, bounced: 0};
  });
  diceOnTable = dice.map(d => d.m);
  const dur = k === 0 ? 0 : 1.15 * clamp(k, .45, 1.4);
  const pw = clamp(B3.power || 1, .6, 1.7); B3.power = 1;
  dice.forEach(d => { d.start.y = 1.3 + .45 * pw; d.A1 *= pw; d.A2 *= pw; });
  if (k > 0 && p) { followName = p.n; if (performance.now() > userUntil) { followGoal(p); goal.dist *= 1.08; } }
  const bounces = [[.42, .7, .55], [.7, .87, .18], [.87, 1, .05]];
  await animate(dur, t => {
    for (const d of dice) {
      let y;
      if (t < .42) { const u = t / .42; y = lerp(d.start.y, d.end.y, u * u); }
      else { y = d.end.y; for (const [a, b, h] of bounces) if (t >= a && t <= b) { const u = (t - a) / (b - a); y += h * 4 * u * (1 - u); } }
      // impact au sol : poussière + petit tremblement
      const hit = t >= .42 ? (t >= .87 ? 3 : t >= .7 ? 2 : 1) : 0;
      if (hit > d.bounced) { d.bounced = hit; if (k > 0 && window.SND) SND.diceHit([1, .5, .25][hit - 1] * (d === dice[0] ? 1 : .7)); if (hit === 1) { shake(.35); fx.puff.emit({at: d.end.clone().setY(TOP + .02), n: 10, color: '#d8c3a0', size: .09, size1: .22, speed: 1.1, up: .25, flat: 1.5, grav: .3, life: .6, alpha: .55}); } }
      d.m.position.lerpVectors(d.start, d.end, easeOut(Math.min(1, t * 1.1))); d.m.position.y = y;
      const r = 1 - easeOut(t);
      d.m.quaternion.copy(d.qEnd).multiply(new THREE.Quaternion().setFromAxisAngle(d.ax1, d.A1 * r)).multiply(new THREE.Quaternion().setFromAxisAngle(d.ax2, d.A2 * r * r));
    }
  });
  if (k > 0) {
    const mid = dice.reduce((v, d) => v.add(d.end), new THREE.Vector3()).multiplyScalar(1 / dice.length); mid.y = TOP + .55;
    popLabel(mid, vals.length > 1 ? vals.join(' + ') : String(vals[0]), '#ffd34a', .42, 1.25);
    fx.glow.emit({at: mid.clone().setY(TOP + .15), n: 18, color: '#ffd34a', hdr: 2.2, size: .07, speed: 1.6, up: .9, life: .7, grav: -1});
  }
  const keep = diceOnTable;
  later(2.2 * Math.max(.5, k), () => { if (diceOnTable === keep) clearDice(true); });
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
  const dur = k === 0 ? 0 : 1.2 * clamp(k, .45, 1.4);
  if (k > 0 && p && performance.now() > userUntil) { followGoal(p); }
  let landed = false;
  if (k > 0 && window.SND) SND.coinSpin();
  await animate(dur, t => {
    c.position.lerpVectors(start, end, easeOut(t));
    const u = Math.min(1, t / .84);
    c.position.y = lerp(start.y, end.y, u) + 2.5 * 4 * u * (1 - u) + (t > .84 ? .07 * Math.sin((t - .84) / .16 * Math.PI) : 0);
    const r = (1 - easeOut(t)) * spins * Math.PI;
    c.quaternion.copy(qEnd).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, .2).normalize(), r));
    if (Q.ambient && t < .84 && Math.random() < .6) fx.glow.emit({at: c.position.clone(), n: 1, color: '#ffe7a0', hdr: 1.5, size: .05, speed: .1, grav: 0, life: .35});
    if (!landed && t >= .84) { landed = true; if (k > 0 && window.SND) SND.coinLand(full); if (k > 0) { shake(.25); flashRing(end.clone().setY(TOP + .01), full ? '#5fe08a' : '#ff6a55', .7); } }
  });
  if (k > 0) popLabel(end.clone().setY(TOP + .5), full ? 'PLEINE !' : 'VIDE…', full ? '#5fe08a' : '#ff6a55', .34, 1.4);
  later(1.8 * Math.max(.5, k), () => { animate(.3, t => c.scale.setScalar(Math.max(.001, 1 - t)), () => scene.remove(c)); });
};

// ---------------------------------------------------------------- pintes qui volent entre le pion et son plateau
let flyCubes = null; const flights = [];
function flyPintes(name, n) {
  if (!flyCubes || fac() === 0) return;
  const P = pawns[name], plate = plateWorld(name); if (!P || !plate) return;
  const pawnAt = P.g.position.clone().setY(P.g.position.y + .45);
  const cnt = Math.min(8, Math.abs(n));
  for (let i = 0; i < cnt; i++) {
    const gain = n > 0, from = gain ? pawnAt : plate.clone().add(new THREE.Vector3((jit(i, 40) - .5) * .3, 0, (jit(i, 41) - .5) * .2)), to = gain ? plate.clone().add(new THREE.Vector3((jit(i, 42) - .5) * .3, 0, (jit(i, 43) - .5) * .2)) : pawnAt.clone().add(new THREE.Vector3(0, .4, 0));
    flights.push({from, to, t: -i * .06, dur: .75 + jit(i, 44) * .2, h: 1.1 + jit(i, 45) * .5, col: (Math.abs(n) >= 5 && i === 0) ? CUBE_COL.o : CUBE_COL.y, spin: new THREE.Vector3(jit(i, 46), jit(i, 47), jit(i, 48)).normalize(), gain});
  }
  if (!anims.has(stepFlights)) anims.add(stepFlights); request();
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
function stepFlights(dt) {
  let n = 0;
  for (let i = flights.length - 1; i >= 0; i--) {
    const f = flights[i]; f.t += dt;
    if (f.t >= f.dur) { if (f.gain) fx.glow.emit({at: f.to, n: 4, color: '#ffd34a', hdr: 2, size: .05, speed: .8, life: .4}); flights.splice(i, 1); continue; }
  }
  for (const f of flights) {
    const u = clamp(f.t / f.dur, 0, 1); if (f.t < 0) continue;
    _v.lerpVectors(f.from, f.to, easeInOut(u)); _v.y += Math.sin(Math.PI * u) * f.h;
    _q.setFromAxisAngle(f.spin, u * 9); const sc = f.gain ? 1 : 1 - u * .6; _s.set(sc, sc, sc);
    _m.compose(_v, _q, _s); flyCubes.setMatrixAt(n, _m); flyCubes.setColorAt(n, f.col); n++;
    if (n >= 48) break;
  }
  flyCubes.count = n; flyCubes.instanceMatrix.needsUpdate = true; if (flyCubes.instanceColor) flyCubes.instanceColor.needsUpdate = true;
  return flights.length > 0;
}

// ---------------------------------------------------------------- gyrophares (hôpital, comico)
let siren = null;
function buildSiren() {
  const g = new THREE.Group(); g.visible = false; scene.add(g);
  const mk = colr => new THREE.ShaderMaterial({
    uniforms: {uCol: {value: col3(colr).multiplyScalar(2)}, uA: {value: 0}},
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: `uniform vec3 uCol; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0., 1.), 1.5) * uA * .55; gl_FragColor = vec4(uCol, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide});
  const geo = new THREE.ConeGeometry(.75, 2.6, 24, 1, true); geo.translate(0, -1.3, 0); geo.rotateZ(Math.PI / 2);
  const a = new THREE.Mesh(geo, mk('#ff2a2a')), b = new THREE.Mesh(geo, mk('#3a7bff')); b.rotation.y = Math.PI;
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.07, 16, 12), new THREE.MeshBasicMaterial({color: '#ffffff', toneMapped: false}));
  g.add(a, b, bulb); siren = {g, a, b, bulb};
}
function startSiren(at, colA, colB, dur = 3) {
  if (!siren || fac() === 0) return;
  const {g, a, b, bulb} = siren; g.position.copy(at); g.visible = true;
  a.material.uniforms.uCol.value.set(colA).multiplyScalar(2); b.material.uniforms.uCol.value.set(colB).multiplyScalar(2);
  evLight.position.copy(at).add(new THREE.Vector3(0, .4, 0));
  let t = 0; const id = {}; siren.id = id;
  anims.add(dt => {
    if (siren.id !== id) return false;
    t += dt; const fade = t < .25 ? t / .25 : t > dur - .5 ? Math.max(0, (dur - t) / .5) : 1;
    g.rotation.y += dt * 7.5;
    a.material.uniforms.uA.value = fade; b.material.uniforms.uA.value = fade;
    const ph = Math.floor(t * 5) % 2; evLight.color.set(ph ? colA : colB); evLight.intensity = 5 * fade;
    bulb.material.color.set(ph ? colA : colB).multiplyScalar(3);
    if (t >= dur) { g.visible = false; evLight.intensity = 0; return false; } return true;
  });
}
function flashLight(at, colr, power = 10, dur = 1) {
  if (fac() === 0) return;
  evLight.position.copy(at).add(new THREE.Vector3(0, .8, 0)); evLight.color.set(colr);
  animate(dur, t => { evLight.intensity = power * (1 - t) * (1 - t); }, () => { evLight.intensity = 0; });
}

// ---------------------------------------------------------------- événements du jeu (appelés par le moteur)
const pawnPos = n => pawns[n] ? pawns[n].g.position.clone() : new THREE.Vector3();
function arcObject(o, from, to, h, dur, trailCol) {
  scene.add(o); o.position.copy(from);
  return animate(dur, t => {
    o.position.lerpVectors(from, to, easeInOut(t)); o.position.y += Math.sin(Math.PI * t) * h; o.rotation.y = t * 8;
    if (trailCol && Math.random() < .8) fx.glow.emit({at: o.position.clone(), n: 1, color: trailCol, hdr: 2, size: .08, speed: .15, grav: .4, life: .45});
  }, () => scene.remove(o));
}
B3.event = (kind, name, data) => {
  if (!B3.ok || fac() === 0) return;
  const at = pawnPos(name), colr = opt.colors[name] || '#ffd34a';
  const head = at.clone().setY(at.y + .9);
  switch (kind) {
    case 'hosp': {
      const h = BOARD.hosp, v = bw(h[0], h[1], tileTop() + .55);
      later(.35, () => { startSiren(v, '#ff2a2a', '#ffe0e0', 3.2); shake(.9); });
      break;
    }
    case 'jail': {
      const c = BOARD.comico, v = bw(c[0], c[1], tileTop() + .55);
      later(.35, () => { startSiren(v, '#ff2a2a', '#3a7bff', 3.2); shake(.9); });
      break;
    }
    case 'arrive': {
      const p = BOARD.pos[59], v = bw(p[0], p[1], tileTop() + .1);
      later(.5, () => {
        fx.conf.burst(v, data === 1 ? 150 : 70, PAL_PARTY, data === 1 ? 1.15 : .85);
        fx.glow.emit({at: v.clone().setY(v.y + .4), n: data === 1 ? 45 : 25, palette: ['#ffd34a', '#ff7aa2', '#7fd6ff'], hdr: 2, size: .09, speed: 3, up: 1.2, spreadY: 1, life: 1.1, grav: -2.5});
        flashLight(v, '#ffd34a', 5, 1.4); shake(.4);
        popLabel(v.clone().setY(v.y + 1.1), data === 1 ? '1ER !' : data + 'E', '#ffd34a', .5, 1.8);
      });
      break;
    }
    case 'deliver':
      fx.glow.emit({at: head, n: 40, color: '#ffd34a', hdr: 2.4, size: .08, speed: 2.2, up: .9, life: .9, grav: -2});
      fx.conf.burst(at.clone().setY(at.y + .3), 45, ['#ffd34a', '#ffffff', colr], .7); flashLight(at, '#ffd34a', 4, .9);
      break;
    case 'quizok':
      fx.glow.emit({at: head, n: 30, palette: ['#7cf08a', '#ffd34a', '#ffffff'], hdr: 2.3, size: .07, speed: 1.8, up: 1, life: .8});
      flashRing(at.clone().setY(tileTop() + .01), '#7cf08a', .8);
      break;
    case 'quizko':
      fx.puff.emit({at: head, n: 12, color: '#8d8478', size: .12, size1: .3, speed: .5, up: .8, life: .9, grav: .4, alpha: .6});
      break;
    case 'buy': case 'bar': {
      fx.glow.emit({at: head, n: 22, color: kind === 'bar' ? '#ff9a3c' : '#c58bff', hdr: 2.2, size: .07, speed: 1.4, up: 1, life: .7});
      const plate = plateWorld(name, kind === 'bar' ? .68 : .3, kind === 'bar' ? .13 : .745);
      if (plate) { const o = kind === 'bar' ? chip('pleine') : flatCard(OBJ[data] || 'O1'); if (kind !== 'bar') o.scale.setScalar(.6); arcObject(o, head, plate, 1.4, .8, kind === 'bar' ? '#ff9a3c' : '#c58bff'); }
      break;
    }
    case 'steal': {
      const from = pawnPos(data).setY(at.y + .7), card = flatCard('MI28'); card.scale.setScalar(.55);
      arcObject(card, from, head.clone(), 1.2, .7, '#ffd34a').then(() => fx.glow.emit({at: head, n: 25, color: '#ffd34a', hdr: 2.2, size: .07, speed: 1.6, life: .7}));
      break;
    }
    case 'maurice': case 'mauriceup': {
      const from = kind === 'maurice' ? pawnPos(data).setY(at.y + 1.4) : (boardBits.maurice.userData.base || at).clone(), c = chip('vide'); c.scale.setScalar(.8);
      arcObject(c, from, at.clone().setY(at.y + 1.5), 1, .7, '#ff7a1a');
      break;
    }
    case 'defi':
      fx.glow.emit({at: head, n: 26, palette: ['#ff5a3a', '#ffd34a'], hdr: 2.3, size: .08, speed: 1.8, up: 1, life: .8}); shake(.25);
      break;
  }
};
B3.target = (name, c) => {                          // balise sur la case où le dé va t'emmener
  if (!B3.ok || fac() === 0 || !BOARD.pos[c]) return;
  const v = BOARD.pos[c]; beacon.position.copy(bw(v[0], v[1], tileTop() + .004));
  beacon.userData.mat.color.set(opt.colors[name] || '#ffffff').multiplyScalar(1.8); beacon.visible = true;
  beacon.userData.name = name; beacon.userData.c = c; beacon.userData.until = performance.now() + 9000; hopI = 0;
  request();
};

// ---------------------------------------------------------------- vie ambiante (rivière, nuages, néons, guirlandes, pions qui respirent)
const _tmp = new THREE.Vector3();
function ambient(t) {
  U_TIME.value = t;
  if (grade) grade.uniforms.uTime.value = t;
  for (const s of bokeh) { const u = s.userData; s.material.opacity = (u.base + .25 * Math.sin(t * u.sp + u.ph)) * (.55 + .6 * U_NIGHT.value); }
  for (const s of signs) {
    const u = s.userData; s.position.y = u.base + Math.sin(t * 1.3 + u.ph) * .025;
    const flick = u.big && Math.sin(t * 13 + u.ph) > .97 ? .55 : 1;
    s.material.color.setScalar((u.glow || 1.05) * flick);
  }
  for (const n of NAMES) {
    const P = pawns[n]; if (!P || !P.g.visible) continue;
    P.sp.position.y = 1.1 + Math.sin(t * 2.1 + P.i * 1.7) * .035;
    if (P.sqv || Math.abs(P.sq) > .001) {          // ressort après atterrissage
      const dt = 1 / 60; P.sqv += (-P.sq * 260 - P.sqv * 14) * dt; P.sq += P.sqv * dt;
      if (Math.abs(P.sq) < .001 && Math.abs(P.sqv) < .01) { P.sq = 0; P.sqv = 0; }
      if (!P.anim) { const s = 1 + P.sq; P.body.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); }
    }
  }
  if (beam.visible) {
    beamMat.uniforms.uA.value = Math.min(1, beamMat.uniforms.uA.value + .05);
    const s = 1 + Math.sin(t * 3) * .06; ring.scale.set(s, s, s); ringMat.opacity = .65 + .3 * Math.sin(t * 3);
    beam.rotation.y = t * .6;
  }
  if (beacon.visible) {
    const u = beacon.userData; u.chev.position.y = .38 + Math.sin(t * 5) * .06; u.chev.rotation.y = t * 2;
    u.bring.scale.setScalar(1 + .15 * Math.sin(t * 6));
    const P = lastS && lastS.players.find(q => q.n === u.name);
    if (performance.now() > u.until || (P && !pawns[u.name].anim && String(P.pos) === String(u.c))) beacon.visible = false;
  }
  boardBits.missions.children.forEach(c => { const f = c.userData.float; if (f) { c.position.y = f.y + Math.sin(t * 1.8 + f.ph) * .05; c.rotation.y = Math.sin(t * .8 + f.ph) * .35; } });
  const mau = boardBits.maurice;
  if (mau && mau.visible && mau.userData.base) {
    mau.position.copy(mau.userData.base); mau.position.y += Math.sin(t * 2.4) * .05; mau.rotation.set(.35, t * 2.2, 0);
    if (Q.ambient && Math.random() < .35) fx.glow.emit({at: mau.position.clone().setY(mau.position.y - .02), n: 1, palette: ['#ff7a1a', '#ffcf3a'], hdr: 2.2, size: .06, size1: .005, speed: .15, up: 1, grav: 1.2, life: .55});
  }
  for (const n of NAMES) { const P = pawns[n]; if (P && P.mau.visible) { P.mau.rotation.y = t * 2.5; if (Q.ambient && Math.random() < .25) fx.glow.emit({at: P.mau.getWorldPosition(_tmp).clone(), n: 1, palette: ['#ff7a1a', '#ffcf3a'], hdr: 2.2, size: .05, size1: .005, speed: .12, up: 1, grav: 1.2, life: .5}); } }
}

// ---------------------------------------------------------------- petits textes flottants (+3, Hôpital…)
const fxList = [];
let fxLayer;
B3.fx = (name, txt, kind) => {
  if (!B3.ok || !fxLayer) return;
  const now = performance.now(), num = /^[+-]\d+$/.test(txt) ? +txt : null;
  if (num !== null) flyPintes(name, num);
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
    const f = fxList[i], age = (now - f.t0) / 1700;
    if (age >= 1) { f.el.remove(); fxList.splice(i, 1); continue; }
    const P = pawns[f.name]; if (!P) continue;
    tmpV.copy(P.g.position); tmpV.y += 1.6 + age * .55; tmpV.project(camera);
    const x = (tmpV.x * .5 + .5) * canvas.clientWidth, y = (-tmpV.y * .5 + .5) * canvas.clientHeight;
    const sc = age < .18 ? easeBack(age / .18) : 1, rot = age < .18 ? (1 - age / .18) * -8 : 0;
    f.el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${sc}) rotate(${rot}deg)`;
    f.el.style.opacity = age > .72 ? (1 - age) / .28 : 1;
  }
}

// ---------------------------------------------------------------- API utilisée par le moteur
let curName = null;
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
    const P = pawns[cur.n], colr = col3(opt.colors[cur.n]);
    if (curName !== cur.n) { beamMat.uniforms.uA.value = 0; curName = cur.n; if (fac() > 0) flashRing(P.at.clone().setY(P.at.y + .005), opt.colors[cur.n], .9, .7); }
    beam.visible = true; ring.visible = true; beamMat.uniforms.uCol.value.copy(colr); ringMat.color.copy(colr).multiplyScalar(2);
    // le faisceau suit le pion (même pendant ses sauts)
    if (!anims.has(followBeam)) anims.add(followBeam);
  } else { beam.visible = false; ring.visible = false; curName = null; }
  // la soirée avance avec le pion le plus avancé
  const prog = Math.max(0, ...S.players.map(p => p.rank ? 1 : (ORD[p.pos] != null ? ORD[p.pos] : p.pos) / 59));
  setNight(S.over ? .92 : smooth(.12, .95, prog) * .92);
  if (followName && mode !== 'free') { const p = S.players.find(q => q.n === followName); if (p) followGoal(p); }
  request();
};
function followBeam() {
  if (!curName || !beam.visible) return false;
  const P = pawns[curName]; beam.position.set(P.g.position.x, P.g.position.y + 1.2, P.g.position.z);
  ring.position.set(P.g.position.x, P.at.y + .006, P.g.position.z);
  return !!P.anim;
}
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
B3.reset = () => {
  if (!B3.ok) return; clearDice(false); lastS = null; curName = null;
  for (const k in plates) { plates[k].shown = {y: 0, o: 0}; plates[k].cubes.count = 0; plates[k].sig = ''; plates[k].sigObj = null; }
  boardBits.missionSig = ''; boardBits.trophSig = ''; nightGoal = -1; applyNight(0); nightGoal = 0;
  // entrée en scène : la caméra plonge sur le plateau
  B3.overview();
  if (fac() > 0 && !reduced) {
    Object.assign(cam, {tx: 0, tz: 0, dist: goal.dist * 2.1, pol: .2, az: goal.az - 1.3}); camSpeed = 1.7;
    later(2.6, () => { camSpeed = 5.5; });
  }
};
B3.idleSpin = on => {                                     // la caméra tourne doucement derrière l'écran d'accueil
  if (!B3.ok) return;
  if (B3._spin) { anims.delete(B3._spin); B3._spin = null; }
  if (!on) return;
  overviewGoal(); goal.pol = .78; goal.dist = fitDist(camera.aspect < .9 ? 7.4 : 9.5);
  B3._spin = dt => { goal.az += dt * .09; cam.az = goal.az; return true; };
  anims.add(B3._spin); request();
};

// ---------------------------------------------------------------- post-traitement : halos (bloom), vignette, grain
function buildPost(w, h) {
  if (!Q.post) return;
  const ext = renderer.extensions;
  if (!renderer.capabilities.isWebGL2 || !(ext.has('EXT_color_buffer_half_float') || ext.has('EXT_color_buffer_float'))) { Q.post = false; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); return; }
  try {
    const rt = new THREE.WebGLRenderTarget(w, h, {type: THREE.HalfFloatType, samples: /nomsaa/.test(QS) ? 0 : renderer.capabilities.isWebGL2 ? Q.msaa : 0});
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new ShaderPass({
      uniforms: {tDiffuse: {value: null}},
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); bool bad = !(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4;
          gl_FragColor = bad ? vec4(0., 0., 0., 1.) : vec4(clamp(c.rgb, 0., 24.), c.a); }`,
    }));
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .38, .4, 1.65);   // seuls les néons, étincelles et lumières brillent
    if (!/nobloom/.test(QS)) composer.addPass(bloom);
    grade = new ShaderPass({
      uniforms: {tDiffuse: {value: null}, uTime: {value: 0}, uNight: {value: 0}},
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - .5;
          float v = smoothstep(.9, .28, length(d * vec2(1., .92))); c.rgb *= mix(.62 - uNight * .1, 1., v);
          float l = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(l), c.rgb, 1.1);
          c.rgb *= mix(vec3(1.03, 1., .96), vec3(.96, .98, 1.06), uNight);
          c.rgb += (fract(sin(dot(vUv * vec2(812., 931.) + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018 * max(l, .05);
          gl_FragColor = c; }`,
    });
    if (!/nograde/.test(QS)) composer.addPass(grade);
    composer.addPass(new OutputPass());
  } catch (e) { composer = null; bloom = null; grade = null; }
}

// ---------------------------------------------------------------- démarrage
function resize() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = camera.aspect < .9 ? 46 : 38; camera.updateProjectionMatrix();
  if (composer) { composer.setSize(w, h); if (bloom) bloom.resolution.set(w / 2, h / 2); }
  const sc = h * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  for (const s of [fx.glow, fx.puff]) if (s) s.mat.uniforms.uScale.value = sc;
  if (townLights) townLights.material.uniforms.uScale.value = sc;
  if (mode === 'overview') overviewGoal();
  request();
}
B3.init = async (o) => {
  opt = o; host = o.container;
  try {
    canvas = document.createElement('canvas'); canvas.className = 'stage3d'; host.appendChild(canvas);
    renderer = new THREE.WebGLRenderer({canvas, antialias: !Q.post && !lowEnd, powerPreference: 'high-performance', alpha: false});
  } catch (e) { B3.failed = true; return false; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); B3.ok = false; B3.failed = true; if (opt.onFail) opt.onFail(); });
  dprCap = lowEnd ? 1.5 : isTouch ? 2 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : isTouch ? 1.6 : 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  maxAniso = renderer.capabilities.getMaxAnisotropy();
  camera = new THREE.PerspectiveCamera(40, 1, .1, 140);
  fxLayer = document.createElement('div'); fxLayer.className = 'fx3layer'; host.appendChild(fxLayer);
  try { await Promise.race([document.fonts.load('80px "Titan One"'), new Promise(r => setTimeout(r, 1200))]); } catch (e) { /* police système */ }
  [BOARD, TILES, RELIEF] = await Promise.all([fetch('data/board.json').then(r => r.json()), fetch('data/tiles.json').then(r => r.json()).catch(() => ({})),
    fetch('data/relief.json?v=2').then(r => r.json()).catch(() => null)]);
  const maxTex = renderer.capabilities.maxTextureSize;
  const big = maxTex >= 8192 && !lowEnd && !isTouch && Math.max(screen.width, screen.height) * (window.devicePixelRatio || 1) >= 1800;
  buildScene(); buildTiles(); try { buildRelief(); } catch (e) { console.warn('relief', e); }
  loadTex('img/board_512.webp').then(t => { if (t && !boardTex) setBoardTexture(t); });   // image légère d'abord (85 Ko), la grande ensuite
  makeChipAssets(); makeDiceAssets(); makePawns(); buildSigns(); buildTownLights(); buildSiren();
  fx.glow = new Sparks(TIER === 2 ? 700 : 400, true); fx.puff = new Sparks(160, false); fx.conf = new Confetti(TIER === 0 ? 120 : 220);
  scene.add(fx.glow.points, fx.puff.points, fx.conf.mesh);
  flyCubes = new THREE.InstancedMesh(cubeGeo(), cubeMaterial(), 48); flyCubes.count = 0; flyCubes.castShadow = true; flyCubes.frustumCulled = false; scene.add(flyCubes);
  boardBits.maurice = chip('vide'); boardBits.maurice.visible = false; scene.add(boardBits.maurice, boardBits.missions, boardBits.troph);
  makePlates(o.me || 'Reda', o.order);
  applyNight(0);
  buildPost(Math.max(1, host.clientWidth), Math.max(1, host.clientHeight));
  if (composer) composer.setPixelRatio(renderer.getPixelRatio());
  resize(); window.addEventListener('resize', resize); new ResizeObserver(resize).observe(host);
  setupGestures();
  overviewGoal(); Object.assign(cam, goal);
  B3.ok = true; request();
  later(.6, () => loadTex(`img/board_${big ? 4096 : 2048}.webp`).then(t => { if (t) setBoardTexture(t); }));
  return true;
};
B3.pause = on => { paused = !!on; if (!paused) { lastT = 0; request(); } };
B3.cardUrl = cardUrl;
B3.TROPH_REF = TROPH_REF; B3.OBJ = OBJ; B3.MISS = MISS;
B3.quality = TIER;
// outils de réglage (photos de test)
B3._dbg = {state: () => ({key: key.intensity, hemi: hemi.intensity, env: scene.environmentIntensity, n: U_NIGHT.value, exp: renderer.toneMappingExposure, goal: nightGoal}), night: n => { applyNight(n); request(); }, cam: o => { Object.assign(goal, o); Object.assign(cam, o); mode = 'free'; userUntil = performance.now() + 1e9; request(); }};
