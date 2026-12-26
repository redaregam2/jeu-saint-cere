// ================================================================ 7. LE STADE : « La transformation »
// 5 pénalités de rugby, de plus en plus loin et de plus en plus de côté, avec du vent.
// Glisse le ballon vers les poteaux : la longueur du geste = la force, la direction = la visée.
const TF_N = 5, TF_FLY = 1.15, TF_AIM = 6, TF_RUN = .16;
function transfoPlan(seed) { const r = mulberry(seed); return [...Array(TF_N)].map((_, i) => ({off: i === 0 ? 0 : (r() < .5 ? -1 : 1) * (.08 + r() * .16 + i * .02), dist: .2 + i * .17 + r() * .06, wind: i === 0 ? 0 : Math.round((r() * 2 - 1) * (1 + i * .5) * 10) / 10})); }
// ---- un vrai ballon de rugby : ovale à bouts pointus, quatre panneaux, coutures, bandes aux couleurs du joueur
function drawRugbyBall(g, x, y, s, rot, col, tumble = 1) {
  const w = s * .62;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, tumble);
  const shape = () => { g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(w * 1.32, -s * .62, w * 1.32, s * .62, 0, s); g.bezierCurveTo(-w * 1.32, s * .62, -w * 1.32, -s * .62, 0, -s); g.closePath(); };
  shape(); const gr = g.createLinearGradient(-w, -s, w, s); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.55, '#eeeae2'); gr.addColorStop(1, '#bdb6aa'); g.fillStyle = gr; g.fill();
  g.save(); shape(); g.clip();
  for (const [yy, c] of [[-.62, col], [-.5, '#1d2a6b'], [.5, '#1d2a6b'], [.62, col]]) { g.fillStyle = c; g.fillRect(-w * 1.5, s * yy - s * .05, w * 3, s * .09); }
  g.strokeStyle = 'rgba(90,80,70,.55)'; g.lineWidth = Math.max(1, s * .035);
  g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(w * .45, -s * .5, w * .45, s * .5, 0, s); g.stroke();
  g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(-w * .55, -s * .5, -w * .55, s * .5, 0, s); g.stroke();
  if (s > 8) { g.strokeStyle = 'rgba(70,60,50,.7)'; g.lineWidth = Math.max(1, s * .03); for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(w * .08, i * s * .07); g.lineTo(w * .3, i * s * .07); g.stroke(); } }
  g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-w * .38, -s * .25, w * .14, s * .32, -.15, 0, Math.PI * 2); g.fill();
  g.restore();
  shape(); g.strokeStyle = 'rgba(80,70,60,.6)'; g.lineWidth = 1; g.stroke();
  g.restore();
}
// les panneaux des sponsors, le long de la ligne de ballon mort (les vrais logos, chargés une fois)
const TF_SPON = ['sermati', 'valette', 'ayroles', 'tpj', 'lunetiers'];
let TF_SPI = null;
const tfSpons = () => TF_SPI || (TF_SPI = TF_SPON.map(k => { const im = new Image(); im.decoding = 'async'; im.src = `img/sponsors/${k}.png?v=1`; return im; }));
// le buteur, vu de dos, au maillot du club : rouge, coups de pinceau jaunes, col noir, la silhouette de Saint-Céré en bas
// (k : 0 = attend, 0…1 = la frappe)
function drawKicker(g, x, y, s, col, k) {
  const ink = DS.ink, lw = Math.max(1.4, s * .014), skin = '#e3ad86', skinD = '#c98d66', RED = '#e2382b', RED2 = '#b9261c', YEL = '#ffd42a', P = (a, b) => [x + a * s, y - b * s];
  const swing = k > 0 ? Math.sin(Math.min(1, k) * Math.PI) : 0, lean = k > 0 ? Math.min(1, k * 2) * .08 : 0;
  const limb = (x1, y1, x2, y2, w1, w2, c) => { const a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a), ny = Math.cos(a);
    g.beginPath(); g.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2); g.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2); g.arc(x2, y2, w2 / 2, a + Math.PI / 2, a - Math.PI / 2, true); g.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2); g.arc(x1, y1, w1 / 2, a - Math.PI / 2, a + Math.PI / 2, true); g.closePath();
    g.fillStyle = c; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); };
  const sock = (x1, y1, x2, y2) => { limb(x1, y1, x2, y2, s * .075, s * .06, RED); const mx = lerp(x1, x2, .35), my = lerp(y1, y2, .35); limb(mx, my, lerp(x1, x2, .55), lerp(y1, y2, .55), s * .074, s * .07, YEL); };
  const boot = (bx, by, r) => { g.save(); g.translate(bx, by); g.rotate(r); g.beginPath(); g.ellipse(0, 0, s * .07, s * .034, 0, 0, Math.PI * 2); g.fillStyle = '#1b1b22'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); g.fillStyle = YEL; g.fillRect(-s * .03, -s * .012, s * .03, s * .008); g.restore(); };
  dsShadow(g, x, y + 2, s * .3, s * .06, .35);
  // la jambe d'appui (gauche), puis la jambe qui frappe (droite) : elle part en arrière puis balaie vers le ballon
  limb(...P(-.07 + lean, .5), ...P(-.1, .28), s * .1, s * .08, skin); sock(...P(-.1, .28), ...P(-.09, .06)); boot(...P(-.09, .03), .1);
  const kx = .1 + swing * .18, ky = .26 + swing * .08, fx = .12 + swing * .3, fy = .06 + swing * .28;
  limb(...P(.07 + lean, .5), ...P(kx, ky), s * .1, s * .08, skin); sock(...P(kx, ky), ...P(fx, fy)); boot(...P(fx + .02, fy - .03), -.4 * swing);
  // le short rouge à bande jaune
  g.save(); const [sx0, sy0] = P(-.17 + lean, .62); rrect(g, sx0, sy0, s * .34, s * .15, s * .04); g.fillStyle = RED; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.fillStyle = YEL; g.fillRect(sx0 + s * .01, sy0 + s * .115, s * .32, s * .025); g.fillRect(sx0 + s * .015, sy0 + s * .01, s * .025, s * .13); g.fillRect(sx0 + s * .3, sy0 + s * .01, s * .025, s * .13); g.restore();
  // les bras (manches rouges, poignets jaunes) pour l'équilibre
  const arm = (x1, y1, x2, y2) => { limb(x1, y1, lerp(x1, x2, .45), lerp(y1, y2, .45), s * .1, s * .085, RED); limb(lerp(x1, x2, .4), lerp(y1, y2, .4), lerp(x1, x2, .5), lerp(y1, y2, .5), s * .088, s * .085, YEL); limb(lerp(x1, x2, .5), lerp(y1, y2, .5), x2, y2, s * .07, s * .062, skin); };
  arm(...P(-.15 + lean, .76), ...P(-.34 - swing * .1, .55 + swing * .15)); arm(...P(.15 + lean, .76), ...P(.3, .5 - swing * .05));
  // le maillot : le dos, les coups de pinceau jaunes, le numéro, la ville en bas, le col noir
  g.save(); const [tx0, ty0] = P(lean, .8); g.translate(tx0, ty0);
  const torso = () => { g.beginPath(); g.moveTo(-s * .17, 0); g.quadraticCurveTo(0, -s * .03, s * .17, 0); g.lineTo(s * .19, s * .1); g.lineTo(s * .17, s * .3); g.quadraticCurveTo(0, s * .32, -s * .17, s * .3); g.lineTo(-s * .19, s * .1); g.closePath(); };
  torso(); g.fillStyle = RED; g.fill();
  g.save(); torso(); g.clip();
  g.fillStyle = YEL;
  for (const [yy, a] of [[.05, .1], [.12, -.06], [.19, .08]]) { g.beginPath(); g.moveTo(-s * .22, s * yy); for (let i = 0; i <= 8; i++) { const u = i / 8; g.lineTo(-s * .22 + u * s * .44, s * (yy - a * u * .3) + Math.sin(i * 2.7 + yy * 40) * s * .006); } for (let i = 8; i >= 0; i--) { const u = i / 8; g.lineTo(-s * .22 + u * s * .44, s * (yy + .022 - a * u * .3) + Math.cos(i * 3.1 + yy * 30) * s * .007); } g.closePath(); g.fill(); }
  g.beginPath(); g.moveTo(-s * .22, s * .32); for (const [u, h] of [[0, .27], [.12, .27], [.14, .245], [.2, .245], [.22, .27], [.38, .26], [.4, .2], [.44, .2], [.46, .26], [.6, .265], [.62, .23], [.66, .23], [.68, .265], [.8, .27], [1, .27]]) g.lineTo(-s * .22 + u * s * .44, s * h); g.lineTo(s * .22, s * .32); g.closePath(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(s * .08, 0, s * .12, s * .32);
  g.restore();
  torso(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
  g.font = `400 ${s * .13}px ${DS.title}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = RED2; g.lineWidth = s * .025; g.strokeText('10', 0, s * .14); g.fillStyle = '#fff'; g.fillText('10', 0, s * .14);
  g.beginPath(); g.moveTo(-s * .07, -s * .015); g.quadraticCurveTo(0, s * .025, s * .07, -s * .015); g.strokeStyle = '#141418'; g.lineWidth = s * .03; g.stroke();
  g.restore();
  // la tête, vue de dos : cou, oreilles, cheveux bruns
  const [hx, hy] = P(lean, .88);
  for (const sd of [-1, 1]) { g.beginPath(); g.ellipse(hx + sd * s * .082, hy + s * .005, s * .018, s * .028, 0, 0, Math.PI * 2); g.fillStyle = skin; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  g.beginPath(); g.arc(hx, hy, s * .085, 0, Math.PI * 2); g.fillStyle = skin; g.fill(); g.stroke();
  g.beginPath(); g.arc(hx, hy - s * .005, s * .087, Math.PI * .85, Math.PI * 2.15); g.quadraticCurveTo(hx, hy + s * .06, hx - s * .087 * Math.cos(Math.PI * .15), hy - s * .087 * Math.sin(Math.PI * .15) + s * .02); g.closePath(); g.fillStyle = '#3b2a20'; g.fill(); g.stroke();
}
function transfoScene(cfg, q) {
  let W, H, kicks, S, fx, ban, start = null, cur = null, plan = null, shake = 0; const L = mkLoud(), BG = {};
  const col = pcol(q);
  const K = () => kicks[Math.min(TF_N - 1, S.i)];
  const postX = k => W / 2 - k.off * W * .9, postS = k => 1.25 - k.dist * .75, gap = k => W * .15 * postS(k);
  const BALL = () => [W / 2, H * .86];
  function kick(t, dx, dy) {
    const k = K(), p = -dy / (H * .38), need = .55 + k.dist * .5;
    const lat = dx * 1.05 + k.wind * W * .035, x1 = W / 2 + lat;
    const err = Math.abs(x1 - postX(k)) / gap(k);
    S.fly = {t0: t + TF_RUN, x1, p, ok: p >= need && err < 1, short: p < need, acc: Math.max(0, 1 - err), kt: t};
    L.snd('kick'); L.vib(20);
  }
  function celebrate(ok, short, acc) {
    if (ok) { ban.show('Transformée !', DS.good, acc > .8 ? 'en plein milieu' : null, 1.1); fx.burst(postX(K()), H * .2, 40, {kind: 'confetti', cols: ['#ffd42a', '#e2382b', '#ffffff'], sp: 260, life: 1.2, grav: 300}); fx.burst(postX(K()), H * .26, 16, {kind: 'star', cols: [DS.gold, '#fff'], sp: 200, life: .8, grav: 140, sz: 6}); shake = .5; }
    else ban.show(short ? 'Trop court !' : 'À côté !', DS.bad, null, 1.1);
  }
  function result(t) {
    const f = S.fly; S.done.push(f.ok ? 1 : 0);
    if (f.ok) { S.goals++; S.acc += f.acc; L.snd('cheer', 1.8, .26); L.vib(30); } else L.snd('ooh');
    celebrate(f.ok, f.short, f.acc);
    S.ph = 'res'; S.phT = t;
  }
  // le décor : le ciel de fin d'après-midi, au loin la colline et les tours de Saint-Laurent (à droite), la tribune couverte
  // le long de la touche gauche, les panneaux des sponsors, la pelouse rayée et ses lignes
  function paintBg(g, sp) {
    const ink = DS.ink, hz = H * .38;
    g.fillStyle = vgrad(g, 0, hz, ['#4f93dc', '#8cc2ee', '#f6dcaa']); g.fillRect(0, 0, W, hz);
    const sun = g.createRadialGradient(W * .12, hz * .55, 4, W * .12, hz * .55, W * .5); sun.addColorStop(0, 'rgba(255,236,190,.75)'); sun.addColorStop(1, 'rgba(255,236,190,0)'); g.fillStyle = sun; g.fillRect(0, 0, W, hz);
    for (const [x, y, r] of [[.42, .06, .05], [.5, .055, .04], [.62, .1, .035]]) { for (const [dx, dy, k] of [[0, 0, 1], [.045, .008, .8], [-.04, .01, .7]]) { ell(g, W * (x + dx), H * (y + dy), W * r * k * 1.3, W * r * k * .7, 'rgba(255,255,255,.85)'); } }
    // les collines au loin
    g.fillStyle = '#9db7c9'; g.beginPath(); g.moveTo(0, hz * .8); for (let i = 0; i <= 12; i++) g.lineTo(W * i / 12, hz * (.74 + Math.sin(i * 1.3) * .04 + Math.cos(i * .7) * .03)); g.lineTo(W, hz); g.lineTo(0, hz); g.closePath(); g.fill();
    // la colline de Saint-Laurent, à droite, et ses deux tours
    const hill = [[W * .34, hz], [W * .46, hz * .84], [W * .56, hz * .7], [W * .66, hz * .58], [W * .74, hz * .52], [W * .82, hz * .51], [W * .9, hz * .56], [W * 1.02, hz * .64], [W * 1.02, hz]];
    g.beginPath(); g.moveTo(...hill[0]); for (let i = 1; i < hill.length; i++) { const [x0, y0] = hill[i - 1], [x1, y1] = hill[i]; g.quadraticCurveTo(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2); } g.lineTo(W, hz); g.closePath();
    g.fillStyle = vgrad(g, hz * .3, hz, ['#5f8d3e', '#4c7a33', '#3f6a2c']); g.fill(); g.strokeStyle = hexA(ink, .5); g.lineWidth = 1.5; g.stroke();
    g.save(); g.clip();
    const rr0 = mulberry(77); for (let i = 0; i < 70; i++) { const x = W * (.36 + rr0() * .66), y = hz * (.52 + rr0() * .5), r = W * (.012 + rr0() * .018); circ(g, x, y, r, rr0() < .5 ? '#3c6a2a' : '#6f9c48'); circ(g, x - r * .3, y - r * .3, r * .45, 'rgba(255,255,255,.12)'); }
    g.fillStyle = 'rgba(214,190,140,.55)'; for (const [x, y, w] of [[.7, .64, .06], [.84, .6, .05], [.62, .74, .04]]) { g.beginPath(); g.ellipse(W * x, hz * y, W * w, hz * .025, -.2, 0, Math.PI * 2); g.fill(); }
    g.restore();
    const tower = (x, base, w, h, crenel) => {
      const top = base - h; rr(g, x - w / 2 + 2, top + 2, w, h, 1, 'rgba(0,0,0,.18)');
      g.fillStyle = vgrad(g, top, base, ['#e4d2a8', '#cdb98c']); g.fillRect(x - w / 2, top, w, h); g.fillStyle = 'rgba(80,60,30,.22)'; g.fillRect(x + w * .15, top, w * .35, h);
      for (let i = 0; i < crenel; i++) { const cw = w / (crenel * 2 - 1); g.fillStyle = '#e4d2a8'; g.fillRect(x - w / 2 + i * 2 * cw, top - cw * .9, cw, cw * .9); g.strokeStyle = hexA(ink, .6); g.lineWidth = 1; g.strokeRect(x - w / 2 + i * 2 * cw, top - cw * .9, cw, cw * .9); }
      for (let j = 0; j < 3; j++) { g.fillStyle = '#3a3028'; g.fillRect(x - w * .1, top + h * (.18 + j * .25), w * .14, h * .07); }
      g.strokeStyle = hexA(ink, .75); g.lineWidth = 1.4; g.strokeRect(x - w / 2, top, w, h);
    };
    g.fillStyle = '#d8c69c'; g.fillRect(W * .735, hz * .49, W * .1, hz * .04); g.strokeStyle = hexA(ink, .5); g.lineWidth = 1; g.strokeRect(W * .735, hz * .49, W * .1, hz * .04);
    tower(W * .755, hz * .53, W * .042, hz * .25, 3); tower(W * .83, hz * .525, W * .055, hz * .16, 4);
    // les arbres et la clôture au pied de la colline, côté droit
    for (let i = 0; i < 9; i++) { const x = W * (.42 + i * .075), r = W * (.03 + (i % 3) * .008); circ(g, x, hz - r * .6, r, i % 2 ? '#2f5a26' : '#3d6e2f'); circ(g, x - r * .3, hz - r * .9, r * .45, 'rgba(255,255,255,.1)'); }
    // la tribune couverte, le long de la touche gauche
    const t0 = [0, hz * .06], t1 = [W * .4, hz * .58], b0 = [0, hz], b1 = [W * .4, hz];
    g.fillStyle = '#7d8696'; g.beginPath(); g.moveTo(0, hz * .2); g.lineTo(t1[0] - W * .01, hz * .64); g.lineTo(t1[0] - W * .01, hz); g.lineTo(0, hz); g.closePath(); g.fill();
    // les gradins et les supporters (aux couleurs du club, et quelques autres)
    const fans = ['#e2382b', '#ffd42a', '#e2382b', '#ffd42a', '#ffffff', '#2a62d4', '#e2382b', '#1c1b3a'], fr = mulberry(31);
    for (let row = 0; row < 8; row++) {
      const v = (row + .5) / 8; g.strokeStyle = 'rgba(40,44,60,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, lerp(hz * .24, hz * .97, v)); g.lineTo(W * .39, lerp(hz * .65, hz * .97, v)); g.stroke();
      for (let i = 0; i < 17; i++) { const u = (i + (row % 2) * .5) / 17, xx = lerp(-W * .01, W * .38, u), y = lerp(lerp(hz * .26, hz * .66, u), hz * .955, v) - 2, r = lerp(3.6, 1.9, u);
        if (fr() < .1) continue; circ(g, xx, y + r * .9, r * 1.1, fans[Math.floor(fr() * fans.length)]); circ(g, xx, y - r * .3, r * .62, ['#e8b48e', '#c98d66', '#f3d0b5'][Math.floor(fr() * 3)]); }
    }
    // le toit et ses poteaux
    for (let i = 0; i <= 4; i++) { const u = i / 4, x = lerp(W * .01, W * .385, u); line(g, x, lerp(hz * .14, hz * .6, u), x, lerp(hz * .98, hz * .98, u), '#3e4350', lerp(4, 2, u)); }
    g.beginPath(); g.moveTo(...t0); g.lineTo(...t1); g.lineTo(t1[0], t1[1] + hz * .05); g.lineTo(0, hz * .16); g.closePath(); g.fillStyle = vgrad(g, 0, hz * .6, ['#c4cad6', '#9aa2b3']); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
    g.beginPath(); g.moveTo(0, hz * .16); g.lineTo(t1[0], t1[1] + hz * .05); g.lineTo(t1[0], t1[1] + hz * .08); g.lineTo(0, hz * .21); g.closePath(); g.fillStyle = '#e2382b'; g.fill(); g.stroke();
    // la pelouse
    g.fillStyle = vgrad(g, hz, H, ['#3c9442', '#4fae55', '#58b75d']); g.fillRect(0, hz, W, H - hz);
    for (let i = 0; i < 10; i++) { const y0 = hz + (H - hz) * Math.pow(i / 10, 1.6), y1 = hz + (H - hz) * Math.pow((i + .5) / 10, 1.6); g.fillStyle = 'rgba(255,255,255,.06)'; g.fillRect(0, y0, W, y1 - y0); }
    // les panneaux des sponsors (les vrais logos), avec leur pied et leur ombre
    const nb = TF_SPON.length, bw = W * .94 / nb, bh = Math.min(bw / 3, H * .05), by0 = hz - bh - 1;
    for (let i = 0; i < nb; i++) {
      const x = W * .03 + i * bw + 1.5, w = bw - 3, im = sp && sp[i];
      g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x + 2, by0 + 3, w, bh);
      if (im && im.complete && im.naturalWidth) g.drawImage(im, x, by0, w, bh); else { g.fillStyle = '#f4f1ea'; g.fillRect(x, by0, w, bh); }
      g.strokeStyle = ink; g.lineWidth = 1.5; g.strokeRect(x, by0, w, bh);
      g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x + 1, by0 + 1, w - 2, bh * .18);
    }
    // les lignes : ballon mort, en-but, 22 m, et les lignes de touche qui fuient
    g.strokeStyle = 'rgba(255,255,255,.88)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, hz + 4); g.lineTo(W, hz + 4); g.stroke();
    g.lineWidth = 2.5; for (const yy of [.47, .62]) { g.beginPath(); g.moveTo(0, H * yy); g.lineTo(W, H * yy); g.stroke(); }
    line(g, W * .02, H, W * .3, hz + 4, 'rgba(255,255,255,.75)', 2); line(g, W * .98, H, W * .7, hz + 4, 'rgba(255,255,255,.75)', 2);
    dsText(g, '22', W * .1, H * .605, W * .045, 'rgba(255,255,255,.65)', {sh: false});
    dsGrain(g, W, H, .05); dsVignette(g, W, H, .18);
  }
  return {
    dur: TF_N * (TF_AIM + TF_FLY + TF_RUN + 1) + 1, skin: 'ds', hint: 'Glisse le ballon vers les poteaux et lâche',
    init(w, h) { W = w; H = h; kicks = transfoPlan(cfg.seed); S = {i: 0, ph: 'aim', phT: 0, goals: 0, acc: 0, fly: null, done: []}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; this._bump = dsBump(); tfSpons(); },
    down(x, y, t) { if (this.mode || S.ph !== 'aim') return; start = [x, y]; cur = [x, y]; },
    move(x, y) { if (start) cur = [x, y]; },
    up(x, y, t) {
      if (this.mode || !start || S.ph !== 'aim') return;
      const dx = x - start[0], dy = y - start[1]; start = null; cur = null;
      if (dy > -25) return;
      kick(t, dx, dy); S.ph = 'fly'; S.phT = t;
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = t - S.phT;
      if (this.mode === 'ai' && plan && S.ph === 'aim' && e >= plan[S.i].t) {
        const k = K(), P = plan[S.i], want = (postX(k) - W / 2 - k.wind * W * .035) / 1.05;
        kick(t, want + P.dx * gap(k) / 1.05, -(P.short ? .35 : .55 + k.dist * .5 + .15) * H * .38); S.ph = 'fly'; S.phT = t;
      }
      if (S.ph === 'aim' && e >= TF_AIM) { S.fly = {t0: t, x1: W / 2, p: 0, ok: false, short: true, acc: 0, kt: t}; S.ph = 'fly'; S.phT = t - TF_FLY - TF_RUN; start = null; cur = null; }
      else if (S.ph === 'fly' && e >= TF_FLY + TF_RUN) result(t);
      else if (S.ph === 'res' && e >= 1.2) { S.i++; S.fly = null; if (S.i >= TF_N) { this.over = true; S.ph = 'end'; } else { S.ph = 'aim'; S.phT = t; } }
    },
    bar(t) { return S.ph === 'aim' ? 1 - (t - S.phT) / TF_AIM : 0; },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, k = K(), px = postX(k), ps = postS(k), hz = H * .38, clean = !!window.__thumbClean, sp = tfSpons();
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 6 * shake, (Math.random() - .5) * 4 * shake); shake = Math.max(0, shake - .04); }
      const bk = 'stade3' + (dsFonts() ? 'f' : '') + sp.filter(im => im.complete && im.naturalWidth).length; if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, gg => paintBg(gg, sp));
      // la tribune se lève quand c'est transformé
      if (S.ph === 'res' && S.fly && S.fly.ok) for (let i = 0; i < 26; i++) { const u = (i * 37 % 100) / 100, v = (i * 53 % 100) / 100, x = lerp(W * .01, W * .37, u), y = lerp(lerp(hz * .3, hz * .66, u), hz * .93, v) - Math.abs(Math.sin(t * 12 + i)) * 6;
        line(g, x - 3, y + 2, x - 6, y - 5, '#e8b48e', 1.8); line(g, x + 3, y + 2, x + 6, y - 5, '#e8b48e', 1.8); circ(g, x, y, lerp(3.2, 2, u), ['#ffd42a', '#e2382b', '#fff'][i % 3]); }
      // les poteaux en H : leur ombre, les protections rouge et jaune, le drapeau du vent
      const by = hz + 6, gw = gap(k), ph = H * .26 * ps, cb = by - H * .1 * ps, lw = Math.max(2.5, 5.5 * ps);
      for (const sx of [-1, 1]) { const xx = px + sx * gw;
        line(g, xx + lw * .8, by + 1, xx + lw * 2.2, by + H * .02, 'rgba(0,0,0,.2)', lw);
        line(g, xx, by, xx, by - ph, ink, lw + 2.4); line(g, xx, by, xx, by - ph, '#ffffff', lw); line(g, xx - lw * .25, by, xx - lw * .25, by - ph, 'rgba(255,255,255,.6)', lw * .3);
        rr(g, xx - lw * 1.7, by - H * .05 * ps, lw * 3.4, H * .05 * ps, 3, '#e2382b', ink, 1.4); rr(g, xx - lw * 1.7, by - H * .05 * ps, lw * 3.4, H * .013 * ps, 2, '#ffd42a'); }
      line(g, px - gw, cb, px + gw, cb, ink, lw + 2.4); line(g, px - gw, cb, px + gw, cb, '#ffffff', lw);
      const wv = k.wind, fl = px + gw, fy = by - ph;
      line(g, fl, fy, fl, fy - H * .028, ink, 3); line(g, fl, fy, fl, fy - H * .028, '#ffffff', 1.6);
      g.beginPath(); g.moveTo(fl, fy - H * .028); g.quadraticCurveTo(fl + (wv * 7 + (wv >= 0 ? 6 : -6)) * .6, fy - H * .028 + Math.sin(t * 9) * 3, fl + wv * 9 + (wv >= 0 ? 9 : -9), fy - H * .02); g.lineTo(fl, fy - H * .01); g.closePath(); g.fillStyle = '#ffd42a'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.2; g.stroke();
      // le buteur et le ballon (sur son tee, puis en vol en tournant sur lui-même)
      const [bx, byy] = BALL(), f = S.fly, kk = f && f.kt !== undefined ? (t - f.kt) / TF_RUN : -1, ks = H * .2;
      const kickX = lerp(bx - W * .17, bx - W * .075, clamp01(kk * 1.4)), kickY = lerp(byy + H * .085, byy + H * .07, clamp01(kk));
      let x = bx, y = byy, s = W * .06, rot = -.25, tumble = 1;
      if (f && t >= f.t0 && S.ph !== 'aim') {
        const u = clamp01((t - f.t0) / TF_FLY), pw = Math.min(1.25, f.p);
        x = lerp(bx, f.x1, u); y = lerp(byy, f.short ? by - H * .02 : cb - H * .07 * ps, u) - Math.sin(u * Math.PI) * H * .3 * pw; s = W * .06 * (1 - .8 * u); rot = u * 16; tumble = .5 + .5 * Math.abs(Math.cos(u * 16));
        if (f.short && u > .7) y += (u - .7) * H * .2;
      }
      const flying = f && t >= f.t0 && S.ph !== 'aim';
      dsShadow(g, flying ? x : bx, flying ? lerp(byy, by, clamp01((t - f.t0) / TF_FLY)) + s * .8 : byy + s * .95, s * 1.1, s * .25, .32);
      if (!flying) { g.beginPath(); g.moveTo(bx - s * .45, byy + s * .95); g.lineTo(bx + s * .45, byy + s * .95); g.lineTo(bx + s * .2, byy + s * .55); g.lineTo(bx - s * .2, byy + s * .55); g.closePath(); g.fillStyle = '#ff8a1e'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.5; g.stroke(); }
      if (!flying) drawRugbyBall(g, x, y - s * .15, s, rot, col, tumble);
      drawKicker(g, kickX, kickY, ks, col, kk >= 0 && kk < 2 ? kk : 0);
      if (flying) drawRugbyBall(g, x, y, s, rot, col, tumble);
      // le geste en cours : une flèche du doigt (la longueur = la force)
      if (start && cur && S.ph === 'aim' && !this.mode) { const dx = cur[0] - start[0], dy = cur[1] - start[1];
        if (dy < -8) { const ax = bx + dx * .7, ay = byy - s * .3 + dy * .9, an = Math.atan2(ay - (byy - s * .3), ax - bx); g.save(); g.lineCap = 'round'; g.setLineDash([10, 8]);
          line(g, bx, byy - s * .3, ax, ay, ink, 7); line(g, bx, byy - s * .3, ax, ay, DS.gold, 4); g.setLineDash([]);
          g.beginPath(); g.moveTo(ax + Math.cos(an) * 14, ay + Math.sin(an) * 14); g.lineTo(ax + Math.cos(an + 2.4) * 12, ay + Math.sin(an + 2.4) * 12); g.lineTo(ax + Math.cos(an - 2.4) * 12, ay + Math.sin(an - 2.4) * 12); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); g.restore(); } }
      if (S.ph === 'aim' && S.i === 0 && !start && !clean && !this.mode) { const q2 = (t % 1.3) / 1.3; g.globalAlpha = 1 - q2; line(g, bx, byy - W * .1, bx, byy - W * .1 - q2 * H * .2, ink, 8); line(g, bx, byy - W * .1, bx, byy - W * .1 - q2 * H * .2, '#ffffff', 5); g.beginPath(); g.moveTo(bx - 12, byy - W * .1 - q2 * H * .2 + 10); g.lineTo(bx, byy - W * .1 - q2 * H * .2 - 6); g.lineTo(bx + 12, byy - W * .1 - q2 * H * .2 + 10); g.fillStyle = '#fff'; g.fill(); g.globalAlpha = 1; }
      g.restore();
      // le tableau : le tir, les résultats, le vent (avec une manche à air)
      if (!clean) {
        dsPanel(g, W * .03, H * .025, W * .94, H * .07, {fill: '#1f2a6e', r: 14, lip: 3, edge: ink});
        dsText(g, `Tir ${Math.min(TF_N, S.i + 1)}/${TF_N}`, W * .14, H * .06, W * .045, '#fff', {sh: false});
        for (let i = 0; i < TF_N; i++) { const cx = W * (.285 + i * .058), d = S.done[i]; circ(g, cx, H * .06, 9.5, ink); circ(g, cx, H * .06, 8, d === 1 ? DS.good : d === 0 ? DS.bad : 'rgba(255,255,255,.22)'); if (d === 1) DS_ICO.check(g, cx, H * .06, 11, '#fff'); if (i === S.i && S.ph === 'aim') { g.beginPath(); g.arc(cx, H * .06, 11.5, 0, Math.PI * 2); g.strokeStyle = DS.gold; g.lineWidth = 2; g.stroke(); } }
        { const wx = W * .64, wy = H * .06, a = Math.abs(wv) < .2 ? 0 : Math.min(1, Math.abs(wv) / 3); line(g, wx, wy - 10, wx, wy + 12, '#cfd5e6', 2); for (let i = 0; i < 4; i++) { const u = i / 4; g.fillStyle = i % 2 ? '#fff' : '#ff7a1a'; g.beginPath(); g.moveTo(wx + Math.sign(wv || 1) * u * 26 * (.3 + a * .7), wy - 8 + u * 4 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * (u + .25) * 26 * (.3 + a * .7), wy - 7 + (u + .25) * 4 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * (u + .25) * 26 * (.3 + a * .7), wy + 1 + (u + .25) * 5 * (1 - a)); g.lineTo(wx + Math.sign(wv || 1) * u * 26 * (.3 + a * .7), wy + 2 + u * 5 * (1 - a)); g.fill(); } }
        dsText(g, Math.abs(wv) < .2 ? 'Pas de vent' : `${wv > 0 ? '→' : '←'} ${nf(Math.abs(wv), 1)}`, W * .86, H * .06, W * .04, '#fff', {sh: false, mw: W * .18});
        if (S.ph === 'aim' && S.i === 0 && !start && !this.mode) dsPill(g, W / 2, H * .64, H * .038, 'Glisse vers le haut et lâche', {fill: DS.paper});
      }
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.goals * 1000 + Math.min(999, Math.round(S.acc * 199)), live: () => S.goals,
    scoreTxt: () => `${ic('football')} ${S.goals}/${TF_N}`, endTxt: v => `${Math.floor(v / 1000)} transformation${Math.floor(v / 1000) > 1 ? 's' : ''}`,
    snap: t => { const f = S.fly; return [t, S.i, ['aim', 'fly', 'res', 'end'].indexOf(S.ph), S.phT, S.goals, f ? f.t0 : -1, f ? f.x1 / W : 0, f ? f.p : 0, f && f.ok ? 1 : 0, f && f.short ? 1 : 0, f ? f.kt : -1, Math.round(S.acc * 1e6), ...S.done]; },
    apply(a) {
      const [, i, ph, phT, goals, ft0, fx1, fp, ok, short, kt, acc, ...done] = a;
      const P = ['aim', 'fly', 'res', 'end'][ph] || 'aim';
      if (P === 'res' && S.ph !== 'res') celebrate(!!ok, !!short, 0);
      S.i = i; S.ph = P; S.phT = phT; S.goals = goals; S.acc = acc / 1e6; S.done = done;
      S.fly = ft0 >= 0 ? {t0: ft0, x1: fx1 * W, p: fp, ok: !!ok, short: !!short, kt} : null;
    },
    ai(v, salt = 1) {                                          // un bot : ses buts, et des tirs ratés (trop courts ou à côté)
      const G = Math.floor(v / 1000), r = seedR(cfg, 151 + salt), win = new Set([0, 1, 2, 3, 4].sort(() => r() - .5).slice(0, G));
      const acc = G ? Math.min(1, Math.max(.0004, (v % 1000) / 199 / G)) : 0;   // sa précision, pile : chaque but à la même distance du milieu
      plan = kicks.map((k, i) => win.has(i) ? {t: 1 + r() * 1.6, dx: (r() < .5 ? -1 : 1) * (1 - acc)} : {t: 1.2 + r() * 2, dx: (r() < .5 ? -1 : 1) * (1.2 + r() * .5), short: r() < .35});
    },
  };
}
PLACE_GAMES.transfo = {
  name: 'La transformation', rule: 'Au stade de Saint-Céré, sous les tours de Saint-Laurent : 5 tirs au but, de plus en plus loin et de côté. Glisse le ballon vers les poteaux et lâche : la longueur du geste règle la force, la direction règle la visée. Attention au vent !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 5999, 0)), key: v => v,
  fmt: v => Math.floor(v / 1000) + '/' + TF_N, sub: v => Math.floor(v / 1000) ? 'précision ' + Math.min(100, Math.round((v % 1000) / 199 / Math.floor(v / 1000) * 100)) + ' %' : 'aucun but',
  bot: () => { let gl = 0, acc = 0; for (let i = 0; i < TF_N; i++) if (R() < .78 - i * .1) { gl++; acc += .4 + R() * .55; } return gl * 1000 + Math.min(999, Math.round(acc * 199)); },
  sim: (v, c, t) => { const end = TF_N * 3600; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 1000) * Math.max(0, t) / end)}; }, dur: () => TF_N * 3600 + 200,
  viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 1000) : s.v || 0; return `<span class="mv-dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`; },
  scene: transfoScene,
};

// ================================================================ 8. LA MAIRIE : « Le tampon »
// Les papiers défilent sur le bureau du maire : tamponne seulement ceux qui sont EN RÈGLE.
// Les défauts arrivent petit à petit : pas signé, tache de bière, déchiré, pas rempli, puis « c'est pour Figeac ! » et « déjà tamponné ».
const TP_DOCS = ['Acte de naissance', 'Permis de construire', 'Demande de terrasse', 'Permis de pêche', 'Inscription à la cantine', 'Carte d’électeur', 'Déclaration de chien', 'Fête de la musique', 'Tournoi de pétanque', 'Buvette du stade', 'Demande de mariage', 'Carte grise de quad', 'Feu d’artifice du 14 juillet', 'Concours de belote', 'Location de la salle des fêtes'];
const TP_NAMES = ['Lucas V.', 'Quentin', 'Nathan', 'Reda', 'Isma', 'Momo', 'Lilian', 'Kilian', 'Lucas M.', 'Mme Lacombe', 'M. Delpech', 'Mamie Odette'];
const TP_BAD = {sign: ['Pas signé !', 'pas de signature'], tache: ['Tache de bière !', 'taché'], dechire: ['Déchiré !', 'déchiré'], vide: ['Pas rempli !', 'pas rempli'], figeac: ['C’est pour Figeac !', 'mairie de Figeac'], deja: ['Déjà tamponné !', 'déjà tamponné']};
const TP_N = 18;
function tamponPlan(seed) {
  const r = mulberry(seed), out = []; let t = .6;
  for (let i = 0; i < TP_N; i++) {
    const d = Math.max(.95, 1.8 - i * .05), pool = i < 4 ? ['sign', 'tache'] : i < 8 ? ['sign', 'tache', 'dechire', 'vide'] : ['sign', 'tache', 'dechire', 'vide', 'figeac', 'deja', 'figeac', 'deja'];
    const bad = i > 0 && r() < .45 ? pool[Math.floor(r() * pool.length)] : '';
    out.push({t, d, bad, doc: TP_DOCS[Math.floor(r() * TP_DOCS.length)], who: TP_NAMES[Math.floor(r() * TP_NAMES.length)], kind: Math.floor(r() * 3), seed: Math.floor(r() * 1e6)});
    t += d + .3;
  }
  return out;
}
// la marque du tampon : un cadre arrondi, le mot, la date, l'encre un peu passée
function tpMark(g, w, txt, col, seed, alpha = .9) {
  const r = mulberry(seed); g.save(); g.globalAlpha = alpha;
  rr(g, -w * .3, -w * .1, w * .6, w * .2, w * .04, null, col, w * .018); rr(g, -w * .27, -w * .075, w * .54, w * .15, w * .03, null, col, w * .007);
  tx(g, txt, 0, -w * .012, w * .085, col, {st: false}); txf(g, 'MAIRIE DE SAINT-CÉRÉ', 0, w * .052, w * .03, col, {w: 700});
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${.3 + r() * .5})`; g.fillRect((r() - .5) * w * .6, (r() - .5) * w * .2, 1 + r() * 2.5, 1 + r() * 2); }
  g.restore();
}
function tamponScene(cfg, q) {
  let W, H, pap, S, fx, ban, plan = null, pp = [], shake = 0; const L = mkLoud(), BG = {};
  const cur = t => { for (let i = 0; i < pap.length; i++) { const p = pap[i]; if (t >= p.t - .25 && t < p.t + p.d + .25) return i; } return -1; };
  const PW = () => W * .78, PH = () => H * .56, PY = () => H * .5, SPOT = () => [W * .5 + W * .09, PY() + H * .07];
  function stamp(i, t) {
    const p = pap[i]; if (!p || S.st.has(i)) return;
    S.st.add(i); S.hit = {i, t};
    if (p.bad) { S.score -= 2; S.errs++; pp.push({x: SPOT()[0], y: SPOT()[1] - H * .13, txt: '−2', col: DS.bad, t: 0}); ban.show(TP_BAD[p.bad][0], DS.bad, '−2', 1); L.snd('buzz'); L.vib([50, 30, 50]); shake = .6; }
    else { S.score++; S.good++; pp.push({x: SPOT()[0], y: SPOT()[1] - H * .13, txt: '+1', col: DS.good, t: 0}); L.snd('stamp'); L.vib(25); shake = .25; }
  }
  function drawPaper(g, p, x, y, w, h, t, stamped, reveal) {
    const r = mulberry(p.seed), torn = p.bad === 'dechire', fig = p.bad === 'figeac';
    g.save(); g.translate(x, y); g.rotate((r() - .5) * .06);
    // la feuille (déchirée : un coin arraché en zigzag)
    const shape = () => { g.beginPath(); g.moveTo(-w / 2, -h / 2); if (torn) { g.lineTo(w * .05, -h / 2); for (let k = 0; k < 7; k++) g.lineTo(w * (.08 + k * .06), -h / 2 + h * (.05 + k * .045) + (k % 2 ? h * .03 : -h * .015)); g.lineTo(w / 2, -h * .02); } else g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.closePath(); };
    g.save(); g.translate(5, 7); shape(); g.fillStyle = 'rgba(0,0,0,.28)'; g.fill(); g.restore();
    shape(); const pg = g.createLinearGradient(0, -h / 2, 0, h / 2); pg.addColorStop(0, '#fffdf6'); pg.addColorStop(1, '#f4efe2'); g.fillStyle = pg; g.fill();
    g.save(); shape(); g.clip();
    // l'en-tête : Marianne, République, la mairie
    rr(g, -w * .44, -h * .47, w * .1, h * .075, 2, '#fff', '#cfd4e6', 1); for (const [dx, c] of [[-.43, '#1450b8'], [-.4, '#fff'], [-.37, '#e02b3a']]) g.fillStyle = c, g.fillRect(w * dx, -h * .455, w * .03, h * .02); txf(g, 'RF', -w * .39, -h * .415, w * .035, '#1d2a6b', {w: 800});
    txf(g, 'RÉPUBLIQUE FRANÇAISE', w * .06, -h * .45, w * .05, '#1d2a6b', {w: 700});
    txf(g, fig ? 'Mairie de FIGEAC' : 'Mairie de SAINT-CÉRÉ', w * .06, -h * .405, w * .052, fig ? '#1d7a3a' : '#555', {w: 800});
    tx(g, p.doc, 0, -h * .31, Math.min(w * .075, 20), '#1d2556', {st: false, mw: w * .86});
    line(g, -w * .4, -h * .265, w * .4, -h * .265, '#c8102e', 1.5);
    const ink = (x0, y0, len) => { g.strokeStyle = '#2b4aa0'; g.lineWidth = 1.5; g.beginPath(); let sx = x0; g.moveTo(sx, y0); for (let k = 0; k < len; k++) { sx += w * .03; g.lineTo(sx, y0 - (k % 2 ? 4 : -1) * (r() * .8 + .3)); } g.stroke(); };
    if (p.kind === 1) {                                   // une carte : photo + champs
      rr(g, -w * .42, -h * .23, w * .26, h * .28, 3, '#e9edf5', '#b9c1d6', 1); circ(g, -w * .29, -h * .14, w * .06, '#c8a68a'); g.beginPath(); g.ellipse(-w * .29, -h * .02, w * .1, h * .06, 0, Math.PI, 0); g.fillStyle = '#5a6d8a'; g.fill();
      for (let i = 0; i < 4; i++) { const ly = -h * .18 + i * h * .075; txf(g, ['Nom :', 'Prénom :', 'Né(e) le :', 'À :'][i], -w * .12, ly, w * .04, '#777', {a: 'left', w: 500}); line(g, w * .06, ly + 4, w * .42, ly + 4, '#d0cdc4', 1); if (p.bad !== 'vide') ink(w * .07, ly, 4 + Math.floor(r() * 6)); }
    } else if (p.kind === 2) {                            // une lettre : un paragraphe écrit à la main
      txf(g, `Monsieur le Maire,`, -w * .4, -h * .2, w * .045, '#2b4aa0', {a: 'left', w: 600});
      for (let i = 0; i < 6; i++) { const ly = -h * .13 + i * h * .055; line(g, -w * .4, ly + 4, w * .4, ly + 4, '#e3dfd4', 1); if (p.bad !== 'vide') ink(-w * .4, ly, 10 + Math.floor(r() * 16)); }
    } else {                                              // un formulaire
      for (let i = 0; i < 5; i++) { const ly = -h * .2 + i * h * .07; txf(g, ['Nom :', 'Adresse :', 'Né(e) le :', 'Motif :', 'Fait à :'][i], -w * .4, ly, w * .042, '#777', {a: 'left', w: 500}); line(g, -w * .12, ly + 4, w * .42, ly + 4, '#d0cdc4', 1); if (p.bad !== 'vide') ink(-w * .1, ly, 6 + Math.floor(r() * 8)); }
    }
    if (p.bad !== 'vide') txf(g, p.who, w * .06, h * .17, w * .05, '#2b4aa0', {w: 600, f: 'Georgia'});
    // la signature
    txf(g, 'Signature :', w * .02, h * .3, w * .042, '#777', {a: 'left', w: 500}); line(g, w * .02, h * .43, w * .42, h * .43, '#d0cdc4', 1);
    if (p.bad !== 'sign') { g.strokeStyle = '#1b3fa0'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(w * .08, h * .41); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * (.11 + k * .04), h * (.33 + (k % 2 ? .1 : -.02)), w * (.13 + k * .04), h * .4); g.stroke(); line(g, w * .1, h * .42, w * .36, h * .39, '#1b3fa0', 1.5); }
    // la tache de bière : un rond mouillé, des gouttes
    if (p.bad === 'tache') { const rt = mulberry(p.seed + 1), tx0 = (rt() - .5) * w * .4, ty0 = (rt() - .3) * h * .3; g.beginPath(); g.arc(tx0, ty0, w * .13, 0, Math.PI * 2); g.strokeStyle = 'rgba(176,122,42,.6)'; g.lineWidth = 6; g.stroke(); circ(g, tx0, ty0, w * .13, 'rgba(201,150,63,.18)'); circ(g, tx0 + w * .05, ty0 + w * .03, w * .07, 'rgba(201,150,63,.3)'); circ(g, tx0 - w * .16, ty0 + w * .1, w * .025, 'rgba(176,122,42,.45)'); circ(g, tx0 + w * .17, ty0 - w * .08, w * .018, 'rgba(176,122,42,.45)'); }
    // déjà tamponné : un vieux tampon, déjà là
    if (p.bad === 'deja') { g.save(); g.translate(-w * .12, h * .2); g.rotate(.18); tpMark(g, w, 'APPROUVÉ', '#2c56b8', p.seed + 3, .75); g.restore(); }
    // le coup de tampon (posé à l'impact)
    if (stamped && t >= stamped + .09) { const k = clamp01((t - stamped - .09) / .06); g.save(); g.translate(w * .12, h * .12); g.rotate(-.22); g.scale(1.25 - .25 * k, 1.25 - .25 * k); tpMark(g, w, p.bad ? 'REFUSÉ' : 'APPROUVÉ', p.bad ? '#5a5a5a' : '#c8102e', p.seed + 9, .92 * k); g.restore(); }
    g.restore();
    shape(); g.strokeStyle = DS.ink; g.lineWidth = 2; g.stroke();
    // le défaut montré quand le papier s'en va (bien vu, ou raté)
    if (reveal && p.bad) {
      const at = {sign: [w * .22, h * .39], tache: [0, 0], dechire: [w * .3, -h * .38], vide: [0, -h * .08], figeac: [w * .06, -h * .405], deja: [-w * .12, h * .2]}[p.bad];
      if (p.bad === 'tache') { const rt = mulberry(p.seed + 1); at[0] = (rt() - .5) * w * .4; at[1] = (rt() - .3) * h * .3; }
      g.beginPath(); g.ellipse(at[0], at[1], w * .2, h * .07, 0, 0, Math.PI * 2); g.strokeStyle = reveal > 0 ? '#36c46a' : MBAD; g.lineWidth = 4; g.stroke();
    }
    g.restore();
  }
  // le tampon : poignée vernie, corps laiton, caoutchouc ; il part du tampon encreur, frappe, revient
  function drawStamp(g, t) {
    const rest = [W * .84, H * .905], spot = SPOT(), ht = S.hit ? t - S.hit.t : 9;
    let x = rest[0], y = rest[1], sq = 0, lift = 0;
    if (ht < .32) {
      if (ht < .09) { const k = easeOut(ht / .09); x = lerp(rest[0], spot[0], k); y = lerp(rest[1], spot[1], k); lift = Math.sin(k * Math.PI) * H * .08 + (1 - k) * 0; }
      else if (ht < .15) { x = spot[0]; y = spot[1]; sq = Math.sin((ht - .09) / .06 * Math.PI); }
      else { const k = easeIO((ht - .15) / .17); x = lerp(spot[0], rest[0], k); y = lerp(spot[1], rest[1], k); lift = Math.sin(k * Math.PI) * H * .08; }
    }
    const s = W * .09;
    ell(g, x, y + 3, s * 1.05, s * .32, `rgba(0,0,0,${.25 - lift / H})`);
    g.save(); g.translate(x, y - lift); g.scale(1 + sq * .08, 1 - sq * .1);
    rr(g, -s, -s * .28, s * 2, s * .28, 3, '#7a1220', DS.ink, 1.8); rr(g, -s * .92, -s * .5, s * 1.84, s * .24, 4, '#c9a24a', DS.ink, 1.8);
    rr(g, -s * .18, -s * 1.15, s * .36, s * .7, 5, '#5a3418', DS.ink, 1.8); const kg = g.createRadialGradient(-s * .12, -s * 1.42, 2, 0, -s * 1.3, s * .45); kg.addColorStop(0, '#d79a5c'); kg.addColorStop(1, '#6b3a17'); circ(g, 0, -s * 1.3, s * .42 + 1.8, DS.ink); circ(g, 0, -s * 1.3, s * .42, kg);
    g.restore();
    if (sq > .3 && S.hit) fx.burst(spot[0], spot[1], 1, {kind: 'dot', cols: [pap[S.hit.i].bad ? '#5a5a5a' : '#c8102e'], sp: 60, life: .3, grav: 0, sz: 2});
  }
  return {
    dur: 0, skin: 'ds', hint: 'Touche pour tamponner · seulement les papiers en règle',
    init(w, h) { W = w; H = h; pap = tamponPlan(cfg.seed); this.dur = pap[pap.length - 1].t + pap[pap.length - 1].d + .6; S = {score: 0, good: 0, errs: 0, st: new Set(), hit: null, miss: new Set(), seen: {}}; fx = mkFx2(); ban = dsBanner(); pp = []; pops.length = 0; this._bump = dsBump(); },
    down(x, y, t) {
      if (this.mode) return;
      const i = cur(t); if (i < 0) return; const p = pap[i];
      if (t < p.t - .05 || t > p.t + p.d + .05) return;
      stamp(i, t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan) for (const a of plan) if (!a.done && t >= a.t) { a.done = 1; stamp(a.i, t); }
      pap.forEach((p, i) => { if (!S.miss.has(i) && t > p.t + p.d) { S.miss.add(i); if (!p.bad && !S.st.has(i)) pp.push({x: W * .3, y: H * .5, txt: 'Oublié !', col: '#ffe3b0', t: 0}); else if (p.bad && !S.st.has(i)) pp.push({x: W * .62, y: H * .3, txt: `Bien vu : ${TP_BAD[p.bad][1]}`, col: '#7cf08a', t: 0}); } });
    },
    draw(g, t) {
      const dt = 1 / 60;
      g.save(); if (shake > 0) { g.translate((Math.random() - .5) * 6 * shake, (Math.random() - .5) * 4 * shake); shake = Math.max(0, shake - .05); }
      const bk = 'bureau2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, g => {
        const ink = DS.ink;
        g.fillStyle = vgrad(g, 0, H, ['#8a5530', '#6b3e22', '#56311a']); g.fillRect(0, 0, W, H);                   // le bureau en chêne
        g.strokeStyle = 'rgba(40,18,6,.18)'; g.lineWidth = 1.5; for (let i = 0; i < 22; i++) { g.beginPath(); g.moveTo(0, i * H / 22 + Math.sin(i) * 6); g.bezierCurveTo(W * .3, i * H / 22 + 8, W * .7, i * H / 22 - 8, W, i * H / 22 + Math.cos(i) * 6); g.stroke(); }
        rr(g, W * .05 + 2, H * .19 + 4, W * .9, H * .63, 12, 'rgba(0,0,0,.3)');
        rr(g, W * .05, H * .19, W * .9, H * .63, 12, null); g.fillStyle = vgrad(g, H * .19, H * .82, ['#346a45', '#2a5a3a']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.4; g.stroke();
        rr(g, W * .07, H * .205, W * .86, H * .6, 9, null, 'rgba(255,230,170,.25)', 1.5);   // le sous-main en cuir vert, sa couture
        // la règle en haut, et les six défauts barrés
        dsPanel(g, W * .04, H * .018, W * .92, H * .158, {fill: '#fbf7ec', r: 14, lip: 4});
        dsText(g, 'Tamponne seulement les papiers', W / 2, H * .045, W * .042, ink, {f: DS.body, sh: false}); dsText(g, 'EN RÈGLE', W / 2, H * .079, W * .058, '#c8102e', {sh: false});
        const icons = [['sign', 'signé'], ['tache', 'propre'], ['dechire', 'entier'], ['vide', 'rempli'], ['figeac', 'Saint-Céré'], ['deja', 'pas déjà']];
        icons.forEach(([k, lab], i) => {
          const x = W * (.13 + i * .148), y = H * .123, s = W * .045;
          rr(g, x - s * .7, y - s * .75, s * 1.4, s * 1.2, 3, '#fffdf6', ink, 1.3);
          if (k === 'sign') { g.strokeStyle = '#1b3fa0'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(x - s * .45, y); for (let j = 0; j < 4; j++) g.quadraticCurveTo(x - s * .3 + j * s * .22, y - s * .35, x - s * .2 + j * s * .22, y); g.stroke(); }
          if (k === 'tache') { g.beginPath(); g.arc(x, y - s * .15, s * .38, 0, Math.PI * 2); g.strokeStyle = 'rgba(176,122,42,.8)'; g.lineWidth = 2.5; g.stroke(); }
          if (k === 'dechire') { g.fillStyle = '#4e2b16'; g.beginPath(); g.moveTo(x + s * .7, y - s * .75); g.lineTo(x + s * .1, y - s * .75); g.lineTo(x + s * .25, y - s * .45); g.lineTo(x + s * .4, y - s * .55); g.lineTo(x + s * .5, y - s * .25); g.lineTo(x + s * .7, y - s * .3); g.fill(); }
          if (k === 'vide') { for (let j = 0; j < 3; j++) line(g, x - s * .45, y - s * .45 + j * s * .3, x + s * .45, y - s * .45 + j * s * .3, '#bbb', 1.2); }
          if (k === 'figeac') dsText(g, 'Figeac', x, y - s * .15, s * .4, '#1d7a3a', {f: DS.body, sh: false});
          if (k === 'deja') { rr(g, x - s * .5, y - s * .4, s, s * .45, 2, null, '#2c56b8', 1.6); }
          line(g, x - s * .55, y + s * .3, x + s * .55, y - s * .65, '#c8102e', 2.4);
          dsText(g, lab, x, y + s * .78, W * .026, '#555', {f: DS.body, sh: false});
        });
        // le tampon encreur, le café, le pot à crayons, la plaque du maire, le petit drapeau
        rr(g, W * .72, H * .875, W * .24, H * .06, 6, '#2b2b33', ink, 2); rr(g, W * .735, H * .882, W * .21, H * .045, 4, '#7a1220');
        circ(g, W * .12, H * .905, W * .057, ink); circ(g, W * .12, H * .905, W * .052, '#ffffff'); circ(g, W * .12, H * .905, W * .04, '#5a3218'); g.beginPath(); g.arc(W * .175, H * .905, W * .02, -1.2, 1.2); g.strokeStyle = ink; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 3.5; g.stroke();
        rr(g, W * .25, H * .87, W * .08, H * .085, 6, '#2a62d4', ink, 2); for (const [dx, c] of [[.27, '#ffd23f'], [.29, '#e63946'], [.31, '#36c46a']]) { line(g, W * dx, H * .87, W * (dx - .01), H * .83, ink, 5); line(g, W * dx, H * .87, W * (dx - .01), H * .83, c, 3); }
        line(g, W * .64, H * .95, W * .64, H * .85, ink, 3); for (const [dy, c] of [[0, '#1450b8'], [1, '#fff'], [2, '#e02b3a']]) { g.fillStyle = c; g.fillRect(W * (.643 + dy * .022), H * .85, W * .022, H * .03); } g.strokeStyle = ink; g.lineWidth = 1.3; g.strokeRect(W * .643, H * .85, W * .066, H * .03);
        dsVignette(g, W, H, .22);
      });
      for (let i = 0; i < pap.length; i++) {
        const p = pap[i]; if (t < p.t - .25 || t > p.t + p.d + .25) continue;
        const u = t < p.t ? (t - p.t + .25) / .25 : t > p.t + p.d ? 1 + (t - p.t - p.d) / .25 : 1;
        const x = u <= 1 ? lerp(W * 1.6, W / 2, easeOut(u)) : lerp(W / 2, -W * .6, easeIO(u - 1)), st = S.st.has(i) ? (S.hit && S.hit.i === i ? S.hit.t : t - 1) : 0;
        const reveal = u > 1 && p.bad ? (S.st.has(i) ? -1 : 1) : 0;
        drawPaper(g, p, x, PY(), PW(), PH(), t, st, reveal);
        if (t >= p.t && t <= p.t + p.d) { const k = 1 - (t - p.t) / p.d; rr(g, W * .2 - 2, H * .8 - 2, W * .6 + 4, 11, 5, DS.ink); rr(g, W * .2, H * .8, W * .6, 7, 3, 'rgba(255,255,255,.2)'); rr(g, W * .2, H * .8, W * .6 * k, 7, 3, k < .3 ? DS.bad : DS.gold); }
      }
      drawStamp(g, t);
      g.restore();
      if (!window.__thumbClean) dsPill(g, W * .5, H * .875, H * .042, `${Math.max(0, S.score)} pt${Math.max(0, S.score) > 1 ? 's' : ''}`, {fill: DS.gold, s: this._bump ? this._bump(S.score, t) : 1});
      fx.draw(g); ban.draw(g, W, H * .26, dt, W * .09);
      for (let i = pp.length - 1; i >= 0; i--) { const p = pp[i]; p.t += dt; if (p.t > .9 || window.__thumbClean) { pp.splice(i, 1); continue; } g.globalAlpha = p.t > .6 ? (.9 - p.t) / .3 : 1; dsText(g, p.txt, p.x, p.y - p.t * 40, W * .06, p.col, {out: DS.ink, ow: 4, sh: false, mw: W * .9}); g.globalAlpha = 1; }
    },
    value: () => Math.max(0, S.score) * 100 + Math.min(99, S.good), live: () => Math.max(0, S.score),
    scoreTxt: () => `${ic('stamp')} ${Math.max(0, S.score)}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => [t, S.score, S.good, S.hit ? S.hit.i : -1, S.hit ? S.hit.t : -1, ...S.st],
    apply(a) {
      const [, score, good, hi, ht, ...st] = a;
      if (score !== S.score) { const d = score - S.score; pp.push({x: W / 2, y: H * .25, txt: d > 0 ? '+' + d : '−' + -d, col: d > 0 ? DS.good : DS.bad, t: 0}); }
      S.score = score; S.good = good; S.hit = hi >= 0 ? {i: hi, t: ht} : null; S.st = new Set(st);
    },
    ai(v, salt = 1) {                                          // un bot : il tamponne une partie des bons papiers, et se trompe parfois
      const P0 = Math.floor(v / 100), r = seedR(cfg, 171 + salt), good = pap.map((p, i) => [p, i]).filter(([p]) => !p.bad), bad = pap.map((p, i) => [p, i]).filter(([p]) => p.bad);
      // ses bons coups (le chiffre qui départage) et ses erreurs : pile ce qu'il faut pour son score
      const ng = Math.min(good.length, v % 100), nb = Math.min(bad.length, P0 > 0 ? Math.max(0, Math.round((ng - P0) / 2)) : Math.ceil(ng / 2));
      plan = [...good.sort(() => r() - .5).slice(0, ng), ...bad.sort(() => r() - .5).slice(0, nb)].map(([p, i]) => ({i, t: p.t + Math.min(p.d * .8, .35 + r() * .45)}));
    },
  };
}
PLACE_GAMES.tampon = {
  name: 'Le tampon', rule: 'Les papiers défilent sur le bureau de la mairie : touche pour tamponner, seulement ceux qui sont EN RÈGLE (+1). Gare aux défauts, qui arrivent petit à petit : pas signé, tache de bière, déchiré, pas rempli, papier de la mairie de Figeac, déjà tamponné… Tamponner un mauvais papier : −2 ! Ça va de plus en plus vite.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => (v % 100) + ' bons coups de tampon',
  bot: c => { let s = 0, gd = 0; for (const p of tamponPlan(c.seed)) { if (!p.bad) { if (R() < .82) { s++; gd++; } } else if (R() < ({figeac: .22, deja: .18, vide: .15}[p.bad] || .1)) s -= 2; } return Math.max(0, s) * 100 + Math.min(99, gd); },
  sim: (v, c, t) => { const end = 26000; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100) * Math.max(0, t) / end)}; }, dur: () => 26200,
  viz: s => lanePts(ic('stamp'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 14), scene: tamponScene,
};
// ================================================================ 9. LA HALLE : « La balance »
// Une cliente du marché passe commande : « 1,25 kg, s'il vous plaît ! ». Le poids demandé et les produits du Lot sur l'étal
// changent à chaque partie (et les cagettes changent de place) : pas de combinaison à retenir, il faut lire l'aiguille.
// Chaque produit a son poids (le même pour tout le monde : le 2e rocamadour pèse pareil chez tout le monde).
const BL_PROD = {                                       // clé : [nom, poids mini, poids maxi (g), catégorie]
  cahors: ['Vin de Cahors', 1180, 1320, 0], jus: ['Jus de pomme maison', 1050, 1250, 0],
  melon: ['Melon du Quercy', 480, 700, 1], pain: ['Pain de campagne', 380, 560, 1], confit: ['Confit de canard', 430, 620, 1], miel: ['Miel du Ségala', 400, 540, 1],
  pomme: ['Pomme du Limargue', 150, 240, 2], foie: ['Foie gras', 130, 200, 2], saucisse: ['Saucisse sèche', 170, 260, 2], noixsac: ['Sachet de cerneaux', 110, 160, 2],
  rocamadour: ['Rocamadour', 30, 42, 3], truffe: ['Truffe noire', 25, 70, 3], prune: ['Prune', 32, 55, 3], figue: ['Figue', 40, 65, 3],
  noix: ['Noix', 9, 16, 4], chataigne: ['Châtaigne', 8, 18, 4], fraise: ['Fraise', 12, 22, 4], pruneau: ['Pruneau', 8, 14, 4],
};
const BL_TGT = [750, 900, 1000, 1100, 1250, 1400, 1500, 1750, 2000], BL_DUR = 30, BL_TS = 3;   // 30 s pour peser ; le temps est noté au tiers de seconde
const BL_CAT = [0, 1, 2, 3, 4].map(c => Object.keys(BL_PROD).filter(k => BL_PROD[k][3] === c));
// la partie : le poids demandé, les 4 cagettes (une lourde, une moyenne, une petite, une toute petite), leurs places, les poids
function balancePlan(seed) {
  const r = mulberry(seed), pick = a => a[Math.floor(r() * a.length)];
  const T = pick(BL_TGT), big = T >= 1500 && r() < .65 ? pick(BL_CAT[0]) : pick(BL_CAT[1]);
  const ks = [big, pick(BL_CAT[2]), pick(BL_CAT[3]), pick(BL_CAT[4])];
  for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ks[i], ks[j]] = [ks[j], ks[i]]; }
  const wts = ks.map(k => { const [, a, b] = BL_PROD[k]; return [...Array(40)].map(() => Math.round(a + r() * (b - a))); });
  const mean = ks.map(k => (BL_PROD[k][1] + BL_PROD[k][2]) / 2), max = Math.max(1500, Math.ceil(T * 1.45 / 250) * 250);
  return {T, ks, wts, mean, max, who: Math.floor(r() * 4)};
}
const BL_WHO = [['Mme Lacombe', '#8e6bbf'], ['M. Delpech', '#3d7fbf'], ['Mamie Odette', '#c0587e'], ['Le cuisinier du Grand Hôtel', '#e8e8e8']];
const blKg = g => g >= 1000 ? (g / 1000).toLocaleString('fr-FR', {maximumFractionDigits: 2}) + ' kg' : g + ' g';
// ---- les produits du Lot, dessinés : (x, y) = le centre, s = le rayon à peu près
function drawProd(g, k, x, y, s) {
  const glass = (x0, y0, w, h, fill, lid, lab, labTxt, labCol) => {      // un bocal : verre, contenu, couvercle, étiquette
    rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, fill);
    const sh = g.createLinearGradient(x0 - w / 2, 0, x0 + w / 2, 0); sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(.3, 'rgba(255,255,255,0)'); sh.addColorStop(.85, 'rgba(0,0,0,.15)'); sh.addColorStop(1, 'rgba(255,255,255,.2)');
    rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, sh); rr(g, x0 - w / 2, y0 - h / 2, w, h, w * .18, null, 'rgba(60,40,30,.35)', 1);
    rr(g, x0 - w * .54, y0 - h / 2 - h * .16, w * 1.08, h * .2, 3, lid);
    if (lab) { rr(g, x0 - w * .4, y0 - h * .12, w * .8, h * .36, 2, lab); if (labTxt && w > 22) txf(g, labTxt, x0, y0 + h * .06, w * .2, labCol || '#5a3a22', {w: 700}); }
  };
  switch (k) {
    case 'melon': {
      const gr = g.createRadialGradient(x - s * .35, y - s * .4, s * .1, x, y, s * 1.1); gr.addColorStop(0, '#eef0b0'); gr.addColorStop(1, '#a7b35a');
      g.beginPath(); g.ellipse(x, y, s * 1.05, s * .92, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
      g.save(); g.clip(); g.strokeStyle = 'rgba(70,105,45,.75)'; g.lineWidth = Math.max(1.5, s * .1);
      for (const d of [-.75, -.38, 0, .38, .75]) { g.beginPath(); g.ellipse(x + d * s * .9, y, s * .28 * (1 - Math.abs(d) * .4), s * .95, 0, 0, Math.PI * 2); g.stroke(); }
      g.restore(); circ(g, x - s * .35, y - s * .4, s * .18, 'rgba(255,255,255,.35)'); line(g, x, y - s * .9, x + s * .08, y - s * 1.08, '#6b5a2a', Math.max(2, s * .1)); break;
    }
    case 'pain': {
      const gr = g.createRadialGradient(x - s * .3, y - s * .4, s * .1, x, y, s * 1.1); gr.addColorStop(0, '#e9b56a'); gr.addColorStop(.7, '#b8722e'); gr.addColorStop(1, '#8a4f1c');
      g.beginPath(); g.ellipse(x, y, s * 1.1, s * .78, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
      g.strokeStyle = '#f3d9a4'; g.lineWidth = Math.max(2, s * .13); g.lineCap = 'round';
      for (const d of [-.45, 0, .45]) { g.beginPath(); g.moveTo(x + d * s - s * .25, y - s * .35); g.quadraticCurveTo(x + d * s, y - s * .05, x + d * s + s * .22, y + s * .35); g.stroke(); }
      g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 9; i++) { g.fillRect(x - s * .8 + (i * 37 % 16) / 10 * s, y - s * .55 + (i * 53 % 11) / 10 * s * .9, 1.6, 1.6); } break;
    }
    case 'confit': glass(x, y + s * .1, s * 1.35, s * 1.5, 'rgba(222,170,110,.95)', '#c0392b', '#fdf6e3', 'Confit', '#8a2b1f'); rr(g, x - s * .62, y - s * .5, s * 1.24, s * .25, 3, 'rgba(250,240,210,.85)'); break;
    case 'miel': glass(x, y + s * .1, s * 1.35, s * 1.45, '#e09b1b', '#d8d8d8', '#fff7dc', 'Miel', '#9a5b00'); { g.fillStyle = 'rgba(255,235,140,.35)'; g.beginPath(); g.ellipse(x - s * .3, y - s * .1, s * .15, s * .45, 0, 0, Math.PI * 2); g.fill(); }
      for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#c0392b' : '#fff'; g.fillRect(x - s * .72 + i * s * .24, y - s * .76, s * .24, s * .1); } break;
    case 'cahors': case 'jus': {
      const wine = k === 'cahors', bw = s * .62, bh = s * 1.6, nk = s * .2, top = y - bh / 2 - s * .55;
      g.beginPath(); g.moveTo(x - nk, top); g.lineTo(x - nk, top + s * .35); g.quadraticCurveTo(x - bw, top + s * .55, x - bw, top + s * .9); g.lineTo(x - bw, y + bh / 2); g.quadraticCurveTo(x - bw, y + bh / 2 + s * .08, x - bw + s * .08, y + bh / 2 + s * .08); g.lineTo(x + bw - s * .08, y + bh / 2 + s * .08); g.quadraticCurveTo(x + bw, y + bh / 2 + s * .08, x + bw, y + bh / 2); g.lineTo(x + bw, top + s * .9); g.quadraticCurveTo(x + bw, top + s * .55, x + nk, top + s * .35); g.lineTo(x + nk, top); g.closePath();
      const gr = g.createLinearGradient(x - bw, 0, x + bw, 0); if (wine) { gr.addColorStop(0, '#1b0a0e'); gr.addColorStop(.35, '#4a1622'); gr.addColorStop(1, '#14070a'); } else { gr.addColorStop(0, '#c77d12'); gr.addColorStop(.35, '#f2b736'); gr.addColorStop(1, '#a8640c'); }
      g.fillStyle = gr; g.fill(); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x - bw * .62, top + s * .95, bw * .18, bh * .8);
      if (wine) rr(g, x - nk * 1.15, top - 2, nk * 2.3, s * .45, 2, '#7a1020'); else { rr(g, x - nk * 1.2, top - s * .12, nk * 2.4, s * .2, 2, '#e8e8e8'); line(g, x - nk * 1.2, top, x - nk * 1.6, top + s * .3, '#bbb', 2); }
      rr(g, x - bw * .82, y - s * .05, bw * 1.64, s * .72, 2, wine ? '#f4ead2' : '#fff8e8');
      if (s > 12) { txf(g, wine ? 'CAHORS' : 'Jus de', x, y + s * .14, bw * .42, wine ? '#6b0f1a' : '#7a4a00', {w: 800}); txf(g, wine ? 'AOC' : 'pomme', x, y + s * .45, bw * .34, wine ? '#8a6a3a' : '#c0392b', {w: 700}); }
      break;
    }
    case 'pomme': {
      const gr = g.createRadialGradient(x - s * .35, y - s * .35, s * .1, x, y, s * 1.05); gr.addColorStop(0, '#ff8a7a'); gr.addColorStop(.55, '#d62a2a'); gr.addColorStop(1, '#8e1414');
      g.beginPath(); g.moveTo(x, y - s * .6); g.bezierCurveTo(x + s * .55, y - s * 1.05, x + s * 1.15, y - s * .4, x + s * .9, y + s * .35); g.bezierCurveTo(x + s * .7, y + s * .95, x + s * .2, y + s * .95, x, y + s * .78); g.bezierCurveTo(x - s * .2, y + s * .95, x - s * .7, y + s * .95, x - s * .9, y + s * .35); g.bezierCurveTo(x - s * 1.15, y - s * .4, x - s * .55, y - s * 1.05, x, y - s * .6); g.fillStyle = gr; g.fill();
      for (let i = 0; i < 5; i++) line(g, x - s * .5 + i * s * .25, y - s * .2, x - s * .45 + i * s * .25, y + s * .5, 'rgba(255,210,120,.18)', 1.5);
      line(g, x, y - s * .55, x + s * .12, y - s * .95, '#5a3a22', Math.max(2, s * .1)); g.beginPath(); g.ellipse(x + s * .38, y - s * .85, s * .3, s * .13, -.5, 0, Math.PI * 2); g.fillStyle = '#4c9a3c'; g.fill();
      circ(g, x - s * .4, y - s * .2, s * .16, 'rgba(255,255,255,.45)'); break;
    }
    case 'foie': glass(x, y + s * .15, s * 1.4, s * 1.1, '#e9c2a0', '#d4af37', '#fff', 'Foie gras', '#8a5a2b'); rr(g, x - s * .66, y - s * .32, s * 1.32, s * .18, 3, '#f7e7b0'); break;
    case 'saucisse': {
      g.lineCap = 'round'; g.strokeStyle = '#7a2e22'; g.lineWidth = s * .6; g.beginPath(); g.arc(x, y + s * .05, s * .7, Math.PI * .95, Math.PI * 2.05); g.stroke();
      g.strokeStyle = '#a5483a'; g.lineWidth = s * .2; g.beginPath(); g.arc(x, y - s * .05, s * .7, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 14; i++) { const a = Math.PI * (1 + i / 14), rr0 = s * (.55 + (i * 7 % 5) / 20); g.fillRect(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0, 1.8, 1.8); }
      for (const sd of [-1, 1]) { line(g, x + sd * s * .7, y + s * .05, x + sd * s * .78, y + s * .45, '#e8dcc0', 2); circ(g, x + sd * s * .7, y + s * .08, s * .3, '#6a281d'); } break;
    }
    case 'noixsac': rr(g, x - s * .75, y - s * .85, s * 1.5, s * 1.7, 5, '#efe6cf', '#b9a47a', 1.5); for (let i = 0; i < 5; i++) { ell(g, x - s * .35 + (i % 3) * s * .35, y - s * .05 + Math.floor(i / 3) * s * .4, s * .2, s * .14, '#c2985e'); }
      rr(g, x - s * .78, y - s * .95, s * 1.56, s * .25, 3, '#8a5a2b'); if (s > 12) txf(g, 'Cerneaux', x, y - s * .45, s * .3, '#6b4423', {w: 700}); break;
    case 'rocamadour': {
      ell(g, x, y + s * .3, s * 1.0, s * .38, '#d9cfae'); g.fillStyle = '#efe7cf'; g.fillRect(x - s, y - s * .05, s * 2, s * .35);
      ell(g, x, y - s * .05, s * 1.0, s * .38, '#faf6e9'); g.strokeStyle = 'rgba(170,150,110,.45)'; g.lineWidth = 1;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + (i - 1.5) * s * .3, y - s * .05, s * .18, s * .08, .3, 0, Math.PI * 2); g.stroke(); } break;
    }
    case 'truffe': {
      const gr = g.createRadialGradient(x - s * .3, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#4a3b33'); gr.addColorStop(1, '#141010');
      g.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI * 2, rr0 = s * (.85 + (i % 2 ? .12 : 0) + Math.sin(i * 2.3) * .05); g.lineTo(x + Math.cos(a) * rr0, y + Math.sin(a) * rr0 * .9); } g.closePath(); g.fillStyle = gr; g.fill();
      g.fillStyle = 'rgba(255,255,255,.18)'; for (let i = 0; i < 7; i++) g.fillRect(x - s * .5 + (i * 29 % 10) / 10 * s, y - s * .5 + (i * 17 % 10) / 10 * s, 1.5, 1.5); break;
    }
    case 'prune': { const gr = g.createRadialGradient(x - s * .25, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#9d6fc4'); gr.addColorStop(1, '#4a1f6e');
      g.beginPath(); g.ellipse(x, y, s * .82, s * .95, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.beginPath(); g.ellipse(x - s * .08, y, s * .06, s * .8, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(40,10,60,.4)'; g.fill(); circ(g, x - s * .3, y - s * .4, s * .15, 'rgba(255,255,255,.35)'); line(g, x, y - s * .9, x + s * .05, y - s * 1.15, '#5a3a22', 1.5); break; }
    case 'figue': { const gr = g.createRadialGradient(x - s * .25, y, s * .1, x, y + s * .2, s); gr.addColorStop(0, '#8a5a8a'); gr.addColorStop(1, '#3d1f3d');
      g.beginPath(); g.moveTo(x, y - s); g.bezierCurveTo(x + s * .35, y - s * .7, x + s * .95, y - s * .1, x + s * .8, y + s * .5); g.bezierCurveTo(x + s * .6, y + s * 1.0, x - s * .6, y + s * 1.0, x - s * .8, y + s * .5); g.bezierCurveTo(x - s * .95, y - s * .1, x - s * .35, y - s * .7, x, y - s); g.fillStyle = gr; g.fill();
      line(g, x, y - s, x + s * .1, y - s * 1.2, '#5b7a3a', 2); circ(g, x - s * .3, y + s * .1, s * .14, 'rgba(255,255,255,.25)'); break; }
    case 'noix': { const gr = g.createRadialGradient(x - s * .3, y - s * .3, s * .1, x, y, s); gr.addColorStop(0, '#e0bd8a'); gr.addColorStop(1, '#9a6c3c');
      g.beginPath(); g.ellipse(x, y, s * .85, s * .95, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill(); g.strokeStyle = '#7a5230'; g.lineWidth = Math.max(1, s * .12); line(g, x, y - s * .95, x, y + s * .95, '#7a5230', Math.max(1, s * .12));
      g.lineWidth = Math.max(1, s * .07); for (const d of [-1, 1]) { g.beginPath(); g.arc(x + d * s * .35, y - s * .3, s * .22, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(x + d * s * .4, y + s * .35, s * .2, 0, Math.PI * 2); g.stroke(); } break; }
    case 'chataigne': { const gr = g.createRadialGradient(x - s * .3, y - s * .2, s * .1, x, y, s); gr.addColorStop(0, '#b0643a'); gr.addColorStop(1, '#4e2412');
      g.beginPath(); g.moveTo(x, y - s * .95); g.quadraticCurveTo(x + s * .25, y - s * .75, x + s * .95, y + s * .15); g.quadraticCurveTo(x + s * .9, y + s * .8, x, y + s * .8); g.quadraticCurveTo(x - s * .9, y + s * .8, x - s * .95, y + s * .15); g.quadraticCurveTo(x - s * .25, y - s * .75, x, y - s * .95); g.fillStyle = gr; g.fill();
      g.beginPath(); g.ellipse(x, y + s * .62, s * .65, s * .22, 0, 0, Math.PI * 2); g.fillStyle = '#d9b98c'; g.fill(); circ(g, x - s * .3, y - s * .1, s * .14, 'rgba(255,255,255,.45)'); line(g, x, y - s * .95, x, y - s * 1.15, '#d9b98c', 2); break; }
    case 'fraise': { g.beginPath(); g.moveTo(x, y + s * .95); g.bezierCurveTo(x - s * 1.1, y + s * .1, x - s * .8, y - s * .75, x, y - s * .6); g.bezierCurveTo(x + s * .8, y - s * .75, x + s * 1.1, y + s * .1, x, y + s * .95); g.fillStyle = '#e02a35'; g.fill();
      g.fillStyle = '#ffe680'; for (let i = 0; i < 8; i++) g.fillRect(x - s * .45 + (i % 3) * s * .4, y - s * .25 + Math.floor(i / 3) * s * .35, 1.6, 1.6);
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.ellipse(x + i * s * .22, y - s * .65, s * .25, s * .1, i * .4, 0, Math.PI * 2); g.fillStyle = '#3f8f3a'; g.fill(); } break; }
    case 'pruneau': { g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2, rr0 = s * (.8 + Math.sin(i * 3.1) * .1); g.lineTo(x + Math.cos(a) * rr0 * 1.1, y + Math.sin(a) * rr0 * .8); } g.closePath(); g.fillStyle = '#2a1420'; g.fill();
      g.strokeStyle = 'rgba(120,70,100,.6)'; g.lineWidth = 1; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x - s * .2 + i * s * .2, y, s * .5, -1, .6); g.stroke(); } circ(g, x - s * .35, y - s * .25, s * .12, 'rgba(255,255,255,.3)'); break; }
  }
}
const blSize = (k, W) => W * [.085, .074, .052, .037, .028][BL_PROD[k][3]];
// un produit en sprite « autocollant » (contour brun chaud), fait une fois par taille
function blProdSpr(k, s, g) { s = Math.max(4, Math.round(s * 2) / 2); return dsSprite('bl:' + k + ':' + s, s * 2.6, s * 2.8, g, x => drawProd(x, k, s * 1.3, s * 1.55, s), {ow: Math.max(1, s * .07), col: 'rgba(52,30,22,.85)', pad: 2}); }
const BL_PAY = .5536;                                    // (l'ancrage vertical du sprite : le centre du produit)
// les clients de la halle, en buste
const BL_LOOK = [
  {skin: '#f1c9a5', hair: '#5a3a28', style: 'bob', top: '#8e6bbf', pearls: true, ph: .3},
  {skin: '#e8b48c', hair: '#4b4b52', style: 'short', top: '#3d7fbf', hat: 'beret', mus: '#5b5b63', collar: '#f4f1e8', ph: 1.1},
  {skin: '#f3d2ba', hair: '#dcdce2', style: 'bun', top: '#c0587e', glasses: true, collar: '#fff4f8', ph: 2.0},
  {skin: '#f0c49e', hair: '#3a2a20', style: 'short', top: '#f6f6f2', hat: 'toque', scarf: '#d63b3b', mus: '#3a2a20', ph: .7},
];
const blGrams = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
// ---- le décor de la halle, en couches : le ciel (derrière les nuages), puis la place, la halle, le comptoir, l'étal
function blPaintSky(x, W, H) { x.fillStyle = vgrad(x, 0, H * .44, ['#5fb2ea', '#9fd4f6', '#ffe6bf']); x.fillRect(0, 0, W, H * .64); }
function blPaintHalle(x, W, H, P, cx, cy, R0, ang) {
  const ink = DS.ink;
  // les collines du Quercy et les tours de Saint-Laurent, dans la brume
  x.fillStyle = '#93bba0'; x.beginPath(); x.moveTo(0, H * .42);
  for (let i = 0; i <= 24; i++) { const px = W * i / 24; x.lineTo(px, H * (.262 - .03 * Math.sin(i * .5 + .4) - .012 * Math.sin(i * 1.7) - (i > 14 && i < 21 ? .018 * Math.sin((i - 14) / 6 * Math.PI) : 0))); }
  x.lineTo(W, H * .42); x.closePath(); x.fill();
  const tX = W * .74, tY = H * .232; x.fillStyle = '#b7c6c2';
  x.fillRect(tX - W * .02, tY - H * .048, W * .026, H * .05); x.fillRect(tX + W * .018, tY - H * .036, W * .022, H * .038);
  for (let i = 0; i < 3; i++) { x.fillRect(tX - W * .02 + i * W * .01, tY - H * .053, W * .006, H * .006); x.fillRect(tX + W * .018 + i * W * .008, tY - H * .041, W * .005, H * .006); }
  x.fillStyle = '#7fae8c'; x.beginPath(); x.moveTo(0, H * .42); for (let i = 0; i <= 24; i++) x.lineTo(W * i / 24, H * (.3 - .018 * Math.sin(i * .8 + 2))); x.lineTo(W, H * .42); x.fill();
  x.fillStyle = 'rgba(222,238,246,.38)'; x.fillRect(0, H * .16, W, H * .3);
  // les maisons de la place (enduits clairs, tuiles brunes, volets, colombages)
  const HS = [[-.02, .17, '#ead7b3', 1], [.15, .14, '#d9b48b', 0], [.29, .17, '#f2e4c7', 1], [.46, .13, '#cda27a', 0], [.59, .15, '#e7d0a7', 0], [.74, .14, '#dcc19a', 1], [.88, .16, '#eddcbd', 0]];
  HS.forEach(([fx0, fw, col, tim], i) => {
    const hx = W * fx0, hw = W * fw, top = H * (.205 + (i % 3) * .022 - (i === 2 ? .015 : 0)), bot = H * .46;
    x.fillStyle = vgrad(x, top, bot, [shade(col, .05), shade(col, -.12)]); x.fillRect(hx, top, hw, bot - top);
    x.fillStyle = 'rgba(60,40,30,.12)'; x.fillRect(hx + hw - W * .012, top, W * .012, bot - top);
    x.fillStyle = '#a9583c'; x.beginPath(); x.moveTo(hx - W * .012, top + 1); x.lineTo(hx + hw * .5, top - H * .042); x.lineTo(hx + hw + W * .012, top + 1); x.closePath(); x.fill();
    x.strokeStyle = 'rgba(70,30,20,.35)'; x.lineWidth = 1; for (let k = 1; k < 4; k++) { const yy = top - H * .042 * (1 - k / 4); x.beginPath(); x.moveTo(hx + hw * .5 - (hw * .5 + W * .012) * k / 4, yy); x.lineTo(hx + hw * .5 + (hw * .5 + W * .012) * k / 4, yy); x.stroke(); }
    if (i % 2) { x.fillStyle = '#8a4a34'; x.fillRect(hx + hw * .7, top - H * .05, W * .018, H * .03); }
    if (tim) { x.strokeStyle = 'rgba(104,66,44,.8)'; x.lineWidth = Math.max(1.5, W * .006); x.beginPath(); for (const fy of [.18, .5]) { x.moveTo(hx, top + (bot - top) * fy); x.lineTo(hx + hw, top + (bot - top) * fy); } x.moveTo(hx + hw * .5, top); x.lineTo(hx + hw * .5, top + (bot - top) * .5); x.moveTo(hx + hw * .1, top + (bot - top) * .18); x.lineTo(hx + hw * .4, top + (bot - top) * .5); x.stroke(); }
    const wc = (hw > W * .15 ? 3 : 2), shut = i % 2 ? '#6e8fa8' : '#6f9b7c';
    for (let r = 0; r < 2; r++) for (let c = 0; c < wc; c++) {
      const ww = W * .026, wh = H * .03, wx = hx + hw * (c + .5) / wc - ww / 2, wy = top + H * (.03 + r * .062);
      x.fillStyle = shut; x.fillRect(wx - ww * .55, wy, ww * .5, wh); x.fillRect(wx + ww * 1.05, wy, ww * .5, wh);
      x.fillStyle = '#3e4c5f'; x.fillRect(wx, wy, ww, wh); x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(wx + ww * .15, wy + wh * .12, ww * .22, wh * .6);
      x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(wx - ww * .1, wy + wh, ww * 1.2, H * .004);
    }
  });
  x.fillStyle = 'rgba(214,232,244,.34)'; x.fillRect(0, H * .16, W, H * .32);
  // le sol pavé de la place
  x.fillStyle = vgrad(x, H * .44, H * .62, ['#cdb995', '#b9a27c']); x.fillRect(0, H * .44, W, H * .2);
  for (let r = 0; r < 9; r++) { const yy = H * (.448 + r * .019 + r * r * .0006), sw = W * (.04 + r * .006); for (let c = -1; c < W / sw + 1; c++) { x.beginPath(); x.ellipse(c * sw + (r % 2) * sw * .5, yy, sw * .42, H * (.006 + r * .0007), 0, 0, Math.PI * 2); x.fillStyle = (c + r) % 3 ? 'rgba(255,248,230,.28)' : 'rgba(110,90,60,.16)'; x.fill(); } }
  // les étals voisins (dans la brume)
  for (const [ex, c1] of [[.1, '#d6453b'], [.71, '#2f8a55']]) {
    const sx = W * ex, sw = W * .2, sy = H * .375;
    rr(x, sx, sy + H * .065, sw, H * .07, 3, '#8a5a32'); for (let k = 0; k < 4; k++) circ(x, sx + sw * (.15 + k * .23), sy + H * .065, W * .02, ['#e0b040', '#d65a3a', '#8bb04a', '#c07a40'][k]);
    for (let k = 0; k < 6; k++) { x.fillStyle = k % 2 ? '#f6f0e4' : c1; x.beginPath(); x.moveTo(sx + sw * k / 6, sy); x.lineTo(sx + sw * (k + 1) / 6, sy); x.lineTo(sx + sw * (k + 1) / 6, sy + H * .025); x.arc(sx + sw * (k + .5) / 6, sy + H * .025, sw / 12, 0, Math.PI); x.closePath(); x.fill(); }
    x.fillStyle = 'rgba(60,40,30,.25)'; x.fillRect(sx, sy + H * .035, sw, H * .012);
    x.fillStyle = 'rgba(220,236,244,.42)'; x.fillRect(sx - 2, sy - 2, sw + 4, H * .14);
  }
  // les rayons du soleil qui passent entre les tuiles
  for (const [a, b, c, d] of [[.58, .66, .28, .5], [.72, .77, .52, .68]]) { const gr = x.createLinearGradient(0, H * .1, 0, H * .62); gr.addColorStop(0, 'rgba(255,244,210,.22)'); gr.addColorStop(1, 'rgba(255,244,210,0)'); x.fillStyle = gr; x.beginPath(); x.moveTo(W * a, H * .1); x.lineTo(W * b, H * .1); x.lineTo(W * d, H * .62); x.lineTo(W * c, H * .62); x.closePath(); x.fill(); }
  // la charpente de la halle : le dessous du toit, la grande poutre, les jambes de force, les piliers de pierre
  x.fillStyle = vgrad(x, 0, H * .105, ['#2e1e16', '#4e3424']); x.fillRect(0, 0, W, H * .105);
  x.strokeStyle = 'rgba(120,84,56,.55)'; x.lineWidth = Math.max(2, W * .008); for (let i = -6; i <= 6; i++) { x.beginPath(); x.moveTo(W / 2 + i * W * .07, 0); x.lineTo(W / 2 + i * W * .13, H * .105); x.stroke(); }
  x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = 1; for (let y = H * .012; y < H * .1; y += H * .014) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  const beam = (x0, y0, x1, y1, th) => { const a = Math.atan2(y1 - y0, x1 - x0), nx = -Math.sin(a) * th / 2, ny = Math.cos(a) * th / 2; x.beginPath(); x.moveTo(x0 + nx, y0 + ny); x.lineTo(x1 + nx, y1 + ny); x.lineTo(x1 - nx, y1 - ny); x.lineTo(x0 - nx, y0 - ny); x.closePath();
    const gr = x.createLinearGradient(x0 - nx, y0 - ny, x0 + nx, y0 + ny); gr.addColorStop(0, '#a06c40'); gr.addColorStop(.5, '#7e5230'); gr.addColorStop(1, '#5a381f'); x.fillStyle = gr; x.fill(); x.strokeStyle = ink; x.lineWidth = 1.6; x.stroke(); };
  beam(W * .07, H * .215, W * .2, H * .118, W * .024); beam(W * .93, H * .215, W * .8, H * .118, W * .024);
  x.fillStyle = 'rgba(20,10,5,.3)'; x.fillRect(0, H * .128, W, H * .012);
  x.fillStyle = vgrad(x, H * .1, H * .13, ['#a87446', '#83552f', '#5e3b21']); x.fillRect(0, H * .1, W, H * .03);
  x.strokeStyle = 'rgba(60,34,18,.45)'; x.lineWidth = 1; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(W * (i * .13 + .02), H * (.106 + (i % 3) * .006)); x.quadraticCurveTo(W * (i * .13 + .07), H * (.11 + (i % 2) * .008), W * (i * .13 + .12), H * (.107 + (i % 3) * .005)); x.stroke(); }
  x.strokeStyle = ink; x.lineWidth = 1.6; x.strokeRect(-2, H * .1, W + 4, H * .03);
  for (const side of [0, 1]) {
    const px0 = side ? W * .925 : 0, pw = W * .075, gr = x.createLinearGradient(px0, 0, px0 + pw, 0);
    gr.addColorStop(0, side ? '#e2d3b4' : '#b3a07c'); gr.addColorStop(1, side ? '#b3a07c' : '#e2d3b4'); x.fillStyle = gr; x.fillRect(px0, H * .13, pw, H * .5);
    x.strokeStyle = 'rgba(110,92,64,.6)'; x.lineWidth = 1; for (let r = 0, y = H * .15; y < H * .62; y += H * .036, r++) { x.beginPath(); x.moveTo(px0, y); x.lineTo(px0 + pw, y); x.moveTo(px0 + pw * (r % 2 ? .35 : .65), y); x.lineTo(px0 + pw * (r % 2 ? .35 : .65), y + H * .036); x.stroke(); }
    rr(x, px0 - W * .012, H * .13, pw + W * .024, H * .022, 3, '#d8c7a4', ink, 1.6);
    x.strokeStyle = ink; x.lineWidth = 1.6; x.beginPath(); x.moveTo(side ? px0 : px0 + pw, H * .152); x.lineTo(side ? px0 : px0 + pw, H * .62); x.stroke();
  }
  // le comptoir où pose la balance : le dessus en planches, la face avant en bois sombre, la baguette de laiton
  const ct = H * .6, cf = H * .655, cb = H * .748;
  x.fillStyle = vgrad(x, ct, cf, ['#d89e62', '#b97b45']); x.beginPath(); x.moveTo(-W * .02, cf); x.lineTo(W * .02, ct); x.lineTo(W * .98, ct); x.lineTo(W * 1.02, cf); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(110,66,34,.45)'; x.lineWidth = 1; for (let k = 1; k < 4; k++) { const yy = ct + (cf - ct) * k / 4; x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
  x.fillStyle = 'rgba(255,240,210,.35)'; x.fillRect(0, cf - 3, W, 3);
  x.fillStyle = vgrad(x, cf, cb, ['#8a5430', '#5e361c']); x.fillRect(0, cf, W, cb - cf);
  x.strokeStyle = 'rgba(40,20,10,.35)'; x.lineWidth = 1.2; for (let i = 1; i < 10; i++) { x.beginPath(); x.moveTo(W * i / 10, cf); x.lineTo(W * i / 10, cb); x.stroke(); }
  x.strokeStyle = 'rgba(255,220,170,.12)'; for (let i = 0; i < 10; i++) { x.beginPath(); x.moveTo(W * (i / 10 + .03), cf + 4); x.quadraticCurveTo(W * (i / 10 + .05), (cf + cb) / 2, W * (i / 10 + .035), cb - 4); x.stroke(); }
  x.fillStyle = vgrad(x, cf, cf + H * .008, ['#f2d27e', '#a8822f']); x.fillRect(0, cf, W, H * .008);
  x.strokeStyle = ink; x.lineWidth = 1.8; x.beginPath(); x.moveTo(0, ct); x.lineTo(W, ct); x.moveTo(0, cf); x.lineTo(W, cf); x.stroke();
  // l'étal du devant, vu d'en haut : la nappe vichy rouge en perspective, ses plis, l'ombre du comptoir
  const vp = (yy, xx) => W / 2 + (xx - W / 2) * (.82 + .18 * (yy - cb) / (H - cb));
  x.fillStyle = '#fbf5ea'; x.fillRect(0, cb, W, H - cb);
  const nv = 14, ys = []; for (let yy = cb, k = 0; yy < H + 30; k++) { ys.push(yy); yy += H * (.026 + k * .0016); }
  x.fillStyle = 'rgba(210,44,52,.36)';
  for (let k = 0; k < ys.length - 1; k += 2) x.fillRect(0, ys[k], W, ys[k + 1] - ys[k]);
  for (let i = -2; i < nv + 2; i += 2) { const xa = W * i / nv, xb = W * (i + 1) / nv; x.beginPath(); x.moveTo(vp(cb, xa), cb); x.lineTo(vp(cb, xb), cb); x.lineTo(vp(H, xb), H); x.lineTo(vp(H, xa), H); x.closePath(); x.fill(); }
  for (let i = 0; i < 6; i++) { const fx0 = W * (i / 5), gr = x.createLinearGradient(fx0 - W * .07, 0, fx0 + W * .07, 0); gr.addColorStop(0, 'rgba(90,20,20,0)'); gr.addColorStop(.5, 'rgba(90,20,20,.08)'); gr.addColorStop(1, 'rgba(90,20,20,0)'); x.fillStyle = gr; x.fillRect(fx0 - W * .07, cb, W * .14, H - cb); }
  x.fillStyle = vgrad(x, cb, cb + H * .04, ['rgba(30,14,8,.5)', 'rgba(30,14,8,0)']); x.fillRect(0, cb, W, H * .04);
  for (let i = 0; i < 4; i++) dsShadow(x, W * (.14 + i * .24), H * .937, W * .125, H * .016, .4);
  { const gl = x.createRadialGradient(cx, cy, R0 * .5, cx, cy, R0 * 1.9); gl.addColorStop(0, 'rgba(255,238,196,.55)'); gl.addColorStop(1, 'rgba(255,238,196,0)'); x.fillStyle = gl; x.fillRect(0, H * .12, W, H * .5); }
  // la balance (le corps fixe) : socle émaillé rouge, boîtier, cerclage laiton, cadran crème, graduations, la commande en rouge
  const by0 = cy + R0 * .62, by1 = cy + R0 * .72 + H * .095;
  dsShadow(x, cx, by1 - 2, W * .2, H * .018, .4);
  x.beginPath(); x.moveTo(cx - W * .11, by0); x.lineTo(cx + W * .11, by0); x.quadraticCurveTo(cx + W * .14, by1 - H * .03, cx + W * .16, by1); x.lineTo(cx - W * .16, by1); x.quadraticCurveTo(cx - W * .14, by1 - H * .03, cx - W * .11, by0); x.closePath();
  { const gr = x.createLinearGradient(cx - W * .16, 0, cx + W * .16, 0); gr.addColorStop(0, '#9a2219'); gr.addColorStop(.3, '#e2503f'); gr.addColorStop(.55, '#c93a2d'); gr.addColorStop(1, '#7e1a12'); x.fillStyle = gr; x.fill(); x.strokeStyle = ink; x.lineWidth = 2; x.stroke(); }
  rr(x, cx - W * .175, by1 - H * .012, W * .35, H * .016, 4, '#5a1a12', ink, 1.6);
  rr(x, cx - W * .085, by1 - H * .058, W * .17, H * .03, H * .015, '#f6ead0', ink, 1.6); dsText(x, 'SAINT-CÉRÉ', cx, by1 - H * .043, W * .028, '#9a2219', {sh: false});
  circ(x, cx + 2, cy + 4, R0 + W * .055, 'rgba(20,14,40,.25)');
  { const gr = x.createRadialGradient(cx - R0 * .5, cy - R0 * .6, R0 * .2, cx, cy, R0 * 1.25); gr.addColorStop(0, '#f06554'); gr.addColorStop(.6, '#c93a2d'); gr.addColorStop(1, '#7e1a12'); circ(x, cx, cy, R0 + W * .055, DS.ink); circ(x, cx, cy, R0 + W * .055 - 2, gr); }
  { const gr = x.createLinearGradient(cx - R0, cy - R0, cx + R0, cy + R0); gr.addColorStop(0, '#fff0b8'); gr.addColorStop(.35, '#e0b452'); gr.addColorStop(.7, '#a77a26'); gr.addColorStop(1, '#f0cf78'); circ(x, cx, cy, R0 + W * .028, DS.ink); circ(x, cx, cy, R0 + W * .028 - 1.5, gr); }
  { const gr = x.createRadialGradient(cx - R0 * .3, cy - R0 * .35, R0 * .1, cx, cy, R0); gr.addColorStop(0, '#fffdf6'); gr.addColorStop(1, '#efe4c6'); circ(x, cx, cy, R0 + 1.5, '#6a4a1a'); circ(x, cx, cy, R0, gr); }
  x.strokeStyle = 'rgba(120,90,40,.35)'; x.lineWidth = 1; x.beginPath(); x.arc(cx, cy, R0 * .97, 0, Math.PI * 2); x.stroke();
  const aT = ang(P.T); x.beginPath(); x.arc(cx, cy, R0 * .89, aT - .055, aT + .055); x.strokeStyle = 'rgba(214,30,52,.3)'; x.lineWidth = R0 * .16; x.stroke();
  for (let v = 0; v <= P.max; v += 50) { const a = ang(v), big = v % 250 === 0, r1 = R0 * (big ? .79 : .87); line(x, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * R0 * .95, cy + Math.sin(a) * R0 * .95, '#2a2620', big ? 2.6 : 1.1); if (v % 500 === 0) dsText(x, String(v / 1000).replace('.', ','), cx + Math.cos(a) * R0 * .64, cy + Math.sin(a) * R0 * .64, W * .045, '#2a2a3a', {sh: false}); }
  line(x, cx + Math.cos(aT) * R0 * .68, cy + Math.sin(aT) * R0 * .68, cx + Math.cos(aT) * R0 * .985, cy + Math.sin(aT) * R0 * .985, '#d61e34', 4.5);
  { const tx0 = cx + Math.cos(aT) * (R0 + W * .045), ty0 = cy + Math.sin(aT) * (R0 + W * .045); x.save(); x.translate(tx0, ty0); x.rotate(aT + Math.PI / 2); x.beginPath(); x.moveTo(0, -W * .016); x.lineTo(W * .016, W * .012); x.lineTo(-W * .016, W * .012); x.closePath(); x.fillStyle = '#ffd23f'; x.fill(); x.strokeStyle = ink; x.lineWidth = 1.4; x.stroke(); x.restore(); }
  dsText(x, 'kg', cx, cy + R0 * .38, W * .036, '#8a8170', {sh: false});
  dsGrain(x, W, H, .05); dsVignette(x, W, H, .28);
}
// une cagette : le fond sombre, les produits rangés dedans (avec leur ombre), les planches, l'ardoise à la craie
function blCrateSpr(k, cw, ch, W, g) {
  const o = ch * .3, many = BL_PROD[k][3] >= 3 ? 5 : BL_PROD[k][3] === 2 ? 3 : 2, s0 = Math.min(cw * .23, blSize(k, W) * .98), [nm] = BL_PROD[k];
  return dsSprite('blc:' + k + ':' + Math.round(cw) + ':' + Math.round(ch), cw, ch + o, g, x => {
    const ink = DS.ink;
    rr(x, cw * .04, o + ch * .1, cw * .92, ch * .4, 3, '#86552b');
    x.fillStyle = vgrad(x, o + ch * .1, o + ch * .5, ['rgba(0,0,0,.3)', 'rgba(0,0,0,0)']); x.fillRect(cw * .04, o + ch * .1, cw * .92, ch * .4);
    for (let row = 0; row < 2; row++) {
      const n = row ? many : Math.max(1, many - 1);
      for (let j = 0; j < n; j++) { const u = n === 1 ? 0 : j / (n - 1) - .5, px = cw / 2 + u * cw * (row ? .64 : .52), py = o + ch * (row ? .3 : .14);
        dsShadow(x, px, py + s0 * .75, s0 * .9, s0 * .25, .35); drawProd(x, k, px, py, s0 * (row ? 1 : .92)); }
      if (!row) { x.fillStyle = 'rgba(40,20,10,.12)'; x.fillRect(0, 0, cw, o + ch * .45); }
    }
    for (const [y0, y1] of [[.46, .7], [.73, 1]]) {
      x.fillStyle = vgrad(x, o + ch * y0, o + ch * y1, ['#e6b46e', '#c98d4a', '#b07636']); x.fillRect(cw * .02, o + ch * y0, cw * .96, ch * (y1 - y0));
      x.strokeStyle = 'rgba(120,70,30,.4)'; x.lineWidth = 1; x.beginPath(); x.moveTo(cw * .1, o + ch * (y0 + .06)); x.bezierCurveTo(cw * .4, o + ch * (y0 + .02), cw * .6, o + ch * (y0 + .12), cw * .9, o + ch * (y0 + .07)); x.stroke();
      x.fillStyle = 'rgba(255,240,200,.45)'; x.fillRect(cw * .02, o + ch * y0, cw * .96, 1.5);
    }
    for (const px of [0, cw * .9]) { x.fillStyle = vgrad(x, o + ch * .08, o + ch, ['#b37a3c', '#8a5528']); x.fillRect(px, o + ch * .08, cw * .1, ch * .92); x.fillStyle = 'rgba(255,240,200,.3)'; x.fillRect(px + 1, o + ch * .08, 1.5, ch * .92); }
    for (const px of [cw * .05, cw * .95]) for (const py of [.55, .85]) circ(x, px, o + ch * py, 1.6, '#4a3a2a');
    x.strokeStyle = ink; x.lineWidth = 1.8; x.beginPath(); x.moveTo(1, o + ch * .08); x.lineTo(1, o + ch - 1); x.lineTo(cw - 1, o + ch - 1); x.lineTo(cw - 1, o + ch * .08); x.stroke(); x.beginPath(); x.moveTo(cw * .1, o + ch * .46); x.lineTo(cw * .9, o + ch * .46); x.stroke();
    const lw = cw * .84, lh = ch * .26, lx = (cw - lw) / 2, ly = o + ch * .68;
    rr(x, lx, ly + 2, lw, lh, 3, 'rgba(0,0,0,.3)'); rr(x, lx, ly, lw, lh, 3, '#c9a06a', ink, 1.4); rr(x, lx + 2.5, ly + 2.5, lw - 5, lh - 5, 2, '#2c3430');
    x.fillStyle = 'rgba(255,255,255,.06)'; x.fillRect(lx + 4, ly + 4, lw * .4, lh * .3);
    dsText(x, nm, cw / 2, ly + lh * .54, Math.min(cw * .13, W * .03), 'rgba(246,242,228,.95)', {f: DS.hand, w: 400, mw: lw * .86, sh: false});
  }, {ow: 0, pad: 2});
}
function blCloud(g, i, w) { return dsSprite('blcloud' + i + ':' + Math.round(w), w, w * .42, g, x => { const r = mulberry(31 + i); x.fillStyle = 'rgba(255,255,255,.92)'; for (let k = 0; k < 6; k++) { x.beginPath(); x.arc(w * (.18 + k * .13), w * (.26 - Math.sin(k / 5 * Math.PI) * .1) + r() * w * .02, w * (.1 + Math.sin(k / 5 * Math.PI) * .07), 0, Math.PI * 2); x.fill(); } x.fillStyle = 'rgba(190,214,236,.55)'; x.fillRect(w * .1, w * .3, w * .8, w * .05); }); }
function balanceScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null, lastT = 0; const L = mkLoud(), BG = {}, bump = dsBump(), me = (q && q.n) || 'Reda';
  const crate = i => ({x: W * (.14 + i * .24), y: H * .875, w: W * .225, h: H * .125});
  const OK = () => ({x: W * .5, y: H * .7, w: W * .46, h: H * .065});
  const RM = () => ({x: W * .135, y: H * .7, w: W * .2, h: H * .06}), CL = () => ({x: W * .865, y: H * .7, w: W * .2, h: H * .06});   // « Retirer » (le dernier produit) et « Vider » (tout le plateau)
  const geo = () => { const cx = W / 2, cy = H * .43, R0 = W * .27; return {cx, cy, R0, py: cy - R0 - 20 + clamp01(S.needle / P.max) * 12}; };
  // où se pose le i-ème produit sur le plateau : 5 par rangée, les rangées s'empilent
  const slot = (i, f, py) => { const sz = blSize(f.k, W) * (BL_PROD[f.k][3] === 0 ? .8 : 1), row = Math.floor(i / 5), col = i % 5;
    return {x: W / 2 + ((col - 2) * .42 + f.x * .12 + (row % 2) * .2) * W * .26 * .5 * 1.9, ty: py - 4 - sz * (BL_PROD[f.k][3] === 0 ? 1.1 : .7) - row * W * .035, sz}; };
  function drop(i, t) {
    if (S.done || S.n >= 30) return;
    const w = P.wts[i][S.cnt[i]]; S.cnt[i]++; S.n++; S.tot += w;
    S.pile.push({k: P.ks[i], i, w, t, x: (Math.random() - .5) * .9, r: (Math.random() - .5) * .5});
    S.tap = {i, t};
    L.snd('scale', BL_PROD[P.ks[i]][3] < 2 ? .8 : 1.2); L.vib(BL_PROD[P.ks[i]][3] < 2 ? 18 : 8);
  }
  function takeBack(t, all) {                         // on remet dans la cagette : le dernier produit, ou tout le plateau
    if (S.done || !S.n) return;
    const py = geo().py;
    for (let m = all ? S.n : 1; m > 0 && S.pile.length; m--) { const idx = S.pile.length - 1, f = S.pile.pop(), p = slot(idx, f, py); S.gh.push({k: f.k, i: f.i, x: p.x, y: p.ty, sz: p.sz, t: t + (all ? (S.n - m) * .02 : 0)}); S.cnt[f.i]--; S.n--; S.tot -= f.w; }
    S.back = {t, all}; S.tap = null; L.snd('whoosh'); L.vib(12);
  }
  function finish(t) { if (S.done) return; S.done = t; S.dev = Math.abs(S.tot - P.T); const d = S.dev;
    ban.show(d === 0 ? 'PILE LE POIDS !' : d <= 10 ? 'Presque parfait !' : d <= 40 ? 'Pas mal !' : S.tot > P.T ? 'Trop lourd !' : 'Pas assez !', d <= 10 ? MGOLD : d <= 40 ? DS.good : DS.bad, `${S.tot} g pour ${P.T} g`, 1.8);
    L.snd(d <= 10 ? 'fanfare' : d <= 40 ? 'ding' : 'quizKo');
    if (d <= 10) { fx.burst(W / 2, H * .3, 34, {cols: ['#ffd84d', '#ffffff', '#7cf08a', '#ff7a8a', '#6fc3ff'], sp: 280, up: 120, life: 1.2, sz: 6}); fx.burst(W / 2, H * .3, 10, {kind: 'star', cols: ['#ffd84d', '#fff6b0'], sp: 200, life: 1, sz: 7}); }
    if (d <= 40) fx.burst(W * .13, H * .06, 6, {kind: 'heart', cols: ['#ff5a7a', '#ff8fa6'], sp: 70, grav: -60, life: 1.3, sz: 7, dir: -Math.PI / 2, spread: 1.4}); }
  const ang = v => Math.PI * .75 + clamp01(v / P.max) * Math.PI * 1.5;
  return {
    dur: BL_DUR + 1.8, hint: 'Touche les cagettes, « Retirer » ou « Vider » si c’est trop lourd, puis « C’est pesé ! »', bar: t => S.done ? 0 : 1 - t / BL_DUR, skin: 'ds',
    init(w, h) { W = w; H = h; P = balancePlan(cfg.seed); S = {cnt: [0, 0, 0, 0], n: 0, tot: 0, needle: 0, nv: 0, pile: [], done: 0, dev: 0, tap: null, gh: [], hov: null}; fx = mkFx2(); ban = dsBanner(); pops.length = 0; dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.done) return;
      for (let i = 0; i < 4; i++) { const c = crate(i); if (Math.abs(x - c.x) < c.w / 2 + 4 && Math.abs(y - c.y) < c.h / 2 + 12) { drop(i, t); return; } }
      for (const [b, all] of [[RM(), false], [CL(), true]]) if (Math.abs(x - b.x) < b.w / 2 + 4 && Math.abs(y - b.y) < b.h / 2 + 8) { takeBack(t, all); return; }
      const o = OK(); if (S.n && Math.abs(x - o.x) < o.w / 2 && Math.abs(y - o.y) < o.h / 2 + 8) finish(t);
    },
    move(x, y) { if (!this.mode) S.hov = {x, y}; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      // l'aiguille : un ressort amorti qui suit le poids (et qui tremble encore un peu)
      const goal = S.tot;
      for (let i = 0; i < 2; i++) { const h = dt / 2; S.nv += (60 * (goal - S.needle) - 4.6 * S.nv) * h; S.needle += S.nv * h; }
      S.needle = Math.max(-P.max * .02, Math.min(P.max * 1.04, S.needle));
      if (S.done && t - S.done > 1.7) this.over = true;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && !S.done) { const a = plan[S.n]; if (a && t >= a.t) drop(a.i, t); else if (!a && t >= (plan.end || 0)) finish(t); }
      if (!S.done && t >= BL_DUR) finish(t);
    },
    draw(g, t) {
      const dt = Math.max(0, Math.min(.1, t - lastT)); lastT = t;
      const {cx, cy, R0, py} = geo(), F = dsFonts() ? 1 : 0;
      // 1. le ciel, les nuages qui passent, puis la place, la halle, le comptoir et la balance (tout ce qui ne bouge pas, en cache)
      bgLayer(g, W, H, BG, 'sky', x => blPaintSky(x, W, H));
      for (let i = 0; i < 3; i++) { const cw = W * (.36 + i * .08), sp = 4 + i * 2.5; dsPut(g, blCloud(g, i, cw), ((t * sp + i * W * .55) % (W * 1.5)) - W * .35, H * (.15 + i * .028), {ax: 0, ay: 0, a: .9}); }
      bgLayer(g, W, H, BG, 'halle' + cfg.seed + F, x => blPaintHalle(x, W, H, P, cx, cy, R0, ang));
      // 2. la vie de la halle : les fanions qui flottent, les deux lampes qui se balancent, la poussière dans le soleil
      { const x0 = W * .075, x1 = W * .925, sag = H * .045, yb = H * .158, n = 15;
        g.strokeStyle = 'rgba(60,40,30,.7)'; g.lineWidth = 1.2; g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30; g.lineTo(lerp(x0, x1, u), yb + Math.sin(u * Math.PI) * sag); } g.stroke();
        for (let i = 0; i < n; i++) { const u = (i + .5) / n, px = lerp(x0, x1, u), pyb = yb + Math.sin(u * Math.PI) * sag, fl = Math.sin(t * 3 + i * .9) * .12, w2 = W * .022, hh = H * .03;
          g.save(); g.translate(px, pyb); g.rotate(fl); g.beginPath(); g.moveTo(-w2, 0); g.lineTo(w2, 0); g.lineTo(0, hh); g.closePath(); g.fillStyle = ['#e8463c', '#ffd23f', '#3f8ee8', '#33c46c', '#fff6e6'][i % 5]; g.fill(); g.strokeStyle = 'rgba(29,37,86,.5)'; g.lineWidth = 1; g.stroke(); g.restore(); } }
      for (const [lx, ph] of [[.2, 0], [.8, 1.7]]) { const sw = Math.sin(t * 1.1 + ph) * .05, ax = W * lx, ay = H * .13, Lc = H * .05;
        g.save(); g.translate(ax, ay); g.rotate(sw); line(g, 0, 0, 0, Lc, '#2a2020', 1.4);
        const gl = g.createRadialGradient(0, Lc + H * .016, 2, 0, Lc + H * .03, W * .16); gl.addColorStop(0, 'rgba(255,226,150,.42)'); gl.addColorStop(1, 'rgba(255,226,150,0)'); g.fillStyle = gl; g.beginPath(); g.arc(0, Lc + H * .03, W * .16, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.moveTo(-W * .035, Lc + H * .022); g.quadraticCurveTo(-W * .03, Lc, 0, Lc - 1); g.quadraticCurveTo(W * .03, Lc, W * .035, Lc + H * .022); g.closePath(); g.fillStyle = '#2f7d4f'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1.4; g.stroke();
        circ(g, 0, Lc + H * .022, W * .012, '#fff1b8'); g.restore(); }
      for (let i = 0; i < 14; i++) { const u = ((t * .03 + i * .071) % 1), px = W * (.56 + (i % 5) * .045) - u * W * .16 + Math.sin(t * .7 + i) * W * .01, pyy = H * (.14 + u * .46); g.globalAlpha = .55 * Math.sin(u * Math.PI); circ(g, px, pyy, 1 + (i % 3) * .5, '#fff8dc'); g.globalAlpha = 1; }
      // 3. la cliente et sa commande (bulle de BD)
      { const look = BL_LOOK[P.who], [who] = BL_WHO[P.who], d = S.dev;
        const mood = S.done ? (d <= 10 ? 'happy' : d <= 40 ? 'ok' : 'angry') : t < 1.5 ? 'talk' : t > BL_DUR - 4 && !this.mode ? 'wait' : 'idle';
        dsShadow(g, W * .135, H * .152, W * .14, H * .015, .35);
        dsBust(g, W * .135, H * .156, W * .068, look, t, mood);
        const pop = t < .35 ? easeOut(t / .35) : 1, pul = mood === 'wait' ? 1 + Math.max(0, Math.sin(t * 7)) * .025 : 1, bx = W * .27, by = H * .022, bw = W * .69, bh = H * .09;
        g.save(); g.translate(bx, by + bh / 2); g.scale(pop * pul, pop * pul); g.translate(-bx, -(by + bh / 2));
        dsBubble(g, bx, by, bw, bh, [W * .2, H * .095]);
        dsText(g, who, bx + bw / 2, by + bh * .28, W * .03, DS.ink2, {f: DS.body, w: 800, sh: false, mw: bw * .9});
        dsText(g, `« ${blKg(P.T)}, s’il vous plaît ! »`, bx + bw / 2, by + bh * .66, W * .05, DS.ink, {sh: false, mw: bw * .92});
        g.restore(); }
      // 4. toi (ta photo, comme une plaque de marchand) et le compteur de produits
      if (!window.__thumbClean) {
        dsPortrait(g, me, W * .105, H * .212, W * .048, {tag: this.mode ? me : 'TOI'});
        if (S.n) { const sc = bump(S.n, t); dsPill(g, W * .97, H * .205, H * .042, String(S.n), {a: 'right', s: sc, icon: (gg, x, y, s, c) => { gg.save(); gg.strokeStyle = c; gg.lineWidth = s * .14; gg.lineJoin = 'round'; gg.beginPath(); gg.moveTo(x - s * .45, y - s * .1); gg.lineTo(x - s * .32, y + s * .38); gg.lineTo(x + s * .32, y + s * .38); gg.lineTo(x + s * .45, y - s * .1); gg.closePath(); gg.stroke(); gg.beginPath(); gg.arc(x, y - s * .1, s * .32, Math.PI, 0); gg.stroke(); gg.restore(); }}); }
      }
      // 5. l'aiguille (avec son ombre sur le cadran), le capuchon, le reflet du verre
      { const an = ang(S.needle), c = Math.cos(an), s = Math.sin(an), nx = -s, ny = c, L1 = R0 * .86, L0 = R0 * .16;
        const needle = (ox, oy, col) => { g.beginPath(); g.moveTo(cx - c * L0 + nx * 3.2 + ox, cy - s * L0 + ny * 3.2 + oy); g.lineTo(cx + c * L1 + ox, cy + s * L1 + oy); g.lineTo(cx - c * L0 - nx * 3.2 + ox, cy - s * L0 - ny * 3.2 + oy); g.closePath(); g.fillStyle = col; g.fill(); };
        needle(2.5, 3.5, 'rgba(40,30,10,.22)'); needle(0, 0, '#1f2430');
        g.beginPath(); g.moveTo(cx + c * L1, cy + s * L1); g.lineTo(cx + c * L1 * .8 + nx * 2.6, cy + s * L1 * .8 + ny * 2.6); g.lineTo(cx + c * L1 * .8 - nx * 2.6, cy + s * L1 * .8 - ny * 2.6); g.closePath(); g.fillStyle = '#e0343f'; g.fill();
        const cap = g.createRadialGradient(cx - 3, cy - 3, 1, cx, cy, 10); cap.addColorStop(0, '#fff2b8'); cap.addColorStop(1, '#a7781f'); circ(g, cx, cy, 10, DS.ink); circ(g, cx, cy, 8.6, cap);
        g.save(); g.beginPath(); g.arc(cx, cy, R0, 0, Math.PI * 2); g.clip(); g.beginPath(); g.arc(cx - R0 * .25, cy - R0 * .3, R0 * 1.05, Math.PI * 1.05, Math.PI * 1.62); g.arc(cx - R0 * .1, cy - R0 * .1, R0 * .85, Math.PI * 1.62, Math.PI * 1.05, true); g.closePath(); g.fillStyle = 'rgba(255,255,255,.28)'; g.fill(); g.restore(); }
      // 6. le plateau en laiton (il descend avec le poids) et ce qui est posé dessus
      { const colT = cy - R0 - W * .05;
        g.fillStyle = vgrad(g, py, colT, ['#f0cf78', '#9a7024']); g.fillRect(cx - W * .022, py, W * .044, colT - py + 2); g.strokeStyle = DS.ink; g.lineWidth = 1.5; g.strokeRect(cx - W * .022, py, W * .044, colT - py + 2);
        dsShadow(g, cx, py + H * .02, W * .3, H * .016, .3);
        g.beginPath(); g.ellipse(cx, py + 2, W * .31, H * .03, 0, 0, Math.PI * 2); g.fillStyle = '#7d5a1c'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1.8; g.stroke();
        const pg = g.createLinearGradient(cx - W * .3, 0, cx + W * .3, 0); pg.addColorStop(0, '#c9962f'); pg.addColorStop(.35, '#fbe39a'); pg.addColorStop(.7, '#e0b452'); pg.addColorStop(1, '#a77a26');
        g.beginPath(); g.ellipse(cx, py - 1, W * .3, H * .025, 0, 0, Math.PI * 2); g.fillStyle = pg; g.fill();
        g.beginPath(); g.ellipse(cx, py, W * .25, H * .016, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(120,80,20,.22)'; g.fill();
        g.beginPath(); g.ellipse(cx - W * .08, py - H * .012, W * .1, H * .005, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.5)'; g.fill(); }
      S.pile.forEach((f, i) => {
        const p = slot(i, f, py), u = clamp01((t - f.t) / .3), heavy = BL_PROD[f.k][3] === 0, ci = f.i !== undefined ? f.i : Math.max(0, P.ks.indexOf(f.k)), c0 = crate(ci);
        let x = p.x, y = p.ty, sx = 1, sy = 1, rot = f.r * (heavy ? .2 : 1);
        if (u < 1) { const e = easeOut(u); x = lerp(c0.x, p.x, u); y = lerp(c0.y - c0.h * .45, p.ty, e) - Math.sin(u * Math.PI) * H * .14; rot *= u; sx = sy = .8 + .2 * u; }
        else { const k = (t - f.t - .3) / .16; if (k < 1) { sy = 1 - .2 * Math.sin(k * Math.PI); sx = 1 + .12 * Math.sin(k * Math.PI); } if (!f.lt) { f.lt = 1; fx.puff(p.x, p.ty + p.sz * .8, 4, 'rgba(255,248,230,.85)', p.sz * .25); } }
        if (u >= 1 && i < 5) dsShadow(g, x, p.ty + p.sz * .82, p.sz * .9, p.sz * .22, .28);
        dsPut(g, blProdSpr(f.k, p.sz, g), x, y + p.sz * .3 * (1 - sy), {ay: BL_PAY, r: rot, sx, sy});
      });
      // ce qu'on retire repart dans sa cagette
      for (let j = S.gh.length - 1; j >= 0; j--) { const h = S.gh[j], u = (t - h.t) / .38; if (u >= 1) { S.gh.splice(j, 1); continue; } if (u < 0) continue; const c0 = crate(h.i !== undefined ? h.i : 0), e = easeIO(u);
        dsPut(g, blProdSpr(h.k, h.sz, g), lerp(h.x, c0.x, e), lerp(h.y, c0.y - c0.h * .35, e) - Math.sin(u * Math.PI) * H * .08, {ay: BL_PAY, s: 1 - u * .35, a: 1 - Math.max(0, u - .7) / .3, r: u * 2}); }
      // 7. les cagettes (la touchée s'enfonce et rebondit)
      for (let i = 0; i < 4; i++) { const c = crate(i), k = S.tap && S.tap.i === i ? (t - S.tap.t) / .22 : 1, sq = k < 1 ? Math.sin(k * Math.PI) : 0, hv = !this.mode && S.hov && dsIn(c, S.hov.x, S.hov.y) && !S.done ? 1 : 0;
        dsPut(g, blCrateSpr(P.ks[i], c.w, c.h, W, g), c.x, c.y + c.h / 2, {ax: .5, ay: 1, sx: 1 + sq * .05, sy: 1 - sq * .08 + hv * .015}); }
      // 8. les boutons, ou le ticket de pesée une fois que c'est pesé
      if (!S.done) {
        const hv = b => !this.mode && S.hov && dsIn(b, S.hov.x, S.hov.y), on = S.n > 0;
        for (const [b, lab, all, ico] of [[RM(), 'Retirer', false, DS_ICO.undo], [CL(), 'Vider', true, DS_ICO.empty]]) dsButton(g, b, lab, {kind: 'sec', on, down: S.back && S.back.all === all && t - S.back.t < .15, hover: hv(b), icon: ico, size: W * .039});
        dsButton(g, OK(), 'C’est pesé !', {kind: 'main', on, hover: hv(OK()), icon: DS_ICO.check, size: W * .055, shine: t});
      } else {
        const u = clamp01((t - S.done) / .4), e = 1 - Math.pow(1 - u, 3) * Math.cos(u * 3.5), tw = W * .7, th = H * .1, tyy = lerp(H * .8, H * .695, e), d = S.dev;
        g.save(); g.translate(W / 2, tyy); g.rotate(-.025);
        g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(-tw / 2 + 3, -th / 2 + 5, tw, th);
        g.beginPath(); const zz = 9, zw = tw / zz; g.moveTo(-tw / 2, -th / 2); for (let i = 0; i < zz; i++) { g.lineTo(-tw / 2 + zw * (i + .5), -th / 2 + 4); g.lineTo(-tw / 2 + zw * (i + 1), -th / 2); } g.lineTo(tw / 2, th / 2); for (let i = zz - 1; i >= 0; i--) { g.lineTo(-tw / 2 + zw * (i + .5), th / 2 - 4); g.lineTo(-tw / 2 + zw * i, th / 2); } g.closePath();
        g.fillStyle = '#fffdf3'; g.fill(); g.strokeStyle = DS.ink; g.lineWidth = 1.8; g.stroke();
        dsText(g, `${blGrams(S.tot)} g`, 0, -th * .1, W * .08, d <= 10 ? '#c9871a' : d <= 40 ? '#1f8a45' : '#c0392b', {sh: 'rgba(0,0,0,.12)'});
        dsText(g, `commande ${blKg(P.T)} · écart ${blGrams(d)} g`, 0, th * .3, W * .033, DS.ink2, {f: DS.body, w: 800, sh: false, mw: tw * .9});
        if (d <= 10 && u >= 1) { const sk = Math.min(1, (t - S.done - .4) / .2), ss = 1.6 - .6 * easeOut(sk); g.save(); g.translate(tw * .34, -th * .15); g.rotate(-.3); g.scale(ss, ss); g.globalAlpha = Math.min(1, sk * 1.5) * .9; g.strokeStyle = '#d61e34'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, W * .07, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(0, 0, W * .058, 0, Math.PI * 2); g.stroke(); dsText(g, d === 0 ? 'PILE !' : 'TOP !', 0, 1, W * .035, '#d61e34', {sh: false}); g.restore(); }
        g.restore();
      }
      fx.draw(g); ban.draw(g, W, H * .175, dt, W * .078); drawPops(g, dt);
    },
    value: t => { const d = Math.min(9999, Math.abs(S.tot - P.T)); return d * 100 + Math.min(99, Math.round(((S.done || t) || 0) * BL_TS)); }, live: () => S.n,
    scoreTxt: () => S.done ? `${ic('scales')} ${S.tot} g` : `${ic('scales')} ? g`, endTxt: v => Math.floor(v / 100) === 0 ? 'Pile le poids demandé !' : `à ${Math.floor(v / 100)} g de la commande`,
    snap: t => [t, S.tot, S.n, S.done, ...S.cnt, ...S.pile.slice(-8).map(f => P.ks.indexOf(f.k))],
    apply(a) {
      const [, tot, n, done, c0, c1, c2, c3, ...ks] = a;
      if (n < S.n) S.pile.length = Math.max(0, n);         // le joueur a retiré des produits
      if (n > S.n) { for (let i = S.n; i < n; i++) { const k = P.ks[ks[Math.max(0, ks.length - (n - i))]] || P.ks[0]; S.pile.push({k, t: a[0], x: (Math.random() - .5) * .9, r: (Math.random() - .5) * .5}); } }
      if (done && !S.done) { S.done = done; S.dev = Math.abs(tot - P.T); ban.show(S.dev <= 10 ? 'Presque parfait !' : `${tot} g`, S.dev <= 10 ? MGOLD : '#fff', `pour ${P.T} g`, 1.4); }
      S.tot = tot; S.n = n; S.cnt = [c0, c1, c2, c3];
    },
    ai(v, salt = 1) {                                          // un bot : il trouve une combinaison qui fait exactement son poids final
      const dev = Math.floor(v / 100), r = seedR(cfg, 191 + salt), ord = [0, 1, 2, 3].sort((a, b) => P.mean[b] - P.mean[a]);
      const pre = ord.map(i => { const s = [0]; P.wts[i].forEach(x => s.push(s[s.length - 1] + x)); return s; });
      let best = null;
      for (const tgt of [P.T - dev, P.T + dev]) for (let a = 0; a <= 4; a++) for (let b = 0; b <= 14; b++) for (let c = 0; c <= 26; c++) {
        const rest = tgt - pre[0][a] - pre[1][b] - pre[2][c]; if (rest < 0) break;
        let d = 0; while (d < 40 && pre[3][d] < rest) d++;
        const gap = Math.abs(pre[3][d] - rest), n = a + b + c + d;
        if (n <= 30 && (!best || gap < best.gap || (gap === best.gap && n < best.n))) best = {c: [a, b, c, d], n, gap};
      }
      const seq = []; if (best) best.c.forEach((n, j) => { for (let k = 0; k < n; k++) seq.push(ord[j]); });
      const tEnd = Math.min(BL_DUR - .3, (v % 100) / BL_TS || 9), gap = seq.length ? Math.min(.9, (tEnd - 1.2) / seq.length) : 1;
      plan = seq.map((i, k) => ({i, t: 1.2 + k * gap + r() * gap * .3})); plan.end = tEnd;
    },
  };
}
PLACE_GAMES.balance = {
  name: 'La balance', rule: 'Une cliente de la halle passe commande : « 1,25 kg, s’il vous plaît ! ». Touche les cagettes de produits du Lot pour remplir le plateau, en surveillant l’aiguille (elle bouge encore un peu après chaque produit). Trop lourd ? « Retirer » enlève le dernier produit, « Vider » remet tout dans les cagettes. Quand tu penses avoir pile le poids : « C’est pesé ! ». Le poids demandé et les produits changent à chaque partie.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 999999)), key: v => -v,
  fmt: v => (Math.floor(v / 100) === 0 ? 'Pile !' : 'à ' + Math.floor(v / 100) + ' g'), sub: v => 'en ' + nf((v % 100) / BL_TS, 1) + ' s',
  bot: c => {                                          // le bot pèse vraiment, mais lit l'aiguille avec un peu d'erreur
    const P = balancePlan(c.seed), cnt = [0, 0, 0, 0], ord = [0, 1, 2, 3].sort((a, b) => P.mean[b] - P.mean[a]); let tot = 0, n = 0, t = 1.4;
    const eye = () => (R() - .5) * Math.max(80, P.T * .09);
    ord.forEach((i, j) => {                            // sans dépasser avec les gros produits, puis au plus près avec les tout petits
      const fill = j === 3 ? .5 : 1.02;
      while (n < 30 && cnt[i] < 40 && tot + eye() + P.mean[i] * fill < P.T) { tot += P.wts[i][cnt[i]++]; n++; t += .45 + R() * .25; }
      t += .3;
    });
    return Math.min(9999, Math.abs(tot - P.T)) * 100 + Math.min(99, Math.round(Math.min(BL_DUR, t + .8) * BL_TS));
  },
  sim: (v, c, t) => { const end = ((v % 100) / BL_TS) * 1000; return t >= end ? {fin: v} : {v: 0}; }, dur: v => ((v % 100) / BL_TS) * 1000 + 300,
  viz: (s, c) => s.fin !== undefined ? `<span class="mv-tag">${ic('scales')} ${Math.floor(s.fin / 100)} g</span>` : s.wait ? '<span class="mv-txt dim">…</span>' : `<span class="mv-txt">${ic('scales')} pèse…</span>`,
  scene: balanceScene,
};
