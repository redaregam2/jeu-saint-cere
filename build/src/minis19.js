// ================================================================ 19. CACHE-CACHE AU MAURY (le « prop hunt » du Café Maury)
// Un pote se déguise en objet du Café Maury (une pinte, une bouteille, un tabouret, un fût, une plante, un cadre) et se cache
// dans la salle. Les autres ont 10 secondes pour retenir le décor… puis les lumières s'éteignent : à eux de trouver l'objet qui
// n'était pas là ! 3 essais. Celui qui se cache choisit son déguisement en bas, puis sa place ; pendant la fouille, il peut siffler
// pour gagner des points… mais son objet bouge un peu à chaque fois.
// En ligne, le caché publie son choix (son objet, sa place) ; les autres le lisent au moment où la lumière revient. Un bot caché
// (ou la salle d'arcade) se cache d'après la graine : la même place sur tous les téléphones. Les points du caché se calculent à la
// fin, d'après les fouilleurs (fix) : plus ils ont mis de temps à le trouver, plus il marque.
const CH_A0 = 1.6, CH_A1 = 11.6, CH_B0 = 13.2, CH_B1 = 33.2, CH_END = 35.4, CH_WAIT = 3, CH_LIVES = 3, CH_PTS = 45, CH_WH = 40, CH_WHMAX = 5, CH_WHCD = 2;
const CH_RW = 360, CH_RH = 600;                                 // la salle, en unités de dessin (mise à l'échelle de l'écran)
// les déguisements : [clé, nom, largeur, hauteur, ancrage ('b' : posé, base en bas ; 'c' : accroché, centré)]
const CH_T = [
  {k: 'chope', nm: 'Pinte', w: 20, h: 30, a: 'b'},
  {k: 'bouteille', nm: 'Bouteille', w: 13, h: 36, a: 'b'},
  {k: 'tabouret', nm: 'Tabouret', w: 38, h: 68, a: 'b'},
  {k: 'fut', nm: 'Fût', w: 42, h: 50, a: 'b'},
  {k: 'plante', nm: 'Plante', w: 40, h: 64, a: 'b'},
  {k: 'cadre', nm: 'Cadre', w: 48, h: 40, a: 'c'},
];
const CH_FILL = [4, 19, 4, 2, 2, 4];                             // combien de vrais objets de chaque sorte dans la salle
// toutes les places possibles : [sorte, x, y]
const CH_SPOTS = (() => {
  const S = [];
  for (const x of [34, 60, 86, 112, 248, 274, 300, 326]) S.push([0, x, 332]);                 // les pintes, sur le comptoir
  for (const y of [204, 262]) for (let i = 0; i < 13; i++) S.push([1, 99 + i * 13.5, y]);      // les bouteilles, sur les deux étagères
  for (let i = 0; i < 7; i++) S.push([2, 30 + i * 50, 478]);                                  // les tabourets, devant le comptoir
  for (const x of [26, 72, 288, 334]) S.push([3, x, 530]);                                    // les fûts, par terre
  for (const x of [128, 180, 232]) S.push([4, x, 532]);                                       // les plantes, par terre
  for (const x of [38, 322]) for (const y of [112, 186, 262]) S.push([5, x, y]);              // les cadres, aux murs
  return S;
})();
// la salle de cette partie : quelles places ont un vrai objet, et à quoi ressemble chaque objet (variante)
function chLayout(seed) {
  const r = mulberry(((seed || 1) ^ 0x6361636b) >>> 0), occ = new Set(), vr = CH_SPOTS.map(() => Math.floor(r() * 5));
  CH_T.forEach((T, k) => { const ids = CH_SPOTS.map((s, i) => s[0] === k ? i : -1).filter(i => i >= 0); for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } ids.slice(0, CH_FILL[k]).forEach(i => occ.add(i)); });
  return {occ, vr};
}
const chFree = (L, k) => CH_SPOTS.map((s, i) => s[0] === k && !L.occ.has(i) ? i : -1).filter(i => i >= 0);
// un caché qui n'a pas choisi (bot, arcade, ou trop lent) : sa sorte, sa place, ses coups de sifflet — tirés de la graine
function chAuto(seed) {
  const r = mulberry(((seed || 1) ^ 0x68696465) >>> 0), L = chLayout(seed), k = Math.floor(r() * CH_T.length), fr = chFree(L, k), spot = fr[Math.floor(r() * fr.length)];
  const n = 1 + Math.floor(r() * 3), wh = []; for (let i = 0; i < n; i++) wh.push(CH_B0 + 2.5 + (i + r() * .8) * (CH_B1 - CH_B0 - 5) / n);
  return {k, spot, wh};
}
// qui se cache : celui que la partie a tiré, sinon (arcade) un pote tiré de la graine
function chHid(cfg, q) {
  if (cfg.hid) return cfg.hid;
  const me = q && q.n, pool = Object.keys(PERSO).filter(n => n !== me).sort(), r = mulberry(((cfg.seed || 1) ^ 0x706f7465) >>> 0);
  return pool[Math.floor(r() * pool.length)] || 'Nathan';
}
// la boîte d'un objet (pour le toucher), en unités de dessin
function chBox(i) { const [k, x, y] = CH_SPOTS[i], T = CH_T[k]; return T.a === 'c' ? [x - T.w / 2 - 3, y - T.h / 2 - 3, T.w + 6, T.h + 6] : [x - T.w / 2 - 3, y - T.h - 3, T.w + 6, T.h + 6]; }
const chIn = (b, x, y) => x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3];

