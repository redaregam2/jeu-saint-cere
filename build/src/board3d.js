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
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';

const B3 = window.B3 = window.B3 || {};
B3.THREE = THREE;                                       // le beer pong en 3D s'en sert (même moteur, pas de second téléchargement)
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
let NAMES = ['Reda', 'Lucas V.', 'Quentin', 'Nathan'];                // remplacée par la liste complète des persos au démarrage
const slug = n => String(n).normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
const OBJ = {relance: 'O1', excuse: 'O2', de8: 'O3', coupbas: 'O4', truque: 'O5', platre: 'O6', piston: 'O7'};
const SEC = ['platre', 'piston'];
const MISS = {M2: 'MI28', Bexor: 'MI35', Quad: 'MI47'};
const TROPH_REF = {client: 'T1', intello: 'T2', coursier: 'T3', pilier: 'T4', crapule: 'T5', trouillard: 'T6', radin: 'T7', cancre: 'T8'};
const BAR_ORDER = [37, 60, 61, 59];              // Dyonisos, Saro's, O'sam, Maury (ordre du plateau perso)
const TROPH_ORDER = ['client', 'intello', 'coursier', 'pilier', 'crapule', 'trouillard', 'radin', 'cancre'];
const ORD = {60: 9.5, 61: 50.5, 62: 40.6, 63: 40.3};

let renderer, scene, camera, canvas, host, opt, BOARD, TILES, RELIEF, maxAniso = 1;
let composer = null, bloom = null, grade = null, tilt = [];
const TILT = {f: .5, band: .2, goalF: .5, goalBand: .2};       // effet « maquette » : net autour du pion suivi, flou doux devant et au fond
let hemi, key, rim, evLight, boardTex = null;
const texCache = new Map();
const loader = new THREE.TextureLoader();
const isTouch = matchMedia('(pointer: coarse)').matches;
const lowEnd = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
// télés et consoles (navigateur de la Smart TV, PS5…) : leur puce graphique ne suit pas les effets → 3D allégée d'office (?hq pour forcer le complet)
const tvUA = !/[?&]hq\b/.test(location.search) && (/SMART-?TV|SmartTV|Tizen|Web0S|webOS|NetCast|BRAVIA|HbbTV|PlayStation|Nintendo|Xbox|AFT[A-Z]|Android TV|GoogleTV|CrKey|VIDAA|Hisense/i.test(navigator.userAgent) || /[?&]lite\b/.test(location.search));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TIER = lowEnd || tvUA ? 0 : isTouch ? 1 : 2;
// sur télé : les matériaux « vernis » (vernis, velours) deviennent de simples matériaux standard, bien moins chers à dessiner
class LitePhys extends THREE.MeshStandardMaterial { constructor(p = {}) { const {clearcoat, clearcoatRoughness, sheen, sheenColor, sheenRoughness, ...rest} = p; super(rest); } }
const PhysM = tvUA ? LitePhys : THREE.MeshPhysicalMaterial;
const QS = location.search;
const Q = {post: TIER >= 1 && !/nopost/.test(QS), ambient: TIER >= 1 && !reduced, shadow: [1024, 1536, 2048][TIER], idleFps: TIER === 0 ? 30 : 60, msaa: TIER === 2 ? 4 : 2, dust: TIER === 2, dynShadow: !tvUA};
const U_TIME = {value: 0}, U_NIGHT = {value: 0}, U_CLOUD = {value: 1};

