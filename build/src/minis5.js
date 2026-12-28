// ================================================================ 4. LE SPAR : « La liste de courses »
// La liste s'affiche quelques secondes, puis le rayon : touche tout ce qui était sur la liste (et rien d'autre !).
// Les produits de notre enfance (les photos de Reda, détourées) : la liste se change ici (COURSES), les images sont dans img/courses/.
const COURSES = [
  ['curly', 'Curly cacahuète'], ['3d', '3D’s Bugles'], ['limonade', 'Limonade'], ['sucettes', 'Sucettes Vidal'],
  ['tetes', 'Têtes Brûlées'], ['croco', 'Haribo Croco'], ['hubba', 'Hubba Bubba'], ['gaufcacao', 'Gaufrettes cacao'],
  ['gaufvanille', 'Gaufrettes vanille'], ['barqfraise', 'Barquettes fraise'], ['barqchoco', 'Barquettes chocolat'], ['oeufs', 'Œufs au plat'],
  ['icetea', 'Ice tea pêche'], ['coca', 'Coca-Cola'], ['crevette', 'Chips crevette'], ['bubblizz', 'Bubblizz'],
];
const PROD_IMG = {};
function prodImg(k) { let i = PROD_IMG[k]; if (!i) { i = PROD_IMG[k] = new Image(); i.decoding = 'async'; i.src = `img/courses/${k}.webp?v=1`; } return i; }
const coursesPreload = () => COURSES.forEach(([k]) => prodImg(k));
// un produit, centré en x, y, qui tient dans une case de taille s (sans le déformer), avec son ombre
function food(g, k, x, y, s) {
  const im = prodImg(k);
  if (!im.complete || !im.naturalWidth) { rr(g, x - s * .3, y - s * .38, s * .6, s * .76, 8, '#00000014'); return; }
  const f = Math.min(s / im.naturalWidth, s / im.naturalHeight), w = im.naturalWidth * f, h = im.naturalHeight * f;
  ell(g, x, y + h / 2 + 2, w * .42, Math.max(2, s * .05), '#00000026');
  g.drawImage(im, x - w / 2, y - h / 2, w, h);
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
  let W, H, plan, S, fx, ban, ai = null, pp = [], BG = {}; const L = mkLoud();
  const cell = i => { const cw = W * .3, ch = H * .19; return {x: W * (.2 + (i % 3) * .3), y: H * (.27 + Math.floor(i / 3) * .225), w: cw, h: ch}; };
  const RD = () => plan[Math.min(2, S.r)];
  const go = (ph, t) => { S.ph = ph; S.phT = t; };
  const pop = (x, y, txt, col) => pp.push({x, y, txt, col, t: 0});
  const PRICE = ['0,90 €', '1,20 €', '1,50 €', '0,60 €', '2,10 €', '1,80 €', '0,99 €', '1,35 €', '2,40 €', '0,75 €', '1,10 €', '1,65 €', '0,85 €', '2,20 €', '1,45 €', '0,50 €'];
  function pick(i, t) {
    if (S.ph !== 'shop' || S.got & 1 << i || S.bad & 1 << i) return;
    const it = RD().shelf[i], c = cell(i);
    if (RD().list.includes(it)) { S.got |= 1 << i; S.pts++; pop(c.x, c.y - c.h * .42, '+1', DS.good); L.snd('pop'); L.vib(12); fx.burst(c.x, c.y, 14, {kind: 'star', cols: [DS.gold, '#ffffff', DS.good], sp: 170, life: .6, grav: 200, sz: 5}); S.fly.push({i: it, x: c.x, y: c.y, t}); }
    else { S.bad |= 1 << i; S.wrong++; pop(c.x, c.y - c.h * .42, '−1', DS.bad); L.snd('buzz'); L.vib(70); S.shake = t; }
    const found = RD().shelf.filter((x, j) => S.got & 1 << j).length;
    if (found >= RD().list.length) { S.ms += Math.round((t - S.phT) * 1000); go('rev', t); ban.show('Liste complète !', DS.good, null, 1); L.snd('quizOk'); fx.burst(W / 2, H * .4, 30, {kind: 'confetti', cols: [DS.gold, '#fff', DS.good, '#e63946'], sp: 260, life: 1.1, grav: 260}); }
  }
  // la liste, écrite à la main sur un bloc ligné, punaisée
  function drawList(g, k, t) {
    const ink = DS.ink, P = RD(), w = W * .78, h = H * (.17 + P.list.length * .088), x = W / 2 - w / 2, y = H * .11 + (1 - k) * H;
    g.save(); g.translate(W / 2, y + h / 2); g.rotate(-.025); g.translate(-W / 2, -(y + h / 2));
    rrect(g, x + 4, y + 8, w, h, 8); g.fillStyle = 'rgba(10,10,40,.3)'; g.fill();
    rrect(g, x, y, w, h, 8); g.fillStyle = '#fffdf3'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.stroke();
    g.save(); rrect(g, x, y, w, h, 8); g.clip();
    g.strokeStyle = '#a9cdf0'; g.lineWidth = 1.2; for (let ly = y + H * .09; ly < y + h - 6; ly += H * .044) { g.beginPath(); g.moveTo(x, ly); g.lineTo(x + w, ly); g.stroke(); }
    line(g, x + W * .1, y, x + W * .1, y + h, '#f09a9a', 1.8);
    for (let i = 0; i < 6; i++) circ(g, x + w * (.12 + i * .155), y + 2, 4.5, 'rgba(10,10,40,.18)');
    g.restore();
    circ(g, W / 2, y + 9, 9, ink); circ(g, W / 2, y + 9, 7.5, '#e63946'); circ(g, W / 2 - 2.5, y + 6.5, 2.5, 'rgba(255,255,255,.7)');
    dsText(g, 'Liste de courses', x + W * .13, y + H * .052, W * .058, '#1d4fb8', {a: 'left', sh: false});
    dsPill(g, x + w - 10, y + H * .052, H * .03, `Liste ${S.r + 1}/3`, {a: 'right', fill: DS.gold});
    P.list.forEach((it, i) => {
      const ly = y + H * (.125 + i * .088), nm = COURSES[it][1], room = w - W * .3;
      food(g, COURSES[it][0], x + W * .155, ly, W * .135);
      dsText(g, nm, x + W * .27, ly + 2, W * .056, '#22305e', {f: DS.hand, a: 'left', sh: false, mw: room});
    });
    g.restore();
  }
  // le rayon du Spar en 2,5D : le fond perforé, les montants, trois étagères avec leur profondeur et leurs étiquettes de prix
  function paintBg(g) {
    const ink = DS.ink;
    g.fillStyle = vgrad(g, 0, H, ['#f6f1e7', '#ebe3d4']); g.fillRect(0, 0, W, H);
    // le sol en damier, vu de biais
    const fy = H * .855; g.fillStyle = '#d9d2c4'; g.fillRect(0, fy, W, H - fy);
    for (let r = 0; r < 6; r++) { const y0 = fy + (H - fy) * (r / 6) ** 1.3, y1 = fy + (H - fy) * ((r + 1) / 6) ** 1.3; for (let c = -6; c < 14; c++) if ((r + c) % 2 === 0) { const sp = (1 + r * .35) * W / 8, x0 = W / 2 + (c - 4) * sp; g.fillStyle = '#c9c0ae'; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + sp, y0); g.lineTo(x0 + sp * 1.06, y1); g.lineTo(x0 + sp * .06, y1); g.closePath(); g.fill(); } }
    // le fond du rayon, perforé
    rrect(g, W * .035, H * .125, W * .93, H * .735, 6); g.fillStyle = vgrad(g, H * .125, H * .86, ['#e6ecf1', '#d5dde5']); g.fill();
    g.fillStyle = 'rgba(60,80,100,.18)'; for (let y = H * .14; y < H * .85; y += 11) for (let x = W * .05 + ((y / 11) % 2) * 5.5; x < W * .95; x += 11) g.fillRect(x, y, 1.6, 1.6);
    rrect(g, W * .035, H * .125, W * .93, H * .735, 6); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    // la lumière des néons qui tombe d'en haut
    const lg = g.createLinearGradient(0, H * .12, 0, H * .5); lg.addColorStop(0, 'rgba(255,255,255,.45)'); lg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = lg; g.fillRect(W * .035, H * .125, W * .93, H * .38);
    // les montants
    for (const x of [W * .015, W * .955]) { rrect(g, x, H * .115, W * .03, H * .76, 3); g.fillStyle = '#b9c3cd'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke(); g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(x + 3, H * .12, 2.5, H * .75); for (let y = H * .14; y < H * .86; y += 9) g.fillRect(x + W * .012, y, 3, 3); }
    // les étagères
    for (let row = 0; row < 3; row++) {
      const y = H * (.27 + row * .225) + H * .095, d = H * .016;
      g.fillStyle = 'rgba(40,50,70,.18)'; g.fillRect(W * .045, y - d - 2, W * .91, 3);
      g.beginPath(); g.moveTo(W * .06, y - d); g.lineTo(W * .94, y - d); g.lineTo(W * .955, y); g.lineTo(W * .045, y); g.closePath(); g.fillStyle = '#f3f5f7'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke();
      rrect(g, W * .04, y, W * .92, H * .034, 3); g.fillStyle = vgrad(g, y, y + H * .034, ['#ffffff', '#dfe5ea']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
      g.fillStyle = 'rgba(20,30,50,.18)'; g.fillRect(W * .045, y + H * .034, W * .91, 5);
      for (let c = 0; c < 3; c++) { const tx = W * (.2 + c * .3), i = row * 3 + c; rrect(g, tx - W * .075, y + H * .006, W * .15, H * .022, 3); g.fillStyle = i % 4 === 2 ? '#ffd23f' : '#fff7d6'; g.fill(); g.strokeStyle = 'rgba(28,27,58,.6)'; g.lineWidth = 1.1; g.stroke();
        if (i % 4 === 2) { rrect(g, tx - W * .075, y + H * .006, W * .045, H * .022, [3, 0, 0, 3]); g.fillStyle = '#e63946'; g.fill(); dsText(g, '%', tx - W * .052, y + H * .018, H * .015, '#fff', {sh: false}); } }
    }
    // l'enseigne du rayon
    { const x = W * .06, y = H * .022, w = W * .74, h = H * .068;
      for (const sx of [x + w * .2, x + w * .8]) line(g, sx, 0, sx, y + 4, ink, 2);
      dsPanel(g, x, y, w, h, {fill: '#d62f3a', r: 12, lip: 4});
      dsText(g, 'ÉPICERIE', x + w / 2, y + h * .4, h * .46, '#fff', {out: ink, ow: 4, sh: false});
      dsText(g, 'rayon goûters & bonbons', x + w / 2, y + h * .8, h * .2, '#ffe2e2', {f: DS.body, sh: false}); }
    dsVignette(g, W, H, .18);
  }
  // le panier en plastique rouge, en bas : ce qui est déjà dedans, les places qui restent
  function drawBasket(g, t) {
    const ink = DS.ink, P = RD(), need = P.list.length, found = P.shelf.filter((x, j) => S.got & 1 << j).length, by = H * .945, bw = W * .62, bh = H * .07, x0 = W / 2 - bw / 2;
    dsShadow(g, W / 2, by + bh * .55, bw * .55, H * .012, .35);
    // ce qui dépasse du panier
    const got = P.shelf.map((it, j) => [it, j]).filter(([, j]) => S.got & 1 << j).map(([it]) => it);
    got.forEach((it, i) => food(g, COURSES[it][0], W / 2 + (i - (got.length - 1) / 2) * W * .095, by - bh * .62, W * .1));
    g.beginPath(); g.moveTo(x0, by - bh * .45); g.lineTo(x0 + bw, by - bh * .45); g.lineTo(x0 + bw - W * .03, by + bh * .5); g.lineTo(x0 + W * .03, by + bh * .5); g.closePath();
    g.fillStyle = vgrad(g, by - bh * .45, by + bh * .5, ['#ef4b4b', '#c42a2a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.lineJoin = 'round'; g.stroke();
    g.fillStyle = 'rgba(90,10,10,.35)'; for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) { const xx = x0 + W * .05 + c * (bw - W * .1) / 8, yy = by - bh * .12 + r * bh * .3; rrect(g, xx - 5, yy - 3.5, 10, 7, 3); g.fill(); }
    rrect(g, x0 - 4, by - bh * .55, bw + 8, bh * .18, 5); g.fillStyle = '#f15a5a'; g.fill(); g.stroke();
    for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(W / 2 + sd * bw * .42, by - bh * .5); g.quadraticCurveTo(W / 2 + sd * bw * .2, by - bh * 1.5, W / 2, by - bh * 1.35); g.strokeStyle = ink; g.lineWidth = 5; g.stroke(); g.strokeStyle = '#3a3a48'; g.lineWidth = 2.5; g.stroke(); }
    dsPill(g, x0 + bw + 6, by - bh * .1, H * .034, `${found}/${need}`, {a: 'left', fill: found >= need ? DS.good : DS.paper, col: found >= need ? '#fff' : ink});
    for (const f of S.fly) { const k = clamp01((t - f.t) / .45); if (k >= 1) continue; food(g, COURSES[f.i][0], lerp(f.x, W / 2, easeIO(k)), lerp(f.y, by - bh * .6, easeIO(k)) - Math.sin(k * Math.PI) * 50, W * .15 * (1 - k * .35)); }
  }
  function drawShelf(g, t) {
    const ink = DS.ink, bk = 'spar' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
    bgLayer(g, W, H, BG, bk, paintBg);
    const P = RD(), e = phOf(S, t);
    P.shelf.forEach((it, i) => {
      const c = cell(i), got = S.got & 1 << i, bad = S.bad & 1 << i, sy = c.y + c.h * .04;
      let dx = 0; if (bad && t - S.shake < .35) dx = Math.sin((t - S.shake) * 60) * 5;
      if (!got) food(g, COURSES[it][0], c.x + dx, sy, Math.min(c.w * .92, c.h * .9));
      dsText(g, PRICE[it % PRICE.length], c.x + W * (i % 4 === 2 ? .018 : 0), H * (.27 + Math.floor(i / 3) * .225) + H * .095 + H * .017, H * .015, ink, {f: DS.body, sh: false});
      if (bad) { g.save(); g.translate(c.x, c.y); g.lineCap = 'round'; for (const [col, w] of [[ink, 10], [DS.bad, 6]]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(-22, -22); g.lineTo(22, 22); g.moveTo(22, -22); g.lineTo(-22, 22); g.stroke(); } g.restore(); }
      // fin de manche : les produits oubliés, entourés
      if (S.ph === 'rev' && !got && P.list.includes(it)) { const pul = 1 + Math.sin(t * 10) * .05; g.save(); g.translate(c.x, sy); g.scale(pul, pul); g.setLineDash([7, 6]); g.beginPath(); g.ellipse(0, 0, c.w * .46, c.h * .5, 0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = 5; g.stroke(); g.strokeStyle = DS.gold; g.lineWidth = 3; g.stroke(); g.restore(); }
    });
    if (S.ph === 'rev') { const miss = P.list.length - P.shelf.filter((x, j) => S.got & 1 << j).length; if (miss > 0) dsPill(g, W / 2, H * .135, H * .034, `Oublié${miss > 1 ? 's' : ''} : ${miss}`, {fill: '#fff3c0'}); }
    drawBasket(g, t);
    // le chrono du rayon
    if (S.ph === 'shop' || S.ph === 'rev') { const left = S.ph === 'shop' ? Math.max(0, CO_SHOP - e) : 0, k = left / CO_SHOP, cx = W * .9, cy = H * .056, r = H * .026;
      circ(g, cx, cy, r + 2.5, ink); circ(g, cx, cy, r, '#fff'); g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r * .85, -Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); g.closePath(); g.fillStyle = k < .3 ? DS.bad : k < .6 ? DS.gold : DS.good; g.fill(); circ(g, cx, cy, r * .55, '#fff'); dsText(g, String(Math.ceil(left)), cx, cy + 1, r * .72, ink, {sh: false}); }
  }
  return {
    dur: 3 * (CO_IN + CO_SHOP + CO_REV) + CO_SHOW.reduce((a, b) => a + b) + .5, skin: 'ds', hint: 'Retiens la liste, puis touche les bons produits',
    init(w, h) { coursesPreload(); W = w; H = h; plan = coursesPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, got: 0, bad: 0, pts: 0, wrong: 0, ms: 0, fly: [], shake: -9}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; pp = []; },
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
        A.forEach(a => { if (!a.done && S.ph === 'shop' && e >= a.t) { a.done = 1; pick(a.i, S.phT + a.t); } });   // à l'instant prévu : le temps tombe pile
      }
      if (S.ph === 'in' && e >= CO_IN) go('show', S.phT + CO_IN);
      else if (S.ph === 'show' && e >= CO_SHOW[S.r]) go('shop', S.phT + CO_SHOW[S.r]);
      else if (S.ph === 'shop' && e >= CO_SHOP) { S.ms += CO_SHOP * 1000; go('rev', t); ban.show('Temps écoulé !', DS.bad, null, 1); L.snd('quizKo'); }
      else if (S.ph === 'rev' && e >= CO_REV) { if (S.r >= 2) { this.over = true; S.ph = 'end'; } else { S.r++; S.got = 0; S.bad = 0; S.fly = []; go('in', S.phT + CO_REV); } }
    },
    bar(t) { const e = phOf(S, t); return S.ph === 'show' ? 1 - e / CO_SHOW[S.r] : S.ph === 'shop' ? 1 - e / CO_SHOP : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t), ink = DS.ink, clean = !!window.__thumbClean;
      drawShelf(g, t);
      if (S.ph === 'in' || S.ph === 'show') {
        g.fillStyle = 'rgba(16,14,48,.62)'; g.fillRect(0, 0, W, H);
        if (S.ph === 'in') { const k = clamp01(e / .25), s = .6 + easeOut(k) * .4; g.save(); g.translate(W / 2, H * .46); g.scale(s, s); g.globalAlpha = k;
          dsPanel(g, -W * .36, -H * .085, W * .72, H * .17, {fill: DS.paper, r: 18, lip: 5});
          dsText(g, `Liste ${S.r + 1}/3`, 0, -H * .025, W * .085, ink, {sh: false});
          dsText(g, `${CO_SIZES[S.r]} produits à retenir`, 0, H * .035, W * .045, DS.ink2, {f: DS.body, sh: false}); g.restore(); }
        else { drawList(g, easeOut(e / .3), t); const left = Math.max(0, CO_SHOW[S.r] - e); if (!clean) dsPill(g, W / 2, H * .9, H * .04, `Retiens bien… ${Math.ceil(left)} s`, {fill: DS.gold}); }
      }
      fx.draw(g);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, W * .085 * (p.t < .12 ? .6 + p.t / .12 * .4 : 1), p.col, {out: ink, ow: 5, sh: false}); g.globalAlpha = 1; }
      ban.draw(g, W, H * .45, dt, W * .09);
    },
    value: () => Math.max(0, S.pts - S.wrong) * 100000 + Math.max(0, 99999 - S.ms), live: () => Math.max(0, S.pts - S.wrong),
    scoreTxt: () => `${ic('shopping-cart-simple')} ${Math.max(0, S.pts - S.wrong)}`, endTxt: v => `${Math.floor(v / 100000)} produit${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, S.r, ['in', 'show', 'shop', 'rev', 'end'].indexOf(S.ph), S.phT, S.pts, S.wrong, S.got, S.bad, Math.round(S.ms)],   // le temps aussi : il départage, et la télé doit afficher le même score
    apply(a) {
      const [, r, ph, phT, pts, wrong, got, bad] = a;
      if (r === S.r) { for (let i = 0; i < 9; i++) { const c = cell(i); if (got & 1 << i && !(S.got & 1 << i)) { pop(c.x, c.y - c.h * .42, '+1', DS.good); S.fly.push({i: RD().shelf[i], x: c.x, y: c.y, t: a[0]}); } if (bad & 1 << i && !(S.bad & 1 << i)) { pop(c.x, c.y - c.h * .42, '−1', DS.bad); S.shake = a[0]; } } }
      else S.fly = [];
      S.r = r; S.ph = ['in', 'show', 'shop', 'rev', 'end'][ph] || 'in'; S.phT = phT; S.pts = pts; S.wrong = wrong; S.got = got; S.bad = bad; if (a[8] !== undefined) S.ms = a[8];
    },
    ai(v, salt = 1) {                                          // un bot : ses produits ET son temps, pile (les deux se voient)
      const P0 = Math.floor(v / 100000), ms = 99999 - v % 100000, r = seedR(cfg, 91 + salt), N = CO_SIZES, lo = n => 500 + n * 350, hi = 6900;
      let sol = null;
      for (let mask = 7; mask >= 0 && !sol; mask--) {          // quelles listes il finit (le temps des autres compte 7 s)
        const C = [0, 1, 2].filter(i => mask >> i & 1), rem = ms - (3 - C.length) * CO_SHOP * 1000;
        const mn = C.reduce((a, i) => a + lo(N[i]), 0), mx = C.length * hi;
        if (C.length ? rem < mn || rem > mx : rem !== 0) continue;
        const base = C.reduce((a, i) => a + N[i], 0), inc = [0, 1, 2].filter(i => !C.includes(i)), maxInc = inc.reduce((a, i) => a + N[i] - 1, 0);
        for (let w = 0; w <= 3 && !sol; w++) { const need = P0 + w - base; if (need < 0 || need > maxInc) continue;
          const f = [0, 0, 0]; let k = need; for (const i of inc) { const x = Math.min(N[i] - 1, k); f[i] = x; k -= x; }
          const times = [0, 0, 0]; let left = rem; C.forEach((i, j) => { const restLo = C.slice(j + 1).reduce((a, x) => a + lo(N[x]), 0), restHi = (C.length - j - 1) * hi; const want = j === C.length - 1 ? left : Math.round(left * N[i] / C.slice(j).reduce((a, x) => a + N[x], 0)); times[i] = Math.max(lo(N[i]), left - restHi, Math.min(hi, left - restLo, want)); left -= times[i]; });
          C.forEach(i => { f[i] = N[i]; });
          const wr = [0, 1, 2].sort(() => r() - .5).slice(0, w);
          sol = {f, times, wr, C};
        }
      }
      ai = plan.map((p, ri) => {
        const good = p.shelf.map((it, i) => [it, i]).filter(([it]) => p.list.includes(it)).map(([, i]) => i).sort(() => r() - .5), bad = p.shelf.map((it, i) => [it, i]).filter(([it]) => !p.list.includes(it)).map(([, i]) => i);
        if (!sol) return good.slice(0, Math.min(p.list.length, P0)).map((i, k) => ({i, t: .8 + k * .6}));
        const n = sol.f[ri], done = sol.C.includes(ri), T = done ? sol.times[ri] / 1000 : 0, acts = [];
        if (sol.wr.includes(ri)) acts.push({i: bad[Math.floor(r() * bad.length)], t: .45});
        good.slice(0, n).forEach((i, k) => acts.push({i, t: done ? .6 + (T - .6) * (k + 1) / n : .8 + k * .6}));
        return acts;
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
// Le ballon change de place à chaque tir (plus près, plus loin, sur les côtés), un ballon doré tous les 5 tirs compte double,
// et 3 paniers de suite : tu es EN FEU, chaque panier rapporte 1 point de plus jusqu'au prochain raté. Le panier se met à bouger.
const BK_DUR = 30, BK_FLY = .8, BK_DEPTH = [.86, 1, 1.15], BK_RIM = .1, BK_PULL = .22;   // cercle large, et le ballon est un peu « aimanté » vers le panier
const bkHoop = (t, W) => W / 2 + (t < 10 ? 0 : t < 20 ? Math.sin((t - 10) * 1.15) * W * .12 : Math.sin((t - 20) * 1.6 + 1) * W * .17);
function basketSpots(seed) { const r = mulberry(seed); return [...Array(40)].map((_, i) => ({x: i === 0 ? 0 : [-.26, -.13, 0, .13, .26][Math.floor(r() * 5)], d: i === 0 ? 1 : Math.floor(r() * 3), gold: i % 5 === 4})); }
// les points d'un tir réussi : 1 (2 en ficelle), +1 si en feu, ×2 si ballon doré
const bkPts = (res, fire, gold) => (res === 'swish' ? 2 : res === 'in' ? 1 : 0) ? ((res === 'swish' ? 2 : 1) + (fire ? 1 : 0)) * (gold ? 2 : 1) : 0;
function drawBasketBall(g, x, y, r, spin, gold, fire, t) {
  if (fire) { for (let i = 0; i < 7; i++) { const a = t * 9 + i, fl = r * (1.1 + Math.sin(a * 2.1) * .2); g.beginPath(); g.ellipse(x + Math.sin(a) * r * .2, y + r * .4 - fl * .4, r * .55, fl, 0, 0, Math.PI * 2); g.fillStyle = i % 2 ? 'rgba(255,90,20,.35)' : 'rgba(255,200,40,.35)'; g.fill(); } }
  if (gold) { const gl = g.createRadialGradient(x, y, r * .5, x, y, r * 1.7); gl.addColorStop(0, 'rgba(255,220,90,.6)'); gl.addColorStop(1, 'rgba(255,220,90,0)'); g.fillStyle = gl; g.fillRect(x - r * 1.8, y - r * 1.8, r * 3.6, r * 3.6); }
  const bg = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r * 1.05); if (gold) { bg.addColorStop(0, '#fff2a8'); bg.addColorStop(.5, '#f0b81e'); bg.addColorStop(1, '#9a6a00'); } else { bg.addColorStop(0, '#ffb066'); bg.addColorStop(.55, '#ee6f1c'); bg.addColorStop(1, '#a8430b'); }
  circ(g, x, y, r + Math.max(1.2, r * .07), DS.ink); circ(g, x, y, r, bg);
  g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.translate(x, y); g.rotate(spin);
  g.strokeStyle = gold ? '#6a4800' : '#3a1a06'; g.lineWidth = Math.max(1, r * .07);
  g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); g.beginPath(); g.moveTo(0, -r); g.lineTo(0, r); g.stroke();
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(sd * r * .95, 0, r * .55, r * 1.05, 0, 0, Math.PI * 2); g.stroke(); }
  g.restore();
  circ(g, x - r * .35, y - r * .4, r * .2, 'rgba(255,255,255,.3)');
}
function basketScene(cfg, q) {
  let W, H, S, fx, ban, start = null, cur = null, plan = null, SP, pp = [], shake = 0; const L = mkLoud(), BG = {};
  const col = pcol(q), RIMY = () => H * .3;
  const spot = i => SP[Math.min(i, SP.length - 1)], BY = i => H * [.79, .85, .91][spot(i).d], BX = i => W / 2 + spot(i).x * W, BR = i => W * [.072, .082, .092][spot(i).d];
  const res = (p, e) => p < .78 ? 'short' : p > 1.28 ? 'long' : e < .38 && Math.abs(p - 1) < .1 ? 'swish' : e < 1 ? 'in' : e < 1.45 ? 'rim' : 'off';
  function throwBall(t, aim, p) {
    const i = S.throws, sp = spot(i), x0 = BX(i), pn = p / BK_DEPTH[sp.d];
    S.fly = {t0: t, aim, p: pn, x0, y0: BY(i), r0: BR(i), hx: bkHoop(t + BK_FLY, W), gold: sp.gold, fire: S.fire, i}; S.throws++; L.snd('whoosh');
    let x1 = x0 + aim * W * .45; x1 += (S.fly.hx - x1) * BK_PULL; S.fly.x1 = x1; S.fly.e = Math.abs(x1 - S.fly.hx) / (W * BK_RIM); S.fly.res = res(pn, S.fly.e);
  }
  function land(t) {
    const f = S.fly, r = f.res;
    if (r === 'swish' || r === 'in') {
      const p = bkPts(r, f.fire, f.gold); S.pts += p; S.made++; S.streak++;
      pp.push({x: f.hx, y: RIMY() - 46, txt: `${r === 'swish' ? 'Ficelle !' : 'Panier !'} +${p}`, col: f.gold || f.fire || r === 'swish' ? DS.gold : DS.good, t: 0});
      L.snd(r === 'swish' ? 'swish' : 'boing'); if (r === 'swish') L.snd('bar'); L.vib(r === 'swish' ? 30 : 15); fx.burst(f.hx, RIMY() + 20, f.fire ? 28 : 18, {kind: f.fire ? 'star' : 'confetti', cols: f.fire ? ['#ff5a14', '#ffc828', '#ffffff'] : ['#ff8a1e', '#ffd23f', '#ffffff'], sp: 190, life: .7, grav: 300, sz: 5}); shake = r === 'swish' ? .5 : .25;
      S.net = t;
      if (S.streak === 3) { S.fire = true; ban.show('EN FEU !', '#ff7a1a', '+1 par panier', 1.2); L.snd('cheer'); }
    } else {
      ban.show(r === 'short' ? 'Trop court !' : r === 'long' ? 'Trop long !' : r === 'rim' ? 'Sur le cercle…' : 'À côté !', DS.bad, S.fire ? 'le feu s’éteint' : null, .9); L.snd(r === 'rim' ? 'boing' : 'thump');
      S.streak = 0; S.fire = false; if (r === 'rim') S.rim = t;
    }
    S.last = r; S.fly.done = t;
  }
  return {
    dur: BK_DUR, skin: 'ds', hint: 'Glisse le ballon vers le panier et lâche',
    init(w, h) { W = w; H = h; SP = basketSpots(cfg.seed); S = {pts: 0, made: 0, throws: 0, fly: null, net: -9, rim: -9, last: '', streak: 0, fire: false}; fx = mkFx2(); ban = dsBanner(); pp = []; pops.length = 0; this._bump = dsBump(); },
    down(x, y, t) { if (this.mode || (S.fly && !S.fly.done)) return; start = [x, y, t]; cur = [x, y]; },
    move(x, y) { if (start) cur = [x, y]; },
    up(x, y, t) {
      if (this.mode || !start) return;
      const dx = x - start[0], dy = y - start[1]; start = null; cur = null;
      if (dy > -25 || (S.fly && !S.fly.done)) return;
      throwBall(t, dx / (W * .55), -dy / (H * .42));
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && !(S.fly && !S.fly.done)) {
        const nx = plan[S.throws]; if (nx && t >= nx.t) {
          const i = S.throws, hx = bkHoop(t + BK_FLY, W), want = (hx - BX(i)) / (W * .45), dep = BK_DEPTH[spot(i).d];
          throwBall(t, want + (nx.k === 'miss' ? nx.da : nx.k === 'mk' ? (nx.da > 0 ? .06 : -.06) : 0), (nx.k === 'sw' ? 1 : nx.k === 'mk' ? 1.12 : nx.p) * dep);
        }
      }
      if (S.fly && !S.fly.done && t >= S.fly.t0 + BK_FLY) land(t);
    },
    draw(g, t) {
      const dt = 1 / 60, hx = bkHoop(t, W), ry = RIMY();
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 5 * shake, (Math.random() - .5) * 4 * shake); shake = Math.max(0, shake - .04); }
      const bk = 'gym2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, g => {
        const ink = DS.ink;
        // le vieux gymnase : briques peintes, fenêtres hautes, bannières du club, gradins pleins de supporters
        g.fillStyle = vgrad(g, 0, H * .55, ['#e8dcbf', '#d2bf96']); g.fillRect(0, 0, W, H * .55);
        for (let y = 0; y < H * .37; y += H * .025) for (let x = (Math.round(y / (H * .025))) % 2 ? -W * .04 : 0; x < W; x += W * .08) { rr(g, x + 1, y + 1, W * .08 - 2, H * .025 - 2, 2, 'rgba(255,255,255,.12)'); g.fillStyle = 'rgba(120,90,50,.08)'; g.fillRect(x + 1, y + H * .021, W * .08 - 2, 1.5); }
        for (let i = 0; i < 4; i++) { const x = W * (.06 + i * .24); rr(g, x - 2, H * .02 - 2, W * .17 + 4, H * .13 + 4, 5, ink); rr(g, x, H * .02, W * .17, H * .13, 4, vgrad(g, H * .02, H * .15, ['#9fd3f5', '#e6f6ff'])); line(g, x + W * .085, H * .02, x + W * .085, H * .15, '#6b5a43', 2.5); line(g, x, H * .085, x + W * .17, H * .085, '#6b5a43', 2.5); g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.moveTo(x + 4, H * .022); g.lineTo(x + W * .06, H * .022); g.lineTo(x + 4, H * .07); g.closePath(); g.fill(); }
        dsPanel(g, W * .03, H * .17, W * .32, H * .055, {fill: '#1d3f8a', r: 6, lip: 3}); dsText(g, 'U.S. SAINT-CÉRÉ', W * .19, H * .198, W * .034, DS.gold, {sh: false, mw: W * .3});
        dsPanel(g, W * .65, H * .17, W * .32, H * .055, {fill: '#c8102e', r: 6, lip: 3}); dsText(g, 'BASKET-BALL', W * .81, H * .198, W * .034, '#fff', {sh: false, mw: W * .3});
        for (let row = 0; row < 3; row++) { const y = H * (.39 + row * .045); g.fillStyle = row % 2 ? '#6b4a2e' : '#7a5636'; g.fillRect(0, y, W, H * .045); line(g, 0, y, W, y, hexA(ink, .5), 1.5);
          for (let i = 0; i < 16; i++) { const x = (i + (row % 2) * .5) * W / 15, cl = ['#e63946', '#1d3f8a', '#ffd23f', '#36c46a', '#ffffff', '#8e6bbf'][(i * 3 + row) % 6]; rr(g, x - W * .028, y + H * .012, W * .056, H * .03, 5, cl, hexA(ink, .6), 1.2); circ(g, x, y - H * .004, W * .022 + 1.2, hexA(ink, .6)); circ(g, x, y - H * .004, W * .022, ['#f1c7a5', '#c98d66', '#e8b48c', '#8d5a3a'][(i + row) % 4]); } }
        // le parquet en perspective, la raquette peinte, la ligne à 3 points
        g.fillStyle = vgrad(g, H * .52, H, ['#c98d4e', '#e7b073', '#efbd84']); g.fillRect(0, H * .52, W, H * .48); line(g, 0, H * .52, W, H * .52, ink, 2);
        g.strokeStyle = 'rgba(140,90,40,.4)'; g.lineWidth = 1; for (let i = -14; i <= 14; i++) { g.beginPath(); g.moveTo(W / 2 + i * W * .035, H * .52); g.lineTo(W / 2 + i * W * .15, H); g.stroke(); }
        for (let k = 1; k < 8; k++) { const y = H * .52 + (k / 8) ** 1.6 * H * .48; line(g, 0, y, W, y, 'rgba(140,90,40,.18)', 1); }
        g.fillStyle = 'rgba(29,63,138,.8)'; g.beginPath(); g.moveTo(W * .38, H * .52); g.lineTo(W * .62, H * .52); g.lineTo(W * .7, H * .7); g.lineTo(W * .3, H * .7); g.closePath(); g.fill();
        g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.stroke(); g.beginPath(); g.ellipse(W / 2, H * .7, W * .2, H * .04, 0, 0, Math.PI); g.stroke();
        g.beginPath(); g.ellipse(W / 2, H * .55, W * .46, H * .3, 0, .15, Math.PI - .15); g.stroke();
        g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(W / 2, H * .62, W * .3, H * .05, 0, 0, Math.PI * 2); g.fill();
        dsGrain(g, W, H, .05); dsVignette(g, W, H, .18);
      });
      // le panier sur son rail (il bouge) : support, panneau vitré, horloge des tirs, cercle, filet
      line(g, hx, 0, hx, ry - H * .17, DS.ink, 8); line(g, hx, 0, hx, ry - H * .17, '#5a5a66', 5); line(g, hx - W * .12, ry - H * .2, hx, ry - H * .17, '#3a3a44', 3); line(g, hx + W * .12, ry - H * .2, hx, ry - H * .17, '#3a3a44', 3); line(g, 0, H * .01, W, H * .01, '#2a2a30', 5);
      rr(g, hx - W * .17 - 2, ry - H * .17 - 2, W * .34 + 4, H * .17 + 4, 7, DS.ink); rr(g, hx - W * .17, ry - H * .17, W * .34, H * .17, 6, 'rgba(225,240,255,.85)', '#ffffff', 3); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.moveTo(hx - W * .15, ry - H * .16); g.lineTo(hx - W * .05, ry - H * .16); g.lineTo(hx - W * .15, ry - H * .06); g.closePath(); g.fill(); rr(g, hx - W * .06, ry - H * .095, W * .12, H * .075, 3, null, '#c8102e', 3);
      rr(g, hx - W * .07, ry - H * .21, W * .14, H * .04, 4, '#16161c', '#555', 1.5); tx(g, String(Math.max(0, Math.ceil(BK_DUR - t))).padStart(2, '0'), hx, ry - H * .19, W * .04, '#ff4d4d', {st: false});
      const netT = t - S.net, wig = netT < .5 ? Math.sin(netT * 30) * 4 * (1 - netT / .5) : 0, rimT = t - S.rim, rimWig = rimT < .4 ? Math.sin(rimT * 50) * 2 * (1 - rimT / .4) : 0;
      const drawNet = () => {
        g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.5; const n = 9, top = W * (BK_RIM - .003), bot = W * .058, hh = H * .08;
        for (let i = 0; i <= n; i++) { const u = i / n; g.beginPath(); g.moveTo(hx - top + u * top * 2, ry); g.lineTo(hx - bot + ((u + .5 / n) % 1) * bot * 2 + wig, ry + hh); g.stroke(); g.beginPath(); g.moveTo(hx - top + u * top * 2, ry); g.lineTo(hx - bot + ((u - .5 / n + 1) % 1) * bot * 2 + wig, ry + hh); g.stroke(); }
        g.beginPath(); g.ellipse(hx + wig, ry + hh, bot, H * .006, 0, 0, Math.PI * 2); g.stroke();
      };
      g.beginPath(); g.ellipse(hx, ry + rimWig, W * BK_RIM, H * .016, 0, Math.PI, 0); g.strokeStyle = DS.ink; g.lineWidth = 6.5; g.stroke(); g.strokeStyle = '#ff6a14'; g.lineWidth = 4; g.stroke();
      // le ballon en vol (derrière puis devant le cercle)
      const f = S.fly; let front = true, ball = null;
      if (f) {
        const k = (t - f.t0) / BK_FLY, spin = (t - f.t0) * -9;
        if (k < 1) { const kk = clamp01(k); ball = {x: lerp(f.x0, f.x1, kk), y: lerp(f.y0, ry - 10 - (f.p - 1) * H * .35, kk) - Math.sin(kk * Math.PI) * H * .3 * f.p, r: f.r0 * (1 - .58 * kk), spin}; front = k < .5; }
        else {
          const u = Math.min(1.2, t - f.t0 - BK_FLY), r = f.r0 * .42;
          if (f.res === 'swish' || f.res === 'in') { ball = {x: lerp(f.x1, f.hx, clamp01(u * 5)), y: ry - 10 + u * H * .9, r, spin}; front = false; }
          else if (f.res === 'short') ball = {x: f.x1, y: ry - 10 - (f.p - 1) * H * .35 + u * H * 1.1, r, spin};
          else ball = {x: f.x1 + (f.x1 > f.hx ? 1 : -1) * u * W * .5, y: ry - 10 + u * H * .4 - Math.sin(clamp01(u * 2.5) * Math.PI) * H * .08, r, spin};
          if (u >= 1.2) ball = null;
        }
      }
      if (ball && !front) drawBasketBall(g, ball.x, ball.y, ball.r, ball.spin, f.gold, f.fire, t);
      drawNet(); g.beginPath(); g.ellipse(hx, ry + rimWig, W * BK_RIM, H * .016, 0, 0, Math.PI); g.strokeStyle = DS.ink; g.lineWidth = 6.5; g.stroke(); g.strokeStyle = '#ff6a14'; g.lineWidth = 4; g.stroke();
      if (ball && front) drawBasketBall(g, ball.x, ball.y, ball.r, ball.spin, f.gold, f.fire, t);
      // le prochain ballon, prêt à partir (sa place change à chaque tir)
      if (!f || f.done) {
        const i = S.throws, sp = spot(i), x = BX(i), y = BY(i), r = BR(i) * (1 + Math.sin(t * 5) * .03);
        dsShadow(g, x, y + BR(i) * 1.05, BR(i) * 1, BR(i) * .25, .35); drawBasketBall(g, x, y, r, 0, sp.gold, S.fire, t);
        if (sp.gold && !window.__thumbClean) dsPill(g, x, y - r - H * .03, H * .034, 'Ballon doré ×2', {fill: DS.gold});
        if (start && cur && !this.mode) { const dx = cur[0] - start[0], dy = cur[1] - start[1]; if (dy < -8) { const ax = x + dx * .8, ay = y - r + dy * .9; g.save(); g.setLineDash([10, 8]); g.lineCap = 'round'; line(g, x, y - r, ax, ay, DS.ink, 7); line(g, x, y - r, ax, ay, DS.gold, 4); g.restore(); circ(g, ax, ay, 6, DS.ink); circ(g, ax, ay, 4, DS.gold); } }
        if (S.throws === 0) { const k = (t % 1.3) / 1.3; g.globalAlpha = 1 - k; line(g, x, y - r * 1.4, x, y - r * 1.4 - k * H * .2, '#ffffff', 5); g.beginPath(); g.moveTo(x - 12, y - r * 1.4 - k * H * .2 + 10); g.lineTo(x, y - r * 1.4 - k * H * .2 - 6); g.lineTo(x + 12, y - r * 1.4 - k * H * .2 + 10); g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
      }
      // la série en cours
      g.restore();
      if (!window.__thumbClean) {
        if (S.streak > 0 || S.fire) dsPill(g, W * .5, H * .555, H * .038, S.fire ? `EN FEU · série de ${S.streak}` : `Série : ${S.streak} / 3`, {fill: S.fire ? '#ff7a1a' : DS.paper, col: S.fire ? '#fff' : DS.ink});
        dsPill(g, W * .96, H * .265, H * .042, `${S.pts} pt${S.pts > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.pts, t) : 1});
      }
      fx.draw(g); ban.draw(g, W, H * .47, dt, W * .1);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || window.__thumbClean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, W * .06, p.col, {out: DS.ink, ow: 4, sh: false, mw: W * .9}); g.globalAlpha = 1; }
    },
    value: () => S.pts * 100 + Math.max(0, 99 - S.throws), live: () => S.pts,
    scoreTxt: () => `${ic('basketball')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => { const f = S.fly; return [t, S.pts, S.throws, f ? f.t0 : -1, f ? f.aim : 0, f ? f.p : 0, f ? f.hx / W : 0, f ? ['short', 'long', 'swish', 'in', 'rim', 'off'].indexOf(f.res) : -1, f && f.done ? 1 : 0, S.streak, S.fire ? 1 : 0, f && f.fire ? 1 : 0]; },
    apply(a) {
      const [, pts, th, ft0, aim, p, hx, ri, dn, streak, fire, ffire] = a;
      if (ft0 >= 0 && (!S.fly || S.fly.t0 !== ft0)) { const i = Math.max(0, th - 1), x0 = BX(i); S.fly = {t0: ft0, aim, p, x0, y0: BY(i), r0: BR(i), x1: x0 + aim * W * .45 + (hx * W - x0 - aim * W * .45) * BK_PULL, hx: hx * W, res: ['short', 'long', 'swish', 'in', 'rim', 'off'][ri], gold: spot(i).gold, fire: !!ffire}; }
      if (S.fly && dn && !S.fly.done) { S.fly.done = a[0]; const r = S.fly.res; if (r === 'swish' || r === 'in') { pp.push({x: S.fly.hx, y: RIMY() - 46, txt: `${r === 'swish' ? 'Ficelle !' : 'Panier !'} +${pts - S.pts}`, col: r === 'swish' ? DS.gold : DS.good, t: 0}); S.net = a[0]; } else ban.show(r === 'short' ? 'Trop court !' : r === 'long' ? 'Trop long !' : 'À côté !', DS.bad, null, .8); }
      if (fire && !S.fire) ban.show('EN FEU !', '#ff7a1a', null, 1);
      S.pts = pts; S.throws = th; S.streak = streak; S.fire = !!fire;
    },
    ai(v, salt = 1) {                                          // un bot : ses tirs, réussis ou ratés, pour faire pile son score (avec le feu et les ballons dorés)
      const P0 = Math.floor(v / 100), r = seedR(cfg, 113 + salt), sp = basketSpots(cfg.seed);
      const n = Math.min(38, Math.max(1, 99 - v % 100)), gap = (BK_DUR - 1.5) / Math.max(1, n);
      // les n tirs : réussis (panier / ficelle) ou ratés, choisis pour faire PILE le score (feu et ballons dorés compris)
      const dead = new Set(), ks = [];
      const go = (i, st, left) => {
        if (i === n) return left === 0;
        const key = i * 4096 + Math.min(3, st) * 1024 + left; if (left < 0 || dead.has(key)) return false;
        const fire = st >= 3, gold = sp[i].gold, opts = r() < left / (2 * (n - i)) ? ['sw', 'mk', 'miss'] : ['miss', 'mk', 'sw'];
        for (const k of opts) { const pts = k === 'sw' ? bkPts('swish', fire, gold) : k === 'mk' ? bkPts('in', fire, gold) : 0; ks[i] = k; if (go(i + 1, k === 'miss' ? 0 : st + 1, left - pts)) return true; }
        dead.add(key); return false;
      };
      if (!go(0, 0, P0)) ks.length = 0;
      plan = [];
      for (let i = 0; i < n; i++) plan.push({t: .6 + i * gap + r() * gap * .3, k: ks[i] || 'miss', p: r() < .5 ? .64 : 1.38, da: (r() < .5 ? -1 : 1) * (.03 + r() * .06)});
    },
  };
}
PLACE_GAMES.basket = {
  name: 'Le panier', rule: 'Glisse le ballon vers le haut et lâche : plus tu glisses loin, plus il part fort, et le côté règle la direction. Le ballon change de place à chaque tir (plus près, plus loin, sur le côté). Panier : 1 point, ficelle (sans toucher le cercle) : 2. Trois paniers de suite et tu es EN FEU : +1 par panier jusqu’au prochain raté. Ballon doré : points doublés. Au bout de quelques secondes, le panier se met à bouger !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 99999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => (99 - v % 100) + ' tirs',
  bot: c => {
    const sp = basketSpots(c.seed); let p = 0, streak = 0; const n = 15 + Math.floor(R() * 8);
    for (let i = 0; i < n; i++) { const x = R(), hard = i > n * .45, rs = x < (hard ? .17 : .24) ? 'swish' : x < (hard ? .6 : .72) ? 'in' : 'off'; const pts = bkPts(rs, streak >= 3, sp[i].gold); if (pts) { p += pts; streak++; } else streak = 0; }
    return p * 100 + Math.max(0, 99 - n);
  },
  sim: progSim(v => Math.floor(v / 100), BK_DUR * 1000), dur: () => BK_DUR * 1000,
  viz: s => lanePts(ic('basketball'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 40), scene: basketScene,
};
// ================================================================ 6. SAUT-GRAND : « Le salto »
// Trois sauts, du petit rocher au grand rocher. Appuie : tu sautes et tu te mets en boule (tu tournes) ; lâche : tu t'ouvres.
// Rentre dans l'eau bien droit : l'aiguille autour du sauteur doit être dans le vert. Sinon c'est un plat : la foulure de Micheau !
// Après une entrée propre, on file sous l'eau : appuie pour descendre, lâche pour remonter, et attrape les truites.
const SA_N = 4, SA_W1 = Math.PI * 2 * 1.55, SA_W0 = .35, SA_FALLS = [1.05, 1.3, 1.55, 1.8], SA_UW = 2.3, SA_OK = .5, SA_PERF = .17;
const SA_LEDGE = [['Petit rocher', .57, .3], ['Moyen rocher', .44, .27], ['Grand rocher', .31, .24], ['Le sommet', .195, .215]];   // [nom, hauteur (H), bord (W)]
const saltoName = n => ['Chandelle', 'Plongeon', 'Salto !', 'Salto et demi !', 'Double salto !', 'Double et demi !', 'Triple salto !', 'Triple et demi !!'][Math.min(7, n)] || 'Incroyable !';
function saltoScore(a) { const n = Math.max(0, Math.round(a / Math.PI)), e = Math.abs(a - n * Math.PI); return e < SA_OK ? {n, e, ok: 1, pts: n + (e < SA_PERF && n > 0 ? 1 : 0)} : {n, e, ok: 0, pts: 0}; }
// les truites de chaque saut (les mêmes pour tout le monde) : 6 par saut, dont une dorée (3 points)
function saltoFish(seed) { const r = mulberry(seed); return SA_FALLS.map(() => { const gold = Math.floor(r() * 6); return [...Array(6)].map((_, i) => ({i, d: .07 + r() * .5, gold: i === gold, ph: r() * 6})); }); }
// la rotation après h secondes en boule, sur toute la chute
function saltoAngle(h, fall) { let a = 0, w = 0; for (let u = 0; u < fall; u += 1 / 60) { const tk = u < h; w += ((tk ? SA_W1 : SA_W0) - w) * (1 - Math.exp(-(1 / 60) / (tk ? .09 : .07))); a += w / 60; } return a; }
// ---- le plongeur : (0, 0) = son bassin, k = 0 tendu … 1 en boule, s = sa taille ; il regarde vers la droite
function drawDiver(g, s, k, col, name, kick = 0) {
  const skin = '#e8b48c', skinD = '#cf946a', L = (a, b) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  const sh = L([0, -.5], [.05, -.42]), hd = L([0, -.78], [.2, -.66]);
  const kn = L([.02, .5], [.42, -.22]), ft = L([0, 1.0 + kick * .05], [.34, .2]), kn2 = L([-.03, .5 - kick * .04], [.36, -.18]), ft2 = L([-.05, 1.0 - kick * .08], [.28, .24]);
  const el = L([.02, -.95], [.32, -.12]), hn = L([0, -1.32], [.42, .02]), el2 = L([-.04, -.95], [.26, -.1]), hn2 = L([-.03, -1.3], [.36, .05]);
  const P = p => [p[0] * s, p[1] * s], ol = Math.max(2.4, s * .05);
  for (const pass of [0, 1]) {                                     // d'abord la silhouette à l'encre, puis les couleurs par-dessus
    const leg = (a, b, w1, w2, cc) => tnLimb(g, ...P(a), ...P(b), s * w1 + (pass ? 0 : ol), s * w2 + (pass ? 0 : ol), pass ? cc : DS.ink);
    leg(sh, el2, .14, .12, skinD); leg(el2, hn2, .12, .1, skinD);                    // le bras du fond
    leg([0, .08], kn2, .2, .16, skinD); leg(kn2, ft2, .16, .12, skinD);                // la jambe du fond
    leg([0, .08], sh, .32, .3, skin);                                                  // le torse
    if (pass) { g.save(); g.translate(...P([0, .06])); g.rotate(Math.atan2(sh[0], -sh[1]) * .3); rr(g, -s * .18, -s * .1, s * .36, s * .26, s * .08, col, DS.ink, 1.6); g.restore(); }   // le maillot
    leg([0, .08], kn, .2, .16, skin); leg(kn, ft, .16, .12, skin);
    leg(sh, el, .14, .12, skin); leg(el, hn, .12, .1, skin);
  }
  circ(g, hd[0] * s, hd[1] * s, s * .24 + ol * .6, DS.ink);
  if (name) face(g, name, hd[0] * s, hd[1] * s, s * .24, 2); else circ(g, hd[0] * s, hd[1] * s, s * .24, skin);
}
// ---- une truite : (x, y) son centre, s sa longueur, dir -1 = vers la gauche
function drawTrout(g, x, y, s, dir, gold, t) {
  g.save(); g.translate(x, y); g.scale(dir, 1); const wig = Math.sin(t * 9) * .15;
  if (gold) { const gl = g.createRadialGradient(0, 0, 1, 0, 0, s * .9); gl.addColorStop(0, 'rgba(255,230,120,.55)'); gl.addColorStop(1, 'rgba(255,230,120,0)'); g.fillStyle = gl; g.fillRect(-s, -s, s * 2, s * 2); }
  g.beginPath(); g.moveTo(-s * .38, 0); g.lineTo(-s * .62, -s * (.2 + wig)); g.lineTo(-s * .56, 0); g.lineTo(-s * .62, s * (.2 - wig)); g.closePath(); g.fillStyle = gold ? '#e8a21e' : '#6f7a4a'; g.fill();
  g.beginPath(); g.moveTo(s * .5, 0); g.bezierCurveTo(s * .35, -s * .22, -s * .2, -s * .2, -s * .42, 0); g.bezierCurveTo(-s * .2, s * .2, s * .35, s * .2, s * .5, 0);
  const bg = g.createLinearGradient(0, -s * .2, 0, s * .2); if (gold) { bg.addColorStop(0, '#c97a0a'); bg.addColorStop(.5, '#ffd24a'); bg.addColorStop(1, '#fff1b0'); } else { bg.addColorStop(0, '#5d6b3c'); bg.addColorStop(.45, '#b9a77a'); bg.addColorStop(.6, '#e7a3a0'); bg.addColorStop(1, '#eef0ea'); }
  g.fillStyle = bg; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = Math.max(1.2, s * .025); g.stroke();
  g.fillStyle = gold ? '#a85d00' : '#2b2a1e'; for (let i = 0; i < 7; i++) circ(g, s * (.3 - i * .1), -s * (.07 + (i % 2) * .04), s * .018, g.fillStyle);
  if (!gold) for (let i = 0; i < 3; i++) circ(g, s * (.15 - i * .14), s * .02, s * .018, '#d33b3b');
  g.beginPath(); g.moveTo(s * .05, -s * .16); g.lineTo(-s * .1, -s * .27); g.lineTo(-s * .15, -s * .15); g.fillStyle = gold ? '#e8a21e' : '#6f7a4a'; g.fill();
  circ(g, s * .36, -s * .03, s * .035, '#fff'); circ(g, s * .37, -s * .03, s * .02, '#111');
  g.restore();
}
function saltoScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, FISH, pp = []; const L = mkLoud(), BG = {};
  const name = q && q.n, col = pcol(q);
  const YW = () => H * .8, YB = () => YW() + H * .68, CAM = () => H * .55;
  const ledge = j => SA_LEDGE[Math.min(j, SA_N - 1)];
  const X0 = j => W * ledge(j)[2], Y0 = j => H * ledge(j)[1], XE = () => W * .7;
  function pos(j, u) {                                     // la trajectoire du saut j, u secondes après l'appel
    const F = SA_FALLS[j], vy = .42 * H, k = (YW() - Y0(j) + vy * F) / (F * F);
    return [X0(j) + (XE() - X0(j)) * u / F, Y0(j) - vy * u + k * u * u];
  }
  const fishPos = (j, f, t) => [XE() - W * (.1 + f.i * .115) + Math.sin(t * 1.3 + f.ph) * W * .015, YW() + H * f.d + Math.sin(t * 2 + f.ph) * H * .008];
  const uwX = (t) => XE() - (t - S.stT) * W * .29;
  function takeoff(t) { S.st = 1; S.t0 = t; S.a = 0; S.w = 0; L.snd('whoosh'); }
  function enter(t) {
    const r = saltoScore(S.a), [x] = pos(S.j, SA_FALLS[S.j]);
    S.stT = t; S.pts += r.pts; S.lastN = r.n; S.lastP = r.pts; S.lastE = r.e; S.sumE += Math.min(1.2, r.e);
    if (r.ok) {
      S.st = 4; S.uy = YW() + H * (r.e < SA_PERF ? .15 : .09); S.vy = H * (r.e < SA_PERF ? .5 : .32);
      if (r.pts) ban.show(r.e < SA_PERF ? 'Entrée parfaite !' : saltoName(r.n), r.e < SA_PERF ? DS.gold : DS.good, `+${r.pts}`, 1.1); else ban.show('Chandelle', '#fff', 'propre, mais 0 tour', 1.1);
      L.snd('splash', .6); L.snd(r.n >= 4 ? 'cheer' : 'ding'); fx.burst(x, YW(), 16, {kind: 'dot', cols: ['#ffffff', '#bfe9ff'], sp: 200, life: .8, grav: 600, sz: 4, up: 260});
    } else {
      S.st = 2; ban.show('PLAT ! La foulure de Micheau', DS.bad, 'tu n’étais pas droit · 0 point', 1.5); L.snd('splash', 1.5); L.snd('ooh'); L.vib(140);
      fx.burst(x, YW(), 40, {kind: 'dot', cols: ['#ffffff', '#bfe9ff', '#9fd4f0'], sp: 340, life: 1, grav: 700, sz: 5, up: 400});
    }
    fx.ring(x, YW(), '#ffffff', W * .22, .9, 3, .25);
  }
  function catchFish(j, f, t) {
    S.got |= 1 << (j * 6 + f.i); const p = f.gold ? 3 : 1; S.pts += p; S.fish++;
    const [fx0, fy0] = fishPos(j, f, t); pp.push({x: fx0, y: fy0 - CAM() - 20, txt: f.gold ? '+3 truite dorée !' : '+1 truite', col: f.gold ? DS.gold : '#bff3ff', t: 0});
    fx.burst(fx0, fy0 - CAM(), f.gold ? 16 : 8, f.gold ? ['#ffd84d', '#fff'] : ['#ffffff', '#bfe9ff'], 120, .5, 100, 3); L.snd(f.gold ? 'fanfare' : 'pop'); L.vib(15);
  }
  return {
    dur: 36, skin: 'ds', hint: 'Appuie : saut et salto · lâche quand l’aiguille est dans le vert',
    init(w, h) { W = w; H = h; FISH = saltoFish(cfg.seed); S = {j: 0, st: 0, stT: 0, t0: 0, a: 0, w: 0, tuck: false, tk: 0, pts: 0, lastN: 0, lastP: 0, lastE: 0, sumE: 0, uy: 0, vy: 0, got: 0, fish: 0, cam: 0, hold: false}; fx = mkFx2(); ban = dsBanner(); pp = []; pops.length = 0; this._bump = dsBump(); },
    down(x, y, t) { if (this.mode) return; S.tuck = true; S.hold = true; if (S.st === 0 && t - S.stT > .25) takeoff(t); },
    up() { if (this.mode) return; S.tuck = false; S.hold = false; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      const P = plan && plan[S.j];
      if (this.mode === 'ai' && P && S.st === 0 && t - S.stT >= P.wait) takeoff(t);
      S.tk += ((S.tuck && S.st === 1 ? 1 : 0) - S.tk) * (1 - Math.exp(-dt / .07));
      // la caméra descend sous l'eau, puis remonte
      const camGoal = S.st === 4 ? CAM() : 0; S.cam += (camGoal - S.cam) * (1 - Math.exp(-dt / .18));
      if (S.st === 1) {
        // la rotation par pas fixes de 1/60 s, quelle que soit la cadence d'affichage (les bots rejoués tombent juste)
        const k = Math.max(1, Math.round(dt * 60)), Fq = Math.ceil(SA_FALLS[Math.min(S.j, SA_N - 1)] * 60 - 1e-6) / 60;
        for (let i = 0; i < k; i++) {
          const tu = t - S.t0 - (k - 1 - i) / 60; if (tu < -1e-6 || tu > Fq + 1e-6) continue;
          if (this.mode === 'ai' && P) S.tuck = tu < P.hold;
          S.w += ((S.tuck ? SA_W1 : SA_W0) - S.w) * (1 - Math.exp(-(1 / 60) / (S.tuck ? .09 : .07)));
          S.a += S.w / 60;
        }
        if (this.mode !== 'tv' && t - S.t0 >= SA_FALLS[S.j] - 1e-6) enter(t);
      } else if (S.st === 4) {                             // sous l'eau : appuie pour descendre, lâche pour remonter
        if (this.mode !== 'tv') {
          const x = uwX(t);
          if (this.mode === 'ai' && P) { const pts = P.path; let k = 0; while (k < pts.length - 2 && x < pts[k + 1][0]) k++; const [x1, y1] = pts[k], [x2, y2] = pts[k + 1]; S.uy = lerp(y1, y2, easeIO(clamp01((x1 - x) / Math.max(1, x1 - x2) * 1.25))); }
          else { S.vy += (S.hold ? H * 1.7 : -H * 1.35) * dt; S.vy = Math.max(-H * .5, Math.min(H * .55, S.vy)); S.uy += S.vy * dt; }
          S.uy = Math.max(YW() + H * .03, Math.min(YB() - H * .05, S.uy));
          FISH[S.j].forEach(f => { if (S.got >> (S.j * 6 + f.i) & 1) return; if (this.mode === 'ai' && !(P && P.fish.includes(f.i))) return; const [fx0, fy0] = fishPos(S.j, f, t); if (this.mode === 'ai' ? x - H * .02 <= fx0 + W * .02 : Math.hypot(fx0 - (x - H * .02), fy0 - S.uy) < W * .08) catchFish(S.j, f, t); });
          if (t - S.stT >= SA_UW) { S.st = 3; S.stT = t; }
        }
      } else if (S.st === 0 && this.mode !== 'tv' && S.j < SA_N && t - S.stT > 3.6) { S.tuck = false; takeoff(t); }   // pas de saut : on saute tout seul
      else if ((S.st === 2 || S.st === 3) && this.mode !== 'tv' && t - S.stT > (S.st === 2 ? 1.5 : .55)) { S.j++; if (S.j >= SA_N) this.over = true; else { S.st = 0; S.stT = t; S.a = 0; S.w = 0; } }
    },
    draw(g, t) {
      const dt = 1 / 60, cam = S.cam, fx0 = W * .74, fw = W * .2;
      g.save(); g.translate(0, -cam);
      bgLayer(g, W, YB() + H * .08, BG, 'saut2' + (dsFonts() ? 'f' : ''), g => {
        // le ciel, les collines du causse, la cascade du Saut-Grand
        g.fillStyle = vgrad(g, 0, H * .5, ['#5fb4ea', '#a9dcf7', '#e3f4fb']); g.fillRect(0, 0, W, H * .5);
        circ(g, W * .82, H * .07, W * .05, '#fff7d6');
        g.fillStyle = '#7fae6a'; g.beginPath(); g.moveTo(0, H * .24); for (let x = 0; x <= W; x += W / 8) g.lineTo(x, H * (.2 + Math.sin(x / W * 5) * .02)); g.lineTo(W, H * .35); g.lineTo(0, H * .35); g.fill();
        for (let i = 0; i < 16; i++) circ(g, (i * 53 % 100) / 100 * W, H * (.24 + (i % 3) * .015), W * (.05 + (i % 4) * .012), ['#4c7f3a', '#5a8f44', '#3f6f31'][i % 3]);
        // la forêt au fond du vallon, la berge d'en face
        g.fillStyle = vgrad(g, H * .3, YW(), ['#4f8a44', '#2f5f2e']); g.fillRect(0, H * .3, W, YW() - H * .3);
        for (let i = 0; i < 22; i++) circ(g, (i * 37 % 100) / 100 * W, H * (.33 + (i % 5) * .07), W * (.06 + (i % 3) * .02), ['#3f7a3a', '#4a8a42', '#356a32', '#5a9a4a'][i % 4]);
        g.fillStyle = '#8d8270'; g.beginPath(); g.moveTo(0, YW()); for (let x = 0; x <= W; x += W / 10) g.lineTo(x, YW() - H * (.02 + ((x / W * 7) % 1) * .02)); g.lineTo(W, YW()); g.fill();
        // la paroi de calcaire derrière la cascade
        g.fillStyle = '#b9ab8e'; g.beginPath(); g.moveTo(W * .55, H * .28); g.lineTo(W, H * .2); g.lineTo(W, YW()); g.lineTo(W * .55, YW()); g.closePath(); g.fill(); g.strokeStyle = hexA(DS.ink, .7); g.lineWidth = 2; g.stroke();
        for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? 'rgba(120,105,80,.35)' : 'rgba(255,250,235,.25)'; g.fillRect(W * .55, H * (.3 + i * .055), W * .45, H * .02); }
        for (let i = 0; i < 8; i++) circ(g, W * (.58 + (i * 37 % 40) / 100), H * (.3 + (i * 23 % 45) / 100), W * .03, 'rgba(70,110,50,.8)');
        g.fillStyle = vgrad(g, H * .22, YW(), ['#f2fbff', '#c6ecfb', '#ffffff']); g.beginPath(); g.moveTo(fx0, H * .22); g.lineTo(fx0 + fw, H * .21); g.lineTo(fx0 + fw * 1.15, YW()); g.lineTo(fx0 - fw * .15, YW()); g.closePath(); g.fill(); g.strokeStyle = hexA(DS.ink, .6); g.lineWidth = 2; g.stroke();
        // la falaise, ses trois rochers et le sommet
        g.fillStyle = '#9d907a'; g.beginPath(); g.moveTo(0, H * .18); g.lineTo(W * .215, H * .195); g.lineTo(W * .2, H * .215); g.lineTo(W * .25, H * .3); g.lineTo(W * .23, H * .32); g.lineTo(W * .28, H * .44); g.lineTo(W * .25, H * .46); g.lineTo(W * .31, H * .57); g.lineTo(W * .27, H * .6); g.lineTo(W * .22, YW()); g.lineTo(0, YW()); g.closePath(); g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 2.4; g.stroke();
        for (let i = -2; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(80,70,55,.25)' : 'rgba(255,248,230,.18)'; g.beginPath(); g.moveTo(0, H * (.3 + i * .042)); g.lineTo(W * (.2 + (i % 3) * .02), H * (.31 + i * .042)); g.lineTo(W * (.2 + (i % 3) * .02), H * (.325 + i * .042)); g.lineTo(0, H * (.32 + i * .042)); g.fill(); }
        SA_LEDGE.forEach(([nm, y, x]) => {
          g.fillStyle = '#6f9b45'; g.beginPath(); g.ellipse(W * (x - .06), H * y + 2, W * .09, H * .012, 0, 0, Math.PI * 2); g.fill();
          line(g, W * (x - .135), H * y - H * .015, W * (x - .135), H * y, DS.ink, 3.5); dsPanel(g, W * (x - .205), H * y - H * .047, W * .14, H * .032, {fill: '#8a5a32', r: 5, lip: 2, gloss: false}); dsText(g, nm, W * (x - .135), H * y - H * .031, W * .024, '#fff3d6', {f: DS.body, sh: false, mw: W * .12});
          line(g, W * (x - .135), H * y - H * .015, W * (x - .135), H * y, '#4e3220', 2);
        });
        for (let i = 0; i < 7; i++) { const yy = H * (.33 + i * .065); g.strokeStyle = '#4f7f35'; g.lineWidth = 2; g.beginPath(); g.moveTo(W * .02 + (i % 2) * W * .05, yy); g.quadraticCurveTo(W * .06 + (i % 2) * W * .05, yy - H * .03, W * .1 + (i % 2) * W * .05, yy - H * .01); g.stroke(); }
        // l'eau : surface vert-turquoise, puis le fond de la vasque
        g.fillStyle = vgrad(g, YW(), YB() + H * .08, ['#2aa3a8', '#167a8a', '#0b4c63', '#07364a']); g.fillRect(0, YW(), W, YB() + H * .08 - YW());
        for (let i = 0; i < 7; i++) { g.fillStyle = 'rgba(255,255,255,.06)'; g.beginPath(); g.moveTo(W * (.1 + i * .14), YW()); g.lineTo(W * (.16 + i * .14), YW()); g.lineTo(W * (.05 + i * .14), YB()); g.lineTo(W * (-.03 + i * .14), YB()); g.fill(); }
        for (let i = 0; i < 26; i++) ell(g, (i * 41 % 100) / 100 * W, YB() + H * .02 + (i % 3) * H * .015, W * (.03 + (i % 4) * .012), H * .012, ['#8c8a80', '#6f6d66', '#a29f93'][i % 3]);
        for (let i = 0; i < 9; i++) { const x = (i * 29 % 100) / 100 * W; g.strokeStyle = 'rgba(70,140,80,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, YB() + H * .03); g.quadraticCurveTo(x + W * .03, YB() - H * .08, x - W * .01, YB() - H * (.14 + (i % 3) * .04)); g.stroke(); }
        g.fillStyle = '#5c5a52'; g.beginPath(); g.ellipse(W * .1, YB() + H * .02, W * .16, H * .06, 0, Math.PI, 0); g.fill(); g.beginPath(); g.ellipse(W * .9, YB() + H * .03, W * .12, H * .05, 0, Math.PI, 0); g.fill(); line(g, 0, YW(), W, YW(), 'rgba(255,255,255,.6)', 2.5);
      });
      // la cascade qui coule, l'écume
      g.strokeStyle = '#ffffffcc'; g.lineWidth = 2; for (let i = 0; i < 9; i++) { const x = fx0 + (i + .5) * fw / 9, o = (t * 260 + i * 53) % (YW() - H * .22); g.beginPath(); g.moveTo(x, H * .22 + o); g.lineTo(x, H * .22 + o + H * .08); g.stroke(); }
      for (let i = 0; i < 6; i++) ell(g, fx0 + fw * (i / 5), YW() + 4 + Math.sin(t * 6 + i) * 2, 16, 6, '#ffffffcc');
      g.strokeStyle = '#ffffff55'; g.lineWidth = 2; for (let i = 0; i < 3; i++) { g.beginPath(); for (let x = 0; x <= W; x += 10) { const y = YW() + 6 + i * 10 + Math.sin(x * .05 + t * 2 + i) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
      // les truites de ce saut (visibles sous l'eau)
      const j = Math.min(S.j, SA_N - 1);
      FISH[j].forEach(f => { if (S.got >> (j * 6 + f.i) & 1) return; const [x, y] = fishPos(j, f, t); drawTrout(g, x, y, W * (f.gold ? .12 : .1), -1, f.gold, t + f.ph); });
      // le plongeur
      const s = H * .07;
      if (S.st === 4) {                                    // il nage sous l'eau, vers la gauche
        const x = uwX(t), kick = Math.sin(t * 12);
        g.save(); g.translate(x, S.uy); g.rotate(-Math.PI / 2 + Math.max(-.4, Math.min(.4, S.vy / H)) * -.8); drawDiver(g, s, 0, col, name, kick); g.restore();
        for (let i = 0; i < 4; i++) { const u = (t * 1.5 + i * .25) % 1; circ(g, x + W * .03 - u * W * .02, S.uy - u * H * .08, 2 + i, 'rgba(255,255,255,.55)'); }
      } else {
        let x, y, a = S.a, alpha = 1;
        if (S.st === 1) [x, y] = pos(S.j, t - S.t0);
        else if (S.st === 2) { [x, y] = pos(S.j, SA_FALLS[S.j]); y += Math.min(.4, t - S.stT) * 30; a = Math.PI / 2; alpha = Math.max(0, 1 - (t - S.stT) * 1.2); }
        else if (S.st === 3) { x = W * .12; y = YW(); alpha = 1 - clamp01((t - S.stT) * 2); }
        else { x = X0(S.j) - W * .03; y = Y0(S.j) - s * 1.0; a = 0; alpha = clamp01((t - S.stT) * 4); }
        if (alpha > 0 && S.j < SA_N) {
          // l'aiguille autour du sauteur : vert = bien droit (pieds ou tête), doré = parfait, rouge = plat
          if (S.st === 1) {
            const R1 = s * 1.45;
            for (const base of [-Math.PI / 2, Math.PI / 2]) {
              g.beginPath(); g.arc(x, y, R1, base - SA_OK, base + SA_OK); g.strokeStyle = 'rgba(80,220,120,.85)'; g.lineWidth = 7; g.stroke();
              g.beginPath(); g.arc(x, y, R1, base - SA_PERF, base + SA_PERF); g.strokeStyle = DS.gold; g.lineWidth = 7; g.stroke();
            }
            for (const base of [0, Math.PI]) { g.beginPath(); g.arc(x, y, R1, base - (Math.PI / 2 - SA_OK), base + (Math.PI / 2 - SA_OK)); g.strokeStyle = 'rgba(230,60,60,.55)'; g.lineWidth = 5; g.stroke(); }
            const e = Math.abs(S.a - Math.round(S.a / Math.PI) * Math.PI), good = e < SA_OK, ha = -Math.PI / 2 + S.a;
            line(g, x - Math.cos(ha) * R1, y - Math.sin(ha) * R1, x + Math.cos(ha) * R1 * 1.12, y + Math.sin(ha) * R1 * 1.12, good ? (e < SA_PERF ? DS.gold : '#4fe08a') : '#ff5a5a', 3);
            circ(g, x + Math.cos(ha) * R1 * 1.12, y + Math.sin(ha) * R1 * 1.12, 5, good ? (e < SA_PERF ? DS.gold : '#4fe08a') : '#ff5a5a');
          }
          g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(a); drawDiver(g, s, S.st === 1 ? S.tk : 0, col, name); g.restore();
        }
      }
      g.restore();
      // les textes
      const clean = !!window.__thumbClean;
      if (!clean) {
        if (S.st === 0 && S.j < SA_N) { dsText(g, `Saut ${S.j + 1}/${SA_N}`, W * .7, H * .08, W * .075, '#fff', {out: DS.ink, ow: 5}); dsPill(g, W * .66, H * .135, H * .036, `${ledge(S.j)[0]} · appuie pour sauter !`, {fill: DS.paper}); }
        if (S.st === 1) { const n = Math.floor(S.a / Math.PI); if (n > 0) dsText(g, `${n / 2} tour${n > 2 ? 's' : ''}`.replace('.', ','), W * .82, H * .08, W * .065, DS.gold, {out: DS.ink, ow: 5}); }
        if (S.st === 4) dsPill(g, W / 2, H * .078, H * .04, 'Appuie pour descendre · lâche pour remonter', {fill: DS.paper});
        dsPill(g, W * .04, H * .955, H * .038, `${S.fish} truite${S.fish > 1 ? 's' : ''}`, {a: 'left', fill: '#bff3ff'});
        dsPill(g, W * .96, H * .955, H * .042, `${S.pts} pt${S.pts > 1 ? 's' : ''}`, {a: 'right', fill: DS.gold, s: this._bump ? this._bump(S.pts, t) : 1});
      }
      fx.draw(g); ban.draw(g, W, H * .42, dt, W * .09);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || clean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, W * .055, p.col, {out: DS.ink, ow: 4, sh: false, mw: W * .9}); g.globalAlpha = 1; }
    },
    // la précision ne se voit pas à l'écran : rejoué par un bot, on garde la sienne (ses points, eux, tombent pile)
    value: () => S.pts * 100 + (S.aiTB != null ? S.aiTB : Math.max(0, 99 - Math.min(99, Math.round(S.sumE * 30)))), live: () => S.pts,
    scoreTxt: () => `${ic('waves')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => [t, S.j, S.st, S.stT, S.t0, S.a, S.w, S.tuck ? 1 : 0, S.pts, S.lastN, S.lastP, Math.round(S.uy), S.got, S.lastE, S.fish, Math.round(S.sumE * 1e6)],
    apply(a) {
      const [, j, st, stT, t0, ang, w, tuck, pts, lastN, lastP, uy, got, lastE, fish, sumE] = a; if (sumE !== undefined) S.sumE = sumE / 1e6;
      if ((st === 2 || st === 4) && S.st !== st && S.st !== 4) { const [x] = pos(Math.min(j, SA_N - 1), SA_FALLS[Math.min(j, SA_N - 1)]); ban.show(st === 4 ? (lastP ? saltoName(lastN) : 'Chandelle') : 'PLAT !', st === 4 ? DS.good : DS.bad, '+' + lastP); fx.burst(x, YW(), 20, {kind: 'dot', cols: ['#ffffff', '#bfe9ff'], sp: 220, life: .8, grav: 600, sz: 4, up: 260}); }
      if (got !== S.got && fish > S.fish) L.snd('pop');
      Object.assign(S, {j, st, stT, t0, a: ang, w, tuck: !!tuck, pts, lastN, lastP, uy, got, lastE, fish});
    },
    ai(v, salt = 1) {                                          // un bot : pour chaque saut, ses demi-tours, son entrée, et les truites qu'il attrape
      let P0 = Math.floor(v / 100); const r = seedR(cfg, 131 + salt), fishAll = saltoFish(cfg.seed).map(F => F.filter(f => .1 + f.i * .115 < SA_UW * .29 - .06)); S.aiTB = v % 100;
      const jumps = [];
      for (let jj = 0; jj < SA_N; jj++) {
        const flat = P0 < 3 * (SA_N - jj) && r() < .25 && jj < SA_N - 1;
        const n = flat ? 1 + Math.floor(r() * 2) : Math.max(0, Math.min(jj + 2, Math.round(P0 * .55 / (SA_N - jj) + (r() - .5)))), perf = !flat && n > 0 && r() < .3;
        const e = flat ? .78 + r() * .2 : perf ? r() * .07 : .26 + r() * .12, sc = saltoScore(n * Math.PI + e);
        jumps.push({n, e, sc}); P0 -= sc.pts;
      }
      // trop de points pris par les sauts : on les réduit ; le reste, ce sont les truites
      for (let k = 0; P0 < 0 && k < 20; k++) { const jj = jumps.findIndex(x => x.sc.pts > 0); if (jj < 0) break; const J = jumps[jj]; J.n = Math.max(0, J.n - 1); J.e = .3; J.sc = saltoScore(J.n * Math.PI + J.e); P0 = Math.floor(v / 100) - jumps.reduce((s, x) => s + x.sc.pts, 0); }
      const clean = jumps.map((x, jj) => x.sc.ok ? jj : -1).filter(jj => jj >= 0);
      const take = jumps.map(() => []);
      for (const jj of clean) { if (P0 <= 0) break; const F = fishAll[jj], gold = F.find(f => f.gold); if (gold && P0 >= 3 && r() < .5) { take[jj].push(gold.i); P0 -= 3; } }
      for (let pass = 0; pass < 6 && P0 > 0; pass++) for (const jj of clean) { if (P0 <= 0) break; const F = fishAll[jj].filter(f => !f.gold && !take[jj].includes(f.i)); if (F.length) { take[jj].push(F[Math.floor(r() * F.length)].i); P0--; } }
      for (const jj of clean) { const gd = fishAll[jj].find(f => f.gold); if (gd && P0 >= 3 && !take[jj].includes(gd.i)) { take[jj].push(gd.i); P0 -= 3; } }
      // pas assez de truites à portée : un demi-tour de plus sur un saut propre (1 point chacun)
      for (let k = 0; P0 > 0 && k < 12; k++) { const jj = clean[k % Math.max(1, clean.length)]; if (jj === undefined) break; const J = jumps[jj], old = J.sc.pts; if (J.n >= jj + 3) continue; J.n++; J.sc = saltoScore(J.n * Math.PI + J.e); P0 -= J.sc.pts - old; }
      // la rotation ne se règle qu'image par image : pour chaque saut, les lâchers (en images) qui tombent dans la bonne case…
      const cands = jumps.map((J, jj) => {
        const F = SA_FALLS[jj], want = saltoScore(J.n * Math.PI + J.e), cand = [];
        for (let k = 0; k <= Math.ceil(F * 60); k++) { const h = (k + .5) / 60, sc = saltoScore(saltoAngle(h, F)), e = sc.e; if (sc.n === want.n && sc.ok === want.ok && sc.pts === want.pts && (want.ok ? (e < SA_PERF ? e < SA_PERF - .03 : e > SA_PERF + .03 && e < SA_OK - .03) : e > SA_OK + .05)) cand.push({h, e: Math.min(1.2, e)}); }
        return cand;
      });
      // …et parmi eux, la combinaison dont la précision (le chiffre qui départage) tombe pile sur la sienne
      const K = 99 - v % 100, pickH = [null, null, null];
      if (v % 100 > 0 && cands.every(c => c.length)) {
        const [c0, c1, c2] = cands.map(c => c.slice().sort(() => r() - .5));
        search: for (const a0 of c0) for (const a1 of c1) for (const a2 of c2) if (Math.round((a0.e + a1.e + a2.e) * 30) === K) { pickH[0] = a0.h; pickH[1] = a1.h; pickH[2] = a2.h; break search; }
      }
      plan = jumps.map((J, jj) => {
        const F = SA_FALLS[jj], cand = cands[jj].map(c => c.h);
        const hold = pickH[jj] != null ? pickH[jj] : cand.length ? cand[Math.floor(r() * cand.length)] : 0;
        if (!cand.length) J.sc = saltoScore(saltoAngle(0, F));
        const fishes = take[jj].map(i => fishAll[jj][i]).sort((a, b) => a.i - b.i);
        const path = [[W * .7, YW() + H * (J.e < SA_PERF ? .15 : .09)], ...fishes.map(f => [W * .7 - W * (.1 + f.i * .115), YW() + H * f.d]), [-W, YW() + H * .06]];
        return {wait: .6 + r() * .9, hold, fish: take[jj], path};
      });
    },
  };
}
PLACE_GAMES.salto = {
  name: 'Le salto', rule: 'Quatre sauts au Saut-Grand, du petit rocher jusqu’au sommet de la falaise. Appuie : tu sautes et tu te mets en boule (tu tournes). Lâche pour t’ouvrir, et rentre dans l’eau bien droit : l’aiguille autour de toi doit être dans le vert (doré = parfait). Dans le rouge, c’est un plat : la foulure de Micheau, 0 point ! Chaque demi-tour vaut 1 point. Après une entrée propre, tu files sous l’eau : appuie pour descendre, lâche pour remonter, et attrape les truites (+1, la dorée +3).',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => 'précision ' + (v % 100) + ' %',
  bot: () => {
    let p = 0, e = 0;
    for (let j = 0; j < SA_N; j++) {
      if (R() < .22) { e += .8; continue; }                  // un plat
      const n = Math.floor(R() * (j + 3)), ee = R() * .45; p += saltoScore(n * Math.PI + ee).pts; e += ee;
      for (let k = 0; k < 6; k++) if (R() < .32) p += k === 0 && R() < .4 ? 3 : 1;   // les truites
    }
    return p * 100 + Math.max(0, 99 - Math.round(e * 30));
  },
  sim: progSim(v => Math.floor(v / 100), 19000), dur: () => 19000,
  viz: s => lanePts(ic('waves'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 30), scene: saltoScene,
};
