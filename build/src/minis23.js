// ================================================================ PLACE DU MERCADIAL : « Le chamboule-tout de la fête »
// Le stand de la fête de Saint-Céré : une pyramide de boîtes de conserve sur la planche, 3 balles par manche. Glisse vers le haut
// pour lancer : plus le geste est long, plus la balle monte ; l'angle vise à gauche ou à droite. Une boîte touchée part, celles
// qu'elle portait tombent avec. Toute la pyramide d'une seule balle : « Chamboulé ! » (+30), et le forain la remonte.
// 5 manches : 6 boîtes, 10, 10 plus loin avec des boîtes lestées (il faut les toucher bien au centre), 10 sur une planche qui
// bouge, puis la grande pyramide de 15. Chaque boîte : 10 points.
const CB_R = 5, CB_B = 3, CB_IN = 3, CB_AIM = 4.5, CB_FLY = .45, CB_SET = 1.05, CB_REB = .9;
const CB_ROUNDS = [{rows: 3, s: 1.08, txt: 'Vise le bas : tout ce qui est au-dessus tombe !'}, {rows: 4, s: 1, txt: '10 boîtes cette fois'}, {rows: 4, s: .86, lest: 1, txt: 'Plus loin… et deux boîtes lestées'}, {rows: 4, s: .86, mv: 1, txt: 'La planche bouge !'}, {rows: 5, s: .8, txt: 'La grande pyramide : 15 boîtes'}];
const CB_NC = CB_ROUNDS.map(R0 => R0.rows * (R0.rows + 1) / 2);
const CB_END = CB_R * (CB_IN + CB_B * (CB_AIM + CB_FLY + CB_SET + CB_REB)) + 1;
const CB_COL = [['#e8453c', '#ffd34a'], ['#2f6fd6', '#ffffff'], ['#2fa35a', '#ffe9b0'], ['#f08a24', '#2a2946'], ['#8a4fd8', '#ffd34a']];
function cbCans(R0) {                                           // les boîtes de la pyramide, rangée du bas d'abord : {row, i, sup: [deux boîtes dessous]}
  const out = [], idx = {};
  for (let r = 0; r < R0.rows; r++) for (let i = 0; i < R0.rows - r; i++) { idx[r + ':' + i] = out.length; out.push({row: r, i, n: R0.rows - r, heavy: !!R0.lest && r === 0 && (i === 1 || i === 2)}); }
  for (const c of out) c.sup = c.row ? [idx[(c.row - 1) + ':' + c.i], idx[(c.row - 1) + ':' + (c.i + 1)]] : [];
  return out;
}
// ce que fait un bot pour v pile : balle après balle, combien de boîtes il fait tomber (une pyramide entière d'un coup : +30)
function cbBotPlan(v, rnd) {
  const U = Math.round(v / 10), memo = new Map();
  const f = (i, m, need) => {                                   // i : la balle (0..14), m : boîtes debout, need : points restants (en dizaines)
    if (i === CB_R * CB_B) return need === 0 ? [] : null;
    const r = Math.floor(i / CB_B), N = CB_NC[r]; if (i % CB_B === 0) m = N;
    const key = i * 4096 + m * 256 + need; if (memo.has(key)) return memo.get(key);
    let res = null; const ks = [...Array(m + 1).keys()].sort(() => rnd() - .5);
    for (const k of ks) { const p = k + (k === m && m === N ? 3 : 0); if (p > need) continue; const sub = f(i + 1, m - k === 0 ? N : m - k, need - p); if (sub) { res = [k, ...sub]; break; } }
    memo.set(key, res); return res;
  };
  return f(0, CB_NC[0], U) || Array(CB_R * CB_B).fill(0);
}
function cbOk(v) { v = Math.round(mgNum(v, 0, 2000, 0) / 10) * 10; let best = 0; for (let x = v; x >= 0; x -= 10) { if (cbBotPlan(x, () => .5).some(k => k > 0) || x === 0) { best = x; break; } } return best; }
function chambouleScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, CANS = null; const L = mkLoud(), BG = {}, me = (q && q.n) || 'Reda', ink = DS.ink;
  const PH = ['in', 'aim', 'fly', 'set', 'reb', 'end'];
  const R0 = () => CB_ROUNDS[Math.min(CB_R - 1, S.r)], PY = () => H * .585;
  const geo = () => { const cw = W * .1 * R0().s, ch = cw * 1.32; return {cw, ch, pyr: R0().rows * ch}; };
  const offX = t => R0().mv ? Math.sin((t - S.rT) * 1.7) * W * .17 : 0;
  const canXY = (c, t) => { const {cw, ch} = geo(); return [W / 2 + offX(t) + (c.i - (c.n - 1) / 2) * cw * 1.04, PY() - c.row * ch]; };   // centre bas de la boîte
  const pOf = hy => { const {pyr} = geo(); return .22 + (hy / pyr + .08) / 1.5 * .62; };                                                // la force qui touche à la hauteur hy
  const hyOf = p => { const {pyr} = geo(); return ((p - .22) / .62 * 1.5 - .08) * pyr; };
  function newRound(r, t) { S.r = r; S.b = 0; S.rT = t; S.ph = 'in'; S.t0 = t; CANS = cbCans(CB_ROUNDS[r]); S.up = CANS.map(() => 1); S.fall = CANS.map(() => null); S.full = true; S.mark = null;
  }
  function rebuild(t) { S.up = CANS.map(() => 1); S.fall = CANS.map(() => null); S.full = true; S.ph = 'reb'; S.t0 = t; if (!this_.mode) { L.snd('swish'); ban.show('Le forain remonte la pyramide', '#ffe9b0', null, .9); } }
  function knock(t, list, ix) {                                 // ces boîtes tombent (et celles qu'elles portaient, en cascade)
    const down = new Set(list), dirOf = {}; list.forEach(j => { dirOf[j] = Math.sign(canXY(CANS[j], t)[0] - ix) || 1; });
    let ch = true; while (ch) { ch = false; CANS.forEach((c, j) => { if (!S.up[j] || down.has(j) || !c.row) return; const gone = c.sup.filter(s => !S.up[s] || down.has(s)); if (gone.length) { down.add(j); dirOf[j] = gone.length === 2 ? (j % 2 ? 1 : -1) : (gone[0] === c.sup[0] ? -1 : 1); ch = true; } }); }
    const minRow = Math.min(...[...down].map(j => CANS[j].row));
    for (const j of down) { const c = CANS[j], [x] = canXY(c, t); S.up[j] = 0; S.fall[j] = {t: t + (list.includes(j) ? 0 : .07 + (c.row - minRow) * .09), dir: dirOf[j], x0: x, vx: list.includes(j) ? (x - ix) / geo().cw * .8 + dirOf[j] * .4 : dirOf[j] * (.5 + (j % 3) * .15), sp: (j % 2 ? 1 : -1) * (3 + j % 4)}; }
    return down.size;
  }
  function resolve(t) {                                         // la balle arrive sur la planche
    const th = S.th, {cw, ch} = geo(), br = cw * .34, ai = this_.mode === 'ai' && plan;
    let res = 'cote', n = 0;
    if (ai) { const list = th.list || []; if (list.length) n = knock(t, list, th.x); res = list.length ? 'hit' : 'cote'; }
    else if (th.y > PY() + br * .3) res = 'court';
    else {
      const hit = CANS.map((c, j) => j).filter(j => { if (!S.up[j]) return false; const [x, yb] = canXY(CANS[j], t), nx = Math.max(x - cw / 2, Math.min(x + cw / 2, th.x)), ny = Math.max(yb - ch, Math.min(yb, th.y)); return Math.hypot(th.x - nx, th.y - ny) < br; });
      if (!hit.length) res = th.y < PY() - geo().pyr ? 'haut' : 'cote';
      else {
        const list = []; let tong = false;
        for (const j of hit) { const c = CANS[j], [x] = canXY(c, t), off = th.x - x; if (c.heavy && Math.abs(off) > cw * .2) { tong = true; continue; } list.push(j);
          if (Math.abs(off) > cw * .26) { const nb = CANS.findIndex(d => d.row === c.row && d.i === c.i + (off < 0 ? 1 : -1)); if (nb >= 0 && S.up[nb] && !CANS[nb].heavy && !list.includes(nb)) list.push(nb); } }
        if (list.length) { n = knock(t, list, th.x); res = 'hit'; } else res = tong ? 'tong' : 'cote';
      }
    }
    const strike = n > 0 && S.full && S.up.every(u => !u);
    S.down += n; S.pts += n * 10 + (strike ? 30 : 0); if (strike) S.strikes++; if (n) S.full = false;
    S.mark = res === 'hit' ? null : {x: th.x, y: Math.min(th.y, PY() + br)};
    S.ph = 'set'; S.t0 = t; S.res = res; this_.urgent = true;
    if (this_.mode) return;
    if (strike) { L.snd('fanfare'); L.vib([30, 40, 60]); ban.show('CHAMBOULÉ !', DS.gold, `toute la pyramide d’un coup · +${n * 10 + 30}`, 1.4); fx.burst(W / 2, PY() - geo().pyr / 2, 30, {kind: 'confetti', cols: [DS.gold, '#fff', '#e8453c', '#2f6fd6'], sp: 300, up: 180, life: 1.2}); }
    else if (n) { L.snd('thump'); L.vib(20); ban.show(n > 1 ? `${n} boîtes !` : '1 boîte !', '#ffe9b0', `+${n * 10}`, 1); }
    else { L.snd(res === 'tong' ? 'boing' : 'ooh'); ban.show(res === 'court' ? 'Trop court !' : res === 'haut' ? 'Trop haut !' : res === 'tong' ? 'Tong ! Boîte lestée…' : 'À côté !', '#ffb347', res === 'tong' ? 'il faut la toucher bien au centre' : null, 1); }
  }
  function aiList(k, rk) {                                      // les k boîtes qu'un bot fait tomber : celles du dessus (rien ne repose sur elles)
    const list = []; for (let m = 0; m < k; m++) { const free = CANS.map((c, j) => j).filter(j => S.up[j] && !list.includes(j) && !CANS.some((d, jj) => S.up[jj] && !list.includes(jj) && d.sup.includes(j))); list.push(free[Math.floor(rk * 997 * (m + 1)) % free.length]); }
    return list;
  }
  function throwBall(t, x, y, p, rk, list) { S.th = {x, y, p, t, rk, list}; S.ph = 'fly'; S.t0 = t; if (!this_.mode) { L.snd('whoosh'); L.vib(12); } }
  // ---- le dessin
  function paintBg(g) {
    g.fillStyle = vgrad(g, 0, H, ['#191640', '#2b2361', '#3a2a5e']); g.fillRect(0, 0, W, H);
    const r = mulberry(4); for (let i = 0; i < 40; i++) circ(g, r() * W, r() * H * .2, r() * 1.4 + .4, `rgba(255,255,255,${.3 + r() * .5})`);
    // le fond du stand : rideau de velours, plis
    const c0 = H * .16, c1 = H * .78; for (let i = 0; i < 14; i++) { const x0 = W * (.04 + i * .0657), gr = g.createLinearGradient(x0, 0, x0 + W * .0657, 0); gr.addColorStop(0, '#5e0f1c'); gr.addColorStop(.5, '#9b2232'); gr.addColorStop(1, '#5e0f1c'); g.fillStyle = gr; g.fillRect(x0, c0, W * .066, c1 - c0); }
    g.fillStyle = vgrad(g, c0, c0 + H * .05, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); g.fillRect(W * .04, c0, W * .92, H * .05);
    // les lots : nounours à gauche, la pinte en peluche (avec sa bouille) à droite
    const bear = (x, y, s, col) => { for (const [dx, dy, rr2] of [[-.38, -.95, .2], [.38, -.95, .2]]) { circ(g, x + dx * s, y + dy * s, rr2 * s + 1.5, ink); circ(g, x + dx * s, y + dy * s, rr2 * s, col); }
      circ(g, x, y - .2 * s, .55 * s + 1.5, ink); circ(g, x, y - .2 * s, .55 * s, col); circ(g, x, y - .75 * s, .45 * s + 1.5, ink); circ(g, x, y - .75 * s, .45 * s, col); circ(g, x, y - .62 * s, .17 * s, '#f5dcc0'); circ(g, x, y - .67 * s, .06 * s, ink); circ(g, x - .16 * s, y - .84 * s, .05 * s, ink); circ(g, x + .16 * s, y - .84 * s, .05 * s, ink); };
    bear(W * .12, H * .3, W * .07, '#b07a4a'); bear(W * .12, H * .44, W * .06, '#e89ab8'); line(g, W * .12, c0, W * .12, H * .22, '#d9b25a', 1.5);
    const mx = W * .88, my = H * .4, ms = W * .07; rr(g, mx - ms * .62, my - ms * 1.5, ms * 1.24, ms * 1.5, ms * .25, '#ffc94a', ink, 2); rr(g, mx + ms * .55, my - ms * 1.15, ms * .4, ms * .8, ms * .2, null, ink, 3);
    for (const [dx, rr2] of [[-.4, .3], [0, .36], [.4, .3]]) { circ(g, mx + dx * ms, my - ms * 1.5, rr2 * ms + 1.5, ink); } for (const [dx, rr2] of [[-.4, .3], [0, .36], [.4, .3]]) circ(g, mx + dx * ms, my - ms * 1.5, rr2 * ms, '#fffaf0');
    circ(g, mx - ms * .22, my - ms * .85, ms * .07, ink); circ(g, mx + ms * .22, my - ms * .85, ms * .07, ink); g.beginPath(); g.arc(mx, my - ms * .7, ms * .16, .2, Math.PI - .2); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    line(g, mx, c0, mx, my - ms * 1.85, '#d9b25a', 1.5);
    // les montants du stand, l'auvent rayé et ses festons, les ampoules, l'enseigne
    for (const x of [W * .02, W * .98]) { rr(g, x - W * .03, H * .1, W * .06, H * .9, 3, '#8a5a2e', ink, 2); line(g, x - W * .012, H * .12, x - W * .012, H, 'rgba(255,255,255,.18)', 2); }
    const aw0 = H * .085, aw1 = H * .15, n = 10; for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#fff6e6' : '#e0453c'; g.beginPath(); g.moveTo(i * W / n, aw0); g.lineTo((i + 1) * W / n, aw0); g.lineTo((i + 1) * W / n, aw1); g.lineTo(i * W / n, aw1); g.fill(); }
    g.beginPath(); g.moveTo(0, aw1); for (let i = 0; i < n; i++) g.arc((i + .5) * W / n, aw1, W / n / 2, Math.PI, 0, true); g.lineTo(W, aw0); g.lineTo(0, aw0); g.closePath(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke();
    for (let i = 0; i < n; i++) { g.beginPath(); g.arc((i + .5) * W / n, aw1, W / n / 2, 0, Math.PI); g.fillStyle = i % 2 ? '#fff6e6' : '#e0453c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); }
    rr(g, W * .1, H * .01, W * .8, H * .07, 12, '#2a2946', '#d9b25a', 3);
    dsText(g, 'CHAMBOULE-TOUT', W / 2, H * .047, W * .075, DS.gold, {out: ink, ow: W * .012});
    rr(g, W * .78, H * .5, W * .17, H * .065, 6, '#f7ecd7', ink, 2); dsText(g, '3 balles', W * .865, H * .518, W * .032, ink, {f: DS.body, w: 900, sh: false}); dsText(g, '2 €', W * .865, H * .547, W * .04, '#c8323e', {sh: false});
  }
  function bulbs(g, t) { const n = 14; for (let i = 0; i < n; i++) { const x = W * (.02 + i * .96 / (n - 1)), y = H * .088, on = Math.sin(t * 5 + i * 1.3) > -.3; const gl = g.createRadialGradient(x, y, 0, x, y, W * .03); gl.addColorStop(0, on ? 'rgba(255,220,120,.55)' : 'rgba(255,220,120,.1)'); gl.addColorStop(1, 'rgba(255,220,120,0)'); g.fillStyle = gl; g.fillRect(x - W * .03, y - W * .03, W * .06, W * .06); circ(g, x, y, W * .011 + 1, ink); circ(g, x, y, W * .011, on ? (i % 3 ? '#ffe58a' : '#fff3c9') : '#8a7a4a'); } }
  function can(g, x, yb, cw, ch, j, c) {                        // une boîte de conserve (x : centre, yb : bas)
    const [b, l] = c.heavy ? ['#3b4250', '#9aa3b2'] : CB_COL[(c.row * 3 + c.i) % CB_COL.length], lw = Math.max(1.5, cw * .04);
    rr(g, x - cw / 2, yb - ch, cw, ch, cw * .1, b, ink, lw);
    const gr = g.createLinearGradient(x - cw / 2, 0, x + cw / 2, 0); gr.addColorStop(0, 'rgba(0,0,0,.25)'); gr.addColorStop(.3, 'rgba(255,255,255,.28)'); gr.addColorStop(.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)');
    g.fillStyle = gr; g.fillRect(x - cw / 2 + lw / 2, yb - ch + lw / 2, cw - lw, ch - lw);
    g.fillStyle = l; g.fillRect(x - cw / 2 + lw / 2, yb - ch * .66, cw - lw, ch * .3);
    if (c.heavy) dsText(g, 'LEST', x, yb - ch * .51, cw * .26, '#1c1b3a', {f: DS.body, w: 900, sh: false}); else { g.save(); g.translate(x, yb - ch * .51); g.fillStyle = b; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr2 = k % 2 ? cw * .07 : cw * .15; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); } g.closePath(); g.fill(); g.restore(); }
    ell(g, x, yb - ch, cw / 2, ch * .09, '#d7dbe2'); g.beginPath(); g.ellipse(x, yb - ch, cw / 2, ch * .09, 0, 0, Math.PI * 2); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); ell(g, x, yb - ch, cw * .36, ch * .055, '#b9bec8');
    line(g, x - cw / 2 + lw, yb - ch * .08, x + cw / 2 - lw, yb - ch * .08, 'rgba(0,0,0,.25)', 1);
  }
  function ball(g, x, y, r, t) { dsShadow(g, x, y + r * .9, r * .9, r * .25, .25); circ(g, x, y, r + 1.6, ink); circ(g, x, y, r, '#f4efe2'); g.save(); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.clip(); g.strokeStyle = '#c8323e'; g.lineWidth = Math.max(1, r * .12); g.setLineDash([r * .18, r * .14]); g.beginPath(); g.arc(x - r * .9, y, r * .8, -1.1, 1.1); g.stroke(); g.beginPath(); g.arc(x + r * .9, y, r * .8, Math.PI - 1.1, Math.PI + 1.1); g.stroke(); g.setLineDash([]); g.restore(); circ(g, x - r * .35, y - r * .4, r * .22, 'rgba(255,255,255,.6)'); }
  const rest = () => [W / 2, H * .87];
  function introCards(g, t, e) {                                // l'annonce de la manche, en images
    const R1 = R0(), pk = e < .28 ? .55 + .55 * easeOut(e / .28) : 1.1 - .1 * clamp01((e - .28) / .15), pw = W * .9, ph = H * .36;
    const cards = [['pyr', `${CB_NC[S.r]} boîtes`], R1.lest ? ['lest', 'lestée : vise le centre'] : R1.mv ? ['plank', 'elle bouge !'] : ['balls', '3 balles'], ['strike', 'tout d’un coup : +30']];
    g.save(); g.translate(W / 2, H * .42); g.scale(pk, pk); dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
    dsText(g, `MANCHE ${S.r + 1}/${CB_R}`, 0, -ph * .38, W * .085, DS.gold, {out: ink, ow: W * .016, sh: 'rgba(20,14,50,.45)'});
    dsText(g, R1.txt, 0, -ph * .22, W * .045, ink, {f: DS.body, w: 900, sh: false, mw: pw * .9});
    const cw = pw * .3, ch = ph * .5, cy = ph * .13;
    cards.forEach(([k, cap], i) => { const cx = (i - 1) * (cw + W * .02), pop = clamp01((e - .25 - i * .18) / .25); if (pop <= 0) return; const sk = pop < 1 ? easeOut(pop) : 1;
      g.save(); g.translate(cx, cy); g.scale(sk, sk); rr(g, -cw / 2, -ch / 2, cw, ch, 14, k === 'lest' || k === 'plank' ? '#fff1dc' : '#eef3ff', k === 'lest' || k === 'plank' ? '#f08a24' : '#2f6fd6', 3);
      const s0 = cw * .2, by = ch * .12;
      if (k === 'pyr') { for (let r = 0; r < 3; r++) for (let j = 0; j < 3 - r; j++) can(g, (j - (2 - r) / 2) * s0 * 1.05, by - r * s0 * 1.3, s0, s0 * 1.3, 0, {row: r, i: j}); }
      else if (k === 'lest') can(g, 0, by + s0 * .3, s0 * 1.6, s0 * 2.1, 0, {row: 0, i: 1, heavy: true});
      else if (k === 'plank') { rr(g, -cw * .38, by, cw * .76, s0 * .35, 3, '#a0683a', ink, 2); for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(sd * cw * .44, by - s0 * .9); g.lineTo(sd * cw * .3, by - s0 * 1.25); g.lineTo(sd * cw * .3, by - s0 * .55); g.closePath(); g.fillStyle = '#f08a24'; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); } can(g, 0, by, s0, s0 * 1.3, 0, {row: 0, i: 0}); }
      else if (k === 'balls') for (let j = 0; j < 3; j++) ball(g, (j - 1) * s0 * 1.15, by - s0 * .5, s0 * .5, t);
      else { for (let j = 0; j < 3; j++) { g.save(); g.translate((j - 1) * s0 * .9, by - s0 * (.8 + (j % 2) * .4)); g.rotate((j - 1) * .7); can(g, 0, s0 * .65, s0 * .8, s0 * 1.05, 0, {row: 1, i: j}); g.restore(); } dsText(g, '+30', 0, by + s0 * .25, s0 * .7, DS.gold, {out: ink, ow: 3}); }
      dsText(g, cap, 0, ch * .37, Math.min(W * .034, cw * .14), ink, {f: DS.body, w: 900, sh: false, mw: cw * .92}); g.restore(); });
    g.restore();
  }
  return {
    dur: CB_END, skin: 'ds', hint: 'Glisse vers le haut pour lancer : long = haut, l’angle vise',
    bar: t => S && S.ph === 'aim' ? Math.max(0, 1 - (t - S.t0) / CB_AIM) : 1,
    init(w, h) { W = w; H = h; this_ = this; S = {r: 0, b: 0, ph: 'in', t0: 0, rT: 0, pts: 0, down: 0, strikes: 0, th: null, fd: null, mark: null, res: ''}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; newRound(0, 0); rivals = mpRivals(this, q, chambouleScene, cfg, W, H, 7); dsFonts(); },
    down(x, y, t) { if (this.mode || S.ph !== 'aim') return; S.fd = {x0: x, y0: y, x, y}; },
    move(x, y) { if (S.fd) { S.fd.x = x; S.fd.y = y; } },
    up(x, y, t) {
      if (this.mode || !S.fd) return; const fd = S.fd; S.fd = null; if (S.ph !== 'aim') return;
      const dx = x - fd.x0, dy = y - fd.y0; if (-dy < H * .035) return;                 // un geste trop court : on ne lance pas
      const p = Math.max(.05, Math.min(1, -dy / (H * .38))), ang = Math.max(-.6, Math.min(.6, Math.atan2(dx, -dy)));
      throwBall(t, W / 2 + Math.tan(ang) * W * .75, PY() - hyOf(p), p, 0);
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv' || S.ph === 'end') { if (S.ph === 'end' && t - S.t0 >= 1) this.over = true; return; }
      const el = t - S.t0, ai = this.mode === 'ai' && plan;
      if (S.ph === 'in' && el >= CB_IN) { S.ph = 'aim'; S.t0 = t; }
      else if (S.ph === 'aim') {
        if (ai) { const i = S.r * CB_B + S.b, rk = seedR(cfg, 300 + i)(), A = .9 + rk * 1.6; if (el >= A) { const k = plan[i], up = CANS.map((c, j) => j).filter(j => S.up[j]); let x, y;
          const list = aiList(k, rk);
          if (k) { const {ch} = geo(), tf = t + CB_FLY; x = 0; y = 0; for (const j of list) { const [cx, cy] = canXY(CANS[j], tf); x += cx / k; y += (cy - ch * .5) / k; } } else { x = W / 2 + (rk - .5) * W * .7; y = PY() - geo().pyr * (1.2 + rk * .3); }
          throwBall(t, x, y, pOf(PY() - y), rk, list); } }
        else if (el >= CB_AIM) { S.fd = null; S.th = null; S.ph = 'set'; S.t0 = t - CB_SET + .6; S.res = 'tard'; if (!this.mode) ban.show('Trop tard !', '#ffb347', 'balle perdue', .9); }
      }
      else if (S.ph === 'fly' && el >= CB_FLY) resolve(S.t0 + CB_FLY);
      else if (S.ph === 'set' && el >= CB_SET) { if (S.up.every(u => !u) && S.b < CB_B - 1) { S.b++; rebuild(t); } else if (S.b < CB_B - 1) { S.b++; S.ph = 'aim'; S.t0 = t; } else if (S.r < CB_R - 1) newRound(S.r + 1, t); else { S.ph = 'end'; S.t0 = t; this.urgent = true; } }
      else if (S.ph === 'reb' && el >= CB_REB) { S.ph = 'aim'; S.t0 = t; }
      if (t >= this.dur) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, clean = !!window.__thumbClean, {cw, ch, pyr} = geo(), el = t - S.t0, py = PY();
      bgLayer(g, W, H, BG, 'cb', paintBg); bulbs(g, t);
      // les boîtes qui tombent derrière la planche (dessinées avant elle)
      CANS.forEach((c, j) => { const f = S.fall[j]; if (!f || t < f.t) return; const u = t - f.t; if (u > 1.1) return;
        const x = f.x0 + f.vx * u * cw * 2.2, yb = py - c.row * ch - (u * 1.3 - u * u * 3.2) * ch * 1.6, k = 1 - u * .25; g.save(); g.translate(x, yb - ch * k / 2); g.rotate(f.sp * u * .6 * f.dir); g.scale(k, k); can(g, 0, ch / 2, cw, ch, j, c); g.restore(); });
      // la planche
      const ox = offX(t), pw = R0().mv ? W * .52 : W * .78; rr(g, W / 2 + ox - pw / 2, py, pw, H * .028, 3, '#a0683a', ink, 2); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(W / 2 + ox - pw / 2 + 3, py + 2, pw - 6, 2);
      rr(g, W / 2 + ox - pw / 2, py + H * .028, pw, H * .03, 0, '#6e4423', ink, 2); if (R0().mv) for (const s of [-1, 1]) line(g, W / 2 + ox + s * pw * .4, py + H * .058, W / 2 + ox + s * pw * .4, H * .7, '#3b2a1c', 4);
      // les boîtes debout (ou qui ne sont pas encore parties) ; à la remontée, elles retombent du ciel
      const rb = S.ph === 'reb' ? clamp01(el / (CB_REB * .8)) : 1;
      CANS.forEach((c, j) => { const f = S.fall[j]; if (!S.up[j] && !(f && t < f.t)) return; const [x, yb] = canXY(c, t), wob = f && t < f.t ? Math.sin(t * 40) * .05 : 0; const drop = (1 - easeOut(clamp01(rb * 1.4 - c.row * .12))) * H * .3;
        if (wob) { g.save(); g.translate(x, yb); g.rotate(wob); can(g, 0, 0, cw, ch, j, c); g.restore(); } else can(g, x, yb - drop, cw, ch, j, c); });
      if (S.mark && S.ph === 'aim' && !clean) { const {x, y} = S.mark, s = W * .018; line(g, x - s, y - s, x + s, y + s, 'rgba(255,255,255,.75)', 3); line(g, x + s, y - s, x - s, y + s, 'rgba(255,255,255,.75)', 3); }
      // le comptoir au premier plan
      g.fillStyle = vgrad(g, H * .76, H, ['#8a5a2e', '#5e3a1e']); g.fillRect(0, H * .78, W, H * .22); rr(g, -4, H * .77, W + 8, H * .03, 4, '#b07a4a', ink, 2);
      for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? 'rgba(255,246,230,.18)' : 'rgba(224,69,60,.25)'; g.fillRect(i * W / 12, H * .8, W / 12, H * .2); }
      // les balles qu'il reste (dans le panier)
      const left = S.ph === 'end' ? 0 : CB_B - S.b - (S.ph === 'fly' || S.ph === 'set' ? 1 : 0); for (let i = 0; i < CB_B; i++) { const bx = W * (.1 + i * .065), by = H * .79; if (i < left) ball(g, bx, by, W * .026, t); else { circ(g, bx, by, W * .026, 'rgba(0,0,0,.22)'); } }
      // la balle : en main, en vol, puis elle retombe
      const [rx, ry] = rest();
      if (S.ph === 'aim' && !this.mode) {
        let bx = rx, by = ry; if (S.fd) { const dx = S.fd.x - S.fd.x0, dy = S.fd.y - S.fd.y0; bx = rx + dx * .15; by = ry + Math.max(0, dy) * .1; }
        ball(g, bx, by, W * .06, t);
        if (S.fd && S.fd.y0 - S.fd.y > 4) {                     // la flèche de visée et la jauge de force (avec la zone où sont les boîtes)
          const dx = S.fd.x - S.fd.x0, dy = S.fd.y - S.fd.y0, p = Math.max(.05, Math.min(1, -dy / (H * .38))), ang = Math.max(-.6, Math.min(.6, Math.atan2(dx, -dy))), len = H * (.08 + p * .2), ex = rx + Math.sin(ang) * len, ey = ry - Math.cos(ang) * len;
          line(g, rx, ry - W * .07, ex, ey, ink, 9); line(g, rx, ry - W * .07, ex, ey, DS.gold, 5); g.save(); g.translate(ex, ey); g.rotate(ang); g.beginPath(); g.moveTo(0, -12); g.lineTo(-9, 4); g.lineTo(9, 4); g.closePath(); g.fillStyle = DS.gold; g.fill(); g.strokeStyle = ink; g.lineWidth = 2; g.stroke(); g.restore();
          const gx = W * .9, g0 = H * .86, gh = H * .26, p0 = pOf(ch * .1), p1 = pOf(pyr - ch * .1);
          rr(g, gx - W * .025, g0 - gh, W * .05, gh, 8, 'rgba(20,18,46,.85)', ink, 2); rr(g, gx - W * .025 + 3, g0 - gh * Math.min(1, p1), W * .05 - 6, gh * (Math.min(1, p1) - p0), 4, 'rgba(255,233,176,.35)');
          rr(g, gx - W * .025 + 3, g0 - gh * p, W * .05 - 6, gh * p - 3, 5, p >= p0 && p <= p1 ? '#2fb35a' : '#ffb347');
          dsText(g, 'boîtes', gx - W * .045, g0 - gh * (p0 + p1) / 2, W * .026, '#ffe9b0', {a: 'right', f: DS.body, w: 900, sh: 'rgba(0,0,0,.6)'});
        } else if (!clean) dsPill(g, W / 2, H * .955, H * .04, 'Glisse vers le haut… et lâche !', {fill: hexA('#fffaf0', .94)});
      }
      if (S.th && (S.ph === 'fly' || (S.ph === 'set' && el < .8))) {
        const th = S.th, br = cw * .34;
        if (S.ph === 'fly') { const u = clamp01(el / CB_FLY), x = lerp(rx, th.x, u), y = lerp(ry, th.y, u) - Math.sin(u * Math.PI) * H * (.1 + th.p * .12), r = lerp(W * .06, br, Math.pow(u, .7)); ball(g, x, y, r, t); }
        else { const u = el, hit = S.res === 'hit' || S.res === 'tong', x = th.x + (hit ? -1 : 0) * u * W * .05, y = th.y + (S.res === 'haut' ? -u * H * .1 : (u * 1.2 - (hit ? .3 : 0)) * u * H * .3), r = br * (S.res === 'haut' ? 1 - u : 1); if (r > 1) { g.save(); g.globalAlpha = S.res === 'haut' ? 1 - u : 1; ball(g, x, y, r, t); g.restore(); } }
      }
      // l'en-tête et les potes
      if (!clean) {
        dsPill(g, W * .14, H * .115, H * .036, `Manche ${Math.min(CB_R, S.r + 1)}/${CB_R}`, {a: 'left', fill: DS.paper}); dsPill(g, W * .86, H * .115, H * .036, `${S.pts} pts`, {a: 'right', fill: DS.gold});
        let x = W * .4; for (const R of rivals) { if (R.rec) continue; const v = R.sc ? R.sc.value() : R.a ? R.a[1] : 0; dsPortrait(g, R.nm, x, H * .8, W * .026, {col: R.col}); dsText(g, String(v), x + W * .032, H * .8, W * .03, '#fff', {a: 'left', f: DS.body, w: 900, sh: 'rgba(0,0,0,.6)'}); x += W * .14; if (x > W * .95) break; }
      }
      if (S.ph === 'in') introCards(g, t, el);
      fx.draw(g); ban.draw(g, W, H * .69, dt, W * .09); drawPops(g, dt);
    },
    value: () => S.pts, live: () => S.pts,
    scoreTxt: () => `${ic('target')} ${S.pts} pts`, endTxt: v => `${v} points`,
    snap: t => [Math.round(t * 100) / 100, S.pts, S.r, S.b, PH.indexOf(S.ph), Math.round((t - S.t0) * 100), S.up.reduce((a, u, j) => a + (u ? 1 << j : 0), 0), Math.round((t - S.rT) * 100),
      S.th ? Math.round(S.th.x / W * 1000) : -1, S.th ? Math.round(S.th.y / H * 1000) : -1, S.th ? Math.round(S.th.p * 1000) : 0, S.down, S.strikes, ['', 'hit', 'tong', 'court', 'haut', 'cote', 'tard'].indexOf(S.res), S.full ? 1 : 0],
    apply(a) {
      const t = a[0]; if (a[2] !== S.r) newRound(a[2], t - a[7] / 100);
      S.pts = a[1]; S.b = a[3]; S.ph = PH[a[4]] || 'in'; S.t0 = t - a[5] / 100; S.rT = t - a[7] / 100; S.down = a[11]; S.strikes = a[12]; S.res = ['', 'hit', 'tong', 'court', 'haut', 'cote', 'tard'][a[13]] || ''; S.full = !!a[14];
      S.th = a[8] >= 0 ? {x: a[8] / 1000 * W, y: a[9] / 1000 * H, p: a[10] / 1000, t: 0} : null;
      CANS.forEach((c, j) => { const up = (a[6] >> j) & 1; if (S.up[j] && !up) { const [x] = canXY(c, t); S.fall[j] = {t, dir: j % 2 ? 1 : -1, x0: x, vx: (j % 2 ? 1 : -1) * .6, sp: 3}; } if (up) S.fall[j] = null; S.up[j] = up; });
    },
    ai(v) { plan = cbBotPlan(cbOk(v), seedR(cfg, 77)); },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
  };
}
PLACE_GAMES.chamboule = {
  name: 'Le chamboule-tout', rule: 'Le stand de la fête de Saint-Céré : 3 balles par manche contre une pyramide de boîtes. Glisse vers le haut pour lancer : plus ton geste est long, plus la balle monte (la jauge montre où sont les boîtes) ; l’angle vise à gauche ou à droite. Une boîte touchée tombe, et celles qu’elle portait aussi. Toute la pyramide d’une seule balle : « Chamboulé ! » +30, et le forain la remonte. Chaque boîte : 10 points. 5 manches.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => cbOk(v), key: v => v,
  fmt: v => `${v} pts`, sub: () => `${CB_R} manches, ${CB_B} balles chacune`,
  bot: () => { const sk = .3 + R() * .5; let p = 0; for (let r = 0; r < CB_R; r++) { let m = CB_NC[r], full = true; for (let b = 0; b < CB_B; b++) { let k = 0; if (full && R() < sk * .3) k = m; else if (R() < sk + .2) k = Math.min(m, 1 + Math.floor(R() * sk * m)); p += k * 10 + (full && k === m ? 30 : 0); m -= k; full = false; if (!m) { m = CB_NC[r]; full = true; } } } return p; },
  sim: (v, c, t) => t >= 52000 ? {fin: v} : {v: Math.round(v * Math.max(0, Math.min(1, t / 52000)) / 10) * 10},
  dur: () => 52000,
  viz: s => `<span class="mv-txt">${ic('target')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: chambouleScene,
};
window.__cbT = {cbBotPlan, cbOk, cbCans};