// ---------------------------------------------------------------- outils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = t => 1 - Math.pow(1 - t, 3);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeBack = t => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// relief réel (collines autour de la cuvette) : hauteur du sol en un point du plan (0-1000)
let TER = null, TN = 0;
function hAt(x, y) {
  if (!TER) return 0;
  const f = TN - 1, gx = Math.min(f, Math.max(0, x / 1000 * f)), gy = Math.min(f, Math.max(0, y / 1000 * f));
  const i = Math.min(f - 1, Math.floor(gx)), j = Math.min(f - 1, Math.floor(gy)), u = gx - i, v = gy - j;
  const a = TER[j * TN + i], b = TER[j * TN + i + 1], c = TER[(j + 1) * TN + i], d = TER[(j + 1) * TN + i + 1];
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}
const hW = (wx, wz) => hAt(wx / U + 500, wz / U + 500);
const gY = v => TOP + hW(v.x, v.z);                          // le sol sous un point du monde
const bw = (x, y, h = 0) => new THREE.Vector3((x - 500) * U, h + hAt(x, y), (y - 500) * U);   // plan du plateau -> monde (posé sur le relief)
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
// Fluidité :
// - une image à chaque rafraîchissement de l'écran, même au repos (rivière, pions qui respirent), à cadence régulière ;
//   sur un écran 120/144 Hz, au repos on dessine une image sur deux (60/72 par seconde), en mouvement toutes ;
// - la carte des ombres n'est recalculée que si quelque chose bouge (et 15 fois par seconde au repos) ;
// - la densité de pixels ne fait que baisser, si la machine peine vraiment, et seulement au repos (jamais en plein déplacement).
let calmUntil = 0, calmTick = 0, shadowDirty = true, drawN = 0, idleDiv = 1, idleTick = 0, gaps = [], pendingPR = 0, slowWin = 0, idleGapSum = 0, idleGapN = 0;
function request() { if (!scheduled && renderer && !paused) { scheduled = true; requestAnimationFrame(frame); } }
function frame(t) {
  scheduled = false;
  if (paused) { lastT = 0; return; }
  // entièrement recouverte (l'accueil est opaque) : on ne calcule ni ne dessine rien, on regarde juste à chaque image si elle redevient visible
  if (B3.hiddenBy && B3.hiddenBy()) { lastT = 0; lastDraw = 0; scheduled = true; requestAnimationFrame(frame); return; }
  const raw = lastT ? t - lastT : 1000 / 60, dt = Math.min(.05, raw / 1000); lastT = t;
  if (raw > 3 && raw < 60) { gaps.push(raw); if (gaps.length >= 90) tuneCadence(); }
  let busy = false;
  const moving = anims.size > 0;
  for (const a of [...anims]) { if (!a(dt)) anims.delete(a); else busy = true; }
  if (updateCamera(dt)) busy = true;
  updateTilt(dt);
  if (fx.update(dt)) busy = true;
  if (fxList.length) busy = true;
  if (!busy && pendingPR) { const pr = pendingPR; pendingPR = 0; setPR(pr); }      // changement de résolution : seulement au repos
  idleTick = busy ? 0 : (idleTick + 1) % idleDiv;
  const calm = t < calmUntil && (calmTick = (calmTick + 1) % 2) === 1;
  if (!calm && (busy || !Q.ambient || idleTick === 0)) {
    const real = lastDraw ? Math.min(.08, (t - lastDraw) / 1000) : dt;
    if (!busy && lastDraw && t - lastDraw < 200) { idleGapSum += t - lastDraw; idleGapN++; }
    clock += Q.ambient ? real : dt;
    ambient(clock);
    if (renderer.shadowMap.enabled && Q.dynShadow) renderer.shadowMap.needsUpdate = shadowDirty || moving || busy && anims.size > 0 || drawN % 4 === 0;
    shadowDirty = false; drawN++;
    draw(); lastDraw = t; if (busy) measure(dt);
  }
  updateFx();
  if (fpsEl) fpsTick(t, raw);
  if (lastT && raw > 3) perfWatch(raw, t);
  if (busy || Q.ambient) request(); else lastT = 0;
}
// compteur d'images à l'écran : ajouter ?fps à l'adresse (images par seconde, pire écart, densité de pixels)
const fpsEl = /fps/.test(QS) ? Object.assign(document.createElement('div'), {style: 'position:fixed;left:6px;bottom:6px;z-index:99;font:700 12px/1.3 monospace;color:#fff;background:#000a;padding:4px 7px;border-radius:6px;pointer-events:none;white-space:pre'}) : null;
let fpsN = 0, fpsT0 = 0, fpsWorst = 0;
function fpsTick(t, raw) {
  if (!fpsEl.isConnected) document.body.appendChild(fpsEl);
  fpsN++; fpsWorst = Math.max(fpsWorst, raw); if (!fpsT0) fpsT0 = t;
  if (t - fpsT0 >= 1000) { fpsEl.textContent = `${Math.round(fpsN * 1000 / (t - fpsT0))} img/s · pire ${Math.round(fpsWorst)} ms\npixels ×${renderer.getPixelRatio()} · repos 1/${idleDiv}`; fpsN = 0; fpsT0 = t; fpsWorst = 0; }
}
function tuneCadence() {                           // fréquence de l'écran (60, 120, 144 Hz…) : au repos on vise ~60 images/s
  const g = gaps.slice().sort((a, b) => a - b), vsync = g[Math.floor(g.length * .2)]; gaps = [];
  const base = Math.max(1, Math.round((1000 / Q.idleFps) / vsync));
  // si même au repos les images arrivent bien plus lentement que prévu, on passe à une image sur deux, régulièrement
  const slowIdle = idleGapN > 30 && idleGapSum / idleGapN > vsync * base * 1.35;
  idleDiv = Math.min(3, slowIdle ? Math.max(base + 1, idleDiv) : Math.max(base, idleDiv === base + 1 ? idleDiv : base));
  idleGapSum = 0; idleGapN = 0;
}
function draw() { if (composer) composer.render(); else renderer.render(scene, camera); }
function measure(dt) {                           // si ça rame vraiment pendant les déplacements, on baisse un peu la densité de pixels (au repos)
  frameTimes.push(dt);
  if (frameTimes.length < 90) return;
  const avg = frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length; frameTimes = [];
  slowWin = avg > 1 / 42 ? slowWin + 1 : 0;
  if (slowWin >= 2) {
    slowWin = 0; const pr = renderer.getPixelRatio();
    if (pr > 1.01) pendingPR = Math.max(1, +(pr - .2).toFixed(2));
    else if (tilt.length && tilt[0].enabled) tilt.forEach(t => { t.enabled = false; });   // dernier recours : sans le flou de maquette
  }
}
// garde-fou, pour tous les appareils : si la 3D tombe sous ~22 images/s pendant 4 s, on l'allège, palier par palier
// (1. sans les effets  2. sans ombres mobiles ni animations au repos  3. moins de pixels). Jamais pendant le chargement.
let perfSum = 0, perfN = 0, perfSlow = 0, perfStep = 0, perfFrom = 0;
function perfWatch(raw, t) {
  if (!perfFrom) perfFrom = t + 6000;
  if (t < perfFrom || document.hidden || /[?&]hq\b/.test(QS)) return;
  perfSum += Math.min(raw, 1500); perfN++;
  if (perfSum < 2000) return;
  const avg = perfSum / perfN; perfSum = 0; perfN = 0;
  perfSlow = avg > 45 ? perfSlow + 1 : 0;
  if (perfSlow < 2) return;
  perfSlow = 0; perfStep++;
  if (composer) { composer = null; bloom = null; grade = null; tilt = []; Q.post = false; }
  else if (Q.dynShadow || Q.ambient) { Q.ambient = false; Q.dynShadow = false; scene.traverse(o => { o.castShadow = false; }); renderer.shadowMap.needsUpdate = true; }
  else if (renderer.getPixelRatio() > .51) pendingPR = Math.max(.5, +(renderer.getPixelRatio() - .2).toFixed(2));
  else return;
  B3.lite = perfStep; console.info('3D allégée, palier', perfStep);
  request();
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
let camY = 0, flyCamY = false;                                         // hauteur visée en plus (photos de figurines)
function updateCamera(dt) {
  const k = 1 - Math.exp(-dt * camSpeed);
  let moving = false;
  for (const key of ['tx', 'tz', 'dist', 'pol', 'az']) {
    const d = goal[key] - cam[key];
    if (Math.abs(d) > (key === 'dist' ? .002 : .0004)) { cam[key] += d * k; moving = true; } else cam[key] = goal[key];
  }
  const s = Math.sin(cam.pol) * cam.dist;
  const ty = (TER ? hW(cam.tx, cam.tz) * .8 : 0) + camY;
  camera.position.set(cam.tx + s * Math.sin(cam.az), ty + Math.cos(cam.pol) * cam.dist, cam.tz + s * Math.cos(cam.az));
  const gy = TOP + (TER ? hW(camera.position.x, camera.position.z) : 0) + .05 + .08 * clamp(1.6 - cam.dist, 0, 1);
  if (camera.position.y < gy) camera.position.y = gy;
  camera.lookAt(cam.tx, ty, cam.tz);
  const nr = cam.dist < 1.6 ? .03 : .1; if (camera.near !== nr) { camera.near = nr; camera.updateProjectionMatrix(); }
  if (shakeAmp > .0005) {
    const a = shakeAmp * cam.dist * .012;
    camera.position.x += (Math.random() - .5) * a; camera.position.y += (Math.random() - .5) * a; camera.position.z += (Math.random() - .5) * a;
    shakeAmp *= Math.exp(-dt * 9); moving = true;
  }
  return moving;
}
// zoom très rapproché permis (pour regarder les maisons) ; de près, on peut aussi baisser la caméra vers l'horizon
const DMIN = 1, DMAX = 30;
const polMax = d => 1.12 + .16 * clamp((3.4 - d) / 2.2, 0, 1);
function setupGestures() {
  const pts = new Map();
  let gest = null, lastTap = null, hinted = false;
  const groundPerPx = () => 2 * cam.dist * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / canvas.clientHeight;
  const touch = () => { userUntil = performance.now() + 9000; mode = 'free'; camSpeed = 7; showRecenter(true); };
  const pan = (dx, dy) => {
    const g = groundPerPx(), c = Math.cos(goal.az), s = Math.sin(goal.az);
    const wx = -dx * g, wz = -dy * g / Math.max(.45, Math.cos(goal.pol));
    goal.tx = clamp(goal.tx + wx * c + wz * s, -9, 9); goal.tz = clamp(goal.tz - wx * s + wz * c, -9, 10);
  };
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit = new THREE.Vector3();
  const groundAt = (cx, cy) => {                     // le point du plateau sous le doigt (ou la souris)
    const r = canvas.getBoundingClientRect(); ndc.set((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
    camera.updateMatrixWorld(); ray.setFromCamera(ndc, camera);
    plane.constant = -(TOP + (TER ? hW(cam.tx, cam.tz) : 0));
    return ray.ray.intersectPlane(plane, hit) ? hit : null;
  };
  const zoomAt = (f, cx, cy) => {                    // zoomer vers le point visé, pas vers le centre de l'écran
    const old = goal.dist, nd = clamp(old * f, DMIN, DMAX), r = nd / old; goal.dist = nd;
    const h = cx != null && groundAt(cx, cy);
    if (h && Math.hypot(h.x - goal.tx, h.z - goal.tz) < 12) { goal.tx = clamp(goal.tx + (h.x - goal.tx) * (1 - r), -9, 9); goal.tz = clamp(goal.tz + (h.z - goal.tz) * (1 - r), -9, 10); }
    goal.pol = Math.min(goal.pol, polMax(goal.dist));
  };
  const hint = () => {                               // une seule fois : comment regarder le plateau
    if (hinted) return; hinted = true;
    try { if (localStorage.getItem('maury-cam-hint')) return; localStorage.setItem('maury-cam-hint', '1'); } catch (e) { return; }
    const d = document.createElement('div'); d.className = 'camhint';
    d.innerHTML = isTouch ? '<b>Pince</b> pour zoomer · <b>tourne 2 doigts</b> pour pivoter · <b>glisse 2 doigts</b> vers le haut pour incliner · <b>double-tape</b> pour zoomer ici'
      : '<b>Molette</b> pour zoomer · <b>clic droit</b> (ou Maj) + glisser pour tourner et incliner · <b>double-clic</b> pour zoomer ici';
    document.body.appendChild(d); setTimeout(() => d.classList.add('out'), 6500); setTimeout(() => d.remove(), 7300);
  };
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY, b: e.button});
    if (pts.size === 1) gest = {x: e.clientX, y: e.clientY, t: e.timeStamp, multi: false, moved: 0};
    else if (gest) gest.multi = true;               // deux doigts : jamais un « tap »
    touch(); hint();
  });
  canvas.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const p = pts.get(e.pointerId), dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (gest && pts.size === 1) gest.moved = Math.max(gest.moved, Math.hypot(e.clientX - gest.x, e.clientY - gest.y));
    if (pts.size === 1) {
      if (p.b === 2 || e.shiftKey) { goal.az -= dx * .006; goal.pol = clamp(goal.pol - dy * .004, .18, polMax(goal.dist)); }
      else pan(dx, dy);
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()];
      const before = {d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), my: (a.y + b.y) / 2};
      p.x = e.clientX; p.y = e.clientY;
      const [a2, b2] = [...pts.values()];
      const after = {d: Math.hypot(a2.x - b2.x, a2.y - b2.y), ang: Math.atan2(b2.y - a2.y, b2.x - a2.x), mx: (a2.x + b2.x) / 2, my: (a2.y + b2.y) / 2};
      if (before.d > 10 && after.d > 10) zoomAt(before.d / after.d, after.mx, after.my);
      let da = after.ang - before.ang; if (da > Math.PI) da -= 2 * Math.PI; if (da < -Math.PI) da += 2 * Math.PI;
      goal.az -= da; goal.pol = clamp(goal.pol - (after.my - before.my) * .003, .18, polMax(goal.dist));
      touch(); request(); return;
    }
    p.x = e.clientX; p.y = e.clientY; touch(); request();
  });
  const up = e => {
    if (!pts.has(e.pointerId)) return;
    pts.delete(e.pointerId);
    if (pts.size || !gest) return;
    const n = e.timeStamp, g = gest; gest = null;
    if (e.type !== 'pointerup' || g.multi || g.moved > 12 || n - g.t > 320) { lastTap = null; return; }
    if (lastTap && n - lastTap.t < 340 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 45) {   // double-tape : on se rapproche de ce point
      lastTap = null; zoomAt(.45, e.clientX, e.clientY); touch(); request();
    } else lastTap = {x: e.clientX, y: e.clientY, t: n};
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { e.preventDefault(); zoomAt(Math.exp(clamp(e.deltaY, -120, 120) * .0016), e.clientX, e.clientY); touch(); request(); }, {passive: false});
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  B3._gest = {zoomAt, groundAt};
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
  // (le dessus du socle reste nettement sous le plateau imprimé : à 0,8 mm près, de loin, le noir du socle perçait en stries)
  const body = new THREE.Mesh(new RoundedBoxGeometry(BW + .08, BT - .012, BW + .08, 3, .045), new THREE.MeshStandardMaterial({color: '#22170f', roughness: .45, metalness: .1}));
  body.position.y = (BT - .012) / 2; body.castShadow = true; body.receiveShadow = true; scene.add(body);
  boardTop = patchBoardMat(new THREE.MeshStandardMaterial({color: '#7f9446', roughness: .82, metalness: 0}), true);
  const seg = !TER ? 1 : TIER === 2 ? 220 : TIER === 1 ? 160 : 100;
  const pg = new THREE.PlaneGeometry(BW, BW, seg, seg); pg.rotateX(-Math.PI / 2);
  if (TER) { const pp = pg.attributes.position; for (let i = 0; i < pp.count; i++) pp.setY(i, hW(pp.getX(i), pp.getZ(i))); pg.computeVertexNormals(); }
  const top = new THREE.Mesh(pg, boardTop);
  top.position.y = BT + .0008; top.receiveShadow = true; top.castShadow = !!TER; scene.add(top); B3.boardMesh = top;
  if (TER) buildSkirts();
  // la boîte, posée à côté du plateau
  const lidW = 230 * MM, lidH = 36 * MM;
  const side = n => texMat(`img/ui/tranche_${n}.webp`, {wait: '#5b8fc4', roughness: .55});
  const dark = new THREE.MeshStandardMaterial({color: '#20160f'});
  const lid = new THREE.Mesh(new THREE.BoxGeometry(lidW, lidH, lidW), [side('riviere'), side('cafe'), texMat('img/ui/boite_logo.webp', {wait: '#5b8fc4', roughness: .5}), dark, side('village'), side('collines')]);
  lid.position.set(BW / 2 + 4.4, lidH / 2, -BW / 2 - 3.6); lid.rotation.y = -.42; lid.castShadow = true; lid.receiveShadow = true; scene.add(lid);
  buildBokeh();
}
// les bords du plateau, là où la colline est coupée : une tranche de terre, comme une maquette
function buildSkirts() {
  const n = 160, pos = [], colr = [], idx = [];
  const grass = col3('#6d8a3c'), soil = col3('#8b5d38'), deep = col3('#4b2f1c'), rock = col3('#a08262');
  const edges = [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]];
  for (const [ax, az, bx, bz] of edges) {
    const o = pos.length / 3;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = (ax + (bx - ax) * t) * BW / 2, z = (az + (bz - az) * t) * BW / 2, h = hW(x * .999, z * .999), y = TOP + h;
      const strata = .5 + .5 * Math.sin(i * .21 + ax * 3) * Math.sin(i * .07 + az);
      for (const [yy, c] of [[y + .0008, grass], [y - .012, grass.clone().lerp(soil, .7)], [Math.max(BT * .5, y - h * .45 - .02), soil.clone().lerp(rock, strata * .35)], [BT * .5, deep]]) {
        pos.push(x, yy, z); colr.push(c.r, c.g, c.b);
      }
    }
    for (let i = 0; i < n; i++) for (let r = 0; r < 3; r++) { const a = o + i * 4 + r, b = a + 4; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .95, side: THREE.DoubleSide}));
  // pas d'ombre portée : au coucher du soleil (lumière rasante), le petit rebord de la tranche dessinait de longues stries sur le plateau
  m.castShadow = false; m.receiveShadow = true; scene.add(m);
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
    let cx = 0, cy = 0; for (const [x, y] of v.p) { cx += x; cy += y; } cx /= v.p.length; cy /= v.p.length;
    m.userData.base = TOP + hAt(cx, cy);                         // chaque case reste à plat, sur son petit palier
    m.position.y = m.userData.base; m.castShadow = true; m.receiveShadow = true; scene.add(m);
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
  const bb = [];
  const SP = RELIEF.spots || {}, keep = (x, y, r = 0) => !(cafeZone(x, y, r) || (SP.tours && Math.hypot(x - SP.tours[0], y - SP.tours[1]) < 34)) && placeKeep(x, y, r);
  if (RELIEF.h && RELIEF.h.length) buildTown(keep);              // les vraies maisons de Saint-Céré (cadastre)
  else RELIEF.b.forEach((b, bi) => {
    let pts = []; for (let i = 1; i < b.length; i += 2) pts.push(tP(b[i], b[i + 1]));
    let hmin = 9, hmax = 0, sx = 0, sy = 0;
    for (let i = 1; i < b.length; i += 2) { const hh = hAt(b[i] / 10, b[i + 1] / 10); hmin = Math.min(hmin, hh); hmax = Math.max(hmax, hh); sx += b[i] / 10; sy += b[i + 1] / 10; }
    if (!keep(sx / (pts.length), sy / (pts.length))) return;
    const h = b[0] / 10 * MMW, y0 = TOP + hmin - .006, y1 = TOP + hmax + h;
    const nv0 = pos.length;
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
    for (let k = nv0; k < pos.length; k += 3) bb.push(y0 + .006);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
  g.setAttribute('bb', new THREE.Float32BufferAttribute(bb, 1));
  // une face de toit plat qui regarderait vers le bas : on la retourne
  const P = g.attributes.position, N = g.attributes.normal;
  for (let i = 0; i < P.count; i += 3) if (N.getY(i) < -.5) {
    for (let k = 0; k < 3; k++) N.setXYZ(i + k, -N.getX(i + k), -N.getY(i + k), -N.getZ(i + k));
    const t = [P.getX(i + 1), P.getY(i + 1), P.getZ(i + 1)]; P.setXYZ(i + 1, P.getX(i + 2), P.getY(i + 2), P.getZ(i + 2)); P.setXYZ(i + 2, ...t);
  }
  // fenêtres peintes sur les murs (calculées dans le shader) ; la nuit, une sur deux s'allume
  const hm = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .78, metalness: 0});
  hm.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, {uNight: U_NIGHT, uMM: {value: MMW}});
    sh.vertexShader = 'attribute float bb; varying float vBB; varying vec3 vHP; varying vec3 vHN;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHP = position; vHN = normal; vBB = bb;');
    sh.fragmentShader = 'uniform float uNight, uMM; varying float vBB; varying vec3 vHP; varying vec3 vHN;\nfloat hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n' +
      sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float isWall = 1. - step(.35, abs(vHN.y));
        vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
        float u = dot(vHP.xz, dirW) / (uMM * .95), v = (vHP.y - vBB) / uMM;
        vec2 cell = vec2(floor(u), floor(dot(vHP.xz, vec2(vHN.x, vHN.z)) / uMM * 3.));
        float win = isWall * step(.28, fract(u)) * step(fract(u), .72) * step(.42, v) * step(v, .9);
        float lit = step(.48, hh(cell + floor(vHP.y / uMM * .3)));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.24, .29, .36), win * .85);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`);
  };
  if (!(RELIEF.h && RELIEF.h.length)) {
    const houses = new THREE.Mesh(g, hm);
    houses.castShadow = true; houses.receiveShadow = true; scene.add(houses); reliefParts.houses = houses;
  }

  // ---------------------------------------------------------------- arbres (2 maillages instanciés : feuillage + tronc), qui ondulent au vent
  const SPt = RELIEF.spots || {};
  const T = RELIEF.t.filter(([x, y]) => !(SPt.tours && Math.hypot(x / 10 - SPt.tours[0], y / 10 - SPt.tours[1]) < 30) && placeKeep(x / 10, y / 10, 1) && !cafeZone(x / 10, y / 10, 1)), n = T.length;   // pas d'arbre dans un lieu important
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
    const [x, y, r, hex] = T[i], [wx, wz] = tP(x, y), R = r / 10 * U * 1.18 * (.9 + jit(i, 11) * .25), gh = TOP + hAt(x / 10, y / 10);
    const th = R * (.9 + jit(i, 12) * .5);                       // hauteur du tronc
    e.set(0, jit(i, 13) * 6.28, 0); q.setFromEuler(e);
    m.compose(new THREE.Vector3(wx, gh + th + R * .62, wz), q, new THREE.Vector3(R, R * (.95 + jit(i, 14) * .3), R)); crowns.setMatrixAt(i, m);
    m.compose(new THREE.Vector3(wx, gh - .01, wz), q, new THREE.Vector3(R * .55, th + R * .3 + .01, R * .55)); trunks.setMatrixAt(i, m);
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
    const ring = a => {                               // points resserrés (tous les ~6 mm) pour que la piste épouse les collines
      const v = [], n = a.length / 2;
      for (let i = 0; i < n; i++) {
        const [x0, z0] = tP(a[2 * i], a[2 * i + 1]), [x1, z1] = tP(a[(2 * i + 2) % a.length], a[(2 * i + 3) % a.length]);
        const k = TER ? Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / .06)) : 1;
        for (let j = 0; j < k; j++) v.push(new THREE.Vector2(x0 + (x1 - x0) * j / k, -(z0 + (z1 - z0) * j / k)));
      }
      return v;
    };
    const sh = new THREE.Shape(ring(poly[0])); for (let k = 1; k < poly.length; k++) sh.holes.push(new THREE.Path(ring(poly[k])));
    const geo = new THREE.ExtrudeGeometry(sh, {depth: RH * .4, bevelEnabled: true, bevelThickness: RH * .3, bevelSize: RH * .5, bevelSegments: 1, curveSegments: 2});
    geo.rotateX(-Math.PI / 2); geo.translate(0, RH * .3, 0); roadGeos.push(geo);
  }
  if (roadGeos.length) {
    const rg = mergeGeos(roadGeos); planarUV(rg);
    if (TER) { const p = rg.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + hW(p.getX(i), p.getZ(i))); }
    rg.computeVertexNormals();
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
    g.font = `400 ${size}px "Lilita One", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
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
    const cafe = c === 59 && RELIEF && RELIEF.spots && RELIEF.spots.cafe;
    s.position.copy(cafe ? bw(cafe[0], cafe[1] - 4, TOP + .5) : bw(at[0], at[1] - (big ? 30 : 22), TOP + (big ? .42 : .34)));
    s.renderOrder = 4; s.userData = {base: s.position.y, ph: jit(signs.length, 8) * 6, col: col3(col), big: !!big};
    scene.add(s); signs.push(s);
  }
}
let townLights = null;
function buildTownLights() {
  const L = (TILES._lights || []).filter(([x, y]) => placeKeep(x, y) && !cafeZone(x, y)); if (!L.length) return;
  const geo = new THREE.BufferGeometry(), pos = new Float32Array(L.length * 3), ph = new Float32Array(L.length), col = new Float32Array(L.length * 3);
  const pal = [[1, .7, .32], [1, .58, .22], [1, .8, .48], [.95, .5, .2]];
  L.forEach(([x, y], i) => { const v = bw(x, y, TOP + .07); pos.set([v.x, v.y, v.z], i * 3); ph[i] = jit(i, 30) * 6.28; col.set(pal[i % 4], i * 3); });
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
  shadowDirty = true;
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
  for (const [m, k, b0] of placeNight) m.emissiveIntensity = (b0 || 0) + k * smooth(.3, .9, n);
  if (grade) grade.uniforms.uNight.value = n;
}
function setNight(target, force) {
  if (podiumG && !force) return;                              // pendant la cérémonie, c'est la nuit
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
      const fl = TER ? TOP + hW(this.pos[i * 3], this.pos[i * 3 + 2]) : TOP;
      if (this.pos[i * 3 + 1] < fl) { this.pos[i * 3 + 1] = fl; this.vel[i * 3 + 1] *= -.3; }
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
    this.alive = 0; this.cur = 0; this.mesh.visible = false;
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
    this.mesh.instanceColor.needsUpdate = true; this.alive = 1; this.mesh.visible = true; request();
  }
  update(dt) {
    if (!this.alive) return false;
    let any = 0;
    for (let i = 0; i < this.n; i++) {
      const p = this.p[i]; if (p.life <= 0) continue;
      any = 1; p.life -= dt;
      p.vel.y -= 4.2 * dt; p.vel.multiplyScalar(Math.exp(-1.9 * dt)); p.vel.y = Math.max(p.vel.y, -.55);
      p.pos.addScaledVector(p.vel, dt); p.pos.x += Math.sin(p.ang * .7) * dt * .25;
      const fl = (TER ? gY(p.pos) : TOP) + .005;
      if (p.pos.y < fl) { p.pos.y = fl; p.vel.set(0, 0, 0); p.spin *= .9; }
      p.ang += p.spin * dt; this.q.setFromAxisAngle(p.ax, p.ang);
      const s = p.life < .5 ? Math.max(0, p.life / .5) : 1;
      this.m4.compose(p.pos, this.q, this.one.clone().multiplyScalar(s)); this.mesh.setMatrixAt(i, this.m4);
      if (p.life <= 0) { this.m4.compose(this.zero, this.q, new THREE.Vector3(0, 0, 0)); this.mesh.setMatrixAt(i, this.m4); }
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.alive = any; if (!any) this.mesh.visible = false; return !!any;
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

// ---------------------------------------------------------------- les figurines : socle lumineux, corps laqué à la couleur du perso,
// tête-médaillon avec sa photo (toujours tournée vers toi) et un petit accessoire qui raconte son pouvoir
const HY = .9, MAU_Y = 1.36;                       // hauteur du centre de la tête, et de Maurice au-dessus
let figGeo = null;
function figGeos() {
  if (figGeo) return figGeo;
  const torso = [[0, .06], [.175, .06], [.195, .08], [.19, .13], [.155, .2], [.132, .28], [.136, .36], [.156, .45], [.176, .52], [.182, .56], [.168, .6], [.125, .635], [.065, .66], [0, .67]];
  figGeo = {
    base: new THREE.CylinderGeometry(.25, .275, .06, 48), ring: new THREE.TorusGeometry(.258, .014, 10, 64),
    torso: new THREE.LatheGeometry(torso.map(([r, y]) => new THREE.Vector2(r, y)), 48), collar: new THREE.TorusGeometry(.13, .028, 12, 40),
    disc: new THREE.CylinderGeometry(.215, .215, .075, 56), face: new THREE.CircleGeometry(.178, 56), rim: new THREE.TorusGeometry(.196, .02, 12, 64),
    neck: new THREE.CylinderGeometry(.045, .06, .14, 16),
  };
  return figGeo;
}
function photoTex(name, col) {                    // la photo, carrée, pour la face du médaillon
  const t = canvasTex(256, 256, g => { g.fillStyle = col; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.font = '400 150px "Lilita One",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(name[0], 128, 140); });
  if (opt.photos && opt.photos[name]) { const im = new Image(); im.onload = () => { const g = t.image.getContext('2d'); g.drawImage(im, 0, 0, 256, 256); t.needsUpdate = true; request(); }; im.src = opt.photos[name]; }
  return t;
}
const GOLD = () => new THREE.MeshStandardMaterial({color: '#f4c34a', metalness: .85, roughness: .28});
const paint = (c, o) => new PhysM({color: c, roughness: .32, clearcoat: 1, clearcoatRoughness: .15, ...(o || {})});
function accessory(n, col) {                      // l'accessoire de chaque pote (choisis par Reda), en quelques formes simples
  const a = new THREE.Group(), head = new THREE.Group(), out = {body: a, head, ticks: []};
  const add = (grp, geo, mat, x, y, z, rx, ry, rz) => { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; grp.add(o); return o; };
  const m = (...q) => add(a, ...q), h = (...q) => add(head, ...q);
  const gold = GOLD(), blk = paint('#1b1b20'), white = paint('#f6f4ee', {clearcoat: .4, roughness: .45});
  const sub = (x, y, z, rx, ry, rz) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(rx || 0, ry || 0, rz || 0); a.add(g); return g; };
  if (n === 'Reda') {                              // gants de boxe, en garde devant le menton
    const red = paint('#b3141e', {roughness: .25}), cuff = paint('#f4f1ea', {roughness: .5});
    for (const sx of [-1, 1]) {
      const g = sub(sx * .115, .5, .14, -.35, sx * -.25, sx * .25);
      add(g, new THREE.SphereGeometry(.072, 20, 16), red, 0, .02, 0).scale.set(1, 1.18, 1.08);
      add(g, new THREE.SphereGeometry(.032, 12, 10), red, sx * -.055, -.005, .035);
      add(g, new THREE.CylinderGeometry(.05, .055, .055, 18), cuff, 0, -.075, -.01);
    }
  } else if (n === 'Lucas V.') {                   // ballon de rugby sous le bras
    const prof = []; for (let i = 0; i <= 16; i++) { const t = i / 16; prof.push(new THREE.Vector2(Math.max(.004, Math.sin(Math.PI * t) ** .9 * .068), (t - .5) * .23)); }
    const tex = canvasTex(128, 64, g => { g.fillStyle = '#f7f5ef'; g.fillRect(0, 0, 128, 64); g.fillStyle = col; g.fillRect(0, 17, 128, 7); g.fillRect(0, 40, 128, 7); g.fillStyle = '#c8c2b4'; for (let x = 0; x < 128; x += 32) g.fillRect(x, 0, 1.5, 64); });
    m(new THREE.LatheGeometry(prof, 24), new PhysM({map: tex, roughness: .5, clearcoat: .4}), .2, .38, .05, .2, 0, -.9);
  } else if (n === 'Quentin') {                    // le clap de cinéma
    const g = sub(.21, .45, .05, 0, -.35, -.18);
    const slate = canvasTex(128, 96, x => { x.fillStyle = '#1c1c22'; x.fillRect(0, 0, 128, 96); x.strokeStyle = '#eee'; x.lineWidth = 2; x.strokeRect(6, 6, 116, 84); x.beginPath(); x.moveTo(6, 36); x.lineTo(122, 36); x.moveTo(6, 62); x.lineTo(122, 62); x.moveTo(64, 36); x.lineTo(64, 90); x.stroke(); x.fillStyle = '#fff'; x.font = '700 15px sans-serif'; x.fillText('MAURY', 34, 28); x.font = '600 12px sans-serif'; x.fillText('SCÈNE 1', 10, 55); x.fillText('PRISE 3', 70, 55); });
    const stripes = canvasTex(128, 24, x => { for (let i = -2; i < 10; i++) { x.fillStyle = i % 2 ? '#fff' : '#111'; x.beginPath(); x.moveTo(i * 16, 24); x.lineTo(i * 16 + 16, 24); x.lineTo(i * 16 + 28, 0); x.lineTo(i * 16 + 12, 0); x.fill(); } });
    add(g, new THREE.BoxGeometry(.17, .12, .014), [blk, blk, blk, blk, new THREE.MeshStandardMaterial({map: slate, roughness: .6}), blk], 0, 0, 0);
    add(g, new THREE.BoxGeometry(.17, .03, .014), [blk, blk, blk, blk, new THREE.MeshStandardMaterial({map: stripes, roughness: .5}), blk], 0, .077, 0);
    const lid = new THREE.Group(); lid.position.set(-.085, .094, 0); lid.rotation.z = .42; g.add(lid);
    add(lid, new THREE.BoxGeometry(.17, .03, .014), [blk, blk, blk, blk, new THREE.MeshStandardMaterial({map: stripes, roughness: .5}), blk], .085, .015, 0);
  } else if (n === 'Nathan') {                     // la caméra de cinéma à bobines, sur l'épaule
    const g = sub(.2, .56, .02, 0, .25, 0), dark = paint('#2a2a30', {roughness: .35}), reelM = paint('#3a3a42', {metalness: .6, roughness: .3});
    add(g, new THREE.BoxGeometry(.09, .085, .16), dark, 0, 0, 0);
    for (const [z, r] of [[.05, .052], [-.055, .048]]) {
      add(g, new THREE.CylinderGeometry(r, r, .018, 24), reelM, 0, .095, z, 0, 0, Math.PI / 2);
      add(g, new THREE.CylinderGeometry(.012, .012, .022, 10), gold, 0, .095, z, 0, 0, Math.PI / 2);
    }
    add(g, new THREE.CylinderGeometry(.028, .034, .07, 18), dark, 0, -.005, .11, Math.PI / 2, 0, 0);
    add(g, new THREE.CylinderGeometry(.024, .024, .004, 18), new THREE.MeshStandardMaterial({color: '#5ab0ff', emissive: '#2a6fd0', emissiveIntensity: .8, roughness: .1}), 0, -.005, .146, Math.PI / 2, 0, 0);
  } else if (n === 'Flo') {                        // au volant de son tracteur
    out.tractor = true;
    const body = paint(col, {roughness: .3}), tyre = new THREE.MeshStandardMaterial({color: '#1d1d1f', roughness: .85}), rim = paint('#f3c33a', {roughness: .35});
    const wheel = (x, y, z, r, w) => {
      add(a, new THREE.CylinderGeometry(r, r, w, 28), tyre, x, y, z, 0, 0, Math.PI / 2);
      add(a, new THREE.CylinderGeometry(r * .58, r * .58, w + .006, 20), rim, x, y, z, 0, 0, Math.PI / 2);
      add(a, new THREE.CylinderGeometry(r * .18, r * .18, w + .014, 10), tyre, x, y, z, 0, 0, Math.PI / 2);
    };
    wheel(.235, .135, -.05, .135, .075); wheel(-.235, .135, -.05, .135, .075);
    wheel(.165, .075, .27, .075, .055); wheel(-.165, .075, .27, .075, .055);
    m(new THREE.BoxGeometry(.2, .13, .26), body, 0, .16, .2);                                   // le capot
    m(new THREE.BoxGeometry(.21, .02, .27), body, 0, .235, .2);
    m(new THREE.BoxGeometry(.16, .08, .012), paint('#2b2b30'), 0, .16, .335);                    // calandre
    m(new THREE.BoxGeometry(.3, .05, .16), body, 0, .11, -.04);                                 // le châssis sous le siège
    for (const sx of [-1, 1]) m(new THREE.TorusGeometry(.15, .018, 8, 24, Math.PI), body, sx * .235, .135, -.05, 0, Math.PI / 2, 0);   // garde-boue
    m(new THREE.CylinderGeometry(.013, .013, .2, 10), paint('#2b2b30', {metalness: .6}), .07, .32, .26);   // pot d'échappement
    m(new THREE.TorusGeometry(.045, .008, 8, 24), paint('#2b2b30'), 0, .42, .15, -1.0, 0, 0);    // volant
    m(new THREE.CylinderGeometry(.008, .008, .12, 8), paint('#2b2b30'), 0, .36, .19, -1.0, 0, 0);
  } else if (n === 'Paul') {                       // pilier de comptoir : sa chope
    m(new THREE.CylinderGeometry(.055, .05, .13, 20), paint('#f2a71e', {roughness: .2}), .22, .3, .06);
    m(new THREE.SphereGeometry(.058, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), paint('#fff6df', {clearcoat: 0, roughness: .9}), .22, .365, .06);
    m(new THREE.TorusGeometry(.035, .011, 8, 16, Math.PI), paint('#f2a71e'), .275, .3, .06, 0, 0, -Math.PI / 2);
  } else if (n === 'Momo') {                       // la blouse blanche du labo
    out.torso = '#f3f2ed'; out.collar = col;
    const coat = paint('#e9e8e2', {roughness: .5});
    const vee = new THREE.Shape([new THREE.Vector2(-.075, .1), new THREE.Vector2(.075, .1), new THREE.Vector2(0, -.06)]);
    m(new THREE.ShapeGeometry(vee), paint(col), 0, .52, .168, -.28, 0, 0);                         // la chemise sous la blouse
    m(new THREE.BoxGeometry(.018, .085, .01), paint('#26262c'), 0, .52, .178, -.28, 0, 0);         // cravate
    for (const sx of [-1, 1]) m(new THREE.BoxGeometry(.04, .17, .014), coat, sx * .055, .52, .17, -.26, 0, sx * .42);   // revers
    m(new THREE.BoxGeometry(.05, .045, .01), coat, -.08, .44, .155, -.15, -.3, 0);              // poche
    m(new THREE.CylinderGeometry(.006, .006, .06, 8), paint('#2f6fe0'), -.07, .47, .158, 0, 0, .08);
    for (let i = 0; i < 3; i++) m(new THREE.SphereGeometry(.009, 8, 6), paint('#cfcfcf'), 0, .3 + i * .065, .175 - i * .01);
  } else if (n === 'Lucas M.') {                   // le commissaire : casquette, insigne, ceinturon
    out.torso = '#22306e';
    const navy = paint('#1d2a5c'); h(new THREE.CylinderGeometry(.15, .13, .07, 28), navy, 0, .23, 0);
    h(new THREE.CylinderGeometry(.11, .11, .015, 24, 1, false, 0, Math.PI), paint('#111'), 0, .2, .04, 0, Math.PI / 2, 0);
    h(new THREE.CircleGeometry(.025, 6), gold, 0, .235, .133);
    const star = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? .02 : .045, an = i / 10 * Math.PI * 2 + Math.PI / 2; star[i ? 'lineTo' : 'moveTo'](Math.cos(an) * r, Math.sin(an) * r); }
    m(new THREE.ExtrudeGeometry(star, {depth: .008, bevelEnabled: false}), gold, -.07, .48, .155, -.15, -.4, 0);   // l'insigne
    m(new THREE.TorusGeometry(.198, .02, 8, 40), paint('#151515'), 0, .2, 0, Math.PI / 2, 0, 0);  // ceinturon
    m(new THREE.BoxGeometry(.05, .035, .015), gold, 0, .2, .2);
  } else if (n === 'Lilian') {                     // le cerveau : toque de diplômé et erlenmeyer qui fume
    const blk2 = paint('#1b1b22'); h(new THREE.BoxGeometry(.26, .018, .26), blk2, 0, .27, 0, 0, Math.PI / 4, 0);
    h(new THREE.CylinderGeometry(.09, .1, .06, 20), blk2, 0, .24, 0);
    h(new THREE.CylinderGeometry(.006, .006, .1, 6), paint('#f4c34a'), .1, .23, .1);
    const fl = [[0, 0], [.058, 0], [.06, .008], [.022, .1], [.018, .105], [.018, .15], [.023, .158], [0, .158]];
    const g = sub(.21, .3, .06, 0, 0, -.12);
    add(g, new THREE.LatheGeometry(fl.map(([r, y]) => new THREE.Vector2(r, y)), 24), new PhysM({color: '#dff4ff', transparent: true, opacity: .38, roughness: .05, clearcoat: 1, depthWrite: false}), 0, 0, 0);
    const liq = [[0, .004], [.052, .004], [.036, .05], [0, .05]];
    add(g, new THREE.LatheGeometry(liq.map(([r, y]) => new THREE.Vector2(r, y)), 24), new THREE.MeshStandardMaterial({color: '#3dff9a', emissive: '#22e07a', emissiveIntensity: 1.1, roughness: .3}), 0, 0, 0);
    out.ticks.push(bubbles(g, .17, '#9dffc9'));
  } else if (n === 'Kilian') {                     // le compétiteur : ballon de foot au pied
    const tex = canvasTex(256, 128, g => {
      g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#18181c';
      const V = []; const t = (1 + Math.sqrt(5)) / 2;
      for (const [x, y, z] of [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]]) V.push([x, y, z]);
      for (const [x, y, z] of V) { const l = Math.hypot(x, y, z), lat = Math.asin(y / l), lon = Math.atan2(z, x);
        for (const off of [-256, 0, 256]) { const u = (lon / (2 * Math.PI) + .5) * 256 + off, v = (.5 - lat / Math.PI) * 128, sx = 13 / Math.max(.25, Math.cos(lat));
          g.beginPath(); for (let k = 0; k < 5; k++) { const an = k / 5 * Math.PI * 2 - Math.PI / 2; g.lineTo(u + Math.cos(an) * sx, v + Math.sin(an) * 13); } g.fill(); } }
    });
    m(new THREE.SphereGeometry(.075, 28, 20), new PhysM({map: tex, roughness: .4, clearcoat: .6}), .2, .075, .16, .4, .8, 0);
  } else if (n === 'Isma') {                       // l'ambianceur : la buzz cut et la clope
    const fuzz = canvasTex(64, 64, g => { g.fillStyle = '#1e1812'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${70 + Math.random() * 40},${50 + Math.random() * 30},.5)`; g.fillRect(Math.random() * 64, Math.random() * 64, 1, 1.6); } });
    fuzz.wrapS = fuzz.wrapT = THREE.RepeatWrapping; fuzz.repeat.set(4, 1);
    const hair = h(new THREE.TorusGeometry(.232, .036, 10, 40, Math.PI * .7), new THREE.MeshStandardMaterial({map: fuzz, roughness: .95}), 0, -.004, 0, 0, 0, Math.PI * .15);
    hair.scale.set(1, 1, 1.5);
    const cig = new THREE.Group(); cig.position.set(.035, -.085, .05); cig.rotation.set(0, -.5, -.32); head.add(cig);
    add(cig, new THREE.CylinderGeometry(.0075, .0075, .03, 10), paint('#d99a4e', {roughness: .7}), .015, 0, 0, 0, 0, Math.PI / 2);
    add(cig, new THREE.CylinderGeometry(.0075, .0075, .075, 10), paint('#fbfaf6', {roughness: .7}), .067, 0, 0, 0, 0, Math.PI / 2);
    add(cig, new THREE.CylinderGeometry(.0078, .0078, .01, 10), new THREE.MeshStandardMaterial({color: '#ff6a1a', emissive: '#ff4a0a', emissiveIntensity: 3}), .108, 0, 0, 0, 0, Math.PI / 2);
    out.ticks.push(bubbles(cig, 0, '#d8d8d8', .112, true));
  }
  const BIG = {Reda: 1.2, 'Lucas V.': 1.45, Quentin: 1.5, Nathan: 1.45, Paul: 1.35, Lilian: 1.45, Kilian: 1.45}[n];
  if (BIG) for (const c of a.children) { c.scale.multiplyScalar(BIG); if (Math.abs(c.position.x) > .1) c.position.x *= 1.1; }
  return out;
}
function bubbles(parent, y0, colr, x0 = 0, smoke = false) {     // petites bulles (erlenmeyer) ou volutes de fumée (clope), purement décoratives
  const list = [];
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({map: softTex(), color: colr, transparent: true, depthWrite: false, opacity: 0}));
    sp.renderOrder = 6; parent.add(sp); list.push(sp);
  }
  return t => {
    list.forEach((sp, i) => {
      const k = ((t * (smoke ? .35 : .55)) + i / list.length) % 1;
      sp.position.set(x0 + Math.sin(k * 6 + i) * (smoke ? .02 + k * .03 : .008), y0 + k * (smoke ? .2 : .09), Math.cos(k * 5 + i) * .01);
      const s = smoke ? .03 + k * .07 : .018 + k * .012; sp.scale.set(s, s, 1);
      sp.material.opacity = Math.sin(Math.PI * k) * (smoke ? .55 : .8);
    });
  };
}
function makeFigure(n) {
  const G = figGeos(), col = opt.pawnColors[n] || opt.colors[n] || '#888';
  const body = new THREE.Group();
  const base = new THREE.Mesh(G.base, new THREE.MeshStandardMaterial({color: '#1c1410', roughness: .45, metalness: .2})); base.position.y = .03; base.castShadow = base.receiveShadow = true; base.userData.keep = true; body.add(base);
  const ring = new THREE.Mesh(G.ring, new THREE.MeshStandardMaterial({color: col, emissive: col, emissiveIntensity: .9, roughness: .4})); ring.rotation.x = Math.PI / 2; ring.position.y = .062; ring.userData.keep = true; body.add(ring);
  const acc = accessory(n, col), tc = acc.torso || col;
  const torso = new THREE.Mesh(G.torso, paint(tc, {sheen: .5, sheenColor: col3('#ffffff')})); torso.castShadow = true; body.add(torso);
  const collar = new THREE.Mesh(G.collar, paint(acc.collar || '#fff8e6')); collar.rotation.x = Math.PI / 2; collar.position.y = .625; collar.castShadow = true; body.add(collar);
  const neck = new THREE.Mesh(G.neck, paint(acc.collar || tc)); neck.position.y = .72; body.add(neck);
  // la tête-médaillon : disque de couleur, cerclé d'or, photo devant, initiale derrière
  const head = new THREE.Group(); head.position.y = HY;
  const disc = new THREE.Mesh(G.disc, paint(col)); disc.rotation.x = Math.PI / 2; disc.castShadow = true; head.add(disc);
  const face = new THREE.Mesh(G.face, new THREE.MeshStandardMaterial({map: photoTex(n, col), roughness: .55})); face.position.z = .039; head.add(face);
  const rimF = new THREE.Mesh(G.rim, GOLD()); rimF.position.z = .036; head.add(rimF);
  const rimB = rimF.clone(); rimB.position.z = -.036; head.add(rimB);
  body.add(acc.body); head.add(acc.head);
  if (acc.tractor) { torso.scale.setScalar(.82); torso.position.set(0, .08, -.05); collar.position.set(0, .57, -.05); collar.scale.setScalar(.82); neck.position.set(0, .66, -.05); head.position.y = HY - .04; }
  return {body, head, ticks: acc.ticks};
}

// ---------------------------------------------------------------- les figurines sculptées (modèles 3D texturés, un fichier par pote)
// Tant qu'un pote n'a pas la sienne, il garde la figurine « médaillon ». Chargées seulement pour les joueurs de la partie.
const FIG3D = /fig3d/.test(QS) ? {Reda: 'models/fig_reda.glb?v=2'} : {};   // pour l'instant : des pièces pour tout le monde (figurines 3D en réserve)
const FIG_H = 1.12;                                   // hauteur de la figurine posée sur son socle
let gltfL = null;
function loadFig3D(n) {
  const P = pawns[n], url = FIG3D[n];
  if (!P || !url || P.fig3d) return;
  P.fig3d = 'loading';
  if (!gltfL) { gltfL = new GLTFLoader(); gltfL.setMeshoptDecoder(MeshoptDecoder); }
  gltfL.load(url, gl => {
    const m = gl.scene, box = new THREE.Box3().setFromObject(m), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const k = FIG_H / size.y; m.scale.setScalar(k); m.position.set(-c.x * k, -box.min.y * k + .058, -c.z * k);
    m.traverse(o => {
      if (!o.isMesh) return;
      o.castShadow = true;
      const mt = o.material; if (mt && mt.isMeshStandardMaterial) { mt.envMapIntensity = 1.0; if (mt.map) mt.map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); }
    });
    const turn = new THREE.Group(); turn.add(m);
    for (const ch of P.body.children) if (!ch.userData.keep) ch.visible = false;
    for (const ch of P.sp.children) ch.visible = false;
    P.body.add(turn); P.fig = turn; P.ticks = []; P.fig3d = true; P.mauY = FIG_H + .22; P.mau.position.y = P.mauY; P.coin = false;
    if (gl.animations && gl.animations.length) {      // figurine articulée : la course se joue quand elle se déplace
      P.mixer = new THREE.AnimationMixer(m); P.acts = {}; P.runW = 0;
      for (const c of gl.animations) {
        // on ne garde que les rotations (et la hauteur du bassin) : la même course pourra servir à tous les potes
        const tracks = c.tracks.filter(tr => tr.name.endsWith('.quaternion') || (/^Hips\.position$/.test(tr.name)));
        const clip = new THREE.AnimationClip(/run/i.test(c.name) ? 'run' : c.name, c.duration, tracks);
        const a = P.mixer.clipAction(clip); a.setEffectiveWeight(0); a.play(); P.acts[clip.name] = a;
      }
    }
    request();
  }, undefined, () => { P.fig3d = 'err'; });
}

// ---------------------------------------------------------------- les pions « pièces » : un jeton épais à la couleur du pote, sa photo sur le dessus,
// presque à plat sur le plateau et légèrement incliné vers toi pour qu'on le reconnaisse
const COIN_R = .28, COIN_H = .075, COIN_TILT = .38;
let coinGeo = null;
function coinFaceTex(n, col) {
  const S = 512, cv = document.createElement('canvas'); cv.width = cv.height = S;
  const g = cv.getContext('2d'), t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const draw = im => {
    g.clearRect(0, 0, S, S);
    g.fillStyle = col; g.beginPath(); g.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); g.fill();
    const ri = S * .41;
    g.save(); g.beginPath(); g.arc(S / 2, S / 2, ri, 0, Math.PI * 2); g.clip();
    if (im) g.drawImage(im, S / 2 - ri, S / 2 - ri, ri * 2, ri * 2);
    else { g.fillStyle = '#fff'; g.font = '400 220px "Lilita One",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n[0], S / 2, S / 2 + 14); }
    const sh = g.createRadialGradient(S / 2, S / 2, ri * .72, S / 2, S / 2, ri); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)');
    g.fillStyle = sh; g.fillRect(0, 0, S, S); g.restore();
    g.lineWidth = S * .022; g.strokeStyle = '#fff6dc'; g.beginPath(); g.arc(S / 2, S / 2, ri + S * .011, 0, Math.PI * 2); g.stroke();
    g.lineWidth = S * .012; g.strokeStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - S * .02, 0, Math.PI * 2); g.stroke();
    t.needsUpdate = true; request();
  };
  draw(null);
  if (opt.photos && opt.photos[n]) { const im = new Image(); im.onload = () => draw(im); im.src = opt.photos[n]; }
  return t;
}
function makeCoin(n) {
  const col = opt.pawnColors[n] || opt.colors[n] || '#888';
  if (!coinGeo) coinGeo = {body: new THREE.CylinderGeometry(COIN_R, COIN_R * .97, COIN_H, 64), face: new THREE.CircleGeometry(COIN_R * .985, 64), bevel: new THREE.TorusGeometry(COIN_R * .985, .012, 10, 72)};
  const body = new THREE.Group(), pivot = new THREE.Group(), tilt = new THREE.Group();
  pivot.position.y = COIN_R * Math.sin(COIN_TILT) + COIN_H / 2 * Math.cos(COIN_TILT) + .004;
  tilt.rotation.x = COIN_TILT; pivot.add(tilt); body.add(pivot);
  const side = new PhysM({color: col, roughness: .28, clearcoat: 1, clearcoatRoughness: .12, sheen: .4, sheenColor: col3('#ffffff')});
  const bottom = new THREE.MeshStandardMaterial({color: '#22160f', roughness: .6});
  const disc = new THREE.Mesh(coinGeo.body, [side, side, bottom]); disc.castShadow = true; tilt.add(disc);
  const face = new THREE.Mesh(coinGeo.face, new PhysM({map: coinFaceTex(n, col), roughness: .38, clearcoat: .7, clearcoatRoughness: .2}));
  face.rotation.x = -Math.PI / 2; face.position.y = COIN_H / 2 + .0015; tilt.add(face);
  const bevel = new THREE.Mesh(coinGeo.bevel, GOLD()); bevel.rotation.x = Math.PI / 2; bevel.position.y = COIN_H / 2; tilt.add(bevel);
  const head = new THREE.Group(); head.position.y = .3;
  return {body, head, ticks: [], pivot};
}
let beam, beamMat, ringMat, ring, beacon, goldPint;
function makePawns() {
  const geo = pawnGeometry();
  NAMES.forEach((n, i) => {
    const g = new THREE.Group();
    const fig = makeCoin(n), body = fig.body, sp = fig.head;
    g.add(body); g.add(sp); g.scale.setScalar(.84);
    const mau = new THREE.Mesh(chipGeo, chipMats); mau.scale.setScalar(.62); mau.position.set(.24, .55, 0); mau.rotation.set(.9, 0, .3); mau.visible = false; mau.castShadow = true; g.add(mau);
    g.position.copy(bw(728, 768, TOP + TT)); scene.add(g);
    const quad = makeQuad(); g.add(quad); const crates = makeCrates(); g.add(crates);
    pawns[n] = {g, body, sp, mau, quad, crates, at: g.position.clone(), key: null, i, sq: 0, sqv: 0, lift: 0, tsc: .84, ticks: fig.ticks, hy: fig.head.position.y, fig: fig.pivot, coin: true, mauY: .55};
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
  // la « pinte en or » (événement de manche) : une chope dorée qui tourne au-dessus de sa case
  goldPint = new THREE.Group(); goldPint.visible = false; goldPint.scale.setScalar(1.6); scene.add(goldPint);
  const gm = new THREE.MeshStandardMaterial({color: '#ffc83a', metalness: .85, roughness: .22, emissive: '#8a5200', emissiveIntensity: .8});
  const mug = new THREE.Group(); mug.position.y = .42; goldPint.add(mug);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(.14, .115, .32, 28), gm); glass.castShadow = true; mug.add(glass);
  const foam = new THREE.Mesh(new THREE.SphereGeometry(.145, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({color: '#fff6df', roughness: .85, emissive: '#5a4a2a', emissiveIntensity: .35}));
  foam.position.y = .15; foam.scale.y = .7; mug.add(foam);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.085, .026, 10, 20, Math.PI), gm); handle.rotation.z = -Math.PI / 2; handle.position.set(.14, 0, 0); mug.add(handle);
  const gring = new THREE.Mesh(new THREE.RingGeometry(.24, .32, 48), new THREE.MeshBasicMaterial({color: '#ffd34a', transparent: true, opacity: .85, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}));
  gring.rotation.x = -Math.PI / 2; gring.position.y = .004; goldPint.add(gring);
  goldPint.userData = {mug, gring};
}
let lastS = null;
function spotKey(p) { return p.hosp ? 'h' : p.jail ? 'j' : p.rank ? 'end' : p.pos; }
function tileTop() { return TOP + TT; }
const crowdScale = n => n <= 1 ? 1.1 : n <= 2 ? .96 : n <= 4 ? .84 : .7;   // plus on est serrés sur une case, plus les figurines rétrécissent
function pawnTarget(p) {
  const S = lastS; const key = spotKey(p);
  const base = key === 'h' ? BOARD.hosp : key === 'j' ? BOARD.comico : key === 'end' ? BOARD.pos[59] : BOARD.pos[key];
  const same = S ? S.players.filter(q => spotKey(q) === key) : [p];
  const k = same.indexOf(p), n = same.length;
  let ox = 0, oy = 8;
  if (n > 1) { const a = (k / n) * Math.PI * 2 - Math.PI / 4, r = 25 * (n > 4 ? 1.4 : 1); ox = Math.cos(a) * r; oy = Math.sin(a) * r; }
  const v = bw(base[0] + ox, base[1] + oy, tileTop()); v.crowd = n; return v;
}
function tileKey(p) { const k = spotKey(p); return k === 'h' ? 'hosp' : k === 'j' ? 'comico' : k === 'end' ? '59' : String(k); }
function pressTile(k, colr) {                     // la case s'enfonce et s'illumine quand on s'y pose
  const m = tileMesh[k]; if (!m || fac() === 0) return;
  let t = 0; const id = {};
  m.userData.press = id;
  anims.add(dt => { if (m.userData.press !== id) return false; t += dt; m.position.y = m.userData.base - .014 * Math.exp(-t * 7) * Math.cos(t * 26); if (t > .7) { m.position.y = m.userData.base; return false; } return true; });
  const v = BOARD.pos[k] ? bw(BOARD.pos[k][0], BOARD.pos[k][1], tileTop() + .01) : null;
  if (v) { flashRing(v, colr, .55); fx.puff.emit({at: v, n: 7, color: '#e9dcbf', size: .07, size1: .16, speed: .7, up: .15, flat: 1.4, grav: .2, life: .5, alpha: .5}); }
}
const rings = []; let ringGeo = null;
function flashRing(at, colr, r = .6, dur = .55) {
  const m = new THREE.Mesh(ringGeo || (ringGeo = new THREE.RingGeometry(.7, 1, 48)), new THREE.MeshBasicMaterial({color: col3(colr).multiplyScalar(2), transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false}));
  m.rotation.x = -Math.PI / 2; m.position.copy(at); m.renderOrder = 6; scene.add(m);
  animate(dur, t => { const s = lerp(.15, r, easeOut(t)); m.scale.set(s, s, s); m.material.opacity = 1 - t; }, () => { scene.remove(m); m.material.dispose(); });
}
function movePawn(p, hop) {
  if (B3._freeze) return Promise.resolve();
  const P = pawns[p.n]; const to = pawnTarget(p); const key = spotKey(p); P.tsc = crowdScale(to.crowd);
  if (P.at.distanceTo(to) < .001) return;
  const from = P.g.position.clone(); P.at = to.clone();
  const far = from.distanceTo(to), k = fac();
  const dur = k === 0 ? 0 : hop ? .3 * Math.max(.35, k) : far > 2.2 ? .9 * Math.max(.4, k) : .4 * Math.max(.4, k);
  const runs = !!(P.acts && P.acts.run) && far <= 2.2;
  const h = runs ? .06 : hop ? .5 : far > 2.2 ? 1.8 : .15;
  if (runs) P.runYaw = Math.atan2(to.x - from.x, to.z - from.z) - P.g.rotation.y;
  P.key = key; if (P.anim) anims.delete(P.anim);
  const colr = opt.colors[p.n], tk = tileKey(p);
  const step = t => {
    const e = hop ? easeInOut(t) : easeOut(t);
    P.g.position.lerpVectors(from, to, e); P.g.position.y = to.y + (from.y - to.y) * (1 - e) + Math.sin(Math.PI * t) * h;
    // étirement en l'air, écrasement à l'atterrissage
    const air = Math.sin(Math.PI * t), sq = runs ? 1 : hop || far > 2.2 ? 1 + air * .14 - (t < .12 ? (1 - t / .12) * .12 : 0) : 1;
    if (runs) P.runUntil = performance.now() + 260;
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
  chipMats = [new PhysM({map: sideT, roughness: .35, clearcoat: .8}),
    texMat('img/ui/marker_pleine.webp', {Kind: PhysM, wait: '#d94a3a', roughness: .4, clearcoat: .8, clearcoatRoughness: .2}),
    texMat('img/ui/marker_vide.webp', {Kind: PhysM, wait: '#d94a3a', roughness: .4, clearcoat: .8, clearcoatRoughness: .2})];
}
function chip(face = 'pleine') {
  const m = new THREE.Mesh(chipGeo, chipMats); m.castShadow = true;
  if (face === 'vide') m.rotation.x = Math.PI;
  return m;
}
let cubeGeoShared = null, cubeMat = null;
const cubeGeo = () => cubeGeoShared || (cubeGeoShared = new RoundedBoxGeometry(CUBE, CUBE, CUBE, 2, CUBE * .16));
const CUBE_COL = {y: new THREE.Color('#ffc21a'), o: new THREE.Color('#ff7a12')};
const cubeMaterial = () => cubeMat || (cubeMat = new PhysM({color: '#ffffff', roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .08, emissive: '#3a1a00', emissiveIntensity: .35, sheen: .6, sheenColor: col3('#fff0b0')}));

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
// 4 places autour de la table : toi devant, puis les 3 joueurs qui jouent après toi (à plus de 4, les autres n'ont pas de plateau posé)
function seatOrder(me, order) { const o = order && order.length ? order : NAMES.slice(0, 4); const i = Math.max(0, o.indexOf(me)); return Array.from({length: Math.min(4, o.length)}, (_, k) => o[(i + k) % o.length]); }
const SEATS = [{x: 0, z: BW / 2 + .6 + PL_H / 2, r: 0}, {x: -(BW / 2 + 2.45 + PL_H / 2), z: 0, r: -Math.PI / 2}, {x: 0, z: -(BW / 2 + .6 + PL_H / 2), r: Math.PI}, {x: BW / 2 + .65 + PL_H / 2, z: 0, r: Math.PI / 2}];
const local = (fx_, fy, y = 0) => new THREE.Vector3((fx_ - .5) * PL_W, PL_T + y, (fy - .5) * PL_H);
function makePlates(me, order) {
  for (const k in plates) { scene.remove(plates[k].g); delete plates[k]; }
  seatOrder(me, order).forEach((n, i) => {
    const s = SEATS[i], g = new THREE.Group();
    g.position.set(s.x, 0, s.z); g.rotation.y = s.r; scene.add(g);
    const pc = col3(opt.colors[n]).multiplyScalar(.55);
    const body = new THREE.Mesh(new RoundedBoxGeometry(PL_W * .985, PL_T, PL_H * .975, 3, .06), new PhysM({color: pc, roughness: .4, clearcoat: .6}));
    body.position.y = PL_T / 2; body.castShadow = true; body.receiveShadow = true; g.add(body);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(PL_W, PL_H), texMat(`img/ui/pb_${slug(n)}.webp`, {alphaTest: .3, wait: '#efe2c6', roughness: .7}));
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
      const [x, y] = BOARD.pos[c]; card.position.copy(bw(x + 2, y - 3, tileTop() + .32)); card.rotation.order = 'YXZ'; card.rotation.x = .7;
      card.userData.float = {y: card.position.y, ph: jit(c, 3) * 6};
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({map: softTex(), color: '#ffd34a', transparent: true, opacity: .55, depthWrite: false, blending: THREE.AdditiveBlending}));
      halo.scale.set(1.25, 1.25, 1); halo.position.y = .05; card.add(halo);
      boardBits.missions.add(card);
    }
  }
  if (S.maurice && BOARD.pos[S.maurice]) {
    const [x, y] = BOARD.pos[S.maurice]; boardBits.maurice.visible = !podiumG;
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
  d6Mat = new PhysM({map: woodD, roughness: .45, clearcoat: .7, clearcoatRoughness: .25});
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
  d8Mat = new PhysM({map: at, roughness: .25, metalness: .05, flatShading: true, clearcoat: 1, clearcoatRoughness: .1});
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
    let fs = Math.round(h * .62); g.font = `400 ${fs}px "Lilita One", sans-serif`;
    const tw = g.measureText(text).width, room = w - h * .3;          // marge pour le contour et la lueur
    if (tw > room) { fs = Math.floor(fs * room / tw); g.font = `400 ${fs}px "Lilita One", sans-serif`; }
    g.textAlign = 'center'; g.textBaseline = 'middle';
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
  const land = at.clone().addScaledVector(toCam, .75).addScaledVector(right, .55); land.y = gY(land);
  const dice = vals.map((v, i) => {
    const d8 = faces > 6;
    const size = d8 ? .26 : 16 * MM;
    const m = d8 ? new THREE.Mesh(d8Geo, d8Mat) : makeD6();
    if (d8) { m.scale.setScalar(size); m.castShadow = true; }
    scene.add(m);
    const end = land.clone().addScaledVector(right, (i - (vals.length - 1) / 2) * .5).addScaledVector(toCam, (i % 2) * .12);
    end.y = gY(end) + (d8 ? size * .58 : size / 2);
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
  if (k > 0 && p) { followName = p.n; if (performance.now() > userUntil) { mode = 'follow'; showRecenter(false); followGoal(p); goal.dist *= 1.08; } }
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
    const mid = dice.reduce((v, d) => v.add(d.end), new THREE.Vector3()).multiplyScalar(1 / dice.length); mid.y = gY(mid) + .55;
    popLabel(mid, vals.length > 1 ? vals.join(' + ') : String(vals[0]), '#ffd34a', .42, 1.25);
    fx.glow.emit({at: mid.clone().setY(gY(mid) + .15), n: 18, color: '#ffd34a', hdr: 2.2, size: .07, speed: 1.6, up: .9, life: .7, grav: -1});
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
  const end = at.clone().addScaledVector(toCam, .7).addScaledVector(right, -.5); end.y = gY(end) + CHIP_T / 2;
  const start = end.clone().addScaledVector(toCam, .4); start.y = end.y + .3;
  const qEnd = new THREE.Quaternion().setFromEuler(new THREE.Euler(full ? 0 : Math.PI, jit(+full, 21) * 3, 0));
  const spins = 8 + Math.round(jit(+full, 22) * 3) * 2;      // nombre pair de demi-tours : on finit pile sur la bonne face
  const dur = k === 0 ? 0 : 1.2 * clamp(k, .45, 1.4);
  if (k > 0 && p && performance.now() > userUntil) { mode = 'follow'; showRecenter(false); followGoal(p); }
  let landed = false;
  if (k > 0 && window.SND) SND.coinSpin();
  await animate(dur, t => {
    c.position.lerpVectors(start, end, easeOut(t));
    const u = Math.min(1, t / .84);
    c.position.y = lerp(start.y, end.y, u) + 2.5 * 4 * u * (1 - u) + (t > .84 ? .07 * Math.sin((t - .84) / .16 * Math.PI) : 0);
    const r = (1 - easeOut(t)) * spins * Math.PI;
    c.quaternion.copy(qEnd).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, .2).normalize(), r));
    if (Q.ambient && t < .84 && Math.random() < .6) fx.glow.emit({at: c.position.clone(), n: 1, color: '#ffe7a0', hdr: 1.5, size: .05, speed: .1, grav: 0, life: .35});
    if (!landed && t >= .84) { landed = true; if (k > 0 && window.SND) SND.coinLand(full); if (k > 0) { shake(.25); flashRing(end.clone().setY(gY(end) + .01), full ? '#5fe08a' : '#ff6a55', .7); } }
  });
  if (k > 0) popLabel(end.clone().setY(gY(end) + .5), full ? 'PLEINE !' : 'VIDE…', full ? '#5fe08a' : '#ff6a55', .34, 1.4);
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
      fireworks(data === 1 ? 7 : data === 2 ? 4 : 3);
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
const houseDecals = {};
B3.houses = list => {                               // [[case, nom], …] : « Chez Flo » avec sa photo, posé sur la case
  if (!B3.ok) return;
  const want = new Map((list || []).map(([c, n]) => [String(c), n]));
  for (const k of Object.keys(houseDecals)) if (want.get(k) !== houseDecals[k].n) { scene.remove(houseDecals[k].m); houseDecals[k].m.geometry.dispose(); houseDecals[k].m.material.map.dispose(); houseDecals[k].m.material.dispose(); delete houseDecals[k]; }
  for (const [k, n] of want) {
    if (houseDecals[k] || !BOARD.pos[k]) continue;
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 300; const g = cv.getContext('2d');
    const col = opt.colors[n] || '#888';
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso || 1;
    const draw = img => {
      g.clearRect(0, 0, 256, 300);
      g.fillStyle = '#2a1a12'; g.beginPath(); g.arc(128, 112, 108, 0, Math.PI * 2); g.fill();
      g.fillStyle = col; g.beginPath(); g.arc(128, 112, 100, 0, Math.PI * 2); g.fill();
      g.save(); g.beginPath(); g.arc(128, 112, 88, 0, Math.PI * 2); g.clip();
      if (img) g.drawImage(img, 40, 24, 176, 176); else { g.fillStyle = '#fff'; g.font = '400 110px "Lilita One"'; g.textAlign = 'center'; g.fillText(n[0], 128, 150); }
      g.restore();
      g.fillStyle = '#2a1a12'; g.beginPath(); g.roundRect(6, 206, 244, 82, 18); g.fill();
      g.fillStyle = col; g.beginPath(); g.roundRect(12, 212, 232, 70, 14); g.fill();
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
      let fs = 40; const txt = ('Chez ' + n).toUpperCase(); g.font = `400 ${fs}px "Lilita One"`; while (g.measureText(txt).width > 216 && fs > 18) { fs -= 2; g.font = `400 ${fs}px "Lilita One"`; }
      g.lineWidth = 6; g.strokeStyle = '#2a1a12'; g.strokeText(txt, 128, 249); g.fillText(txt, 128, 249);
      tex.needsUpdate = true; request();
    };
    draw(null);
    if (opt.photos && opt.photos[n]) { const im = new Image(); im.onload = () => draw(im); im.src = opt.photos[n]; }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(48 * U, 56 * U), new THREE.MeshStandardMaterial({map: tex, transparent: true, roughness: .55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2}));
    const [x, y] = BOARD.pos[k]; m.rotation.x = -Math.PI / 2; m.position.copy(bw(x, y, tileTop() + .003)); m.renderOrder = 3; m.receiveShadow = true; scene.add(m);
    houseDecals[k] = {n, m};
  }
  request();
};
B3.gold = c => {                                    // pinte en or : sur la case c, ou cachée (null)
  if (!B3.ok || !goldPint) return;
  if (c == null || !BOARD.pos[c]) { goldPint.visible = false; request(); return; }
  const v = BOARD.pos[c]; goldPint.position.copy(bw(v[0], v[1], tileTop() + .004)); goldPint.visible = true; request();
  if (fac() > 0) fx.glow.emit({at: goldPint.position.clone().setY(goldPint.position.y + .4), n: 30, palette: ['#ffd34a', '#fff2b0', '#ff9a1a'], hdr: 2.6, size: .07, speed: 1.4, up: 1, life: .9});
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
let ambLast = 0, ambDt = 0;
function ambient(t) {
  ambDt = Math.min(.1, Math.max(0, t - (ambLast || t))); ambLast = t;
  U_TIME.value = t;
  if (life) life(t);
  if (grade) grade.uniforms.uTime.value = t;
  for (const s of bokeh) { const u = s.userData; s.material.opacity = (u.base + .25 * Math.sin(t * u.sp + u.ph)) * (.55 + .6 * U_NIGHT.value); }
  for (const s of signs) {
    const u = s.userData; s.position.y = u.base + Math.sin(t * 1.3 + u.ph) * .025;
    const flick = u.big && Math.sin(t * 13 + u.ph) > .97 ? .55 : 1;
    s.material.color.setScalar((u.glow || 1.05) * flick);
  }
  for (const n of NAMES) {
    const P = pawns[n]; if (!P || !P.g.visible) continue;
    if (!P.hold && Math.abs(P.g.scale.x - P.tsc) > .002) { P.g.scale.setScalar(Q.ambient ? P.g.scale.x + (P.tsc - P.g.scale.x) * .12 : P.tsc); }
    P.sp.position.y = P.hy + P.lift + Math.sin(t * 2.1 + P.i * 1.7) * .03;
    for (const f of P.ticks) f(t);
    if (FIG3D[n] && !P.fig3d) loadFig3D(n);
    if (P.fig) {                                       // figurine sculptée : elle respire et se tourne vers toi (ou vers où elle court)
      const running = P.acts && P.acts.run && performance.now() < (P.runUntil || 0);
      if (P.mixer) {
        P.runW += ((running ? 1 : 0) - P.runW) * Math.min(1, ambDt * 9);
        P.acts.run.setEffectiveWeight(P.runW); P.acts.run.timeScale = 1.25; P.mixer.update(ambDt);
        if (P.runW > .01) { request(); shadowDirty = true; }
      }
      const want = running ? P.runYaw : Math.atan2(camera.position.x - P.g.position.x, camera.position.z - P.g.position.z) - P.g.rotation.y;
      let d = want - P.fig.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); P.fig.rotation.y += d * (running ? .3 : .08);
      if (!P.coin) { P.fig.scale.set(1, 1 + Math.sin(t * 2.1 + P.i * 1.7) * .012, 1); P.fig.rotation.z = Math.sin(t * 1.3 + P.i) * .018; }
    }
    P.sp.rotation.y = Math.atan2(camera.position.x - P.g.position.x, camera.position.z - P.g.position.z) - P.g.rotation.y;   // la photo te regarde toujours
    P.sp.rotation.z = Math.sin(t * 1.7 + P.i) * .04 + P.sq * .8;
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
  if (goldPint && goldPint.visible) {
    const u = goldPint.userData; u.mug.position.y = .42 + Math.sin(t * 2.6) * .06; u.mug.rotation.y = t * 1.6;
    u.gring.scale.setScalar(1 + .12 * Math.sin(t * 4)); u.gring.material.opacity = .55 + .3 * Math.sin(t * 4);
    if (Q.ambient && Math.random() < .3) fx.glow.emit({at: goldPint.position.clone().setY(goldPint.position.y + .5), n: 1, palette: ['#ffd34a', '#fff2b0'], hdr: 2.4, size: .05, size1: .004, speed: .35, up: 1, grav: -.2, life: .8});
  }
  boardBits.missions.children.forEach(c => {
    const f = c.userData.float; if (!f) return;
    c.position.y = f.y + Math.sin(t * 1.8 + f.ph) * .05;
    // face au joueur : la carte se tourne vers la caméra (léger balancement) et se penche vers elle
    const dx = camera.position.x - c.position.x, dz = camera.position.z - c.position.z, dy = camera.position.y - c.position.y;
    c.rotation.y = Math.atan2(dx, dz) + Math.sin(t * .8 + f.ph) * .18;
    c.rotation.x = Math.min(1.25, Math.max(.35, Math.atan2(Math.hypot(dx, dz), Math.max(.01, dy))));
  });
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
  const el = document.createElement('div'); el.className = 'fx3 ' + (kind || ''); if (kind === 'emo' && txt[0] === '<') el.innerHTML = txt; else el.textContent = txt; fxLayer.appendChild(el);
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

// ---------------------------------------------------------------- monuments : les tours de Saint-Laurent sur leur colline, le Grand Hôtel Maury à l'arrivée
function stoneTex(tint = '#bf9c6a') {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = tint; g.fillRect(0, 0, w, h);
    const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(11);
    for (let y = 0; y < h; y += 16) {
      const off = (y / 16) % 2 ? 0 : 14;
      for (let x = -off; x < w; x += 28 + rnd() * 8) {
        const l = 52 + rnd() * 22; g.fillStyle = `hsl(${32 + rnd() * 8},${28 + rnd() * 14}%,${l}%)`; g.fillRect(x + 1.5, y + 1.5, 26, 13);
      }
      g.fillStyle = 'rgba(70,55,40,.35)'; g.fillRect(0, y, w, 1.5);
    }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '60,70,40' : '40,30,20'},${.05 + rnd() * .12})`; g.beginPath(); g.arc(rnd() * w, rnd() * h, 2 + rnd() * 9, 0, 7); g.fill(); }
  });
}
function boxMat(tex, rx, ry, extra = {}) { const t = tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.needsUpdate = true; return new THREE.MeshStandardMaterial({map: t, roughness: .92, ...extra}); }
function tower(w, h, tex) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), boxMat(tex, 1, h / w * 1.1)); body.position.y = h / 2; g.add(body);
  const capH = w * .26, cap = new THREE.Mesh(new THREE.BoxGeometry(w * 1.12, capH, w * 1.12), boxMat(tex, 1.1, .3)); cap.position.y = h + capH / 2 - .004; g.add(cap);
  const mer = new THREE.BoxGeometry(w * .2, w * .16, w * .2), mm = boxMat(tex, .3, .25);   // créneaux
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
    const a = -w * .45 + i * w * .3;
    for (const [x, z] of [[a, s * w * .46], [s * w * .46, a]]) { const m = new THREE.Mesh(mer, mm); m.position.set(x, h + capH + w * .07, z); g.add(m); }
  }
  const slitM = new THREE.MeshStandardMaterial({color: '#2a2018', roughness: 1});
  for (let k = 0; k < 3; k++) for (const [x, z, ry] of [[0, w / 2 + .001, 0], [w / 2 + .001, 0, Math.PI / 2]]) {
    const sl = new THREE.Mesh(new THREE.PlaneGeometry(w * .1, w * .32), slitM); sl.position.set(x, h * (.35 + k * .2), z); sl.rotation.y = ry; g.add(sl);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
function hipRoof(w, d, hgt, col) {                  // toit à quatre pans
  const geo = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1); geo.rotateY(Math.PI / 4); geo.scale(w, hgt, d); geo.translate(0, hgt / 2, 0);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: col, roughness: .8, flatShading: true})); m.castShadow = true; return m;
}
function buildTowers(sx, sy) {
  const g = new THREE.Group(), base = hAt(sx, sy); g.position.copy(bw(sx, sy, TOP - .01)); scene.add(g);
  const tex = stoneTex();
  // rempart irrégulier qui fait le tour du sommet
  const ringPts = [], R0 = .27;
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, r = R0 * (1 + .18 * Math.sin(i * 1.7) + .1 * Math.cos(i * 3.1)); ringPts.push(new THREE.Vector2(Math.cos(a) * r * 1.25, Math.sin(a) * r * .8)); }
  const outer = new THREE.Shape(ringPts), inner = new THREE.Path(ringPts.map(p => p.clone().multiplyScalar(.9)).reverse()); outer.holes.push(inner);
  const wallG = new THREE.ExtrudeGeometry(outer, {depth: .055, bevelEnabled: false}); wallG.rotateX(-Math.PI / 2);
  const wall = new THREE.Mesh(wallG, boxMat(tex, 6, .7)); wall.castShadow = true; wall.receiveShadow = true; g.add(wall);
  const yard = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(ringPts.map(p => p.clone().multiplyScalar(.9)))), new THREE.MeshStandardMaterial({color: '#7c8c4a', roughness: 1}));
  yard.rotation.x = -Math.PI / 2; yard.position.y = .03; yard.receiveShadow = true; g.add(yard);
  // les deux tours : la grande carrée à droite, la plus fine à gauche (comme sur les photos)
  const big = tower(.13, .44, tex); big.position.set(.13, .03, -.02); g.add(big);
  const small = tower(.1, .36, tex); small.position.set(-.16, .03, .01); small.rotation.y = .12; g.add(small);
  // le logis entre les deux (toits de tuiles)
  const logis = new THREE.Mesh(new THREE.BoxGeometry(.16, .07, .09), boxMat(tex, 1.4, .6)); logis.position.set(-.02, .065, .05); logis.castShadow = true; logis.receiveShadow = true; g.add(logis);
  const r1 = hipRoof(.18, .11, .06, '#9a4a32'); r1.position.set(-.02, .1, .05); g.add(r1);
  const annex = new THREE.Mesh(new THREE.BoxGeometry(.08, .05, .07), boxMat(tex, .8, .5)); annex.position.set(.02, .055, -.1); annex.castShadow = true; g.add(annex);
  const r2 = hipRoof(.1, .09, .045, '#a65535'); r2.position.set(.02, .08, -.1); g.add(r2);
  g.userData = {base};
  return g;
}
function facadeTex() {                              // la façade du Grand Hôtel Maury, peinte à la main (d'après les photos)
  return canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#d9d0bd'; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(60,50,40,.15)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c9b48f'; g.fillRect(0, 0, 26, h); g.fillRect(w - 26, 0, 26, h);              // chaînes d'angle
    for (let y = 0; y < h; y += 26) { g.fillStyle = 'rgba(120,100,70,.25)'; g.fillRect(0, y, 26, 2); g.fillRect(w - 26, y, 26, 2); }
    g.fillStyle = '#c6b38e'; g.fillRect(0, 176, w, 10); g.fillRect(0, 326, w, 8);                  // bandeaux
    // deux étages de 6 fenêtres à volets blancs, avec jardinières
    for (const [y0, hh] of [[40, 120], [196, 116]]) for (let i = 0; i < 6; i++) {
      const x = 74 + i * 150;
      g.fillStyle = '#b9a47e'; g.fillRect(x - 7, y0 - 7, 82, hh + 14);
      g.fillStyle = '#f4f1ea'; g.fillRect(x, y0, 68, hh * .52);
      for (let k = 0; k < 7; k++) { g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(x, y0 + k * hh * .075, 68, 2); }
      g.fillStyle = '#3c4652'; g.fillRect(x + 4, y0 + hh * .52, 60, hh * .46);
      g.fillStyle = '#e8e4da'; g.fillRect(x + 32, y0 + hh * .52, 4, hh * .46);
      g.fillStyle = '#2d2a28'; g.fillRect(x - 4, y0 + hh - 12, 76, 10);
      for (let k = 0; k < 9; k++) { g.fillStyle = ['#e6334a', '#ff6f8a', '#cf2140', '#3f8f3a'][(k + i) % 4]; g.beginPath(); g.arc(x + 2 + k * 8, y0 + hh - 14 + (k % 2) * 3, 6, 0, 7); g.fill(); }
    }
    g.fillStyle = '#e9e1cf'; g.fillRect(300, 160, 424, 34); g.strokeStyle = '#8a7350'; g.lineWidth = 3; g.strokeRect(300, 160, 424, 34);
    g.fillStyle = '#5a4630'; g.font = '700 26px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('GRAND HOTEL MAURY', 512, 178);
    // auvent vert « Grand Café », rez-de-chaussée vitré
    g.fillStyle = '#2f3338'; g.fillRect(0, 336, w, 34);                                            // la marquise et ses enseignes mauves
    for (const [x, ww, t] of [[150, 220, 'Grand Café'], [512, 260, 'GRAND HOTEL MAURY'], [874, 220, 'Grand Café']]) { g.fillStyle = '#6d5878'; g.fillRect(x - ww / 2, 339, ww, 28); g.fillStyle = '#ffffff'; g.font = x === 512 ? '700 18px Georgia, serif' : 'italic 700 22px Georgia, serif'; g.fillText(t, x, 354); }
    g.fillStyle = '#2b2a2a'; g.fillRect(0, 370, w, h - 370);
    for (let i = 0; i < 7; i++) {
      const x = 30 + i * 140, gl = g.createLinearGradient(0, 380, 0, h); gl.addColorStop(0, '#f6c66b'); gl.addColorStop(1, '#a8652a');
      g.fillStyle = gl; g.fillRect(x, 384, 110, h - 394);
      g.fillStyle = 'rgba(40,30,20,.6)'; g.fillRect(x + 53, 384, 4, h - 394); g.fillRect(x, 430, 110, 3);
    }
  });
}
function sideTex() {
  return canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#d3c9b4'; g.fillRect(0, 0, w, h);
    for (const y0 of [50, 200]) { g.fillStyle = '#b9a47e'; g.fillRect(90, y0 - 6, 76, 120); g.fillStyle = '#f4f1ea'; g.fillRect(96, y0, 64, 60); g.fillStyle = '#3c4652'; g.fillRect(100, y0 + 60, 56, 50); }
    g.fillStyle = '#2f3338'; g.fillRect(0, 336, w, 34); g.fillStyle = '#2b2a2a'; g.fillRect(0, 370, w, h - 370);
  });
}
function mansard(w, d, hh, inset) {
  const t = w / 2, u = d / 2, a = t - inset, b = u - inset;
  const P = [[-t, 0, -u], [t, 0, -u], [t, 0, u], [-t, 0, u], [-a, hh, -b], [a, hh, -b], [a, hh, b], [-a, hh, b]];
  const F = [[3, 2, 6, 7], [2, 1, 5, 6], [1, 0, 4, 5], [0, 3, 7, 4], [7, 6, 5, 4]];
  const pos = []; for (const [i, j, k, l] of F) for (const q of [i, j, k, i, k, l]) pos.push(...P[q]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); return g;
}
function buildCafe(sx, sy, rotDeg) {
  const g = new THREE.Group(); g.position.copy(bw(sx, sy, TOP - .004)); g.rotation.y = THREE.MathUtils.degToRad(rotDeg); scene.add(g);
  const W = .48, D = .2, H = .22;
  const fac = new THREE.MeshStandardMaterial({map: facadeTex(), roughness: .85}), side = new THREE.MeshStandardMaterial({map: sideTex(), roughness: .85}), plain = new THREE.MeshStandardMaterial({color: '#cfc4ad', roughness: .9});
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), [side, side, plain, plain, fac, plain]); body.position.y = H / 2; g.add(body);
  const roofM = new THREE.MeshStandardMaterial({color: '#4b5059', roughness: .55, metalness: .15, flatShading: true});
  const roof = new THREE.Mesh(mansard(W + .01, D + .01, .085, .045), roofM); roof.position.y = H; g.add(roof);
  const dorM = new THREE.MeshStandardMaterial({color: '#e9e3d6', roughness: .7}), glass = new THREE.MeshStandardMaterial({color: '#39424d', roughness: .25, metalness: .3, emissive: '#ffb04a', emissiveIntensity: 0});
  for (let i = 0; i < 5; i++) {                    // lucarnes
    const x = -W / 2 + .06 + i * (W - .12) / 4;
    const dm = new THREE.Mesh(new THREE.BoxGeometry(.04, .045, .035), dorM); dm.position.set(x, H + .04, D / 2 - .02); g.add(dm);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(.026, .03), glass); win.position.set(x, H + .038, D / 2 - .002); g.add(win);
    const pg = new THREE.Mesh(new THREE.CylinderGeometry(0, .03, .022, 4, 1), roofM); pg.rotation.y = Math.PI / 4; pg.scale.set(1, 1, .7); pg.position.set(x, H + .073, D / 2 - .02); g.add(pg);
  }
  for (const x of [-W / 2 + .03, W / 2 - .03]) { const ch = new THREE.Mesh(new THREE.BoxGeometry(.028, .07, .05), new THREE.MeshStandardMaterial({color: '#a39274', roughness: .9})); ch.position.set(x, H + .07, 0); g.add(ch); }
  const awn = new THREE.Mesh(new THREE.BoxGeometry(W + .02, .012, .05), new THREE.MeshStandardMaterial({color: '#4a5058', roughness: .4, metalness: .3})); awn.position.set(0, H * .3, D / 2 + .022); g.add(awn);
  const vs = new THREE.Mesh(new THREE.BoxGeometry(.012, .09, .03), new THREE.MeshStandardMaterial({color: '#24302a', emissive: '#ffd34a', emissiveIntensity: 0})); vs.position.set(W / 2 - .005, H * .62, D / 2 + .02); g.add(vs);
  // terrasse : les grands parasols carrés couleur taupe (comme les vrais)
  const pm = new THREE.MeshStandardMaterial({color: '#a2968a', roughness: .8}), pole = new THREE.MeshStandardMaterial({color: '#3b3833'});
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Group(); p.position.set(-W / 2 + .07 + i * (W - .14) / 3, 0, D / 2 + .085);
    const c = new THREE.Mesh(new THREE.ConeGeometry(.058, .022, 4), pm); c.rotation.y = Math.PI / 4; c.position.y = .086; p.add(c);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(.003, .003, .085, 5), pole); st.position.y = .042; p.add(st);
    g.add(p);
  }
  // le sol de la terrasse (dalles claires), et plein de tables rondes avec leurs chaises bistrot (celles du mini-jeu des chaises)
  {
    const TD = .2, z0 = D / 2, floorTex = canvasTex(256, 128, (c, w, h) => {
      c.fillStyle = '#d6ccb8'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * 16; x < w; x += 32) { c.fillStyle = `rgba(${120 + (x * 7 + y * 3) % 30},${105 + (x * 5) % 25},80,.18)`; c.fillRect(x, y, 31, 15); }
      c.strokeStyle = 'rgba(110,95,75,.35)'; c.lineWidth = 1; for (let y = 0; y <= h; y += 16) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(W + .03, .006, TD), new THREE.MeshStandardMaterial({map: floorTex, roughness: .9}));
    floor.position.set(0, .005, z0 + TD / 2); g.add(floor);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(W + .036, .008, .006), new THREE.MeshStandardMaterial({color: '#b5a88f', roughness: .9})); edge.position.set(0, .005, z0 + TD); g.add(edge);
    const tables = [], chairs = [];
    for (let i = 0; i < 4; i++) tables.push([-W / 2 + .07 + i * (W - .14) / 3, z0 + .085]);                    // sous les parasols
    for (let i = 0; i < 5; i++) tables.push([-W / 2 + .03 + i * (W - .06) / 4, z0 + .16]);                     // le rang devant
    for (const x of [-W / 2 + .015, W / 2 - .015]) tables.push([x, z0 + .04]);                                // contre la façade
    tables.forEach(([x, z], k) => { const n = k < 4 ? 4 : 3; for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2 + k * .9; chairs.push([x + Math.cos(a) * .024, z + Math.sin(a) * .024, a + Math.PI]); } });
    const M = new THREE.Matrix4(), Qn = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0);
    const inst = (geo, mat, list, f) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((it, i) => { f(it, V, Qn); M.compose(V, Qn, ONE); m.setMatrixAt(i, M); }); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
    const dark = new THREE.MeshStandardMaterial({color: '#2a2a2e', roughness: .45, metalness: .3}), rattan = new THREE.MeshStandardMaterial({color: '#303035', roughness: .4, metalness: .45}), rattan2 = new THREE.MeshStandardMaterial({color: '#26262b', roughness: .4, metalness: .45});   // les chaises bistrot noires du mini-jeu
    inst(new THREE.CylinderGeometry(.014, .014, .002, 12), dark, tables, ([x, z], v, q) => { v.set(x, .0175, z); q.identity(); });
    inst(new THREE.CylinderGeometry(.0016, .003, .016, 6), dark, tables, ([x, z], v, q) => { v.set(x, .009, z); q.identity(); });
    const seat = new THREE.BoxGeometry(.012, .0025, .012), back = new THREE.BoxGeometry(.012, .012, .0025), legs = new THREE.CylinderGeometry(.0012, .0012, .01, 4);
    back.translate(0, .0185, -.0055); legs.translate(0, .006, 0);
    inst(seat, rattan, chairs, ([x, z, a], v, q) => { v.set(x, .0115, z); q.setFromAxisAngle(Y, Math.PI / 2 - a); });
    inst(back, rattan2, chairs, ([x, z, a], v, q) => { v.set(x, 0, z); q.setFromAxisAngle(Y, Math.PI / 2 - a); });
    inst(legs, dark, chairs, ([x, z, a], v, q) => { v.set(x, 0, z); q.setFromAxisAngle(Y, Math.PI / 2 - a); });
  }
  // l'ardoise du barème d'arrivée, sur un chevalet en terrasse (côté case d'arrivée)
  const ard = canvasTex(256, 320, (c, w, h) => {
    c.fillStyle = '#8a5a32'; c.fillRect(0, 0, w, h); c.fillStyle = '#25302b'; c.fillRect(14, 14, w - 28, h - 28);
    c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = '#ffe27a'; c.font = '400 42px "Lilita One", sans-serif'; c.fillText('ARRIVÉE', w / 2, 58);
    c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(40, 88, w - 80, 3);
    c.font = '400 40px "Lilita One", sans-serif';
    [['1er', '+20'], ['2e', '+12'], ['3e', '+6'], ['4e', '+3']].forEach(([a, b], i) => { const y = 124 + i * 50; c.textAlign = 'left'; c.fillStyle = '#f2efe6'; c.fillText(a, 40, y); c.textAlign = 'right'; c.fillStyle = '#9be07a'; c.fillText(b, w - 40, y); });
  });
  const ardM = new THREE.MeshStandardMaterial({map: ard, roughness: .8}), ardG = new THREE.Group();
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(.064, .08), ardM); p.position.set(0, .038, s * .012); p.rotation.x = s * .26; if (s < 0) p.rotation.y = Math.PI; ardG.add(p); }
  ardG.position.set(-W / 2 + .03, 0, D / 2 + .045); ardG.rotation.y = .5; g.add(ardG);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  landmarks.cafeGlass = [glass, vs.material];
  return g;
}
// ---------------------------------------------------------------- les lieux importants, à côté de leur case : église Sainte-Spérie, halle,
// mairie, piscine, tennis, stade, gymnases, lycée, collège, supérettes. Tout est fusionné en quelques maillages (peu d'appels de dessin).
const placeNight = [];                               // [matière, intensité la nuit]
const PLACE_LIFT = {mercadial: .6};
const PLACE_SOCLE = {quad: '#8d6d49', golf: '#5c9a44', couvent: '#7aa857'}, PLACE_H = {};      // couleur du socle quand le lieu est posé sur une pente ; hauteur du sol de chaque lieu                // lieux posés sur une dalle (rien du dessin du plateau ne transparaît)
const PLACE_SIGNS = {mairie: 'MAIRIE', piscine: 'PISCINE', vgym: 'VIEUX GYMNASE', ngym: 'NOUVEAU GYMNASE', lycee: 'LYCÉE JEAN LURÇAT',
  college: 'COLLÈGE JEAN LURÇAT', shopi: 'SHOPI', spar: 'SPAR', stade: 'STADE MUNICIPAL', tennis: 'TENNIS CLUB', halle: 'MARCHÉ DU DIMANCHE', jardin: 'JARDIN PUBLIC', mercadial: 'PLACE DU MERCADIAL', quad: 'LE QUAD DE GARO', golf: 'GOLF DE MONTAL',
  dyonisos: 'LE DYONISOS', dyonisos_t: 'DYONISOS', dyonisos_g: 'Galerie d’Art', couvent: 'COUVENT DE LA VISITATION'};
