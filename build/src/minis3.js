// ================================================================ LES MINI-JEUX DES LIEUX : un jeu par bâtiment du village
// Quand un mini-jeu est tiré, la caméra s'envole jusqu'à son lieu (piscine, tennis, lycée…), puis on joue.
// Même règle que les autres : tout le contenu d'une partie (les chaises, Moussette, les balles, les papiers…) sort de cfg.seed,
// donc tout le monde a exactement le même jeu ; chaque téléphone mesure son score et n'envoie que le résultat (et l'état pour les spectateurs).

// ---------------------------------------------------------------- les lieux : où la caméra va pour chaque jeu
// at : {place} un bâtiment 3D, {spot} le café / les tours, {tile} une case du plateau
const MG_PLACE = {
  chaises: ['Café Maury', {spot: 'cafe', az: 1.25, zoom: 1.2}], tape: ['Café Maury', {spot: 'cafe', az: 1.25, zoom: 1.2}], pyramide: ['Café Maury', {spot: 'cafe', az: 1.6, zoom: 1.25}],
  moussette: ['Piscine municipale', {place: 'piscine'}], tennis: ['Tennis', {place: 'tennis', az: .2}],
  courses: ['Spar', {place: 'spar', zoom: 1.3}], basket: ['Vieux gymnase', {place: 'vgym'}], chrono: ['Lycée Jean Lurçat', {place: 'lycee', zoom: .9}],
  salto: ['Saut-Grand', {place: 'cascade', az: -.6, zoom: .8}], transfo: ['Stade municipal', {place: 'stade', zoom: .85}],
  tampon: ['Mairie', {place: 'mairie', zoom: 1.1}], balance: ['La Halle', {place: 'halle', zoom: 1.2}], prisonnier: ['Nouveau gymnase', {place: 'ngym'}],
  controle: ['Collège Jean Lurçat', {place: 'college', zoom: .85}], guetteur: ['Tours de Saint-Laurent', {spot: 'tours', zoom: .9}],
  vitrail: ['Église Sainte-Spérie', {place: 'eglise', zoom: 1}],
  corde: ['Collège Jean Lurçat', {place: 'college', zoom: .85, az: .5}], sac: ['Jardin public', {place: 'jardin', zoom: .5, az: .4, pol: .88}], flechettes: ['Le Dyonisos', {place: 'dyonisos', zoom: .62, az: .35}],
  tireuse: ['Café Maury', {spot: 'cafe', az: 1.05, zoom: 1.15}], commande: ['Café Maury', {spot: 'cafe', az: 1.45, zoom: 1.2}], pong: ['Café Maury', {spot: 'cafe', az: 1.8, zoom: 1.3}],
  couvent: ['Couvent de la Visitation', {place: 'couvent', zoom: .4, az: .2, pol: .84}], nuit: ['Couvent de la Visitation', {place: 'couvent', zoom: .4, az: -.5, pol: .84}],
  golf: ['Golf de Montal', {place: 'golf', zoom: .55, near: .3, az: .3, pol: .78}],
  memo: ['Le mur du Café Maury', {spot: 'cafe', az: 2.0, zoom: 1.2}], cache: ['Café Maury', {spot: 'cafe', az: .6, zoom: 1.2}], blindtest: ['Le Casino', {place: 'dyonisos', zoom: .5, az: .15}], babyfoot: ['Lycée Jean Lurçat', {place: 'lycee', zoom: .9, az: .45}], pintes: ['Café Maury', {spot: 'cafe', az: .7, zoom: 1.25}], chamboule: ['Place du Mercadial', {place: 'mercadial', zoom: .4, az: 2.4, pol: .92}], petanque: ['Vieux gymnase', {place: 'vgym', zoom: .7, az: 2.6}],
  cave: ['La cave du Dyonisos', {place: 'dyonisos', zoom: .55, az: -.4}], banda: ['Place du Mercadial', {place: 'mercadial', zoom: .45, az: .6, pol: .92}], peche: ['Le parc municipal', {place: 'jardin', zoom: .5, az: 1.4, pol: .88}],
  petard: ['Le stade', {place: 'stade', zoom: 1.1, az: -.4}], descente: ['Les Tours de Saint-Laurent', {spot: 'tours', zoom: 1.1, az: .9}], glissade: ['Café Maury', {spot: 'cafe', az: -.9, zoom: 1.2}],
  maire: ['Mairie', {place: 'mairie', zoom: 1.05, az: .35}], radeaux: ['Le Saut-Grand', {place: 'cascade', az: -.3, zoom: .85}], capsules: ['La Halle', {place: 'halle', zoom: 1.15, az: .6}],
  quad: ['Le quad de Garo', {place: 'quad', zoom: .5, near: .34, up: 2.2, az: .9, pol: .95}], degaine: ['Place du Mercadial', {place: 'mercadial', zoom: .34, az: -.5, pol: .95}], attrape: ['Jardin public', {place: 'jardin', zoom: .5, az: -.2, pol: .88}],
};
const mgWhere = id => (MG_PLACE[id] || [''])[0];
let mgFlying = false;
const mgCanFly = id => !!MG_PLACE[id] && typeof HAS3D !== 'undefined' && HAS3D && !!window.B3 && !!B3.ok && !!B3.flyTo;
async function mgFly(id) {
  const P = MG_PLACE[id]; mgFlying = false;
  if (id === 'courses' && typeof coursesPreload === 'function') coursesPreload();      // les photos des produits arrivent pendant le vol
  if (!P || auto || behind() || !mgCanFly(id)) return;
  if (!B3.flyTo(P[1])) return;
  mgFlying = true; document.body.classList.add('mgfly');
  const g = MINI[id];
  const same = P[0].trim().toLowerCase() === g.name.trim().toLowerCase();                   // « La cave du Dyonisos » deux fois : une seule
  mgShow(`<div class="mg-fly"><div class="mf-card">${g.ico}<div>${same ? '' : `<small>${ic('map-pin')} ${esc(P[0])}</small>`}<b>${esc(g.name)}</b></div></div></div>`, 'fly');
  SND.whoosh();
  await sleep(fac() === 0 ? 300 : 4000);                 // le temps de faire le tour du bâtiment en 3D
}
function mgFlyEnd() { if (mgFlying && window.B3 && B3.flyEnd) B3.flyEnd(); mgFlying = false; document.body.classList.remove('mgfly'); }

