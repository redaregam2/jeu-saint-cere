// ================================================================ 4. LE SPAR : « La liste de courses »
// La liste s'affiche quelques secondes, puis le rayon : touche tout ce qui était sur la liste (et rien d'autre !).
// Les produits de notre enfance : la liste est facile à changer (COURSES), Reda nous enverra la sienne.
const COURSES = [
  ['fraise', 'Bonbons fraise'], ['pot', 'Pâte à tartiner'], ['gourde', 'Compote à boire'], ['flan', 'Flan caramel'],
  ['barre', 'Barre chocolatée'], ['fromage', 'Petit fromage'], ['brique', 'Jus en brique'], ['glace', 'Glace à l’eau'],
  ['chips', 'Paquet de chips'], ['biscuit', 'Biscuit fourré'], ['cereales', 'Céréales'], ['croissant', 'Croissant'],
  ['baguette', 'Baguette'], ['sucette', 'Sucette'], ['banane', 'Banane'], ['saucisson', 'Saucisson'],
];
// les dessins des produits (centrés en x, y ; s = la taille de la case)
function food(g, k, x, y, s) {
  g.save(); g.translate(x, y); const u = s / 100; g.scale(u, u); g.lineJoin = 'round'; g.lineCap = 'round';
  const P = (pts, col, st) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); g.fillStyle = col; g.fill(); if (st) { g.strokeStyle = st; g.lineWidth = 3; g.stroke(); } };
  const E = (a, b, rx, ry, col, rot = 0) => { g.beginPath(); g.ellipse(a, b, rx, ry, rot, 0, Math.PI * 2); g.fillStyle = col; g.fill(); };
  const R2 = (a, b, w, h, r, col, st) => rr(g, a, b, w, h, r, col, st, 3);
  ell(g, 0, 40, 34, 7, '#00000022');
  switch (k) {
    case 'fraise': for (const [dx, dy, rot] of [[-14, 6, -.3], [14, 4, .3], [0, -10, 0]]) { g.save(); g.translate(dx, dy); g.rotate(rot); g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-26, 4, -20, -22, 0, -16); g.bezierCurveTo(20, -22, 26, 4, 0, 24); g.fillStyle = '#ee3a62'; g.fill(); g.strokeStyle = '#b31d45'; g.lineWidth = 2.5; g.stroke(); for (const [a, b] of [[-8, -4], [6, -6], [-2, 6], [9, 6], [-10, 8]]) circ(g, a, b, 1.8, '#ffd6e0'); g.restore(); } break;
    case 'pot': R2(-22, -18, 44, 52, 10, '#6b3a1e', '#3f1f0d'); R2(-24, -30, 48, 14, 5, '#f4f4f4', '#9a9a9a'); R2(-22, -4, 44, 22, 3, '#ffffff'); circ(g, -8, 7, 7, '#8a4b22'); circ(g, 6, 7, 6, '#c48a3a'); break;
    case 'gourde': g.beginPath(); g.moveTo(-20, 34); g.quadraticCurveTo(-26, -6, -10, -18); g.lineTo(10, -18); g.quadraticCurveTo(26, -6, 20, 34); g.closePath(); g.fillStyle = '#7cc243'; g.fill(); g.strokeStyle = '#4d8a22'; g.lineWidth = 3; g.stroke(); R2(-7, -32, 14, 15, 4, '#ffffff', '#999'); circ(g, 0, 12, 10, '#e63946'); line(g, 0, 2, 3, -2, '#5a3a22', 2.5); E(5, 0, 4, 2, '#4d8a22', .4); break;
    case 'flan': E(0, 30, 36, 9, '#ffffff'); E(0, 30, 36, 9, '#00000010'); P([[-24, 28], [24, 28], [17, -12], [-17, -12]], '#f2c14e', '#c99626'); E(0, -12, 17, 6, '#8a3f12'); P([[-17, -12], [-12, -2], [-8, -11], [-2, 2], [4, -11], [10, 0], [17, -12]], '#8a3f12'); break;
    case 'barre': g.rotate(-.35); R2(-36, -13, 72, 26, 6, '#d62828', '#8f1515'); R2(-36, -13, 16, 26, 5, '#5a2d12'); for (const a of [-30, -24]) line(g, a, -10, a, 10, '#3d1d0a', 2); R2(-10, -7, 34, 14, 4, '#ffd23f'); line(g, -4, 0, 18, 0, '#d62828', 3); break;
    case 'fromage': circ(g, 0, 4, 28, '#e63946'); g.beginPath(); g.moveTo(0, 4); g.arc(0, 4, 28, -.9, -.2); g.closePath(); g.fillStyle = '#fff3c4'; g.fill(); circ(g, 0, 4, 28, '#00000000'); g.strokeStyle = '#a4161a'; g.lineWidth = 3; g.beginPath(); g.arc(0, 4, 28, 0, Math.PI * 2); g.stroke(); line(g, 18, -18, 30, -26, '#a4161a', 4); break;
    case 'brique': P([[-18, -22], [18, -22], [18, 36], [-18, 36]], '#ff9f1c', '#c46b00'); P([[-18, -22], [0, -32], [18, -22]], '#ffbf5a', '#c46b00'); line(g, 8, -24, 16, -44, '#ffffff', 5); line(g, 8, -24, 16, -44, '#e63946', 2); circ(g, 0, 8, 11, '#ffd23f'); E(6, -4, 6, 3, '#2d9a4a', -.5); break;
    case 'glace': g.rotate(.55); R2(-10, -40, 20, 80, 10, '#4cc9f0aa', '#2a8fb8'); R2(-7, -34, 14, 62, 7, '#4895ef'); R2(-7, -34, 14, 30, 7, '#f72585'); g.fillStyle = '#ffffff66'; g.fillRect(-5, -32, 3, 58); break;
    case 'chips': g.beginPath(); g.moveTo(-26, -30); for (let i = 0; i <= 8; i++) g.lineTo(-26 + i * 6.5, -30 + (i % 2) * 4); g.quadraticCurveTo(32, 2, 26, 34); for (let i = 8; i >= 0; i--) g.lineTo(-26 + i * 6.5, 34 - (i % 2) * 4); g.quadraticCurveTo(-32, 2, -26, -30); g.fillStyle = '#ffd60a'; g.fill(); g.strokeStyle = '#c99a00'; g.lineWidth = 3; g.stroke(); circ(g, 0, 4, 14, '#e63946'); E(-3, 4, 7, 5, '#f6c453', .3); E(5, 6, 6, 4, '#f6c453', -.4); break;
    case 'biscuit': for (const [dy, col] of [[10, '#8a4b22'], [0, '#f5ebe0'], [-10, '#8a4b22']]) { E(0, dy + 4, 30, 11, shade(col, -.2)); E(0, dy, 30, 11, col); } for (const [a, b] of [[-14, -12], [0, -8], [14, -12], [-6, -14], [8, -14]]) circ(g, a, b, 1.6, '#5a2d12'); break;
    case 'cereales': P([[-24, -36], [22, -36], [24, 36], [-22, 36]], '#3a86ff', '#1d4fb8'); R2(-18, -30, 40, 12, 3, '#ffd23f'); E(0, 14, 16, 9, '#ffffff'); for (const [a, b] of [[-6, 10], [3, 8], [9, 13], [-2, 15]]) circ(g, a, b, 3.5, '#e9a23b'); break;
    case 'croissant': { const segs = [[-28, 8, 11], [-16, -4, 14], [0, -10, 17], [16, -4, 14], [28, 8, 11]]; for (const [a, b, r] of segs) { E(a, b + 3, r, r * .8, '#b8741f'); E(a, b, r, r * .78, '#e9a23b'); } for (const [a, b] of segs) line(g, a - 3, b - 6, a + 3, b + 6, '#b8741f', 2); } break;
    case 'baguette': g.rotate(-.5); R2(-46, -11, 92, 22, 11, '#d4a35a', '#9a6b25'); for (const a of [-28, -10, 8, 26]) { g.beginPath(); g.ellipse(a, -1, 8, 3, -.5, 0, Math.PI * 2); g.fillStyle = '#f3d79a'; g.fill(); } break;
    case 'sucette': line(g, 0, 10, 0, 44, '#f4f4f4', 5); circ(g, 0, -6, 24, '#ff5ca8'); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); for (let a = 0; a < 12; a += .25) { const r = a * 1.9; g.lineTo(Math.cos(a) * r, -6 + Math.sin(a) * r); } g.stroke(); break;
    case 'banane': g.beginPath(); g.moveTo(-34, -14); g.quadraticCurveTo(-8, 34, 34, -6); g.quadraticCurveTo(-4, 14, -30, -20); g.closePath(); g.fillStyle = '#ffd23f'; g.fill(); g.strokeStyle = '#c9a100'; g.lineWidth = 3; g.stroke(); line(g, -34, -14, -38, -20, '#5a3a22', 4); break;
    case 'saucisson': g.rotate(.3); R2(-40, -14, 80, 28, 14, '#8b2e2e', '#5a1717'); for (const [a, b] of [[-26, -4], [-12, 5], [2, -5], [16, 4], [28, -3], [-4, 2]]) circ(g, a, b, 2.4, '#f6e3e3'); line(g, 40, 0, 48, -8, '#e8d6b0', 3); break;
  }
  g.restore();
}
const CO_SIZES = [3, 4, 5], CO_SHOW = [3, 3.5, 4], CO_SHOP = 7, CO_IN = .8, CO_REV = 1;
function coursesPlan(seed) {
  const r = mulberry(seed), used = new Set();
  return CO_SIZES.map(n => {
    const pool = COURSES.map((c, i) => i).sort(() => r() - .5);
    const list = pool.filter(i => !used.has(i)).slice(0, n); list.forEach(i => used.add(i));
    const shelf = [...list, ...pool.filter(i => !list.includes(i)).slice(0, 9 - n)].sort(() => r() - .5);
    return {list, shelf};
  });
}
function coursesScene(cfg, q) {
  let W, H, plan, S, fx, ban, ai = null; const L = mkLoud();
  const cell = i => { const cw = W * .3, ch = H * .19; return {x: W * (.2 + (i % 3) * .3), y: H * (.27 + Math.floor(i / 3) * .225), w: cw, h: ch}; };
  const RD = () => plan[Math.min(2, S.r)];
  const go = (ph, t) => { S.ph = ph; S.phT = t; };
  function pick(i, t) {
    if (S.ph !== 'shop' || S.got & 1 << i || S.bad & 1 << i) return;
    const it = RD().shelf[i], c = cell(i);
    if (RD().list.includes(it)) { S.got |= 1 << i; S.pts++; popTxt(c.x, c.y - c.h * .4, '+1', MGOOD); L.snd('pop'); L.vib(12); fx.burst(c.x, c.y, 10, ['#ffd23f', '#7cf08a', '#ffffff'], 150, .5, 300, 4); S.fly.push({i: it, x: c.x, y: c.y, t}); }
    else { S.bad |= 1 << i; S.wrong++; popTxt(c.x, c.y - c.h * .4, '−1', MBAD); L.snd('buzz'); L.vib(70); S.shake = t; }
    const found = RD().shelf.filter((x, j) => S.got & 1 << j).length;
    if (found >= RD().list.length) { S.ms += Math.round((t - S.phT) * 1000); go('rev', t); ban.show('Liste complète !', MGOOD, null, .9); L.snd('quizOk'); }
  }
  function drawList(g, k) {                        // la liste sur un papier ligné, punaisée
    const P = RD(), w = W * .74, h = H * (.2 + P.list.length * .09), x = W / 2 - w / 2, y = H * .1 + (1 - k) * H;
    g.save(); g.translate(W / 2, y + h / 2); g.rotate(-.025); g.translate(-W / 2, -(y + h / 2));
    rr(g, x + 5, y + 7, w, h, 6, '#00000033'); rr(g, x, y, w, h, 6, '#fffdf4');
    g.strokeStyle = '#9ec5ef'; g.lineWidth = 1; for (let ly = y + H * .1; ly < y + h - 8; ly += H * .045) { g.beginPath(); g.moveTo(x + 10, ly); g.lineTo(x + w - 10, ly); g.stroke(); }
    line(g, x + W * .1, y + 6, x + W * .1, y + h - 6, '#f2a0a0', 1.5);
    circ(g, W / 2, y + 8, 7, '#e63946'); circ(g, W / 2 - 2, y + 6, 2.5, '#ffffff99');
    txf(g, 'Liste de courses', W / 2, y + H * .055, W * .062, '#1d4fb8', {w: 700});
    P.list.forEach((it, i) => { const ly = y + H * (.135 + i * .09); food(g, COURSES[it][0], x + W * .17, ly, W * .13); txf(g, COURSES[it][1], x + W * .27, ly + 2, W * .052, '#22305e', {a: 'left', w: 600}); });
    g.restore();
  }
  function drawShelf(g, t) {
    g.fillStyle = vgrad(g, 0, H, ['#f3efe6', '#e3dccd']); g.fillRect(0, 0, W, H);
    rr(g, W * .06, H * .025, W * .88, H * .075, 12, '#c1121f'); tx(g, 'ÉPICERIE', W / 2, H * .063, W * .06, '#fff', {st: '#7a0c14', sw: 4});
    for (let row = 0; row < 3; row++) {                                                   // les étagères
      const y = H * (.27 + row * .225) + H * .095;
      rr(g, W * .03, y, W * .94, H * .025, 4, '#9a6b3c'); g.fillStyle = '#00000022'; g.fillRect(W * .03, y + H * .025, W * .94, 5);
      for (let c = 0; c < 3; c++) rr(g, W * (.13 + c * .3), y + 2, W * .14, H * .02, 3, '#fff8d6');
    }
    const P = RD();
    P.shelf.forEach((it, i) => {
      const c = cell(i), got = S.got & 1 << i, bad = S.bad & 1 << i;
      let dx = 0; if (bad && t - S.shake < .35) dx = Math.sin((t - S.shake) * 60) * 5;
      if (!got) food(g, COURSES[it][0], c.x + dx, c.y, Math.min(c.w, c.h) * .8);
      if (bad) { g.globalAlpha = .9; line(g, c.x - 22, c.y - 22, c.x + 22, c.y + 22, MBAD, 7); line(g, c.x + 22, c.y - 22, c.x - 22, c.y + 22, MBAD, 7); g.globalAlpha = 1; }
    });
    // le caddie en bas, avec ce qui est déjà dedans
    const cy = H * .935, need = P.list.length, found = P.shelf.filter((x, j) => S.got & 1 << j).length;
    rr(g, W * .2, cy - H * .035, W * .6, H * .06, 14, '#ffffffcc', '#c9c2b2', 2);
    for (let i = 0; i < need; i++) { const x = W / 2 + (i - (need - 1) / 2) * W * .1; if (i < found) food(g, COURSES[P.list[i]][0], x, cy - 4, W * .085); else { circ(g, x, cy - 4, W * .025, '#d9d3c6'); } }
    for (const f of S.fly) { const k = clamp01((t - f.t) / .45); if (k >= 1) continue; food(g, COURSES[f.i][0], lerp(f.x, W / 2, easeIO(k)), lerp(f.y, cy, easeIO(k)) - Math.sin(k * Math.PI) * 40, W * .14 * (1 - k * .4)); }
  }
  return {
    dur: 3 * (CO_IN + CO_SHOP + CO_REV) + CO_SHOW.reduce((a, b) => a + b) + .5, hint: 'Retiens la liste, puis touche les bons produits',
    init(w, h) { W = w; H = h; plan = coursesPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, got: 0, bad: 0, pts: 0, wrong: 0, ms: 0, fly: [], shake: -9}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.ph !== 'shop') return;
      for (let i = 0; i < 9; i++) { const c = cell(i); if (Math.abs(x - c.x) < c.w / 2 && Math.abs(y - c.y) < c.h / 2) { pick(i, t); return; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = phOf(S, t);
      if (this.mode === 'ai' && ai && S.ph === 'shop') {
        const A = ai[S.r];
        A.forEach(a => { if (!a.done && e >= a.t) { a.done = 1; pick(a.i, t); } });
      }
      if (S.ph === 'in' && e >= CO_IN) go('show', S.phT + CO_IN);
      else if (S.ph === 'show' && e >= CO_SHOW[S.r]) go('shop', S.phT + CO_SHOW[S.r]);
      else if (S.ph === 'shop' && e >= CO_SHOP) { S.ms += CO_SHOP * 1000; go('rev', t); ban.show('Temps écoulé !', MBAD, null, .9); L.snd('quizKo'); }
      else if (S.ph === 'rev' && e >= CO_REV) { if (S.r >= 2) { this.over = true; S.ph = 'end'; } else { S.r++; S.got = 0; S.bad = 0; S.fly = []; go('in', S.phT + CO_REV); } }
    },
    bar(t) { const e = phOf(S, t); return S.ph === 'show' ? 1 - e / CO_SHOW[S.r] : S.ph === 'shop' ? 1 - e / CO_SHOP : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t);
      drawShelf(g, t);
      if (S.ph === 'in' || S.ph === 'show') {
        g.fillStyle = '#16205acc'; g.fillRect(0, 0, W, H);
        if (S.ph === 'in') { tx(g, `Liste ${S.r + 1}/3`, W / 2, H * .42, W * .1, MGOLD, {sw: 7}); txf(g, `${CO_SIZES[S.r]} produits à retenir`, W / 2, H * .51, W * .055, '#fff'); }
        else drawList(g, easeOut(e / .3));
      }
      fx.draw(g); ban.draw(g, W, H * .45, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.max(0, S.pts - S.wrong) * 100000 + Math.max(0, 99999 - S.ms), live: () => Math.max(0, S.pts - S.wrong),
    scoreTxt: () => `${ic('shopping-cart-simple')} ${Math.max(0, S.pts - S.wrong)}`, endTxt: v => `${Math.floor(v / 100000)} produit${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, S.r, ['in', 'show', 'shop', 'rev', 'end'].indexOf(S.ph), S.phT, S.pts, S.wrong, S.got, S.bad],
    apply(a) {
      const [, r, ph, phT, pts, wrong, got, bad] = a;
      if (r === S.r) { for (let i = 0; i < 9; i++) { const c = cell(i); if (got & 1 << i && !(S.got & 1 << i)) { popTxt(c.x, c.y - c.h * .4, '+1', MGOOD); S.fly.push({i: RD().shelf[i], x: c.x, y: c.y, t: a[0]}); } if (bad & 1 << i && !(S.bad & 1 << i)) { popTxt(c.x, c.y - c.h * .4, '−1', MBAD); S.shake = a[0]; } } }
      else S.fly = [];
      S.r = r; S.ph = ['in', 'show', 'shop', 'rev', 'end'][ph] || 'in'; S.phT = phT; S.pts = pts; S.wrong = wrong; S.got = got; S.bad = bad;
    },
    ai(v, salt = 1) {                                          // un bot : il trouve une partie de chaque liste, à son rythme
      const P0 = Math.floor(v / 100000), r = seedR(cfg, 91 + salt);
      let left = P0;
      ai = plan.map((p, ri) => {
        const n = Math.max(0, Math.min(p.list.length, left)); left -= n;
        const idx = p.shelf.map((it, i) => [it, i]).filter(([it]) => p.list.includes(it)).map(([, i]) => i).sort(() => r() - .5).slice(0, n);
        return idx.map((i, k) => ({i, t: .8 + k * (.55 + r() * .4)}));
      });
    },
  };
}
PLACE_GAMES.courses = {
  name: 'La liste de courses', rule: 'La liste de courses s’affiche quelques secondes, puis le rayon : touche tout ce qui était sur la liste. Un produit qui n’y était pas : −1. 3 listes, de plus en plus longues.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 1299999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100000) + '/12', sub: v => 'en ' + mgSec(99999 - v % 100000) + ' s',
  bot: () => { let p = 0, ms = 0; CO_SIZES.forEach((n, i) => { let f = 0; for (let k = 0; k < n; k++) if (R() < .86 - i * .07) f++; if (R() < .18) p--; p += f; ms += f === n ? 900 + n * (550 + R() * 350) : CO_SHOP * 1000; }); return Math.max(0, p) * 100000 + Math.max(0, 99999 - Math.round(ms)); },
  sim: (v, c, t) => { const end = 3 * (CO_IN + CO_REV) * 1000 + 10500 + (99999 - v % 100000); return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100000) * Math.max(0, t) / end)}; },
  dur: v => 3 * (CO_IN + CO_REV) * 1000 + 10500 + (99999 - v % 100000) + 200,
  viz: s => lanePts(ic('shopping-cart-simple'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100000) : undefined}, 12), scene: coursesScene,
};

// ================================================================ 5. LE VIEUX GYMNASE : « Le panier »
// Une pichenette vers le haut pour lancer le ballon : la longueur du geste règle la force, le côté règle la direction.
// Le panier se met à bouger au bout de quelques secondes. Ficelle (dans le filet sans toucher) : 2 points.
const BK_DUR = 22, BK_FLY = .8;
const bkHoop = (t, W) => W / 2 + (t < 7 ? 0 : t < 14 ? Math.sin((t - 7) * 1.5) * W * .17 : Math.sin((t - 14) * 2.3 + 1) * W * .24);
function basketScene(cfg, q) {
  let W, H, S, fx, ban, start = null, plan = null; const L = mkLoud();
  const col = pcol(q), BY = () => H * .84, RIMY = () => H * .3;
  const res = (p, e) => p < .84 ? 'short' : p > 1.2 ? 'long' : e < .42 && Math.abs(p - 1) < .09 ? 'swish' : e < 1 ? 'in' : e < 1.5 ? 'rim' : 'off';
  function throwBall(t, aim, p) {
    S.fly = {t0: t, aim, p, hx: bkHoop(t + BK_FLY, W)}; S.throws++; L.snd('whoosh');
    const x1 = W / 2 + aim * W * .45; S.fly.e = Math.abs(x1 - S.fly.hx) / (W * .07); S.fly.res = res(p, S.fly.e);
  }
  function land(t) {
    const f = S.fly, r = f.res;
    if (r === 'swish' || r === 'in') {
      const p = r === 'swish' ? 2 : 1; S.pts += p; S.made++;
      popTxt(f.hx, RIMY() - 40, r === 'swish' ? 'Ficelle ! +2' : 'Panier ! +1', r === 'swish' ? MGOLD : MGOOD);
      L.snd(r === 'swish' ? 'swish' : 'boing'); if (r === 'swish') L.snd('bar'); L.vib(r === 'swish' ? 30 : 15); fx.burst(f.hx, RIMY() + 20, 16, ['#ff8a1e', '#ffd23f', '#ffffff'], 170, .6, 300, 4);
      S.net = t;
    } else { ban.show(r === 'short' ? 'Trop court !' : r === 'long' ? 'Trop long !' : r === 'rim' ? 'Sur le cercle…' : 'À côté !', MBAD, null, .8); L.snd(r === 'rim' ? 'boing' : 'thump'); }
    S.last = r; S.fly.done = t;
  }
  return {
    dur: BK_DUR, hint: 'Glisse le ballon vers le panier et lâche',
    init(w, h) { W = w; H = h; S = {pts: 0, made: 0, throws: 0, fly: null, net: -9, last: ''}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode || (S.fly && !S.fly.done)) return; start = [x, y, t]; },
    up(x, y, t) {
      if (this.mode || !start) return;
      const dx = x - start[0], dy = y - start[1]; start = null;
      if (dy > -25 || (S.fly && !S.fly.done)) return;
      throwBall(t, dx / (W * .55), -dy / (H * .42));
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && !(S.fly && !S.fly.done)) {
        const nx = plan[S.throws]; if (nx && t >= nx.t) {
          const hx = bkHoop(t + BK_FLY, W), want = (hx - W / 2) / (W * .45), left = plan.P0 - S.pts;
          const kind = left <= 0 ? 'miss' : nx.k === 'sw' && left < 2 ? 'mk' : nx.k;          // jamais plus que son vrai score
          throwBall(t, want + (kind === 'miss' ? nx.da : kind === 'mk' ? (nx.da > 0 ? .06 : -.06) : 0), kind === 'sw' ? 1 : kind === 'mk' ? 1.12 : nx.p);
        }
      }
      if (S.fly && !S.fly.done && t >= S.fly.t0 + BK_FLY) land(t);
    },
    draw(g, t) {
      const dt = 1 / 60, hx = bkHoop(t, W), ry = RIMY();
      // le vieux gymnase : murs en brique peinte, grandes fenêtres, parquet
      g.fillStyle = vgrad(g, 0, H * .55, ['#d8c9a8', '#c7b38c']); g.fillRect(0, 0, W, H * .55);
      for (let i = 0; i < 4; i++) { const x = W * (.06 + i * .24); rr(g, x, H * .03, W * .17, H * .16, 4, vgrad(g, H * .03, H * .19, ['#bfe4ff', '#e9f6ff']), '#6b5a43', 3); line(g, x + W * .085, H * .03, x + W * .085, H * .19, '#6b5a43', 2); line(g, x, H * .11, x + W * .17, H * .11, '#6b5a43', 2); }
      g.fillStyle = '#2f5d8a'; g.fillRect(0, H * .38, W, H * .17);
      g.fillStyle = vgrad(g, H * .55, H, ['#c98d4e', '#e0a868']); g.fillRect(0, H * .55, W, H * .45);
      g.strokeStyle = '#b07a3e'; g.lineWidth = 1; for (let i = -12; i <= 12; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .04, H * .55); g.lineTo(W / 2 + i * W * .16, H); g.stroke(); }
      g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.beginPath(); g.ellipse(W / 2, H * .72, W * .3, H * .07, 0, 0, Math.PI); g.stroke();
      g.beginPath(); g.moveTo(W * .3, H * .55); g.lineTo(W * .2, H * .72); g.moveTo(W * .7, H * .55); g.lineTo(W * .8, H * .72); g.stroke();
      rr(g, W * .04, H * .4, W * .3, H * .08, 8, '#16161c', '#5a5a66', 2); txf(g, 'VIEUX GYMNASE', W * .19, H * .423, W * .03, '#ffb703', {w: 700}); tx(g, String(S.pts).padStart(2, '0'), W * .19, H * .46, W * .05, '#ff4d4d', {st: false});
      // le panneau et le panier
      line(g, hx, ry - H * .15, hx, ry - H * .3, '#555', 6);
      rr(g, hx - W * .16, ry - H * .15, W * .32, H * .15, 6, '#ffffffee', '#c8102e', 3); rr(g, hx - W * .06, ry - H * .085, W * .12, H * .07, 3, null, '#c8102e', 3);
      const netT = t - S.net, wig = netT < .5 ? Math.sin(netT * 30) * 4 * (1 - netT / .5) : 0;
      const drawNet = () => { g.strokeStyle = '#ffffffdd'; g.lineWidth = 1.6; for (let i = 0; i <= 6; i++) { const a = -W * .07 + i * W * .14 / 6; g.beginPath(); g.moveTo(hx + a, ry); g.lineTo(hx + a * .6 + wig, ry + H * .07); g.stroke(); } for (let j = 1; j <= 3; j++) { const k = j / 3; g.beginPath(); g.moveTo(hx - W * .07 * (1 - .4 * k) + wig * k, ry + H * .07 * k); g.lineTo(hx + W * .07 * (1 - .4 * k) + wig * k, ry + H * .07 * k); g.stroke(); } };
      g.beginPath(); g.ellipse(hx, ry, W * .075, H * .014, 0, Math.PI, 0); g.strokeStyle = '#e85d04'; g.lineWidth = 4; g.stroke();
      // le ballon en vol (derrière ou devant le cercle selon le moment)
      const f = S.fly; let front = true, ball = null;
      if (f) {
        const k = (t - f.t0) / BK_FLY, x0 = W / 2, x1 = W / 2 + f.aim * W * .45, y0 = BY();
        if (k < 1) { const kk = clamp01(k); ball = {x: lerp(x0, x1, kk), y: lerp(y0, ry - 10 - (f.p - 1) * H * .35, kk) - Math.sin(kk * Math.PI) * H * .3 * f.p, r: W * .085 * (1 - .58 * kk)}; front = k < .5; }
        else {
          const u = Math.min(1.2, t - f.t0 - BK_FLY), r = W * .085 * .42;
          if (f.res === 'swish' || f.res === 'in') ball = {x: lerp(x1, f.hx, clamp01(u * 5)), y: ry - 10 + u * H * .9, r}, front = false;
          else if (f.res === 'short') ball = {x: x1, y: ry - 10 - (f.p - 1) * H * .35 + u * H * 1.1, r};
          else ball = {x: x1 + (x1 > f.hx ? 1 : -1) * u * W * .5, y: ry - 10 + u * H * .4 - Math.sin(clamp01(u * 2.5) * Math.PI) * H * .08, r};
          if (u >= 1.2) ball = null;
        }
      }
      const drawBall = b => { ell(g, b.x, b.y + b.r * .1, b.r, b.r, '#d9620f'); circ(g, b.x, b.y, b.r, '#f07c1e'); g.strokeStyle = '#4a2208'; g.lineWidth = Math.max(1, b.r * .07); g.beginPath(); g.arc(b.x, b.y, b.r, 0, Math.PI * 2); g.moveTo(b.x - b.r, b.y); g.lineTo(b.x + b.r, b.y); g.moveTo(b.x, b.y - b.r); g.lineTo(b.x, b.y + b.r); g.stroke(); g.beginPath(); g.arc(b.x - b.r * 1.3, b.y, b.r * .95, -.8, .8); g.arc(b.x + b.r * 1.3, b.y, b.r * .95, Math.PI - .8, Math.PI + .8); g.stroke(); circ(g, b.x - b.r * .35, b.y - b.r * .35, b.r * .25, '#ffffff33'); };
      if (ball && !front) drawBall(ball);
      drawNet(); g.beginPath(); g.ellipse(hx, ry, W * .075, H * .014, 0, 0, Math.PI); g.strokeStyle = '#e85d04'; g.lineWidth = 4; g.stroke();
      if (ball && front) drawBall(ball);
      // le prochain ballon, en bas, prêt à partir
      if (!f || f.done) {
        const pulse = 1 + Math.sin(t * 5) * .03; ell(g, W / 2, BY() + W * .085, W * .08, W * .02, '#0004'); drawBall({x: W / 2, y: BY(), r: W * .085 * pulse});
        if (S.throws === 0) { const k = (t % 1.3) / 1.3; g.globalAlpha = 1 - k; line(g, W / 2, BY() - W * .12, W / 2, BY() - W * .12 - k * H * .2, '#ffffff', 5); g.beginPath(); g.moveTo(W / 2 - 12, BY() - W * .12 - k * H * .2 + 10); g.lineTo(W / 2, BY() - W * .12 - k * H * .2 - 6); g.lineTo(W / 2 + 12, BY() - W * .12 - k * H * .2 + 10); g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
      }
      if (start && !this.mode) { g.globalAlpha = .5; line(g, W / 2, BY(), W / 2, BY() - 4, col, 6); g.globalAlpha = 1; }
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.pts * 100 + Math.max(0, 99 - S.throws), live: () => S.pts,
    scoreTxt: () => `${ic('basketball')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => { const f = S.fly; return [t, S.pts, S.throws, f ? f.t0 : -1, f ? f.aim : 0, f ? f.p : 0, f ? f.hx / W : 0, f ? ['short', 'long', 'swish', 'in', 'rim', 'off'].indexOf(f.res) : -1, f && f.done ? 1 : 0]; },
    apply(a) {
      const [, pts, th, ft0, aim, p, hx, ri, dn] = a;
      if (ft0 >= 0 && (!S.fly || S.fly.t0 !== ft0)) S.fly = {t0: ft0, aim, p, hx: hx * W, res: ['short', 'long', 'swish', 'in', 'rim', 'off'][ri]};
      if (S.fly && dn && !S.fly.done) { S.fly.done = a[0]; const r = S.fly.res; if (r === 'swish' || r === 'in') { popTxt(S.fly.hx, RIMY() - 40, r === 'swish' ? 'Ficelle ! +2' : 'Panier ! +1', r === 'swish' ? MGOLD : MGOOD); S.net = a[0]; } else ban.show(r === 'short' ? 'Trop court !' : r === 'long' ? 'Trop long !' : 'À côté !', MBAD, null, .8); }
      S.pts = pts; S.throws = th;
    },
    ai(v, salt = 1) {                                          // un bot : des tirs réguliers, réussis ou ratés pour faire son score
      const P0 = Math.floor(v / 100), th = Math.max(Math.ceil(P0 / 2), 99 - v % 100), r = seedR(cfg, 113 + salt);
      const n = Math.min(th, 20), gap = (BK_DUR - 1.5) / Math.max(1, n);
      let left = P0; plan = []; plan.P0 = P0;
      for (let i = 0; i < n; i++) {
        const rest = n - i, sw = left >= 2 * rest || (left >= 2 && r() < .25), mk = sw || left > 0 && (left >= rest || r() < left / rest);
        if (sw) left -= 2; else if (mk) left -= 1;
        plan.push({t: .6 + i * gap + r() * gap * .3, k: sw ? 'sw' : mk ? 'mk' : 'miss', p: r() < .5 ? .7 : 1.3, da: (r() < .5 ? -1 : 1) * (.03 + r() * .06)});
      }
    },
  };
}
PLACE_GAMES.basket = {
  name: 'Le panier', rule: 'Glisse le ballon vers le haut et lâche : plus tu glisses loin, plus il part fort, et le côté règle la direction. Ficelle (sans toucher le cercle) : 2 points, sinon 1. Au bout de quelques secondes, le panier se met à bouger !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 99999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => (99 - v % 100) + ' tirs',
  bot: () => { let p = 0; const n = 12 + Math.floor(R() * 7); for (let i = 0; i < n; i++) { const x = R(), hard = i > n * .45; p += x < (hard ? .14 : .22) ? 2 : x < (hard ? .5 : .62) ? 1 : 0; } return p * 100 + Math.max(0, 99 - n); },
  sim: progSim(v => Math.floor(v / 100), BK_DUR * 1000), dur: () => BK_DUR * 1000,
  viz: s => lanePts(ic('basketball'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 30), scene: basketScene,
};

// ================================================================ 6. SAUT-GRAND : « Le salto »
// Appuie pour sauter et te mettre en boule (tu tournes), lâche pour t'ouvrir. Rentre dans l'eau bien droit !
// Chaque demi-tour vaut un point, l'entrée parfaite un de plus. Un plat ? C'est la foulure de Micheau…
const SA_FALL = 1.3, SA_N = 3, SA_W1 = Math.PI * 2 * 1.55, SA_W0 = .35;
const saltoName = n => ['Chandelle', 'Plongeon', 'Salto !', 'Salto et demi !', 'Double salto !', 'Double et demi !', 'Triple salto !', 'Triple et demi !!'][Math.min(7, n)] || 'Incroyable !';
function saltoScore(a) { const n = Math.max(0, Math.round(a / Math.PI)), e = Math.abs(a - n * Math.PI); return e < .5 && n > 0 ? {n, e, pts: n + (e < .17 ? 1 : 0)} : {n, e, pts: 0}; }
function saltoScene(cfg, q) {
  let W, H, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const name = q && q.n, col = pcol(q);
  const X0 = () => W * .3, Y0 = () => H * .3, YW = () => H * .84;
  const pos = (t) => { const u = t - S.t0; return [X0() + u * W * .3, Y0() - u * H * .5 + u * u * H * .86]; };
  function takeoff(t) { S.st = 1; S.t0 = t; S.a = 0; S.w = 0; L.snd('whoosh'); }
  function enter(t) {
    const r = saltoScore(S.a); S.st = 2; S.stT = t; S.pts += r.pts; S.lastN = r.n; S.lastP = r.pts; S.sumE += r.e; S.j++;
    const [x] = pos(t);
    if (r.pts) { ban.show(r.e < .17 ? 'Parfait !' : saltoName(r.n), r.e < .17 ? MGOLD : MGOOD, `+${r.pts}`); L.snd('splash', .6); L.snd(r.n >= 4 ? 'cheer' : 'ding'); fx.burst(x, YW(), 16, ['#ffffff', '#bfe9ff'], 200, .8, 600, 4, 260); }
    else { ban.show(r.e >= 1.1 ? 'La foulure de Micheau !' : r.n === 0 ? 'Chandelle…' : 'Plat !', MBAD, r.e >= .5 ? 'aïe aïe aïe' : '+0', 1.4); L.snd('splash', 1.5); L.snd('ooh'); L.vib(120); fx.burst(x, YW(), 34, ['#ffffff', '#bfe9ff', '#9fd4f0'], 320, 1, 700, 5, 380); }
    fx.ring(x, YW(), '#ffffff', W * .22, .9, 3, .25);
  }
  return {
    dur: 15, hint: 'Appuie : tu sautes et tu tournes · lâche : tu t’ouvres',
    init(w, h) { W = w; H = h; S = {j: 0, st: 0, stT: 0, t0: 0, a: 0, w: 0, tuck: false, pts: 0, lastN: 0, lastP: 0, sumE: 0}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode) return; S.tuck = true; if (S.st === 0 && t - S.stT > .25) takeoff(t); },
    up() { if (this.mode) return; S.tuck = false; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'ai' && plan) {
        const P = plan[S.j];
        if (P && S.st === 0 && t - S.stT >= P.wait) { takeoff(t); }
        S.tuck = !!(P && S.st === 1 && t - S.t0 < P.hold);
      }
      if (S.st === 1) {
        S.w += ((S.tuck ? SA_W1 : SA_W0) - S.w) * (1 - Math.exp(-dt / (S.tuck ? .09 : .07)));
        S.a += S.w * dt;
        if (this.mode !== 'tv' && t - S.t0 >= SA_FALL) enter(t);
      } else if (S.st === 0 && this.mode !== 'tv' && S.j < SA_N && t - S.stT > 3.6) { S.tuck = false; takeoff(t); }   // pas de saut : on saute tout seul
      else if (S.st === 2 && this.mode !== 'tv' && t - S.stT > 1.25) { if (S.j >= SA_N) this.over = true; else { S.st = 0; S.stT = t; S.a = 0; S.w = 0; } }
    },
    draw(g, t) {
      const dt = 1 / 60, fx0 = W * .62, fw = W * .22;
      bgLayer(g, W, H, BG, 'falaise', g => {
      g.fillStyle = vgrad(g, 0, H, ['#6ec3f2', '#b8e4fb', '#dff3ff']); g.fillRect(0, 0, W, H);
      for (const [x, y, r, c] of [[.15, .2, .2, '#4f8f3a'], [.45, .16, .22, '#5a9a40'], [.8, .2, .24, '#4a8a36'], [1, .28, .2, '#3f7f30']]) circ(g, W * x, H * y, W * r, c);
      g.fillStyle = '#3d7a2e'; g.fillRect(0, H * .24, W, H * .2);
      // la cascade du Saut-Grand, au fond à droite
      g.fillStyle = '#6d6a63'; g.beginPath(); g.moveTo(W * .5, H * .26); g.lineTo(W, H * .2); g.lineTo(W, H * .84); g.lineTo(W * .5, H * .84); g.closePath(); g.fill();
      for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#7c786f' : '#5e5b55'; g.fillRect(W * .5, H * (.3 + i * .09), W * .5, H * .035); }
      g.fillStyle = vgrad(g, H * .24, H * .84, ['#e8f6ff', '#bfe6fb', '#ffffff']); g.fillRect(fx0, H * .24, fw, H * .6);
      // la falaise d'où l'on saute
      g.fillStyle = '#7a7266'; g.beginPath(); g.moveTo(0, Y0() + 6); g.lineTo(X0() + W * .03, Y0() + 6); g.lineTo(X0() - W * .02, H * .5); g.lineTo(X0() + W * .02, H * .66); g.lineTo(X0() - W * .04, H * .84); g.lineTo(0, H * .84); g.closePath(); g.fill();
      for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#8c8478' : '#655e54'; g.fillRect(0, Y0() + 12 + i * H * .075, X0() - W * .04 - (i % 3) * 6, H * .03); }
      g.fillStyle = '#5d9b3f'; g.fillRect(0, Y0(), X0() + W * .03, 8);
      g.fillStyle = vgrad(g, YW(), H, ['#1d7fa3', '#0e4d68']); g.fillRect(0, YW(), W, H - YW());
      });
      g.strokeStyle = '#ffffffcc'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const x = fx0 + (i + .5) * fw / 9, o = (t * 260 + i * 53) % (H * .6); g.beginPath(); g.moveTo(x, H * .24 + o); g.lineTo(x, H * .24 + o + H * .08); g.stroke(); }
      // le bassin
      g.strokeStyle = '#ffffff55'; g.lineWidth = 2; for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 0; x <= W; x += 10) { const y = YW() + 10 + i * 14 + Math.sin(x * .05 + t * 2 + i) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      for (let i = 0; i < 6; i++) ell(g, fx0 + fw * (i / 5), YW() + 4 + Math.sin(t * 6 + i) * 2, 16, 6, '#ffffffcc');
      // le sauteur : sa tête (sa photo), corps en boule ou tendu
      let x, y, a = S.a, tuck = S.tuck && S.st === 1, alpha = 1;
      if (S.st === 1) [x, y] = pos(t);
      else if (S.st === 2) { [x, y] = pos(S.stT); y += (t - S.stT) * 40; alpha = Math.max(0, 1 - (t - S.stT) * 3); }
      else { x = X0() - W * .01; y = Y0() - 2; a = 0; alpha = clamp01((t - S.stT) * 4); }
      if (alpha > 0) {
        const s = H * .075;
        g.save(); g.globalAlpha = alpha; g.translate(x, y - (S.st === 0 ? s * .9 : 0)); g.rotate(a);
        if (tuck) {
          ell(g, 0, s * .1, s * .45, s * .4, col); line(g, s * .1, s * .25, s * .45, -s * .05, '#f1c7a5', s * .2); line(g, s * .45, -s * .05, s * .3, -s * .35, '#f1c7a5', s * .18);
          line(g, -s * .1, -s * .05, s * .35, -s * .2, '#f1c7a5', s * .15);
          if (name) face(g, name, -s * .05, -s * .45, s * .3, 2); else circ(g, -s * .05, -s * .45, s * .3, '#f1c7a5');
        } else {
          line(g, -s * .08, s * .35, -s * .1, s * 1, '#f1c7a5', s * .18); line(g, s * .08, s * .35, s * .1, s * 1, '#f1c7a5', s * .18);
          rr(g, -s * .24, -s * .25, s * .48, s * .7, s * .2, col);
          line(g, -s * .2, -s * .2, -s * .32, -s * .95, '#f1c7a5', s * .14); line(g, s * .2, -s * .2, s * .32, -s * .95, '#f1c7a5', s * .14);
          if (name) face(g, name, 0, -s * .6, s * .3, 2); else circ(g, 0, -s * .6, s * .3, '#f1c7a5');
        }
        g.restore();
      }
      if (S.st === 0 && S.j < SA_N) { tx(g, `Saut ${S.j + 1}/${SA_N}`, W * .7, H * .1, W * .07, '#fff', {sw: 5}); txf(g, 'Appuie pour sauter !', W * .7, H * .155, W * .045, '#fff', {w: 700}); }
      if (S.st === 1) { const n = Math.floor(S.a / Math.PI); if (n > 0) tx(g, `${n / 2} tour${n > 2 ? 's' : ''}`.replace('.', ','), W * .82, H * .1, W * .06, MGOLD, {sw: 5}); }
      fx.draw(g); ban.draw(g, W, H * .44, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.pts * 100 + Math.max(0, 99 - Math.min(99, Math.round(S.sumE * 30))), live: () => S.pts,
    scoreTxt: () => `${ic('waves')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => [t, S.j, S.st, S.stT, S.t0, S.a, S.w, S.tuck ? 1 : 0, S.pts, S.lastN, S.lastP],
    apply(a) {
      const [, j, st, stT, t0, ang, w, tuck, pts, lastN, lastP] = a;
      if (st === 2 && S.st !== 2) { const [x] = pos(stT); ban.show(lastP ? saltoName(lastN) : 'Plat !', lastP ? MGOOD : MBAD, '+' + lastP); fx.burst(x, YW(), 20, ['#ffffff', '#bfe9ff'], 220, .8, 600, 4, 260); }
      Object.assign(S, {j, st, stT, t0, a: ang, w, tuck: !!tuck, pts, lastN, lastP});
    },
    ai(v, salt = 1) {                                          // un bot : pour chaque saut, un nombre de demi-tours et une entrée plus ou moins propre
      let P0 = Math.floor(v / 100); const r = seedR(cfg, 131 + salt);
      plan = [];
      for (let j = 0; j < SA_N; j++) {
        const rest = SA_N - j, want = j === SA_N - 1 ? P0 : Math.min(P0, Math.max(0, Math.round(P0 / rest + (r() - .5) * 2)));
        let n, e;
        if (want <= 0) { n = 1 + Math.floor(r() * 2); e = .7 + r() * .4; } else if (want >= 2 && r() < .5) { n = want - 1; e = r() * .14; } else { n = want; e = .2 + r() * .25; }
        P0 -= saltoScore(n * Math.PI + e).pts;
        const target = n * Math.PI + (r() < .5 ? -e : e);
        let lo = 0, hi = SA_FALL;                                   // combien de temps rester en boule pour arriver pile à cet angle
        for (let it = 0; it < 24; it++) { const h = (lo + hi) / 2; let a = 0, w = 0; for (let u = 0; u < SA_FALL; u += 1 / 60) { const tk = u < h; w += ((tk ? SA_W1 : SA_W0) - w) * (1 - Math.exp(-(1 / 60) / (tk ? .09 : .07))); a += w / 60; } if (a < target) lo = h; else hi = h; }
        plan.push({wait: .6 + r() * .9, hold: (lo + hi) / 2});
      }
    },
  };
}
PLACE_GAMES.salto = {
  name: 'Le salto', rule: 'Appuie pour sauter du Saut-Grand et te mettre en boule : tu tournes. Lâche pour t’ouvrir, et rentre dans l’eau bien droit (pieds ou tête en premier). Chaque demi-tour vaut 1 point, l’entrée parfaite +1. Un plat ? C’est la foulure de Micheau ! 3 sauts.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => 'précision ' + (v % 100) + ' %',
  bot: () => { let p = 0, e = 0; for (let j = 0; j < SA_N; j++) { const x = R(); if (x < .2) { e += .6; continue; } const n = 1 + Math.floor(R() * 3), ee = R() * .45; p += saltoScore(n * Math.PI + ee).pts; e += ee; } return p * 100 + Math.max(0, 99 - Math.round(e * 30)); },
  sim: progSim(v => Math.floor(v / 100), 9000), dur: () => 9000,
  viz: s => lanePts(ic('waves'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 18), scene: saltoScene,
};