const SIGN_EXTRA = {dyonisos: ['dyonisos_t', 'dyonisos_g']};   // des enseignes en plus pour un même lieu (le totem, la façade)
const SIGN_COL = {mairie: ['#f4ecd8', '#3b2a1c'], piscine: ['#1f8fd6', '#ffffff'], vgym: ['#2f6fb3', '#ffffff'], ngym: ['#f08a3c', '#ffffff'], lycee: ['#2d3a4a', '#ffd166'],
  college: ['#7a2e3a', '#ffe8c2'], shopi: ['#7d3fb8', '#ffffff'], spar: ['#2f8f4e', '#ffffff'], stade: ['#c8343a', '#ffffff'], tennis: ['#2f7a4a', '#ffffff'], halle: ['#b8502f', '#fff3d6'], jardin: ['#2f5a3a', '#ffffff'], mercadial: ['#2a4c8c', '#ffffff'], quad: ['#c8322a', '#ffffff'], golf: ['#2f6b3a', '#ffffff'],
  dyonisos: ['#5b1e3d', '#ffe7a8'], dyonisos_t: ['#26262b', '#ffffff'], dyonisos_g: ['#ece3cf', '#33302c'], couvent: ['#e9dfc7', '#3a3631']};
const SIGN_IMG = {spar: ['img/spar_logo.webp?v=1', 1280 / 204]};   // enseignes faites d'une image plutôt que d'un texte
function placeSignAtlas(keys) {
  const RH = 64, TH = 2048, rows = {};      // la texture : 16 lignes de texte ne suffisaient plus (les enseignes en plus du Dyonisos)
  const tex = canvasTex(1024, TH, (g, w) => {
    g.font = '400 40px "Lilita One", sans-serif'; g.textBaseline = 'middle'; g.textAlign = 'center';
    keys.filter(k => !SIGN_IMG[k]).forEach((k, i) => {
      const t = PLACE_SIGNS[k], [bg, fg] = SIGN_COL[k] || ['#333', '#fff'], tw = Math.min(w - 8, g.measureText(t).width + 44), y = i * RH;
      g.fillStyle = bg; g.fillRect(0, y + 2, tw, RH - 4);
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 4; g.strokeRect(2, y + 4, tw - 4, RH - 8);
      g.fillStyle = fg; g.fillText(t, tw / 2, y + RH / 2 + 2, tw - 30);
      rows[k] = {u0: 0, u1: tw / w, v0: 1 - (y + RH) / TH, v1: 1 - y / TH, ar: tw / RH};
    });
    // les enseignes en image (le logo fourni) : une bande deux fois plus haute sous les autres, remplie quand l'image arrive
    let y = keys.filter(k => !SIGN_IMG[k]).length * RH;
    keys.filter(k => SIGN_IMG[k]).forEach(k => {
      const [src, ar] = SIGN_IMG[k], h = RH * 2, tw = Math.min(w, Math.round(h * ar)), y0 = y; y += h;
      g.fillStyle = '#ffffff'; g.fillRect(0, y0, tw, h);
      rows[k] = {u0: 0, u1: tw / w, v0: 1 - (y0 + h) / TH, v1: 1 - y0 / TH, ar: tw / h};
      const img = new Image(); img.onload = () => { g.drawImage(img, 0, y0, tw, h); if (tex) tex.needsUpdate = true; }; img.src = src;
    });
  });
  tex.anisotropy = maxAniso || 4;
  return {tex, rows};
}
function buildPlaces() {
  const PL = RELIEF && RELIEF.places; if (!PL || !PL.length) return;
  const lists = {solid: [], glass: [], water: [], sign: [], fall: [], pool: [], metal: []};
  let here = null;                                   // le lieu en cours : {x, y, ar, h0}
  const atlas = placeSignAtlas(PL.map(p => p[0]).flatMap(k => [k, ...(SIGN_EXTRA[k] || [])]).filter(k => PLACE_SIGNS[k]));
  const base = new THREE.Matrix4(), M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), E = new THREE.Euler(), ONE = new THREE.Vector3(1, 1, 1);
  const paint = (g, color) => { const c = col3(color), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
  const put = (kind, g0, color, x, y, z, ry = 0, rx = 0, rz = 0) => {
    const g = g0.index ? g0.toNonIndexed() : g0; if (g !== g0) g0.dispose();
    if (kind !== 'sign' && kind !== 'fall' && kind !== 'pool') g.deleteAttribute('uv');
    M.compose(V.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz, 'YXZ')), ONE); M.premultiply(base); g.applyMatrix4(M);
    if (color) paint(g, color);
    lists[kind].push(g); return g;
  };
  // briques de base (en unités de plateau ; y = hauteur au-dessus du sol du lieu)
  const box = (w, h, d, color, x, y0, z, ry = 0, kind = 'solid') => put(kind, new THREE.BoxGeometry(w, h, d), color, x, y0 + h / 2, z, ry);
  const cyl = (r0, r1, h, n, color, x, y0, z, kind = 'solid', a0 = 0, al = Math.PI * 2, ry = 0) => put(kind, new THREE.CylinderGeometry(r0, r1, h, n, 1, false, a0, al), color, x, y0 + h / 2, z, ry);
  const ball = (r, color, x, y, z) => put('solid', new THREE.DodecahedronGeometry(r, 0), color, x, y, z, x * 1.7 + z);
  const tri = (P, color) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return put('solid', g, color, 0, 0, 0); };
  // toit à deux pans (faîtage le long de x) ; à quatre pans si hip ; appentis si shed
  const roof = (w, d, h, color, x, y0, z, kind = 'gable', ry = 0) => {
    const a = w / 2, b = d / 2, r = kind === 'hip' ? Math.max(0, a - b * .9) : a, P = [];
    const q = (p0, p1, p2, p3) => P.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
    if (kind === 'shed') { q([-a, 0, b], [a, 0, b], [a, h, -b], [-a, h, -b]); P.push(-a, 0, b, -a, h, -b, -a, 0, -b, a, 0, b, a, 0, -b, a, h, -b); q([-a, 0, -b], [a, 0, -b], [a, h, -b], [-a, h, -b].slice()); }
    else {
      q([-a, 0, b], [a, 0, b], [r, h, 0], [-r, h, 0]); q([a, 0, -b], [-a, 0, -b], [-r, h, 0], [r, h, 0]);
      P.push(a, 0, b, a, 0, -b, r, h, 0, -a, 0, -b, -a, 0, b, -r, h, 0);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals();
    return put('solid', g, color, x, y0, z, ry);
  };
  const sign = (k, h, x, y, z, ry = 0) => {
    const R = atlas.rows[k]; if (!R) return;
    const g = new THREE.PlaneGeometry(h * R.ar, h), uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) ? R.u1 : R.u0, uv.getY(i) ? R.v1 : R.v0);
    put('sign', g, null, x, y, z, ry);
  };
  const tree = (x, z, s = 1, c = '#4a8a3c') => { box(.5 * s, 2 * s, .5 * s, '#6b4a2f', x, 0, z); ball(1.9 * s, c, x, 2.9 * s, z); ball(1.2 * s, c, x + .9 * s, 2.3 * s, z + .4 * s); };
  const win = (x, y0, z, w, h, ry = 0) => box(w, h, .35, null, x, y0, z, ry, 'glass');
  // un rocher irrégulier (calcaire du Quercy) : icosaèdre déformé de façon stable (les sommets partagés bougent ensemble)
  const rock = (rx, ry, rz, color, x, y, z, seed) => {
    const g0 = new THREE.IcosahedronGeometry(1, 1), P = g0.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const px = P.getX(i), py = P.getY(i), pz = P.getZ(i), k = 1 + .22 * Math.sin(px * 3.1 + seed) * Math.cos(py * 2.7 + seed * 1.3) + .12 * Math.sin(pz * 4.3 + seed * 2.1);
      P.setXYZ(i, px * rx * k, py * ry * k, pz * rz * k);
    }
    g0.computeVertexNormals(); return put('solid', g0, color, x, y, z, seed * .7);
  };
  // toit à la Mansart : brisis raide puis terrasson à faible pente
  const mansard = (w, d, h1, ins, h2, color, x, y0, z) => {
    const a = w / 2, b = d / 2, a2 = a - ins, b2 = b - ins, P = [];
    const q = (p0, p1, p2, p3) => P.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
    q([-a, 0, b], [a, 0, b], [a2, h1, b2], [-a2, h1, b2]); q([a, 0, -b], [-a, 0, -b], [-a2, h1, -b2], [a2, h1, -b2]);
    q([a, 0, b], [a, 0, -b], [a2, h1, -b2], [a2, h1, b2]); q([-a, 0, -b], [-a, 0, b], [-a2, h1, b2], [-a2, h1, -b2]);
    const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g0.computeVertexNormals(); put('solid', g0, color, x, y0, z);
    roof(w - 2 * ins, d - 2 * ins, h2, color, x, y0 + h1, z, 'hip');
  };
  const arch = (r, dep, color, x, y, z, ry = 0, kind = 'solid') => put(kind, new THREE.CylinderGeometry(r, r, dep, 8, 1, false, Math.PI / 2, Math.PI), color, x, y, z, ry, Math.PI / 2);
  const B = {
    eglise() {
      const ST = '#dcbc85', ST2 = '#cdaa73', TL = '#8a4b35', SL = '#5f6964';
      box(30, .5, 20, '#d9cdb3', 0, -.4, 0);                                       // la place de l'Église
      box(20, 8.5, 9.5, ST, -2, 0, -2);                                            // nef
      roof(20.8, 10.4, 3.4, TL, -2, 8.5, -2);
      box(17, 4.6, 4, ST2, -3.5, 0, 4.75);                                         // bas-côté et son appentis
      roof(17.6, 4.6, 1.9, '#9a5638', -3.5, 4.6, 4.85, 'shed');
      cyl(4.4, 4.4, 7, 10, ST2, -12, 0, -2, 'solid', Math.PI, Math.PI);           // abside (vers l'ouest)
      put('solid', new THREE.ConeGeometry(4.9, 2.8, 10, 1, false, Math.PI, Math.PI), TL, -12, 8.4, -2);
      const tx = 11.8, tz = -2;                                                    // le clocher-porche
      box(7.6, 19, 7.6, ST, tx, 0, tz);
      box(8.2, .6, 8.2, ST2, tx, 12.6, tz); box(8.6, .9, 8.6, '#e6cfa0', tx, 19, tz);
      for (const [dx, dz, ry] of [[3.85, 0, Math.PI / 2], [-3.85, 0, Math.PI / 2], [0, 3.85, 0], [0, -3.85, 0]]) {   // baies du clocher
        box(2.4, 3.2, .3, '#2b2420', tx + dx, 14.4, tz + dz, ry); arch(1.2, .3, '#2b2420', tx + dx, 17.6, tz + dz, ry);
      }
      box(.3, 5.2, 3.2, '#2b2420', tx + 3.85, 0, tz); arch(1.6, .32, '#2b2420', tx + 3.86, 5.2, tz, Math.PI / 2);   // le porche sous le clocher
      put('solid', new THREE.ConeGeometry(4.3, 10.5, 8), SL, tx, 19.9 + 5.25, tz, Math.PI / 8);          // flèche octogonale
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) put('solid', new THREE.ConeGeometry(.75, 2.6, 6), SL, tx + sx * 3.5, 19.9 + 1.3, tz + sz * 3.5);
      box(.35, 2.4, .35, '#3a3330', tx, 30.4, tz); box(1.4, .32, .32, '#3a3330', tx, 31.8, tz);         // la croix
      for (const x of [-10.5, -6, -1.5, 3]) { win(x, 1.3, 6.8, 1.1, 2.3); arch(.55, .35, null, x, 3.6, 6.8, 0, 'glass'); }
      for (const x of [-9.5, -4, 1.5, 6]) { win(x, 6.8, 2.8, 1, 1.2); win(x, 3.4, -6.8, 1.2, 3.2); arch(.6, .35, null, x, 6.6, -6.8, 0, 'glass'); }
      tree(-10, 8.6, .9, '#6b3a4a'); tree(-3, 8.8, .9); tree(4, 8.6, .9, '#6b3a4a');
    },
    quad() {
      // le quad de Garo : un beau quad rouge, gros pneus à crampons, garde-boue, porte-bagages, guidon et phares,
      // garé sur son carré de terre battue (traces de pneus, une caisse, un jerrican, le casque posé dessus)
      const RED = '#d0322a', RED2 = '#a82720', BLK = '#1d1e21', GRY = '#3a3e44', MET = '#a7adb4', MUD = '#6d4c2e';
      box(21, .6, 12.4, '#a07e57', 0, -.45, 0); box(21.6, .3, 13, '#8a6b48', 0, -.5, 0);
      for (const z of [-2.5, 2.5]) for (let i = 0; i < 7; i++) box(2.2, .03, .9, '#86664a', -9 + i * 3, .15, z + Math.sin(i) * .3, .1 * Math.sin(i * 2));
      for (let i = 0; i < 9; i++) rock(.35 + (i % 3) * .12, .2, .3, ['#b9ad98', '#9d927f', '#c7bca6'][i % 3], -9.5 + i * 2.3, .15, (i % 2 ? 5.4 : -5.5) + (i % 3) * .2, i);
      const Q = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => put('solid', geo, c, x, y + .15, z, ry, rx, rz);
      // les quatre roues : pneu, jante, crampons
      for (const [wx, wz] of [[3.3, 2.45], [3.3, -2.45], [-3.1, 2.45], [-3.1, -2.45]]) {
        Q(new THREE.CylinderGeometry(1.3, 1.3, 1.15, 16), BLK, wx, 1.3, wz, 0, Math.PI / 2);
        Q(new THREE.CylinderGeometry(.68, .68, 1.2, 10), MET, wx, 1.3, wz, 0, Math.PI / 2);
        Q(new THREE.CylinderGeometry(.25, .25, 1.24, 6), GRY, wx, 1.3, wz, 0, Math.PI / 2);
        for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; Q(new THREE.BoxGeometry(.34, .24, 1.2), '#151517', wx + Math.cos(a) * 1.32, 1.3 + Math.sin(a) * 1.32, wz, 0, 0, a + Math.PI / 2); }
        Q(new THREE.DodecahedronGeometry(.28, 0), MUD, wx + .6, .55, wz + (wz > 0 ? .5 : -.5));
      }
      // châssis, moteur, bras de suspension, repose-pieds, pot d'échappement
      Q(new THREE.BoxGeometry(7.4, .45, 2.2), GRY, 0, 1.45, 0);
      Q(new THREE.BoxGeometry(2, 1.15, 1.7), '#555a61', .1, 1.55, 0); Q(new THREE.CylinderGeometry(.35, .35, 1.9, 8), MET, .1, 2.1, 0, 0, Math.PI / 2);
      for (const [x0, x1] of [[2.2, 3.3], [-2, -3.1]]) for (const g of [-1, 1]) { Q(new THREE.BoxGeometry(.18, .18, 2.2), BLK, (x0 + x1) / 2, 1.3, g * 1.3, 0, 0, 0); Q(new THREE.CylinderGeometry(.13, .13, 1.4, 6), '#e0b72e', x1 + (x0 > 0 ? -.45 : .45), 2.1, g * 1.55, 0, 0, x0 > 0 ? .35 : -.35); }
      for (const g of [-1, 1]) Q(new THREE.BoxGeometry(2, .14, .95), '#2a2c30', -.1, 1.75, g * 1.65);
      Q(new THREE.CylinderGeometry(.22, .26, 2.4, 8), MET, -3.4, 2.15, -1.3, 0, 0, Math.PI / 2 - .1); Q(new THREE.CylinderGeometry(.15, .15, .3, 8), BLK, -4.65, 2.25, -1.3, 0, 0, Math.PI / 2);
      // carrosserie : garde-boue avant et arrière, nez, réservoir, selle
      Q(new THREE.BoxGeometry(3, .42, 5.9), RED, 3.25, 2.75, 0, 0, 0, .08);
      for (const g of [-1, 1]) Q(new THREE.BoxGeometry(2.6, .9, .35), RED2, 3.3, 2.45, g * 2.85, 0, 0, .1);
      Q(new THREE.BoxGeometry(1.5, 1.05, 2.7), RED, 4.6, 2.2, 0, 0, 0, -.35);
      for (const g of [-1, 1]) { Q(new THREE.BoxGeometry(.2, .42, .62), '#fff4c8', 5.28, 2.35, g * .75, 0, 0, -.35); box(.15, .38, .55, null, 5.33, 2.18, g * .75, 0, 'glass'); }
      Q(new THREE.BoxGeometry(3.1, .42, 5.9), RED, -3.15, 2.75, 0, 0, 0, -.06);
      for (const g of [-1, 1]) Q(new THREE.BoxGeometry(2.7, .9, .35), RED2, -3.15, 2.45, g * 2.85, 0, 0, -.08);
      Q(new THREE.BoxGeometry(2.5, 1.15, 2.1), RED, 1, 2.75, 0, 0, 0, -.1); Q(new THREE.BoxGeometry(.9, .2, 1.4), BLK, 1.1, 3.4, 0, 0, 0, -.1);
      Q(new THREE.BoxGeometry(3.2, .55, 1.7), BLK, -1.25, 3.05, 0); Q(new THREE.BoxGeometry(3.1, .2, 1.8), '#2b2b2e', -1.25, 2.85, 0);
      for (const [x, z] of [[-3.6, 1.2], [3.6, -1.3], [-2.6, -2.6], [2.8, 2.7]]) Q(new THREE.BoxGeometry(.5, .12, .4), MUD, x, 2.98, z);
      // porte-bagages en tubes noirs, avant et arrière
      for (const x0 of [3.4, -3.3]) {
        for (const g of [-1, 1]) Q(new THREE.BoxGeometry(2.2, .12, .12), BLK, x0, 3.15, g * 1.9);
        for (const dx of [-1.05, 0, 1.05]) Q(new THREE.BoxGeometry(.12, .12, 3.9), BLK, x0 + dx, 3.15, 0);
        for (const [dx, g] of [[-.9, -1], [-.9, 1], [.9, -1], [.9, 1]]) Q(new THREE.BoxGeometry(.12, .45, .12), BLK, x0 + dx, 2.85, g * 1.9);
      }
      // pare-buffle avant, feux arrière, bandes blanches sur les garde-boue
      for (const g of [-1, 1]) Q(new THREE.BoxGeometry(.14, 1.2, .14), BLK, 5.55, 1.75, g * .95, 0, 0, -.25);
      Q(new THREE.BoxGeometry(.14, .14, 2.1), BLK, 5.7, 2.35, 0); Q(new THREE.BoxGeometry(.14, .14, 2.1), BLK, 5.45, 1.3, 0);
      for (const g of [-1, 1]) Q(new THREE.BoxGeometry(.12, .25, .45), '#ff3b30', -4.72, 2.62, g * 2.2);
      for (const [x, rz] of [[3.25, .08], [-3.15, -.06]]) for (const g of [-1, 1]) Q(new THREE.BoxGeometry(2.4, .1, .05), '#f4f1ea', x, 2.55, g * 3.04, 0, 0, rz);
      // la colonne de direction, le guidon, les poignées, les rétros, le phare du guidon
      Q(new THREE.CylinderGeometry(.13, .13, 1.6, 6), GRY, 2.05, 3.55, 0, 0, 0, .32);
      Q(new THREE.BoxGeometry(.16, .16, 3.4), MET, 1.8, 4.3, 0); Q(new THREE.BoxGeometry(.5, .2, .2), MET, 1.95, 4.22, 0);
      for (const g of [-1, 1]) { Q(new THREE.CylinderGeometry(.14, .14, .7, 6), BLK, 1.8, 4.3, g * 1.75, 0, Math.PI / 2); Q(new THREE.CylinderGeometry(.03, .03, .7, 4), BLK, 1.75, 4.65, g * 1.35, 0, 0, .2); Q(new THREE.BoxGeometry(.06, .22, .38), GRY, 1.68, 5, g * 1.4); }
      Q(new THREE.BoxGeometry(.7, .55, 1.1), RED, 2.2, 4, 0, 0, 0, -.2); box(.1, .3, .7, null, 2.58, 4, 0, 0, 'glass');
      // la caisse en bois (comme sur la case), le jerrican, le casque
      box(2.2, 1.9, 2.2, '#b07a45', -7.2, 0, 3.4, .3); for (const y of [.1, .9, 1.7]) box(2.28, .18, 2.28, '#8d5c31', -7.2, y, 3.4, .3);
      put('solid', new THREE.BoxGeometry(2.9, .18, .3), '#8d5c31', -7.2, 1.05, 3.4 + .05, .3, 0, .72);
      ball(.62, '#f2c230', -7.2, 2.4, 3.4); box(.62, .2, .5, '#2a2c30', -6.95, 2.3, 3.75, .3);
      box(1.1, 1.4, .7, '#c62a22', -7.4, 0, -3.6, -.2); box(.25, .3, .25, '#d9b23a', -7.6, 1.4, -3.6, -.2); box(.6, .15, .14, '#c62a22', -7.25, 1.55, -3.6, -.2);
      cyl(.08, .08, 2.4, 5, '#6b4a2f', 8.4, 0, 4.6); sign('quad', .55, 8.4, 2.55, 4.68, 0);
    },
    mercadial() {
      // la place du Mercadial : grande place pavée, fermée au nord par une rangée de maisons (pierre à balcon, colombages de brique,
      // pans de bois blancs), à l'ouest la grande maison à colombages et son toit pentu, à l'est la maison de pierre et sa tourelle ;
      // la fontaine, les jeunes arbres, les bancs de pierre et les terrasses des restaurants
      const PAV = '#dccfb2', PAV2 = '#cbb998', COB = '#a8917a', STN = '#cdb48a', TMB = '#4a3324', BRK = '#c98a63', PLA = '#efe6d4', SHU = '#f3f0ea', TIL = '#9a5d45', SLA = '#5d646f', LAMP = '#23262b';
      // la dalle (posée sur le plateau) et le pavage de pierre : grandes dalles de calcaire clair au centre, petits pavés bruns sur les bords
      box(50.4, .7, 38.4, '#b5a283', 0, -.7, 0);
      const pave = (x0, z0, x1, z1, cw, ch, cols, seed, stag = true) => {
        const buckets = cols.map(() => []), g = .07; let r = seed;
        const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647;
        for (let j = 0, z = z0; z < z1 - .01; j++, z += ch) {
          const off = stag && j % 2 ? cw / 2 : 0;
          for (let xa = x0 - off; xa < x1 - .01; xa += cw) {
            const a0 = Math.max(x0, xa) + g / 2, a1 = Math.min(x1, xa + cw) - g / 2, b0 = z + g / 2, b1 = Math.min(z1, z + ch) - g / 2;
            if (a1 - a0 < .08 || b1 - b0 < .08) continue;
            const y = .02 + rnd() * .03, P = buckets[Math.floor(rnd() * cols.length)];
            P.push(a0, y, b0, a0, y, b1, a1, y, b1, a0, y, b0, a1, y, b1, a1, y, b0);
          }
        }
        buckets.forEach((P, i) => { if (P.length) tri(P, cols[i]); });
      };
      const SLAB = ['#e4d9c2', '#dbcfb4', '#e9e0cc', '#d3c6a9', '#ded2b9'], SETT = ['#a8917a', '#9a846e', '#b49e85', '#8e7965', '#a38a70'];
      pave(-24.2, -12.5, 13.7, 15.6, 1.3, .65, SLAB, 7);
      pave(17.1, -12.5, 24.2, 15.6, 1.3, .65, SLAB, 11);
      pave(13.7, -12.5, 17.1, 15.6, .6, .6, SETT, 13);
      pave(-24.2, 15.6, 24.2, 19.2, .6, .6, SETT, 17);
      pave(-24.2, -19.2, 24.2, -12.5, .6, .6, SETT, 19);
      const F = (x, z, ry) => { const c = Math.cos(ry), s = Math.sin(ry); return (u, e) => [x + c * u + s * e, z - s * u + c * e]; };
      const house = o => {
        const {x, z, w, d, ry = 0, H, wall, gH = 0, gC = STN, rh = 3.2, rc = TIL, rk = 'gable', cols = 2, rows = 2, shut = SHU, tim = null, jet = 0, dorm = 0, chim = 0, awn = 0, bal = false, shop = true, arches = 0} = o;
        const P = F(x, z, ry), fz = d / 2;
        if (gH) { const [a, b] = P(0, 0); box(w, gH, d, gC, a, 0, b, ry); }
        { const [a, b] = P(0, jet / 2); box(w, H - gH, d + jet, wall, a, gH, b, ry); roof(w + .7, d + jet + .8, rh, rc, a, H, b, rk, ry); }
        const y0 = gH, fh = (H - y0) / rows, ww = Math.min(1.15, w / cols * .42), us = [];
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const u = -w / 2 + (c + .5) * w / cols, y = y0 + r * fh + fh * .24, wh = fh * .52; us.push(u);
          const [wx, wz] = P(u, fz + jet); win(wx, y, wz, ww, wh, ry);
          if (shut) for (const g of [-1, 1]) { const [sx, sz] = P(u + g * (ww / 2 + .27), fz + jet + .13); box(.48, wh, .1, shut, sx, y, sz, ry); }
        }
        if (tim) {
          const e = fz + jet + .07, n = Math.max(2, Math.round(w / 1.15));
          for (let i = 0; i <= n; i++) { const [px, pz] = P(-w / 2 + i * w / n, e); box(.17, H - y0, .1, tim, px, y0, pz, ry); }
          for (let r = 0; r <= rows; r++) { const [bx2, bz] = P(0, e); box(w + .1, .2, .12, tim, bx2, y0 + r * fh - .1, bz, ry); }
          for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) {
            const u = -w / 2 + (i + .5) * w / n, pw = w / n; if (us.some(q => Math.abs(q - u) < pw * .55 + ww / 2)) continue;
            const [dx, dz] = P(u, e); put('solid', new THREE.BoxGeometry(Math.hypot(pw, fh) * .97, .15, .09), tim, dx, y0 + (r + .5) * fh, dz, ry, 0, Math.atan2(fh, pw) * ((i + r) % 2 ? 1 : -1));
          }
          if (jet) for (let i = 0; i <= n; i++) { const [cx2, cz] = P(-w / 2 + i * w / n, fz + jet / 2); put('solid', new THREE.BoxGeometry(.18, .5, jet + .1), tim, cx2, y0 - .2, cz, ry, .6); }
        }
        if (gH && shop) {
          const k = Math.max(1, Math.round(w / 3.2));
          for (let i = 0; i < k; i++) {
            const u = -w / 2 + (i + .5) * w / k, [sx, sz] = P(u, fz);
            if (i < arches) { win(sx, .3, sz, 1.4, 1.6, ry); arch(.7, .36, null, sx, 1.9, sz, ry, 'glass'); continue; }
            win(sx, .2, sz, Math.min(2.2, w / k * .7), gH * .72, ry);
            if (i < awn) { const [ax, az] = P(u, fz + .55); put('solid', new THREE.BoxGeometry(Math.min(2.4, w / k * .8), .08, 1.1), '#f6f3ec', ax, gH * .82, az, ry, .45); }
          }
        }
        for (let i = 0; i < dorm; i++) {
          const u = -w / 2 + (i + .5) * w / dorm, [dx, dz] = P(u, fz + jet - 1.1);
          box(1.2, 1.1, 1.3, wall, dx, H + .1, dz, ry); roof(1.5, 1.6, .7, rc, dx, H + 1.2, dz, 'gable', ry + Math.PI / 2);
          const [gx, gz] = P(u, fz + jet - .45); win(gx, H + .3, gz, .6, .65, ry);
        }
        for (let i = 0; i < chim; i++) { const [cx2, cz] = P(-w * .3 + i * w * .6, -d * .15); box(.75, rh + 1.3, .9, '#b9a07c', cx2, H, cz, ry); }
        if (bal) {
          const [bx2, bz] = P(0, fz + .45), yb = y0 + fh * .02; box(w * .82, .14, .9, '#cdb795', bx2, yb, bz, ry);
          const [rx2, rz] = P(0, fz + .88); box(w * .82, .55, .05, '#eeeeea', rx2, yb + .14, rz, ry); box(w * .84, .07, .1, '#eeeeea', rx2, yb + .68, rz, ry);
        }
        return P;
      };
      // la rangée nord
      house({x: -11.5, z: -15.5, w: 5, d: 7, H: 9.5, wall: '#dac7a4', cols: 2, rows: 3, gH: 2.8, gC: '#cbb58f', rc: SLA, rh: 3});
      const PB = house({x: -5.2, z: -15.5, w: 7.6, d: 7, H: 11, wall: '#d6bb88', gH: 3, gC: '#c9a874', cols: 3, rows: 3, rc: SLA, rk: 'hip', rh: 3.8, dorm: 2, chim: 2, awn: 2, bal: true});
      house({x: 1.6, z: -15.5, w: 6.4, d: 7, H: 8.2, wall: BRK, gH: 3, gC: '#b9a283', tim: TMB, jet: .55, cols: 2, rows: 2, shut: '#6d4a36', rk: 'hip', rh: 3.3, dorm: 1});
      house({x: 8.4, z: -15.5, w: 7.2, d: 7, H: 9.2, wall: PLA, gH: 2.7, tim: TMB, cols: 3, rows: 2, rh: 3.2});
      house({x: 14.4, z: -15.5, w: 4.8, d: 7, H: 8.6, wall: '#e8dcc6', gH: 2.7, tim: TMB, cols: 2, rows: 2, rh: 3});
      { const [lx, lz] = PB(3.9, 3.6); sign('mercadial', .55, lx + .25, 4.1, lz, 0); }
      // à l'ouest : la grande maison à colombages, son toit très pentu et sa haute cheminée ; et sa voisine
      house({x: -21, z: -3.6, w: 13, d: 8, ry: Math.PI / 2, H: 7.2, wall: BRK, gH: 3.4, gC: '#cdb488', tim: TMB, jet: .5, cols: 4, rows: 1, shut: null, rk: 'hip', rh: 6.4, dorm: 2, arches: 2});
      box(.95, 5.2, 1.1, '#b29a78', -21, 9.6, -3.6);
      house({x: -21, z: 6.4, w: 7, d: 8, ry: Math.PI / 2, H: 8.4, wall: '#d4c3a3', cols: 2, rows: 3, gH: 2.6, rh: 3});
      // à l'est : la maison de pierre aux volets gris, ses lucarnes, et la tourelle ; au nord-est une maison de pierre
      house({x: 21, z: 1.5, w: 15, d: 7, ry: -Math.PI / 2, H: 7.4, wall: '#d7cab4', gH: 2.7, gC: '#c9b896', cols: 4, rows: 2, shut: '#b9c3b2', rk: 'hip', rh: 4, dorm: 3, awn: 3});
      house({x: 20.8, z: -14.5, w: 8.4, d: 9, H: 8.8, wall: '#d2c0a0', cols: 2, rows: 3, gH: 2.7, rk: 'hip', rh: 3.4});
      cyl(1.5, 1.6, 10, 12, '#c9b593', 17.4, 0, -8.6); put('solid', new THREE.ConeGeometry(2, 3.4, 12), '#7d5140', 17.4, 11.7, -8.6);
      for (const y of [3, 6.5]) win(17.4, y, -7, .55, 1, 0);
      // la fontaine : marche ronde, vasque, colonne ouvragée et son couronnement
      { const fx = 4.5, fz = .5, k = 1.3;
        cyl(2.8 * k, 2.8 * k, .22, 18, '#cdbb98', fx, 0, fz); cyl(2.25 * k, 2.35 * k, .8, 18, '#d8c6a2', fx, .22, fz); cyl(2 * k, 2 * k, .08, 18, '#5fa3bf', fx, .9, fz, 'water');
        cyl(.5 * k, .55 * k, .5 * k, 8, '#bba985', fx, .9, fz); cyl(.26 * k, .34 * k, 2.6 * k, 8, '#a99676', fx, .9 + .5 * k, fz); cyl(.55 * k, .3 * k, .3 * k, 8, '#a99676', fx, .9 + 1.4 * k, fz);
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; put('solid', new THREE.BoxGeometry(.55 * k, .1 * k, .1 * k), '#8f8066', fx + Math.cos(a) * .4 * k, .9 + 1.15 * k, fz + Math.sin(a) * .4 * k, -a); }
        cyl(.62 * k, .3 * k, .45 * k, 8, '#a99676', fx, .9 + 3.1 * k, fz); ball(.3 * k, '#9c8a6e', fx, .9 + 3.8 * k, fz); cyl(.05 * k, .05 * k, .7 * k, 5, '#6d6152', fx, .9 + 4 * k, fz);
      }
      // la statue de la chope : un brasseur en bronze, tablier, casquette et moustache, une main sur la hanche, qui lève bien haut
      // sa chope pour trinquer — la mousse déborde et coule le long du verre ; socle de pierre à degrés, plaque de bronze, potelets et chaîne
      { const sx = -7.5, sz = .5, k = .62, BRZ = '#664c32', BRZ2 = '#9a7a49', PAT = '#5c7a68';
        const S = (w, h, d, c, x, y, z) => box(w * k, h * k, d * k, c, sx + x * k, y * k, sz + z * k);
        S(4.6, .28, 4.6, '#b6aea1', 0, 0, 0); S(3.9, .28, 3.9, '#c3bbad', 0, .28, 0);
        S(3, .42, 3, '#dad0bc', 0, .56, 0); S(2.45, 2.2, 2.45, '#e7decb', 0, .98, 0);
        for (const [dx, dz, w, d] of [[0, 1.23, 1.85, .05], [0, -1.23, 1.85, .05], [1.23, 0, .05, 1.85], [-1.23, 0, .05, 1.85]]) S(w, 1.6, d, '#d6ccb6', dx, 1.28, dz);
        S(1.35, .74, .07, '#6b4f2e', 0, 1.68, 1.27); for (const [y, w] of [[2.16, 1], [1.98, .8], [1.82, .8]]) S(w, .07, .08, '#c19e5f', 0, y, 1.3);
        S(3, .3, 3, '#dad0bc', 0, 3.18, 0); S(2.55, .22, 2.55, '#cec3ad', 0, 3.48, 0);
        const Y = 3.7, at3 = (x, y, z) => [sx + x * k, y * k, sz + z * k];
        const M = (geo, c, x, y, z, ry = 0, rx = 0, rz = 0) => { const [X, Yy, Z] = at3(x, y, z); return put('metal', geo, c, X, Yy, Z, ry, rx, rz); };
        const Yv = new THREE.Vector3(0, 1, 0), Qs = new THREE.Quaternion(), Es = new THREE.Euler(), Dv = new THREE.Vector3();
        const limb = (p0, p1, r0, r1, c = BRZ, joint = true) => {
          Dv.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]); const L = Dv.length(); Dv.normalize(); Qs.setFromUnitVectors(Yv, Dv); Es.setFromQuaternion(Qs, 'YXZ');
          M(new THREE.CylinderGeometry(r1 * k, r0 * k, L * k, 8), c, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p0[2] + p1[2]) / 2, Es.y, Es.x, Es.z);
          if (joint) M(new THREE.DodecahedronGeometry(r1 * k * 1.08, 0), c, p1[0], p1[1], p1[2]);
        };
        M(new THREE.CylinderGeometry(1.02 * k, 1.12 * k, .3 * k, 10), PAT, 0, Y + .15, 0);                  // le petit socle de bronze, vert-de-gris
        const y0 = Y + .3;
        for (const g of [-1, 1]) {                                                                           // jambes, pantalon, sabots
          M(new THREE.BoxGeometry(.46 * k, .28 * k, .78 * k), BRZ, g * .33, y0 + .14, .1);
          limb([g * .33, y0 + .25, 0], [g * .34, y0 + 1.15, .02], .25, .24, BRZ, true); limb([g * .34, y0 + 1.15, .02], [g * .3, y0 + 2.15, 0], .24, .3, BRZ, false);
        }
        M(new THREE.CylinderGeometry(.6 * k, .52 * k, 1.9 * k, 9), BRZ, 0, y0 + 3, 0);                          // le torse (bon vivant)
        M(new THREE.DodecahedronGeometry(.62 * k, 1), BRZ, 0, y0 + 2.75, .18);                                // la bedaine
        M(new THREE.CylinderGeometry(.64 * k, .64 * k, .16 * k, 9), BRZ2, 0, y0 + 2.35, 0);                    // la ceinture
        M(new THREE.BoxGeometry(1.15 * k, 1.95 * k, .1 * k), BRZ2, 0, y0 + 1.75, .62, 0, -.08);                 // le tablier de brasseur
        M(new THREE.BoxGeometry(.7 * k, .55 * k, .1 * k), BRZ2, 0, y0 + 3.05, .55, 0, .12);
        for (const g of [-1, 1]) M(new THREE.DodecahedronGeometry(.3 * k, 0), BRZ, g * .62, y0 + 3.85, 0);    // les épaules
        M(new THREE.CylinderGeometry(.2 * k, .24 * k, .3 * k, 8), BRZ, 0, y0 + 4.08, 0);                        // le cou
        M(new THREE.DodecahedronGeometry(.44 * k, 1), BRZ, 0, y0 + 4.55, .02);                                 // la tête
        M(new THREE.BoxGeometry(.5 * k, .11 * k, .14 * k), BRZ2, 0, y0 + 4.4, .42, 0, 0, 0);                   // la moustache
        M(new THREE.BoxGeometry(.13 * k, .2 * k, .16 * k), BRZ, 0, y0 + 4.55, .45);                            // le nez
        M(new THREE.CylinderGeometry(.47 * k, .45 * k, .2 * k, 10), BRZ2, 0, y0 + 4.9, 0);                     // la casquette
        M(new THREE.BoxGeometry(.6 * k, .06 * k, .38 * k), BRZ2, 0, y0 + 4.83, .42);
        limb([-.62, y0 + 3.85, 0], [-1.05, y0 + 3.05, .05], .2, .18); limb([-1.05, y0 + 3.05, .05], [-.62, y0 + 2.5, .2], .18, .17);   // le poing sur la hanche
        const H = [.98, y0 + 5.55, .28];
        limb([.62, y0 + 3.85, 0], [1.08, y0 + 4.65, .12], .2, .18); limb([1.08, y0 + 4.65, .12], H, .18, .17);                       // le bras levé
        M(new THREE.BoxGeometry(.46 * k, .42 * k, .44 * k), BRZ, H[0], H[1] + .15, H[2], 0, 0, -.3);            // le poing serré sur l'anse
        const aM = -.38, R = (a, x, y) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
        const C = [H[0] + R(aM, 1.3, .3)[0], H[1] + R(aM, 1.3, .3)[1]], zc = H[2], at = (x, y) => { const [u, v] = R(aM, x, y); return [C[0] + u, C[1] + v]; };
        M(new THREE.CylinderGeometry(.8 * k, .74 * k, 2 * k, 14), BRZ, C[0], C[1], zc, 0, 0, aM);                 // la chope
        for (const t of [-.9, .9]) { const [x, y] = at(0, t); M(new THREE.CylinderGeometry(.85 * k, .85 * k, .16 * k, 14), BRZ2, x, y, zc, 0, 0, aM); }
        for (let i = 0; i < 12; i++) { const ph = i / 12 * Math.PI * 2, [x, y] = at(Math.sin(ph) * .8, 0); M(new THREE.BoxGeometry(.1 * k, 1.6 * k, .1 * k), BRZ2, x, y, zc + Math.cos(ph) * .8, 0, 0, aM); }   // les côtes du verre
        { const [x, y] = at(-.8, 0); M(new THREE.TorusGeometry(.5 * k, .15 * k, 7, 12, Math.PI), BRZ, x, y, zc, 0, 0, Math.PI / 2 + aM); }   // l'anse
        for (const [dx, dy, dz, r] of [[-.42, .12, .2, .42], [.05, .3, -.15, .48], [.48, .16, .2, .4], [.16, .56, .15, .36], [-.24, .5, -.24, .34], [.62, -.02, -.3, .3], [-.66, 0, -.24, .3], [0, .2, .52, .36], [-.1, .72, 0, .28]]) {
          const [x, y] = at(dx, 1.02 + dy); M(new THREE.DodecahedronGeometry(r * k, 1), BRZ2, x, y, zc + dz);    // la mousse
        }
        for (const [px, pz, len] of [[.8, .1, .9], [.55, .6, .55], [-.28, .76, .7], [.78, -.38, .42]]) {        // elle coule le long du verre
          const [x, y] = at(px, .95 - len / 2); M(new THREE.CylinderGeometry(.12 * k, .16 * k, len * k, 6), BRZ2, x, y, zc + pz, 0, 0, aM);
          const [bx2, by] = at(px, .95 - len); M(new THREE.DodecahedronGeometry(.17 * k, 0), BRZ2, bx2, by, zc + pz);
        }
        for (const [cx2, cz] of [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]]) S(.26, 1.05, .26, '#34373a', cx2, 0, cz);   // potelets et chaîne
        for (const [x, z, w, d] of [[0, -2.6, 5.2, .07], [0, 2.6, 5.2, .07], [-2.6, 0, .07, 5.2], [2.6, 0, .07, 5.2]]) S(w, .07, d, '#2b2e31', x, .78, z);
      }
      // les jeunes arbres (l'un dans sa grille), les bancs de pierre, quelques réverbères muraux
      for (const [tx, tz, s] of [[11.5, -5, 1.35], [9.2, 6, 1]]) { box(.25 * s, 2.4 * s, .25 * s, '#6b4a2f', tx, 0, tz); ball(1.7 * s, '#78a548', tx, 3.2 * s, tz); ball(1.2 * s, '#6c9a40', tx + .8 * s, 2.8 * s, tz + .3 * s); ball(1.1 * s, '#86b252', tx - .6 * s, 3.7 * s, tz - .4 * s); }
      for (const [gx, gz] of [[-.45, -.45], [.45, -.45], [.45, .45], [-.45, .45]]) box(.05, 1.2, .05, LAMP, 9.2 + gx, 0, 6 + gz);
      for (const [bx2, bz, ry] of [[-11, 6, 0], [-2.5, 9.5, 0], [.5, -5.5, 0], [12.5, 10, Math.PI / 2], [-14, -3, Math.PI / 2]]) { box(2.3, .45, .75, '#ebe2d1', bx2, 0, bz, ry); box(2.35, .1, .8, '#a9774b', bx2, .45, bz, ry); }
      for (const [lx, lz] of [[-8.5, -11.85], [4.9, -11.7], [11.9, -11.85], [17.2, 5.5]]) { box(.12, .9, .5, LAMP, lx, 4.3, lz); box(.38, .5, .38, null, lx, 4.6, lz + .2, 0, 'glass'); }
      // les terrasses : tables, chaises en rotin, parasols blancs (à l'est, et au coin nord-ouest)
      const table = (tx, tz) => {
        cyl(.06, .06, .72, 5, LAMP, tx, 0, tz); cyl(.5, .5, .05, 10, '#2e3236', tx, .72, tz);
        for (let i = 0; i < 3; i++) { const a = i * 2.1 + tx, cx2 = tx + Math.cos(a) * .95, cz = tz + Math.sin(a) * .95; box(.5, .45, .5, '#c9a46a', cx2, 0, cz, -a); box(.5, .55, .1, '#b8925a', cx2 + Math.cos(a) * .25, .45, cz + Math.sin(a) * .25, -a + Math.PI / 2); }
      };
      const parasol = (px, pz) => { cyl(.05, .05, 2.4, 5, '#d8d4cc', px, 0, pz); put('solid', new THREE.ConeGeometry(1.9, .55, 8), '#f6f3ec', px, 2.6, pz); };
      for (const [tx, tz] of [[14, -4.5], [14.5, -1], [14, 2.5], [14.6, 6], [13.5, 9.5]]) table(tx, tz);
      parasol(13.3, -2.6); parasol(13.6, 4.3);
      for (const [tx, tz] of [[-12.3, -9.6], [-9.2, -9.8]]) table(tx, tz);
      parasol(-10.8, -9.7);
    },
    jardin() {
      // le jardin public : un long plateau en pointe, perché sur ses murs de pierre au-dessus de la Bave ; devant, la placette
      // (stationnements, arceaux à vélos), le muret et sa grille verte, le portail, le monument aux morts ; dedans, allées de sable,
      // grands arbres (catalpa, cèdres, platanes), bancs et réverbères
      const ST = '#c9ab74', ST2 = '#b0925e', GR = '#7cae4c', SAND = '#d9c79d', ASPH = '#8c8983', FER = '#2f5a3a', H0 = 1.9, MON = '#ece8df', BRZ = '#d2c8ae';
      const prism = (pts, y0, y1, top, side) => {
        const T = []; for (let i = 1; i < pts.length - 1; i++) T.push(pts[0][0], y1, pts[0][1], pts[i + 1][0], y1, pts[i + 1][1], pts[i][0], y1, pts[i][1]);
        tri(T, top); const S = [];
        pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length]; S.push(a[0], y0, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y0, a[1], b[0], y1, b[1], a[0], y1, a[1]); });
        tri(S, side);
        pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); box(L + .2, .14, .32, ST2, (a[0] + b[0]) / 2, y1 - .07, (a[1] + b[1]) / 2, -Math.atan2(b[1] - a[1], b[0] - a[0])); });   // la margelle
      };
      const seg = (x0, z0, x1, z1, w, h, color, y) => box(Math.hypot(x1 - x0, z1 - z0), h, w, color, (x0 + x1) / 2, y, (z0 + z1) / 2, -Math.atan2(z1 - z0, x1 - x0));
      const fence = (x0, z0, x1, z1, y, h = .72) => {
        seg(x0, z0, x1, z1, .06, .06, FER, y + h); seg(x0, z0, x1, z1, .05, .05, FER, y + .1);
        const n = Math.max(1, Math.round(Math.hypot(x1 - x0, z1 - z0) / .28)); for (let i = 0; i <= n; i++) { const u = i / n; box(.045, h + .1, .045, FER, lerp(x0, x1, u), y, lerp(z0, z1, u)); }
      };
      const leafy = (x, z, s, c, y = H0) => { box(.42 * s, 2.2 * s, .42 * s, '#6b4a2f', x, y, z); ball(1.7 * s, c, x, y + 3 * s, z); ball(1.25 * s, c, x + .95 * s, y + 2.5 * s, z + .4 * s); ball(1.15 * s, c, x - .85 * s, y + 2.6 * s, z - .3 * s); ball(1.05 * s, c, x + .2 * s, y + 3.9 * s, z - .5 * s); };
      const conifer = (x, z, h, c = '#2f5a34', y = H0) => { box(.3, h * .25, .3, '#5a3a24', x, y, z); for (let i = 0; i < 3; i++) put('solid', new THREE.ConeGeometry(h * (.26 - i * .06), h * (.5 - i * .08), 7), i % 2 ? '#2a5230' : c, x, y + h * (.32 + i * .2), z, i); };
      // (sur le plateau, le jardin longe la Bave dessinée : son mur de pierre tombe droit dans la rivière)
      // le plateau du parc : murs de calcaire tout autour, pelouse dessus
      const outline = [[-14.5, 25.4], [9.6, 25.4], [9.6, -19], [5, -25.5], [-1.5, -28.5], [-8.5, -26], [-14.5, -19]];
      prism(outline, 0, H0, GR, ST);
      // les assises de pierre du mur de soutènement, la clôture grillagée au bord du vide côté rivière, la cabane de la pointe
      outline.forEach((a, i) => { if (i === 0) return; const b = outline[(i + 1) % outline.length]; for (const f of [.3, .62]) seg(a[0], a[1], b[0], b[1], .09, .07, '#a98c58', H0 * f); });
      for (let i = 1; i < outline.length - 1; i++) { const a = outline[i], b = outline[i + 1]; if (a[0] > 9 || b[0] > -14) { const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.6)); seg(a[0], a[1], b[0], b[1], .04, .04, '#9aa39a', H0 + .62); for (let u = 0; u <= n; u++) box(.06, .64, .06, '#8a918a', lerp(a[0], b[0], u / n), H0, lerp(a[1], b[1], u / n)); } }
      box(1.9, 1.3, 1.5, '#cdbfa2', 2.2, H0, -24.2, .35); roof(2.1, 1.7, .45, '#7d6a58', 2.2, H0 + 1.3, -24.2, 'shed', .35); box(1.2, .6, .03, '#5aa0c8', 2.45, H0 + .35, -23.42, .35);
      // la placette devant (bitume), les places de stationnement, les arceaux à vélos
      box(24.1, H0, 7.4, ASPH, -2.45, 0, 29.1); box(24.1, .1, .3, '#b7b2a8', -2.45, H0, 25.75);
      for (let i = 0; i < 6; i++) { const x = -12.5 + i * 3.6; seg(x, 32.6, x + 1.2, 27.2, .1, .02, '#f2f2f2', H0); }
      for (let i = 0; i < 6; i++) { const x = -12 + i * 2.6; box(.07, .55, .07, '#1e1e1e', x - .3, H0, 26.6); box(.07, .55, .07, '#1e1e1e', x + .3, H0, 26.6); box(.67, .07, .07, '#1e1e1e', x, H0 + .55, 26.6); }
      // le muret de pierre, la grille verte, le portail ouvert, ses piliers
      const gx0 = 1.2, gx1 = 4.6;
      for (const [a, b] of [[-14.5, gx0], [gx1, 9.6]]) { box(b - a, .42, .55, '#bda47a', (a + b) / 2, H0, 25.1); box(b - a + .1, .08, .65, ST2, (a + b) / 2, H0 + .42, 25.1); fence(a + .15, 25.1, b - .15, 25.1, H0 + .5); }
      for (const x of [gx0, gx1]) { box(.5, 1.5, .5, '#c9b48a', x, H0, 25.1); box(.62, .14, .62, ST2, x, H0 + 1.5, 25.1); }
      for (const [x, ry] of [[gx0 + .3, .9], [gx1 - .3, -.9]]) { const L = (gx1 - gx0) / 2 - .3; box(L, .9, .06, FER, x + Math.cos(ry) * L / 2 * (x < 3 ? 1 : -1), H0 + .1, 25.1 - Math.sin(Math.abs(ry)) * L / 2, ry); }
      box(.08, 1.3, .08, '#444', gx1 + .9, H0, 26.1); sign('jardin', .55, gx1 + .9, H0 + 1.5, 26.15);
      // les allées de sable et la grande clairière d'entrée
      box(13, .04, 7, SAND, -1, H0, 20.5);
      for (const [x0, z0, x1, z1, w] of [[2.9, 24, 2, 12, 2.2], [2, 12, -1, 0, 2], [-1, 0, -1.5, -12, 2], [-1.5, -12, -1.5, -24, 1.8], [2, 12, 7, 2, 1.4], [7, 2, 6, -14, 1.4], [6, -14, -1.5, -22, 1.4], [-1, 0, -10, -6, 1.4], [-10, -6, -11, -18, 1.3]]) seg(x0, z0, x1, z1, w, .05, SAND, H0);
      // le monument aux morts : socle à gradins, piédestal blanc, le poilu qui brandit son drapeau, l'aigle à ses pieds
      { const mx = -3.4, mz = 20.6, y = H0, k = 1.55;
        const bx = (w, h, d, c, dx, dy, dz, ry = 0) => box(w * k, h * k, d * k, c, mx + dx * k, y + dy * k, mz + dz * k, ry);
        const pt = (geo, c, dx, dy, dz, ry, rx, rz) => put('solid', geo, c, mx + dx * k, y + dy * k, mz + dz * k, ry, rx, rz);
        bx(3.4, .22, 3.4, MON, 0, 0, 0); bx(2.8, .22, 2.8, MON, 0, .22, 0); bx(2.2, .26, 2.2, '#e3dfd4', 0, .44, 0);
        bx(1.3, 1.7, 1.3, MON, 0, .7, 0); bx(.9, .9, .05, '#cfc9bb', 0, 1, .66); bx(.05, .9, .9, '#cfc9bb', .66, 1, 0); bx(.05, .9, .9, '#cfc9bb', -.66, 1, 0);
        bx(1.6, .22, 1.6, '#e3dfd4', 0, 2.4, 0); bx(1.15, .42, 1.15, MON, 0, 2.62, 0); bx(1.3, .12, 1.3, '#e3dfd4', 0, 3.04, 0);
        rock(.55 * k, .28 * k, .5 * k, BRZ, mx, y + 3.3 * k, mz, 3); pt(new THREE.BoxGeometry(1.1 * k, .1 * k, .35 * k), '#c9bfa3', .3, 3.38, .15, .4, 0, .15);
        const by = 3.45;
        bx(.17, .85, .2, BRZ, -.13, by, 0); bx(.17, .85, .2, BRZ, .13, by, 0);
        cyl(.2 * k, .36 * k, .85 * k, 8, BRZ, mx, y + (by + .45) * k, mz); bx(.5, .6, .32, BRZ, 0, by + 1.2, 0); ball(.19 * k, BRZ, mx + .04 * k, y + (by + 2.02) * k, mz);
        bx(.36, .1, .36, BRZ, .04, by + 2.16, 0);
        pt(new THREE.BoxGeometry(.13 * k, .78 * k, .13 * k), BRZ, .38, by + 2.05, 0, 0, 0, -.55);
        cyl(.03 * k, .03 * k, 1.9 * k, 5, '#bdb39b', mx + .6 * k, y + (by + 2.1) * k, mz); pt(new THREE.BoxGeometry(.5 * k, .32 * k, .03 * k), '#c9bfa3', .86, by + 3.65, 0, 0, 0, -.1);
        pt(new THREE.BoxGeometry(.12 * k, .7 * k, .12 * k), BRZ, -.34, by + 1.25, 0, 0, 0, .25); ball(.16 * k, BRZ, mx - .46 * k, y + (by + .95) * k, mz + .05 * k);
        for (let i = 0; i < 7; i++) ball(.4, ['#d989b0', '#c06a95', '#e3a3c4'][i % 3], mx + Math.cos(i * .9) * 3.1, y + .25, mz + Math.sin(i * .9) * 3.1);
      }
      // les grands arbres : le catalpa à l'entrée, les cèdres et thuyas sombres, les platanes vers la pointe
      leafy(-10.5, 19.5, 1.45, '#7fae4a'); leafy(7, 20.5, 1.05, '#6a9c42');
      conifer(-6.5, 10, 9, '#2b5532'); conifer(-1.5, 7, 10.5, '#30603a'); conifer(-10.5, 3, 8, '#2b5532'); conifer(6.5, -2, 7.5, '#356640');
      leafy(3, -6, 1.5, '#8aa94a'); leafy(-7, -11, 1.4, '#7c9e45'); leafy(4, -17, 1.35, '#94ad4e'); leafy(-4, -21, 1.2, '#86a648'); leafy(-11.5, -15, 1.1, '#6f9a42'); leafy(8, 9, 1, '#76a345');
      // bancs, réverbères, massifs de fleurs
      for (const [x, z, ry] of [[-.5, 15, 0], [5, 4, 1.4], [-4.5, -3, -.4], [2, -11, .3], [-8.5, -20, .8]]) { box(1.3, .1, .45, '#7a5230', x, H0 + .38, z, ry); box(1.3, .4, .08, '#7a5230', x, H0 + .48, z - .22, ry); for (const s of [-.5, .5]) box(.08, .38, .4, '#333', x + s * Math.cos(ry), H0, z - s * Math.sin(ry), ry); }
      for (const [x, z] of [[0, 18], [4.2, 9], [-3, 1], [3.5, -9], [-1, -19]]) { cyl(.06, .08, 2.1, 6, '#1f2328', x, H0, z); box(.28, .32, .28, null, x, H0 + 2.1, z, 0, 'glass'); box(.36, .06, .36, '#1f2328', x, H0 + 2.42, z); }
      for (let i = 0; i < 10; i++) ball(.42, ['#d989b0', '#e0a44a', '#c84a5a', '#f0d070'][i % 4], -13.6 + i * 1.3, H0 + .25, 24.2);
    },
    couvent() {
      // le couvent de la Visitation (1712-1721), à côté de sa case : le cloître carré autour de sa cour, la longue aile à arcades
      // (façade au sud, côté jardin), les toits d'ardoise à lucarnes ; le grand jardin clos de hauts murs (dessiné par Reda),
      // le kiosque au toit pointu dans l'herbe ; côté nord, la statue du Sacré-Cœur sur son socle, sous le grand cèdre.
      const ox = -2, X = x => x + ox;                                                          // le modèle est recentré sur son origine
      const lime = '#e9dfc7', lime2 = '#dccfb2', slate = '#59616d', slate2 = '#4c5460', wallc = '#cbb991', cap = '#b5a37c', dark = '#3a3631';
      box(50, .5, 42, '#8fbd66', 0, -.4, 0);                                                   // la pelouse
      box(26, .12, 25, '#97c46d', X(12), 0, 7.5);                                              // le jardin, un peu plus vert
      box(1.6, .14, 15, '#d8ccb0', X(9), 0, 4); box(14, .14, 1.4, '#d8ccb0', X(9), 0, 11);       // les allées de gravier
      // le cloître : quatre corps de bâtiment autour de la cour
      box(21, 7, 6, lime, X(-10.5), 0, -8); box(21, 7.4, 5, lime, X(-10.5), 0, 5.5); box(6, 6.4, 8, lime2, X(-18), 0, -1);
      box(5, 4, 8, lime2, X(-2.5), 0, -1);                                                     // la galerie du cloître, côté est
      box(10, .15, 8, '#9cc87a', X(-10), 0, -1);                                               // la cour, avec son arbre
      tree(X(-10), -1, .75, '#4f8a3a');
      roof(22, 7.2, 3.8, slate, X(-10.5), 7, -8, 'hip'); roof(22, 6.2, 3.8, slate, X(-10.5), 7.4, 5.5, 'hip');
      roof(9, 7.2, 3, slate2, X(-18), 6.4, -1, 'gable', Math.PI / 2); roof(9, 5.6, 1.6, slate2, X(-2.5), 4, -1, 'shed', -Math.PI / 2);
      // la longue aile vers l'est, et sa galerie d'arcades au rez-de-chaussée (côté jardin, au sud)
      box(22, 6.6, 5.2, lime, X(11), 0, -8.4); roof(22.8, 6.4, 3.4, slate, X(11), 6.6, -8.4, 'hip');
      box(22, .5, 1.6, lime2, X(11), 3.6, -5.2);                                                // le bandeau au-dessus des arcades
      for (let i = 0; i < 9; i++) { const ax = X(1.4 + i * 2.4); box(1.5, 2.1, .2, dark, ax, 0, -5.72); arch(.75, .2, dark, ax, 2.1, -5.72); box(.5, 3.6, .5, lime2, ax + 1.2, 0, -5.5); }
      for (let i = 0; i < 8; i++) win(X(2.6 + i * 2.6), 4.4, -5.7, 1, 1.5);                       // l'étage de l'aile
      // les fenêtres et les lucarnes du cloître (côté jardin et côté nord)
      for (let i = 0; i < 7; i++) { const wx = X(-19 + i * 2.8); win(wx, 1.2, 8.05, 1, 1.6); win(wx, 4.3, 8.05, 1, 1.6); win(wx, 1.2, -11.05, 1, 1.6); win(wx, 4.3, -11.05, 1, 1.6); }
      for (let i = 0; i < 4; i++) for (const z of [4.9, -6.3]) { const dx = X(-17.5 + i * 4.6), up = z > 0 ? 1 : -1; box(1.3, 1.3, 1.2, lime, dx, z > 0 ? 7.9 : 7.5, z + up * 1.5); roof(1.3, 1.6, .8, slate2, dx, z > 0 ? 9.2 : 8.8, z + up * 1.5, 'gable', Math.PI / 2); win(dx, z > 0 ? 8.1 : 7.7, z + up * 2.12, .6, .7); }
      for (let i = 0; i < 5; i++) { const dx = X(3 + i * 4.2); box(1.2, 1.2, 1.1, lime, dx, 7, -6.4); roof(1.2, 1.5, .75, slate2, dx, 8.2, -6.4, 'gable', Math.PI / 2); win(dx, 7.2, -5.85, .55, .65); }
      for (const z of [-3, 1.5]) for (const y of [1.2, 4.2]) win(X(-21.05), y, z, 1, 1.6, Math.PI / 2);
      for (const y of [1.2, 4.2]) win(X(22.05), y, -8.4, 1, 1.5, Math.PI / 2);
      for (const [cx, cy, cz] of [[-15, 9.6, -8], [-4, 9.6, -8], [-12, 10, 5.5], [8, 9, -8.6], [19, 9, -8.6]]) box(.8, 2.2, .8, '#a65a3e', X(cx), cy, cz);   // les cheminées
      box(1.8, 2.8, .3, '#5b3d27', X(-10.5), 0, 8.1);                                          // la porte côté jardin
      // le kiosque au toit pointu, dans l'herbe du jardin
      cyl(1.1, 1.2, 1.3, 8, lime2, X(4), 0, 13); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; box(.18, 1.5, .18, '#f0ece4', X(4) + Math.cos(a) * .9, 1.3, 13 + Math.sin(a) * .9); }
      put('solid', new THREE.ConeGeometry(1.45, 1.9, 8), slate, X(4), 3.75, 13); box(.14, .5, .14, '#2f3540', X(4), 4.7, 13);
      // le grand mur du jardin clos (en rouge sur le plan de Reda) : de l'aile vers le sud, puis le long du jardin jusqu'au cloître
      const wall = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), ry = -Math.atan2(z1 - z0, x1 - x0); box(L + .6, 3.4, .6, wallc, (x0 + x1) / 2, 0, (z0 + z1) / 2, ry); box(L + .8, .25, .9, cap, (x0 + x1) / 2, 3.4, (z0 + z1) / 2, ry); };
      wall(X(22.4), -6, X(26), 19.5); wall(X(26), 19.5, X(-21.5), 18.5); wall(X(-21.5), 18.5, X(-21.5), 8);
      box(2.6, 3.9, .9, cap, X(-8), 0, 18.7); box(1.8, 2.6, .7, '#5b3d27', X(-8), 0, 18.95);   // le portail
      for (const [tx, tz, s] of [[22, 15, 1.05], [17, 17, .9], [23, 4, .95], [12, 16.5, 1], [2, 17, .85], [-15, 15.5, 1], [-19, 12, .8]]) tree(X(tx), tz, s, ['#5c9a44', '#4f8a3a', '#6aa84f'][Math.abs(tx) % 3]);
      sign('couvent', 1, X(4), 2.55, 19.85, 0);                                                // la plaque sur le mur, côté rue
      // côté nord : la statue du Sacré-Cœur, sur son socle à deux marches, entre deux jardinières, et le grand cèdre
      const sx = X(3.5), sz = -16;
      box(4.2, .3, 3.4, '#b9b4a8', sx, 0, sz); box(3, .3, 2.4, '#c9c4b8', sx, .3, sz); box(1.2, 2.3, 1.2, '#ecebe6', sx, .6, sz); box(1.5, .25, 1.5, '#e2e0da', sx, 2.85, sz);
      cyl(.26, .42, 1.7, 8, '#f6f5f1', sx, 3.1, sz); put('solid', new THREE.SphereGeometry(.22, 10, 8), '#f6f5f1', sx, 5.05, sz);
      box(1.7, .22, .24, '#f6f5f1', sx, 4.35, sz, 0); box(.5, .7, .3, '#f6f5f1', sx, 4.05, sz + .05);
      for (const dx of [-1.25, 1.25]) { box(.7, .6, .7, '#f0eee8', sx + dx, .6, sz + .4); ball(.35, '#6a9a4a', sx + dx, 1.35, sz + .4); }
      for (let k = 0; k < 5; k++) put('solid', new THREE.ConeGeometry(4.4 - k * .75, 2.6, 9), ['#3c5e3a', '#46693f', '#3a5a36', '#456a40', '#3e623b'][k], X(9), 2.2 + k * 1.7, -16.5);
      box(.7, 2.4, .7, '#5a3f2a', X(9), 0, -16.5);
      tree(X(-14), -16.5, .9, '#4f8a3a');
    },
    dyonisos() {
      // la Confrérie de Dyonisos (l'ancien casino / Petit Opéra), rue Léon Moussinac : dans son vrai sens, façade au nord (vers -z).
      // Devant, la terrasse couverte en L (piliers de pierre blonde, palissade de bois sombre, toit de tuiles), l'angle coupé avec son
      // panneau d'affiches ; derrière, la grande maison crème « Galerie d'Art » (trois étages, débords de toit sur consoles, lucarne,
      // cheminées) ; à l'est, l'ancienne salle de spectacle ; au coin, le totem.
      const stone = '#c9a466', stone2 = '#b8935a', wood = '#4b3527', beam = '#5d4129', tile = '#a5553a', tile2 = '#8c4630', cream = '#ece3cf';
      box(27, .5, 25, '#cdbf9f', 0, -.4, 0);
      box(4, .14, 12, '#b9ac90', -14.2, 0, -6.5);                                              // l'allée dallée côté ouest
      // la salle de spectacle, à l'est
      box(10, 5, 14, '#ddd2bc', 8, 0, 3); roof(15, 11, 3, '#9a5235', 8, 5, 3, 'gable', Math.PI / 2);
      for (const z of [-1, 3, 7]) { win(13.05, 2, z, 1.1, 1.8, Math.PI / 2); win(2.95, 2, z + .6, 1.1, 1.8, Math.PI / 2); }
      for (const x of [5.5, 10.5]) win(x, 1.8, 10.05, 1.2, 2);
      box(2, 2.8, .3, wood, 8, 0, 10.1);
      // la maison « Galerie d'Art » : trois étages, crépi crème
      box(12, 9.9, 10, cream, -3, 0, 1);
      box(12.3, .35, 10.3, '#d9cfb8', -3, 3.2, 1); box(12.3, .35, 10.3, '#d9cfb8', -3, 6.5, 1);   // les bandeaux entre étages
      roof(14, 12, 3.6, tile2, -3, 9.9, 1, 'hip');
      for (let i = 0; i < 11; i++) for (const z of [-5.2, 7.2]) box(.28, .35, .9, '#6b4426', -8.4 + i * 1.08, 9.55, z);   // les consoles sous le débord
      for (let i = 0; i < 9; i++) for (const x of [-9.2, 3.2]) box(.9, .35, .28, '#6b4426', x, 9.55, -3.4 + i * 1.1);
      box(2.2, 1.7, 1.8, cream, -3, 10.2, -3.2); roof(2.2, 2.6, 1.3, tile2, -3, 11.9, -3.2, 'gable', Math.PI / 2); win(-3, 10.55, -4.15, 1.1, .9);  // la lucarne
      box(.9, 2.6, .9, '#9a4a34', -7.6, 11, 3.2); box(.9, 2.8, .9, '#9a4a34', 1.6, 11, 4.4); box(1.1, .25, 1.1, '#7d3a28', -7.6, 13.6, 3.2); box(1.1, .25, 1.1, '#7d3a28', 1.6, 13.8, 4.4);
      for (const x of [-7, -3, 1]) {                                                           // les fenêtres : volets blancs, petits balcons de fer
        win(x, 7.4, -4.05, 1.3, 1.9); box(.55, 2, .2, '#f3f0e8', x - 1, 7.35, -4.1); box(.55, 2, .2, '#f3f0e8', x + 1, 7.35, -4.1);
        box(1.6, .12, .45, '#2a2a2e', x, 7.4, -4.35); box(1.6, .6, .06, '#2a2a2e', x, 7.5, -4.55);
        win(x, 4.4, -4.05, 1.3, 1.7);
        for (const y of [1, 4.2, 7.4]) win(x, y, 6.05, 1.3, 1.8);                                 // et derrière
      }
      for (const z of [-1.5, 2, 5]) for (const y of [4.2, 7.4]) win(-9.05, y, z, 1.2, 1.8, Math.PI / 2);
      sign('dyonisos_g', .62, -3, 6.85, -4.22, Math.PI);                                      // « Galerie d'Art »
      // la terrasse couverte, devant la maison
      box(20, .16, 8, '#b9a98a', -2, 0, -8.2);
      for (const x of [-11.5, -7.6, -3.7, .2, 3.6]) box(1.1, 4, 1.1, stone, x, 0, -11.7);
      for (const z of [-8.2, -5]) box(1.1, 4, 1.1, stone, -11.5, 0, z);
      for (let i = 0; i < 4; i++) { const xa = [-11.5, -7.6, -3.7, .2, 3.6][i], xb = [-11.5, -7.6, -3.7, .2, 3.6][i + 1]; box(xb - xa - 1.1, 2.3, .25, wood, (xa + xb) / 2, 0, -11.65); }
      for (const [za, zb] of [[-11.7, -8.2], [-8.2, -5]]) box(.25, 2.3, zb - za - 1.1, wood, -11.45, 0, (za + zb) / 2);
      box(.9, 4, 3.9, stone2, 5.65, 0, -10.6, Math.PI / 4);                                      // l'angle coupé, en pierre
      box(1.75, 2.4, .12, '#d8a637', 5.35, 1, -11.2, Math.PI / 4 + Math.PI); box(1.4, 2, .06, '#2b2233', 5.3, 1.2, -11.28, Math.PI / 4 + Math.PI);   // le panneau d'affiches
      box(.6, .5, .05, '#d8343a', 5.26, 2.4, -11.33, Math.PI / 4 + Math.PI); box(1, .12, .05, '#ffd23f', 5.26, 1.6, -11.33, Math.PI / 4 + Math.PI);
      box(1, 4, 6.7, stone, 7.3, 0, -6.2);                                                     // le mur de pierre côté rue Léon Moussinac
      for (const z of [-7.6, -5]) box(.15, .9, .7, '#2b3846', 7.85, 1.8, z);
      box(.8, .2, .55, '#6aa0d8', 7.88, 2.9, -8.6);                                            // la plaque de rue
      box(19.6, .6, .7, beam, -3.8, 4, -11.7); box(.7, .6, 7.4, beam, -11.5, 4, -8.2);          // les poutres
      roof(21.5, 9.2, 2.2, tile, -2.2, 4.55, -8.1, 'hip');
      for (let i = 0; i < 17; i++) box(.26, .26, 1, beam, -12 + i * 1.25, 4.3, -12.35);          // les chevrons qui dépassent
      for (let i = 0; i < 6; i++) box(1, .26, .26, beam, -12.35, 4.3, -11.5 + i * 1.3);
      for (let i = 0; i < 10; i++) put('glass', new THREE.SphereGeometry(.17, 8, 6), null, -10.8 + i * 1.75, 3.75 - Math.sin(i * .9) * .12, -10.9);   // la guirlande d'ampoules
      for (const [x, z] of [[-9, -8.4], [-4.8, -7.6], [-.6, -8.4]]) {                           // les tonneaux-tables et leurs tabourets
        cyl(.72, .72, 1.4, 10, '#7a4a2a', x, .16, z); for (const y of [.45, 1.25]) cyl(.75, .75, .12, 10, '#3a3a3e', x, .16 + y, z);
        for (const dx of [-1.2, 1.2]) { cyl(.3, .3, .85, 7, beam, x + dx, .16, z); cyl(.38, .38, .12, 7, '#2a1d14', x + dx, 1, z); }
        cyl(.1, .13, .45, 6, '#7a1f3a', x + .2, 1.56, z); cyl(.08, .08, .3, 6, '#7a1f3a', x - .3, 1.56, z + .2);
      }
      sign('dyonisos', 1.05, -3.8, 5.15, -12.95, Math.PI);                                     // l'enseigne sur la terrasse
      // la haie de laurier et les jardinières le long de l'avenue
      for (let i = 0; i < 9; i++) ball(1.15 + (i % 3) * .12, ['#3f7d34', '#4a8a3c', '#3a7230'][i % 3], -10.6 + i * 1.55, .95, -13.8 + (i % 2) * .25);
      for (const x of [4.2, 7]) { box(2.4, .85, 1, '#26262a', x, 0, -13.4); for (let k = 0; k < 4; k++) ball(.38, ['#3f8a3a', '#e8666a', '#3f8a3a', '#f0c43a'][k], x - .9 + k * .6, 1.05, -13.4); }
      // le totem au coin, lisible des deux côtés
      cyl(.17, .17, 9.6, 8, '#ececec', -13.4, 0, -13.6);
      box(.9, .14, .14, '#ececec', -13.9, 9.2, -13.6); box(.9, .14, .14, '#ececec', -13.9, 3.9, -13.6);
      box(1.45, 5.6, .32, '#2a2a2e', -14.6, 3.7, -13.6);
      const vs = (k, h, x, y, z, ry) => { const R = atlas.rows[k]; if (!R) return; const g = new THREE.PlaneGeometry(h * R.ar, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) ? R.u1 : R.u0, uv.getY(i) ? R.v1 : R.v0); put('sign', g, null, x, y, z, ry, 0, Math.PI / 2); };
      vs('dyonisos_t', 1.2, -14.6, 6.5, -13.78, Math.PI); vs('dyonisos_t', 1.2, -14.6, 6.5, -13.42, 0);
      tree(-14.5, 6.5, .9, '#4f8a3a'); tree(13.5, -9, .8, '#5a9a44');
    },
    halle() {
      box(17, .5, 13, '#cdbf9f', 0, -.4, 0);
      for (const x of [-7, -3.5, 0, 3.5, 7]) for (const z of [-5.2, 5.2]) box(1.2, 4.8, 1.2, '#d8c7a2', x, 0, z);
      for (const x of [-7, 7]) box(1.2, 4.8, 1.2, '#d8c7a2', x, 0, 0);
      box(15.4, .7, .8, '#6b4a2f', 0, 4.8, -5.2); box(15.4, .7, .8, '#6b4a2f', 0, 4.8, 5.2); box(.8, .7, 11.2, '#6b4a2f', -7, 4.8, 0); box(.8, .7, 11.2, '#6b4a2f', 7, 4.8, 0);
      box(16.4, .3, 12.4, '#5d4129', 0, 5.4, 0);
      roof(19, 15, 5.6, '#a35a3a', 0, 5.5, 0, 'hip');
      const st = [['#d9463b', -4, -1.6], ['#3f9a56', .6, 1.8], ['#e8b931', 4.6, -1.4]];
      for (const [c, x, z] of st) {                                                // les étals du marché du dimanche
        box(3, 1.1, 1.6, '#8a6a46', x, 0, z); for (const s of [-1, 1]) box(.15, 2.6, .15, '#5c4330', x + s * 1.4, 0, z - .7);
        box(3.4, .2, 2.2, c, x, 2.6, z); box(3.4, .2, .5, '#f6f0e6', x, 2.4, z + 1.1);
        for (let i = 0; i < 4; i++) ball(.32, ['#e0662b', '#9cc23c', '#d93a3a', '#f0c43a'][(i + Math.round(x)) & 3], x - 1 + i * .66, 1.35, z);
      }
      sign('halle', 1.1, 0, 4.85, 5.65);
    },
    mairie() {
      box(27, .5, 12, '#6aa84f', 0, -.4, 0); box(3, .52, 4.5, '#d8ccb0', -3, -.4, 3.8);
      box(20, 6.8, 7.5, '#e9e0cc', -3, 0, -2); roof(20.8, 8.3, 4.2, '#8c4a33', -3, 6.8, -2, 'hip');
      for (const x of [-10.5, -6, -.5, 4]) { box(1.6, 1.7, 1.6, '#eee6d4', x, 7, .9); roof(1.9, 1.9, .9, '#7e4330', x, 8.7, .9, 'gable', Math.PI / 2); win(x, 7.4, 1.65, .8, .9); }
      box(6.5, 8.6, 8.5, '#e4cfa8', 10, 0, -1.8); roof(7.1, 9.1, 3.6, '#7f4530', 10, 8.6, -1.8, 'hip');
      for (const x of [-11.5, -8, -4.8, 1.2, 4.4]) for (const y of [1.2, 4.2]) { win(x, y, 1.8, 1.1, 1.9); box(.45, 2, .25, '#a9b0b3', x - .85, y - .05, 1.85); box(.45, 2, .25, '#a9b0b3', x + .85, y - .05, 1.85); }
      win(-1.8, 4.2, 1.8, 1.1, 1.9);
      for (const x of [-11.5, -8, -4.8, -1.6, 1.6, 4.4]) for (const y of [1.2, 4.2]) win(x, y, -5.8, 1.1, 1.9);
      for (const z of [-4, -.2]) for (const y of [1.2, 4.2]) win(-13.05, y, z, 1.1, 1.9, Math.PI / 2);
      for (const x of [8.5, 11.5]) for (const y of [1.2, 4.2, 6.6]) win(x, y, -6.1, 1, 1.6);
      box(1.8, 3.1, .35, '#6b4528', -3, 0, 1.8);
      for (const x of [8.5, 11.5]) for (const y of [1.2, 4.2, 6.6]) win(x, y, 2.5, 1, 1.6);
      for (const [px, flag] of [[-4.6, 'fr'], [-1.4, 'eu']]) {
        cyl(.13, .13, 6.6, 6, '#e8e8e8', px, 0, 2.6);
        if (flag === 'fr') { box(.05, 1.3, .95, '#1d4fa3', px, 5.1, 3.1); box(.05, 1.3, .95, '#f4f4f4', px, 5.1, 4.05); box(.05, 1.3, .95, '#d8343a', px, 5.1, 5); }
        else { box(.05, 1.3, 2.85, '#2a4ea3', px, 5.1, 4.05); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(.08, .14, .14, '#ffd23f', px + .05, 5.68 + Math.sin(a) * .42, 4.05 + Math.cos(a) * .42); } }
      }
      sign('mairie', .9, -3, 3.45, 1.98);
      box(27, 1, .6, '#cbb894', 0, 0, 5.7);
      cyl(.25, .32, 5.2, 6, '#7a5a3a', 12, 0, 4); for (let i = 0; i < 7; i++) put('solid', new THREE.BoxGeometry(3.2, .12, .7), '#3f8a3a', 12 + Math.cos(i / 7 * 6.28) * 1.4, 5.3, 4 + Math.sin(i / 7 * 6.28) * 1.4, -i / 7 * 6.28, 0, -.35);
      tree(-12, 3.8, 1);
    },
    piscine() {
      box(32, .5, 20, '#e9dfc8', 0, -.4, 0);
      box(34, .44, 2.8, '#cfc6b5', 0, -.36, 11.5);                                   // la petite allée entre la piscine et les tennis
      box(6, 4, 15, '#f6f6f2', -13, 0, -1); box(6.6, .45, 15.6, '#e4e4de', -13, 4, -1); box(6.05, .7, 15.05, '#c9c4b8', -13, 0, -1);   // le pavillon blanc (au bout)
      win(-9.95, 1.3, -1, 12.5, 2, Math.PI / 2); for (let i = 0; i < 6; i++) box(.2, 2.1, .4, '#f6f6f2', -9.9, 1.25, -7 + i * 2.4, Math.PI / 2);
      sign('piscine', .9, -13, 2.3, 6.55);
      box(15, 3.6, 3.6, '#f6f6f2', 3.8, 0, 7.9); box(15.6, .42, 4.2, '#e4e4de', 3.8, 3.6, 7.9); box(15.05, .7, 3.65, '#c9c4b8', 3.8, 0, 7.9);   // second bâtiment, le long du grand bassin
      win(3.8, 1.2, 6.05, 13.4, 1.8); for (let i = 0; i < 6; i++) box(.2, 1.9, .4, '#f6f6f2', -2.9 + i * 2.68, 1.15, 6.05);
      const z0 = -6.2, z1 = 4, zc = (z0 + z1) / 2, BWd = z1 - z0;
      const basin = (x0, x1, col) => {                                             // un bassin : l'eau, puis la margelle autour
        const L = x1 - x0, xc = (x0 + x1) / 2; put('water', new THREE.BoxGeometry(L, .3, BWd), col, xc, .05, zc);
        for (const [w, dd, x, z] of [[L + 1.2, .6, xc, z0 - .3], [L + 1.2, .6, xc, z1 + .3], [.6, BWd, x0 - .3, zc], [.6, BWd, x1 + .3, zc]]) box(w, .55, dd, '#f4efe2', x, 0, z);
      };
      basin(-8.4, -2.2, '#8fe3f2');                                                // petit bassin
      box(2.4, .56, BWd + 1.2, '#eee6d3', -.9, 0, zc);                             // la plage qui les sépare
      basin(.4, 15, '#3cc0ee');                                                    // grand bassin, dans le prolongement
      for (let i = 0; i < 5; i++) box(1.1, .9, 1.1, '#f1e9d6', -.3, .5, z0 + 1 + i * (BWd - 2) / 4);   // plots de départ, face au grand bassin
      for (let i = 1; i < 5; i++) box(14.2, .1, .16, i % 2 ? '#e04848' : '#fafafa', 7.7, .38, z0 + i * BWd / 5);   // lignes d'eau dans la longueur
      const ladder = (x, z, ry) => { for (const s of [-.45, .45]) { box(.12, 1.6, .12, '#e8e8e8', x + s, .5, z, ry); } box(1, .12, .12, '#e8e8e8', x, 2, z, ry); };
      ladder(-6.8, z0 - .7, 0); ladder(-3.8, z0 - .7, 0); ladder(13.6, z1 + .7, 0); ladder(13.6, z0 - .7, 0);
      for (let i = 0; i <= 10; i++) box(.18, 2.1, .18, '#f4f4f4', -9.6 + i * 2.52, 0, -9.7);   // barrières blanches, côté tennis
      box(25.2, .16, .16, '#f4f4f4', 3, 2, -9.7); box(25.2, .12, .12, '#f4f4f4', 3, 1.1, -9.7);
      for (let i = 0; i <= 6; i++) box(.18, 2.1, .18, '#f4f4f4', 15.7, 0, -9.7 + i * 3.1); box(.16, .16, 18.6, '#f4f4f4', 15.7, 2, -.4);
      put('solid', new THREE.TorusGeometry(.55, .16, 6, 12), '#ff6a2b', -6.5, 1.4, -9.85);   // bouée
      cyl(.12, .12, 9, 6, '#e8e8e8', 14.2, 0, -8.6); box(.06, 1.2, 1.2, '#e2342f', 14.2, 7.7, -7.9); box(.06, 1.2, 1.2, '#ffd23a', 14.2, 7.7, -6.7);   // le drapeau
      box(.14, 2.6, .14, '#eeeeee', 4, 0, -8.3); put('solid', new THREE.ConeGeometry(1.7, .75, 8), '#ffcf3a', 4, 2.8, -8.3); put('solid', new THREE.ConeGeometry(1.05, .5, 8), '#e2342f', 4, 3.05, -8.3);
      for (const x of [-6, 1.5, 7, 11]) box(1.7, .3, .7, '#ffffff', x, .2, -8.2, .1);
      tree(-8.5, 8, .75); tree(13.4, 8.2, .7, '#3f7a35');
    },
    tennis(n = 3, signed = true) {
      // n courts collés par la longueur (le club : 3 courts près de la rue, le parking, puis 2 courts plus loin)
      const GL = 14.6, CW = 22 / 3, GD = CW * n, L = 11.6, Wd = 5.4;
      box(GL, .4, GD, '#3f8a57', 0, -.3, 0);
      for (let k = 0; k < n; k++) {
        const z = -GD / 2 + CW * (k + .5);
        box(L, .42, Wd, '#c4583f', 0, -.3, z);                                         // terre battue
        const line = (w, d, x, zz) => box(w, .06, d, '#ffffff', x, .12, z + zz);
        for (const dz of [-Wd / 2, Wd / 2]) line(L, .14, 0, dz);
        for (const dz of [-Wd * .37, Wd * .37]) line(L, .1, 0, dz);
        for (const dx of [-L / 2, L / 2]) line(.14, Wd, dx, 0);
        for (const dx of [-L * .27, L * .27]) line(.12, Wd * .74, dx, 0);
        line(L * .54, .1, 0, 0);
        box(.12, .9, Wd + .8, '#1f1f1f', 0, 0, z); for (const s2 of [-1, 1]) box(.22, 1.05, .22, '#e8e8e8', 0, 0, z + s2 * (Wd / 2 + .4));
      }
      for (let i = 0; i <= 4; i++) for (const z of [-GD / 2, GD / 2]) box(.2, 3, .2, '#2d5a3a', -GL / 2 + i * GL / 4, 0, z);   // grillage
      for (let i = 0; i <= n + 1; i++) for (const x of [-GL / 2, GL / 2]) box(.2, 3, .2, '#2d5a3a', x, 0, -GD / 2 + i * GD / (n + 1));
      for (const z of [-GD / 2, GD / 2]) box(GL, .15, .15, '#2d5a3a', 0, 2.9, z); for (const x of [-GL / 2, GL / 2]) box(.15, .15, GD, '#2d5a3a', x, 2.9, 0);
      if (signed) { box(.2, 1.2, 4.6, '#2d5a3a', -GL / 2, 1.4, 0); sign('tennis', .8, -GL / 2 - .15, 2, 0, -Math.PI / 2); }
    },
    golf() {
      // le golf de Montal, dans le coin du plateau : un terrain qui épouse le relief et se fond dans la carte (pas de dalle),
      // un trou complet (départ, fairway, bunkers, l'étang, le green et son drapeau), au fond le château de Montal et le club-house
      const ca = Math.cos(here.ar), sa = Math.sin(here.ar), AX = 29.5, AZ = 18.5;
      const gy = (lx, lz) => (hAt(here.x + lx * ca - lz * sa, here.y + lx * sa + lz * ca) - here.h0) / U;   // le sol du plateau sous un point du golf
      const blob = (lx, lz) => { const a = Math.atan2(lz / AZ, lx / AX), k = 1 + .07 * Math.sin(a * 3 + .7) + .045 * Math.sin(a * 5 + 2.1) + .03 * Math.sin(a * 9); return (Math.abs(lx / AX) ** 2.4 + Math.abs(lz / AZ) ** 2.4) / k ** 2.4; };
      const fz = x => 2.6 * Math.sin((x + 10) * .14) - 1.2, GRC = [20, 1.5], BUN = [[14.5, 7.2, 2], [15.6, -5.2, 1.7], [25.6, -3.2, 1.4], [3.5, 6.8, 1.9]], POND = [3.5, -10.4, 4.4];
      const hex = c => { const C = new THREE.Color(c); return [C.r, C.g, C.b]; };          // (en couleurs linéaires, comme le reste)
      const MAP = hex('#778139'), mix = (a, b, u) => a.map((v, k) => v + (b[k] - v) * u);
      const zone = (x, z) => {                                     // la couleur du terrain en un point (null : hors du golf)
        const q = blob(x, z); if (q > 1) return null;
        let c;
        const dg = Math.hypot(x - GRC[0], z - GRC[1]), dp = Math.hypot(x - POND[0], z - POND[1]);
        if (dp < POND[2]) c = hex(dp < POND[2] - 1 ? '#3f86b8' : '#5d8a5a');
        else if (dg < 6) c = hex(Math.floor((z + 20) / 2.2) % 2 ? '#a6cf5c' : '#9cc455');
        else if (BUN.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br)) c = hex('#e4d29a');
        else if (BUN.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br + .5)) c = hex('#bfae78');
        else if (dg < 7.2) c = hex('#8fb84d');
        else if (Math.abs(x + 15) < 2.6 && Math.abs(z + 2) < 2.6) c = hex('#a2c35a');
        else if (x > -11 && x < 15 && Math.abs(z - fz(x)) < 4.4 - Math.abs(x - 2) * .03) c = hex(Math.floor((x + 40) / 4) % 2 ? '#93b04e' : '#88a647');
        else c = hex(Math.floor((x + 40) / 9) % 2 ? '#7f9a42' : '#76903d');
        return q > .78 ? mix(c, MAP, Math.min(1, (q - .78) / .22)) : c;       // le bord se fond dans l'herbe de la carte
      };
      { const P = [], Cl = [], st = .55, lift = .45;
        for (let x = -AX - 1; x < AX + 1; x += st) for (let z = -AZ - 1; z < AZ + 1; z += st) {
          const V = [[x, z], [x + st, z], [x + st, z + st], [x, z + st]], C = V.map(([a, b]) => zone(a, b)); if (C.some(c => !c)) continue;
          for (const t of [[0, 2, 1], [0, 3, 2]]) for (const k of t) { const [a, b] = V[k]; P.push(a, gy(a, b) + lift, b); Cl.push(...C[k]); }
        }
        const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); gg.setAttribute('color', new THREE.Float32BufferAttribute(Cl, 3)); gg.computeVertexNormals();
        put('solid', gg, null, 0, 0, 0); }
      const Y = (x, z) => gy(x, z) + .45;
      // l'eau, le drapeau, le trou, les marques de départ, une grosse balle sur son tee
      put('water', new THREE.CylinderGeometry(POND[2] - 1, POND[2] - 1, .1, 22), '#3f9fd6', POND[0], Y(POND[0], POND[1]) + .08, POND[1]);
      for (let k = 0; k < 6; k++) { const a = k * 1.05, x = POND[0] + Math.cos(a) * POND[2], z = POND[1] + Math.sin(a) * POND[2]; rock(.45, .28, .4, '#bdb3a0', x, Y(x, z) + .1, z, k); }
      cyl(.3, .3, .03, 10, '#151515', 21.6, Y(21.6, .6) + .02, .6);
      cyl(.07, .07, 4.6, 6, '#f6f6f6', 21.6, Y(21.6, .6), .6); box(1.9, 1.15, .06, '#e63946', 22.55, Y(21.6, .6) + 3.4, .6);
      ball(.26, '#f4f4f4', -14, Y(-14, -.4) + .26, -.4); ball(.26, '#2f62d0', -14, Y(-14, -3.6) + .26, -3.6);
      cyl(.1, .1, .5, 6, '#f4f4f4', -13.2, Y(-13.2, -2), -2); ball(.7, '#ffffff', -13.2, Y(-13.2, -2) + 1.2, -2);
      // au fond : le château de Montal (corps de logis, deux tours rondes, toits d'ardoise), face au parcours
      const ST = '#e8d8b4', SL = '#4d5761', cx = -22, cz = 7.5, cy = Y(cx, cz) - .2;
      box(5.2, 6, 11, ST, cx, cy, cz); roof(11.6, 5.8, 3.4, SL, cx, cy + 6, cz, 'gable', Math.PI / 2);
      for (const dz of [-5.8, 5.8]) { cyl(1.8, 1.8, 8.5, 12, '#e2cfa8', cx, cy, cz + dz); put('solid', new THREE.ConeGeometry(2.15, 3.6, 12), SL, cx, cy + 8.5 + 1.8, cz + dz); }
      for (const dz of [-3, 0, 3]) { win(cx + 2.65, cy + 1.4, cz + dz, .9, 1.5, Math.PI / 2); win(cx + 2.65, cy + 3.9, cz + dz, .9, 1.3, Math.PI / 2); }
      // au fond aussi : le club-house, sa terrasse et la voiturette
      const hx = -22, hz = -8.5, hy = Y(hx, hz) - .2;
      box(6.5, 3.8, 10, '#efe4cf', hx, hy, hz); roof(10.6, 7.1, 2.4, '#b5523b', hx, hy + 3.8, hz, 'gable', Math.PI / 2);
      for (const dz of [-3, 0, 3]) win(hx + 3.3, hy + 1.2, hz + dz, 1.4, 1.5, Math.PI / 2);
      box(3.4, .2, 10, '#b8916a', hx + 5, Y(hx + 5, hz), hz); for (const dz of [-3.3, 1]) { cyl(.9, .9, .08, 10, '#f4f4f4', hx + 5, Y(hx + 5, hz + dz) + .95, hz + dz); cyl(.07, .07, .95, 5, '#555', hx + 5, Y(hx + 5, hz + dz), hz + dz); }
      { const vx = -14, vz = -12.5, vy = Y(vx, vz); box(1.4, .7, 2.4, '#f2f2f2', vx, vy + .45, vz); box(1.5, .08, 2.2, '#2f7a4a', vx, vy + 1.9, vz); for (const dz of [-.9, .9]) box(.08, 1.1, .08, '#888', vx, vy + 1.05, vz + dz); for (const [dx, dz] of [[-.7, -.8], [.7, -.8], [-.7, .8], [.7, .8]]) cyl(.32, .32, .25, 8, '#222', vx + dx, vy + .2, vz + dz); }
      // des arbres sur le pourtour (comme ceux de la carte), surtout au fond pour ne rien cacher
      for (const [x, z, sc2, c] of [[-27, 15, 1, 0], [-27.5, -15.5, .9, 1], [-14, 15.8, .9, 1], [-6, 16.2, 1, 0], [-4, -16, .9, 0], [8, -15.6, .9, 1], [9, 15.4, .8, 0], [-15, 9, .8, 1],
        [-9, -9, .7, 0], [27, 9, .6, 1]]) { const y = Y(x, z) - .1, cc = c ? '#4c7a33' : '#5b8a3a'; box(.5 * sc2, 2 * sc2, .5 * sc2, '#6b4a2f', x, y, z); ball(1.9 * sc2, cc, x, y + 2.9 * sc2, z); ball(1.2 * sc2, cc, x + .9 * sc2, y + 2.3 * sc2, z + .4 * sc2); }
      { const sx = 24.5, sz = -9.5; for (const dz of [-3, 3]) cyl(.08, .08, 2.6, 5, '#6b4a2f', sx, Y(sx, sz + dz), sz + dz); sign('golf', .85, sx + .1, Y(sx, sz) + 2.4, sz, Math.PI / 2); }
    },
    tennis2() { B.tennis(2, false); },
    parking() {                                                                          // entre les deux groupes de courts : juste de la terre
      box(10, .42, 18, '#a8865e', 0, -.3, 0);
      for (const [x, z, w, d, c] of [[-2.5, -5, 4, 5, '#9a7a53'], [2.2, 3.5, 4.5, 6, '#b39370'], [-1.5, 6.5, 3, 3, '#957450'], [2.8, -6.5, 3, 3.5, '#ae8d66']]) box(w, .43, d, c, x, -.3, z);
    },
    stade() {
      box(46, .4, 30, '#4f9a45', 0, -.3, 0);
      const pz = 3.2;
      for (let i = 0; i < 8; i++) box(5.25, .42, 22, i % 2 ? '#5fae4f' : '#53a045', -18.375 + i * 5.25, -.3, pz);
      for (const s of [-1, 1]) box(2.3, .43, 22, '#4c9842', s * 20.15, -.3, pz);                  // en-but
      const line = (w, d, x, z) => box(w, .06, d, '#ffffff', x, .14, z);
      line(42.2, .25, 0, pz - 11); line(42.2, .25, 0, pz + 11); line(.3, 22, 0, pz);
      for (const s of [-1, 1]) {
        line(.3, 22, s * 19, pz); line(.25, 22, s * 21.1, pz); line(.25, 22, s * 10.6, pz);         // ligne d'essai, ballon mort, 22 m
        for (let k = 0; k < 7; k++) line(.25, 1.6, s * 3.8, pz - 9.6 + k * 3.2);                   // 10 m en pointillés
        for (let k = 0; k < 8; k++) line(1.6, .2, -16.5 + k * 4.7, pz + s * 9.1);                  // 5 m en pointillés
        for (const dz of [-1.1, 1.1]) { box(.22, 8.2, .22, '#ffffff', s * 19, 0, pz + dz); box(.55, 1.2, .55, s < 0 ? '#2f6fb3' : '#d84a3a', s * 19, 0, pz + dz); }   // poteaux en H
        box(.2, .2, 2.4, '#ffffff', s * 19, 1.75, pz);
      }
      // la grande tribune couverte, sur les deux tiers d'une longueur (le terrain dépasse de chaque côté)
      const TL = 28;
      for (let k = 0; k < 6; k++) {
        box(TL, 1, 1.05, '#b9b9b9', 0, k * .9, -9 - k * 1.05);
        for (let i = 0; i < 14; i++) box(1.8, .35, .55, (i + k) % 5 === 0 ? '#ffd23a' : k % 2 ? '#d84a3a' : '#2f6fb3', -13 + i * 2, k * .9 + 1, -8.85 - k * 1.05);
      }
      box(TL + .6, 7.8, .6, '#a9a9a9', 0, 0, -15.6); box(.6, 7.8, 7, '#a9a9a9', -TL / 2 - .3, 0, -12.3); box(.6, 7.8, 7, '#a9a9a9', TL / 2 + .3, 0, -12.3);
      for (const x of [-14, -7, 0, 7, 14]) box(.4, 9, .4, '#8f8f8f', x, 0, -15.2);
      put('solid', new THREE.BoxGeometry(TL + 2, .35, 9), '#e6e6e6', 0, 9.2, -11.6, 0, -.12);       // le toit en porte-à-faux
      box(TL + 2, .9, .3, '#c8343a', 0, 8.2, -7.2);
      sign('stade', .85, 0, 8.65, -7.0);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {                                        // projecteurs (ils s'allument le soir)
        cyl(.22, .3, 13, 6, '#9a9a9a', sx * 22.6, 0, sz * 14);
        box(2.4, 1.3, .6, null, sx * 22.6 - sx * .5, 13, sz * 14 - sz * .5, sx * sz > 0 ? -Math.PI / 4 : Math.PI / 4, 'glass');
      }
    },
    vgym() {
      box(24, .4, 17, '#cfc8bb', 0, -.3, 0);
      box(20, 6.4, 12.5, '#ece7dc', 0, 0, -1.5); box(20.1, 1.1, 12.6, '#2f6fb3', 0, 4.4, -1.5);
      roof(21, 13.4, 2.2, '#9aa2aa', 0, 6.4, -1.5);
      box(3.2, 3, .35, '#3d4a57', -5, 0, 4.8); win(3, 1.2, 4.8, 9, 1.6);
      win(0, 2.6, -7.8, 17, 1.4); for (const x of [-10.05, 10.05]) win(x, 2.6, -1.5, 10, 1.4, Math.PI / 2);
      sign('vgym', 1, 0, 3.2, 4.98);
      box(.3, 3.6, .3, '#cfcfcf', 9.5, 0, 6.6); box(1.6, 1.1, .12, '#ffffff', 9.5, 3, 6.4); cyl(.45, .45, .1, 10, '#ff7a1a', 9.5, 3, 5.9);
    },
    ngym() {
      // la halle des sports : grand volume au toit clair + aile basse en retour (le L, à droite quand on la regarde), cour gravillonnée dans l'angle
      box(26, .4, 18, '#d8ccb0', 0, -.3, 0);                                                   // cour
      const hz = -4, HD = 10, fz = hz + HD / 2;                                                // la halle (fond), sa façade côté cour en fz
      box(26, 3.2, HD, '#d9cfba', 0, 0, hz);                                                   // soubassement en pierre
      for (let i = 0; i < 9; i++) { const x = 11.4 - i * 2.85; win(x, .7, fz + .02, 1.5, 1.9); box(.5, 3.2, .3, '#eee8dc', x - 1.42, 0, fz + .05); }
      box(26, 4.2, HD - .6, '#8f3b2a', 0, 3.2, hz - .3);                                       // bardage rouge
      win(0, 6.1, fz - .5, 25.4, 1.2);                                                         // bandeau vitré sous le toit
      put('solid', new THREE.BoxGeometry(27.6, .5, HD + 3.4), '#c3c6c6', 0, 7.65, hz + 1.2, 0, -.05);   // grand toit en débord
      box(27.4, .15, 3, '#b07a4a', 0, 7.25, fz + 1.2);                                         // sous-face bois de l'auvent
      for (let i = 0; i < 9; i++) cyl(.12, .12, 7.3, 6, '#f2f2f2', -12 + i * 3, 0, fz + 2.5);   // fins poteaux blancs
      box(1.2, 3.2, .1, '#f3efe6', 6.5, 3.6, fz + 2.6); box(1, 1, .12, '#e0392f', 6.5, 5.6, fz + 2.62);   // la bannière
      sign('ngym', 1, -4, 4.8, fz + .25);
      box(7, 4.6, 8.5, '#cfc6b3', 9.5, 0, 4.75); box(7.4, .4, 8.9, '#5d6268', 9.5, 4.6, 4.75);   // l'aile basse du L
      for (let i = 0; i < 3; i++) win(5.95, 1.2, 2 + i * 2.6, 1.6, 1.8, -Math.PI / 2);
      box(3, 2.6, .3, '#2e3a44', 9.5, 0, 9.05);
      tree(-11, 7.2, .8); tree(-5, 8, .7, '#3f7a35');
    },
    lycee() {
      // le grand bâtiment (fond, côté rue derrière) et la grande cour devant
      const ST = '#e6dcc5', ST2 = '#ddd1b6', SL = '#5d6670', W = 36, D = 9, zb = -8.5, H = 10.8;
      box(38, .5, 28, '#cdc4b0', 0, -.4, 0); box(30, .52, 12, '#6aa84f', 0, -.4, 6); box(2.6, .54, 12, '#d6cdb9', 0, -.4, 6); box(30, .54, 2.4, '#d6cdb9', 0, -.4, 1);
      box(W, H, D, ST, 0, 0, zb); box(W + .3, .5, D + .3, ST2, 0, 3.4, zb); box(W + .4, .6, D + .4, ST2, 0, H - .3, zb);
      box(10, H + 1.2, D + 1.6, ST, 0, 0, zb); box(10.4, .6, D + 2, ST2, 0, H + .9, zb);           // avant-corps central
      for (const zf of [zb + D / 2 + .8, zb - D / 2 - .8]) {                                       // frontons triangulaires (côté cour et côté rue)
        const P = [-5.2, 0, 0, 5.2, 0, 0, 0, 3.2, 0], g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g0.computeVertexNormals();
        put('solid', g0, ST2, 0, H + 1.5, zf);
      }
      put('solid', new THREE.CylinderGeometry(.85, .85, .3, 16), '#f7f3ea', 0, H + 2.5, zb - D / 2 - 1, 0, Math.PI / 2);    // l'horloge (côté rue)
      box(.12, .7, .1, '#2a2a2a', 0, H + 2.45, zb - D / 2 - 1.2); box(.5, .12, .1, '#2a2a2a', .2, H + 2.5, zb - D / 2 - 1.2);
      mansard(W + .6, D + .6, 3.4, 1.6, 1.4, SL, 0, H, zb);
      for (let i = 0; i < 10; i++) for (const s of [-1, 1]) {                                      // lucarnes sur le brisis
        const x = -16 + i * 3.55; if (Math.abs(x) < 5.4) continue;
        const z = zb + s * (D / 2 - .3); box(1.5, 2, 1.3, '#efe8d8', x, H + .5, z); arch(.75, 1.3, '#efe8d8', x, H + 2.5, z); win(x, H + .9, z + s * .66, .85, 1.3);
      }
      for (const [x, zz] of [[-13, -1], [-6.5, 1], [6.5, -1], [13, 1]]) { box(1.2, 5.4, 1.2, ST2, x, H + 1, zb + zz * 2); box(1.3, .9, 1.3, '#a4462f', x, H + 6.4, zb + zz * 2); }
      for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {          // fenêtres à petits carreaux, sur les deux façades
        const x = -16.3 + i * 2.96; if (j === 0 && Math.abs(x) < 1.5) continue;
        const z = zb + s * (Math.abs(x) < 5 ? D / 2 + .8 : D / 2), y = .9 + j * 2.6;
        box(1.45, 2.05, .25, '#f2ece0', x, y - .1, z + s * .02); win(x, y, z + s * .1, 1.1, 1.75);
      }
      for (const s of [-1, 1]) for (let j = 0; j < 4; j++) for (const z of [zb - 2, zb + 2]) win(s * (W / 2 + .05), .9 + j * 2.6, z, 1.1, 1.75, Math.PI / 2);
      box(1.8, 2.6, .3, '#5b3b26', 0, 0, zb + D / 2 + .85); arch(.9, .3, '#5b3b26', 0, 2.6, zb + D / 2 + .85);   // portes
      box(1.8, 2.6, .3, '#5b3b26', 0, 0, zb - D / 2 - .85); arch(.9, .3, '#5b3b26', 0, 2.6, zb - D / 2 - .85);
      box(30, .18, 2.6, '#7f939e', 0, 3, zb + D / 2 + 1.3); for (let i = 0; i <= 10; i++) box(.14, 3, .14, '#5c6a72', -15 + i * 3, 0, zb + D / 2 + 2.5);   // la marquise vitrée
      cyl(.12, .12, 6.5, 6, '#e8e8e8', -12, 0, zb + D / 2 + 3.6); box(.05, 1.1, .85, '#1d4fa3', -12, 5.2, zb + D / 2 + 4.05); box(.05, 1.1, .85, '#f4f4f4', -12, 5.2, zb + D / 2 + 4.9); box(.05, 1.1, .85, '#d8343a', -12, 5.2, zb + D / 2 + 5.75);
      for (const [x, z] of [[-11, 3.5], [-6, 8], [6, 8], [11, 3.5], [-13, 10.5], [13, 10.5]]) tree(x, z, 1.05);
      for (const x of [-7.5, 7.5]) { box(2.4, .15, 1.2, '#b58a5a', x, 1, 5); box(2.4, .12, .4, '#a07548', x, .55, 4.1); box(2.4, .12, .4, '#a07548', x, .55, 5.9); }   // tables de pique-nique
      box(.25, 1.6, .25, '#5c6a72', -2.6, 0, 13.4); box(.25, 1.6, .25, '#5c6a72', 2.6, 0, 13.4); sign('lycee', 1, 0, 1.9, 13.55);   // le panneau à l'entrée de la cour
    },
    college() {
      // le collège Jean-Lurçat : un grand bâtiment au nord, la cour avec sa rangée d'arbres, un bâtiment en L au sud
      box(36, .4, 30, '#d6c9a8', 0, -.3, 0);                                                    // la cour (gravier)
      const WA = '#e8e2d6', WB = '#d5d0c6', RF = '#9fa4a8';
      const band = (x0, x1, z, y, ry = 0, step = 2.3) => { for (let x = x0; x <= x1 + .01; x += step) win(x, y, z, 1.5, 1.3, ry); };
      box(26, 6.5, 11, WA, -1, 0, -9.5); box(26.4, .4, 11.4, RF, -1, 6.5, -9.5);              // bâtiment nord
      box(4, .2, 4, '#7d8a6a', -8, 6.75, -10); box(5, .2, 4, '#7d8a6a', 4, 6.75, -9);          // ses deux patios
      for (const y of [1, 4]) { band(-12.5, 10.5, -3.95, y); band(-12.5, 10.5, -15.05, y); band(-13, -6, -6.5 + 0 * y, y, Math.PI / 2, 9); }
      for (const y of [1, 4]) for (const z of [-13, -10.5, -8, -5.5]) { win(-14.05, y, z, 1.5, 1.3, Math.PI / 2); win(12.05, y, z, 1.5, 1.3, Math.PI / 2); }
      box(14, .3, 2.6, '#f4f4f0', 1, 3, -2.7); for (const x of [-5.6, -1, 3, 7.6]) box(.15, 3, .15, '#d9d9d9', x, 0, -1.6);   // le préau vitré
      for (let i = 0; i < 9; i++) { const x = -12 + i * 2.6; box(.4, 1.8, .4, '#6b4a2f', x, 0, 1.4); ball(1.7, i % 3 ? '#3f7d36' : '#4a8a3c', x, 3, 1.4); ball(1.2, '#4a8a3c', x + .8, 2.4, 1.9); }   // la rangée d'arbres
      for (const z of [-1.5, 2.5]) { box(3.6, .25, 3, '#f2f2ee', -14.5, 2.6, z); for (const dx of [-1.6, 1.6]) box(.12, 2.6, .12, '#cfcfcf', -14.5 + dx, 0, z - 1.3); }   // abris de la cour
      box(34, 6, 7, WB, 0, 0, 11.5); box(34.4, .4, 7.4, RF, 0, 6, 11.5);                        // bâtiment sud, en L
      box(8, 7, 12, WB, 13, 0, 2); box(8.4, .4, 12.4, RF, 13, 7, 2);
      for (const y of [1, 3.8]) { band(-15.5, 15.5, 15.05, y, 0, 2.2); band(-15.5, 8, 7.95, y, 0, 2.2); }
      for (const y of [1, 3.8, 5.6]) for (const z of [-2.5, 0, 2.5, 5]) { win(8.95, y, z, 1.4, 1.2, Math.PI / 2); win(17.05, y, z, 1.4, 1.2, Math.PI / 2); }
      for (const x of [-3, 9]) cyl(1.1, 1.1, 7.4, 10, '#8a5a44', x, 0, 15.3);                    // les deux cages d'escalier rondes
      sign('college', 1, -9, 4.4, 15.25);
      cyl(.13, .13, 7, 6, '#e8e8e8', -16.5, 0, 14); box(.05, 1.1, .85, '#1d4fa3', -16.5, 5.7, 14.45); box(.05, 1.1, .85, '#f4f4f4', -16.5, 5.7, 15.3); box(.05, 1.1, .85, '#d8343a', -16.5, 5.7, 16.15);
    },
    shopi(name = 'shopi') {
      box(16, .4, 11, '#9b9b98', 0, -.3, 0);
      for (let i = 0; i < 5; i++) box(.15, .05, 2.4, '#ffffff', -6 + i * 3, .11, 3.8);
      box(12, 4.2, 6.5, '#f3f1ec', 0, 0, -2); box(12.4, .4, 6.9, '#6f7378', 0, 4.2, -2);
      win(0, .1, 1.3, 7.6, 2.7); if (SIGN_IMG[name]) box(12.2, 1.35, .3, '#ffffff', 0, 2.85, 1.3); else box(12.2, 1.1, .3, '#dcdcdc', 0, 2.95, 1.3);
      if (SIGN_IMG[name]) sign(name, 1.2, 0, 3.52, 1.47); else sign(name, 1, 0, 3.5, 1.5);
      for (const x of [-6.05, 6.05]) win(x, 1.4, -2, 3, 1.2, Math.PI / 2); box(3, 3, .3, '#9aa0a6', 2, 0, -5.3);
    },
    spar() { B.shopi('spar'); },
    cascade() {
      // la falaise : des strates de calcaire empilées en U autour de la vasque, l'échancrure au milieu d'où l'eau bascule
      const RK = ['#bdb6a8', '#aaa397', '#c7c0b2', '#9f988c', '#b3ac9f'], LH = 4, NL = 11, LIP = -2 + 10 * LH;
      let sd = 7; const r = () => { sd = (sd * 9301 + 49297) % 233280; return sd / 233280; };
      const slab = (pts, y0, h, color) => {                                                       // un contour irrégulier extrudé vers le haut
        const sh = new THREE.Shape(), J = [];
        for (let i = 0; i < pts.length; i++) {                                                    // on casse chaque côté en deux, un peu de travers
          const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length];
          J.push([x0 + (r() - .5) * 1.2, z0 + (r() - .5) * 1.2], [(x0 + x1) / 2 + (r() - .5) * 2, (z0 + z1) / 2 + (r() - .5) * 2]);
        }
        J.forEach(([x, z], k) => k ? sh.lineTo(x, -z) : sh.moveTo(x, -z));
        put('solid', new THREE.ExtrudeGeometry(sh, {depth: h, bevelEnabled: false}), color, 0, y0, 0, 0, -Math.PI / 2);
      };
      for (let k = 0; k < NL; k++) {
        const y0 = -2 + k * LH, xf = 5 + k * .3 + (r() - .5), xa = -7 + k * 1.15, c = RK[k % 5], back = 15 - Math.max(0, k - 7) * .8, zl = 23 - Math.max(0, k - 4) * 1.7 - r() * 1.5;
        const armL = [[xf, -9.5], [xa, -9.5 - r() * 2], [xa + 1, -15], [xf, -16]], armR = [[xf, 16], [xa + 1, 15], [xa, 9.5 + r() * 2], [xf, 9.5]];
        if (y0 + LH <= LIP) slab([[back, -zl], [back, zl], [xf, zl], ...(zl > 16.5 ? armR : []), [xf + .5, 4.5], [xf + .5, -4.5], ...(zl > 16.5 ? armL : []), [xf, -zl]], y0, LH, c);
        else {                                                                                    // au-dessus du seuil : deux cornes de chaque côté de l'échancrure
          const top = k === NL - 1, cc = top ? '#6e9a4a' : c, hh = top ? LH * .6 : LH;
          slab([[back, 4.5 + (k - 9) * .8], [back, zl], [xf, zl], [xf + 1, 4.5 + (k - 9) * .8]], y0, hh, cc);
          slab([[back, -zl], [back, -4.5 - (k - 9) * .8], [xf + 1, -4.5 - (k - 9) * .8], [xf, -zl]], y0, hh, cc);
        }
      }
      for (let i = 0; i < 10; i++) {                                                               // des arbres accrochés en haut des deux cornes
        const z = (i % 2 ? 1 : -1) * (6.5 + (i >> 1) * 1.6 + r()), x = 9 + r() * 4;
        put('solid', new THREE.DodecahedronGeometry(1.6 + r() * .8, 0), i % 3 ? '#4a8a3c' : '#3f7a35', x, LIP + LH * 1.6 + 1.2 + r(), z, r() * 6);
      }
      for (let i = 0; i < 14; i++) { const z = -22 + i * 3.4; tree(16 + r() * 4, z, .8 + r() * .5, i % 3 ? '#4a8a3c' : '#56953f'); }   // la forêt derrière, en contrebas
      for (const [x, y, z, sc] of [[-7, .5, 8, 1.3], [-10, .3, -6.5, .9], [2, .2, -8.5, .8], [1, .2, 8.5, .7], [-2, LIP * .5, 9.5, .6]]) rock(3 * sc, 1.8 * sc, 2.6 * sc, RK[(r() * 5) | 0], x, y, z, r() * 9);   // rochers au bord de la vasque
      // l'eau : un ruisseau sur le dessus, la chute (en parabole), le bassin au pied (posé sur le relief)
      const NX = 6, NY = 14, sheet = (x0, x1, y0, y1, w0, w1, v0, v1, curve) => {
        const P = [], T = [], I = [];
        for (let j = 0; j <= NY; j++) {
          const f = j / NY, x = curve ? x0 - (x0 - x1) * Math.sqrt(f) : x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f, w = w0 + (w1 - w0) * f;
          for (let i = 0; i <= NX; i++) { const u = i / NX; P.push(x, y, (u - .5) * w); T.push(u, v0 + (v1 - v0) * f); }
        }
        for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + NX + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
        const g0 = new THREE.BufferGeometry(); g0.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g0.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g0.setIndex(I); g0.computeVertexNormals();
        put('fall', g0, null, 0, 0, 0);
      };
      sheet(16, 6, LIP + .2, LIP + .2, 6.5, 7.5, 2.6, 1, false);                                    // le ruisseau qui arrive au bord
      sheet(6, -1.5, LIP + .2, .8, 7.5, 10, 1, 0, true);                                           // la chute
      sheet(5.6, -1.9, LIP - .6, .8, 5.5, 8.5, 1.3, .2, true);                                         // un second voile devant, pour le volume
      const pg = new THREE.CircleGeometry(10, 28), pp = pg.attributes.position;                    // le bassin, épousant le relief
      const ca = Math.cos(here.ar), sa = Math.sin(here.ar);
      for (let i = 0; i < pp.count; i++) {
        const lx = pp.getX(i) - 3, lz = -pp.getY(i);
        const hh = hAt(here.x + lx * ca - lz * sa, here.y + lx * sa + lz * ca);
        pp.setXYZ(i, lx, (hh - here.h0) / U + .35, lz);
      }
      pg.computeVertexNormals(); put('pool', pg, null, 0, 0, 0);
    },
  };
  for (const [k, x, y, a, w, d, sc = 1] of PL) {          // sc : échelle du modèle (un lieu un peu serré entre deux cases est construit plus petit)
    if (!B[k]) continue;
    const ar = a * Math.PI / 180, ca = Math.cos(ar), sa = Math.sin(ar);
    let hmin = 9, hmax = -9;
    for (const [lx, lz] of [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2], [0, 0]]) { const hh = hAt(x + lx * ca - lz * sa, y + lx * sa + lz * ca); hmin = Math.min(hmin, hh); hmax = Math.max(hmax, hh); }
    base.compose(V.set((x - 500) * U, TOP + hmax + (PLACE_LIFT[k] || 0) * U * sc, (y - 500) * U), Q.setFromEuler(E.set(0, -ar, 0)), new THREE.Vector3(U * sc, U * sc, U * sc));
    here = {x, y, ar, h0: hmax}; PLACE_H[k] = TOP + hmax + (PLACE_LIFT[k] || 0) * U * sc;
    if (hmax - hmin > .002 && k !== 'cascade' && k !== 'golf') box(w / sc, ((hmax - hmin) / U + .5) / sc, d / sc, PLACE_SOCLE[k] || '#cbbf9f', 0, -((hmax - hmin) / U + .4) / sc, 0);    // socle sur le relief
    B[k]();
  }
  const merge = (list, uv) => {
    let n = 0; for (const g of list) n += g.attributes.position.count;
    const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), T = uv ? new Float32Array(n * 2) : null; let o = 0;
    for (const g of list) {
      const c = g.attributes.position.count; P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3);
      if (g.attributes.color) C.set(g.attributes.color.array, o * 3); else C.fill(1, o * 3, (o + c) * 3);
      if (T) T.set(g.attributes.uv.array, o * 2); o += c; g.dispose();
    }
    const out = new THREE.BufferGeometry(); out.setAttribute('position', new THREE.BufferAttribute(P, 3)); out.setAttribute('normal', new THREE.BufferAttribute(N, 3)); out.setAttribute('color', new THREE.BufferAttribute(C, 3));
    if (T) out.setAttribute('uv', new THREE.BufferAttribute(T, 2));
    out.computeBoundingSphere(); return out;
  };
  const g = new THREE.Group(); g.name = 'lieux';
  const mk = (list, mat, uv) => { if (!list.length) return; const m = new THREE.Mesh(merge(list, uv), mat); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  mk(lists.solid, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .86, flatShading: true, side: THREE.DoubleSide}));
  mk(lists.metal, new THREE.MeshStandardMaterial({vertexColors: true, roughness: .42, metalness: .6, flatShading: true}));   // le bronze des statues
  const glassM = new THREE.MeshStandardMaterial({color: '#2b3846', roughness: .3, metalness: .25, emissive: '#ffc06a', emissiveIntensity: 0});
  mk(lists.glass, glassM); placeNight.push([glassM, 1.5]);
  const waterM = new THREE.MeshStandardMaterial({color: '#ffffff', vertexColors: true, roughness: .12, metalness: .05, emissive: '#22d0ff', emissiveIntensity: .05});
  const wm = mk(lists.water, waterM); if (wm) wm.castShadow = false; placeNight.push([waterM, .85, .05]);
  const signM = new THREE.MeshStandardMaterial({map: atlas.tex, emissiveMap: atlas.tex, emissive: '#ffffff', emissiveIntensity: .05, roughness: .7});
  const sm = mk(lists.sign, signM, true); if (sm) sm.castShadow = false; placeNight.push([signM, .75, .08]);
  // la chute d'eau : des filets blancs qui descendent ; le bassin : écume au pied de la chute, eau qui se fond dans la rivière
  const NOISE = `float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }`;
  const VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
  const OUT = `#include <tonemapping_fragment>
#include <colorspace_fragment>`;
  const fallM = new THREE.ShaderMaterial({uniforms: {uTime: U_TIME, uNight: U_NIGHT}, vertexShader: VS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragmentShader: `uniform float uTime, uNight; varying vec2 vUv; ${NOISE}
      void main(){ vec2 q = vec2(vUv.x * 9., vUv.y * 2.2 + uTime * 1.9); float s = vn(q) * .55 + vn(q * 2.7 + 5.) * .3 + vn(q * 6.1 - 3.) * .15;
        float st = smoothstep(.32, .8, s), edge = smoothstep(0., .14, vUv.x) * smoothstep(1., .86, vUv.x);
        vec3 c = mix(vec3(.30, .62, .82), vec3(.95, .99, 1.), .3 + .7 * st) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, (.62 + .36 * st) * edge);
        ${OUT} }`});
  const poolM = new THREE.ShaderMaterial({uniforms: {uTime: U_TIME, uNight: U_NIGHT}, vertexShader: VS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    fragmentShader: `uniform float uTime, uNight; varying vec2 vUv; ${NOISE}
      void main(){ vec2 d = vUv - vec2(.5, .5); float r = length(d) * 2., a = atan(d.y, d.x);
        float ripple = .5 + .5 * sin(r * 26. - uTime * 3.2 + vn(vec2(a * 3., r * 4.)) * 3.);
        float foam = smoothstep(.55, .0, r) * (.55 + .45 * vn(vec2(a * 5. + uTime * .7, r * 9. - uTime * 2.2)));
        vec3 c = mix(vec3(.18, .55, .78), vec3(.40, .78, .93), ripple * .35 + .2);
        c = mix(c, vec3(.96, .99, 1.), clamp(foam * 1.25, 0., 1.)) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, smoothstep(1., .72, r) * .97);
        ${OUT} }`});
  const fm = mk(lists.fall, fallM, true); if (fm) { fm.castShadow = false; fm.receiveShadow = false; fm.renderOrder = 4; }
  const pm = mk(lists.pool, poolM, true); if (pm) { pm.castShadow = false; pm.receiveShadow = false; pm.renderOrder = 3; }
  scene.add(g); landmarks.places = g;
}
const cafeZone = (x, y, r = 0) => {                 // le Café Maury et sa terrasse (dans son repère : x le long de la façade, z vers la terrasse)
  const C = RELIEF && RELIEF.spots && RELIEF.spots.cafe; if (!C) return false;
  const a = (C[2] || 0) * Math.PI / 180, dx = x - C[0], dy = y - C[1], lx = dx * Math.cos(a) - dy * Math.sin(a), lz = dx * Math.sin(a) + dy * Math.cos(a);
  return Math.abs(lx) < 30 + r && lz > -14 - r && lz < 26 + r;
};
const placeKeep = (x, y, r = 0) => {                 // les maisons génériques laissent la place aux lieux importants
  const PL = RELIEF && RELIEF.places; if (!PL) return true;
  for (const [k, px, py, a, w, d] of PL) {
    const ar = a * Math.PI / 180, dx = x - px, dy = y - py, lx = dx * Math.cos(ar) + dy * Math.sin(ar), lz = -dx * Math.sin(ar) + dy * Math.cos(ar);
    if (Math.abs(lx) < w / 2 + 2 + r && Math.abs(lz) < d / 2 + 2 + r) return false;
  }
  return true;
};
const landmarks = {};
function buildLandmarks() {
  const SP = RELIEF && RELIEF.spots; if (!SP) return;
  if (SP.tours) landmarks.tours = buildTowers(SP.tours[0], SP.tours[1]);
  if (SP.cafe) { landmarks.cafe = buildCafe(SP.cafe[0], SP.cafe[1], SP.cafe[2] || 0); landmarks.cafePos = bw(SP.cafe[0], SP.cafe[1], TOP + .32); }
  try { buildPlaces(); } catch (e) { console.warn('lieux', e); }
}
// feu d'artifice au-dessus du Grand Hôtel Maury
function fireworks(n) {
  if (fac() <= 0) return;
  const from = landmarks.cafePos ? landmarks.cafePos.clone() : bw(BOARD.pos[59][0], BOARD.pos[59][1], TOP + .3);
  const pals = [['#ffd34a', '#ffffff', '#ff9a3c'], ['#ff5a7a', '#ffd1e0', '#ffffff'], ['#4fd1ff', '#ffffff', '#b892ff'], ['#7cf08a', '#ffffff', '#ffd34a'], ['#ff4b4b', '#ffd34a', '#ffffff']];
  for (let k = 0; k < n; k++) later(.9 + k * .45 + Math.random() * .2, () => {
    const at = from.clone().add(new THREE.Vector3((Math.random() - .5) * .8, 0, (Math.random() - .5) * .5));
    const top = at.clone().add(new THREE.Vector3((Math.random() - .5) * .6, 1.5 + Math.random() * .9, (Math.random() - .5) * .3));
    if (window.SND && SND.rocket) SND.rocket();
    let t = 0;
    anims.add(dt => {
      t += dt / .75; const p = at.clone().lerp(top, 1 - Math.pow(1 - Math.min(1, t), 2));
      fx.glow.emit({at: p, n: 2, color: '#ffe7a0', hdr: 2.4, size: .05, size1: .01, speed: .12, up: -.5, life: .45, grav: -.5});
      if (t < 1) return true;
      const pal = pals[(k + Math.floor(Math.random() * 5)) % pals.length];
      fx.glow.emit({at: top, n: TIER === 2 ? 90 : 60, palette: pal, hdr: 3.2, size: .075, size1: .01, speed: 2.6, up: 0, spreadY: 2, flat: 1, life: 1.5, grav: -.7, drag: 1.4});
      flashLight(top, pal[0], 3, .6);
      if (window.SND && SND.boomFw) SND.boomFw();
      return false;
    });
  });
}
// ---------------------------------------------------------------- un pion en quad, un pion qui porte ses caisses
function makeQuad() {
  const g = new THREE.Group(); g.visible = false;
  const red = new PhysM({color: '#c0392b', roughness: .35, clearcoat: .8}), black = new THREE.MeshStandardMaterial({color: '#1d1b1a', roughness: .8}), chrome = new THREE.MeshStandardMaterial({color: '#d8dde3', roughness: .25, metalness: .9});
  const body = new THREE.Mesh(new RoundedBoxGeometry(.5, .08, .24, 2, .03), red); body.position.y = .15; g.add(body);
  const seat = new THREE.Mesh(new RoundedBoxGeometry(.26, .05, .2, 2, .02), black); seat.position.set(-.06, .23, 0); g.add(seat);
  const fend = new THREE.Mesh(new RoundedBoxGeometry(.18, .05, .36, 2, .02), red); fend.position.set(.2, .2, 0); g.add(fend);
  const fend2 = fend.clone(); fend2.position.x = -.24; g.add(fend2);
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.01, .01, .24, 6), chrome); bar.rotation.x = Math.PI / 2; bar.position.set(.18, .33, 0); g.add(bar);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, .13, 6), chrome); col.position.set(.16, .27, 0); col.rotation.z = -.35; g.add(col);
  const light = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), new THREE.MeshStandardMaterial({color: '#fff6d0', emissive: '#ffe08a', emissiveIntensity: 1.4})); light.position.set(.29, .2, 0); g.add(light);
  const wg = new THREE.CylinderGeometry(.075, .075, .07, 14); wg.rotateX(Math.PI / 2);
  for (const [x, z] of [[.18, .16], [.18, -.16], [-.2, .16], [-.2, -.16]]) { const w = new THREE.Mesh(wg, black); w.position.set(x, .075, z); g.add(w); }
  g.rotation.y = -.55; g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