// ---------------------------------------------------------------- le kit de dessin commun
const MINK = '#1d2556', MGOOD = '#7cf08a', MBAD = '#ff6a55', MGOLD = '#ffd23f';
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = k => 1 - Math.pow(1 - clamp01(k), 3);
const easeIO = k => { k = clamp01(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const nf = (n, d = 0) => (d ? n.toFixed(d) : String(Math.round(n))).replace('.', ',');
const pcol = q => (q && PERSO[q.n] && PERSO[q.n].c) || '#e8584a';
const seedR = (cfg, salt) => mulberry(((cfg.seed || 1) ^ Math.imul(salt || 1, 0x9e3779b1)) >>> 0);
function shade(hex, k) {                     // éclaircit (k > 0) ou assombrit (k < 0) une couleur #rrggbb
  const n = parseInt(hex.slice(1), 16), f = c => Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k));
  return '#' + [n >> 16 & 255, n >> 8 & 255, n & 255].map(c => Math.max(0, Math.min(255, f(c))).toString(16).padStart(2, '0')).join('');
}
// un texte : police du jeu, contour sombre facultatif
function tx(g, s, x, y, sz, col, o = {}) {                // (le kit « Maury 2.5D » : titres en Lilita One, contour encre bleu nuit)
  const F = o.f || (typeof DS !== 'undefined' ? DS.title : '"Titan One"');
  g.font = `${o.w || 400} ${sz}px ${F}`; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'middle';
  if (o.mw) { const w0 = g.measureText(s).width; if (w0 > o.mw) { sz *= o.mw / w0; g.font = `${o.w || 400} ${sz}px ${F}`; } }   // mw : largeur maxi
  if (o.st !== false) { g.lineJoin = 'round'; g.lineWidth = o.sw || Math.max(3, sz * .2); g.strokeStyle = typeof o.st === 'string' ? o.st : (typeof DS !== 'undefined' ? DS.ink : MINK); g.strokeText(s, x, y); }
  g.fillStyle = col || '#fff'; g.fillText(s, x, y);
}
const txf = (g, s, x, y, sz, col, o = {}) => tx(g, s, x, y, sz, col, {f: typeof DS !== 'undefined' ? DS.body : 'Fredoka', w: 800, st: false, ...o});
function ell(g, x, y, rx, ry, col) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, Math.PI * 2); g.fillStyle = col; g.fill(); }
function circ(g, x, y, r, col) { g.beginPath(); g.arc(x, y, Math.max(.1, r), 0, Math.PI * 2); g.fillStyle = col; g.fill(); }
function line(g, x1, y1, x2, y2, col, w) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.stroke(); }
function rr(g, x, y, w, h, r, col, st, sw) { rrect(g, x, y, w, h, r); if (col) { g.fillStyle = col; g.fill(); } if (st) { g.strokeStyle = st; g.lineWidth = sw || 2; g.stroke(); } }
function vgrad(g, y0, y1, stops) { const gr = g.createLinearGradient(0, y0, 0, y1); stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c)); return gr; }
// un décor fixe dessiné une seule fois (à la bonne densité de pixels), puis recopié à chaque image
function bgLayer(g, W, H, hold, key, paint) {
  const k = (g.getTransform ? g.getTransform().a : 1) || 1;
  let c = hold[key];
  if (!c || c._k !== k || c._w !== W) { c = hold[key] = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(W * k)); c.height = Math.max(1, Math.ceil(H * k)); c._k = k; c._w = W; const x = c.getContext('2d'); x.scale(k, k); paint(x); }
  g.drawImage(c, 0, 0, W, H);
}
// les têtes des potes (leurs photos), dans un rond de leur couleur
const FACEI = {};
function faceI(n) { let i = FACEI[n]; if (!i && PHOTO[n]) { i = FACEI[n] = new Image(); i.src = PHOTO[n]; } return i; }
function face(g, n, x, y, r, ring = 2.5) {
  const c = (PERSO[n] && PERSO[n].c) || '#888';
  circ(g, x, y, r + ring, c);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  const im = faceI(n);
  if (im && im.complete && im.naturalWidth) { const s = Math.min(im.naturalWidth, im.naturalHeight); g.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, x - r, y - r, 2 * r, 2 * r); }
  else { g.fillStyle = shade(c, .2); g.fillRect(x - r, y - r, 2 * r, 2 * r); tx(g, (n || '?')[0], x, y + 1, r * 1.1, '#fff', {st: false}); }
  g.restore();
}
// les petites particules (éclaboussures, confettis, poussière) : purement visuelles
function mkFx() {
  const P = [];
  return {
    burst(x, y, n, cols, sp = 170, life = .7, grav = 420, sz = 4, up = 0) {
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = sp * (.35 + Math.random() * .75); P.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - up, life: life * (.6 + Math.random() * .6), t: 0, c: cols[i % cols.length], s: sz * (.6 + Math.random() * .8), g: grav}); }
    },
    ring(x, y, col, r1, life = .5, w = 3, sq = 1) { P.push({ring: 1, x, y, c: col, r1, life, t: 0, w, sq}); },
    step(dt) { for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.life) { P.splice(i, 1); continue; } if (!p.ring) { p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } } },
    draw(g) {
      for (const p of P) {
        const k = p.t / p.life; g.globalAlpha = 1 - k;
        if (p.ring) { g.beginPath(); g.ellipse(p.x, p.y, p.r1 * easeOut(k), p.r1 * easeOut(k) * p.sq, 0, 0, Math.PI * 2); g.strokeStyle = p.c; g.lineWidth = p.w * (1 - k) + .5; g.stroke(); }
        else circ(g, p.x, p.y, p.s * (1 - k * .5), p.c);
      }
      g.globalAlpha = 1;
    },
    clear() { P.length = 0; },
  };
}
// le grand message au milieu de l'écran (« Pile juste ! », « Vu ! »…) : il saute, puis s'efface
function mkBanner() { return dsBanner(); }                 // (les vieux jeux prennent le ruban du kit)
// le clavier à chiffres dessiné (« Combien de chaises ? ») : 1-9, effacer, 0, OK
function keypad(W, y0, h) {
  const pad = W * .07, gap = W * .025, kw = (W - 2 * pad - 2 * gap) / 3, kh = Math.min(kw * .62, (h - 3 * gap) / 4);
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'OK'].map((k, i) => ({k, x: pad + (i % 3) * (kw + gap), y: y0 + Math.floor(i / 3) * (kh + gap), w: kw, h: kh, p: 0}));
  return {
    keys, h: 4 * kh + 3 * gap,
    hit(x, y) { return keys.find(b => x >= b.x - gap / 2 && x <= b.x + b.w + gap / 2 && y >= b.y - gap / 2 && y <= b.y + b.h + gap / 2); },
    draw(g, dt, okOn) {
      for (const b of keys) {
        b.p = Math.max(0, b.p - dt * 6);
        const ok = b.k === 'OK', del = b.k === '⌫', bb = {x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h};
        if (ok) dsButton(g, bb, 'OK', {kind: 'main', on: okOn, down: b.p > .3, size: b.h * .44});
        else dsButton(g, bb, del ? '' : b.k, {kind: del ? 'alt' : 'sec', down: b.p > .3, size: b.h * .5, icon: del ? DS_ICO.undo : null});
      }
    },
  };
}
// une scène « à manches » : phases chronométrées (on avance tout seul, ou quand le joueur valide)
const phOf = (S, t) => t - S.phT;
// les sons et vibrations : seulement chez celui qui joue (pas sur les mini-écrans des spectateurs)
function mkLoud() { const L = {quiet: false, snd(f, ...a) { if (!L.quiet && SND[f]) SND[f](...a); }, vib(p) { if (!L.quiet) vib(p); }}; return L; }

