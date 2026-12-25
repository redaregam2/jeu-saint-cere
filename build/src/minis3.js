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
  corde: ['Collège Jean Lurçat', {place: 'college', zoom: .85, az: .5}], sac: ['Jardin public', {place: 'jardin', zoom: .5, az: .4, pol: .88}], flechettes: ['Café Maury', {spot: 'cafe', az: 2.3, zoom: 1.25}],
  tireuse: ['Café Maury', {spot: 'cafe', az: 1.05, zoom: 1.15}], commande: ['Café Maury', {spot: 'cafe', az: 1.45, zoom: 1.2}], pong: ['Café Maury', {spot: 'cafe', az: 1.8, zoom: 1.3}],
  golf: ['Golf de Montal', {place: 'golf', zoom: .55, near: .3, az: .3, pol: .78}],
  memo: ['Le mur du Café Maury', {spot: 'cafe', az: 2.0, zoom: 1.2}],
  cave: ['La cave du Café Maury', {spot: 'cafe', az: .3, zoom: 1.25}], banda: ['Place du Mercadial', {place: 'mercadial', zoom: .45, az: .6, pol: .92}], peche: ['Les bords de la Bave', {place: 'cascade', az: .8, zoom: .9}],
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
  mgShow(`<div class="mg-fly"><div class="mf-card">${g.ico}<div><small>${ic('map-pin')} ${esc(P[0])}</small><b>${esc(g.name)}</b></div></div></div>`, 'fly');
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
function tx(g, s, x, y, sz, col, o = {}) {
  g.font = `${o.w || 400} ${sz}px ${o.f || '"Titan One"'}`; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'middle';
  if (o.mw) { const w0 = g.measureText(s).width; if (w0 > o.mw) { sz *= o.mw / w0; g.font = `${o.w || 400} ${sz}px ${o.f || '"Titan One"'}`; } }   // mw : largeur maxi
  if (o.st !== false) { g.lineJoin = 'round'; g.lineWidth = o.sw || Math.max(3, sz * .2); g.strokeStyle = o.st || MINK; g.strokeText(s, x, y); }
  g.fillStyle = col || '#fff'; g.fillText(s, x, y);
}
const txf = (g, s, x, y, sz, col, o = {}) => tx(g, s, x, y, sz, col, {f: 'Fredoka', w: 600, st: false, ...o});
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
function mkBanner() {
  let b = null;
  return {
    show(txt, col, sub, life = 1.15) { b = {txt, col, sub, t: 0, life}; },
    draw(g, W, y, dt, sz = 34) {
      if (!b || window.__thumbClean) return; b.t += dt; if (b.t > b.life) { b = null; return; }   // (__thumbClean : les vignettes de la salle d'arcade, sans les messages)
      const k = b.t, s = k < .14 ? .5 + k / .14 * .65 : k < .26 ? 1.15 - (k - .14) / .12 * .15 : 1, a = k > b.life - .25 ? (b.life - k) / .25 : 1;
      g.save(); g.globalAlpha = clamp01(a); g.translate(W / 2, y); g.scale(s, s);
      tx(g, b.txt, 0, 0, sz, b.col || MGOLD, {sw: 7, mw: W * .9 / s});            // jamais coupé sur les bords : la phrase rétrécit
      if (b.sub) tx(g, b.sub, 0, sz * .95, sz * .5, '#fff', {sw: 4, mw: W * .9 / s});
      g.restore();
    },
    on: () => !!b,
    hide() { if (b && b.t < b.life - .25) b.t = b.life - .25; },
  };
}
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
        const d = 5 * (1 - b.p), ok = b.k === 'OK', del = b.k === '⌫';
        rr(g, b.x, b.y + 5, b.w, b.h, 14, ok ? (okOn ? '#1f8a45' : '#566078') : '#1b2763');
        rr(g, b.x, b.y + 5 - d, b.w, b.h, 14, ok ? (okOn ? '#36c46a' : '#7c86a0') : del ? '#e9edf7' : '#ffffff');
        tx(g, del ? '←' : b.k, b.x + b.w / 2, b.y + 5 - d + b.h / 2 + 1, b.h * (ok ? .42 : .5), ok ? '#fff' : MINK, {st: false});
      }
    },
  };
}
// une scène « à manches » : phases chronométrées (on avance tout seul, ou quand le joueur valide)
const phOf = (S, t) => t - S.phT;
// les sons et vibrations : seulement chez celui qui joue (pas sur les mini-écrans des spectateurs)
function mkLoud() { const L = {quiet: false, snd(f, ...a) { if (!L.quiet && SND[f]) SND[f](...a); }, vib(p) { if (!L.quiet) vib(p); }}; return L; }