// ---- les objets du Maury (dessin 2.5D, contour encre) ; (x, y) : la base (ou le centre pour un cadre), v : la variante
function chProp(g, k, x, y, v, s = 1) {
  const ink = DS.ink; g.save(); g.translate(x, y); g.scale(s, s); g.lineJoin = 'round';
  const ol = (p, fill, lw = 1.8) => { p(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); };
  if (k === 0) {                                                // la pinte (blonde, brune, ou à moitié bue)
    const half = v % 3 === 2, dark = v % 3 === 1, top = half ? -15 : -26, liq = dark ? ['#7a3b14', '#4a2208'] : ['#ffd25a', '#e59a1f'];
    const glass = () => { g.beginPath(); g.moveTo(-9, -30); g.lineTo(9, -30); g.lineTo(6.5, 0); g.lineTo(-6.5, 0); g.closePath(); };
    g.save(); glass(); g.clip(); g.fillStyle = vgrad(g, top, 0, liq); g.fillRect(-10, top, 20, 30 + top + 30); g.fillStyle = '#fffaf2'; g.fillRect(-10, top - 4, 20, 5);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-6, -28, 3, 26); g.restore();
    glass(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
  } else if (k === 1) {                                         // la bouteille (vin, bière, eau-de-vie, sirop, curaçao)
    const C = [['#2f6b3a', '#1d4426'], ['#9a5418', '#5e300a'], ['#d7ecef', '#a9cdd3'], ['#c0303a', '#7d1820'], ['#2f73b8', '#1b4777']][v % 5];
    ol(() => { g.beginPath(); g.moveTo(-6, 0); g.lineTo(-6, -20); g.quadraticCurveTo(-6, -25, -2.4, -27); g.lineTo(-2.4, -34); g.lineTo(2.4, -34); g.lineTo(2.4, -27); g.quadraticCurveTo(6, -25, 6, -20); g.lineTo(6, 0); g.closePath(); }, vgrad(g, -34, 0, C));
    rr(g, -2.8, -36, 5.6, 3.5, 1, v % 2 ? '#d4a64a' : '#e8453c', ink, 1.2);
    rr(g, -5, -15, 10, 8, 1, '#f4ecd8', ink, 1); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(-4.5, -24, 1.8, 20);
  } else if (k === 2) {                                         // le tabouret de bar (assise en cuir, pied chromé)
    const seat = v % 2 ? '#2c2a3a' : '#a3303b';
    ell(g, 0, -1, 17, 4, 'rgba(0,0,0,.22)');
    ol(() => { g.beginPath(); g.ellipse(0, -3, 14, 3.6, 0, 0, Math.PI * 2); }, '#9aa2ad');
    ol(() => { g.beginPath(); g.rect(-2.6, -60, 5.2, 57); }, vgrad(g, -60, 0, ['#e6eaef', '#9aa2ad']), 1.6);
    g.strokeStyle = ink; g.lineWidth = 3.4; g.beginPath(); g.ellipse(0, -26, 11, 2.8, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#c9cfd6'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(0, -26, 11, 2.8, 0, 0, Math.PI * 2); g.stroke();
    ol(() => { rrect(g, -18, -68, 36, 9, 4.5); }, vgrad(g, -68, -59, [shade(seat, .25), seat]));
    g.fillStyle = 'rgba(255,255,255,.3)'; g.fillRect(-12, -66, 14, 2);
  } else if (k === 3) {                                         // le fût de bière (inox, deux cerclages, la tête de soutirage)
    const body = () => { g.beginPath(); g.moveTo(-17, 0); g.quadraticCurveTo(-21, -22, -17, -44); g.lineTo(17, -44); g.quadraticCurveTo(21, -22, 17, 0); g.closePath(); };
    ell(g, 0, 0, 21, 4.5, 'rgba(0,0,0,.22)');
    ol(body, (() => { const gr = g.createLinearGradient(-20, 0, 20, 0); gr.addColorStop(0, '#8e97a3'); gr.addColorStop(.35, '#eef1f4'); gr.addColorStop(.7, '#b7bec8'); gr.addColorStop(1, '#7d8793'); return gr; })());
    for (const yy of [-12, -32]) { g.strokeStyle = v % 2 ? '#2f73b8' : '#6b7480'; g.lineWidth = 3; g.beginPath(); g.moveTo(-19.6, yy); g.lineTo(19.6, yy); g.stroke(); }
    rr(g, -12, -48, 24, 5, 2, '#9aa2ad', ink, 1.4); rr(g, -4, -54, 8, 7, 2, v % 2 ? '#e8453c' : '#2c2a3a', ink, 1.4);
  } else if (k === 4) {                                         // la plante verte (pot en terre cuite)
    const lv = v % 2 ? ['#3f8f4a', '#5ab055'] : ['#4c9a3f', '#78bf4f'];
    for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .42, len = v % 2 ? 34 + (i % 2) * 8 : 26 + (i % 3) * 5, ex = Math.cos(a) * len * .55, ey = -20 + Math.sin(a) * len;
      g.save(); g.translate(ex * .5, -20 + (ey + 20) * .5); g.rotate(a + Math.PI / 2); ol(() => { g.beginPath(); g.ellipse(0, 0, v % 2 ? 4.5 : 7, len * .5, 0, 0, Math.PI * 2); }, lv[i % 2], 1.4); g.restore(); }
    ol(() => { g.beginPath(); g.moveTo(-13, -22); g.lineTo(13, -22); g.lineTo(10, 0); g.lineTo(-10, 0); g.closePath(); }, vgrad(g, -22, 0, ['#d9774a', '#b3552c']));
    rr(g, -15, -25, 30, 5, 2, '#e0865a', ink, 1.4);
  } else {                                                      // le cadre au mur (les Tours, un ballon de rugby, une pinte, le coucher de soleil sur la Dordogne)
    rr(g, -24, -20, 48, 40, 3, v % 2 ? '#c9a14a' : '#6b4423', ink, 1.8); const ix = -19, iy = -15, iw = 38, ih = 30;
    g.save(); rrect(g, ix, iy, iw, ih, 1.5); g.clip();
    const p = v % 4;
    if (p === 0) { g.fillStyle = vgrad(g, iy, iy + ih, ['#9fd3f0', '#e8f4fa']); g.fillRect(ix, iy, iw, ih); ell(g, 0, iy + ih + 6, 26, 14, '#6aa84e'); rr(g, -9, iy + 7, 6, 16, 1, '#d9c39a', ink, 1); rr(g, 2, iy + 10, 6, 13, 1, '#d9c39a', ink, 1); }
    else if (p === 1) { g.fillStyle = '#4f9a45'; g.fillRect(ix, iy, iw, ih); g.save(); g.rotate(-.4); ell(g, 0, 0, 12, 7.5, '#8a4f24'); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-5, 0); g.lineTo(5, 0); g.stroke(); for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(j * 2, -1.6); g.lineTo(j * 2, 1.6); g.stroke(); } g.restore(); }
    else if (p === 2) { g.fillStyle = '#2b3846'; g.fillRect(ix, iy, iw, ih); g.fillStyle = '#ffd25a'; g.fillRect(-6, iy + 9, 12, 15); g.fillStyle = '#fffaf2'; g.fillRect(-6, iy + 6, 12, 4); }
    else { g.fillStyle = vgrad(g, iy, iy + ih, ['#f6a04a', '#f2d27a', '#7fb7d9']); g.fillRect(ix, iy, iw, ih); circ(g, 0, iy + 14, 6, '#ffe7a0'); g.fillStyle = '#3f7d9a'; g.fillRect(ix, iy + 20, iw, 10); }
    g.restore(); g.strokeStyle = ink; g.lineWidth = 1.4; g.strokeRect(ix, iy, iw, ih);
  }
  g.restore();
}
// ---- la salle du Café Maury (le fond, dessiné une fois) : lampes, papier peint, miroir, étagères, comptoir et tireuse, carrelage
function chRoom(g) {
  const ink = DS.ink;
  g.fillStyle = vgrad(g, 0, 250, ['#b9774a', '#cf9461']); g.fillRect(-300, -300, CH_RW + 600, 550);
  for (let x = -300; x < CH_RW + 300; x += 18) { g.fillStyle = 'rgba(120,60,25,.12)'; g.fillRect(x, 0, 6, 250); }
  g.fillStyle = vgrad(g, 250, 332, ['#7a4a26', '#5e3519']); g.fillRect(-300, 250, CH_RW + 600, 82);
  for (let x = -300; x < CH_RW + 300; x += 45) { rr(g, x + 5, 258, 35, 66, 2, 'rgba(255,220,170,.06)', 'rgba(30,15,5,.35)', 1.4); }
  line(g, -300, 250, CH_RW + 300, 250, ink, 2.5); rr(g, -300, 244, CH_RW + 600, 7, 0, '#8a5a32'); line(g, -300, 244, CH_RW + 300, 244, ink, 1.6);
  // la poutre et les trois suspensions
  g.fillStyle = vgrad(g, 0, 20, ['#3e2412', '#5a3519']); g.fillRect(-300, -300, CH_RW + 600, 320); line(g, -300, 20, CH_RW + 300, 20, ink, 2.5);
  for (const lx of [64, 180, 296]) {
    const gl = g.createRadialGradient(lx, 60, 4, lx, 60, 90); gl.addColorStop(0, 'rgba(255,226,150,.5)'); gl.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = gl; g.fillRect(lx - 90, 0, 180, 170);
    line(g, lx, 20, lx, 40, ink, 2); g.beginPath(); g.moveTo(lx - 16, 56); g.lineTo(lx - 7, 40); g.lineTo(lx + 7, 40); g.lineTo(lx + 16, 56); g.closePath(); g.fillStyle = '#2f6b3a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
    circ(g, lx, 58, 5, '#fff3c0');
  }
  // le miroir « CAFÉ MAURY »
  rr(g, 110, 64, 140, 76, 8, '#c9a14a', ink, 2.4); rr(g, 117, 71, 126, 62, 5, vgrad(g, 71, 133, ['#9cc3cf', '#e2f1f4']), ink, 1.4);
  g.save(); rrect(g, 117, 71, 126, 62, 5); g.clip(); g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(150, 71); g.lineTo(175, 71); g.lineTo(140, 133); g.lineTo(115, 133); g.fill(); g.restore();
  dsText(g, 'CAFÉ', 180, 89, 17, '#7a4a1a', {sh: 'rgba(255,255,255,.6)'}); dsText(g, 'MAURY', 180, 113, 24, '#7a4a1a', {sh: 'rgba(255,255,255,.6)'});
  // les deux étagères
  for (const y of [204, 262]) { rr(g, 88, y, 184, 7, 2, '#8a5a32', ink, 1.8); for (const bx of [96, 264]) { g.beginPath(); g.moveTo(bx, y + 7); g.lineTo(bx, y + 18); g.lineTo(bx + (bx < 180 ? 9 : -9), y + 7); g.fillStyle = '#6b4423'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); } }
  // le comptoir, la barre de cuivre, la tireuse
  g.fillStyle = 'rgba(20,10,5,.25)'; g.fillRect(-300, 420, CH_RW + 600, 14);
  rr(g, -300, 344, CH_RW + 600, 76, 0, vgrad(g, 344, 420, ['#6b4423', '#55331a'])); line(g, -300, 420, CH_RW + 300, 420, ink, 2.5);
  for (let x = -280; x < CH_RW + 300; x += 60) rr(g, x, 352, 50, 52, 3, 'rgba(255,220,170,.05)', 'rgba(30,15,5,.45)', 1.6);
  line(g, -300, 408, CH_RW + 300, 408, '#d4a64a', 3.5); line(g, -300, 410.5, CH_RW + 300, 410.5, 'rgba(90,50,10,.6)', 1);
  rr(g, -300, 330, CH_RW + 600, 14, 0, vgrad(g, 330, 344, ['#c08a52', '#8a5a32'])); line(g, -300, 330, CH_RW + 300, 330, ink, 2.4); line(g, -300, 344, CH_RW + 300, 344, ink, 2);
  rr(g, 158, 324, 44, 7, 2, '#9aa2ad', ink, 1.4);
  rr(g, 170, 288, 20, 38, 4, vgrad(g, 288, 326, ['#eef1f4', '#9aa2ad']), ink, 1.8); rr(g, 164, 284, 32, 8, 3, '#c9cfd6', ink, 1.6);
  for (const [i, c] of [[-1, '#e8453c'], [0, '#ffd23f'], [1, '#2f73b8']]) { const tx0 = 180 + i * 11; line(g, tx0, 296, tx0, 306, '#7d8793', 3); rr(g, tx0 - 3, 272, 6, 16, 2.5, c, ink, 1.3); }
  // le carrelage
  g.fillStyle = '#d9cbb0'; g.fillRect(-300, 434, CH_RW + 600, CH_RH - 434 + 200);
  for (let r = 0, y = 434; y < CH_RH + 40; r++) { const h = 16 + r * 3; for (let x = -300 + (r % 2) * 24; x < CH_RW + 300; x += 48) { g.fillStyle = '#c4b393'; g.fillRect(x, y, 24, h); } y += h; }
  g.fillStyle = vgrad(g, 420, 470, ['rgba(40,20,5,.3)', 'rgba(40,20,5,0)']); g.fillRect(-300, 420, CH_RW + 600, 50);
}