// ================================================================ 1. CAFÉ MAURY : « Les chaises de la terrasse »
// La terrasse s'affiche 3 secondes, puis le rideau tombe : combien y avait-il de chaises ? 5 manches, de plus en plus dur
// (plus de chaises, et aux deux dernières, moins de temps pour les voir).
const CH_SHOW = 3.4, CH_ASK = 7, CH_IN = .9, CH_REV = 2.1, CH_N = [[5, 8], [9, 13], [13, 18], [17, 22], [21, 26]], CH_SHOWS = [3.4, 3.4, 3.4, 3, 2.7], CH_R = 5;
const chShow = r => CH_SHOWS[Math.min(CH_R - 1, r)];
const CH_YAW = {L: Math.PI / 2, R: -Math.PI / 2, B: 0, F: Math.PI};       // assise tournée vers la table
const chKd = y => .62 + .72 * (y - .45) / .5;              // la taille selon la profondeur (loin = petit)
function chaisesPlan(seed) {                    // les 5 terrasses : des rangées de tables, 0 à 3 chaises autour (coordonnées 0..1)
  const r = mulberry(seed);
  return CH_N.map(([a, b], ri) => {
    const n = a + Math.floor(r() * (b - a + 1)), objs = [], chairs = [], slots = [];
    [[.5, 3], [.6, 3], [.705, 2], [.8, 2], [.905, 2]].forEach(([y, nc], row) => {
      if (ri >= 3) nc = 3;                                                      // les deux dernières : 3 tables par rangée, pour que tout reste visible
      const xs = nc === 3 ? (ri >= 3 && row > 1 ? [.22, .5, .78] : [.2, .5, .8]) : row % 2 ? [.3, .72] : [.28, .7];
      xs.forEach(x => slots.push({x: x + (r() - .5) * .05 + (row % 2 ? .03 : -.03), y: y + (r() - .5) * .016}));
    });
    slots.sort(() => r() - .5);
    let left = n, tables = 0;
    const minT = Math.min(slots.length, Math.ceil(n / 2.2) + 2);                // quelques tables en plus (vides) : une vraie terrasse
    for (const sl of slots) {
      if (left <= 0 && tables >= minT) break;
      tables++;
      const kd = chKd(sl.y), tb = {k: 'table', x: sl.x, y: sl.y, it: r() < .45 ? 'pinte' : r() < .5 ? 'cafe' : ''};
      objs.push(tb);
      const want = Math.min(left, left > (slots.length - tables + 1) * 2 ? 3 : [0, 1, 2, 2, 3, 2][Math.floor(r() * 6)]);
      const spots = [['L', -.105 * kd, .004], ['R', .105 * kd, .004], ['B', .01, -.038 * kd]].sort(() => r() - .5);
      for (const [v, dx, dy] of spots.slice(0, want)) { const c = {k: 'chair', v, x: sl.x + dx, y: sl.y + dy, yaw: CH_YAW[v] + (r() - .5) * .8}; objs.push(c); chairs.push(c); left--; }
    }
    for (const t of objs.filter(o => o.k === 'table')) {        // s'il en manque : autour des tables qui ont de la place
      if (left <= 0) break;
      for (const [v, dx, dy] of [['L', -.105, .004], ['R', .105, .004], ['B', .01, -.038]]) {
        if (left <= 0) break; const kd = chKd(t.y), x = t.x + dx * kd, y = t.y + dy * kd;
        if (chairs.some(c => Math.abs(c.x - x) < .03 && Math.abs(c.y - y) < .02)) continue;
        const c = {k: 'chair', v, x, y, yaw: CH_YAW[v] + (r() - .5) * .8}; objs.push(c); chairs.push(c); left--;
      }
    }
    for (let i = 0; i < Math.min(4, 2 + ri); i++) objs.push({k: 'plant', x: i % 2 ? .94 + r() * .02 : .04 + r() * .02, y: .52 + (i * .37 + r() * .1) % .4, s: r()});
    objs.sort((p, q) => p.y - q.y);
    chairs.sort((p, q) => p.y - q.y || p.x - q.x);
    return {n: chairs.length, objs, chairs};
  });
}
// La chaise du Maury : le fauteuil bistrot en rotin (cadre noir façon bambou, bagues blanches, tressage noir et blanc).
// Un petit modèle 3D (en « hauteurs de chaise ») qu'on projette sous n'importe quel angle.
const MCH = (() => {
  const arch = (dx, dz) => { const pts = [[-.2 + dx, .45, -.19 + dz], [-.2 + dx, .64, -.24 + dz]]; for (let i = 0; i <= 12; i++) { const a = Math.PI - Math.PI * i / 12; pts.push([Math.cos(a) * (.2 - dx), .66 + Math.sin(a) * (.3 - dx * 1.5), -.25 - .04 * Math.sin(a) + dz]); } pts.push([.2 - dx, .64, -.24 + dz], [.2 - dx, .45, -.19 + dz]); return pts; };
  const tubes = [
    arch(0, 0), arch(.035, .004),                                                           // le dossier ovale (double jonc)
    [[-.23, .45, .21], [-.25, 0, .26]], [[.23, .45, .21], [.25, 0, .26]],                   // pieds avant
    [[-.2, .45, -.19], [-.22, 0, -.27]], [[.2, .45, -.19], [.22, 0, -.27]],                 // pieds arrière
    [[-.23, .45, .21], [.23, .45, .21], [.2, .45, -.19], [-.2, .45, -.19], [-.23, .45, .21]], // le cadre de l'assise
    [[-.2, .63, -.24], [-.25, .655, 0], [-.265, .64, .13], [-.255, .56, .2], [-.235, .46, .21]],  // accoudoirs
    [[.2, .63, -.24], [.25, .655, 0], [.265, .64, .13], [.255, .56, .2], [.235, .46, .21]],
    [[-.245, .17, .235], [-.215, .17, -.235]], [[.245, .17, .235], [.215, .17, -.235]], [[-.245, .2, .235], [.245, .2, .235]],   // entretoises
  ];
  const rings = [[-.23, .43, .21], [.23, .43, .21], [-.2, .43, -.19], [.2, .43, -.19], [-.205, .63, -.24], [.205, .63, -.24], [-.255, .57, .2], [.255, .57, .2], [-.245, .17, .235], [.245, .17, .235]];
  const back = (u, v) => [(u - .5) * .38, .47 + .47 * v, -.2 - .07 * v];                  // le tressage du dossier
  const seat = (u, v) => [lerp(-.21, .21, u) * lerp(1.08, .96, v), .455, lerp(.2, -.18, v)];
  const backClip = arch(.035, .004).slice(1, -1);
  return {tubes, rings, back, seat, backClip};
})();
function drawMauryChair(g, x, y, s, yaw, pitch = .36, noSh) {
  const c = Math.cos(yaw), sn = Math.sin(yaw), PC = Math.cos(pitch), PS = Math.sin(pitch);
  const P = ([px, py, pz]) => { px *= 1.14; const X = px * c + pz * sn, Z = -px * sn + pz * c; return [x + X * s, y - py * s * PC + Z * s * PS, Z]; };      // un peu plus large que haut, comme le vrai
  const lw = Math.max(1.3, s * .05);
  if (!noSh) ell(g, x, y + s * .02, s * .34, s * .1, '#0000002e');
  const ops = [];
  for (const t of MCH.tubes) for (let i = 0; i < t.length - 1; i++) { const a = P(t[i]), b = P(t[i + 1]); ops.push({d: (a[2] + b[2]) / 2 + .02, f: () => { line(g, a[0], a[1], b[0], b[1], '#141414', lw); line(g, a[0] - lw * .2, a[1] - lw * .22, b[0] - lw * .2, b[1] - lw * .22, '#4b4b4b', lw * .32); }}); }
  const weave = (fn, nu, nv, clipPts) => () => {
    g.save();
    if (clipPts) { g.beginPath(); clipPts.map(P).forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.clip(); }
    const Q = (u, v) => P(fn(u, v));
    g.beginPath(); [Q(0, 0), Q(1, 0), Q(1, 1), Q(0, 1)].forEach(([px, py], i) => i ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fillStyle = '#161616'; g.fill();
    g.fillStyle = '#ecebe5';
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      if ((i + j) % 2) continue;
      const u0 = (i + .18) / nu, u1 = (i + .82) / nu, v0 = (j + .18) / nv, v1 = (j + .82) / nv;
      g.beginPath(); [Q(u0, v0), Q(u1, v0), Q(u1, v1), Q(u0, v1)].forEach(([px, py], k) => k ? g.lineTo(px, py) : g.moveTo(px, py)); g.closePath(); g.fill();
    }
    g.restore();
  };
  const dz = (fn) => (P(fn(0, 0))[2] + P(fn(1, 0))[2] + P(fn(1, 1))[2] + P(fn(0, 1))[2]) / 4;
  ops.push({d: dz(MCH.seat), f: weave(MCH.seat, 9, 9)});
  ops.push({d: dz(MCH.back), f: weave(MCH.back, 9, 12, MCH.backClip)});
  for (const r of MCH.rings) { const a = P(r); ops.push({d: a[2] + .03, f: () => rr(g, a[0] - lw * .75, a[1] - lw * .55, lw * 1.5, lw * 1.1, lw * .4, '#efeee8')}); }
  ops.sort((a, b) => a.d - b.d).forEach(o => o.f());
}
// la chaise en « autocollant » pour le décor (dessinée une fois par manche, en cache) : liseré crème puis contour encre autour de la silhouette
function chSticker(g, x, y, s, yaw) {
  const k = dsK(g), r1 = Math.max(2.4, s * .05), r2 = r1 * .5, pad = Math.ceil(r1 + 2), w = s * 1.0, top = s * 1.1, bot = s * .22;
  const cw = Math.ceil((w + pad * 2) * k), ch = Math.ceil((top + bot + pad * 2) * k), mk = () => { const c = document.createElement('canvas'); c.width = cw; c.height = ch; return c; };
  const a = mk(), ax = a.getContext('2d'); ax.scale(k, k); drawMauryChair(ax, pad + w / 2, pad + top, s, yaw, .36, true);
  const out = mk(), o = out.getContext('2d');
  const ring = (r, col) => { const c = mk(), cx = c.getContext('2d'); for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; cx.drawImage(a, Math.cos(an) * r * k, Math.sin(an) * r * k); } cx.globalCompositeOperation = 'source-in'; cx.fillStyle = col; cx.fillRect(0, 0, cw, ch); o.drawImage(c, 0, 0); };
  ring(r1, DS.ink); ring(r2, '#fff6e6'); o.drawImage(a, 0, 0);
  dsShadow(g, x + s * .03, y + s * .03, s * .42, s * .12, .36);
  g.drawImage(out, x - pad - w / 2, y - pad - top, cw / k, ch / k);
}
// le garçon du Café Maury (gilet sombre, chemise blanche, nœud papillon rouge) : c'est lui qui pose la question
const CH_GARCON = {skin: '#f0c49e', hair: '#2b2420', style: 'short', top: '#2a2946', mus: '#2b2420', ph: .4};
function chBowTie(g, x, y, s, t, mood) {
  const hop = mood === 'happy' ? Math.abs(Math.sin(t * 7)) * s * .18 : 0, sh = mood === 'angry' ? Math.sin(t * 38) * s * .05 : mood === 'wait' ? Math.sin(t * 9) * s * .03 : 0;
  const bh = s * 1.25, cx = x + sh, by = y - hop, ink = DS.ink, lw = Math.max(1.4, s * .06);
  g.beginPath(); g.moveTo(cx - s * .46, by - bh * .99); g.lineTo(cx, by - bh * .3); g.lineTo(cx + s * .46, by - bh * .99); g.closePath(); g.fillStyle = '#fbfaf4'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  for (const k of [.55, .78]) circ(g, cx + s * .2, by - bh * k + s * .02, s * .055, '#c9b45a');
  const cy = by - bh * .9;
  for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + sd * s * .4, cy - s * .17); g.lineTo(cx + sd * s * .4, cy + s * .17); g.closePath(); g.fillStyle = '#d23a44'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .9; g.stroke(); }
  circ(g, cx, cy, s * .1 + lw * .5, ink); circ(g, cx, cy, s * .1, '#e8505a');
}
const chEye = (g, x, y, s, c) => { g.save(); g.strokeStyle = c; g.lineWidth = s * .15; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s * .52, y); g.quadraticCurveTo(x, y - s * .6, x + s * .52, y); g.quadraticCurveTo(x, y + s * .6, x - s * .52, y); g.closePath(); g.stroke(); circ(g, x, y, s * .19, c); g.restore(); };
// le décor de la terrasse du Café Maury (façade, tables, jardinières, parasols, store, pigeons) : partagé par les chaises
// et « Combien de pintes ? »
function chDecor(W, H) {
  const BLC = {}, sc = y => chKd(y) * W * .135;
  function drawTable(g, o) {                                  // les petites tables rondes noires du Maury
    const s = sc(o.y), x = o.x * W, y = o.y * H, top = y - s * .56, ink = DS.ink, lw = Math.max(1.4, s * .028);
    dsShadow(g, x, y + 1, s * .36, s * .1, .34);
    line(g, x, top, x, y - s * .04, ink, Math.max(3.2, s * .1)); line(g, x, top, x, y - s * .04, '#2c2c33', Math.max(2, s * .062)); line(g, x - s * .012, top + s * .06, x - s * .012, y - s * .09, '#62626e', Math.max(1, s * .016));
    g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(x - s * .19, y + s * .004); g.lineTo(x, y - s * .09); g.lineTo(x + s * .19, y + s * .004); g.strokeStyle = ink; g.lineWidth = Math.max(2.6, s * .075); g.stroke(); g.strokeStyle = '#2c2c33'; g.lineWidth = Math.max(1.4, s * .042); g.stroke();
    ell(g, x, top + s * .032, s * .34 + lw, s * .102 + lw, ink); ell(g, x, top + s * .03, s * .34, s * .1, '#17171b');
    const tg = g.createRadialGradient(x - s * .12, top - s * .05, s * .02, x, top, s * .36); tg.addColorStop(0, '#5d5d68'); tg.addColorStop(1, '#2a2a31');
    g.beginPath(); g.ellipse(x, top, s * .34, s * .1, 0, 0, Math.PI * 2); g.fillStyle = tg; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    g.beginPath(); g.ellipse(x, top, s * .315, s * .088, 0, Math.PI * 1.08, Math.PI * 1.62); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = Math.max(1, s * .012); g.stroke();
    const it = o.it || ((Math.round(o.x * 97 + o.y * 31) % 3) ? '' : 'menthe');
    if (it === 'pinte') {
      const gx = x + s * .1, gw = s * .14, gh = s * .27, gb = top - s * .005;
      g.beginPath(); g.moveTo(gx - gw * .5, gb - gh); g.lineTo(gx + gw * .5, gb - gh); g.lineTo(gx + gw * .4, gb); g.lineTo(gx - gw * .4, gb); g.closePath(); g.fillStyle = vgrad(g, gb - gh, gb, ['#ffd25a', '#f0a020']); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
      line(g, gx - gw * .22, gb - gh * .8, gx - gw * .18, gb - gh * .15, 'rgba(255,255,255,.55)', Math.max(1, s * .018));
      for (const [dx, r] of [[-.3, .16], [0, .2], [.3, .16]]) { circ(g, gx + gw * dx, gb - gh, gw * r * 1.6 + lw * .6, ink); }
      for (const [dx, r] of [[-.3, .16], [0, .2], [.3, .16]]) circ(g, gx + gw * dx, gb - gh, gw * r * 1.6, '#fffaf0');
    } else if (it === 'cafe') {
      const cx = x - s * .1;
      ell(g, cx, top - s * .005, s * .1 + lw * .6, s * .032 + lw * .6, ink); ell(g, cx, top - s * .005, s * .1, s * .032, '#ffffff');
      g.beginPath(); g.arc(cx + s * .06, top - s * .06, s * .03, -Math.PI / 2, Math.PI / 2); g.strokeStyle = ink; g.lineWidth = Math.max(2, s * .03); g.stroke();
      rr(g, cx - s * .055, top - s * .11, s * .11, s * .1, s * .03, '#ffffff', ink, lw); ell(g, cx, top - s * .105, s * .045, s * .012, '#5b3420');
    } else if (it === 'menthe') {
      const gx = x - s * .02, gw = s * .1, gh = s * .3, gb = top - s * .005;
      line(g, gx + gw * .1, gb - gh * .95, gx + gw * .55, gb - gh * 1.35, ink, Math.max(2.4, s * .04)); line(g, gx + gw * .1, gb - gh * .95, gx + gw * .55, gb - gh * 1.35, '#ff5a6e', Math.max(1.2, s * .022));
      rr(g, gx - gw / 2, gb - gh, gw, gh, s * .02, '#6fe0a0', ink, lw); rr(g, gx - gw / 2 + 1, gb - gh + 1, gw - 2, gh * .18, s * .015, 'rgba(255,255,255,.55)');
      line(g, gx - gw * .22, gb - gh * .7, gx - gw * .22, gb - gh * .15, 'rgba(255,255,255,.6)', Math.max(1, s * .016));
    }
  }
  function drawPlant(g, o) {                                  // les jardinières de pierre, fleurs rouges ou petit arbre
    const s = sc(o.y) * 1.1, x = o.x * W, y = o.y * H, ink = DS.ink, lw = Math.max(1.4, s * .03);
    dsShadow(g, x, y + 1, s * .34, s * .08, .34);
    g.beginPath(); g.moveTo(x - s * .25, y - s * .44); g.lineTo(x + s * .25, y - s * .44); g.lineTo(x + s * .21, y); g.lineTo(x - s * .21, y); g.closePath(); g.fillStyle = vgrad(g, y - s * .44, y, ['#b4afa6', '#8c877e']); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    rr(g, x - s * .28, y - s * .49, s * .56, s * .09, s * .03, '#c9c4ba', ink, lw); line(g, x - s * .18, y - s * .36, x - s * .16, y - s * .08, 'rgba(255,255,255,.3)', Math.max(1, s * .02));
    const blob = pts => { for (const [dx, dy, r] of pts) circ(g, x + dx * s, y + dy * s, r * s + lw, ink); for (const [dx, dy, r, c] of pts) circ(g, x + dx * s, y + dy * s, r * s, c); };
    if (o.s < .5) {
      blob([[-.15, -.62, .2, '#2f7a38'], [.13, -.66, .21, '#358540'], [0, -.8, .23, '#3d9147'], [-.04, -.55, .17, '#2c7034'], [.18, -.52, .14, '#2f7a38']]);
      for (const [dx, dy] of [[-.12, -.7], [.1, -.6], [0, -.9], [.2, -.75], [-.2, -.55], [.05, -.68]]) { circ(g, x + dx * s, y + dy * s, s * .075 + 1, ink); circ(g, x + dx * s, y + dy * s, s * .07, '#e8283f'); circ(g, x + dx * s - s * .02, y + dy * s - s * .02, s * .025, '#ff9aa6'); }
    } else {
      line(g, x, y - s * .45, x, y - s * .95, ink, s * .09); line(g, x, y - s * .45, x, y - s * .95, '#7a5434', s * .055);
      blob([[0, -1.15, .3, '#4f8f3e'], [-.18, -1.02, .2, '#478636'], [.2, -1.0, .22, '#559a44'], [0, -.9, .2, '#467f36']]);
      circ(g, x - s * .1, y - s * 1.25, s * .09, 'rgba(255,255,255,.18)');
    }
  }
  function parasol(g, cx, groundY, w) {                       // les grands parasols carrés taupe
    const top = H * .325, valB = H * .375, poleW = Math.max(2, W * .008), ink = DS.ink;
    dsShadow(g, cx, groundY + 2, w * .42, H * .016, .3);
    line(g, cx, valB, cx, groundY, ink, poleW + 2.4); line(g, cx, valB, cx, groundY, '#4a463f', poleW);
    ell(g, cx, groundY, W * .03 + 1.4, H * .008 + 1.4, ink); ell(g, cx, groundY, W * .03, H * .008, '#3a3733');
    const y1 = valB - H * .025;
    g.beginPath(); g.moveTo(cx - w / 2, y1); g.lineTo(cx, top); g.lineTo(cx + w / 2, y1); g.closePath(); g.fillStyle = '#a2968a'; g.fill();
    g.beginPath(); g.moveTo(cx - w / 2, y1); g.lineTo(cx, top); g.lineTo(cx, y1); g.closePath(); g.fillStyle = '#b8ada1'; g.fill();
    for (const k of [-.25, .25]) line(g, cx, top + 2, cx + k * w, y1, 'rgba(60,50,40,.25)', 1.2);
    g.fillStyle = '#8f8478'; g.fillRect(cx - w / 2, y1, w, H * .025);
    g.beginPath(); g.moveTo(cx - w / 2, y1); g.lineTo(cx, top); g.lineTo(cx + w / 2, y1); g.strokeStyle = ink; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
    g.beginPath(); g.moveTo(cx - w / 2, y1); g.lineTo(cx - w / 2, valB);
    for (let i = 0; i < 8; i++) g.arc(cx - w / 2 + (i + .5) * w / 8, valB, w / 16, Math.PI, 0, true);
    g.lineTo(cx + w / 2, y1); g.closePath(); g.fillStyle = '#8f8478'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(255,240,220,.22)'; g.fillRect(cx - w / 2 + 2, y1 + 2, w - 4, 2);
    line(g, cx, top - H * .014, cx, top, ink, poleW + 2); circ(g, cx, top - H * .015, poleW * .9, '#c9b45a');
  }
  function drawCafe(g) {                                      // la façade du Grand Hôtel Maury (d'après les photos de face) et la terrasse
    const F = H * .46, fy = k => F * k, BX = i => W * (.1 + i * .18), ink = DS.ink;      // 5 travées ; l'enseigne verticale à l'angle droit
    const fit = (txt, x, y, maxW, size, font, col) => { g.font = `${font} ${size}px Georgia, "Times New Roman", serif`; const w0 = g.measureText(txt).width; if (w0 > maxW) { size *= maxW / w0; g.font = `${font} ${size}px Georgia, "Times New Roman", serif`; } g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y); };
    g.fillStyle = vgrad(g, 0, F, ['#e6dccb', '#d3c8b5']); g.fillRect(0, 0, W, F);
    g.fillStyle = '#00000010'; for (let y = fy(.03); y < fy(.6); y += fy(.045)) g.fillRect(0, y, W, 1);
    const win = (x, y0, h0, ww) => {
      rr(g, x - ww / 2 - 3, y0 - 3, ww + 6, h0 + 6, 2, '#c3b9a4', ink, 1.3); rr(g, x - ww / 2, y0, ww, h0, 1, '#3a4652');
      g.save(); rrect(g, x - ww / 2, y0, ww, h0, 1); g.clip(); g.fillStyle = 'rgba(190,220,240,.22)'; g.beginPath(); g.moveTo(x - ww / 2, y0 + h0); g.lineTo(x - ww * .05, y0); g.lineTo(x + ww * .2, y0); g.lineTo(x - ww / 2 + ww * .25, y0 + h0); g.closePath(); g.fill(); g.restore();
      rr(g, x - ww / 2, y0, ww, h0 * .45, 1, '#efe6d2'); g.fillStyle = '#00000018'; g.fillRect(x - ww / 2, y0 + h0 * .45 - 2, ww, 2);
      line(g, x, y0 + h0 * .45, x, y0 + h0, '#c9c2b4', 1.4);
      rr(g, x - ww / 2 - 2, y0 + h0 - 4, ww + 4, 6, 2, '#3b3631', ink, 1);
      for (let k = 0; k < 7; k++) { const fx0 = x - ww / 2 + 2 + k * (ww - 4) / 6, fy0 = y0 + h0 - 6 + (k % 2) * 2, r = Math.max(2, ww * .1); circ(g, fx0, fy0, r + 1, ink); circ(g, fx0, fy0, r, ['#e8283f', '#3c8a39', '#f04a64', '#2f7a33'][k % 4]); }
    };
    for (let i = 0; i < 5; i++) win(BX(i), -fy(.06), fy(.2), W * .085);
    rr(g, -2, fy(.2), W + 4, fy(.1), 0, '#ebe4d6', ink, 1.5); g.fillStyle = '#00000018'; g.fillRect(0, fy(.3), W, 3);
    g.save(); g.shadowColor = '#00000055'; g.shadowOffsetX = 1; g.shadowOffsetY = 1.5; g.shadowBlur = 1;
    fit('GRAND HOTEL MAURY', W * .45, fy(.252), W * .74, fy(.075), '700', '#6e6455'); g.restore();
    for (let i = 0; i < 5; i++) win(BX(i), fy(.33), fy(.19), W * .085);
    g.fillStyle = '#6b7178'; g.fillRect(0, fy(.535), W, fy(.07));
    g.fillStyle = '#b4c6d299'; for (let i = 0; i < 12; i++) g.fillRect(i * W / 12 + 2, fy(.54), W / 12 - 4, fy(.06));
    line(g, 0, fy(.535), W, fy(.535), ink, 1.6);
    for (let i = 0; i < 9; i++) { const x = W * (.05 + i * .1125); for (const [dx, dy, r] of [[0, -.02, .028], [-.022, 0, .022], [.022, 0, .022]]) circ(g, x + dx * W, fy(.535) + dy * F, r * W + 1.2, ink); for (const [dx, dy, r] of [[0, -.02, .028], [-.022, 0, .022], [.022, 0, .022]]) circ(g, x + dx * W, fy(.535) + dy * F, r * W, i % 2 ? '#3d7f3a' : '#4c8c3c'); circ(g, x + W * .01, fy(.522), W * .009, '#e8283f'); circ(g, x - W * .012, fy(.53), W * .008, '#f04a64'); }
    rr(g, -2, fy(.6), W + 4, fy(.075), 0, '#2b2f34', ink, 1.6);
    const sign = (cx, w, y0, h) => { rr(g, cx - w / 2, y0, w, h, 3, '#6b5876', ink, 1.6); rr(g, cx - w / 2 + 3, y0 + 3, w - 6, h - 6, 2, null, '#d8d0de', 1); rr(g, cx - w / 2 + 3, y0 + 3, w - 6, h * .28, 2, 'rgba(255,255,255,.12)'); };
    for (const cx of [.18, .72]) { sign(W * cx, W * .25, fy(.608), fy(.058)); fit('Grand Café', W * cx, fy(.638), W * .21, fy(.042), 'italic 700', '#ffffff'); }
    sign(W * .45, W * .2, fy(.585), fy(.105)); fit('GRAND HOTEL', W * .45, fy(.612), W * .16, fy(.024), '700', '#f1ecf4'); fit('MAURY', W * .45, fy(.655), W * .16, fy(.045), '700', '#ffffff');
    const vx = W * .935, vw = W * .06, v0 = fy(.03), v1 = fy(.58);
    line(g, vx - vw / 2 - 3, v0 + 6, vx - vw / 2 - 3, v1 - 6, '#2b2f34', 2);
    rr(g, vx - vw / 2 - 1.5, v0 - 1.5, vw + 3, v1 - v0 + 3, 4, ink); rr(g, vx - vw / 2, v0, vw, v1 - v0, 3, '#232b27', '#c9b45a', 1.5);
    const letters = [...'GRAND', ' ', ...'HOTEL'], lh = (v1 - v0 - 8) / letters.length;
    g.save(); g.shadowColor = 'rgba(255,210,80,.7)'; g.shadowBlur = 6;
    g.font = `700 ${Math.min(vw * .62, lh * .86)}px Georgia, serif`; g.fillStyle = '#ffd95a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    letters.forEach((ch, i) => g.fillText(ch, vx, v0 + 4 + lh * (i + .5))); g.restore();
    // le rez-de-chaussée sous la marquise : vitrines, lumière chaude et rouge du café, ardoises
    g.fillStyle = vgrad(g, fy(.675), F, ['#1b1a1a', '#2a2826']); g.fillRect(0, fy(.675), W, F - fy(.675));
    for (const [x0, x1] of [[.03, .2], [.24, .39], [.51, .66], [.7, .87]]) {
      const gl = g.createLinearGradient(0, fy(.7), 0, F); gl.addColorStop(0, '#c0482c'); gl.addColorStop(.55, '#f59a48'); gl.addColorStop(1, '#6a2b1b');
      g.fillStyle = gl; g.fillRect(W * x0, fy(.705), W * (x1 - x0), F - fy(.715)); line(g, W * (x0 + x1) / 2, fy(.705), W * (x0 + x1) / 2, F, '#1b1a1a', 2);
      for (const k of [.3, .75]) { circ(g, W * lerp(x0, x1, k), fy(.79), W * .012, 'rgba(255,236,170,.9)'); circ(g, W * lerp(x0, x1, k), fy(.79), W * .03, 'rgba(255,200,110,.25)'); }
    }
    rr(g, W * .41, fy(.695), W * .08, F - fy(.695), 1, '#121111', ink, 1.2); circ(g, W * .475, fy(.85), 1.6, '#c9b45a');
    rr(g, W * .885, fy(.675), W * .115, F - fy(.675), 0, '#24221f');
    for (const x of [.22, .685]) { rr(g, W * x - W * .022, fy(.77), W * .044, fy(.12), 2, '#222b26', '#6b5a43', 1.2); for (let k = 0; k < 4; k++) line(g, W * x - W * .013, fy(.795) + k * fy(.022), W * x + W * (.01 - (k % 2) * .007), fy(.795) + k * fy(.022), '#dedbd0', 1); }
    // la lumière d'une fin d'après-midi : chaude en haut à gauche
    const sun = g.createLinearGradient(0, 0, W, F); sun.addColorStop(0, 'rgba(255,206,120,.26)'); sun.addColorStop(.55, 'rgba(255,206,120,.05)'); sun.addColorStop(1, 'rgba(60,30,70,.12)'); g.fillStyle = sun; g.fillRect(0, 0, W, F);
    // la terrasse : dalles de pierre chaude en perspective, chacune un peu différente
    g.fillStyle = vgrad(g, F, H, ['#b7a88f', '#d6c8ae', '#e4d8c1']); g.fillRect(0, F, W, H - F);
    const ry = i => F + (H - F) * Math.pow(i / 10, 1.35), cxAt = (j, y) => W / 2 + j * W * lerp(.06, .2, (y - F) / (H - F)), rnd = mulberry(77);
    for (let i = 0; i < 10; i++) for (let j = -9; j < 9; j++) { const a = rnd(); if (a < .35) continue; const y0 = ry(i), y1 = ry(i + 1); g.beginPath(); g.moveTo(cxAt(j, y0), y0); g.lineTo(cxAt(j + 1, y0), y0); g.lineTo(cxAt(j + 1, y1), y1); g.lineTo(cxAt(j, y1), y1); g.closePath(); g.fillStyle = a < .7 ? 'rgba(255,250,235,.12)' : 'rgba(90,70,50,.07)'; g.fill(); }
    g.strokeStyle = '#a29079'; g.lineWidth = 1.2;
    for (let i = 1; i < 10; i++) { const y = ry(i); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .06, F); g.lineTo(W / 2 + i * W * .2, H); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 1; for (let i = 1; i < 10; i++) { const y = ry(i) + 1.2; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    g.fillStyle = vgrad(g, F, F + H * .06, ['rgba(50,30,40,.38)', 'rgba(50,30,40,0)']); g.fillRect(0, F, W, H * .06);
    const pool = g.createRadialGradient(W * .3, H * .7, 0, W * .3, H * .7, W * .75); pool.addColorStop(0, 'rgba(255,230,170,.16)'); pool.addColorStop(1, 'rgba(255,230,170,0)'); g.fillStyle = pool; g.fillRect(0, F, W, H - F);
    for (const x of [.17, .5, .83]) parasol(g, W * x, H * .49, W * .31);
    // la guirlande de guinguette entre les parasols
    const pts = [[-.02, .37], [.17, .335], [.5, .335], [.83, .335], [1.02, .37]];
    for (let s = 0; s < pts.length - 1; s++) {
      const [ax, ay] = pts[s], [bx, by] = pts[s + 1], sag = H * .03, P2 = k => [lerp(ax, bx, k) * W, lerp(ay, by, k) * H + Math.sin(k * Math.PI) * sag];
      g.beginPath(); for (let i = 0; i <= 16; i++) { const [x, y] = P2(i / 16); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke();
      for (let i = 1; i < 6; i++) { const [x, y] = P2(i / 6), r = W * .009; const gl = g.createRadialGradient(x, y + r, 0, x, y + r, r * 4); gl.addColorStop(0, 'rgba(255,220,130,.5)'); gl.addColorStop(1, 'rgba(255,220,130,0)'); g.fillStyle = gl; g.fillRect(x - r * 4, y - r * 3, r * 8, r * 8); circ(g, x, y + r, r + 1, ink); circ(g, x, y + r, r, (i + s) % 3 ? '#ffe58a' : '#fff3c9'); circ(g, x - r * .3, y + r * .6, r * .3, '#fff'); }
    }
  }
  function blindCanvas(g) {                                   // le store de la terrasse (toile rayée mauve, comme les enseignes), dessiné une fois
    const k = dsK(g); let c = BLC.c;
    if (c && c._k === k && c._w === W) return c;
    c = BLC.c = document.createElement('canvas'); c.width = Math.ceil(W * k); c.height = Math.ceil(H * k); c._k = k; c._w = W;
    const x = c.getContext('2d'); x.scale(k, k);
    const n = 9, sw = W / n;
    for (let i = 0; i < n; i++) { const x0 = i * sw, col = i % 2 ? '#5d4769' : '#4c3958', gr = x.createLinearGradient(x0, 0, x0 + sw, 0); gr.addColorStop(0, shade(col, .1)); gr.addColorStop(.45, col); gr.addColorStop(1, shade(col, -.14)); x.fillStyle = gr; x.fillRect(x0, 0, sw + 1, H); }
    x.fillStyle = 'rgba(255,236,210,.2)'; for (let i = 1; i < n; i++) x.fillRect(i * sw - 1, 0, 2, H);
    x.fillStyle = 'rgba(255,255,255,.035)'; for (let y = 0; y < H; y += 7) x.fillRect(0, y, W, 1);
    const ey = H * .915, er = W * .085;                       // le médaillon « Grand Café Maury », en bas de la toile
    x.globalAlpha = .55; circ(x, W / 2, ey, er + 3, 'rgba(20,10,30,.35)'); x.globalAlpha = 1;
    x.beginPath(); x.arc(W / 2, ey, er, 0, Math.PI * 2); x.strokeStyle = 'rgba(255,236,210,.45)'; x.lineWidth = 2.5; x.stroke();
    x.beginPath(); x.arc(W / 2, ey, er * .82, 0, Math.PI * 2); x.strokeStyle = 'rgba(255,236,210,.25)'; x.lineWidth = 1.2; x.stroke();
    x.font = `italic 700 ${er * .42}px Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(255,236,210,.6)'; x.fillText('Grand Café', W / 2, ey - er * .12);
    x.font = `700 ${er * .26}px Georgia, serif`; x.fillText('M A U R Y', W / 2, ey + er * .34);
    dsGrain(x, W, H, .05);
    return c;
  }
  function blind(g, k) {
    if (k <= 0) return;
    const h = H * k, ink = DS.ink;
    g.drawImage(blindCanvas(g), 0, h - H, W, H);
    g.fillStyle = vgrad(g, 0, H * .02, ['rgba(10,5,20,.45)', 'rgba(10,5,20,0)']); g.fillRect(0, 0, W, H * .02);
    if (h > H - 2) return;
    const n = 18, sr = W / n / 2;                             // les festons crème qui pendent sous la barre
    g.beginPath(); g.moveTo(0, h); for (let i = 0; i < n; i++) g.arc((i + .5) * W / n, h, sr, Math.PI, 0, true); g.lineTo(W, h - 2); g.lineTo(0, h - 2); g.closePath();
    g.fillStyle = '#efe2c6'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    g.fillStyle = 'rgba(20,14,50,.2)'; g.fillRect(0, h + sr, W, 3);
    rr(g, -4, h - H * .016, W + 8, H * .02, H * .01, '#d9b25a', ink, 2); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(0, h - H * .013, W, 2);
  }
  function pigeons(g, t) {                                    // deux pigeons qui se baladent au bord de la terrasse
    for (let i = 0; i < 2; i++) {
      const u = ((t * (.05 + i * .013) + i * .55) % 1.3) - .15, dir = i ? -1 : 1, x = (dir > 0 ? u : 1 - u) * W, sz = W * .022, gy = H * (.975 - i * .013), st = Math.sin(t * 9 + i * 2), y = gy - sz * .8 - Math.abs(st) * sz * .2;
      dsShadow(g, x, gy, sz * 1.4, sz * .32, .28);
      line(g, x - sz * .15, y + sz * .3, x - sz * .2 + st * sz * .25, gy, '#e0805e', Math.max(1.2, sz * .14)); line(g, x + sz * .15, y + sz * .3, x + sz * .2 - st * sz * .25, gy, '#e0805e', Math.max(1.2, sz * .14));
      atPigeon(g, x, y, sz, dir, -.0056);
    }
  }
  return {sc, drawTable, drawPlant, parasol, drawCafe, blindCanvas, blind, pigeons};
}
function chaisesScene(cfg, q) {
  let W, H, plan, S, kp, fx, ban, D, plan2 = null, typedAt = 0; const L = mkLoud(), BG = {}, me = (q && q.n) || 'Reda';
  const sc = y => chKd(y) * W * .135;                          // la taille d'un objet selon sa profondeur
  const RI = () => Math.min(CH_R - 1, S.r);
  function badge(g, c, i, k) {                                // la pastille numérotée qui saute sur chaque chaise à la correction
    const s = sc(c.y), x = c.x * W, y = c.y * H - s * 1.12, r = Math.max(9, s * .21), p = k < .5 ? easeOut(k / .5) * 1.2 : 1.2 - .2 * clamp01((k - .5) / .5);
    g.save(); g.translate(x, y); g.scale(p, p);
    circ(g, 0, 3, r + 2, 'rgba(20,14,50,.3)'); circ(g, 0, 0, r + 2.2, DS.ink); circ(g, 0, 0, r, DS.gold);
    g.beginPath(); g.ellipse(-r * .22, -r * .38, r * .52, r * .26, -.35, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill();
    dsText(g, String(i), 0, 1, r * (i > 9 ? .98 : 1.12), DS.ink, {sh: false});
    g.restore();
  }
  const ROUND = () => plan[RI()];
  function go(ph, t) { S.ph = ph; S.phT = t; }
  function verdict(p, n, val) {
    if (p === 3) ban.show('Pile juste !', DS.good, '+3'); else if (p === 1) ban.show('À 1 près !', DS.gold, '+1'); else ban.show(val == null ? 'Trop tard…' : 'Raté !', DS.bad, `il y en avait ${n}`);
  }
  function answer(t, val) {
    if (S.ph !== 'ask') return;
    const n = ROUND().n, d = val == null ? 99 : Math.abs(val - n), p = d === 0 ? 3 : d === 1 ? 1 : 0;
    S.ans[S.r] = val == null ? -1 : val; S.pts += p; S.ms += Math.round(Math.min(CH_ASK, t - S.phT) * 1000);
    go('rev', t); verdict(p, n, val);
    if (p === 3) { L.snd('quizOk'); L.vib(30); fx.burst(W / 2, H * .3, 26, {kind: 'confetti', cols: [DS.gold, DS.good, '#fff', '#ff7aa8'], sp: 260, up: 160, life: 1.2}); }
    else if (p === 1) { L.snd('ding'); fx.burst(W / 2, H * .3, 10, {kind: 'star', cols: [DS.gold, '#fff6b0'], sp: 170, life: .8, grav: 160, sz: 6}); }
    else { L.snd('quizKo'); L.vib(80); }
  }
  const FIX = CH_SHOWS.reduce((a, b) => a + b, 0) + CH_R * (CH_IN + CH_REV);
  return {
    dur: FIX + CH_R * CH_ASK + .5, hint: 'Compte les chaises, puis tape le nombre', skin: 'ds',
    init(w, h) { W = w; H = h; D = chDecor(W, H); plan = chaisesPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, typed: '', ans: [], pts: 0, ms: 0}; kp = keypad(W, H * .4, H * .52); fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.ph !== 'ask') return;
      const b = kp.hit(x, y); if (!b) return;
      b.p = 1; vib(8);
      if (b.k === 'OK') { if (S.typed) { SND.stamp(); answer(t, +S.typed); } return; }
      if (b.k === '⌫') { S.typed = S.typed.slice(0, -1); SND.click(); return; }
      if (S.typed.length < 2) { S.typed = (S.typed === '0' ? '' : S.typed) + b.k; SND.click(); typedAt = t; }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = phOf(S, t), shw = chShow(S.r);
      if (this.mode === 'ai' && S.ph === 'ask' && plan2) {
        const want = plan2[S.r];
        if (e > want.t * .45 && !S.typed) S.typed = String(want.v).slice(0, 1);
        if (e > want.t * .7) S.typed = String(want.v);
        if (e >= want.t) answer(S.phT + want.t, want.v);          // à l'instant prévu, pas à l'image d'après
      }
      if (S.ph === 'in' && e >= CH_IN) go('show', S.phT + CH_IN);
      else if (S.ph === 'show' && e >= shw) { go('ask', S.phT + shw); S.typed = ''; }
      else if (S.ph === 'ask' && e >= CH_ASK) answer(t, S.typed ? +S.typed : null);
      else if (S.ph === 'rev' && e >= CH_REV) { if (S.r >= CH_R - 1) { this.over = true; S.ph = 'end'; } else { S.r++; S.typed = ''; go('in', S.phT + CH_REV); } }
    },
    bar(t) { const e = phOf(S, t), shw = chShow(S.r); return S.ph === 'show' ? 1 - e / shw : S.ph === 'ask' ? 1 - e / CH_ASK : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t), ri = RI(), P = ROUND(), shw = chShow(ri), key = 'm' + ri, clean = !!window.__thumbClean;
      for (const kk in BG) if (kk !== key) delete BG[kk];       // une seule terrasse en mémoire à la fois
      bgLayer(g, W, H, BG, key, x => { D.drawCafe(x); for (const o of P.objs) { if (o.k === 'table') D.drawTable(x, o); else if (o.k === 'plant') D.drawPlant(x, o); else chSticker(x, o.x * W, o.y * H, sc(o.y) * 1.05, o.yaw); } dsGrain(x, W, H, .045); dsVignette(x, W, H, .24); });
      const rev = S.ph === 'rev' || S.ph === 'end';
      D.pigeons(g, t);
      let hiN = 0;
      if (rev) P.chairs.forEach((o, i) => { const at = .3 + i * Math.min(.09, 1.1 / P.n); if (e >= at) { badge(g, o, i + 1, clamp01((e - at) / .25)); hiN = i + 1; } });
      // le store : baissé à l'annonce, il remonte, redescend à la fin du temps, remonte pour la correction
      let k = 0;
      if (S.ph === 'in') k = 1; else if (S.ph === 'show') k = e < .22 ? 1 - easeOut(e / .22) : e > shw - .22 ? easeIO((e - shw + .22) / .22) : 0;
      else if (S.ph === 'ask') k = 1; else if (rev) k = 1 - easeOut(e / .3);
      D.blind(g, k);
      if (S.ph === 'in') {
        const pk = e < .28 ? .55 + .55 * easeOut(e / .28) : 1.1 - .1 * clamp01((e - .28) / .15), cy = H * .4, pw = W * .78, ph = H * .2;
        g.save(); g.translate(W / 2, cy); g.scale(pk, pk);
        dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
        dsText(g, `MANCHE ${ri + 1}/${CH_R}`, 0, -ph * .24, W * .1, DS.gold, {out: DS.ink, ow: W * .018, sh: 'rgba(20,14,50,.45)'});
        dsText(g, ri < 3 ? 'Compte les chaises de la terrasse !' : ri === 3 ? 'Encore plus de chaises… et moins de temps !' : 'Dernière manche : ça va très vite !', 0, ph * .04, W * .042, DS.ink, {f: DS.body, w: 800, sh: false, mw: pw * .9});
        for (let i = 0; i < CH_R; i++) {                          // les 5 manches : les points déjà gagnés, celle en cours qui pulse
          const x = (i - (CH_R - 1) / 2) * W * .12, y = ph * .3, a = S.ans[i], done = i < ri, p = done ? (Math.abs((a == null ? -99 : a) - plan[i].n) === 0 ? 3 : Math.abs((a == null ? -99 : a) - plan[i].n) === 1 ? 1 : 0) : 0, r = W * .04 * (i === ri ? 1 + Math.sin(t * 8) * .08 : 1);
          circ(g, x, y + 3, r + 2, 'rgba(20,14,50,.25)'); circ(g, x, y, r + 2.2, DS.ink); circ(g, x, y, r, done ? (p === 3 ? DS.good : p ? DS.gold : DS.bad) : i === ri ? '#fff3c0' : '#e6dfd0');
          dsText(g, done ? (p ? '+' + p : '0') : String(i + 1), x, y + 1, r * (done ? .9 : 1), done && p !== 1 ? '#fff' : DS.ink, {sh: false});
        }
        g.restore();
        if (ri >= 3) { const s2 = shw.toFixed(1).replace('.0', '').replace('.', ','); dsPill(g, W / 2, cy + ph * .5 + H * .045, H * .042, `${s2} s pour regarder · jusqu’à ${CH_N[ri][1]} chaises`, {fill: DS.bad, col: '#fff', s: pk}); }
      } else if (S.ph === 'show' && !clean) {
        const left = Math.max(0, shw - e);
        dsPill(g, W / 2, H * .042, H * .048, `Manche ${ri + 1}/${CH_R} · regarde bien ! ${Math.ceil(left)} s`, {icon: chEye, col: left < 1.2 ? '#d8323e' : DS.ink});
      } else if (S.ph === 'ask') {
        const left = Math.max(0, CH_ASK - e), mood = S.typed ? 'ok' : left < 2.5 ? 'wait' : e < 1.3 ? 'talk' : 'idle';
        const bs = W * .062, bx = W * .15, by = H * .335;
        dsBust(g, bx, by, bs, CH_GARCON, t, mood); chBowTie(g, bx, by, bs, t, mood);
        dsBubble(g, W * .3, H * .028, W * .64, H * .078, [W * .21, H * .2]);
        dsText(g, 'Combien de chaises ?', W * .62, H * .067, W * .064, DS.ink, {sh: false, mw: W * .58});
        // l'ardoise du café : le nombre tapé, à la craie
        const sx = W * .31, sy = H * .135, sw = W * .38, sh = H * .2, fr = W * .022;
        dsShadow(g, sx + sw / 2, sy + sh + H * .012, sw * .55, H * .012, .35);
        rr(g, sx - 1.5, sy - 1.5, sw + 3, sh + 3, 12, DS.ink); rr(g, sx, sy, sw, sh, 11, '#a8703f'); rr(g, sx + 2, sy + 2, sw - 4, sh * .12, 8, 'rgba(255,255,255,.2)');
        rr(g, sx + fr, sy + fr, sw - 2 * fr, sh - 2 * fr, 6, '#2e3a35', DS.ink, 1.6);
        g.save(); rrect(g, sx + fr, sy + fr, sw - 2 * fr, sh - 2 * fr, 6); g.clip(); ell(g, sx + sw * .3, sy + sh * .35, sw * .3, sh * .2, 'rgba(255,255,255,.05)'); ell(g, sx + sw * .7, sy + sh * .7, sw * .25, sh * .15, 'rgba(255,255,255,.04)'); g.restore();
        const blink = !S.typed && Math.floor(t * 2.5) % 2 === 0, pop = S.typed ? 1 + .18 * Math.max(0, 1 - (t - typedAt) / .18) : 1;
        if (S.typed || blink) { g.save(); g.translate(W / 2, sy + sh * .45); g.scale(pop, pop); dsText(g, S.typed || '?', 0, 0, sh * .5, S.typed ? '#f6f2e6' : 'rgba(246,242,230,.4)', {f: DS.hand, w: 400, sh: 'rgba(0,0,0,.3)'}); g.restore(); }
        dsText(g, 'chaises', W / 2, sy + sh * .8, sh * .13, 'rgba(246,242,230,.7)', {f: DS.hand, w: 400, sh: false});
        // le chrono en anneau
        const tx0 = W * .845, ty0 = sy + sh * .5, tr = W * .062, fr2 = left / CH_ASK, hot = left < 2.5;
        circ(g, tx0, ty0 + 3, tr + 3, 'rgba(20,14,50,.25)'); circ(g, tx0, ty0, tr + 2.4, DS.ink); circ(g, tx0, ty0, tr, DS.paper);
        g.beginPath(); g.arc(tx0, ty0, tr * .78, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fr2); g.strokeStyle = hot ? DS.bad : DS.good; g.lineWidth = tr * .26; g.lineCap = 'round'; g.stroke();
        dsText(g, String(Math.ceil(left)), tx0, ty0 + 1, tr * (hot ? .8 + Math.sin(t * 14) * .05 : .78), hot ? '#d8323e' : DS.ink, {sh: false});
        kp.draw(g, dt, !!S.typed);
      } else if (rev && !clean) {
        const n = P.n, a = S.ans[ri], done = hiN >= n, d = a == null || a < 0 ? 99 : Math.abs(a - n), px = W * .07, py = H * .016, pw = W * .86, ph = H * .095;
        dsPanel(g, px, py, pw, ph, {fill: DS.paper, r: 18, lip: 5});
        dsPortrait(g, me, px + ph * .55, py + ph * .5, ph * .3);
        const cx = px + ph * 1.05 + (pw - ph * 1.05) / 2;
        dsText(g, `${hiN} chaise${hiN > 1 ? 's' : ''}${done ? ' !' : '…'}`, cx, py + ph * .32, ph * .36, DS.ink, {sh: false});
        dsPill(g, cx, py + ph * .74, ph * .36, a == null || a < 0 ? 'pas de réponse' : `ta réponse : ${a}`, {fill: !done ? '#e6dfd0' : d === 0 ? DS.good : d === 1 ? DS.gold : DS.bad, col: !done || d === 1 ? DS.ink : '#fff'});
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.pts * 100000 + Math.max(0, 99999 - S.ms), live: () => S.pts,
    scoreTxt: () => `${ic('chair')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100000)} point${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, S.r, ['in', 'show', 'ask', 'rev', 'end'].indexOf(S.ph), S.phT, S.typed ? +S.typed : -1, S.pts, ...Array.from({length: CH_R}, (_, i) => S.ans[i] == null ? -2 : S.ans[i]), S.ms],
    apply(a) {
      const [, r, ph, phT, ty, pts, ...rest] = a, an = rest.slice(0, CH_R), was = S.ph + S.r; S.ms = rest[CH_R] || 0;
      S.r = r; S.ph = ['in', 'show', 'ask', 'rev', 'end'][ph] || 'in'; S.phT = phT; S.typed = ty >= 0 ? String(ty) : ''; S.ans = an.map(x => x === -2 ? undefined : x);
      if (S.ph === 'rev' && was !== 'rev' + r) { const dd = pts - S.pts; verdict(dd, ROUND().n, S.ans[r] == null || S.ans[r] < 0 ? null : S.ans[r]); }
      S.pts = pts;
    },
    ai(v, salt = 1) {                                          // un bot : il répond juste, à 1 près, ou à côté, pour faire ses points
      const pts = Math.floor(v / 100000), ms = 99999 - v % 100000, r = seedR(cfg, 31 + salt), O = [0, 1, 3];
      let best = null;
      for (let m = 0; m < Math.pow(3, CH_R); m++) { const p = []; let mm = m, s = 0; for (let i = 0; i < CH_R; i++) { p.push(O[mm % 3]); s += O[mm % 3]; mm = Math.floor(mm / 3); } const d = Math.abs(s - pts) * 10 + r(); if (s <= pts && (!best || d < best.d)) best = {d, p}; }
      // les temps de réponse (en ms) font pile « ms » au total : c'est ce qui départage, il doit tomber juste pour les spectateurs
      const lo = 300, hi = CH_ASK * 1000, w = Array.from({length: CH_R}, () => .8 + r() * .4), tt = [];
      let rest = Math.max(CH_R * lo, Math.min(CH_R * hi, ms));
      for (let i = 0; i < CH_R; i++) { const left = CH_R - 1 - i, x = i === CH_R - 1 ? rest : Math.max(lo, Math.min(hi, Math.round(rest * w[i] / (w.slice(i).reduce((a, b) => a + b, 0))), rest - left * lo)); const y = Math.max(rest - left * hi, x); tt.push(y); rest -= y; }
      plan2 = best.p.map((p, i) => { const n = plan[i].n, off = p === 3 ? 0 : p === 1 ? (r() < .5 ? -1 : 1) : (r() < .5 ? -1 : 1) * (2 + Math.floor(r() * 3)); return {v: Math.max(0, n + off), t: tt[i] / 1000}; });
    },
  };
}

