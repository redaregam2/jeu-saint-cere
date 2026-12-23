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
  tireuse: ['Saro’s bar', {tile: 60}], commande: ['O’sam Pub', {tile: 61}], pong: ['Dyonisos', {tile: 37}],
  quad: ['Le quad de Garo', {tile: 47}], degaine: ['Place du Mercadial', {tile: 50}], attrape: ['Jardin public', {tile: 8}],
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
  await sleep(fac() === 0 ? 300 : 2500);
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
      if (!b) return; b.t += dt; if (b.t > b.life) { b = null; return; }
      const k = b.t, s = k < .14 ? .5 + k / .14 * .65 : k < .26 ? 1.15 - (k - .14) / .12 * .15 : 1, a = k > b.life - .25 ? (b.life - k) / .25 : 1;
      g.save(); g.globalAlpha = clamp01(a); g.translate(W / 2, y); g.scale(s, s);
      tx(g, b.txt, 0, 0, sz, b.col || MGOLD, {sw: 7});
      if (b.sub) tx(g, b.sub, 0, sz * .95, sz * .5, '#fff', {sw: 4});
      g.restore();
    },
    on: () => !!b,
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
const CH_FR = ['#2b2b33', '#2b2b33', '#7a4a26', '#b3242f', '#2e7d4f', '#2a4f9e'], CH_SEAT = ['#d9a55c', '#c98a3c', '#e2c27a', '#b9773a'];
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
    const minT = Math.min(slots.length, Math.ceil(n / 2.4) + 1);
    for (const sl of slots) {
      if (left <= 0 && tables >= minT) break;
      tables++;
      const kd = chKd(sl.y), tb = {k: 'table', x: sl.x, y: sl.y, it: r() < .45 ? 'pinte' : r() < .5 ? 'cafe' : ''};
      objs.push(tb);
      const want = Math.min(left, left > (slots.length - tables + 1) * 2 ? 3 : [0, 1, 2, 2, 3, 2][Math.floor(r() * 6)]);
      const spots = [['L', -.105 * kd, .004], ['R', .105 * kd, .004], ['B', .01, -.038 * kd]].sort(() => r() - .5);
      for (const [v, dx, dy] of spots.slice(0, want)) { const c = {k: 'chair', v, x: sl.x + dx, y: sl.y + dy, fr: CH_FR[Math.floor(r() * CH_FR.length)], seat: CH_SEAT[Math.floor(r() * CH_SEAT.length)]}; objs.push(c); chairs.push(c); left--; }
    }
    for (const t of objs.filter(o => o.k === 'table')) {        // s'il en manque : autour des tables qui ont de la place
      if (left <= 0) break;
      for (const [v, dx, dy] of [['L', -.105, .004], ['R', .105, .004], ['B', .01, -.038]]) {
        if (left <= 0) break; const kd = chKd(t.y), x = t.x + dx * kd, y = t.y + dy * kd;
        if (chairs.some(c => Math.abs(c.x - x) < .03 && Math.abs(c.y - y) < .02)) continue;
        const c = {k: 'chair', v, x, y, fr: CH_FR[Math.floor(r() * CH_FR.length)], seat: CH_SEAT[Math.floor(r() * CH_SEAT.length)]}; objs.push(c); chairs.push(c); left--;
      }
    }
    for (let i = 0; i < 2 + ri; i++) objs.push({k: 'plant', x: i % 2 ? .93 + r() * .03 : .04 + r() * .03, y: .5 + (i * .37 + r() * .1) % .42, s: r()});
    objs.sort((p, q) => p.y - q.y);
    chairs.sort((p, q) => p.y - q.y || p.x - q.x);
    return {n: chairs.length, objs, chairs};
  });
}
function chaisesScene(cfg, q) {
  let W, H, plan, S, kp, fx, ban, plan2 = null, typedAt = 0; const L = mkLoud(), BG = {};
  const sc = y => chKd(y) * W * .135;                          // la taille d'un objet selon sa profondeur
  function drawChair(g, c, hi) {
    const s = sc(c.y), x = c.x * W, y = c.y * H, fr = c.fr, lw = Math.max(1.6, s * .075);
    ell(g, x, y + 1, s * .3, s * .07, '#00000033');
    const seatY = y - s * .4;
    if (c.v === 'F' || c.v === 'B') {
      const back = () => { rr(g, x - s * .27, y - s * .92, s * .54, s * .46, s * .12, null, fr, lw * 1.25); for (const k of [-.12, 0, .12]) line(g, x + k * s, y - s * .87, x + k * s, y - s * .5, fr, lw * .8); };
      if (c.v === 'F') back();
      line(g, x - s * .2, seatY, x - s * .18, y - s * .05, fr, lw); line(g, x + s * .2, seatY, x + s * .18, y - s * .05, fr, lw);
      line(g, x - s * .27, seatY, x - s * .29, y, fr, lw); line(g, x + s * .27, seatY, x + s * .29, y, fr, lw);
      ell(g, x, seatY, s * .31, s * .1, shade(c.seat, -.25)); ell(g, x, seatY - s * .025, s * .3, s * .09, c.seat);
      g.strokeStyle = shade(c.seat, -.18); g.lineWidth = 1; for (const k of [-.15, 0, .15]) { g.beginPath(); g.moveTo(x + k * s - s * .04, seatY - s * .06); g.lineTo(x + k * s + s * .04, seatY + s * .03); g.stroke(); }
      if (c.v === 'B') back();
    } else {
      const d = c.v === 'L' ? 1 : -1;                    // une chaise de profil, tournée vers la table
      const bx = x - d * s * .22;
      g.beginPath(); g.moveTo(bx, seatY); g.quadraticCurveTo(bx - d * s * .06, y - s * .72, bx - d * s * .02, y - s * .92); g.strokeStyle = fr; g.lineWidth = lw * 1.3; g.lineCap = 'round'; g.stroke();
      line(g, bx - d * s * .02, y - s * .92, bx + d * s * .07, y - s * .9, fr, lw * 1.2);
      line(g, bx, seatY, bx - d * s * .05, y, fr, lw); line(g, x + d * s * .2, seatY, x + d * s * .25, y, fr, lw);
      line(g, bx + d * s * .03, seatY + s * .02, x + d * s * .17, seatY + s * .02, fr, lw * .7);
      rr(g, Math.min(bx, x + d * s * .22) - s * .02, seatY - s * .07, Math.abs(x + d * s * .22 - bx) + s * .04, s * .09, s * .04, c.seat, shade(c.seat, -.3), 1);
    }
    if (hi) { const k = clamp01(hi.k); circ(g, x, y - s * 1.1, s * .3 * (k < .3 ? k / .3 * 1.2 : 1), MGOLD); tx(g, String(hi.i), x, y - s * 1.1 + 1, s * .32, MINK, {st: false}); }
  }
  function drawTable(g, o) {
    const s = sc(o.y), x = o.x * W, y = o.y * H, top = y - s * .56;
    ell(g, x, y + 1, s * .32, s * .08, '#00000040');
    line(g, x, top, x, y - s * .04, '#3a3a44', Math.max(2, s * .08)); ell(g, x, y - s * .02, s * .17, s * .05, '#3a3a44');
    ell(g, x, top + s * .03, s * .4, s * .13, '#b9b3a6'); ell(g, x, top, s * .4, s * .12, '#f4f1ea');
    if (o.it === 'pinte') { rr(g, x + s * .05, top - s * .3, s * .14, s * .28, s * .03, '#f0b429'); rr(g, x + s * .05, top - s * .34, s * .14, s * .07, s * .03, '#fffaf2'); }
    else if (o.it === 'cafe') { ell(g, x - s * .1, top - s * .02, s * .1, s * .035, '#ffffff'); rr(g, x - s * .16, top - s * .14, s * .12, s * .11, s * .03, '#ffffff'); }
  }
  function drawPlant(g, o) {
    const s = sc(o.y) * 1.05, x = o.x * W, y = o.y * H;
    ell(g, x, y + 1, s * .26, s * .06, '#00000040');
    g.beginPath(); g.moveTo(x - s * .22, y - s * .42); g.lineTo(x + s * .22, y - s * .42); g.lineTo(x + s * .16, y); g.lineTo(x - s * .16, y); g.closePath(); g.fillStyle = '#c2643a'; g.fill();
    rr(g, x - s * .25, y - s * .48, s * .5, s * .09, s * .03, '#a5502c');
    for (const [dx, dy, r] of [[-.14, -.62, .2], [.12, -.66, .2], [0, -.82, .24], [-.05, -.55, .16], [.18, -.52, .14]]) circ(g, x + dx * s, y + dy * s, r * s, o.s < .5 ? '#3f8f45' : '#4c9a3c');
    for (const [dx, dy, r] of [[-.08, -.78, .08], [.1, -.7, .06]]) circ(g, x + dx * s, y + dy * s, r * s, '#7cc46a');
    if (o.s > .6) for (const [dx, dy] of [[-.1, -.7], [.12, -.6], [0, -.9]]) circ(g, x + dx * s, y + dy * s, s * .05, '#ff6f91');
  }
  function drawCafe(g) {                                     // la façade du Café Maury, et la terrasse pavée
    const F = H * .34;
    g.fillStyle = vgrad(g, 0, F, ['#efe1c4', '#dcc59c']); g.fillRect(0, 0, W, F);
    g.fillStyle = '#00000010'; for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) g.fillRect(((i + (j % 2) * .5) / 9) * W, F * (.02 + j * .24), W / 9 - 2, F * .22);
    rr(g, W * .2, F * .06, W * .6, F * .2, 8, '#7a1d2a', '#4a0f18', 3);
    tx(g, 'CAFÉ MAURY', W / 2, F * .165, Math.min(W * .075, F * .13), '#ffd76a', {st: '#4a0f18', sw: 4});
    const aw = F * .36, ah = F * .13;                                                      // le store vert à rayures
    g.fillStyle = '#245a3a'; g.fillRect(0, aw, W, ah);
    for (let i = 1; i < 12; i += 2) { g.fillStyle = '#f2efe4'; g.fillRect(i * W / 12, aw, W / 12, ah); }
    g.fillStyle = '#245a3a'; for (let i = 0; i < 24; i++) { g.beginPath(); g.arc((i + .5) * W / 24, aw + ah, W / 48, 0, Math.PI); g.fill(); }
    const wy = aw + ah + F * .06, wh = F - wy;
    for (const wx of [.05, .59]) {
      rr(g, W * wx, wy, W * .36, wh, 6, vgrad(g, wy, F, ['#ffe9a8', '#f4b85a']), '#5a3a22', 4); line(g, W * (wx + .18), wy, W * (wx + .18), F, '#5a3a22', 3);
      for (let i = 0; i < 5; i++) rr(g, W * (wx + .03 + i * .065), wy + wh * (.35 - (i % 2) * .1), W * .03, wh * .4, 3, ['#3d6e3a', '#7a2d1f', '#c99a3a'][i % 3]);
    }
    rr(g, W * .44, wy - F * .03, W * .12, wh + F * .03, 4, '#5a3a22'); circ(g, W * .535, wy + wh * .55, 2.5, '#ffd76a');
    g.fillStyle = vgrad(g, F, H, ['#b8ad9c', '#d8cfbe']); g.fillRect(0, F, W, H - F);       // les pavés, en perspective
    g.strokeStyle = '#9c917f'; g.lineWidth = 1;
    for (let i = 0; i < 10; i++) { const y = F + (H - F) * Math.pow(i / 10, 1.35); g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .05, F); g.lineTo(W / 2 + i * W * .22, H); g.stroke(); }
    g.fillStyle = '#00000022'; g.fillRect(0, F, W, 4);
    const ax = W * .5, ay = F + H * .05;                                                    // l'ardoise du barème, devant la porte
    line(g, ax - W * .045, ay + H * .04, ax - W * .03, ay - H * .03, '#6b4a2b', 3); line(g, ax + W * .045, ay + H * .04, ax + W * .03, ay - H * .03, '#6b4a2b', 3);
    rr(g, ax - W * .04, ay - H * .04, W * .08, H * .055, 3, '#26302b', '#6b4a2b', 2);
    for (let i = 0; i < 3; i++) line(g, ax - W * .025, ay - H * .027 + i * H * .013, ax + W * (.015 - i * .008), ay - H * .027 + i * H * .013, '#e8e4d8', 1.2);
  }
  function blind(g, k) {                                     // le rideau du café qui tombe sur la terrasse
    if (k <= 0) return;
    const h = H * k;
    g.fillStyle = vgrad(g, 0, h, ['#1f4a33', '#17382a']); g.fillRect(0, 0, W, h);
    g.fillStyle = '#ffffff0d'; for (let y = h % 18 - 18; y < h; y += 18) g.fillRect(0, y, W, 2);
    g.fillStyle = '#0d2219'; g.fillRect(0, h - 8, W, 8);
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
        if (e >= want.t) answer(t, want.v);
      }
      if (S.ph === 'in' && e >= CH_IN) go('show', S.phT + CH_IN);
      else if (S.ph === 'show' && e >= CH_SHOW) { go('ask', S.phT + CH_SHOW); S.typed = ''; }
      else if (S.ph === 'ask' && e >= CH_ASK) answer(t, S.typed ? +S.typed : null);
      else if (S.ph === 'rev' && e >= CH_REV) { if (S.r >= 2) { this.over = true; S.ph = 'end'; } else { S.r++; S.typed = ''; go('in', S.phT + CH_REV); } }
    },
    bar(t) { const e = phOf(S, t); return S.ph === 'show' ? 1 - e / CH_SHOW : S.ph === 'ask' ? 1 - e / CH_ASK : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t), P = ROUND();
      bgLayer(g, W, H, BG, 'cafe', drawCafe);
      const rev = S.ph === 'rev' || S.ph === 'end';
      let hiN = 0;
      for (const o of P.objs) {
        if (o.k === 'table') drawTable(g, o); else if (o.k === 'plant') drawPlant(g, o);
        else { let hi = null; if (rev) { const i = P.chairs.indexOf(o), at = .3 + i * Math.min(.09, 1.1 / P.n); if (e >= at) { hi = {i: i + 1, k: (e - at) / .25}; hiN = i + 1; } } drawChair(g, o, hi); }
      }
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
      const each = Math.max(900, Math.min(CH_ASK * 1000 - 200, ms / 3));
      plan2 = best.p.map((p, i) => { const n = plan[i].n, off = p === 3 ? 0 : p === 1 ? (r() < .5 ? -1 : 1) : (r() < .5 ? -1 : 1) * (2 + Math.floor(r() * 3)); return {v: Math.max(0, n + off), t: each * (.8 + r() * .4) / 1000}; });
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