// ================================================================ 1. CAFÉ MAURY : « Les chaises de la terrasse »
// La terrasse s'affiche 3 secondes, puis le rideau tombe : combien y avait-il de chaises ? 3 manches, de plus en plus dur.
const CH_SHOW = 3.4, CH_ASK = 7, CH_IN = .9, CH_REV = 2.1, CH_N = [[5, 8], [9, 13], [13, 18]];
const CH_YAW = {L: Math.PI / 2, R: -Math.PI / 2, B: 0, F: Math.PI};       // assise tournée vers la table
const chKd = y => .62 + .72 * (y - .45) / .5;              // la taille selon la profondeur (loin = petit)
function chaisesPlan(seed) {                    // les 3 terrasses : des rangées de tables, 0 à 3 chaises autour (coordonnées 0..1)
  const r = mulberry(seed);
  return CH_N.map(([a, b], ri) => {
    const n = a + Math.floor(r() * (b - a + 1)), objs = [], chairs = [], slots = [];
    [[.5, 3], [.6, 3], [.705, 2], [.8, 2], [.905, 2]].forEach(([y, nc], row) => {
      const xs = nc === 3 ? [.2, .5, .8] : row % 2 ? [.3, .72] : [.28, .7];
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
    for (let i = 0; i < 2 + ri; i++) objs.push({k: 'plant', x: i % 2 ? .94 + r() * .02 : .04 + r() * .02, y: .52 + (i * .37 + r() * .1) % .4, s: r()});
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
function drawMauryChair(g, x, y, s, yaw, pitch = .36) {
  const c = Math.cos(yaw), sn = Math.sin(yaw), PC = Math.cos(pitch), PS = Math.sin(pitch);
  const P = ([px, py, pz]) => { px *= 1.14; const X = px * c + pz * sn, Z = -px * sn + pz * c; return [x + X * s, y - py * s * PC + Z * s * PS, Z]; };      // un peu plus large que haut, comme le vrai
  const lw = Math.max(1.3, s * .05);
  ell(g, x, y + s * .02, s * .34, s * .1, '#0000002e');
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
function chaisesScene(cfg, q) {
  let W, H, plan, S, kp, fx, ban, plan2 = null, typedAt = 0; const L = mkLoud(), BG = {};
  const sc = y => chKd(y) * W * .135;                          // la taille d'un objet selon sa profondeur
  function drawChair(g, c, hi) {
    const s = sc(c.y), x = c.x * W, y = c.y * H;
    if (!hi) drawMauryChair(g, x, y, s * 1.05, c.yaw);
    else { const k = clamp01(hi.k); circ(g, x, y - s * 1.12, s * .3 * (k < .3 ? k / .3 * 1.2 : 1), MGOLD); tx(g, String(hi.i), x, y - s * 1.12 + 1, s * .32, MINK, {st: false}); }
  }
  function drawTable(g, o) {                                  // les petites tables rondes noires du Maury
    const s = sc(o.y), x = o.x * W, y = o.y * H, top = y - s * .56;
    ell(g, x, y + 1, s * .28, s * .08, '#00000033');
    line(g, x, top, x, y - s * .04, '#1c1c20', Math.max(2, s * .07));
    g.beginPath(); g.moveTo(x - s * .18, y); g.lineTo(x, y - s * .09); g.lineTo(x + s * .18, y); g.strokeStyle = '#1c1c20'; g.lineWidth = Math.max(1.5, s * .045); g.stroke();
    ell(g, x, top + s * .025, s * .33, s * .1, '#121214'); ell(g, x, top, s * .33, s * .1, '#34343b'); ell(g, x - s * .07, top - s * .02, s * .14, s * .035, '#ffffff14');
    if (o.it === 'pinte') { rr(g, x + s * .04, top - s * .28, s * .13, s * .27, s * .03, '#f0b429'); rr(g, x + s * .04, top - s * .32, s * .13, s * .07, s * .03, '#fffaf2'); }
    else if (o.it === 'cafe') { ell(g, x - s * .1, top - s * .01, s * .09, s * .03, '#ffffff'); rr(g, x - s * .15, top - s * .12, s * .1, s * .1, s * .03, '#ffffff'); }
  }
  function drawPlant(g, o) {                                  // les jardinières grises, fleurs rouges ou petit arbre
    const s = sc(o.y) * 1.1, x = o.x * W, y = o.y * H;
    ell(g, x, y + 1, s * .3, s * .07, '#00000033');
    rr(g, x - s * .24, y - s * .42, s * .48, s * .42, s * .04, '#8d8a84'); rr(g, x - s * .27, y - s * .47, s * .54, s * .08, s * .03, '#a4a19a');
    if (o.s < .5) { for (const [dx, dy, r] of [[-.15, -.62, .2], [.13, -.66, .21], [0, -.8, .23], [-.04, -.55, .17], [.18, -.52, .14]]) circ(g, x + dx * s, y + dy * s, r * s, '#2f6f34'); for (const [dx, dy] of [[-.12, -.7], [.1, -.6], [0, -.9], [.2, -.75], [-.2, -.55], [.05, -.68]]) circ(g, x + dx * s, y + dy * s, s * .07, '#d81e3a'); }
    else { line(g, x, y - s * .45, x, y - s * .95, '#6b4a2b', s * .06); for (const [dx, dy, r] of [[0, -1.15, .3], [-.18, -1.02, .2], [.2, -1.0, .22], [0, -.9, .2]]) circ(g, x + dx * s, y + dy * s, r * s, '#4f8a3c'); }
  }
  function parasol(g, cx, groundY, w) {                       // les grands parasols carrés taupe
    const top = H * .325, valB = H * .375, poleW = Math.max(2, W * .008);
    line(g, cx, valB, cx, groundY, '#3b3833', poleW);
    ell(g, cx, groundY, W * .03, H * .008, '#2c2a27');
    g.beginPath(); g.moveTo(cx - w / 2, valB - H * .025); g.lineTo(cx, top); g.lineTo(cx + w / 2, valB - H * .025); g.closePath(); g.fillStyle = '#a2968a'; g.fill();
    g.beginPath(); g.moveTo(cx - w / 2, valB - H * .025); g.lineTo(cx, top); g.lineTo(cx, valB - H * .025); g.closePath(); g.fillStyle = '#b3a89c'; g.fill();
    g.fillStyle = '#8f8478'; g.fillRect(cx - w / 2, valB - H * .025, w, H * .025);
    for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(cx - w / 2 + (i + .5) * w / 8, valB, w / 16, 0, Math.PI); g.fill(); }
    line(g, cx, top - H * .012, cx, top, '#3b3833', poleW);
  }
  function drawCafe(g) {                                      // la façade du Grand Hôtel Maury (d'après les photos de face) et la terrasse
    const F = H * .46, fy = k => F * k, BX = i => W * (.1 + i * .18);      // 5 travées ; l'enseigne verticale à l'angle droit
    // un texte qui tient toujours dans sa largeur (jamais de lettres qui débordent)
    const fit = (txt, x, y, maxW, size, font, col) => { g.font = `${font} ${size}px Georgia, "Times New Roman", serif`; const w0 = g.measureText(txt).width; if (w0 > maxW) { size *= maxW / w0; g.font = `${font} ${size}px Georgia, "Times New Roman", serif`; } g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y); };
    // la pierre claire, avec ses bandeaux
    g.fillStyle = vgrad(g, 0, F, ['#dcd6ca', '#cec7b9']); g.fillRect(0, 0, W, F);
    g.fillStyle = '#00000010'; for (let y = fy(.03); y < fy(.6); y += fy(.045)) g.fillRect(0, y, W, 1);
    // une fenêtre : encadrement de pierre, store crème baissé à moitié, jardinière de géraniums
    const win = (x, y0, h0, ww) => {
      rr(g, x - ww / 2 - 3, y0 - 3, ww + 6, h0 + 6, 2, '#c3b9a4'); rr(g, x - ww / 2, y0, ww, h0, 1, '#3a434d');
      rr(g, x - ww / 2, y0, ww, h0 * .45, 1, '#ece4d2'); g.fillStyle = '#00000014'; g.fillRect(x - ww / 2, y0 + h0 * .45 - 2, ww, 2);
      line(g, x, y0 + h0 * .45, x, y0 + h0, '#c9c2b4', 1.4);
      rr(g, x - ww / 2 - 2, y0 + h0 - 4, ww + 4, 6, 2, '#3b3631');
      for (let k = 0; k < 7; k++) circ(g, x - ww / 2 + 2 + k * (ww - 4) / 6, y0 + h0 - 6 + (k % 2) * 2, Math.max(2, ww * .1), ['#d81e3a', '#3c8a39', '#e9435d', '#2f7a33'][k % 4]);
    };
    // 2e étage (coupé par le haut du cadre)
    for (let i = 0; i < 5; i++) win(BX(i), -fy(.06), fy(.2), W * .085);
    // le bandeau et le nom en lettres de métal (une seule fois, bien lisible)
    rr(g, 0, fy(.2), W, fy(.1), 0, '#e3ddd1'); g.fillStyle = '#00000016'; g.fillRect(0, fy(.3), W, 3);
    g.save(); g.shadowColor = '#00000055'; g.shadowOffsetX = 1; g.shadowOffsetY = 1.5; g.shadowBlur = 1;
    fit('GRAND HOTEL MAURY', W * .45, fy(.252), W * .74, fy(.075), '700', '#6e6455'); g.restore();
    // 1er étage
    for (let i = 0; i < 5; i++) win(BX(i), fy(.33), fy(.19), W * .085);
    // la marquise vitrée (plantes et géraniums dessus)
    g.fillStyle = '#6b7178'; g.fillRect(0, fy(.535), W, fy(.07));
    g.fillStyle = '#a8bac699'; for (let i = 0; i < 12; i++) g.fillRect(i * W / 12 + 2, fy(.54), W / 12 - 4, fy(.06));
    for (let i = 0; i < 9; i++) { const x = W * (.05 + i * .1125); for (const [dx, dy, r] of [[0, -.02, .028], [-.022, 0, .022], [.022, 0, .022]]) circ(g, x + dx * W, fy(.535) + dy * F, r * W, i % 2 ? '#3d7f3a' : '#4c8c3c'); circ(g, x + W * .01, fy(.522), W * .009, '#d81e3a'); circ(g, x - W * .012, fy(.53), W * .008, '#e9435d'); }
    // le bandeau sombre de la marquise, et ses enseignes mauves
    rr(g, -2, fy(.6), W + 4, fy(.075), 0, '#2b2f34');
    const sign = (cx, w, y0, h) => { rr(g, cx - w / 2, y0, w, h, 3, '#6b5876'); rr(g, cx - w / 2 + 2, y0 + 2, w - 4, h - 4, 2, null, '#d8d0de', 1); };
    for (const cx of [.18, .72]) { sign(W * cx, W * .25, fy(.608), fy(.058)); fit('Grand Café', W * cx, fy(.638), W * .21, fy(.042), 'italic 700', '#ffffff'); }
    sign(W * .45, W * .2, fy(.585), fy(.105)); fit('GRAND HOTEL', W * .45, fy(.612), W * .16, fy(.024), '700', '#f1ecf4'); fit('MAURY', W * .45, fy(.655), W * .16, fy(.045), '700', '#ffffff');
    // l'enseigne verticale « GRAND HOTEL », en drapeau sur l'angle droit
    const vx = W * .935, vw = W * .06, v0 = fy(.03), v1 = fy(.58);
    line(g, vx - vw / 2 - 3, v0 + 6, vx - vw / 2 - 3, v1 - 6, '#2b2f34', 2);
    rr(g, vx - vw / 2, v0, vw, v1 - v0, 3, '#232b27', '#c9b45a', 1.5);
    const letters = [...'GRAND', ' ', ...'HOTEL'], lh = (v1 - v0 - 8) / letters.length;
    g.font = `700 ${Math.min(vw * .62, lh * .86)}px Georgia, serif`; g.fillStyle = '#f2d24a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    letters.forEach((ch, i) => g.fillText(ch, vx, v0 + 4 + lh * (i + .5)));
    // le rez-de-chaussée sous la marquise : vitrines, lumière chaude et rouge du café, ardoises
    g.fillStyle = vgrad(g, fy(.675), F, ['#1b1a1a', '#2a2826']); g.fillRect(0, fy(.675), W, F - fy(.675));
    for (const [x0, x1] of [[.03, .2], [.24, .39], [.51, .66], [.7, .87]]) {
      const gl = g.createLinearGradient(0, fy(.7), 0, F); gl.addColorStop(0, '#b8402a'); gl.addColorStop(.55, '#ee8a3e'); gl.addColorStop(1, '#6a2b1b');
      g.fillStyle = gl; g.fillRect(W * x0, fy(.705), W * (x1 - x0), F - fy(.715)); line(g, W * (x0 + x1) / 2, fy(.705), W * (x0 + x1) / 2, F, '#1b1a1a', 2);
    }
    rr(g, W * .41, fy(.695), W * .08, F - fy(.695), 1, '#121111'); circ(g, W * .475, fy(.85), 1.6, '#c9b45a');
    rr(g, W * .885, fy(.675), W * .115, F - fy(.675), 0, '#24221f');
    for (const x of [.22, .685]) { rr(g, W * x - W * .022, fy(.77), W * .044, fy(.12), 2, '#222b26', '#6b5a43', 1.2); for (let k = 0; k < 4; k++) line(g, W * x - W * .013, fy(.795) + k * fy(.022), W * x + W * (.01 - (k % 2) * .007), fy(.795) + k * fy(.022), '#dedbd0', 1); }
    // la terrasse : dalles grises en perspective
    g.fillStyle = vgrad(g, F, H, ['#9e9a92', '#bdb8ae']); g.fillRect(0, F, W, H - F);
    g.strokeStyle = '#8e8a82'; g.lineWidth = 1;
    for (let i = 0; i < 10; i++) { const y = F + (H - F) * Math.pow(i / 10, 1.35); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .06, F); g.lineTo(W / 2 + i * W * .2, H); g.stroke(); }
    g.fillStyle = '#00000030'; g.fillRect(0, F, W, 5);
    // les parasols taupe, au fond de la terrasse, sous les enseignes
    for (const x of [.17, .5, .83]) parasol(g, W * x, H * .49, W * .31);
  }
  function blind(g, k) {                                      // le rideau du café qui tombe sur la terrasse (mauve, comme les enseignes)
    if (k <= 0) return;
    const h = H * k;
    g.fillStyle = vgrad(g, 0, h, ['#5b4766', '#45344f']); g.fillRect(0, 0, W, h);
    g.fillStyle = '#ffffff10'; for (let y = h % 16 - 16; y < h; y += 16) g.fillRect(0, y, W, 2);
    if (h > H * .9) { g.font = `italic 700 ${W * .07}px Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffffff30'; g.fillText('Grand Café', W / 2, h - H * .07); }
    g.fillStyle = '#2e2236'; g.fillRect(0, h - 8, W, 8);
  }
  const ROUND = () => plan[Math.min(2, S.r)];
  function go(ph, t) { S.ph = ph; S.phT = t; }
  function answer(t, val) {
    if (S.ph !== 'ask') return;
    const n = ROUND().n, d = val == null ? 99 : Math.abs(val - n), p = d === 0 ? 3 : d === 1 ? 1 : 0;
    S.ans[S.r] = val == null ? -1 : val; S.pts += p; S.ms += Math.round(Math.min(CH_ASK, t - S.phT) * 1000);
    go('rev', t);
    if (p === 3) { ban.show('Pile juste !', MGOOD, '+3'); L.snd('quizOk'); L.vib(30); } else if (p === 1) { ban.show('À 1 près !', MGOLD, '+1'); L.snd('ding'); } else { ban.show(val == null ? 'Trop tard…' : 'Raté !', MBAD, `il y en avait ${n}`); L.snd('quizKo'); L.vib(80); }
  }
  return {
    dur: 3 * (CH_IN + CH_SHOW + CH_ASK + CH_REV) + .5, hint: 'Compte les chaises, puis tape le nombre',
    init(w, h) { W = w; H = h; plan = chaisesPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, typed: '', ans: [], pts: 0, ms: 0}; kp = keypad(W, H * .4, H * .52); fx = mkFx(); ban = mkBanner(); pops.length = 0; },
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
      const e = phOf(S, t);
      if (this.mode === 'ai' && S.ph === 'ask' && plan2) {
        const want = plan2[S.r];
        if (e > want.t * .45 && !S.typed) S.typed = String(want.v).slice(0, 1);
        if (e > want.t * .7) S.typed = String(want.v);
        if (e >= want.t) answer(S.phT + want.t, want.v);          // à l'instant prévu, pas à l'image d'après
      }
      if (S.ph === 'in' && e >= CH_IN) go('show', S.phT + CH_IN);
      else if (S.ph === 'show' && e >= CH_SHOW) { go('ask', S.phT + CH_SHOW); S.typed = ''; }
      else if (S.ph === 'ask' && e >= CH_ASK) answer(t, S.typed ? +S.typed : null);
      else if (S.ph === 'rev' && e >= CH_REV) { if (S.r >= 2) { this.over = true; S.ph = 'end'; } else { S.r++; S.typed = ''; go('in', S.phT + CH_REV); } }
    },
    bar(t) { const e = phOf(S, t); return S.ph === 'show' ? 1 - e / CH_SHOW : S.ph === 'ask' ? 1 - e / CH_ASK : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t), P = ROUND();
      bgLayer(g, W, H, BG, 'manche' + Math.min(2, S.r), x => { drawCafe(x); for (const o of P.objs) { if (o.k === 'table') drawTable(x, o); else if (o.k === 'plant') drawPlant(x, o); else drawChair(x, o, null); } });
      const rev = S.ph === 'rev' || S.ph === 'end';
      let hiN = 0;
      if (rev) P.chairs.forEach((o, i) => { const at = .3 + i * Math.min(.09, 1.1 / P.n); if (e >= at) { drawChair(g, o, {i: i + 1, k: (e - at) / .25}); hiN = i + 1; } });
      // le rideau : baissé à l'annonce, il monte, redescend à la fin du temps, remonte pour la correction
      let k = 0;
      if (S.ph === 'in') k = 1; else if (S.ph === 'show') k = e < .22 ? 1 - easeOut(e / .22) : e > CH_SHOW - .22 ? easeIO((e - CH_SHOW + .22) / .22) : 0;
      else if (S.ph === 'ask') k = 1; else if (rev) k = 1 - easeOut(e / .3);
      blind(g, k);
      if (S.ph === 'in') {
        tx(g, `Manche ${S.r + 1}/3`, W / 2, H * .36, W * .1, MGOLD, {sw: 7});
        txf(g, 'Compte les chaises de la terrasse !', W / 2, H * .45, W * .05, '#fff');
        for (let i = 0; i < 3; i++) circ(g, W / 2 + (i - 1) * 26, H * .53, 7, i <= S.r ? MGOLD : '#ffffff33');
      } else if (S.ph === 'ask') {
        tx(g, 'Combien de chaises ?', W / 2, H * .1, W * .075, '#fff', {sw: 6});
        rr(g, W * .3, H * .16, W * .4, H * .16, 18, '#ffffff', MINK, 4);
        const blink = !S.typed && Math.floor(t * 2.5) % 2 === 0;
        tx(g, S.typed || (blink ? '?' : ''), W / 2, H * .245, H * .1, S.typed ? MINK : '#98a0b8', {st: false});
        const left = Math.max(0, CH_ASK - e); txf(g, `${Math.ceil(left)} s`, W * .82, H * .245, W * .05, left < 2.5 ? MBAD : '#cfe3d6');
        kp.draw(g, dt, !!S.typed);
      } else if (rev) {
        const n = P.n, a = S.ans[S.r];
        rr(g, W * .08, H * .015, W * .84, H * .1, 16, '#141c52f2', '#ffffff44', 2);
        txf(g, `${hiN} chaise${hiN > 1 ? 's' : ''}${hiN >= n ? '' : '…'}`, W / 2, H * .045, W * .055, '#fff', {w: 700});
        txf(g, a == null || a < 0 ? 'pas de réponse' : `ta réponse : ${a}`, W / 2, H * .09, W * .042, '#ffe7a6');
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.pts * 100000 + Math.max(0, 99999 - S.ms), live: () => S.pts,
    scoreTxt: () => `${ic('chair')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100000)} point${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, S.r, ['in', 'show', 'ask', 'rev', 'end'].indexOf(S.ph), S.phT, S.typed ? +S.typed : -1, S.pts, ...[0, 1, 2].map(i => S.ans[i] == null ? -2 : S.ans[i])],
    apply(a) {
      const [, r, ph, phT, ty, pts, ...an] = a, was = S.ph + S.r;
      S.r = r; S.ph = ['in', 'show', 'ask', 'rev', 'end'][ph] || 'in'; S.phT = phT; S.typed = ty >= 0 ? String(ty) : ''; S.ans = an.map(x => x === -2 ? undefined : x);
      if (S.ph === 'rev' && was !== 'rev' + r) { const d = pts - S.pts; ban.show(d === 3 ? 'Pile juste !' : d === 1 ? 'À 1 près !' : 'Raté !', d === 3 ? MGOOD : d ? MGOLD : MBAD, d ? '+' + d : `il y en avait ${ROUND().n}`); }
      S.pts = pts;
    },
    ai(v, salt = 1) {                                          // un bot : il répond juste, à 1 près, ou à côté, pour faire ses points
      const pts = Math.floor(v / 100000), ms = 99999 - v % 100000, r = seedR(cfg, 31 + salt);
      let best = null;
      for (const a of [0, 1, 3]) for (const b of [0, 1, 3]) for (const c of [0, 1, 3]) { const s = a + b + c, d = Math.abs(s - pts) * 10 + r(); if (s <= pts && (!best || d < best.d)) best = {d, p: [a, b, c]}; }
      // les trois temps de réponse (en ms) font pile « ms » au total : c'est ce qui départage, il doit tomber juste pour les spectateurs
      const lo = 900, hi = CH_ASK * 1000 - 200, w = [0, 1, 2].map(() => .8 + r() * .4), sw = w[0] + w[1] + w[2], tt = [];
      let rest = Math.max(3 * lo, Math.min(3 * hi, ms));
      for (let i = 0; i < 3; i++) { const left = 2 - i, x = i === 2 ? rest : Math.max(lo, Math.min(hi, Math.round(rest * w[i] / (w.slice(i).reduce((a, b) => a + b, 0))), rest - left * lo)); const y = Math.max(rest - left * hi, x); tt.push(y); rest -= y; }
      plan2 = best.p.map((p, i) => { const n = plan[i].n, off = p === 3 ? 0 : p === 1 ? (r() < .5 ? -1 : 1) : (r() < .5 ? -1 : 1) * (2 + Math.floor(r() * 3)); return {v: Math.max(0, n + off), t: tt[i] / 1000}; });
    },
  };
}

// ---------------------------------------------------------------- les fiches des jeux des lieux (complétées plus bas)
const PLACE_GAMES = {};
PLACE_GAMES.chaises = {
  name: 'Les chaises de la terrasse', rule: 'La terrasse du Café Maury s’affiche 3 secondes, puis le rideau tombe. Combien y avait-il de chaises ? Pile juste : 3 points, à 1 près : 1 point. 3 manches.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100000) + ' pt' + (Math.floor(v / 100000) > 1 ? 's' : ''), sub: v => 'réponses en ' + mgSec(99999 - v % 100000) + ' s',
  bot: () => { let p = 0, ms = 0; for (let i = 0; i < 3; i++) { const x = R(); p += x < .42 - i * .06 ? 3 : x < .8 - i * .05 ? 1 : 0; ms += 1500 + R() * 2400; } return p * 100000 + Math.max(0, 99999 - Math.round(ms)); },
  sim: (v, c, t) => { const ms = 99999 - v % 100000, end = 3 * (CH_IN + CH_SHOW + CH_REV) * 1000 + ms; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100000) * Math.max(0, t) / end)}; },
  dur: v => 3 * (CH_IN + CH_SHOW + CH_REV) * 1000 + (99999 - v % 100000) + 200,
  viz: s => lanePts(ic('chair'), s, 9), scene: chaisesScene,
};
