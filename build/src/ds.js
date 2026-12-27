// ================================================================ LE KIT GRAPHIQUE COMMUN « Maury 2.5D » (design system)
// Une seule bibliothèque pour l'identité commune des mini-jeux : palette, typos, contours, ombres, panneaux, boutons,
// portraits photo, bulles, rubans, compteurs, particules, sprites « autocollant ». Chaque jeu garde son décor et ses objets.
// Règles : contours encre bleu nuit (jamais noir pur), lumière qui vient d'en haut à gauche, ombres douces posées au sol,
// une seule police de titres (Lilita One) et une de texte (Nunito), les vraies photos des potes gardées telles quelles.
const DS = {
  ink: '#1c1b3a', ink2: 'rgba(28,27,58,.55)', paper: '#fffaf0', cream: '#fff3dc',
  gold: '#ffd23f', good: '#33c46c', bad: '#ff5a4e', blue: '#3f8ee8', wood: '#b9773f',
  title: '"Lilita One"', body: 'Nunito', hand: '"Permanent Marker"',
};
// les polices : on attend qu'elles soient là avant de mettre un dessin en cache (sinon il garde la police de secours)
let dsFontsOk = false, dsFontsAsked = false;
function dsFonts() {
  if (dsFontsOk) return true;
  if (!document.fonts) return (dsFontsOk = true);
  const want = ['40px "Lilita One"', '800 20px Nunito', '700 20px Nunito', '40px "Permanent Marker"'];
  if (want.every(f => document.fonts.check(f))) return (dsFontsOk = true);
  if (!dsFontsAsked) { dsFontsAsked = true; Promise.all(want.map(f => document.fonts.load(f).catch(() => {}))).then(() => { dsFontsOk = true; }); setTimeout(() => { dsFontsOk = true; }, 2500); }
  return false;
}
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };
const dsK = g => (g.getTransform ? g.getTransform().a : 1) || 1;
// un texte : titres en Lilita, texte en Nunito ; ombre portée douce au lieu des gros contours noirs
function dsText(g, s, x, y, sz, col, o = {}) {
  const f = o.f || DS.title, w = o.w || (f === DS.title ? 400 : 800);
  g.font = `${w} ${sz}px ${f}`; g.textAlign = o.a || 'center'; g.textBaseline = o.b || 'middle';
  if (o.mw) { const w0 = g.measureText(s).width; if (w0 > o.mw) { sz *= o.mw / w0; g.font = `${w} ${sz}px ${f}`; } }
  if (o.out) { g.lineJoin = 'round'; g.lineWidth = o.ow || Math.max(2, sz * .16); g.strokeStyle = o.out; g.strokeText(s, x, y); }
  if (o.sh !== false) { g.fillStyle = o.sh || 'rgba(20,16,50,.35)'; g.fillText(s, x, y + Math.max(1, sz * .07)); }
  g.fillStyle = col || '#fff'; g.fillText(s, x, y);
  return sz;
}
// ---- les sprites : un dessin fait une fois (à la densité de l'écran), avec en option un contour « autocollant »
const DS_SPR = {};
function dsSprite(key, w, h, g, paint, o = {}) {
  const k = dsK(g), ow = o.ow || 0, pad = Math.ceil(ow + (o.pad || 1)), kk = key + '|' + k.toFixed(2) + '|' + (dsFonts() ? 1 : 0);
  let s = DS_SPR[kk]; if (s) return s;
  const cw = Math.max(1, Math.ceil((w + pad * 2) * k)), ch = Math.max(1, Math.ceil((h + pad * 2) * k));
  const a = document.createElement('canvas'); a.width = cw; a.height = ch; const ax = a.getContext('2d'); ax.scale(k, k); ax.translate(pad, pad); paint(ax, w, h);
  let c = a;
  if (ow > 0) {                                     // le contour : la silhouette décalée tout autour, teinte encre, puis le dessin par-dessus
    c = document.createElement('canvas'); c.width = cw; c.height = ch; const cx = c.getContext('2d');
    for (let i = 0; i < 12; i++) { const an = i / 12 * Math.PI * 2; cx.drawImage(a, Math.cos(an) * ow * k, Math.sin(an) * ow * k); }
    cx.globalCompositeOperation = 'source-in'; cx.fillStyle = o.col || DS.ink; cx.fillRect(0, 0, cw, ch); cx.globalCompositeOperation = 'source-over'; cx.drawImage(a, 0, 0);
  }
  return (DS_SPR[kk] = {c, w, h, pad});
}
// pose un sprite : (x, y) = son point d'ancrage (ax, ay en fraction de sa taille ; le centre par défaut)
function dsPut(g, s, x, y, o = {}) {
  const sc = o.s || 1, ax = o.ax === undefined ? .5 : o.ax, ay = o.ay === undefined ? .5 : o.ay;
  g.save(); g.translate(x, y); if (o.r) g.rotate(o.r); g.scale(sc * (o.sx || 1), sc * (o.sy || 1)); if (o.a !== undefined) g.globalAlpha *= o.a;
  g.drawImage(s.c, -s.w * ax - s.pad, -s.h * ay - s.pad, s.w + s.pad * 2, s.h + s.pad * 2); g.restore();
}
// ---- les ombres : posées au sol, douces, jamais un trait noir
function dsShadow(g, x, y, rx, ry, a = .28) {
  g.save(); g.translate(x, y); g.scale(1, Math.max(.05, ry / Math.max(1, rx)));
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(20,14,36,${a})`); gr.addColorStop(.6, `rgba(20,14,36,${a * .55})`); gr.addColorStop(1, 'rgba(20,14,36,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, Math.PI * 2); g.fill(); g.restore();
}
// le grain léger (papier) et le vignetage : posés une fois sur les décors en cache
let DS_GRAIN = null;
function dsGrain(g, W, H, a = .06) {
  if (!DS_GRAIN) { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'), im = x.createImageData(96, 96), r = mulberry(7);
    for (let i = 0; i < im.data.length; i += 4) { const v = r() < .5 ? 0 : 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = Math.floor(r() * 90); }
    x.putImageData(im, 0, 0); DS_GRAIN = c; }
  g.save(); g.globalAlpha = a; g.fillStyle = g.createPattern(DS_GRAIN, 'repeat'); g.fillRect(0, 0, W, H); g.restore();
}
function dsVignette(g, W, H, a = .35) {
  const gr = g.createRadialGradient(W / 2, H * .45, Math.min(W, H) * .35, W / 2, H * .45, Math.max(W, H) * .78);
  gr.addColorStop(0, 'rgba(10,8,30,0)'); gr.addColorStop(1, `rgba(10,8,30,${a})`); g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
// ---- les panneaux : fond travaillé, contour encre fin, lèvre et reflet ; pas de gros rectangle opaque
function dsPanel(g, x, y, w, h, o = {}) {
  const r = o.r === undefined ? Math.min(16, h * .35) : o.r, col = o.fill || DS.paper, lip = o.lip === undefined ? Math.max(2, h * .06) : o.lip;
  if (o.shadow !== false) { rrect(g, x + 1, y + lip + 2, w, h, r); g.fillStyle = 'rgba(20,14,50,.22)'; g.fill(); }
  if (lip) { rrect(g, x, y + lip, w, h, r); g.fillStyle = o.lipCol || shade(col.startsWith('#') ? col : '#ddd5c0', -.28); g.fill(); }
  rrect(g, x, y, w, h, r); g.fillStyle = col.startsWith('#') ? vgrad(g, y, y + h, [shade(col, .1), col, shade(col, -.06)]) : col; g.fill();
  if (o.gloss !== false) { g.save(); rrect(g, x, y, w, h, r); g.clip(); g.fillStyle = 'rgba(255,255,255,.28)'; rrect(g, x + 3, y + 2, w - 6, Math.max(3, h * .3), Math.max(2, r - 3)); g.fill(); g.restore(); }
  if (o.edge !== false) { rrect(g, x, y, w, h, r); g.strokeStyle = o.edge || DS.ink; g.lineWidth = o.ew || 2; g.stroke(); }
}
// ---- les boutons : le style de l'accueil (fond plat, contour encre épais, ombre encre pleine dessous, liseré clair en haut)
// b = {x, y, w, h} (centre) ; o = {kind: 'main' (vert, texte Lilita blanc cerné) | 'sec' (blanc, texte encre) | 'alt' (jaune), col, on, down, hover, icon, size, shine (t)}
function dsGray(hex, k) { const n = parseInt(hex.slice(1), 16), r = n >> 16 & 255, gg = n >> 8 & 255, b = n & 255, l = .3 * r + .59 * gg + .11 * b, f = c => Math.round(c + (l - c) * k); return '#' + [f(r), f(gg), f(b)].map(c => c.toString(16).padStart(2, '0')).join(''); }
function dsButton(g, b, label, o = {}) {
  const ink = DS.ink, on = o.on !== false, kind = o.kind || 'main', base = o.col || (kind === 'main' ? '#22a447' : kind === 'alt' ? '#ffd23f' : '#ffffff');
  const col = !on ? dsGray(base, .5) : o.hover ? shade(base, .06) : base, sh = kind === 'main' ? Math.max(4, Math.round(b.h * .12)) : Math.max(3, Math.round(b.h * .09));
  const dn = o.down ? sh - 1 : 0, x = b.x - b.w / 2, y = b.y - b.h / 2 + dn, r = Math.min(14, b.h * .32), bw = 2.6;
  g.save(); if (!on) g.globalAlpha *= .7;
  rrect(g, x, y + sh - dn, b.w, b.h, r); g.fillStyle = ink; g.fill();                                     // l'ombre encre pleine
  rrect(g, x, y, b.w, b.h, r); g.fillStyle = col; g.fill();                                                // le fond plat
  g.save(); rrect(g, x, y, b.w, b.h, r); g.clip();
  g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x, y, b.w, 3); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(x, y + b.h - (kind === 'main' ? 6 : 4), b.w, 6);
  if (o.shine !== undefined && on) { const k = (o.shine % 2.8) / 2.8, sx = x + b.w * (-1.2 + k * 3.4) * .6, gr = g.createLinearGradient(sx, 0, sx + b.w * .6, 0);
    gr.addColorStop(.2, 'rgba(255,255,255,0)'); gr.addColorStop(.5, 'rgba(255,255,255,.4)'); gr.addColorStop(.8, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(sx + b.w * .15, y); g.lineTo(sx + b.w * .6, y); g.lineTo(sx + b.w * .45, y + b.h); g.lineTo(sx, y + b.h); g.closePath(); g.fill(); }
  g.restore();
  rrect(g, x, y, b.w, b.h, r); g.strokeStyle = ink; g.lineWidth = bw; g.stroke();                        // le contour encre
  const main = kind === 'main', f = main ? DS.title : DS.body, w = main ? 400 : 900, sz = o.size || b.h * (main ? .46 : .36), tc = main ? '#fff' : ink;
  g.font = `${w} ${sz}px ${f}`; const tw = Math.min(g.measureText(label).width, b.w * .78), iw = o.icon ? sz * 1.15 : 0, x0 = b.x - (tw + iw) / 2, ty = b.y + dn + 1;
  if (o.icon) { if (main) o.icon(g, x0 + sz * .45, ty + 2, sz * .9, ink); o.icon(g, x0 + sz * .45, ty, sz * .9, tc); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; const cxT = x0 + iw + tw / 2;
  if (main) { g.lineJoin = 'round'; g.fillStyle = ink; g.fillText(label, cxT, ty + 2.5, b.w * .78); g.strokeStyle = ink; g.lineWidth = Math.max(3, sz * .2); g.strokeText(label, cxT, ty, b.w * .78); }
  g.fillStyle = tc; g.fillText(label, cxT, ty, b.w * .78);
  g.restore();
}
const dsIn = (b, x, y, mx = 4, my = 8) => Math.abs(x - b.x) < b.w / 2 + mx && Math.abs(y - b.y) < b.h / 2 + my;
// petites icônes dessinées (pour les boutons)
const DS_ICO = {
  undo(g, x, y, s, c) { g.save(); g.strokeStyle = c; g.lineWidth = s * .16; g.lineCap = 'round'; g.beginPath(); g.arc(x + s * .08, y + s * .08, s * .32, Math.PI * 1.05, Math.PI * 2.4); g.stroke();
    g.fillStyle = c; g.beginPath(); g.moveTo(x - s * .44, y - s * .06); g.lineTo(x - s * .12, y - s * .16); g.lineTo(x - s * .32, y + s * .2); g.closePath(); g.fill(); g.restore(); },
  empty(g, x, y, s, c) { g.save(); g.strokeStyle = c; g.fillStyle = c; g.lineWidth = s * .13; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s * .34, y - s * .2); g.lineTo(x - s * .26, y + s * .36); g.lineTo(x + s * .26, y + s * .36); g.lineTo(x + s * .34, y - s * .2); g.stroke();
    g.fillRect(x - s * .44, y - s * .3, s * .88, s * .12); g.fillRect(x - s * .12, y - s * .42, s * .24, s * .1); g.restore(); },
  check(g, x, y, s, c) { g.save(); g.strokeStyle = c; g.lineWidth = s * .2; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - s * .34, y); g.lineTo(x - s * .08, y + s * .26); g.lineTo(x + s * .38, y - s * .28); g.stroke(); g.restore(); },
};
// ---- les portraits : la vraie photo du pote, bord blanc, anneau à sa couleur, ombre douce, reflet ; étiquette en option
function dsPortrait(g, n, x, y, r, o = {}) {
  const c = o.col || (PERSO[n] && PERSO[n].c) || '#888', ring = Math.max(2, r * .16);
  dsShadow(g, x, y + r * 1.05, r * 1.05, r * .3, .3);
  circ(g, x, y + r * .08, r + ring + 1.5, 'rgba(20,14,50,.25)');
  circ(g, x, y, r + ring + 1.5, DS.ink); circ(g, x, y, r + ring, c); circ(g, x, y, r + ring * .45, '#fff');
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip();
  const im = faceI(n);
  if (im && im.complete && im.naturalWidth) { const s = Math.min(im.naturalWidth, im.naturalHeight); g.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, x - r, y - r, 2 * r, 2 * r); }
  else { g.fillStyle = vgrad(g, y - r, y + r, [shade(c, .3), c]); g.fillRect(x - r, y - r, 2 * r, 2 * r); dsText(g, (n || '?')[0], x, y + 1, r * 1.1, '#fff', {sh: false}); }
  const gl = g.createLinearGradient(x - r, y - r, x + r * .2, y + r * .3); gl.addColorStop(0, 'rgba(255,255,255,.32)'); gl.addColorStop(.45, 'rgba(255,255,255,0)'); g.fillStyle = gl; g.fillRect(x - r, y - r, 2 * r, 2 * r);
  g.restore();
  if (o.tag) { g.font = `400 ${r * .62}px ${DS.title}`; const tw = g.measureText(o.tag).width + r * .7, th = r * .78; dsPanel(g, x - tw / 2, y + r + ring - th * .2, tw, th, {fill: o.tagCol || DS.gold, r: th / 2, lip: 2, gloss: false, ew: 1.8}); dsText(g, o.tag, x, y + r + ring + th * .3, r * .58, DS.ink, {sh: false}); }
}
// ---- la bulle de BD (une commande, une réplique) : contour encre, petite ombre, queue vers celui qui parle
function dsBubble(g, x, y, w, h, tail, o = {}) {
  const r = Math.min(h * .45, 20), tx0 = tail[0], ty0 = tail[1], fill = o.fill || DS.paper;
  const side = tx0 < x ? 'l' : tx0 > x + w ? 'r' : ty0 < y ? 't' : 'b';
  const tailPath = d => { g.beginPath();
    if (side === 'l') { g.moveTo(x + 8, y + h * .34 + d); g.lineTo(tx0, ty0 + d); g.lineTo(x + 8, y + h * .7 + d); }
    else if (side === 'r') { g.moveTo(x + w - 8, y + h * .34 + d); g.lineTo(tx0, ty0 + d); g.lineTo(x + w - 8, y + h * .7 + d); }
    else { const by = side === 't' ? y + 8 : y + h - 8, bx = Math.max(x + r + 8, Math.min(x + w - r - 8, tx0)); g.moveTo(bx - h * .18, by + d); g.lineTo(tx0, ty0 + d); g.lineTo(bx + h * .14, by + d); }
    g.closePath(); };
  g.fillStyle = 'rgba(20,14,50,.22)'; rrect(g, x + 2, y + 3, w, h, r); g.fill(); tailPath(3); g.fill();
  g.fillStyle = fill; g.strokeStyle = DS.ink; g.lineWidth = 2; g.lineJoin = 'round';
  tailPath(0); g.fill(); g.stroke();
  rrect(g, x, y, w, h, r); g.fill(); g.stroke();
  tailPath(0); g.fill();                                          // efface le trait du corps là où la queue s'attache
  g.save(); rrect(g, x, y, w, h, r); g.clip(); g.fillStyle = 'rgba(255,255,255,.55)'; rrect(g, x + 4, y + 3, w - 8, h * .28, r * .6); g.fill(); g.restore();
}
// ---- le ruban des grands moments (« PILE LE POIDS ! ») : il saute, rebondit, puis s'efface
function dsBanner() {
  let b = null;
  return {
    show(txt, col, sub, life = 1.6) { b = {txt, col, sub, t: 0, life}; },
    hide() { if (b && b.t < b.life - .25) b.t = b.life - .25; },
    on: () => !!b,
    draw(g, W, y, dt, sz = 34) {
      if (!b || window.__thumbClean) return; b.t += dt; if (b.t > b.life) { b = null; return; }
      const k = b.t, s = k < .16 ? .4 + k / .16 * .75 : k < .3 ? 1.15 - (k - .16) / .14 * .15 : 1, a = k > b.life - .3 ? (b.life - k) / .3 : 1;
      g.save(); g.globalAlpha = clamp01(a); g.translate(W / 2, y); g.scale(s, s); g.rotate(-.025);
      g.font = `400 ${sz}px ${DS.title}`; const tw = Math.min(W * .78, g.measureText(b.txt).width), w = tw + sz * 1.6, h = sz * 1.45, col = b.col || DS.gold;
      for (const sd of [-1, 1]) {                                                         // les deux bouts repliés du ruban
        g.fillStyle = shade(col, -.45); g.beginPath(); g.moveTo(sd * w * .42, -h * .2); g.lineTo(sd * (w * .5 + sz * .7), -h * .2); g.lineTo(sd * (w * .5 + sz * .35), h * .3); g.lineTo(sd * (w * .5 + sz * .7), h * .8); g.lineTo(sd * w * .42, h * .8); g.closePath(); g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2; g.stroke();
      }
      dsPanel(g, -w / 2, -h / 2, w, h, {fill: col, r: h * .22, lip: 4});
      dsText(g, b.txt, 0, 1, sz, col === '#fff' || col === DS.gold ? DS.ink : '#fff', {mw: W * .78, sh: col === DS.gold ? 'rgba(255,255,255,.5)' : 'rgba(10,10,40,.35)'});
      if (b.sub) { g.font = `800 ${sz * .48}px ${DS.body}`; const sw = g.measureText(b.sub).width + sz * .9; dsPanel(g, -sw / 2, h * .5 + 2, sw, sz * .78, {fill: DS.ink, edge: DS.ink, lip: 0, gloss: false, r: sz * .39}); dsText(g, b.sub, 0, h * .5 + 2 + sz * .4, sz * .46, '#fff', {f: DS.body, sh: false}); }
      g.restore();
    },
  };
}
// ---- un compteur qui « rebondit » quand il change
function dsBump() { let v = null, t0 = -9; return (val, t) => { if (val !== v) { v = val; t0 = t; } const k = (t - t0) / .35; return k >= 1 ? 1 : 1 + Math.sin(k * Math.PI) * .25 * (1 - k); }; }
// une pastille d'info (icône dessinée + texte), largeur automatique
function dsPill(g, x, y, h, txt, o = {}) {
  g.font = `400 ${h * .52}px ${DS.title}`; const iw = o.icon ? h * .8 : 0, w = g.measureText(txt).width + h * .8 + iw, x0 = o.a === 'right' ? x - w : o.a === 'left' ? x : x - w / 2, sc = o.s || 1;
  g.save(); g.translate(x0 + w / 2, y); g.scale(sc, sc);
  dsPanel(g, -w / 2, -h / 2, w, h, {fill: o.fill || DS.paper, r: h / 2, lip: 2.5, ew: 1.8});
  if (o.icon) o.icon(g, -w / 2 + h * .32 + iw * .35, 0, h * .62, o.ic || DS.ink);
  dsText(g, txt, -w / 2 + h * .4 + iw + (w - h * .8 - iw) / 2, 1, h * .52, o.col || DS.ink, {sh: false});
  g.restore(); return w;
}
// ---- les particules de la bibliothèque : confettis qui tournent, étoiles, petits nuages de poussière, cœurs
function mkFx2() {
  const P = [];
  const star = (g, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, rr0 = i % 2 ? r * .45 : r; g.lineTo(Math.cos(a) * rr0, Math.sin(a) * rr0); } g.closePath(); g.fill(); };
  const heart = (g, r) => { g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.4, -r * .1, -r * .6, -r * 1.1, 0, -r * .35); g.bezierCurveTo(r * .6, -r * 1.1, r * 1.4, -r * .1, 0, r * .9); g.fill(); };
  return {
    burst(x, y, n, o = {}) {
      const cols = o.cols || [DS.gold, '#fff', DS.good], kind = o.kind || 'confetti', sp = o.sp || 180, life = o.life || .9, grav = o.grav === undefined ? 380 : o.grav, sz = o.sz || 5;
      for (let i = 0; i < n; i++) { const a = o.dir !== undefined ? o.dir + (Math.random() - .5) * (o.spread || 1.2) : Math.random() * Math.PI * 2, v = sp * (.35 + Math.random() * .75);
        P.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: grav, life: life * (.6 + Math.random() * .6), t: 0, c: cols[i % cols.length], s: sz * (.6 + Math.random() * .7), kind, rot: Math.random() * 6, vr: (Math.random() - .5) * 14}); }
    },
    ring(x, y, col, r1, life = .5, w = 3, sq = 1) { P.push({x, y, vx: 0, vy: 0, g: 0, life, t: 0, c: col, s: r1, kind: 'ring', w, sq, rot: 0, vr: 0}); },
    puff(x, y, n = 5, col = 'rgba(255,248,230,.9)', s = 6) { for (let i = 0; i < n; i++) { const a = Math.PI + (i / (n - 1 || 1)) * Math.PI; P.push({x, y, vx: Math.cos(a) * 40 * (.6 + Math.random() * .6), vy: Math.sin(a) * 14 - 6, g: 0, life: .45 + Math.random() * .2, t: 0, c: col, s, kind: 'puff', rot: 0, vr: 0}); } },
    step(dt) { for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.t += dt; if (p.t >= p.life) { P.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt; if (p.kind === 'puff') { p.vx *= .92; p.vy *= .92; } } },
    draw(g) {
      for (const p of P) {
        const k = p.t / p.life; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillStyle = p.c;
        if (p.kind === 'ring') { g.globalAlpha = 1 - k; g.beginPath(); g.ellipse(0, 0, p.s * easeOut(k), p.s * easeOut(k) * p.sq, 0, 0, Math.PI * 2); g.strokeStyle = p.c; g.lineWidth = p.w * (1 - k) + .5; g.stroke(); }
        else         if (p.kind === 'puff') { g.globalAlpha = (1 - k) * .85; g.beginPath(); g.arc(0, 0, p.s * (.6 + k * 1.2), 0, Math.PI * 2); g.fill(); }
        else { g.globalAlpha = k > .7 ? (1 - k) / .3 : 1;
          if (p.kind === 'confetti') { g.scale(1, Math.abs(Math.cos(p.rot * 1.3)) * .8 + .2); g.fillRect(-p.s * .6, -p.s * .35, p.s * 1.2, p.s * .7); }
          else if (p.kind === 'star') star(g, p.s); else if (p.kind === 'heart') heart(g, p.s); else { g.beginPath(); g.arc(0, 0, p.s * (1 - k * .4), 0, Math.PI * 2); g.fill(); } }
        g.restore();
      }
    },
    clear() { P.length = 0; },
  };
}
// ---- un personnage en buste (clients, maire, patron…) : du volume, un contour encre, il respire, cligne des yeux, réagit
// (x, y) = le bas du buste, au milieu ; s = le rayon de la tête ; L = son allure ; mood : idle, talk, wait, happy, ok, angry
function dsBust(g, x, y, s, L, t, mood = 'idle') {
  const ink = DS.ink, lw = Math.max(1.6, s * .07), br = Math.sin(t * 2.2 + (L.ph || 0)) * .014, blink = ((t + (L.ph || 0)) % 3.6) < .13 && mood !== 'happy';
  const hop = mood === 'happy' ? Math.abs(Math.sin(t * 7)) * s * .18 : 0, shake = mood === 'angry' ? Math.sin(t * 38) * s * .05 : mood === 'wait' ? Math.sin(t * 9) * s * .03 : 0;
  g.save(); g.translate(x + shake, y - hop); g.scale(1 + br * .6, 1 - br);
  const bw = s * 2.5, bh = s * 1.25, top = L.top || '#8e6bbf';
  // les épaules et le haut du corps
  g.beginPath(); g.moveTo(-bw / 2, 0); g.bezierCurveTo(-bw / 2, -bh * .75, -bw * .36, -bh, -s * .55, -bh); g.lineTo(s * .55, -bh); g.bezierCurveTo(bw * .36, -bh, bw / 2, -bh * .75, bw / 2, 0); g.closePath();
  g.fillStyle = vgrad(g, -bh, 0, [shade(top, .18), top, shade(top, -.22)]); g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.save(); g.clip(); g.fillStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.ellipse(-bw * .22, -bh * .65, bw * .16, bh * .5, -.4, 0, Math.PI * 2); g.fill(); g.restore();
  if (L.apron) { g.beginPath(); g.moveTo(-s * .62, -bh * .82); g.lineTo(s * .62, -bh * .82); g.lineTo(s * .8, 0); g.lineTo(-s * .8, 0); g.closePath(); g.fillStyle = L.apron; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); }
  if (L.collar) { for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(0, -bh * .78); g.lineTo(sd * s * .6, -bh * 1.02); g.lineTo(sd * s * .5, -bh * .62); g.closePath(); g.fillStyle = L.collar; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); } }
  // le cou
  rr(g, -s * .28, -bh - s * .35, s * .56, s * .5, s * .2, shade(L.skin, -.12));
  if (L.scarf) { g.beginPath(); g.moveTo(-s * .55, -bh * 1.02); g.quadraticCurveTo(0, -bh * .7, s * .55, -bh * 1.02); g.lineTo(s * .15, -bh * .55); g.lineTo(-s * .15, -bh * .55); g.closePath(); g.fillStyle = L.scarf; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); }
  if (L.pearls) for (let i = 0; i < 9; i++) { const a = Math.PI * (.15 + i / 8 * .7); circ(g, Math.cos(a) * s * .62, -bh - s * .05 + Math.sin(a) * s * .38, s * .085, '#fbf7ee'); }
  // la tête
  const hy = -bh - s * .95, tilt = Math.sin(t * 1.3 + (L.ph || 0)) * .04 + (mood === 'happy' ? Math.sin(t * 7) * .06 : 0);
  g.save(); g.translate(0, hy); g.rotate(tilt);
  if (L.hair && (L.style === 'bob' || L.style === 'bun')) { g.beginPath(); g.ellipse(0, s * .05, s * 1.12, s * 1.08, 0, Math.PI * .92, Math.PI * 2.08); g.lineTo(s * 1.02, s * .7); g.quadraticCurveTo(s * .9, s * .95, s * .62, s * .7); g.lineTo(-s * .62, s * .7); g.quadraticCurveTo(-s * .9, s * .95, -s * 1.02, s * .7); g.closePath(); g.fillStyle = L.hair; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  for (const sd of [-1, 1]) { circ(g, sd * s * .95, s * .1, s * .2 + lw * .5, ink); circ(g, sd * s * .95, s * .1, s * .2, shade(L.skin, -.06)); }
  const sk = g.createRadialGradient(-s * .35, -s * .4, s * .1, 0, 0, s * 1.15); sk.addColorStop(0, shade(L.skin, .14)); sk.addColorStop(1, shade(L.skin, -.12));
  g.beginPath(); g.ellipse(0, 0, s * .95, s, 0, 0, Math.PI * 2); g.fillStyle = sk; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  if (L.hair && L.style !== 'bob' && L.style !== 'none') { g.beginPath(); g.ellipse(0, -s * .3, s * .98, s * .78, 0, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(s * .4, -s * .5, -s * .2, -s * .38); g.quadraticCurveTo(-s * .7, -s * .3, -s * .95, -s * .25); g.closePath(); g.fillStyle = L.hair; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  if (L.style === 'bob') { g.beginPath(); g.moveTo(-s * .95, -s * .1); g.quadraticCurveTo(-s * .8, -s * 1.05, 0, -s * 1.02); g.quadraticCurveTo(s * .8, -s * 1.05, s * .95, -s * .1); g.quadraticCurveTo(s * .4, -s * .62, -s * .1, -s * .5); g.quadraticCurveTo(-s * .6, -s * .45, -s * .95, -s * .1); g.fillStyle = L.hair; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  if (L.style === 'bun') { circ(g, 0, -s * 1.08, s * .42 + lw * .5, ink); circ(g, 0, -s * 1.08, s * .42, L.hair); circ(g, -s * .12, -s * 1.2, s * .12, 'rgba(255,255,255,.35)'); }
  // les joues, les yeux, les sourcils, le nez, la bouche
  circ(g, -s * .5, s * .32, s * .17, 'rgba(240,110,110,.28)'); circ(g, s * .5, s * .32, s * .17, 'rgba(240,110,110,.28)');
  g.strokeStyle = ink; g.fillStyle = ink; g.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const ex = sd * s * .36, ey = -s * .02;
    if (mood === 'happy') { g.lineWidth = lw * 1.1; g.beginPath(); g.arc(ex, ey + s * .06, s * .13, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    else if (blink) { g.lineWidth = lw; line(g, ex - s * .11, ey, ex + s * .11, ey, ink, lw); }
    else { g.beginPath(); g.ellipse(ex, ey, s * .11, s * .15, 0, 0, Math.PI * 2); g.fill(); circ(g, ex - s * .03, ey - s * .05, s * .04, '#fff'); }
    const bAng = mood === 'angry' ? sd * .5 : mood === 'wait' ? sd * .22 : mood === 'happy' || mood === 'ok' ? -sd * .15 : 0, byy = -s * .3 - (mood === 'happy' ? s * .06 : 0);
    g.save(); g.translate(ex, byy); g.rotate(bAng); line(g, -s * .13, 0, s * .13, 0, L.brow || shade(L.hair || '#4a3020', -.2), lw * 1.2); g.restore();
  }
  g.lineWidth = lw * .8; g.beginPath(); g.arc(0, s * .12, s * .1, Math.PI * .2, Math.PI * .8); g.strokeStyle = shade(L.skin, -.35); g.stroke();
  if (L.glasses) { g.strokeStyle = ink; g.lineWidth = lw * .9; for (const sd of [-1, 1]) { g.beginPath(); g.arc(sd * s * .36, -s * .02, s * .22, 0, Math.PI * 2); g.stroke(); } line(g, -s * .14, -s * .04, s * .14, -s * .04, ink, lw * .8); }
  if (L.mus) { g.fillStyle = L.mus; g.beginPath(); g.moveTo(0, s * .3); g.bezierCurveTo(-s * .2, s * .18, -s * .5, s * .22, -s * .52, s * .4); g.bezierCurveTo(-s * .3, s * .36, -s * .15, s * .4, 0, s * .36); g.bezierCurveTo(s * .15, s * .4, s * .3, s * .36, s * .52, s * .4); g.bezierCurveTo(s * .5, s * .22, s * .2, s * .18, 0, s * .3); g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .7; g.stroke(); }
  const my = s * .5;
  if (mood === 'happy') { g.beginPath(); g.moveTo(-s * .3, my - s * .04); g.quadraticCurveTo(0, my + s * .42, s * .3, my - s * .04); g.closePath(); g.fillStyle = '#7a2230'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .9; g.stroke(); g.save(); g.clip(); circ(g, 0, my + s * .3, s * .16, '#ef7a86'); g.restore(); }
  else if (mood === 'angry') { g.beginPath(); g.arc(0, my + s * .2, s * .2, Math.PI * 1.15, Math.PI * 1.85); g.strokeStyle = ink; g.lineWidth = lw * 1.1; g.stroke(); }
  else if (mood === 'talk') { const o = .35 + .65 * Math.abs(Math.sin(t * 13)); g.beginPath(); g.ellipse(0, my + s * .02, s * .16, s * .12 * o + s * .03, 0, 0, Math.PI * 2); g.fillStyle = '#7a2230'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw * .8; g.stroke(); }
  else if (mood === 'wait') line(g, -s * .16, my + s * .04, s * .16, my + s * .02, ink, lw);
  else { g.beginPath(); g.arc(0, my - s * .08, s * .2, Math.PI * .22, Math.PI * .78); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  // les chapeaux
  if (L.hat === 'toque') { g.fillStyle = '#fbfbfb'; g.strokeStyle = ink; g.lineWidth = lw; rr(g, -s * .72, -s * 1.12, s * 1.44, s * .42, s * .1, '#fbfbfb', ink, lw);
    g.beginPath(); g.arc(-s * .45, -s * 1.3, s * .4, Math.PI * .7, Math.PI * 1.7); g.arc(0, -s * 1.5, s * .48, Math.PI * 1.05, Math.PI * 1.95); g.arc(s * .45, -s * 1.3, s * .4, Math.PI * 1.3, Math.PI * .3); g.closePath(); g.fill(); g.stroke(); line(g, -s * .2, -s * 1.15, -s * .25, -s * 1.42, 'rgba(29,37,86,.25)', lw * .7); line(g, s * .2, -s * 1.15, s * .25, -s * 1.42, 'rgba(29,37,86,.25)', lw * .7); }
  if (L.hat === 'beret') { g.save(); g.rotate(-.18); g.beginPath(); g.ellipse(s * .05, -s * .82, s * .95, s * .32, 0, 0, Math.PI * 2); g.fillStyle = L.hatCol || '#273a6b'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); line(g, s * .05, -s * 1.12, s * .12, -s * 1.28, ink, lw * 1.2); g.restore(); }
  g.restore();
  g.restore();
  if (mood === 'angry') for (let i = 0; i < 2; i++) { const k = (t * 1.6 + i * .5) % 1, sd = i ? 1 : -1; g.globalAlpha = 1 - k; circ(g, x + sd * s * 1.1, y + hy - s * .9 - k * s * 1.2, s * (.16 + k * .22), 'rgba(255,255,255,.9)'); g.globalAlpha = 1; }
}
// ---- les règles en images (le panneau des annonces) : un titre, une phrase, puis 2 à 4 cartes ; chaque carte : un dessin (ico(g, taille, t),
// centré en 0,0), une coche verte (ok: true) ou une croix rouge (ok: false), et sa légende. e : le temps depuis l'apparition ; left : le temps qu'il reste.
function dsMark(g, x, y, r, ok) {
  circ(g, x, y + 2, r + 2, 'rgba(20,14,50,.3)'); circ(g, x, y, r + 2, DS.ink); circ(g, x, y, r, ok ? DS.good : DS.bad);
  if (ok) DS_ICO.check(g, x, y, r * 1.3, '#fff'); else { line(g, x - r * .4, y - r * .4, x + r * .4, y + r * .4, '#fff', r * .3); line(g, x + r * .4, y - r * .4, x - r * .4, y + r * .4, '#fff', r * .3); }
}
function dsRules(g, W, H, t, e, o) {
  const pk = e < .28 ? .55 + .55 * easeOut(e / .28) : 1.1 - .1 * clamp01((e - .28) / .15), fade = o.left !== undefined ? clamp01(o.left / .25) : 1, ink = DS.ink;
  const pw = W * .92, ph = H * (o.h || .37), cy = H * (o.y || .45);
  g.save(); g.globalAlpha *= fade; g.translate(W / 2, cy); g.scale(pk, pk); dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
  dsText(g, o.title, 0, -ph * .38, W * .072, DS.gold, {out: ink, ow: W * .014, sh: 'rgba(20,14,50,.45)', mw: pw * .9});
  if (o.txt) dsText(g, o.txt, 0, -ph * .225, W * .041, ink, {f: DS.body, w: 900, sh: false, mw: pw * .93});
  const n = o.cards.length, gap = W * .02, cw = Math.min(pw * .42, (pw * .95 - gap * (n - 1)) / n), ch = ph * .52, cy0 = ph * .14;
  o.cards.forEach((c, i) => {
    const cx = (i - (n - 1) / 2) * (cw + gap), pop = clamp01((e - .25 - i * .18) / .25); if (pop <= 0) return; const sk = pop < 1 ? easeOut(pop) : 1;
    const col = c.ok === false ? DS.bad : c.ok === true ? DS.good : '#2f6fd6', bg = c.ok === false ? '#fbe6e3' : c.ok === true ? '#e9f7ec' : '#eef3ff';
    g.save(); g.translate(cx, cy0); g.scale(sk, sk); rr(g, -cw / 2, -ch / 2, cw, ch, 14, bg, col, 3);
    g.save(); g.translate(0, -ch * .09); c.ico(g, Math.min(cw * .72, ch * .6), t); g.restore();
    if (c.ok !== undefined) dsMark(g, cw / 2 - cw * .13, -ch / 2 + cw * .13, Math.min(cw, ch) * .11, c.ok);
    dsText(g, c.cap, 0, ch * .37, Math.min(W * .034, cw * .15), c.ok === false ? '#9b2a22' : c.ok === true ? '#1f6b37' : ink, {f: DS.body, w: 900, sh: false, mw: cw * .93});
    g.restore();
  });
  g.restore();
}
// une légende qui reste à l'écran : [dessin, texte, couleur] côte à côte dans une barre
function dsLegend(g, cx, cy, h, items, t, maxW) {
  g.save(); g.font = `900 ${h * .46}px ${DS.body}`; const ws = items.map(([, txt]) => h * .95 + g.measureText(txt).width + h * .45); g.restore();
  const w = ws.reduce((a, b) => a + b, 0) + h * .3, k = maxW && w > maxW ? maxW / w : 1; let x = cx - w / 2 + h * .15;
  g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy);
  rr(g, cx - w / 2, cy - h / 2 + 3, w, h, h / 2, 'rgba(20,14,50,.3)'); rr(g, cx - w / 2, cy - h / 2, w, h, h / 2, hexA('#fffaf0', .95), DS.ink, 2);
  items.forEach(([ico, txt, col], i) => { g.save(); g.translate(x + h * .5, cy); ico(g, h * .78, t); g.restore(); dsText(g, txt, x + h * .95, cy + 1, h * .46, col || DS.ink, {a: 'left', f: DS.body, w: 900, sh: false}); x += ws[i]; });
  g.restore();
}