// ---------- la 3D : la salle du Café Maury en volume (three.js, le même moteur que le golf). Le joueur est à l'entrée
// et tourne la tête (glisser) ; il touche un objet pour l'essayer. Sans WebGL, la salle dessinée ci-dessus prend le relais.
const CH_P3 = (() => {                                            // chaque place, dans le même ordre que CH_SPOTS : [x, y, z, rotation]
  const P = [];
  for (const x of [-2.8, -2.25, -1.7, -1.15, 1.15, 1.7, 2.25, 2.8]) P.push([x, 1.115, -2.22, 0]);
  for (const y of [1.97, 1.47]) for (let i = 0; i < 13; i++) P.push([-2.55 + i * .425, y, -3.43, 0]);
  for (let i = 0; i < 7; i++) P.push([-2.7 + i * .9, 0, -1.42, 0]);
  for (const [x, z] of [[-4.5, -3.15], [-4.5, -2.45], [4.5, -3.15], [4.5, -2.45]]) P.push([x, 0, z, 0]);
  for (const [x, z] of [[-4.42, 2.55], [4.42, .3], [4.42, 2.55]]) P.push([x, 0, z, 0]);
  for (const [x, ry] of [[-4.965, Math.PI / 2], [4.965, -Math.PI / 2]]) for (const [z, y] of [[-1.45, 2], [.35, 1.78], [2.15, 2]]) P.push([x, y, z, ry]);
  return P;
})();
const CH_3C = [[.08, .11], [.16, .13], [.42, .32], [.3, .3], [.42, .36], [0, .32]];   // pour viser : hauteur du centre, rayon (m)
const CC_YAW = Math.PI, CC_PMIN = -.6, CC_PMAX = .35, CC_EYE = [0, 1.7, .55];
let CH3 = null;
function ch3Kit() {                                              // le contexte WebGL du golf, partagé
  if (CH3 !== null) return CH3 || null;
  try { CH3 = typeof gf3Kit === 'function' && gf3Kit() || false; } catch (e) { CH3 = false; }
  return CH3 || null;
}
function ch3View(K, L, seed) {
  const T = K.T, sc = new T.Scene(), bin = [], keep = o => { bin.push(o); return o; };
  const cam = new T.PerspectiveCamera(58, .6, .05, 40);
  const STD = {}, M = (c, o = {}) => { const k = c + JSON.stringify(o); return STD[k] || (STD[k] = keep(new T.MeshStandardMaterial(Object.assign({color: c, roughness: .7, metalness: 0}, o)))); };
  const GEO = {}, G = (k, f) => GEO[k] || (GEO[k] = keep(f()));
  const outline = w => keep(new T.ShaderMaterial({uniforms: {w: {value: w}, c: {value: new T.Color('#1c1b3a')}}, side: T.BackSide,
    vertexShader: 'uniform float w; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 n = normalize(normalMatrix * normal); mv.xyz += n * w * (0.6 + 0.08 * -mv.z); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 c; void main() { gl_FragColor = vec4(c, 1.0); }'}));
  const OUT = outline(.011), OUTs = outline(.006), OUTg = outline(.02); OUTg.uniforms.c.value = new T.Color('#ffd23f');
  const ctex = (w, h, f, rep) => { const t = keep(K.ctex(w, h, f)); if (rep) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep[0], rep[1]); } return t; };
  const mesh = (geo, mat, par, x = 0, y = 0, z = 0, ol = null) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); par.add(m); if (ol) { const o = new T.Mesh(geo, ol); m.add(o); m.userData.ol = o; } return m; };
  const blobT = ctex(64, 64, (x, w) => { const gr = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(20,10,5,.55)'); gr.addColorStop(1, 'rgba(20,10,5,0)'); x.fillStyle = gr; x.fillRect(0, 0, w, w); });
  const blobM = keep(new T.MeshBasicMaterial({map: blobT, transparent: true, depthWrite: false}));
  const blob = (par, x, z, r) => { const m = mesh(G('blob', () => new T.PlaneGeometry(1, 1)), blobM, par, x, .006, z); m.rotation.x = -Math.PI / 2; m.scale.set(r * 2, r * 2, 1); return m; };
  // -- la pièce
  const room = new T.Group(); sc.add(room);
  const wallT = (rx) => ctex(512, 512, (x, w, h) => {
    const wy = h * .69; x.fillStyle = '#cf9461'; x.fillRect(0, 0, w, wy); for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? 'rgba(130,66,28,.16)' : 'rgba(255,220,170,.08)'; x.fillRect(i * w / 16, 0, w / 32, wy); }
    for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { x.fillStyle = 'rgba(255,230,190,.18)'; x.beginPath(); x.arc((i + .5 + (j % 2) * .5) * w / 8, (j + .5) * wy / 6, 4, 0, 7); x.fill(); }
    x.fillStyle = '#8a5a32'; x.fillRect(0, wy - 10, w, 14); x.fillStyle = '#1c1b3a'; x.fillRect(0, wy + 3, w, 3);
    x.fillStyle = '#6b4423'; x.fillRect(0, wy + 6, w, h - wy - 6);
    for (let i = 0; i < 4; i++) { x.fillStyle = '#7a4f2a'; x.fillRect(i * w / 4 + 10, wy + 22, w / 4 - 20, h - wy - 44); x.strokeStyle = 'rgba(30,15,5,.55)'; x.lineWidth = 4; x.strokeRect(i * w / 4 + 10, wy + 22, w / 4 - 20, h - wy - 44); }
  }, [rx, 1]);
  const back = mesh(G('bw', () => new T.PlaneGeometry(10, 3.2)), M('#ffffff', {map: wallT(5)}), room, 0, 1.6, -3.6);
  for (const s of [-1, 1]) { const w = mesh(G('sw', () => new T.PlaneGeometry(7.2, 3.2)), M('#ffffff', {map: wallT(3.6)}), room, s * 5, 1.6, 0); w.rotation.y = -s * Math.PI / 2; }
  const frontT = ctex(1024, 330, (x, w, h) => {
    const m = w / 10, wy = h * .69; x.fillStyle = '#cf9461'; x.fillRect(0, 0, w, wy); for (let i = 0; i < 80; i++) { x.fillStyle = i % 2 ? 'rgba(130,66,28,.16)' : 'rgba(255,220,170,.08)'; x.fillRect(i * w / 80, 0, w / 160, wy); }
    x.fillStyle = '#8a5a32'; x.fillRect(0, wy - 6, w, 9); x.fillStyle = '#6b4423'; x.fillRect(0, wy + 3, w, h - wy - 3);
    const win = (x0, x1, y0, y1, door) => { const X0 = x0 * m, X1 = x1 * m, Y0 = h - y1 * h / 3.2, Y1 = h - y0 * h / 3.2;
      const gr = x.createLinearGradient(0, Y0, 0, Y1); gr.addColorStop(0, '#8fc6ee'); gr.addColorStop(.7, '#d8eefa'); gr.addColorStop(1, '#e9e2cf'); x.fillStyle = gr; x.fillRect(X0, Y0, X1 - X0, Y1 - Y0);
      const rn = mulberry(Math.round(x0 * 31)); for (let i = 0; i < 4; i++) { const bx = X0 + (X1 - X0) * (i / 4) - 6, bw = (X1 - X0) / 4 + 10, bh = (Y1 - Y0) * (.35 + rn() * .25); x.fillStyle = ['#e8d3a8', '#d9b98a', '#efe2c4', '#cfae80'][i]; x.fillRect(bx, Y1 - bh, bw, bh); x.fillStyle = '#9a5a3a'; x.beginPath(); x.moveTo(bx - 4, Y1 - bh); x.lineTo(bx + bw / 2, Y1 - bh - 16); x.lineTo(bx + bw + 4, Y1 - bh); x.fill(); x.fillStyle = 'rgba(60,70,90,.45)'; x.fillRect(bx + bw * .3, Y1 - bh * .7, bw * .18, bh * .25); }
      x.fillStyle = 'rgba(255,255,255,.28)'; x.beginPath(); x.moveTo(X0 + (X1 - X0) * .2, Y0); x.lineTo(X0 + (X1 - X0) * .38, Y0); x.lineTo(X0 + (X1 - X0) * .12, Y1); x.lineTo(X0, Y1); x.fill();
      x.strokeStyle = '#3a2a1c'; x.lineWidth = 9; x.strokeRect(X0, Y0, X1 - X0, Y1 - Y0); x.lineWidth = 5; x.beginPath(); x.moveTo((X0 + X1) / 2, Y0); x.lineTo((X0 + X1) / 2, Y1); if (!door) { x.moveTo(X0, (Y0 + Y1) * .5); x.lineTo(X1, (Y0 + Y1) * .5); } x.stroke();
      if (door) { circ(x, X1 - 14, (Y0 + Y1) / 2, 6, '#d4a64a'); }
    };
    win(.9, 3.7, .95, 2.6); win(6.3, 9.1, .95, 2.6); win(4.3, 5.7, 0, 2.45, 1);
    x.save(); x.translate(2.3 * m, h - 2.25 * h / 3.2); x.scale(-1, 1); dsText(x, 'CAFÉ MAURY', 0, 0, 26, 'rgba(255,240,200,.9)', {sh: false}); x.restore();   // le lettrage de la vitrine, vu de dedans
  });
  { const fw = mesh(G('fw', () => new T.PlaneGeometry(10, 3.2)), M('#ffffff', {map: frontT}), room, 0, 1.6, 3.6); fw.rotation.y = Math.PI; }
  const floorT = ctex(256, 256, (x, w) => { x.fillStyle = '#e6d8bb'; x.fillRect(0, 0, w, w); x.fillStyle = '#c4af8a'; x.fillRect(0, 0, w / 2, w / 2); x.fillRect(w / 2, w / 2, w / 2, w / 2); x.strokeStyle = 'rgba(90,60,30,.25)'; x.lineWidth = 3; x.strokeRect(0, 0, w, w); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, w); x.moveTo(0, w / 2); x.lineTo(w, w / 2); x.stroke(); }, [10, 7.2]);
  const fl = mesh(G('fl', () => new T.PlaneGeometry(10, 7.4)), M('#ffffff', {map: floorT, roughness: .55}), room, 0, 0, .1); fl.rotation.x = -Math.PI / 2;
  const ce = mesh(G('ce', () => new T.PlaneGeometry(10, 7.4)), M('#4a2c16'), room, 0, 3.2, .1); ce.rotation.x = Math.PI / 2;
  for (const z of [-2.6, -.6, 1.4, 3.3]) mesh(G('beam', () => new T.BoxGeometry(10, .2, .24)), M('#3a2210'), room, 0, 3.1, z, OUT);
  // -- le fond du bar : le buffet, les deux étagères, le miroir, l'ardoise, la porte des WC
  mesh(G('buf', () => new T.BoxGeometry(6.2, .95, .5)), M('#5a3519'), room, 0, .475, -3.35, OUT);
  for (const y of [1.45, 1.95]) mesh(G('shelf', () => new T.BoxGeometry(5.9, .05, .3)), M('#8a5a32'), room, 0, y - .025, -3.45, OUT);
  const mirT = ctex(1024, 340, (x, w, h) => { rr(x, 6, 6, w - 12, h - 12, 30, '#c9a14a', '#1c1b3a', 10); rr(x, 34, 34, w - 68, h - 68, 18, vgrad(x, 34, h - 34, ['#9cc3cf', '#e2f1f4'])); x.fillStyle = 'rgba(255,255,255,.35)'; x.beginPath(); x.moveTo(300, 34); x.lineTo(420, 34); x.lineTo(300, h - 34); x.lineTo(180, h - 34); x.fill(); dsText(x, 'CAFÉ MAURY', w / 2, h / 2 + 6, 128, '#7a4a1a', {sh: 'rgba(255,255,255,.7)'}); });
  mesh(G('mir', () => new T.PlaneGeometry(2.6, .86)), M('#ffffff', {map: mirT, roughness: .25}), room, 0, 2.6, -3.585);
  const cardT = ctex(512, 400, (x, w, h) => { rr(x, 4, 4, w - 8, h - 8, 16, '#8a5a32', '#1c1b3a', 8); rr(x, 26, 26, w - 52, h - 52, 8, '#23291f'); dsText(x, 'LA CARTE', w / 2, 80, 56, '#f4f1e6', {sh: false});
    [['Pinte pêche', '6,50 €'], ['Pinte blonde', '5,50 €'], ['Maté', '4,50 €'], ['Perrier tranche', '3 €'], ['Café', '1,50 €']].forEach(([a, b], i) => { x.font = '800 30px Nunito, sans-serif'; x.textAlign = 'left'; x.fillStyle = '#f4f1e6'; x.fillText(a, 56, 148 + i * 48); x.textAlign = 'right'; x.fillStyle = '#ffd98a'; x.fillText(b, w - 56, 148 + i * 48); }); });
  mesh(G('card', () => new T.PlaneGeometry(1.15, .9)), M('#ffffff', {map: cardT}), room, -3.95, 1.75, -3.585);
  const doorT = ctex(256, 512, (x, w, h) => { x.fillStyle = '#7a4a26'; x.fillRect(0, 0, w, h); x.strokeStyle = '#1c1b3a'; x.lineWidth = 10; x.strokeRect(5, 5, w - 10, h - 10); for (const y of [40, 290]) { x.strokeStyle = 'rgba(30,15,5,.5)'; x.lineWidth = 6; x.strokeRect(36, y, w - 72, 180); } rr(x, w / 2 - 50, 120, 100, 60, 10, '#f4f1e6', '#1c1b3a', 5); dsText(x, 'WC', w / 2, 152, 40, '#1c1b3a', {sh: false}); circ(x, w - 40, h / 2, 12, '#d4a64a'); });
  mesh(G('door', () => new T.PlaneGeometry(.95, 2.05)), M('#ffffff', {map: doorT}), room, 3.95, 1.025, -3.585);
  // -- le comptoir, sa barre de cuivre, la tireuse
  const ctrT = ctex(1024, 180, (x, w, h) => { x.fillStyle = '#6b4423'; x.fillRect(0, 0, w, h); for (let i = 0; i < 10; i++) { x.fillStyle = '#76502c'; x.fillRect(i * w / 10 + 10, 18, w / 10 - 20, h - 36); x.strokeStyle = 'rgba(25,12,4,.6)'; x.lineWidth = 5; x.strokeRect(i * w / 10 + 10, 18, w / 10 - 20, h - 36); } });
  const counter = mesh(G('ctr', () => new T.BoxGeometry(6.4, 1.04, .62)), [M('#5a3519'), M('#5a3519'), M('#5a3519'), M('#5a3519'), M('#ffffff', {map: ctrT}), M('#5a3519')], room, 0, .52, -2.3, OUT);
  const ctop = mesh(G('ctop', () => new T.BoxGeometry(6.6, .07, .76)), M('#b07a46', {roughness: .45}), room, 0, 1.075, -2.27, OUT);
  const rail = mesh(G('rail', () => new T.CylinderGeometry(.025, .025, 6.3, 10)), M('#d4a64a', {metalness: .7, roughness: .3}), room, 0, .2, -1.9, OUTs); rail.rotation.z = Math.PI / 2;
  const tap = new T.Group(); tap.position.set(0, 1.11, -2.3); room.add(tap);
  mesh(G('tapb', () => new T.CylinderGeometry(.055, .07, .42, 14)), M('#dfe4ea', {metalness: .8, roughness: .25}), tap, 0, .21, 0, OUTs);
  mesh(G('tapt', () => new T.BoxGeometry(.5, .06, .09)), M('#dfe4ea', {metalness: .8, roughness: .25}), tap, 0, .42, 0, OUTs);
  [['#e8453c', -.17], ['#ffd23f', 0], ['#2f73b8', .17]].forEach(([c, x]) => { mesh(G('tapn', () => new T.CylinderGeometry(.012, .012, .1, 8)), M('#9aa2ad', {metalness: .8}), tap, x, .36, .06); mesh(G('taph', () => new T.CylinderGeometry(.02, .016, .15, 10)), M(c), tap, x, .52, 0, OUTs); });
  mesh(G('drip', () => new T.BoxGeometry(.55, .02, .16)), M('#9aa2ad', {metalness: .6, roughness: .4}), tap, 0, .01, .12);
  // -- deux tables rondes et leurs chaises
  const blockers = [counter, ctop];
  for (const [tx, tz, chs] of [[-2.6, 2.15, [0, 2.1, 4.2]], [2.6, 2.15, [1, 3.1, 5.2]]]) {
    const tb = new T.Group(); tb.position.set(tx, 0, tz); room.add(tb);
    blockers.push(mesh(G('tbt', () => new T.CylinderGeometry(.5, .5, .05, 24)), M('#8a5a32', {roughness: .5}), tb, 0, .76, 0, OUT));
    mesh(G('tbs', () => new T.CylinderGeometry(.04, .04, .74, 10)), M('#2c2a3a'), tb, 0, .38, 0, OUTs);
    mesh(G('tbf', () => new T.CylinderGeometry(.26, .29, .03, 18)), M('#2c2a3a'), tb, 0, .015, 0);
    blob(tb, 0, 0, .6);
    for (const a of chs) { const ch = new T.Group(); ch.position.set(Math.sin(a) * .78, 0, Math.cos(a) * .78); ch.rotation.y = a + Math.PI; tb.add(ch);
      mesh(G('chs', () => new T.BoxGeometry(.4, .05, .4)), M('#a3303b'), ch, 0, .46, 0, OUTs);
      mesh(G('chb', () => new T.BoxGeometry(.4, .42, .04)), M('#7a4a26'), ch, 0, .7, -.19, OUTs);
      for (const [lx, lz] of [[-.17, -.17], [.17, -.17], [-.17, .17], [.17, .17]]) mesh(G('chl', () => new T.CylinderGeometry(.018, .018, .45, 6)), M('#2c2a3a'), ch, lx, .225, lz); }
  }
  // -- les suspensions (et leur lumière)
  sc.add(new T.HemisphereLight(0xfff1dc, 0x6a4428, 1.25));
  const dl = new T.DirectionalLight(0xfff2de, 1.5); dl.position.set(2.5, 6, 7); sc.add(dl);
  for (const [lx, lz, on] of [[-2, -2.3, 1], [0, -2.3, 1], [2, -2.3, 1], [-2.6, 2.15, 0], [2.6, 2.15, 0]]) {
    mesh(G('cord', () => new T.CylinderGeometry(.006, .006, .5, 4)), M('#1c1b3a'), room, lx, 2.95, lz);
    mesh(G('shade', () => new T.CylinderGeometry(.07, .22, .2, 18, 1, true)), M('#2f6b3a', {side: T.DoubleSide}), room, lx, 2.62, lz, OUTs);
    mesh(G('bulb', () => new T.SphereGeometry(.06, 12, 8)), new T.MeshBasicMaterial({color: '#fff3c0'}), room, lx, 2.53, lz);
    if (on) { const p = new T.PointLight(0xffd49a, 5, 6, 1.6); p.position.set(lx, 2.45, lz); sc.add(p); }
  }
  { const d = new T.PointLight(0xf4f8ff, 6, 9, 1.4); d.position.set(0, 2.2, 2.9); sc.add(d); }   // le jour qui entre par la vitrine
  // -- les objets du Maury (une forme par sorte et par variante, partagée)
  const glass = (c, o = {}) => M(c, Object.assign({roughness: .18, metalness: .05}, o));
  function build(k, v, ghost) {
    const outer = new T.Group(), inner = new T.Group(); outer.add(inner); const ol = ghost ? null : (k <= 1 ? OUTs : OUT), gm = ghost;
    const m = (geo, mat, x, y, z, o = ol) => mesh(geo, gm || mat, inner, x, y, z, o);
    if (k === 0) {                                                // la pinte
      const half = v % 3 === 2, dark = v % 3 === 1, bh = half ? .07 : .13;
      m(G('pgl', () => new T.CylinderGeometry(.043, .034, .16, 16, 1, true)), glass('#ffffff', {transparent: true, opacity: .28, side: T.DoubleSide}), 0, .08, 0, null);
      const b = m(G('pb' + bh, () => new T.CylinderGeometry(.04 - (.13 - bh) * .03, .032, bh, 16)), M(dark ? '#5a2a0e' : '#f2b330', {roughness: .3}), 0, bh / 2 + .004, 0);
      m(G('pf' + bh, () => new T.CylinderGeometry(.041 - (.13 - bh) * .03, .04 - (.13 - bh) * .03, .028, 16)), M('#fffaf0', {roughness: .8}), 0, bh + .016, 0, null);
    } else if (k === 1) {                                         // la bouteille
      const C = ['#2f6b3a', '#9a5418', '#cfe6ea', '#c0303a', '#2f73b8'][v % 5];
      m(G('bot', () => new T.LatheGeometry([[0, 0], [.038, 0], [.04, .012], [.04, .18], [.03, .225], [.014, .25], [.014, .305], [0, .305]].map(p => new T.Vector2(p[0], p[1])), 14)), glass(C, v % 5 === 2 ? {transparent: true, opacity: .7} : {}), 0, 0, 0);
      m(G('lab', () => new T.CylinderGeometry(.0405, .0405, .07, 14, 1, true)), M('#f4ecd8'), 0, .1, 0, null);
      m(G('cap', () => new T.CylinderGeometry(.016, .016, .022, 10)), M(v % 2 ? '#d4a64a' : '#e8453c', {metalness: .4}), 0, .315, 0, null);
    } else if (k === 2) {                                         // le tabouret
      const chrome = M('#e2e6ec', {metalness: .8, roughness: .22});
      m(G('stb', () => new T.CylinderGeometry(.2, .23, .03, 20)), chrome, 0, .015, 0);
      m(G('sts', () => new T.CylinderGeometry(.03, .03, .68, 10)), chrome, 0, .37, 0);
      const ring = m(G('str', () => new T.TorusGeometry(.15, .013, 6, 24)), chrome, 0, .28, 0); ring.rotation.x = Math.PI / 2;
      m(G('stt', () => new T.CylinderGeometry(.2, .18, .09, 22)), M(v % 2 ? '#2c2a3a' : '#a3303b', {roughness: .45}), 0, .75, 0);
      if (!ghost) blob(inner, 0, 0, .3);
    } else if (k === 3) {                                         // le fût
      m(G('keg', () => new T.LatheGeometry([[0, 0], [.19, 0], [.205, .03], [.218, .3], [.205, .57], [.19, .6], [0, .6]].map(p => new T.Vector2(p[0], p[1])), 22)), M('#c9d0d8', {metalness: .65, roughness: .3}), 0, 0, 0);
      for (const y of [.15, .45]) { const r = m(G('kr', () => new T.TorusGeometry(.216, .014, 6, 26)), M(v % 2 ? '#2f73b8' : '#6b7480', {metalness: .3}), 0, y, 0, null); r.rotation.x = Math.PI / 2; }
      m(G('kt', () => new T.CylinderGeometry(.05, .05, .06, 12)), M(v % 2 ? '#e8453c' : '#2c2a3a'), 0, .63, 0);
      if (!ghost) blob(inner, 0, 0, .32);
    } else if (k === 4) {                                         // la plante
      m(G('pot', () => new T.CylinderGeometry(.17, .13, .3, 18)), M('#c8643a'), 0, .15, 0);
      m(G('rim', () => new T.CylinderGeometry(.185, .185, .05, 18)), M('#d9774a'), 0, .3, 0);
      const lv = v % 2 ? ['#3f8f4a', '#5ab055'] : ['#4c9a3f', '#78bf4f'];
      for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, tall = v % 2, L2 = tall ? .32 + (i % 3) * .06 : .2 + (i % 2) * .05, lf = m(G('leaf' + tall + (i % 3), () => new T.SphereGeometry(1, 10, 8)), M(lv[i % 2], {roughness: .6}), Math.sin(a) * .05, .32 + L2 * .85, Math.cos(a) * .05);
        lf.scale.set(tall ? .04 : .07, L2, .018); lf.rotation.set(Math.cos(a) * (tall ? .18 : .7), a, 0); lf.rotation.order = 'YXZ'; lf.rotation.y = a; lf.rotation.x = tall ? .18 : .7; }
      if (!ghost) blob(inner, 0, 0, .3);
    } else {                                                      // le cadre (son tableau peint)
      const pic = FRT[v % 4] || (FRT[v % 4] = ctex(240, 200, (x, w, h) => { x.save(); x.scale(w / 52, h / 44); x.translate(26, 22); chProp(x, 5, 0, 0, v % 4); x.restore(); }));
      m(G('frb', () => new T.BoxGeometry(.62, .5, .035)), M(v % 2 ? '#c9a14a' : '#6b4423'), 0, 0, 0);
      m(G('frp', () => new T.PlaneGeometry(.62, .5)), gm ? gm : M('#ffffff', {map: pic}), 0, 0, .019, null);
    }
    return {outer, inner};
  }
  const FRT = {};
  const props = CH_P3.map(([x, y, z, ry], i) => { const o = build(CH_SPOTS[i][0], L.vr[i]); o.outer.position.set(x, y, z); o.outer.rotation.y = ry; o.outer.visible = false; sc.add(o.outer); return o; });
  const ghostM = keep(new T.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: .45, depthWrite: false}));
  const ghosts = {};
  const ghost = i => { if (ghosts[i]) return ghosts[i]; const [x, y, z, ry] = CH_P3[i], o = build(CH_SPOTS[i][0], L.vr[i], ghostM); o.outer.position.set(x, y, z); o.outer.rotation.y = ry; sc.add(o.outer); return (ghosts[i] = o); };
  const markT = ctex(96, 96, (x, w) => { x.lineCap = 'round'; for (const [c, lw] of [['#1c1b3a', 20], ['#e8453c', 12]]) { x.strokeStyle = c; x.lineWidth = lw; x.beginPath(); x.moveTo(20, 20); x.lineTo(76, 76); x.moveTo(76, 20); x.lineTo(20, 76); x.stroke(); } });
  const marks = [], markOf = n => { while (marks.length <= n) { const s = new T.Sprite(keep(new T.SpriteMaterial({map: markT, depthTest: false, transparent: true}))); s.renderOrder = 5; sc.add(s); marks.push(s); } return marks[n]; };
  const faceS = {}, face = n => { if (faceS[n]) return faceS[n]; const t = ctex(256, 256, (x, w) => dsPortrait(x, n, w / 2, w / 2, w * .4)); const s = new T.Sprite(keep(new T.SpriteMaterial({map: t, depthTest: false, transparent: true}))); s.renderOrder = 6; sc.add(s); return (faceS[n] = s); };
  return {T, sc, cam, props, ghost, ghosts, ghostM, marks, markOf, face, faceS, blockers, OUT, OUTs, OUTg, ray: new T.Raycaster(),
    dispose() { for (const o of bin) { try { o.dispose(); } catch (e) { /* rien */ } } }};
}
function ch3Cam(V, yaw, pitch, W, H) {                          // la tête du joueur, à l'entrée du café
  const c = V.cam, cp = Math.cos(pitch - .1); c.position.set(CC_EYE[0], CC_EYE[1], CC_EYE[2]);
  c.fov = W > H ? 52 : 64; c.aspect = W / H; c.updateProjectionMatrix();
  c.lookAt(c.position.x + Math.sin(yaw) * cp, c.position.y + Math.sin(pitch - .1), c.position.z - Math.cos(yaw) * cp); c.updateMatrixWorld();
}
function ch3Aim(cands, yaw) {                                     // le regard vers la place la plus proche de là où on regarde
  let best = null, bd = 1e9;
  for (const i of cands) { const [x, y, z] = CH_P3[i], c = CH_3C[CH_SPOTS[i][0]][0], yw = Math.atan2(x - CC_EYE[0], -(z - CC_EYE[2])), d = Math.abs(yw - yaw); if (d < bd) { bd = d; best = [Math.max(-CC_YAW, Math.min(CC_YAW, yw)), Math.max(CC_PMIN, Math.min(CC_PMAX, Math.atan2(y + c - CC_EYE[1], Math.hypot(x - CC_EYE[0], z - CC_EYE[2])) + .1))]; } }
  return best;
}
function ch3Center(V, i) { const [x, y, z] = CH_P3[i], k = CH_SPOTS[i][0]; return new V.T.Vector3(x, y + CH_3C[k][0], z); }
function ch3Screen(V, i, W, H) {                                // où est l'objet sur l'écran (et sa taille)
  const c = ch3Center(V, i), d = c.distanceTo(V.cam.position), p = c.clone().project(V.cam);
  if (p.z > 1 || p.z < -1) return null;
  return {x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H, r: CH_3C[CH_SPOTS[i][0]][1] / (d * Math.tan(V.cam.fov * Math.PI / 360)) * H / 2, d, c};
}
function ch3Pick(V, x, y, W, H, cands, tol) {                   // l'objet visé par le doigt (le plus proche, pas caché par le comptoir ou une table)
  let best = -1, bs = 1e9;
  for (const i of cands) { const s = ch3Screen(V, i, W, H); if (!s) continue; const d = Math.hypot(x - s.x, y - s.y), lim = s.r + tol; if (d > lim) continue; const score = d / lim + s.d * .02;
    if (score >= bs) continue;
    V.ray.set(V.cam.position, s.c.clone().sub(V.cam.position).normalize()); const hit = V.ray.intersectObjects(V.blockers, false)[0];
    if (hit && hit.distance < s.d - CH_3C[CH_SPOTS[i][0]][1] * 1.2) continue;
    best = i; bs = score; }
  return best;
}

function cacheScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, L, BG = null, BGk = '', sc = 1, ox = 0, oy = 0, auto = null, hidBot = false, K3, V3 = null;
  const L0 = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  const hid = chHid(cfg, q), role = cfg.hid && q && q.n === cfg.hid ? 'hide' : 'seek';
  const X = x => ox + x * sc, Y = y => oy + y * sc, DX = x => (x - ox) / sc, DY = y => (y - oy) / sc;
  const phase = t => t < CH_A0 ? 'intro' : t < CH_A1 ? 'look' : t < S.b0 ? 'dark' : t < CH_B1 ? 'seek' : 'end';
  // le caché : un bot de la partie, ou personne (arcade) → la graine ; un joueur en ligne → ce que son téléphone publie
  function hiderIsHuman() { const CTX = (typeof MG_CTX !== 'undefined' && MG_CTX) || window.__thumbCtx; if (!cfg.hid || !CTX) return false; const e = CTX.list.find(x => !x.rec && x.q && x.q.n === cfg.hid); return !!(e && !e.q.bot); }
  function resolve(t) {                                         // où est le caché ? (une fois trouvé, ça ne change plus)
    if (S.res) return S.res;
    if (role === 'hide') { if (S.lock && S.spot >= 0) S.res = {spot: S.spot}; return S.res; }
    if (!hidBot) {
      const Lv = typeof LIVE !== 'undefined' && LIVE[hid], gk = (typeof MG_CTX !== 'undefined' && MG_CTX && MG_CTX.gk) || 0;
      if (Lv && Lv.s && (!gk || Lv.k === gk)) { const a = Lv.s.split(',').map(Number); if (a[1] === 1 && a[3] === 1 && a[2] >= 0 && CH_SPOTS[a[2]] && !L.occ.has(a[2])) { S.res = {spot: a[2]}; S.resT = t; return S.res; } }
      if (t < CH_B0 + CH_WAIT) return null;                     // on lui laisse un peu de temps (le réseau)
    }
    S.res = {spot: auto.spot}; S.resT = t; return S.res;
  }
  function hiderWobble(t) {                                     // un coup de sifflet : l'objet bouge un peu
    let wt = -9;
    if (role === 'hide') wt = S.whT;
    else if (hidBot) { for (const w of auto.wh) if (w <= t) wt = w; }
    else { const Lv = typeof LIVE !== 'undefined' && LIVE[hid]; if (Lv && Lv.s) { const a = Lv.s.split(',').map(Number); if (a[1] === 1 && a[4] > S.seenWh) { S.seenWh = a[4]; S.wobT = t; if (!this_.mode && !this_._ghost) L0.snd('whistle'); } } wt = S.wobT; }
    if (role !== 'hide' && hidBot && wt > S.lastWob) { S.lastWob = wt; if (!this_.mode && !this_._ghost && phase(t) === 'seek') L0.snd('whistle'); }
    const k = t - wt; return k >= 0 && k < .7 ? Math.sin(k * 34) * .13 * (1 - k / .7) : 0;
  }
  function rivalState(R) {                                      // [role (1 : caché), trouvé, essais ratés, fini, dernier essai (place), son heure]
    if (R.sc) { const s = R.sc.state(); return [s.role === 'hide' ? 1 : 0, s.found, s.miss, s.found || s.out ? 1 : 0, s.lastTap, s.lastTapT]; }
    if (R.a) { const a = R.a; return a[1] === 1 ? [1, 0, 0, 1, -1, -9] : [0, a[2], a[4], a[2] || a[7] ? 1 : 0, a[5], a[6]]; }
    return [0, 0, 0, 0, -1, -9];
  }
  function at(i) {                                              // où est la place i sur l'écran (centre, haut)
    if (S.three && V3) { const sp = ch3Screen(V3, i, W, H); if (sp) return [sp.x, sp.y, sp.y - Math.max(18, sp.r)]; }
    const b = chBox(i); return [X(b[0] + b[2] / 2), Y(b[1] + b[3] / 2), Y(b[1])];
  }
  function tap(t, i) {                                          // un essai sur la place i (un objet de la salle, ou le caché)
    const R0 = resolve(t);
    S.lastTap = i; S.lastTapT = Math.round(t * 1000) / 1000; this_.urgent = true;
    if (R0 && i === R0.spot) { S.found = 1; S.foundT = plan && this_.mode === 'ai' ? plan.tf : Math.round(t * 1000) / 1000;
      if (!this_._ghost && !this_.mode) { L0.snd('fanfare'); L0.vib(60); const [px, py] = at(i); fx.puff(px, py, 10, 'rgba(255,248,230,.95)', 10 * sc); fx.burst(px, py, 26, {kind: 'star', cols: [DS.gold, '#ffffff', mcol], sp: 240}); ban.show('Trouvé !', DS.gold, `${hid} était déguisé en ${CH_T[CH_SPOTS[i][0]].nm.toLowerCase()} · +${value(t)}`, 1.6); }
      return; }
    S.miss++; S.marks.push({i, t});
    if (S.miss >= CH_LIVES) S.out = 1;
    if (!this_._ghost && !this_.mode) { L0.snd('buzz'); L0.vib(90); const [px, , pt] = at(i); popTxt(px, pt - 8, S.out ? 'Plus d’essais !' : 'Raté !', DS.bad); if (S.out) ban.show('Plus d’essais…', DS.bad, `${hid} reste caché`, 1.4); }
  }
  const value = t => role === 'hide' ? (this_ && this_.mode === 'ai' && plan && plan.hv !== undefined ? plan.hv : 2000 + S.wh * CH_WH) : S.found ? 100 + Math.round((CH_B1 - S.foundT) * CH_PTS) : 0;
  // les boutons du bas (le caché) : les six déguisements, puis le sifflet
  const trayBtn = i => [8 + i * 57.5, 542, 53, 52];
  const whBtn = () => [105, 546, 150, 44];
  return {
    dur: CH_END, hint: role === 'hide' ? 'Choisis ton déguisement en bas, puis ta place dans la salle' : 'Retiens le décor… puis touche l’objet qui n’était pas là !', skin: 'ds',
    bar: t => { const p = S ? phase(t) : 'intro'; return p === 'look' ? 1 - (t - CH_A0) / (CH_A1 - CH_A0) : p === 'seek' ? 1 - (t - S.b0) / (CH_B1 - S.b0) : p === 'end' ? 0 : 1; },
    init(w, h) {
      W = w; H = h; this_ = this; L = chLayout(cfg.seed); auto = chAuto(cfg.seed);
      sc = Math.min(W / CH_RW, H / CH_RH); ox = (W - CH_RW * sc) / 2; oy = (H - CH_RH * sc) / 2;
      S = {role, yaw: 0, pitch: 0, pd: null, three: false, k: -1, spot: -1, lock: 0, wh: 0, whT: -9, found: 0, foundT: 0, miss: 0, out: 0, marks: [], lastTap: -1, lastTapT: -9, res: null, resT: 0, b0: CH_B0, seenWh: 0, wobT: -9, lastWob: -9, said: {}, rv: {}};
      fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0;
      rivals = mpRivals(this, q, cacheScene, cfg, W, H, 7);
      hidBot = !cfg.hid || !hiderIsHuman();
      dsFonts();
    },
    down(x, y, t) {
      if (this.mode || !S) return; const p = phase(t), dx = DX(x), dy = DY(y);
      if (role === 'hide') {
        if (p === 'look') for (let i = 0; i < CH_T.length; i++) if (chIn(trayBtn(i), dx, dy)) { if (S.k !== i) { S.k = i; S.spot = -1; L0.snd('tok'); if (S.three) S.aim = ch3Aim(chFree(L, i), S.yaw); } return; }   // (3D) la tête se tourne vers une place libre
        if (p === 'seek' && chIn(whBtn(), dx, dy)) { if (S.wh < CH_WHMAX && t - S.whT >= CH_WHCD) { S.wh++; S.whT = Math.round(t * 1000) / 1000; this.urgent = true; L0.snd('whistle'); popTxt(x, y - 30, `+${CH_WH}`, DS.gold); } return; }
      }
      if (S.three) { if (p !== 'dark') S.pd = {x, y, yaw: S.yaw, pitch: S.pitch, mv: 0}; return; }
      this.choose(x, y, t);
    },
    move(x, y) {
      if (this.mode || !S || !S.pd) return; const pd = S.pd;
      if (!pd.mv && Math.hypot(x - pd.x, y - pd.y) > 9) pd.mv = 1;
      if (pd.mv) { S.aim = null; S.yaw = Math.max(-CC_YAW, Math.min(CC_YAW, pd.yaw - (x - pd.x) / W * 2.2)); S.pitch = Math.max(CC_PMIN, Math.min(CC_PMAX, pd.pitch + (y - pd.y) / H * 1.3)); }
    },
    up(x, y, t) { if (this.mode || !S || !S.pd) return; const pd = S.pd; S.pd = null; if (!pd.mv) this.choose(pd.x, pd.y, t === undefined ? S.now || 0 : t); },
    choose(x, y, t) {                                             // un objet touché (ou, pour le caché, une place)
      const p = phase(t), dx = DX(x), dy = DY(y), d3 = S.three && V3;
      if (role === 'hide') {
        if (p !== 'look' || S.k < 0) return; let best = -1;
        if (d3) best = ch3Pick(V3, x, y, W, H, chFree(L, S.k), 26);
        else { let bd = 1e9; for (const i of chFree(L, S.k)) { const b = chBox(i), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, d = Math.hypot(dx - cx, dy - cy); if ((chIn(b, dx, dy) || d < 26) && d < bd) { bd = d; best = i; } } }
        if (best >= 0) { S.spot = best; L0.snd('pop'); this.urgent = true; }
        return;
      }
      if (p !== 'seek' || S.found || S.out) return;
      const R0 = resolve(t); if (!R0) return;
      let best = -1;
      if (d3) best = ch3Pick(V3, x, y, W, H, [...L.occ, R0.spot], 12);
      else { let bd = 1e9; for (const i of [...L.occ, R0.spot]) { const b = chBox(i); if (!chIn(b, dx, dy)) continue; const d = Math.hypot(dx - b[0] - b[2] / 2, (dy - b[1] - b[3] / 2) * .7); if (d < bd) { bd = d; best = i; } } }   // l'objet le plus proche du doigt
      if (best === R0.spot) { tap(t, best); return; }
      if (best >= 0) { if (S.marks.some(m => m.i === best)) { popTxt(x, y - 20, 'Déjà essayé', '#fff'); return; } tap(t, best); }
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L0.quiet = !!this.mode; S.now = t;
      if (S.aim && !this.mode) { const k = Math.min(1, dt * 7); S.yaw += (S.aim[0] - S.yaw) * k; S.pitch += (S.aim[1] - S.pitch) * k; if (Math.abs(S.aim[0] - S.yaw) < .01 && Math.abs(S.aim[1] - S.pitch) < .01) S.aim = null; }
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') { if (role !== 'hide' && t >= CH_A1) resolve(t); return; }
      const p = phase(t);
      if (role === 'hide') {
        if (t >= CH_A1 && !S.lock) {                            // la lumière s'éteint : son choix est fait (sinon on choisit pour lui)
          if (S.k < 0) S.k = auto.k; if (S.spot < 0 || CH_SPOTS[S.spot][0] !== S.k) { const fr = chFree(L, S.k); S.spot = fr.includes(auto.spot) ? auto.spot : fr[0]; }
          S.lock = 1; S.res = {spot: S.spot}; this.urgent = true;
          if (!this.mode && !this._ghost) L0.snd('thump');
        }
        if (this.mode === 'ai' && plan && plan.hv !== undefined && t >= CH_B0) { while (S.wh < auto.wh.length && auto.wh[S.wh] <= t) { S.whT = auto.wh[S.wh]; S.wh++; } }
        if (this.mode === 'ai' && t < CH_A1) { S.k = auto.k; if (t > CH_A0 + 3) S.spot = auto.spot; }
      } else {
        if (t >= CH_A1 && !S.res) { if (resolve(t)) S.b0 = Math.max(CH_B0, S.resT); else S.b0 = Math.max(CH_B0, t + dt + .01); }   // la lumière revient quand on sait où il est
        if (this.mode === 'ai' && plan && !S.found && !S.out) { while (plan.ev.length && plan.ev[0].t <= t) { const e = plan.ev.shift(); if (e.find) { const R0 = resolve(t); S.lastTap = R0 ? R0.spot : -1; S.lastTapT = e.t; S.found = 1; S.foundT = plan.tf; } else { S.miss++; S.marks.push({i: e.i, t: e.t}); S.lastTap = e.i; S.lastTapT = e.t; if (S.miss >= CH_LIVES) S.out = 1; } } }
      }
      if (!this.mode && !this._ghost) {                         // les annonces : le début, la fouille, les autres qui trouvent
        if (p === 'look' && !S.said.look) { S.said.look = 1; ban.show(role === 'hide' ? 'À toi de te cacher !' : `${hid} va se cacher…`, DS.gold, role === 'hide' ? 'choisis ton déguisement en bas' : 'retiens bien le décor !', 1.6); L0.snd('ding'); }
        if (p === 'dark' && role !== 'hide' && !S.said.dark) { S.said.dark = 1; L0.snd('thump'); }
        if (p === 'seek' && !S.said.seek) { S.said.seek = 1; if (role !== 'hide') { ban.show(`Trouve ${hid} !`, DS.good, 'touche l’objet qui n’était pas là · 3 essais', 1.5); L0.snd('whistle'); } else ban.show('Ils te cherchent !', DS.bad, 'siffle pour gagner des points… mais tu bouges !', 1.6); }
        if (p === 'end' && !S.said.end) { S.said.end = 1; if (role !== 'hide' && !S.found) { ban.show('Le voilà !', DS.ink, `${hid} était là`, 1.6); L0.snd('quizKo'); } else if (role === 'hide') { const n = rivals.filter(R => !R.rec && rivalState(R)[1]).length; ban.show(n ? `Trouvé par ${n} pote${n > 1 ? 's' : ''}` : 'Personne ne t’a trouvé !', n ? '#fff' : DS.gold, null, 1.6); L0.snd(n ? 'ding' : 'fanfare'); } }
        for (const R of rivals) { if (R.rec) continue; const st = rivalState(R); if (st[0] || !st[1] || S.rv[R.n]) continue; S.rv[R.n] = 1; if (phase(t) === 'seek') { ban.show(role === 'hide' ? `${R.nm} t’a trouvé !` : `${R.nm} a trouvé !`, role === 'hide' ? DS.bad : '#fff', null, 1.1); L0.snd(role === 'hide' ? 'buzz' : 'tok'); } }
      }
      // la fin : tout le monde a fini de chercher (ou le temps est écoulé)
      const seekers = rivals.filter(R => !R.rec && !rivalState(R)[0]), allDone = seekers.every(R => rivalState(R)[3]);
      if (role === 'hide') { if (p === 'seek' && seekers.length && allDone) { if (!S.doneT) S.doneT = t; if (t - S.doneT > 2) this.over = true; } }
      else if ((S.found || S.out) && p === 'seek') { if (!S.doneT) S.doneT = t; if (allDone && t - S.doneT > 1.6) this.over = true; }
      if (t >= CH_END) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, p = phase(t), k = dsK(g), bk = W + 'x' + H + '@' + k + (dsFonts() ? 'f' : '');
      const R0 = S.res, showHider = role === 'hide' ? S.spot >= 0 : (p === 'seek' || p === 'end') && R0, hs = role === 'hide' ? S.spot : R0 ? R0.spot : -1, wob = showHider ? hiderWobble(t) : 0;
      const revealed = (p === 'end' || (role !== 'hide' && S.found));
      if (K3 === undefined) K3 = /[?&]no3d\b/.test(location.search) ? false : ch3Kit() || false;
      let three = false;
      if (K3) {
        try {
          if (!V3 || V3.dead) { V3 = ch3View(K3, L, cfg.seed); const lv = K3.chLive || (K3.chLive = []); lv.push(V3); while (lv.length > 5) { const o = lv.shift(); o.dead = true; o.dispose(); } }
          this.draw3(t, {showHider, hs, wob, revealed, clean, p});
          gf3Out(K3, V3, g, W, H); three = true; S.three = true;
        } catch (e) { console.warn('cache-cache 3D', e); K3 = false; V3 = null; S.three = false; }
      }
      if (!three) {
      if (BGk !== bk) { BGk = bk; BG = document.createElement('canvas'); BG.width = Math.ceil(W * k); BG.height = Math.ceil(H * k); const bg = BG.getContext('2d'); bg.scale(k, k); bg.save(); bg.translate(ox, oy); bg.scale(sc, sc); chRoom(bg); bg.restore(); }
      g.drawImage(BG, 0, 0, W, H);
      // les objets, du fond vers l'avant (le caché parmi eux, dessiné exactement pareil)
      g.save(); g.translate(ox, oy); g.scale(sc, sc);
      const list = [...L.occ]; if (showHider && hs >= 0 && !list.includes(hs)) list.push(hs);
      list.sort((a, b) => CH_SPOTS[a][2] - CH_SPOTS[b][2] || CH_SPOTS[a][1] - CH_SPOTS[b][1]);
      for (const i of list) {
        const [kk, x, y] = CH_SPOTS[i], isH = i === hs && showHider;
        if (isH && revealed && role !== 'hide') continue;       // trouvé : le pote apparaît à sa place (plus bas)
        if (isH && wob) { const T = CH_T[kk], py = T.a === 'c' ? y : y - 2; g.save(); g.translate(x, py); g.rotate(wob); g.translate(-x, -py); chProp(g, kk, x, y, L.vr[i]); g.restore(); }
        else chProp(g, kk, x, y, L.vr[i]);
        if (isH && role === 'hide' && !clean) { const b = chBox(i), pu = .6 + Math.sin(t * 6) * .4; g.strokeStyle = hexA('#ffd23f', .5 + pu * .5); g.lineWidth = 3; g.setLineDash([6, 4]); g.strokeRect(b[0] - 2, b[1] - 2, b[2] + 4, b[3] + 4); g.setLineDash([]); }
      }
      // le caché : les places libres (en pointillés) pour son déguisement
      if (role === 'hide' && p === 'look' && S.k >= 0 && !clean) for (const i of chFree(L, S.k)) { if (i === S.spot) continue; const b = chBox(i), pu = .5 + Math.sin(t * 5 + i) * .5; g.fillStyle = `rgba(255,255,255,${.12 + pu * .12})`; g.fillRect(b[0], b[1], b[2], b[3]); g.strokeStyle = '#ffffff'; g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeRect(b[0], b[1], b[2], b[3]); g.setLineDash([]); }
      // mes essais ratés (une croix sur l'objet), et ceux des autres (une croix à leur couleur, un instant)
      const cross = (i, col, a, s0) => { const b = chBox(i), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, s = s0; g.save(); g.globalAlpha = a; g.lineCap = 'round'; for (const [c, w] of [[ink, 7], [col, 4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx - s, cy - s); g.lineTo(cx + s, cy + s); g.moveTo(cx + s, cy - s); g.lineTo(cx - s, cy + s); g.stroke(); } g.restore(); };
      if (!clean) {
        for (const m of S.marks) cross(m.i, DS.bad, 1, 7 + Math.max(0, .25 - (t - m.t)) * 20);
        if (p === 'seek' || p === 'end') for (const R of rivals) { if (R.rec) continue; const st = rivalState(R); if (st[0] || st[4] < 0 || st[1] && !revealed) continue; const age = t - st[5]; if (age >= 0 && age < 2.2 && st[4] !== hs) cross(st[4], R.col, 1 - age / 2.2, 6); }
      }
      // trouvé (ou la fin) : le pote apparaît à sa place
      if (showHider && hs >= 0 && revealed && role !== 'hide') { const b = chBox(hs), cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, r = Math.max(16, Math.min(26, b[3] * .45)), k2 = Math.min(1, (t - (S.found ? S.foundT : CH_B1)) / .3);
        g.save(); g.translate(cx, cy); g.scale(.4 + .6 * easeOut(Math.max(0, k2)), .4 + .6 * easeOut(Math.max(0, k2))); dsPortrait(g, hid, 0, 0, r, {col: (PERSO[hid] && PERSO[hid].c) || DS.paper}); g.restore();
        if (!clean) dsPill(g, cx, b[1] - 12, 18, `Coucou ! (${CH_T[CH_SPOTS[hs][0]].nm.toLowerCase()})`, {fill: DS.gold}); }
      g.restore();
      } else if (showHider && hs >= 0 && revealed && role !== 'hide' && !clean) {   // (3D) l'étiquette au-dessus du pote trouvé
        const sp = ch3Screen(V3, hs, W, H); if (sp) dsPill(g, sp.x, sp.y - Math.max(30, sp.r * 1.3) - 16, H * .03, `Coucou ! (${CH_T[CH_SPOTS[hs][0]].nm.toLowerCase()})`, {fill: DS.gold});
      }
      // le noir : les lumières s'éteignent pendant qu'il se cache
      if (p === 'dark' || (p === 'look' && t > CH_A1 - .4) || (p === 'seek' && t - S.b0 < .5)) {
        const a = p === 'dark' ? Math.min(1, (t - CH_A1) / .35) : p === 'look' ? (t - (CH_A1 - .4)) / .4 * .3 : 1 - (t - S.b0) / .5;
        g.fillStyle = `rgba(8,6,18,${(role === 'hide' ? .55 : .96) * Math.max(0, Math.min(1, a))})`; g.fillRect(0, 0, W, H);
        if (p === 'dark' && !clean) { dsText(g, role === 'hide' ? 'Chut… ne bouge plus !' : 'Les lumières s’éteignent…', W / 2, H * .42, W * .07, '#fff', {out: ink, ow: 5}); dsText(g, role === 'hide' ? 'ils vont te chercher' : t > CH_B0 + .2 ? `${hid} finit de se cacher…` : `${hid} se cache !`, W / 2, H * .5, W * .045, '#ffd23f', {f: DS.body, w: 900}); }
      }
      if (clean) { fx.draw(g); return; }
      // en haut : qui se cache, la phase, mes essais
      const hy = H * .035;
      if (p === 'look' || p === 'intro') dsPill(g, W * .04, hy, H * .042, role === 'hide' ? (S.k < 0 ? '1. Choisis ton déguisement en bas' : S.spot < 0 ? (S.three ? '2. Touche une place blanche' : '2. Touche une place en pointillés') : 'Caché ! (tu peux encore changer)') : 'Retiens bien le décor !', {a: 'left', fill: role === 'hide' ? DS.gold : DS.paper});
      else if (p === 'seek' && role !== 'hide') dsPill(g, W * .04, hy, H * .042, S.found ? 'Trouvé !' : S.out ? 'Plus d’essais' : `Trouve ${hid} !`, {a: 'left', fill: S.found ? DS.gold : S.out ? DS.bad : DS.paper, col: S.out ? '#fff' : DS.ink});
      else if (p === 'seek') dsPill(g, W * .04, hy, H * .042, 'Ne bouge plus…', {a: 'left', fill: DS.paper});
      if (role !== 'hide' && (p === 'seek' || p === 'end')) for (let i = 0; i < CH_LIVES; i++) { const on = i < CH_LIVES - S.miss; mpHeart(g, W * (.92 - i * .075), hy, W * .06, on ? '#e8453c' : 'rgba(255,255,255,.35)'); }
      if (p === 'look') { const left = Math.max(0, Math.ceil(CH_A1 - t)); dsText(g, String(left), W * .9, hy + 1, H * .05, '#fff', {out: ink, ow: 5}); }
      if (three && !this.mode && (p === 'look' || p === 'seek') && !(role === 'hide' && p === 'look') && !(role === 'hide' && p === 'seek')) {   // (3D) tourner la tête
        const a = Math.abs(S.yaw) < .05 && t < CH_A0 + 6 ? 1 : .55, y0 = H * .955; g.globalAlpha = a; dsPill(g, W / 2, y0, H * .036, 'Glisse pour regarder partout · touche un objet', {fill: 'rgba(28,27,58,.78)', col: '#fff'}); g.globalAlpha = 1;
      }
      // les autres fouilleurs : leur photo, et s'ils ont trouvé
      { const others = rivals.filter(R => !R.rec && !rivalState(R)[0]); others.forEach((R, i) => { const st = rivalState(R), x = W * .06 + i * W * .085, y = H * .09; dsPortrait(g, R.nm, x, y, W * .03, {col: R.col}); if (st[1] || st[3]) { circ(g, x + W * .025, y + W * .022, W * .014 + 1.5, ink); circ(g, x + W * .025, y + W * .022, W * .014, st[1] ? DS.good : DS.bad); } }); }
      // en bas (le caché) : les déguisements, puis le sifflet
      if (role === 'hide' && !this.mode) {
        g.save(); g.translate(ox, oy); g.scale(sc, sc);
        if (p === 'look' || p === 'intro') {
          rr(g, 2, 536, CH_RW - 4, 62, 14, 'rgba(28,27,58,.78)', ink, 2);
          CH_T.forEach((T, i) => { const [bx, by, bw, bh] = trayBtn(i), on = S.k === i; rr(g, bx, by, bw, bh, 9, on ? DS.gold : '#f6f1e4', ink, 1.8);
            const s = Math.min(34 / T.w, 30 / T.h, 1), cy = T.a === 'c' ? by + 20 : by + 34; chProp(g, i, bx + bw / 2, cy, 0, s);
            dsText(g, T.nm, bx + bw / 2, by + bh - 7, 9.5, ink, {f: DS.body, w: 900, sh: false, mw: bw - 4}); });
        } else if (p === 'seek') {
          const [bx, by, bw, bh] = whBtn(), ok = S.wh < CH_WHMAX && t - S.whT >= CH_WHCD;
          rr(g, bx, by + 3, bw, bh, 12, ink); rr(g, bx, by, bw, bh, 12, ok ? '#22a447' : '#8d8a86', ink, 2);
          dsText(g, S.wh >= CH_WHMAX ? 'Plus de sifflet' : `Siffler · +${CH_WH} pts`, bx + bw / 2, by + bh / 2 - 4, 15, '#fff', {sh: 'rgba(0,0,0,.3)'});
          dsText(g, `${S.wh}/${CH_WHMAX} · ton objet bouge !`, bx + bw / 2, by + bh / 2 + 11, 9, 'rgba(255,255,255,.85)', {f: DS.body, w: 800, sh: false});
        }
        g.restore();
      }
      if (role === 'hide' && p === 'seek' && hs >= 0) { if (three) { const sp = ch3Screen(V3, hs, W, H); if (sp && sp.x > 0 && sp.x < W) mpToi(g, sp.x, sp.y - Math.max(26, sp.r * 1.2) - 10 - Math.sin(t * 5) * 3, W * .1, t); } else { const b = chBox(hs), ay = Y(b[1]) - 16 - Math.sin(t * 5) * 3; mpToi(g, X(b[0] + b[2] / 2), ay, W * .1, t); } }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .08); drawPops(g, dt);
    },
    draw3(t, o) {
      const V = V3, clean = o.clean, yaw = clean && !S.yaw ? -.08 : S.yaw, pitch = clean && !S.yaw ? -.04 : S.pitch; ch3Cam(V, yaw, pitch, W, H);
      if (V.hl !== undefined && V.hl !== (role === 'hide' ? o.hs : -1)) { V.props[V.hl].inner.traverse(m => { if (m.userData.ol) m.userData.ol.material = CH_SPOTS[V.hl][0] <= 1 ? V.OUTs : V.OUT; }); V.hl = undefined; }
      V.props.forEach((pr, i) => {
        const isH = i === o.hs && o.showHider; let vis = L.occ.has(i) || isH; if (isH && o.revealed && role !== 'hide') vis = false;
        pr.outer.visible = vis; pr.inner.rotation.z = isH ? o.wob : 0;
        if (isH && role === 'hide' && !clean && V.hl !== i) { pr.inner.traverse(m => { if (m.userData.ol) m.userData.ol.material = V.OUTg; }); V.hl = i; }
      });
      // le caché : les places libres pour son déguisement (des fantômes blancs)
      const want = role === 'hide' && o.p === 'look' && S.k >= 0 && !clean ? new Set(chFree(L, S.k).filter(i => i !== S.spot)) : new Set();
      for (const i of want) V.ghost(i).outer.visible = true;
      for (const i in V.ghosts) if (!want.has(+i)) V.ghosts[i].outer.visible = false;
      V.ghostM.opacity = .32 + .2 * Math.sin(t * 5);
      // les croix : mes essais ratés, et ceux des autres (un instant)
      let n = 0; const put = (i, a, sz) => { const s = V.markOf(n++), c = ch3Center(V, i), r = CH_3C[CH_SPOTS[i][0]][1]; s.position.copy(c); s.scale.set(r * sz, r * sz, 1); s.material.opacity = a; s.visible = true; };
      if (!clean) { for (const m of S.marks) put(m.i, 1, 1.5 + Math.max(0, .25 - (t - m.t)) * 3);
        if (o.p === 'seek' || o.p === 'end') for (const R of rivals) { if (R.rec) continue; const st = rivalState(R); if (st[0] || st[4] < 0 || st[1] && !o.revealed) continue; const age = t - st[5]; if (age >= 0 && age < 2.2 && st[4] !== o.hs) put(st[4], 1 - age / 2.2, 1.1); } }
      for (let i = n; i < V.marks.length; i++) V.marks[i].visible = false;
      // trouvé : le pote apparaît à sa place
      for (const k in V.faceS || {}) V.faceS[k].visible = false;
      if (o.showHider && o.hs >= 0 && o.revealed && role !== 'hide') { const f = V.face(hid), c = ch3Center(V, o.hs), k2 = easeOut(Math.max(0, Math.min(1, (t - (S.found ? S.foundT : CH_B1)) / .3))), sz = Math.max(.42, CH_3C[CH_SPOTS[o.hs][0]][1] * 2.2) * (.4 + .6 * k2); f.position.copy(c); f.scale.set(sz, sz, 1); f.visible = true; }
    },
    value,
    live: () => value(S.now || 0),
    scoreTxt: () => role === 'hide' ? `${ic('eye')} Caché · ${S.wh} coup${S.wh > 1 ? 's' : ''} de sifflet` : S.found ? `${ic('eye')} Trouvé · ${value(0)} pts` : `${ic('eye')} ${CH_LIVES - S.miss} essai${CH_LIVES - S.miss > 1 ? 's' : ''}`,
    endTxt: v => v >= 2000 ? 'Les points arrivent…' : v >= 100 ? `${v} points` : 'Pas trouvé…',
    snap: t => { const yw = Math.round(S.yaw * 100) / 100, pt = Math.round(S.pitch * 100) / 100; return role === 'hide' ? [t, 1, S.spot, S.lock, S.wh, S.whT, S.k, yw, pt] : [t, 0, S.found, S.foundT, S.miss, S.lastTap, S.lastTapT, S.out, yw, pt]; },
    apply(a) {
      if (a[1] === 1) { S.spot = a[2]; S.lock = a[3]; S.wh = a[4]; S.whT = a[5]; S.k = a[6]; if (a[7] !== undefined) { S.yaw = a[7]; S.pitch = a[8]; } if (S.lock && S.spot >= 0) S.res = {spot: S.spot}; return; }
      S.found = a[2]; S.foundT = a[3]; S.miss = a[4]; S.out = a[7]; if (a[8] !== undefined) { S.yaw = a[8]; S.pitch = a[9]; }
      if (a[6] !== S.lastTapT) { S.lastTap = a[5]; S.lastTapT = a[6]; if (a[5] >= 0 && !(S.res && a[5] === S.res.spot) && !S.marks.some(m => m.i === a[5])) S.marks.push({i: a[5], t: a[6]}); }
    },
    ai(v, salt = 1) {                                          // un bot : caché (ses coups de sifflet) ou fouilleur (ses essais, et quand il trouve)
      if (role === 'hide') { plan = {hv: v}; return; }
      const r = seedR(cfg, 919 + salt), occ = [...L ? L.occ : chLayout(cfg.seed).occ], ev = [];
      const pick = () => { for (let n = 0; n < 40; n++) { const i = occ[Math.floor(r() * occ.length)]; if (!ev.some(e => e.i === i)) return i; } return occ[0]; };
      if (v >= 100) { const tf = CH_B1 - Math.min(900, v - 100) / CH_PTS, m = tf - CH_B0 > 4 ? (r() < .45 ? 0 : r() < .6 ? 1 : 2) : 0;
        for (let j = 0; j < m; j++) ev.push({t: CH_B0 + 1 + (tf - CH_B0 - 1.5) * (j + .3 + r() * .4) / m, i: pick()});
        ev.push({t: tf, find: 1}); plan = {tf, ev};
      } else { for (let j = 0; j < CH_LIVES; j++) ev.push({t: CH_B0 + 1.5 + (CH_B1 - CH_B0 - 3) * (j + .2 + r() * .6) / CH_LIVES, i: pick()}); plan = {tf: CH_B1, ev}; }
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    spotXY(i) { if (S.three && V3) { const sp = ch3Screen(V3, i, W, H); return sp ? [sp.x, sp.y] : null; } const b = chBox(i); return [X(b[0] + b[2] / 2), Y(b[1] + b[3] / 2)]; },   // (tests)
    state: () => S,
    endT: () => role === 'hide' ? CH_B1 + .5 : plan ? Math.min(CH_END, plan.tf + 1.6) : CH_END,
  };
}
PLACE_GAMES.cache = {
  ghostRec: r => r.k,
  name: 'Cache-cache au Maury', rule: 'Un pote se déguise en objet du Café Maury (une pinte, une bouteille, un tabouret, un fût, une plante ou un cadre) et se cache dans la salle, en 3D. Tu es au milieu du café : glisse le doigt pour regarder partout. Les autres ont 10 secondes pour retenir le décor… puis les lumières s’éteignent. Quand elles reviennent, touche l’objet qui n’était pas là ! 3 essais : plus tu le trouves vite, plus tu marques. Celui qui se cache choisit son déguisement en bas, puis sa place ; pendant la fouille, il peut siffler pour gagner des points… mais son objet bouge un peu à chaque fois. Plus ils mettent de temps à le trouver, plus il marque.',
  cfg: duo => {                                             // à plusieurs : un des joueurs se cache (tiré au sort) ; en arcade, c'est un pote (un bot)
    const c = {seed: Math.floor(R() * 2e9)};
    if (Array.isArray(duo) && duo.length >= 2) { c.ord = duo.map(q => q.n); c.hid = duo[Math.floor(R() * duo.length)].n; }
    return c;
  },
  ok: v => Math.round(mgNum(v, 0, 3200, 0)), key: v => v >= 2000 ? v - 2000 : v,
  fmt: v => v >= 2000 ? `${v - 2000} pts (caché)` : v >= 100 ? `${v} pts` : 'pas trouvé',
  sub: v => v >= 2000 ? 'il s’est caché' : v >= 100 ? `trouvé en ${nf(Math.max(0, (CH_B1 - CH_B0) - (v - 100) / CH_PTS), 1)} s` : 'pas trouvé',
  // les points du caché : d'après les fouilleurs (pas trouvé : 1000 ; trouvé tout de suite : 100), plus ses coups de sifflet
  fix: (c, vals) => {
    if (!c.hid || !c.ord || vals.length !== c.ord.length) return vals;
    const h = c.ord.indexOf(c.hid); if (h < 0) return vals;
    const sk = vals.filter((v, i) => i !== h); if (!sk.length) return vals;
    const hidden = sk.reduce((s, v) => s + (v >= 100 && v < 2000 ? 1100 - Math.min(1000, v) : 1000), 0) / sk.length;
    const out = vals.slice(); out[h] = 2000 + Math.min(1150, Math.round(hidden) + Math.max(0, Math.min(CH_WHMAX * CH_WH, vals[h] - 2000)));
    return out;
  },
  bot: (c, q) => {
    if (c.hid && q && q.n === c.hid) return 2000 + chAuto(c.seed).wh.length * CH_WH;    // un bot caché : ses coups de sifflet (le reste vient des autres)
    if (R() < .3) return 0;                                                            // il n'a pas trouvé
    const tf = Math.min(CH_B1 - CH_B0 - .3, 1.5 + Math.pow(R(), 1.3) * 17);           // le temps qu'il a mis
    return 100 + Math.round((CH_B1 - CH_B0 - tf) * CH_PTS);
  },
  sim: (v, c, t) => t >= PLACE_GAMES.cache.dur(v, c) ? {fin: v} : {v: 0},
  dur: v => v >= 2000 ? (CH_B1 + .5) * 1000 : v >= 100 ? (CH_B1 - (v - 100) / CH_PTS + 1.6) * 1000 : CH_B1 * 1000,
  viz: s => `<span class="mv-txt">${ic('eye')} ${s.fin !== undefined ? esc(PLACE_GAMES.cache.fmt(s.fin)) : '…'}</span>`,
  scene: cacheScene,
};
// (les tests : la salle, et un caché en ligne simulé)
window.__chT = {chLayout, chFree, chAuto, chBox, CH_SPOTS, chLive: (n, o) => { if (o) LIVE[n] = o; else delete LIVE[n]; }, chCtx: c => { MG_CTX = c; }};