let crateTexC = null;
function makeCrates() {
  const g = new THREE.Group(); g.visible = false;
  if (!crateTexC) crateTexC = canvasTex(128, 128, (c, w, h) => {
    c.fillStyle = '#b07a43'; c.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 32) { c.fillStyle = y % 64 ? '#a06c3a' : '#bb8550'; c.fillRect(0, y + 2, w, 28); }
    c.strokeStyle = '#6b4424'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); c.beginPath(); c.moveTo(10, 10); c.lineTo(w - 10, h - 10); c.stroke();
  });
  const m = new THREE.MeshStandardMaterial({map: crateTexC, roughness: .85});
  const a = new THREE.Mesh(new THREE.BoxGeometry(.19, .19, .19), m); a.position.set(0, .4, .26); a.rotation.y = .2;
  const b = new THREE.Mesh(new THREE.BoxGeometry(.17, .17, .17), m); b.position.set(.02, .58, .25); b.rotation.y = -.25;
  for (const o of [a, b]) { o.castShadow = true; g.add(o); }
  return g;
}
// ---------------------------------------------------------------- un village vivant : des oiseaux qui tournent, des voitures dans les rues
// ---------------------------------------------------------------- la ville : chaque vrai bâtiment de Saint-Céré (cadastre), à sa place
// Une liste de corps de bâtiment [x, y, long, large, angle, murs, toit, forme, style, couverture, étage, n°] :
// forme 0 = deux pans, 1 = quatre pans, 2 = toit plat, 3 = tourelle ; style 1 = pans de bois, 2 = pierre, 3 = enduit, 4 = pavillon, 5 = hangar
// couverture 0 = tuiles plates brunes, 1 = ardoise, 2 = tuiles orange, 3 = tôle grise
function buildTown(keep) {
  const pos = [], nor = [], col = [], bbA = [], stA = [], shA = [];
  const C = a => a.map(c => col3(c));
  const WALL = {1: C(['#f1e6d0', '#eee0c6', '#f3ead8']), 2: C(['#d8bd8f', '#cfae7c', '#e0c79c', '#c9a678', '#d6b88a']), 3: C(['#eadfca', '#e8d5b5', '#f1e6d0', '#dccab0', '#e9d0ad', '#ecd9bf']),
    4: C(['#f4efe6', '#efe6d6', '#f2e2c6', '#f6f0e4']), 5: C(['#b9b3a8', '#a89f92', '#c9c2b5']), 6: C(['#d2b98c'])};
  const ROOF = [C(['#84452f', '#78402e', '#8f5034', '#7c4a36', '#965236', '#8a4b35']), C(['#4b5563', '#525c6b', '#444c58']), C(['#c4643c', '#b85a36', '#cf7046']), C(['#7e848c', '#8b8f94', '#6f757d'])];
  const STONE = col3('#cdb48a'), CHIM = C(['#b5694a', '#c9b08a', '#a65f45']);
  let curBB = 0, curSH = 1, curST = 0;
  const tri = (a, b, c, ca, cb, cc, st = curST) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    for (const [p, q] of [[a, ca], [b, cb], [c, cc || cb]]) { pos.push(p[0], p[1], p[2]); nor.push(nx, ny, nz); col.push(q.r, q.g, q.b); bbA.push(curBB); stA.push(st); shA.push(curSH); }
  };
  const quad = (a, b, c, d, ca, cb, st) => { tri(a, b, c, ca, ca, cb, st); tri(a, c, d, ca, cb, cb, st); };
  const pick = (arr, k) => arr[k % arr.length];
  for (const q of RELIEF.h) {
    const [qx, qy, qw, qd, qa, qwall, qroof, form, sty, rs, qst, id] = q;
    const bx = qx / 10, by = qy / 10;
    if (!keep(bx, by, Math.max(qw, qd) / 20)) continue;
    const c = tP(qx, qy), w = qw / 10 * U, d = qd / 10 * U, ang = qa / 10 * Math.PI / 180;
    const ux = Math.cos(ang), uz = Math.sin(ang), vx = -uz, vz = ux;             // u : sens du faîtage, v : en travers
    const P = (a, b) => [c[0] + ux * a + vx * b, c[1] + uz * a + vz * b];        // a le long, b en travers (monde x, z)
    const wallH = qwall / 100 * U, roofH = qroof / 100 * U; curSH = qst / 100 * U;
    const wallC = pick(WALL[sty] || WALL[3], id * 7 + 3).clone().multiplyScalar(.95 + jit(id, 2) * .1), low = wallC.clone().multiplyScalar(.72);
    const roofC = pick(ROOF[rs] || ROOF[0], id * 5 + 1).clone().multiplyScalar(.9 + jit(id, 6) * .18);
    if (form === 3) {                                                              // tourelle : cylindre de pierre et toit pointu d'ardoise
      const r = w, n = 10, hb = hAt(bx, by); const y0 = TOP + hb - .006, y1 = y0 + .006 + wallH, yt = y1 + roofH;
      curBB = y0; curST = 6;
      for (let i = 0; i < n; i++) {
        const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
        const p0 = [c[0] + Math.cos(a0) * r, c[1] + Math.sin(a0) * r], p1 = [c[0] + Math.cos(a1) * r, c[1] + Math.sin(a1) * r];
        quad([p1[0], y0, p1[1]], [p0[0], y0, p0[1]], [p0[0], y1, p0[1]], [p1[0], y1, p1[1]], STONE.clone().multiplyScalar(.72), STONE, 6);
        const e0 = [c[0] + Math.cos(a0) * r * 1.18, c[1] + Math.sin(a0) * r * 1.18], e1 = [c[0] + Math.cos(a1) * r * 1.18, c[1] + Math.sin(a1) * r * 1.18];
        tri([e1[0], y1 - roofH * .06, e1[1]], [e0[0], y1 - roofH * .06, e0[1]], [c[0], yt, c[1]], ROOF[1][0], ROOF[1][0], ROOF[1][1], 11);
      }
      continue;
    }
    const corners = [P(-w / 2, -d / 2), P(w / 2, -d / 2), P(w / 2, d / 2), P(-w / 2, d / 2)];
    let hmin = 9, hmax = -9; for (const [x, z] of corners) { const hh = hAt(x / U + 500, z / U + 500); hmin = Math.min(hmin, hh); hmax = Math.max(hmax, hh); }
    const y0 = TOP + hmin - .006, y1 = TOP + hmax + wallH; curBB = TOP + hmax;
    // murs (le bas plus sombre : un peu d'ombre peinte au pied)
    curST = sty;
    for (let i = 0; i < 4; i++) {
      const p = corners[i], n2 = corners[(i + 1) % 4];
      quad([n2[0], y0, n2[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [n2[0], y1, n2[1]], low, wallC, sty);
    }
    const st = 10 + rs, ov = Math.min(d * .09, .012);                             // avancée de toit (les grands débords du vieux Saint-Céré)
    const V = (a, b, y) => { const p = P(a, b); return [p[0], y, p[1]]; };
    const ye = y1 - roofH * .1 * (ov > 0);
    if (form === 2 || roofH < .002) {                                              // toit plat (grands bâtiments) avec un petit rebord
      const rc = roofC.clone().multiplyScalar(.95);
      quad(V(-w / 2, -d / 2, y1), V(w / 2, -d / 2, y1), V(w / 2, d / 2, y1), V(-w / 2, d / 2, y1), rc, rc, 13);
      if (w > .04 && id % 3 === 0) {                                               // une petite cage technique sur le toit
        const s2 = Math.min(w, d) * .22, h2 = s2 * .7, ox = w * .18;
        curST = 6; for (let i = 0; i < 4; i++) { const a0 = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i], a1 = [[-1, -1], [1, -1], [1, 1], [-1, 1]][(i + 1) % 4];
          quad(V(ox + a1[0] * s2 / 2, a1[1] * s2 / 2, y1), V(ox + a0[0] * s2 / 2, a0[1] * s2 / 2, y1), V(ox + a0[0] * s2 / 2, a0[1] * s2 / 2, y1 + h2), V(ox + a1[0] * s2 / 2, a1[1] * s2 / 2, y1 + h2), WALL[5][0], WALL[5][1], 6); }
        quad(V(ox - s2 / 2, -s2 / 2, y1 + h2), V(ox + s2 / 2, -s2 / 2, y1 + h2), V(ox + s2 / 2, s2 / 2, y1 + h2), V(ox - s2 / 2, s2 / 2, y1 + h2), WALL[5][2], WALL[5][2], 13);
      }
      continue;
    }
    const yr = y1 + roofH, L2 = w / 2 + ov, D2 = d / 2 + ov;
    const dark = roofC.clone().multiplyScalar(.82), light = roofC.clone().multiplyScalar(1.08);
    if (form === 0) {                                                              // deux pans, pignons aux bouts
      const rl = w / 2 + ov * .6;
      quad(V(-L2, -D2, ye), V(L2, -D2, ye), V(rl, 0, yr), V(-rl, 0, yr), dark, roofC, st);
      quad(V(L2, D2, ye), V(-L2, D2, ye), V(-rl, 0, yr), V(rl, 0, yr), light, roofC, st);
      const gc = wallC.clone().multiplyScalar(.97);
      tri(V(-w / 2, -d / 2, y1), V(-w / 2, d / 2, y1), V(-w / 2, 0, yr - roofH * .02), gc, gc, gc, 6);
      tri(V(w / 2, d / 2, y1), V(w / 2, -d / 2, y1), V(w / 2, 0, yr - roofH * .02), gc, gc, gc, 6);
    } else {                                                                       // quatre pans (maisons du Quercy, pavillons)
      const rr = Math.max(0, w / 2 - d / 2);
      quad(V(-L2, -D2, ye), V(L2, -D2, ye), V(rr, 0, yr), V(-rr, 0, yr), dark, roofC, st);
      quad(V(L2, D2, ye), V(-L2, D2, ye), V(-rr, 0, yr), V(rr, 0, yr), light, roofC, st);
      tri(V(L2, -D2, ye), V(L2, D2, ye), V(rr, 0, yr), roofC, roofC, roofC, st);
      tri(V(-L2, D2, ye), V(-L2, -D2, ye), V(-rr, 0, yr), roofC.clone().multiplyScalar(.92), roofC, roofC, st);
    }
    // une cheminée sur une maison sur deux
    if (jit(id, 9) < .55 && d > .012) {
      const cs = Math.max(.0035, d * .09), ca = (jit(id, 10) - .5) * w * .6, cb = d * .14, base = y1 + roofH * .55, top = yr + roofH * .22 + cs;
      const cc = pick(CHIM, id), cl = cc.clone().multiplyScalar(.8); curST = 20;
      const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [ca + a * cs / 2, cb + b * cs / 2]);
      for (let i = 0; i < 4; i++) { const a0 = pts[i], a1 = pts[(i + 1) % 4]; quad(V(a1[0], a1[1], base), V(a0[0], a0[1], base), V(a0[0], a0[1], top), V(a1[0], a1[1], top), cl, cc, 20); }
      quad(V(pts[0][0], pts[0][1], top), V(pts[1][0], pts[1][1], top), V(pts[2][0], pts[2][1], top), V(pts[3][0], pts[3][1], top), cl, cl, 20);
    }
  }
  // les faces de toit tournées vers le bas sont retournées (sinon on verrait à travers, vu d'en haut)
  for (let i = 0; i < pos.length; i += 9) if (nor[i + 1] < -.2) {
    for (let k = 0; k < 9; k++) nor[i + k] = -nor[i + k];
    for (let k = 0; k < 3; k++) { const a = i + 3 + k, b = i + 6 + k; [pos[a], pos[b]] = [pos[b], pos[a]]; }
    const ci = i, sw = (arr, n) => { for (let k = 0; k < n; k++) { const a = ci / 3 * n + n + k, b = ci / 3 * n + 2 * n + k; [arr[a], arr[b]] = [arr[b], arr[a]]; } };
    sw(col, 3); sw(bbA, 1); sw(stA, 1); sw(shA, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(col.map(v => Math.round(Math.min(1, v) * 255))), 3, true));
  g.setAttribute('bb', new THREE.Float32BufferAttribute(bbA, 1));
  g.setAttribute('sh', new THREE.Float32BufferAttribute(shA, 1));
  g.setAttribute('st', new THREE.BufferAttribute(new Uint8Array(stA), 1));
  // façades dessinées dans le shader : fenêtres, volets colorés, pans de bois, pierre ; tuiles et ardoises en rangs ; la nuit, des fenêtres s'allument
  const hm = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .8, metalness: 0});
  hm.onBeforeCompile = sh => {
    sh.uniforms.uNight = U_NIGHT;
    sh.vertexShader = 'attribute float bb; attribute float sh; attribute float st; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;\n' +
      sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vHP = position; vHN = normal; vBB = bb; vSH = sh; vST = st;');
    sh.fragmentShader = 'uniform float uNight; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;\nfloat hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n' +
      sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        float st = floor(vST + .5), lit = 0., win = 0.;
        if (st > 9.5 && st < 12.5) {                                              // toits : rangs de tuiles ou d'ardoises
          float k = st > 10.5 && st < 11.5 ? .55 : 1.;
          float row = fract(vHP.y / (vSH * .085 * k));
          diffuseColor.rgb *= .86 + .14 * smoothstep(.0, .25, row);
          diffuseColor.rgb *= .94 + .12 * hh(floor(vec2(dot(vHP.xz, vec2(.7, .7)) / (vSH * .12), vHP.y / (vSH * .085 * k))));
        } else if (st > .5 && st < 5.5 && abs(vHN.y) < .35) {
          vec2 dirW = normalize(vec2(-vHN.z, vHN.x) + 1e-5);
          float sp = vSH * (st > 3.5 ? 1.25 : .95);
          float u = dot(vHP.xz, dirW) / sp, v = (vHP.y - vBB) / vSH, fv = fract(v), fu = fract(u), lv = floor(v);
          vec2 cell = vec2(floor(u), lv + floor(dot(vHP.xz, vHN.xz) / sp * 3.));
          bool shop = lv < .5 && st < 3.5 && hh(cell + 7.) < .5;                    // en ville, des vitrines au rez-de-chaussée
          float wx = shop ? .12 : .3, wy0 = shop ? .12 : .34, wy1 = shop ? .78 : .82;
          win = step(wx, fu) * step(fu, 1. - wx) * step(wy0, fv) * step(fv, wy1) * step(-.01, v);
          float frame = win * (1. - step(wx + .04, fu) * step(fu, .96 - wx) * step(wy0 + .05, fv) * step(fv, wy1 - .04));
          vec3 glass = shop ? vec3(.2, .26, .3) : vec3(.24, .29, .36);
          diffuseColor.rgb = mix(diffuseColor.rgb, glass, win * .88);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .9, .84), frame * .8);
          if (st < 3.5 && !shop) {                                                 // volets peints, de couleur différente d'une maison à l'autre
            float sh2 = step(.17, fu) * step(fu, wx) + step(1. - wx, fu) * step(fu, .83);
            sh2 *= step(wy0, fv) * step(fv, wy1);
            float hc = hh(vec2(floor(dot(vHP.xz, vec2(1.3, .7)) / (sp * 4.)), vBB * 97.));
            vec3 vc = hc < .3 ? vec3(.42, .55, .63) : hc < .55 ? vec3(.5, .6, .45) : hc < .75 ? vec3(.55, .25, .2) : vec3(.86, .82, .74);
            diffuseColor.rgb = mix(diffuseColor.rgb, vc, sh2 * .9);
          }
          if (st > .5 && st < 1.5 && lv > .5) {                                    // pans de bois des étages (poutres, poteaux, croix de Saint-André)
            float beam = 1. - step(.07, fv) * step(fv, .93);
            float fu2 = fract(u * 2.), post = 1. - step(.06, fu2) * step(fu2, .94);
            float diag = (1. - step(.05, abs(fu2 - fv))) + (1. - step(.05, abs(fu2 - 1. + fv)));
            float tim = max(max(beam, post), diag * (1. - win)) * (1. - win * .9);
            diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.33, .21, .14), clamp(tim, 0., 1.) * .85);
          }
          if (st > 1.5 && st < 2.5) diffuseColor.rgb *= .93 + .1 * hh(floor(vec2(u * 6., v * 7.) + floor(v * 7.) * .5));   // moellons
          if (lv < .5 && st < 2.5) diffuseColor.rgb *= .92;                          // rez-de-chaussée en pierre plus sombre
          lit = step(.55, hh(cell + floor(vBB * 53.)));
        }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`);
  };
  const houses = new THREE.Mesh(g, hm);
  houses.castShadow = true; houses.receiveShadow = true; scene.add(houses); reliefParts.houses = houses;
}
let life = null;
// petites briques géométriques : boîte arrondie placée (et teinte facultative), fusion de géométries
function rbox(w, h, d, r, x, y, z, col) {
  const g0 = new RoundedBoxGeometry(w, h, d, 2, r), g = g0.index ? g0.toNonIndexed() : g0; g.translate(x, y, z);
  if (col) { const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); }
  return g;
}
function mergeGeo(list) {
  const gs = list.map(g => g.index ? g.toNonIndexed() : g), names = ['position', 'normal', 'color'].filter(k => gs.every(g => g.attributes[k]));
  const out = new THREE.BufferGeometry();
  for (const k of names) {
    const n = gs.reduce((s, g) => s + g.attributes[k].array.length, 0), a = new Float32Array(n); let o = 0;
    for (const g of gs) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }
    out.setAttribute(k, new THREE.BufferAttribute(a, 3));
  }
  return out;
}
// une mouette vue d'en haut : corps fuselé blanc, bec orange, queue grise, ailes grises au bout noir (attribut « wing » : 0 au corps, 1 au bout de l'aile)
function birdGeo() {
  const P = [], C = [], W = [];
  const WHITE = '#fbf8f1', GREY = '#8f9cb0', LIGHT = '#b9c3d1', DARK = '#1f232b', BEAK = '#ffa630';
  const tri = (a, b, c, col, wa = 0, wb = 0, wc = 0) => { P.push(...a, ...b, ...c); const k = new THREE.Color(col); for (let i = 0; i < 3; i++) C.push(k.r, k.g, k.b); W.push(wa, wb, wc); };
  const nose = [.052, .004, 0], tail = [-.042, .004, 0], ring = [[.012, .017, 0], [.012, .002, .016], [.012, -.012, 0], [.012, .002, -.016]];
  for (let i = 0; i < 4; i++) { const a = ring[i], b = ring[(i + 1) % 4]; tri(nose, a, b, WHITE); tri(tail, b, a, i === 2 || i === 1 ? WHITE : '#eef0f2'); }
  tri([.052, .006, 0], [.07, .002, 0], [.052, .0, .004], BEAK); tri([.052, .006, 0], [.052, .0, -.004], [.07, .002, 0], BEAK);
  for (const s of [1, -1]) {
    tri([-.036, .004, 0], [-.07, .002, s * .024], [-.058, .003, 0], GREY);               // queue en éventail
    // aile : partie intérieure (grise), partie extérieure (grise, pointe sombre), en flèche vers l'arrière
    // aile de mouette : large près du corps, bord de fuite arrondi, pointe effilée vers l'arrière
    const r0 = [.024, .006, s * .012], r1 = [-.02, .006, s * .012], m0 = [.02, .005, s * .062], m1 = [-.03, .004, s * .058], e0 = [.008, .003, s * .098], e1 = [-.026, .003, s * .094], t0 = [-.022, .002, s * .132];
    tri(r0, r1, m0, LIGHT, 0, 0, .5); tri(r1, m1, m0, GREY, 0, .5, .5);
    tri(m0, m1, e0, GREY, .5, .5, .78); tri(m1, e1, e0, GREY, .5, .78, .78);
    tri(e0, e1, t0, DARK, .78, .78, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('wing', new THREE.Float32BufferAttribute(W, 1));
  g.computeVertexNormals(); return g;
}
function buildLife() {
  const parts = [];
  // oiseaux : de vraies petites mouettes (corps, bec, queue, ailes en deux parties), qui battent des ailes puis planent
  const NB = TIER === 2 ? 21 : 14;
  const bg = birdGeo();
  const bm = new THREE.MeshStandardMaterial({vertexColors: true, roughness: .75, side: THREE.DoubleSide, flatShading: true});
  bm.onBeforeCompile = sh => {
    sh.uniforms.uTime = U_TIME;
    sh.vertexShader = 'uniform float uTime; attribute float wing;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 7. + instanceMatrix[3].z * 3.;
        float glide = smoothstep(-.35, .35, sin(uTime * .8 + ph * 1.7));           // tantôt elles battent des ailes, tantôt elles planent
        float flap = mix(.32, sin(uTime * 9.5 + ph), glide);
        float w = wing * wing;
        transformed.y += w * flap * .07 + wing * .006;
        transformed.z *= 1. - w * abs(flap) * .12;
      #endif`);
  };
  const birds = new THREE.InstancedMesh(bg, bm, NB); birds.castShadow = false; birds.frustumCulled = false; scene.add(birds);
  const flocks = [[-2.2, -1.6, 2.2, 1.9, .21], [2.6, 1.4, 1.7, 2.3, -.17], [.4, -3.4, 2.8, 2.7, .13]].slice(0, NB / 7);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
  parts.push(t => {
    const show = U_NIGHT.value < .55; birds.visible = show; if (!show) return;
    let i = 0;
    flocks.forEach(([cx, cz, r, y, sp], f) => for7(k => {
      const a = t * sp + k * .16 + f * 2, rr = r + Math.sin(t * .5 + k) * .25 + (k % 3) * .12;
      v.set(cx + Math.cos(a) * rr, y + Math.sin(t * 1.3 + k * 1.7) * .12 + (k % 2) * .08, cz + Math.sin(a) * rr * .7);
      e.set((sp > 0 ? -.3 : .3) + Math.sin(t * 1.1 + k) * .12, -a - (sp > 0 ? Math.PI / 2 : -Math.PI / 2), Math.sin(t * 1.3 + k * 1.7) * .1, 'YXZ'); q.setFromEuler(e);   // nez vers l'avant, penchée dans le virage
      m.compose(v, q, one.set(1, 1, 1).multiplyScalar((.85 + (k % 3) * .12) * .7)); if (i < NB) birds.setMatrixAt(i++, m);   // à l'échelle des vraies maisons
    }));
    birds.instanceMatrix.needsUpdate = true;
  });
  function for7(f) { for (let k = 0; k < 7; k++) f(k); }
  // voitures : allers-retours le long des rues de la ville
  // (les rues qui traversent un lieu modélisé sont coupées : pas de voiture sur la place du Mercadial ni dans le jardin)
  const C = [], inPlace = (x, y) => !placeKeep(x / 10, y / 10, 1.5);
  for (const a of (RELIEF && RELIEF.c) || []) {
    let cur = [];
    for (let i = 0; i < a.length; i += 2) {
      let hit = inPlace(a[i], a[i + 1]);
      if (!hit && cur.length) for (let t = 1; t < 8 && !hit; t++) hit = inPlace(lerp(cur[cur.length - 2], a[i], t / 8), lerp(cur[cur.length - 1], a[i + 1], t / 8));
      if (hit) { if (cur.length >= 4) C.push(cur); cur = []; if (!inPlace(a[i], a[i + 1])) cur.push(a[i], a[i + 1]); }
      else cur.push(a[i], a[i + 1]);
    }
    if (cur.length >= 4) C.push(cur);
  }
  if (C.length) {
    const routes = C.map(a => { const p = []; for (let i = 0; i < a.length; i += 2) { const [x, z] = tP(a[i], a[i + 1]); p.push(new THREE.Vector2(x, z)); } let L = 0; const d = [0]; for (let i = 1; i < p.length; i++) { L += p[i].distanceTo(p[i - 1]); d.push(L); } return {p, d, L}; }).filter(r => r.L > .3);
    const NC = Math.min(routes.length, TIER === 2 ? 16 : 10);
    // petites voitures de dessin animé : carrosserie + toit de couleur, vitres teintées, 4 roues, phares qui s'allument la nuit
    const bodyG = mergeGeo([rbox(.1, .024, .05, .01, 0, .02, 0), rbox(.06, .008, .047, .004, -.007, .056, 0), rbox(.012, .012, .052, .005, .046, .016, 0)]);
    const glassG = rbox(.056, .02, .044, .006, -.007, .042, 0);
    const wheelG = mergeGeo([-1, 1].flatMap(sx => [-1, 1].map(sz => { const c = new THREE.CylinderGeometry(.0115, .0115, .009, 10); c.rotateX(Math.PI / 2); c.translate(sx * .031, .0115, sz * .023); return c; })));
    const lightG = mergeGeo([-1, 1].flatMap(sz => [rbox(.004, .007, .011, .002, .0505, .024, sz * .016, '#fff6c8'), rbox(.004, .006, .01, .002, -.0505, .024, sz * .017, '#ff3b30')]));
    const bodyM = new PhysM({roughness: .32, clearcoat: .9, clearcoatRoughness: .2});
    const glassM = new THREE.MeshStandardMaterial({color: '#203a5c', roughness: .08, metalness: .55, envMapIntensity: 1.6});
    const wheelM = new THREE.MeshStandardMaterial({color: '#1d1d22', roughness: .8});
    const lightM = new THREE.MeshBasicMaterial({vertexColors: true, toneMapped: false});
    const cars = new THREE.InstancedMesh(bodyG, bodyM, NC), cabs = new THREE.InstancedMesh(glassG, glassM, NC), wheels = new THREE.InstancedMesh(wheelG, wheelM, NC), lights = new THREE.InstancedMesh(lightG, lightM, NC);
    const pal = ['#e74c3c', '#ffcf3a', '#3d8bfd', '#f4f1ea', '#2ecc71', '#ff8a3a', '#9b6bff', '#1abc9c', '#ff7aa2', '#5a6b7d'];
    for (let i = 0; i < NC; i++) cars.setColorAt(i, col3(pal[i % pal.length]));
    const shG = new THREE.PlaneGeometry(.14, .085); shG.rotateX(-Math.PI / 2); shG.translate(0, .0015, 0);
    const shadows = new THREE.InstancedMesh(shG, new THREE.MeshBasicMaterial({map: softTex(), color: '#000', transparent: true, opacity: .42, depthWrite: false}), NC);
    for (const o of [cars, cabs, wheels, lights, shadows]) { o.castShadow = false; o.receiveShadow = o !== lights && o !== shadows; o.frustumCulled = false; scene.add(o); }
    const vans = st => st.map((_, i) => i % 4 === 3);
    const st = Array.from({length: NC}, (_, i) => ({r: routes[i % routes.length], s: jit(i, 40) * routes[i % routes.length].L, dir: jit(i, 41) < .5 ? 1 : -1, sp: .16 + jit(i, 42) * .1, wait: 0}));
    const VAN = vans(st);
    let last = 0;
    parts.push(t => {
      const dt = Math.min(.1, Math.max(0, t - last)); last = t;
      st.forEach((c, i) => {
        if (c.wait > 0) c.wait -= dt; else c.s += c.dir * c.sp * dt;
        if (c.s > c.r.L) { c.s = c.r.L; c.dir = -1; c.wait = .8 + jit(i, 43) * 2; } if (c.s < 0) { c.s = 0; c.dir = 1; c.wait = .8 + jit(i, 44) * 2; }
        const d = c.r.d; let k = 1; while (k < d.length - 1 && d[k] < c.s) k++;
        const a = c.r.p[k - 1], b = c.r.p[k], u = (c.s - d[k - 1]) / Math.max(1e-6, d[k] - d[k - 1]);
        const x = a.x + (b.x - a.x) * u, z = a.y + (b.y - a.y) * u, ang = Math.atan2(-(b.y - a.y) * c.dir, (b.x - a.x) * c.dir);
        const bob = c.wait > 0 ? 0 : Math.abs(Math.sin(t * 22 + i)) * .0012;                 // petit rebond sur les pavés
        v.set(x, TOP + hW(x, z) + .001 + bob, z); e.set(0, ang, 0); q.setFromEuler(e);
        m.compose(v, q, (VAN[i] ? one.set(1.18, 1.16, 1.02) : one.set(1, 1, 1)).multiplyScalar(.55));    // voitures à l'échelle des vraies maisons
        cars.setMatrixAt(i, m); cabs.setMatrixAt(i, m); wheels.setMatrixAt(i, m); lights.setMatrixAt(i, m); shadows.setMatrixAt(i, m);
      });
      cars.instanceMatrix.needsUpdate = true; cabs.instanceMatrix.needsUpdate = true; wheels.instanceMatrix.needsUpdate = true; lights.instanceMatrix.needsUpdate = true; shadows.instanceMatrix.needsUpdate = true;
      lightM.color.setScalar(.55 + U_NIGHT.value * 1.6);                                    // la nuit, les phares brillent (et le halo s'en mêle)
    });
  }
  // la nuit, le café s'allume
  parts.push(() => { if (landmarks.cafeGlass) { const k = U_NIGHT.value; landmarks.cafeGlass[0].emissiveIntensity = k * 1.6; landmarks.cafeGlass[1].emissiveIntensity = k * 1.2; } });
  life = t => { for (const p of parts) p(t); };
}