// ---------------------------------------------------------------- les fiches des jeux des lieux (complétées plus bas)
const PLACE_GAMES = {};
const CH_FIXMS = (CH_SHOWS.reduce((a, b) => a + b, 0) + CH_R * (CH_IN + CH_REV)) * 1000;
PLACE_GAMES.chaises = {
  name: 'Les chaises de la terrasse', rule: 'La terrasse du Café Maury s’affiche quelques secondes, puis le store tombe. Combien y avait-il de chaises ? Pile juste : 3 points, à 1 près : 1 point. 5 manches, de plus en plus dures : toujours plus de chaises, et moins de temps pour les voir.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, CH_R * 3 * 100000 + 99999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100000) + ' pt' + (Math.floor(v / 100000) > 1 ? 's' : ''), sub: v => 'réponses en ' + mgSec(99999 - v % 100000) + ' s',
  bot: () => { let p = 0, ms = 0; for (let i = 0; i < CH_R; i++) { const x = R(); p += x < .44 - i * .065 ? 3 : x < .82 - i * .055 ? 1 : 0; ms += 1500 + R() * 2400; } return p * 100000 + Math.max(0, 99999 - Math.round(ms)); },
  sim: (v, c, t) => { const ms = 99999 - v % 100000, end = CH_FIXMS + ms; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100000) * Math.max(0, t) / end)}; },
  dur: v => CH_FIXMS + (99999 - v % 100000) + 200,
  viz: s => lanePts(ic('chair'), s, 15), scene: chaisesScene,
};