// ---------------------------------------------------------------- API utilisée par le moteur
let curName = null;
B3.sync = (S, hopName) => {
  if (!B3.ok || !S) return;
  lastS = S;
  for (const p of S.players) {
    movePawn(p, hopName === p.n);
    const P = pawns[p.n];
    P.g.visible = !flyHide.has(p.n);
    P.mau.visible = !!p.maurice;
    const onQuad = P.forceQ != null ? P.forceQ : p.mission === 'Quad' && !p.hosp && !p.jail, lift = onQuad ? .2 : 0;
    P.quad.visible = onQuad; P.crates.visible = P.forceC != null ? P.forceC : p.mission === 'M2';
    P.body.position.y = lift; P.lift = lift; P.sp.position.y = P.hy + lift; P.mau.position.y = P.mauY + lift; P.crates.position.y = lift;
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
// la cinématique des mini-jeux : la caméra s'envole jusqu'au bâtiment du jeu tiré, tourne lentement autour, puis revient au joueur
let flySpin = null; const flyHide = new Set();
function flyTarget(t) {
  if (!t) return null;
  const PL = (RELIEF && RELIEF.places) || [], SP = (RELIEF && RELIEF.spots) || {};
  if (t.place) { const p = PL.find(q => q[0] === t.place); if (p) return {x: p[1], y: p[2], r: Math.max(p[4], p[5])}; }
  if (t.spot && SP[t.spot]) return {x: SP[t.spot][0], y: SP[t.spot][1], r: t.spot === 'tours' ? 34 : 24};
  if (t.tile != null && BOARD && BOARD.pos[t.tile]) return {x: BOARD.pos[t.tile][0], y: BOARD.pos[t.tile][1], r: 18};
  return null;
}
B3.flyTo = t => {
  if (!B3.ok) return false;
  const f = flyTarget(t); if (!f) return false;
  const v = bw(f.x, f.y), portrait = camera.aspect < .9;
  if (flySpin) anims.delete(flySpin);
  mode = 'free'; userUntil = performance.now() + 1e9; showRecenter(false); camSpeed = 2.3;
  flyCamY = t.up != null && t.place && PLACE_H[t.place] != null; if (flyCamY) camY = PLACE_H[t.place] - (TER ? hW(v.x, v.z) * .8 : 0) + t.up * U;   // viser l'objet, pas le sol
  Object.assign(goal, {tx: v.x, tz: v.z, pol: t.pol || .96, az: homeAz() + (t.az != null ? t.az : -.32), dist: clamp(fitDist(f.r * U * (portrait ? 1.25 : 1.05)) * (t.zoom || 1), t.near || 1.25, 4)});
  let spunT = 0;                                          // un vrai tour autour du modèle : lent au départ, puis ~8°/s (~40° en tout)
  flySpin = dt => { spunT += dt; goal.az += dt * (.05 + .13 * clamp((spunT - .4) / 1.4, 0, 1)); return true; };
  anims.add(flySpin);
  for (const sg of signs) sg.visible = false;               // le plan de cinéma : pas d'enseignes au néon qui flottent, seulement le bâtiment
  // les figurines plantées juste devant le bâtiment cacheraient tout : on les range le temps du plan
  flyHide.clear();
  // … et aussi celles qui se trouvent entre la caméra et le lieu (de près, une figurine posée sur la case voisine remplit l'écran)
  const sp = Math.sin(goal.pol) * goal.dist, near = new THREE.Vector3();
  const segs = [0, .3, .6, .9].map(d => new THREE.Line3(v, new THREE.Vector3(v.x + sp * Math.sin(goal.az + d), v.y + Math.cos(goal.pol) * goal.dist, v.z + sp * Math.cos(goal.az + d))));   // tout l'arc du tour
  for (const n in pawns) {
    const P = pawns[n]; if (!P.g.visible) continue;
    const inView = P.g.position.distanceTo(v) < Math.max(.55, goal.dist * .55) || segs.some(seg => seg.closestPointToPoint(P.g.position, true, near).distanceTo(P.g.position) < Math.max(.4, goal.dist * .3));
    if (inView) { flyHide.add(n); P.g.visible = false; }
  }
  request();
  return true;
};
B3.flyEnd = () => {
  if (flyCamY) { camY = 0; flyCamY = false; }
  if (!flySpin) return;
  anims.delete(flySpin); flySpin = null;
  for (const sg of signs) sg.visible = true;
  for (const n of flyHide) if (pawns[n] && (!lastS || lastS.players.some(p => p.n === n))) pawns[n].g.visible = true;
  flyHide.clear();
  if (!B3.ok) return;
  userUntil = 0; camSpeed = 2.8; later(1.6, () => { camSpeed = 5.5; });
  if (followName && lastS) { const p = lastS.players.find(q => q.n === followName); if (p) { mode = 'follow'; followGoal(p); request(); return; } }
  B3.overview();
};

// ---------------------------------------------------------------- la cérémonie de fin en 3D : une scène sort du plateau devant le café Maury,
// les figurines montent sur le podium, la nuit tombe, feu d'artifice, la caméra tourne autour
let podiumG = null, podSpin = null;
function endPodium() {
  if (!podiumG) return;
  scene.remove(podiumG); podiumG.traverse(o => { if (o.geometry) o.geometry.dispose(); }); podiumG = null;
  if (podSpin) { anims.delete(podSpin); podSpin = null; }
  B3._freeze = false; if (beam) beam.visible = true; if (ring) ring.visible = true;
}
function podiumBlock(rank, w, h, d) {
  const tones = ['#f4c34a', '#c9d2dc', '#d58a4a'][rank], dark = ['#8a5a10', '#5d6670', '#7a4120'][rank];
  const num = canvasTex(256, 256, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, tones); gr.addColorStop(1, dark); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    g.font = '400 170px "Lilita One",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 22; g.strokeStyle = '#1b0f08'; g.strokeText(String(rank + 1), 128, 140); g.fillStyle = '#fff'; g.fillText(String(rank + 1), 128, 140);
  });
  const side = new PhysM({color: tones, metalness: rank === 0 ? .7 : .55, roughness: .3, clearcoat: .6});
  const front = new PhysM({map: num, metalness: .2, roughness: .35, clearcoat: .8});
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, .03), [side, side, side, side, front, side]);
  m.castShadow = m.receiveShadow = true; return m;
}
B3.podium = (rank) => {
  if (!B3.ok || !rank || !rank.length) return;
  endPodium(); clearDice(false);
  const p59 = BOARD.pos[59], c0 = bw(p59[0], p59[1], 0), dir = new THREE.Vector3(-c0.x, 0, -c0.z).normalize();
  const cx = c0.x + dir.x * 1.05, cz = c0.z + dir.z * 1.05, ground = TOP + hW(cx, cz);
  podiumG = new THREE.Group(); podiumG.position.set(cx, ground - 1.2, cz); scene.add(podiumG);
  const velvet = new PhysM({color: '#7a1420', roughness: .75, sheen: 1, sheenColor: col3('#ff6a7a')});
  const stage = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.16, .26, 72), [velvet, new THREE.MeshStandardMaterial({color: '#2a1810', roughness: .4}), velvet]);
  stage.position.y = .13; stage.receiveShadow = true; podiumG.add(stage);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.1, .028, 10, 96), GOLD()); rim.rotation.x = Math.PI / 2; rim.position.y = .26; podiumG.add(rim);
  const lights = new THREE.Mesh(new THREE.TorusGeometry(1.14, .012, 6, 96), new THREE.MeshStandardMaterial({color: '#fff2c0', emissive: '#ffd77a', emissiveIntensity: 2.6})); lights.rotation.x = Math.PI / 2; lights.position.y = .2; podiumG.add(lights);
  const az = homeAz(), face = az;                              // le podium regarde ma place à table
  const spot = [{x: 0, h: .62}, {x: -.6, h: .44}, {x: .6, h: .31}];
  const tops = [];
  spot.forEach((sp, i) => {
    if (!rank[i]) return;
    const b = podiumBlock(i, .54, sp.h, .5); b.position.set(sp.x, .26 + sp.h / 2, 0); podiumG.add(b);
    tops.push(new THREE.Vector3(sp.x, .26 + sp.h, 0));
  });
  for (let i = 3; i < rank.length; i++) { const k = i - 3, side = k % 2 ? -1 : 1, a = (96 + Math.floor(k / 2) * 30) * Math.PI / 180; tops.push(new THREE.Vector3(Math.sin(a) * side * .88, .26, Math.cos(a) * .88)); }
  podiumG.rotation.y = face;
  // la scène sort du plateau
  { const pg = podiumG; animate(1.1, t => { pg.position.y = ground - 1.2 + 1.2 * easeBack(t); }); }   // garde sa propre référence : « Rejouer » peut fermer le podium avant la fin de la montée
  // les figurines : cachées puis posées une à une (3e, 2e, 1er… comme le roulement de tambour)
  B3._freeze = true; if (beam) beam.visible = false; if (ring) ring.visible = false; if (boardBits.maurice) boardBits.maurice.visible = false;
  for (const n of NAMES) if (pawns[n] && !rank.includes(n)) pawns[n].g.visible = false;
  const delays = [2.9, 1.6, .9, .35, .35, .35, .35, .35];
  rank.forEach((n, i) => {
    const P = pawns[n]; if (!P) return;
    P.g.visible = false;
    later(delays[i] || .35, () => {
      if (!podiumG) return;
      const wp = tops[i].clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), face).add(new THREE.Vector3(cx, ground, cz));
      P.g.position.copy(wp); P.at = wp.clone(); P.g.rotation.y = face; P.tsc = i === 0 ? 1.16 : i < 3 ? 1.04 : .82; P.g.visible = true;
      P.body.position.y = 0; P.lift = 0; P.sp.position.y = P.hy; P.quad.visible = false; P.crates.visible = false; P.mau.visible = false;
      animate(.55, t => P.g.scale.setScalar(P.tsc * easeBack(t)));
      fx.glow.emit({at: wp.clone().setY(wp.y + .5), n: i === 0 ? 60 : 26, palette: i === 0 ? ['#ffd34a', '#fff3c0', '#ffffff'] : ['#ffffff', opt.colors[n] || '#ffd34a'], hdr: 2.4, size: .07, speed: 2, up: 1, life: 1, grav: -1.5});
      if (i === 0) {
        fx.conf.burst(wp.clone().setY(wp.y + 1.2), 180, PAL_PARTY, 1.3); flashLight(wp.clone().setY(wp.y + 1), '#ffd34a', 7, 1.6); shake(.5);
        popLabel(wp.clone().setY(wp.y + 1.55), 'CHAMPION !', '#ffd34a', .55, 2.6);
      }
      request();
    });
  });
  // la nuit tombe sur Saint-Céré, et ça tire des fusées au-dessus du café
  setNight(.88, true);
  for (let k = 0; k < 6; k++) later(3 + k * 2.4, () => { if (podiumG) fireworks(3); });
  // caméra : on vient se placer face au podium, puis on tourne doucement autour
  mode = 'free'; userUntil = performance.now() + 1e9; showRecenter(false);
  const portrait = camera.aspect < .9;
  const fwd = portrait ? -.1 : -.8;                            // on vise un peu devant : le podium remonte dans l'écran, au-dessus des scores
  Object.assign(goal, {tx: cx + Math.sin(az) * fwd, tz: cz + Math.cos(az) * fwd, pol: portrait ? .98 : 1.0, az, dist: fitDist(portrait ? 2.0 : 2.45)});
  later(3.6, () => {
    if (!podiumG || podSpin) return;
    let t0 = 0;
    podSpin = dt => { if (!podiumG) return false; t0 += dt; goal.az = az + Math.sin(t0 * .22) * .55; return true; };
    anims.add(podSpin); request();
  });
  request();
};
B3.endPodium = () => { endPodium(); request(); };
B3.reset = () => {
  if (!B3.ok) return; endPodium(); clearDice(false); lastS = null; curName = null;
  for (const k in plates) { plates[k].shown = {y: 0, o: 0}; plates[k].cubes.count = 0; plates[k].sig = ''; plates[k].sigObj = null; }
  boardBits.missionSig = ''; boardBits.trophSig = ''; nightGoal = -1; applyNight(0); nightGoal = 0;
  // entrée en scène : la caméra plonge sur le plateau
  B3.overview();
  if (fac() > 0 && !reduced) {
    Object.assign(cam, {tx: 0, tz: 0, dist: goal.dist * 2.1, pol: .2, az: goal.az - 1.3}); camSpeed = 1.7;
    later(2.6, () => { camSpeed = 5.5; });
  }
};

// ---------------------------------------------------------------- l'intro de partie : un plan-séquence au-dessus de Saint-Céré
// sous le logo flouté : le café Maury → on s'élève vers Saint-Laurent-les-Tours, petit tour des tours → grand survol de la
// ville → descente sur le collège et la case départ, où les figurines tombent une à une. La caméra tourne toujours dans le
// même sens, lentement (~80° en tout), et passe par des points à des instants fixés : vitesse douce et continue (Hermite).
let introRun = null;
B3.intro = (names, dur = 10.6) => new Promise(res => {
  if (!B3.ok || fac() === 0 || reduced) { res(); return; }
  B3.skipIntro(); B3.idleSpin(false);
  const SP = (RELIEF && RELIEF.spots) || {}, home = homeAz(), portrait = camera.aspect < .9;
  const W = (x, y) => { const v = bw(x, y, 0); return [v.x, v.z]; };
  const cafe = SP.cafe ? W(SP.cafe[0], SP.cafe[1]) : [-1.5, .8], tours = SP.tours ? W(SP.tours[0], SP.tours[1]) : [1.3, -4.5];
  const p0 = BOARD.pos[0], st = W(p0[0], p0[1]);
  const L = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  const up = L(cafe, tours, .38), town = L(tours, st, .45);
  const pd = x => portrait ? x * 1.15 : x;
  const K = [                                             // s, tx, tz, dist, pol, az
    [0, cafe[0], cafe[1], pd(2.6), 1.08, home + 1.35],
    [2.4, up[0], up[1], pd(5.2), .88, home + 1.15],
    [4.3, tours[0], tours[1] + .35, pd(3.2), .95, home + .9],
    [5.6, tours[0] + .08, tours[1] + .25, pd(3.0), .97, home + .5],
    [7.4, town[0] - .1, town[1], pd(6.6), .8, home + .22],
    [9.0, st[0], st[1] + .2, pd(3.3), 1.0, home + .07],
    [10.0, st[0], st[1] + .25, portrait ? 4.4 : 4.0, .92, home],
  ].map(r => [r[0] * dur / 10.6, ...r.slice(1)]);
  const n = K.length, M = K.map((r, i) => r.map((_, j) => (i === 0 || i === n - 1 || j === 0) ? 0 : (K[i + 1][j] - K[i - 1][j]) / (K[i + 1][0] - K[i - 1][0])));
  const camAt = t => {
    t = clamp(t, 0, K[n - 1][0]);
    let i = 0; while (i < n - 2 && t > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0], s = h > 0 ? (t - K[i][0]) / h : 1, s2 = s * s, s3 = s2 * s;
    const a = 2 * s3 - 3 * s2 + 1, b = s3 - 2 * s2 + s, c = -2 * s3 + 3 * s2, d = s3 - s2;
    const v = j => a * K[i][j] + b * h * M[i][j] + c * K[i + 1][j] + d * h * M[i + 1][j];
    return {tx: v(1), tz: v(2), dist: v(3), pol: v(4), az: v(5)};
  };
  const POP = [.81, .96];
  const order = names.filter(n => pawns[n]);
  for (const n of order) { pawns[n].hold = true; pawns[n].g.scale.setScalar(.001); }
  let popped = 0;
  mode = 'free'; userUntil = performance.now() + 1e9; showRecenter(false);
  const step = dt => {
    if (introRun !== step) return false;
    if (!step.manual) step.t = (performance.now() - step.t0) / 1000 / dur;          // à l'horloge : même un téléphone lent finit à l'heure
    const u = Math.min(1, step.t);
    Object.assign(cam, camAt(u * dur)); Object.assign(goal, cam);
    const want = Math.floor(clamp((u - POP[0]) / (POP[1] - POP[0]), 0, 1) * order.length + (u > POP[0] ? 1 : 0));
    while (popped < Math.min(want, order.length)) {
      const P = pawns[order[popped]], k = popped++;
      P.hold = false;
      animate(.5, q => P.g.scale.setScalar(Math.max(.001, P.tsc * easeBack(q))));
      fx.glow.emit({at: P.g.position.clone().setY(P.g.position.y + .5), n: 18, palette: ['#ffffff', opt.colors[order[k]] || '#ffd34a'], hdr: 2.2, size: .06, speed: 1.6, up: 1, life: .7, grav: -1.5});
      if (window.SND && SND.select && k === order.length - 1) try { SND.stamp(); } catch (x) { /* rien */ }
    }
    if (u >= 1) { finish(); return false; }
    return true;
  };
  const finish = () => {
    if (introRun !== step) return;
    introRun = null;
    for (const n of order) { const P = pawns[n]; P.hold = false; if (P.g.scale.x < P.tsc * .9) P.g.scale.setScalar(P.tsc); }
    userUntil = 0; mode = 'overview'; camSpeed = 3; later(1.2, () => { camSpeed = 5.5; }); res(); request();
  };
  step.t = 0; step.t0 = performance.now(); introRun = step; step.finish = finish; anims.add(step); request();
});
B3.skipIntro = () => { if (introRun && introRun.finish) introRun.finish(); };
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
    if (!/notilt/.test(QS)) for (const dir of [[1, 0], [0, 1]]) {
      const t = new ShaderPass({
        uniforms: {tDiffuse: {value: null}, uDir: {value: new THREE.Vector2(dir[0], dir[1])}, uPx: {value: new THREE.Vector2(1 / w, 1 / h)}, uFocus: {value: .5}, uBand: {value: .2}, uAmt: {value: TIER === 2 ? 2.3 : 1.7}},
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
        fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uDir; uniform vec2 uPx; uniform float uFocus; uniform float uBand; uniform float uAmt; varying vec2 vUv;
          void main(){ float dy = vUv.y - uFocus; float k = smoothstep(uBand, uBand + .34, abs(dy) * (dy > 0. ? 1.15 : .55)); float r = k * k * uAmt;
            if (r < .05) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
            vec2 st = uDir * uPx * r; vec4 c = texture2D(tDiffuse, vUv) * .2270;
            c += (texture2D(tDiffuse, vUv + st * 1.3846) + texture2D(tDiffuse, vUv - st * 1.3846)) * .3162;
            c += (texture2D(tDiffuse, vUv + st * 3.2308) + texture2D(tDiffuse, vUv - st * 3.2308)) * .0703;
            gl_FragColor = c; }`,
      });
      tilt.push(t); composer.addPass(t);
    }
    composer.addPass(new OutputPass());
  } catch (e) { composer = null; bloom = null; grade = null; tilt = []; }
}
function updateTilt(dt) {                          // la bande nette suit le pion qu'on regarde
  if (!tilt.length) return;
  const P = mode === 'follow' && followName && pawns[followName];
  if (P) { const v = P.g.position.clone(); v.y += .45; v.project(camera); TILT.goalF = THREE.MathUtils.clamp((v.y + 1) / 2, .2, .8); TILT.goalBand = camera.aspect < .9 ? .1 : .12; }
  else { TILT.goalF = camera.aspect < .9 ? .5 : .47; TILT.goalBand = (camera.aspect < .9 ? .2 : .24) + (mode === 'free' ? .14 * clamp((3 - cam.dist) / 2, 0, 1) : 0); }   // de près, on voit net plus large
  const k = 1 - Math.exp(-dt * 4); TILT.f += (TILT.goalF - TILT.f) * k; TILT.band += (TILT.goalBand - TILT.band) * k;
  for (const t of tilt) { t.uniforms.uFocus.value = TILT.f; t.uniforms.uBand.value = TILT.band; }
}

// ---------------------------------------------------------------- ombres des objets fixes, fusionnées une fois pour toutes
// Le plateau, les cases, le relief et les monuments ne bougent jamais : au lieu de ~200 objets redessinés dans la carte
// d'ombre à chaque mise à jour, un seul « fantôme » fusionné (calque 1 : vu par la lumière, invisible pour la caméra).
let shadowProxy = null;
function bakeStaticShadows(roots) {
  const shown = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
  const flip = {[THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide};
  const bySide = new Map(); let count = 0;
  for (const r of roots) {
    if (r.isLight) continue;
    r.updateMatrixWorld(true);
    r.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || o.isBatchedMesh || !o.castShadow || !shown(o)) return;
      const mat = o.material, g = o.geometry;
      if (!mat || Array.isArray(mat) || !mat.visible || mat.alphaTest > 0 || mat.transparent || mat.alphaHash || (mat.displacementMap && mat.displacementScale) || o.customDepthMaterial || o.morphTargetInfluences) return;
      if (!g || !g.attributes.position || (g.morphAttributes && Object.keys(g.morphAttributes).length) || g.drawRange.start !== 0 || g.drawRange.count !== Infinity) return;
      const side = mat.shadowSide != null ? mat.shadowSide : flip[mat.side];
      if (!bySide.has(side)) bySide.set(side, []);
      bySide.get(side).push(o); count++;
    });
  }
  if (count < 8) return;
  const v = new THREE.Vector3();
  shadowProxy = new THREE.Group(); shadowProxy.name = 'ombres-fixes';
  for (const [side, objs] of bySide) {
    let nv = 0, ni = 0;
    for (const o of objs) { const g = o.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; }
    const pos = new Float32Array(nv * 3), idx = new Uint32Array(ni); let vo = 0, io = 0;
    for (const o of objs) {
      const g = o.geometry, P = g.attributes.position, n = P.count;
      for (let i = 0; i < n; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); pos[(vo + i) * 3] = v.x; pos[(vo + i) * 3 + 1] = v.y; pos[(vo + i) * 3 + 2] = v.z; }
      if (g.index) { const I = g.index.array; for (let i = 0; i < I.length; i++) idx[io + i] = I[i] + vo; io += I.length; }
      else { for (let i = 0; i < n; i++) idx[io + i] = vo + i; io += n; }
      vo += n; o.castShadow = false;                 // l'objet reste visible et reçoit toujours les ombres
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeBoundingSphere();
    const mat = new THREE.MeshBasicMaterial({colorWrite: false, depthWrite: false}); mat.shadowSide = side;
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.frustumCulled = false; mesh.layers.set(1); mesh.matrixAutoUpdate = false;
    shadowProxy.add(mesh);
  }
  shadowProxy.layers.set(1); scene.add(shadowProxy);
  // ces objets ne bougent plus : on fige leurs matrices (moins de calcul à chaque image). Les cases restent libres (elles s'enfoncent).
  const tiles = new Set(Object.values(tileMesh));
  for (const r of roots) if (!r.isLight && !tiles.has(r)) r.traverse(o => { if (!tiles.has(o)) { o.updateMatrix(); o.matrixAutoUpdate = false; } });
  key.shadow.camera.layers.enable(1);
  shadowProxy.userData.merged = count;
}
// ---------------------------------------------------------------- précompilation : les shaders des dés, jetons, étiquettes, anneaux, cartes et confettis
// sont préparés juste après le chargement, au lieu de geler l'image la première fois qu'ils apparaissent
async function warmup() {
  if (!renderer || !scene || !camera) return;
  const g = new THREE.Group(); g.position.set(0, -30, 0);
  try {
    g.add(makeD6(), new THREE.Mesh(d8Geo, d8Mat), chip('pleine'));
    g.add(new THREE.Sprite(new THREE.SpriteMaterial({map: labelTex('+1', '#ffd34a'), transparent: true, depthWrite: false, depthTest: false, toneMapped: false})));
    g.add(new THREE.Mesh(ringGeo || (ringGeo = new THREE.RingGeometry(.7, 1, 48)), new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false})));
    g.add(new THREE.Mesh(new THREE.PlaneGeometry(.1, .1), new THREE.MeshStandardMaterial({map: softTex(), alphaTest: .4, roughness: .55})));
    if (fx.conf) fx.conf.mesh.visible = true;
    scene.add(g);
    if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera);
  } catch (e) { /* tant pis : compilation au premier usage */ }
  scene.remove(g);
  if (fx.conf && !fx.conf.alive) fx.conf.mesh.visible = false;
}

// ---------------------------------------------------------------- démarrage
function resize() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  camera.fov = camera.aspect < .9 ? 46 : 38; camera.updateProjectionMatrix();
  if (composer) { composer.setSize(w, h); if (bloom) bloom.resolution.set(w / 2, h / 2); const pr = renderer.getPixelRatio(); for (const t of tilt) t.uniforms.uPx.value.set(pr / (w * pr), pr / (h * pr)); }
  const sc = h * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  for (const s of [fx.glow, fx.puff]) if (s) s.mat.uniforms.uScale.value = sc;
  if (townLights) townLights.material.uniforms.uScale.value = sc;
  if (mode === 'overview') overviewGoal();
  request();
}
B3.init = async (o) => {
  opt = o; host = o.container; if (o.names && o.names.length) NAMES = o.names.slice();
  try {
    canvas = document.createElement('canvas'); canvas.className = 'stage3d'; host.appendChild(canvas);
    renderer = new THREE.WebGLRenderer({canvas, antialias: tvUA || (!Q.post && !lowEnd), powerPreference: 'high-performance', alpha: false});
  } catch (e) { B3.failed = true; return false; }
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); B3.ok = false; B3.failed = true; if (opt.onFail) opt.onFail(); });
  dprCap = lowEnd ? 1.5 : isTouch ? 2 : 2;
  // sur télé : un budget de ~1,3 million de pixels (1080p est rendu à ~80 % puis agrandi : invisible depuis le canapé)
  const tvPR = Math.min(1, Math.sqrt(1.3e6 / Math.max(1, innerWidth * innerHeight * (window.devicePixelRatio || 1) ** 2)) * (window.devicePixelRatio || 1));
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tvUA ? tvPR : lowEnd ? 1.25 : isTouch ? 1.6 : 1.75));
  renderer.shadowMap.enabled = !tvUA; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.debug.checkShaderErrors = /debug/.test(QS);              // pas d'attente synchrone sur chaque compilation de shader
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
  maxAniso = renderer.capabilities.getMaxAnisotropy();
  camera = new THREE.PerspectiveCamera(40, 1, .1, 140);
  fxLayer = document.createElement('div'); fxLayer.className = 'fx3layer'; host.appendChild(fxLayer);
  try { await Promise.race([document.fonts.load('80px "Lilita One"'), new Promise(r => setTimeout(r, 1200))]); } catch (e) { /* police système */ }
  [BOARD, TILES, RELIEF] = await Promise.all([fetch('data/board.json?v=6').then(r => r.json()), fetch('data/tiles.json?v=6').then(r => r.json()).catch(() => ({})),
    fetch('data/relief.json?v=22').then(r => r.json()).catch(() => null),
    fetch('data/terrain.bin?v=3').then(r => r.ok ? r.arrayBuffer() : null).then(b => { if (!b) return; const u = new Uint16Array(b); TN = Math.round(Math.sqrt(u.length)); TER = new Float32Array(u.length); for (let i = 0; i < u.length; i++) TER[i] = u[i] / 10000; }).catch(() => null)]);
  const maxTex = renderer.capabilities.maxTextureSize;
  const big = maxTex >= 8192 && !lowEnd && !isTouch && Math.max(screen.width, screen.height) * (window.devicePixelRatio || 1) >= 1800;
  buildScene(); buildTiles(); try { buildRelief(); } catch (e) { console.warn('relief', e); }
  try { buildLandmarks(); } catch (e) { console.warn('monuments', e); }
  try { bakeStaticShadows(scene.children.slice()); } catch (e) { console.warn('ombres fixes', e); }
  try { if (Q.ambient) buildLife(); } catch (e) { console.warn('vie', e); }
  loadTex('img/board_512.webp?v=6').then(t => { if (t && !boardTex) setBoardTexture(t); });   // image légère d'abord (85 Ko), la grande ensuite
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
  later(.3, warmup);
  later(.6, () => loadTex(`img/board_${big ? 4096 : 2048}.webp?v=6`).then(t => { if (t) setBoardTexture(t); }));
  return true;
};
B3.pause = on => { paused = !!on; if (!paused) { lastT = 0; request(); } };
B3.cardUrl = cardUrl;
B3.TROPH_REF = TROPH_REF; B3.OBJ = OBJ; B3.MISS = MISS;
B3.quality = TIER; B3.tv = tvUA; B3.lite = 0;
B3.calm = ms => { calmUntil = Math.max(calmUntil, performance.now() + ms); };
B3._night = n => { nightGoal = n; applyNight(n); request(); };   // tests : l'heure de la soirée
B3.dbg = () => ({renderer, scene, camera, composer, Q, tilt, bloom, anims, pawns, shadowProxy, idleDiv, pendingPR});   // mesures de performance (tests)
// outils de réglage (photos de test)
// photo souvenir : une vue large de la table, rendue tout de suite, copiée dans une image 2D
B3.snapshot = () => {
  if (!B3.ok) return null;
  const save = {...cam};
  Object.assign(cam, {tx: .3, tz: 1.5, dist: fitDist(camera.aspect < .9 ? 6 : 4.7), pol: .92, az: homeAz() + .32});
  updateCamera(0); ambient(clock); draw();
  const src = renderer.domElement, c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  try { c.getContext('2d').drawImage(src, 0, 0); } catch (e) { return null; }
  Object.assign(cam, save); updateCamera(0); request();
  return c;
};
B3._acc = (n, q, c) => { const P = pawns[n]; if (!P) return; P.forceQ = q; P.forceC = c; const l = q ? .2 : 0; P.quad.visible = q; P.crates.visible = c; P.body.position.y = l; P.lift = l; P.sp.position.y = P.hy + l; P.crates.position.y = l; request(); };
B3._dbg = {state: () => ({key: key.intensity, hemi: hemi.intensity, env: scene.environmentIntensity, n: U_NIGHT.value, exp: renderer.toneMappingExposure, goal: nightGoal}), night: n => { applyNight(n); request(); }, cam: o => { Object.assign(goal, o); Object.assign(cam, o); mode = 'free'; userUntil = performance.now() + 1e9; request(); }, camGet: () => ({cam: {...cam}, goal: {...goal}, mode, near: camera.near, y: camera.position.y}), frame: (n, dist, pol, az, y) => { const P = pawns[n]; if (!P) return; camY = y || 0; const o = {tx: P.g.position.x, tz: P.g.position.z, dist, pol, az}; Object.assign(goal, o); Object.assign(cam, o); mode = 'free'; userUntil = performance.now() + 1e9; request(); }, figState: n => { const P = pawns[n]; return P && {vis: P.g.visible, pos: P.g.position.toArray().map(v => +v.toFixed(2)), sc: +P.g.scale.x.toFixed(2), tsc: P.tsc, fig3d: P.fig3d, runW: P.runW, acts: P.acts ? Object.keys(P.acts) : null, runUntil: (P.runUntil || 0) - performance.now()}; }, introAt: u => { if (introRun) { introRun.manual = true; introRun.t = u; request(); } }, pos: n => pawns[n] && pawns[n].g.position.toArray(), lineup: (x0, z0, gap, sc) => { B3._freeze = true; NAMES.filter(n => pawns[n] && pawns[n].g.visible).forEach((n, i) => { const P = pawns[n]; P.g.position.set(x0 + i * gap, 0, z0); P.g.position.y = gY(P.g.position); P.g.rotation.y = 0; P.tsc = sc || 1.1; P.g.scale.setScalar(P.tsc); P.at = P.g.position.clone(); }); request(); }, look: (n, dist, pol, az) => { const P = pawns[n]; if (!P) return; const o = {tx: P.g.position.x, tz: P.g.position.z, dist: dist || 1.6, pol: pol || 1.15, az: az || 0}; Object.assign(goal, o); Object.assign(cam, o); mode = 'free'; userUntil = performance.now() + 1e9; request(); }};
// tout ce que le moteur change sur le plateau peut déplacer des ombres : on les recalcule à la prochaine image
for (const k of ['sync', 'event', 'houses', 'gold', 'target', 'roll', 'coin', 'podium', 'endPodium', 'reset', 'setMe', 'intro', 'follow', 'overview']) {
  const f = B3[k]; if (typeof f === 'function') B3[k] = function () { shadowDirty = true; return f.apply(this, arguments); };
}
