// ================================================================ CAFÉ MAURY : « Combien de pintes ? »
// La terrasse du Maury (le décor des chaises), un soir de fête : les pintes arrivent sur les tables, certaines sont bues d'un trait,
// les garçons traversent avec leurs plateaux… Le store tombe : combien ? Ce qu'il faut compter est annoncé avant chaque manche.
// Pile juste : 3 points, à 1 près : 1 point. À la correction, les réponses de tout le monde s'affichent côte à côte.
const PT_IN = 3.6, PT_ASK = 7, PT_REV = 3, PT_R = 5;                         // l'annonce reste 3,6 s : le temps de lire les règles en images
// chaque manche s'annonce en images : ce qui compte (coche verte), ce qui ne compte pas (croix rouge)
const PT_ROUNDS = [
  {show: 6, intro: 'Compte TOUTES les pintes', short: 'toutes les pintes', ask: 'Combien de pintes ?', q: 'all', cards: [['pinte', 1, 'blonde'], ['peche', 1, 'pêche']]},
  {show: 6.5, intro: 'Seulement les pintes pêche !', short: 'les pintes pêche', ask: 'Combien de pintes pêche ?', q: 'peche', cards: [['peche', 1, 'pêche'], ['pinte', 0, 'blonde']]},
  {show: 7.5, intro: 'Celles qui RESTENT sur les tables', short: 'celles qui restent', ask: 'Combien en reste-t-il ?', q: 'all', cards: [['table', 1, 'reste sur la table'], ['bue', 0, 'bue d’un trait']]},
  {show: 7.5, intro: 'Celles qui passent sur les PLATEAUX', short: 'celles des plateaux', ask: 'Combien sur les plateaux ?', q: 'tray', cards: [['plateau', 1, 'sur un plateau'], ['table', 0, 'sur une table']]},
  {show: 8, intro: 'Les pintes pêche qui restent sur les tables', short: 'les pêche qui restent', ask: 'Combien de pintes pêche ?', q: 'peche', cards: [['tablepeche', 1, 'pêche, reste'], ['tablepinte', 0, 'blonde'], ['bue', 0, 'bue'], ['plateau', 0, 'plateau']]},
];
// une petite image de règle (centre x, y ; taille s)
function ptIcon(g, kind, x, y, s, t) {
  const ink = DS.ink;
  if (kind === 'pinte' || kind === 'peche') { cmdDrink(g, kind, x, y + s * .42, s * .82, t); return; }
  if (kind.startsWith('table')) { const d = kind === 'tablepeche' ? 'peche' : 'pinte', ty = y + s * .12;
    line(g, x, ty, x, y + s * .5, ink, s * .11); line(g, x, ty, x, y + s * .5, '#2c2c33', s * .07); line(g, x - s * .18, y + s * .5, x + s * .18, y + s * .5, ink, s * .08);
    ell(g, x, ty + 1.5, s * .38 + 1.5, s * .1 + 1.5, ink); ell(g, x, ty, s * .38, s * .1, '#3a3a44'); cmdDrink(g, d, x, ty, s * .55, t); return; }
  if (kind === 'bue') { g.save(); g.globalAlpha = .9; g.translate(x + s * .05, y + s * .05); g.rotate(-.5); cmdDrink(g, 'pinte', 0, s * .25, s * .62, t); g.restore();
    for (const k of [-1, 0, 1]) line(g, x - s * .32 + k * s * .1, y + s * .42, x - s * .4 + k * s * .1, y + s * .2, 'rgba(28,27,58,.55)', 2);
    dsText(g, 'glou !', x + s * .05, y - s * .42, s * .26, '#fff', {f: DS.body, w: 900, out: ink, ow: 2.5}); return; }
  if (kind === 'plateau') { const ty = y + s * .15; line(g, x + s * .3, ty + s * .05, x + s * .42, y + s * .55, ink, s * .14); line(g, x + s * .3, ty + s * .05, x + s * .42, y + s * .55, '#fbfaf4', s * .09);
    ell(g, x, ty + 1.5, s * .46 + 1.5, s * .09 + 1.5, ink); ell(g, x, ty, s * .46, s * .09, '#c9ced6'); cmdDrink(g, 'pinte', x - s * .16, ty, s * .5, t); cmdDrink(g, 'peche', x + s * .16, ty, s * .5, t); }
}
function ptMark(g, x, y, r, ok) {                               // coche verte / croix rouge
  circ(g, x, y + 2, r + 2, 'rgba(20,14,50,.3)'); circ(g, x, y, r + 2, DS.ink); circ(g, x, y, r, ok ? DS.good : DS.bad);
  if (ok) DS_ICO.check(g, x, y, r * 1.3, '#fff'); else { line(g, x - r * .4, y - r * .4, x + r * .4, y + r * .4, '#fff', r * .3); line(g, x + r * .4, y - r * .4, x - r * .4, y + r * .4, '#fff', r * .3); }
}
const PT_TABLES = [[.2, .55], [.5, .545], [.8, .555], [.3, .665], [.7, .66], [.17, .775], [.5, .77], [.83, .78], [.32, .885], [.7, .89]];
function pintesPlan(seed) {
  const r = mulberry(((seed || 1) ^ 0x70696e74) >>> 0), ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const tables = PT_TABLES.map(([x, y]) => ({k: 'table', x: x + (r() - .5) * .03, y: y + (r() - .5) * .01, it: 'none'}));
  const chairs = [];
  for (const tb of tables) {                                    // des chaises autour (le décor), sur les côtés pour ne pas cacher les pintes
    const kd = chKd(tb.y), n = ri(0, 2), sp = [['L', -.12 * kd, .006], ['R', .12 * kd, .006]].sort(() => r() - .5).slice(0, n);
    for (const [v, dx, dy] of sp) chairs.push({k: 'chair', x: tb.x + dx, y: tb.y + dy, yaw: CH_YAW[v] + (r() - .5) * .8});
  }
  const plants = [0, 1, 2].map(i => ({k: 'plant', x: i % 2 ? .95 : .05, y: .53 + i * .17, s: r()}));
  const rounds = PT_ROUNDS.map((R0, rr) => {
    const occ = tables.map(() => [null, null, null]), ev = [], init = [], trays = [];
    const free = () => { const f = []; occ.forEach((o, i) => o.forEach((d, s) => { if (!d) f.push([i, s]); })); return f; };
    const used = () => { const f = []; occ.forEach((o, i) => o.forEach((d, s) => { if (d) f.push([i, s]); })); return f; };
    const add = (t, d) => { const f = free(); const [i, s] = f[Math.floor(r() * f.length)]; occ[i][s] = d; ev.push({t, k: 'add', i, s, d}); };
    const rem = t => { const u = used(); const [i, s] = u[Math.floor(r() * u.length)]; ev.push({t, k: 'rem', i, s, d: occ[i][s]}); occ[i][s] = null; };
    const span = R0.show - .9, plan = [];
    if (rr === 0) { const n = ri(6, 9); for (let k = 0; k < n; k++) plan.push('a:pinte'); }
    else if (rr === 1) { const p = ri(4, 7), b = ri(6, 8) - (p > 5 ? 1 : 0); for (let k = 0; k < p; k++) plan.push('a:peche'); for (let k = 0; k < b; k++) plan.push('a:pinte'); plan.sort(() => r() - .5); }
    else if (rr === 2) { const n = ri(8, 11), m = ri(2, 4); for (let k = 0; k < n; k++) plan.push('a:' + (r() < .3 ? 'peche' : 'pinte')); for (let k = 0; k < m; k++) plan.splice(ri(4, plan.length), 0, 'r'); }
    else if (rr === 3) { for (let k = 0, n = ri(3, 5); k < n; k++) { const f = free(), [i, s] = f[Math.floor(r() * f.length)], d = r() < .35 ? 'peche' : 'pinte'; occ[i][s] = d; init.push({i, s, d}); } }
    else { const n = ri(7, 9), m = ri(2, 3); for (let k = 0; k < n; k++) plan.push('a:' + (r() < .5 ? 'peche' : 'pinte')); for (let k = 0; k < m; k++) plan.splice(ri(4, plan.length), 0, 'r'); }
    plan.forEach((p, k) => { const t = .45 + span * (k + .5) / plan.length + (r() - .5) * span / plan.length * .5; if (p === 'r') rem(t); else add(t, p.slice(2)); });
    if (rr === 3 || rr === 4) {                                 // les garçons et leurs plateaux, d'un bord à l'autre
      const nt = rr === 3 ? ri(3, 4) : 2, aisles = [.61, .72, .835];
      for (let k = 0; k < nt; k++) { const items = []; for (let j = 0, m = rr === 3 ? ri(2, 4) : ri(2, 3); j < m; j++) items.push(r() < .35 ? 'peche' : 'pinte');
        trays.push({t0: .3 + (R0.show - 2.6) * k / Math.max(1, nt - 1) * .92, dur: 2.3 + r() * .5, dir: k % 2 ? -1 : 1, y: aisles[(k + rr) % 3], items}); }
    }
    // la bonne réponse
    const fin = []; occ.forEach((o, i) => o.forEach((d, s) => { if (d) fin.push({i, s, d}); }));
    const cnt = R0.q === 'tray' ? trays.reduce((a, tr) => a + tr.items.length, 0) : fin.filter(z => R0.q === 'all' || z.d === 'peche').length;
    return {ev, init, trays, fin, n: cnt};
  });
  return {tables, chairs, plants, rounds};
}
function pintesScene(cfg, q) {
  let W, H, P, S, kp, fx, ban, D, plan2 = null, typedAt = 0, rivals = [], this_ = null; const L = mkLoud(), BG = {}, me = (q && q.n) || 'Reda', heard = {};
  const RI = () => Math.min(PT_R - 1, S.r), go = (ph, t) => { S.ph = ph; S.phT = t; };
  const slotXY = (i, s) => { const tb = P.tables[i], k = D.sc(tb.y); return [tb.x * W + (s - 1) * k * .21, tb.y * H - k * .56, k]; };
  function tableState(r, e) {                                   // ce qu'il y a sur les tables au temps e de la manche r : [i][s] = {d, t (arrivée)}
    const R0 = P.rounds[r], o = P.tables.map(() => [null, null, null]), gone = [];
    for (const z of R0.init) o[z.i][z.s] = {d: z.d, t: -9};
    for (const v of R0.ev) { if (v.t > e) break; if (v.k === 'add') o[v.i][v.s] = {d: v.d, t: v.t}; else { gone.push({i: v.i, s: v.s, d: v.d, t: v.t}); o[v.i][v.s] = null; } }
    return {o, gone};
  }
  const pts = (a, n) => { const d = a == null || a < 0 ? 99 : Math.abs(a - n); return d === 0 ? 3 : d === 1 ? 1 : 0; };
  function verdict(p, n, val) { if (p === 3) ban.show('Pile juste !', DS.good, '+3'); else if (p === 1) ban.show('À 1 près !', DS.gold, '+1'); else ban.show(val == null ? 'Trop tard…' : 'Raté !', DS.bad, `il y en avait ${n}`); }
  function answer(t, val) {
    if (S.ph !== 'ask') return;
    const n = P.rounds[S.r].n, p = pts(val == null ? -1 : val, n);
    S.ans[S.r] = val == null ? -1 : val; S.pts += p; S.ms += Math.round(Math.min(PT_ASK, t - S.phT) * 1000); go('rev', t); this_.urgent = true;
    if (this_.mode) return; verdict(p, n, val);
    if (p === 3) { L.snd('quizOk'); L.vib(30); fx.burst(W / 2, H * .3, 26, {kind: 'confetti', cols: [DS.gold, DS.good, '#fff', '#ff7aa8'], sp: 260, up: 160, life: 1.2}); }
    else if (p === 1) L.snd('ding'); else { L.snd('quizKo'); L.vib(80); }
  }
  function waiter(g, x, gy, s, t, items, dir) {                // un garçon du Maury qui traverse, plateau levé
    const ph = t * 9, ink = DS.ink, lw = Math.max(1.6, s * .06), hip = gy - s * .95;
    dsShadow(g, x, gy, s * .5, s * .12, .3);
    for (const k of [-1, 1]) { const sw = Math.sin(ph + (k > 0 ? Math.PI : 0)) * s * .22; line(g, x + k * s * .1, hip, x + k * s * .08 + sw, gy - s * .04, ink, s * .2 + 2); line(g, x + k * s * .1, hip, x + k * s * .08 + sw, gy - s * .04, '#2a2946', s * .2); rr(g, x + k * s * .08 + sw - s * .12, gy - s * .08, s * .24, s * .09, s * .04, '#1c1b3a'); }
    const bs = s * .62, bob = Math.abs(Math.sin(ph)) * s * .04;
    dsBust(g, x, hip + s * .12 - bob, bs, CH_GARCON, t, 'idle'); chBowTie(g, x, hip + s * .12 - bob, bs, t, 'idle');
    const tx = x + dir * s * .42, ty = hip - s * 1.55 - bob;      // le bras levé, le plateau au-dessus de l'épaule
    line(g, x + dir * s * .3, hip - s * .62 - bob, tx, ty + s * .06, ink, lw * 3.4); line(g, x + dir * s * .3, hip - s * .62 - bob, tx, ty + s * .06, '#fbfaf4', lw * 2.2);
    const tw = s * (.35 + items.length * .17);
    ell(g, tx, ty + 2, tw + 2, s * .1 + 2, ink); ell(g, tx, ty, tw, s * .1, '#c9ced6');
    items.forEach((d, j) => cmdDrink(g, d, tx + (j - (items.length - 1) / 2) * s * .3, ty, s * .5, t));
  }
  function badge(g, x, y, r, i, k, col = DS.gold) {
    const p = k < .5 ? easeOut(k / .5) * 1.2 : 1.2 - .2 * clamp01((k - .5) / .5);
    g.save(); g.translate(x, y); g.scale(p, p); circ(g, 0, 3, r + 2, 'rgba(20,14,50,.3)'); circ(g, 0, 0, r + 2.2, DS.ink); circ(g, 0, 0, r, col);
    dsText(g, String(i), 0, 1, r * (i > 9 ? .98 : 1.12), DS.ink, {sh: false}); g.restore();
  }
  function rivAns(R, r) { if (R.sc) { const st = R.sc.state(); return st && st.ans ? st.ans[r] : undefined; } if (R.a) { const v = R.a[6 + r]; return v === -2 ? undefined : v; } return undefined; }
  return {
    dur: PT_ROUNDS.reduce((a, R0) => a + PT_IN + R0.show + PT_ASK + PT_REV, 0) + .5, hint: 'Compte ce qu’on te demande, puis tape le nombre', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; D = chDecor(W, H); P = pintesPlan(cfg.seed); S = {r: 0, ph: 'in', phT: 0, typed: '', ans: [], pts: 0, ms: 0}; kp = keypad(W, H * .4, H * .52); fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, pintesScene, cfg, W, H, 7); dsFonts(); },
    down(x, y, t) {
      if (this.mode || S.ph !== 'ask') return;
      const b = kp.hit(x, y); if (!b) return; b.p = 1; vib(8);
      if (b.k === 'OK') { if (S.typed) { SND.stamp(); answer(t, +S.typed); } return; }
      if (b.k === '⌫') { S.typed = S.typed.slice(0, -1); SND.click(); return; }
      if (S.typed.length < 2) { S.typed = (S.typed === '0' ? '' : S.typed) + b.k; SND.click(); typedAt = t; }
    },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      const e = phOf(S, t), R0 = PT_ROUNDS[S.r];
      if (!this.mode && S.ph === 'show') for (const v of P.rounds[S.r].ev) { const key = S.r + ':' + v.t; if (v.t <= e && !heard[key]) { heard[key] = 1; L.snd(v.k === 'add' ? 'pop' : 'swish'); } }
      if (this.mode === 'ai' && S.ph === 'ask' && plan2) { const want = plan2[S.r]; if (e > want.t * .45 && !S.typed) S.typed = String(want.v).slice(0, 1); if (e > want.t * .7) S.typed = String(want.v); if (e >= want.t) answer(S.phT + want.t, want.v); }
      if (S.ph === 'in' && e >= PT_IN) go('show', S.phT + PT_IN);
      else if (S.ph === 'show' && e >= R0.show) { go('ask', S.phT + R0.show); S.typed = ''; }
      else if (S.ph === 'ask' && e >= PT_ASK) answer(t, S.typed ? +S.typed : null);
      else if (S.ph === 'rev' && e >= PT_REV) { if (S.r >= PT_R - 1) { this.over = true; S.ph = 'end'; } else { S.r++; S.typed = ''; go('in', S.phT + PT_REV); } }
    },
    bar(t) { const e = phOf(S, t), sh = PT_ROUNDS[RI()].show; return S.ph === 'show' ? 1 - e / sh : S.ph === 'ask' ? 1 - e / PT_ASK : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, e = phOf(S, t), ri = RI(), R0 = PT_ROUNDS[ri], PR = P.rounds[ri], clean = !!window.__thumbClean, ink = DS.ink;
      bgLayer(g, W, H, BG, 'pt', x => { D.drawCafe(x); const objs = [...P.tables, ...P.chairs, ...P.plants].sort((a, b) => a.y - b.y); for (const o of objs) { if (o.k === 'table') D.drawTable(x, o); else if (o.k === 'plant') D.drawPlant(x, o); else chSticker(x, o.x * W, o.y * H, D.sc(o.y) * 1.05, o.yaw); } dsGrain(x, W, H, .045); dsVignette(x, W, H, .24); });
      const rev = S.ph === 'rev' || S.ph === 'end', te = S.ph === 'show' ? e : S.ph === 'in' ? -1 : 99, st = tableState(ri, te);
      // les pintes sur les tables (elles tombent du ciel en rebondissant ; celles qu'on boit s'envolent)
      const cnt = rev ? (R0.q === 'tray' ? [] : PR.fin.filter(z => R0.q === 'all' || z.d === 'peche')) : [];
      st.o.forEach((sl, i) => sl.forEach((z, s) => { if (!z) return; const [x, y, k] = slotXY(i, s), a = te - z.t, dk = a < .25 ? easeOut(clamp01(a / .25)) : 1, drop = (1 - dk) * H * .08, sq = a < .35 && a > .2 ? 1 + Math.sin((a - .2) / .15 * Math.PI) * .12 : 1;
        g.save(); g.translate(x, y - drop); g.scale(sq, 2 - sq); cmdDrink(g, z.d, 0, 0, k * .56, t); g.restore(); }));
      if (S.ph === 'show') for (const z of st.gone) { const a = e - z.t; if (a > .45) continue; const [x, y, k] = slotXY(z.i, z.s), u = a / .45; g.save(); g.globalAlpha = 1 - u; g.translate(x, y - u * H * .06); g.rotate(u * .6); cmdDrink(g, z.d, 0, 0, k * .56, t); g.restore(); if (a < .3) dsText(g, 'glou !', x, y - k * .55 - u * H * .03, k * .18, '#fff', {f: DS.body, w: 900, out: ink, ow: 2.5}); }
      if (S.ph === 'show') for (const tr of PR.trays) { const u = (e - tr.t0) / tr.dur; if (u < 0 || u > 1) continue; const x = (tr.dir > 0 ? lerp(-.15, 1.15, u) : lerp(1.15, -.15, u)) * W; waiter(g, x, tr.y * H, D.sc(tr.y) * .78, t, tr.items, tr.dir); }
      D.pigeons(g, t);
      // la correction : chaque pinte comptée reçoit son numéro
      let hiN = 0;
      if (rev) {
        if (R0.q === 'tray') {                                  // les plateaux reviennent, posés côte à côte, pour compter
          const items = PR.trays.flatMap(tr => tr.items), n = items.length, per = Math.min(8, n), sz = W * .085, x0 = W / 2 - (per - 1) / 2 * W * .1;
          dsPanel(g, W * .06, H * .5, W * .88, H * (.045 + Math.ceil(n / per) * .1), {fill: DS.paper, r: 18, lip: 5});
          items.forEach((d, i) => { const x = x0 + (i % per) * W * .1, y = H * (.585 + Math.floor(i / per) * .1); cmdDrink(g, d, x, y, sz, t); const at = .3 + i * Math.min(.12, 1.6 / n); if (e >= at) { badge(g, x, y - sz * 1.15, W * .03, i + 1, clamp01((e - at) / .25)); hiN = i + 1; } });
        } else cnt.forEach((z, i) => { const [x, y, k] = slotXY(z.i, z.s), at = .3 + i * Math.min(.12, 1.6 / Math.max(1, cnt.length)); if (e >= at) { badge(g, x, y - k * .72, Math.max(9, k * .14), i + 1, clamp01((e - at) / .25)); hiN = i + 1; } });
      }
      // le store : baissé pour l'annonce et la question, levé pour regarder et pour la correction
      let k = 0; if (S.ph === 'in') k = 1; else if (S.ph === 'show') k = e < .22 ? 1 - easeOut(e / .22) : e > R0.show - .22 ? easeIO((e - R0.show + .22) / .22) : 0; else if (S.ph === 'ask') k = 1; else if (rev) k = 1 - easeOut(e / .3);
      D.blind(g, k);
      if (S.ph === 'in') {
        const pk = e < .28 ? .55 + .55 * easeOut(e / .28) : 1.1 - .1 * clamp01((e - .28) / .15), cy = H * .42, pw = W * .9, ph = H * .4;
        g.save(); g.translate(W / 2, cy); g.scale(pk, pk); dsPanel(g, -pw / 2, -ph / 2, pw, ph, {fill: DS.paper, r: 24, lip: 7});
        dsText(g, `MANCHE ${ri + 1}/${PT_R}`, 0, -ph * .385, W * .085, DS.gold, {out: ink, ow: W * .016, sh: 'rgba(20,14,50,.45)'});
        dsText(g, R0.intro, 0, -ph * .245, W * .046, ink, {f: DS.body, w: 900, sh: false, mw: pw * .9});
        const nc = R0.cards.length, cw = Math.min(pw * .42, pw * .9 / nc - W * .02), ch = ph * .42, cy0 = -ph * .16;
        R0.cards.forEach(([kind, ok, cap], i) => { const cx = (i - (nc - 1) / 2) * (cw + W * .02), pop = clamp01((e - .25 - i * .18) / .25), sk = pop < 1 ? easeOut(pop) : 1; if (pop <= 0) return;
          g.save(); g.translate(cx, cy0 + ch / 2); g.scale(sk, sk); rr(g, -cw / 2, -ch / 2, cw, ch, 14, ok ? '#e9f7ec' : '#fbe6e3', ok ? DS.good : DS.bad, 3);
          ptIcon(g, kind, 0, -ch * .1, Math.min(cw * .7, ch * .62), t); ptMark(g, cw / 2 - cw * .14, -ch / 2 + cw * .14, Math.min(cw, ch) * .12, ok);
          dsText(g, cap, 0, ch * .38, Math.min(W * .036, cw * .16), ok ? '#1f6b37' : '#9b2a22', {f: DS.body, w: 900, sh: false, mw: cw * .92}); g.restore(); });
        for (let i = 0; i < PT_R; i++) { const x = (i - (PT_R - 1) / 2) * W * .12, y = ph * .39, a = S.ans[i], done = i < ri, p = done ? pts(a, P.rounds[i].n) : 0, r = W * .033 * (i === ri ? 1 + Math.sin(t * 8) * .08 : 1);
          circ(g, x, y + 3, r + 2, 'rgba(20,14,50,.25)'); circ(g, x, y, r + 2.2, ink); circ(g, x, y, r, done ? (p === 3 ? DS.good : p ? DS.gold : DS.bad) : i === ri ? '#fff3c0' : '#e6dfd0'); dsText(g, done ? (p ? '+' + p : '0') : String(i + 1), x, y + 1, r * (done ? .9 : 1), done && p !== 1 ? '#fff' : ink, {sh: false}); }
        g.restore();
      } else if (S.ph === 'show' && !clean) {
        const oks = R0.cards.filter(c => c[1]), bh = H * .06, tw = W * .42, bw = oks.length * bh * 1.1 + tw + W * .04, bx0 = W / 2 - bw / 2, hot = R0.show - e < 1.2;
        rr(g, bx0, H * .015 + 3, bw, bh, bh / 2, 'rgba(20,14,50,.3)'); rr(g, bx0, H * .015, bw, bh, bh / 2, DS.paper, hot ? DS.bad : ink, 2.5);
        oks.forEach(([kind], i) => ptIcon(g, kind, bx0 + W * .02 + bh * .55 + i * bh * 1.1, H * .015 + bh * .46, bh * .78, t));
        dsText(g, `compte ${R0.short}`, bx0 + W * .02 + oks.length * bh * 1.1 + tw / 2, H * .015 + bh / 2 + 1, W * .038, hot ? '#d8323e' : ink, {f: DS.body, w: 900, sh: false, mw: tw});
      } else if (S.ph === 'ask') {
        const left = Math.max(0, PT_ASK - e), mood = S.typed ? 'ok' : left < 2.5 ? 'wait' : e < 1.3 ? 'talk' : 'idle', bs = W * .062, bx = W * .15, by = H * .335;
        dsBust(g, bx, by, bs, CH_GARCON, t, mood); chBowTie(g, bx, by, bs, t, mood);
        dsBubble(g, W * .3, H * .028, W * .64, H * .078, [W * .21, H * .2]); dsText(g, R0.ask, W * .62, H * .067, W * .054, ink, {sh: false, mw: W * .58});
        const sx = W * .31, sy = H * .135, sw = W * .38, sh = H * .2, fr = W * .022;
        dsShadow(g, sx + sw / 2, sy + sh + H * .012, sw * .55, H * .012, .35); rr(g, sx - 1.5, sy - 1.5, sw + 3, sh + 3, 12, ink); rr(g, sx, sy, sw, sh, 11, '#a8703f'); rr(g, sx + fr, sy + fr, sw - 2 * fr, sh - 2 * fr, 6, '#2e3a35', ink, 1.6);
        const blink = !S.typed && Math.floor(t * 2.5) % 2 === 0, pop = S.typed ? 1 + .18 * Math.max(0, 1 - (t - typedAt) / .18) : 1;
        if (S.typed || blink) { g.save(); g.translate(W / 2, sy + sh * .45); g.scale(pop, pop); dsText(g, S.typed || '?', 0, 0, sh * .5, S.typed ? '#f6f2e6' : 'rgba(246,242,230,.4)', {f: DS.hand, w: 400, sh: 'rgba(0,0,0,.3)'}); g.restore(); }
        const ok0 = R0.cards.find(c => c[1])[0]; ptIcon(g, ok0, sx + sw * .2, sy + sh * .78, sh * .2, t);
        dsText(g, R0.short, W / 2 + sw * .08, sy + sh * .8, sh * .12, 'rgba(246,242,230,.75)', {f: DS.hand, w: 400, sh: false, mw: sw * .6});
        const tx0 = W * .845, ty0 = sy + sh * .5, tr = W * .062, fr2 = left / PT_ASK, hot = left < 2.5;
        circ(g, tx0, ty0 + 3, tr + 3, 'rgba(20,14,50,.25)'); circ(g, tx0, ty0, tr + 2.4, ink); circ(g, tx0, ty0, tr, DS.paper);
        g.beginPath(); g.arc(tx0, ty0, tr * .78, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fr2); g.strokeStyle = hot ? DS.bad : DS.good; g.lineWidth = tr * .26; g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt';
        dsText(g, String(Math.ceil(left)), tx0, ty0 + 1, tr * .78, hot ? '#d8323e' : ink, {sh: false});
        kp.draw(g, dt, !!S.typed);
      } else if (rev && !clean) {
        const n = PR.n, a = S.ans[ri], done = hiN >= n, d = a == null || a < 0 ? 99 : Math.abs(a - n), px = W * .07, py = H * .016, pw = W * .86, ph = H * .095;
        dsPanel(g, px, py, pw, ph, {fill: DS.paper, r: 18, lip: 5}); dsPortrait(g, me, px + ph * .55, py + ph * .5, ph * .3);
        const cx = px + ph * 1.05 + (pw - ph * 1.05) / 2;
        dsText(g, `${hiN} pinte${hiN > 1 ? 's' : ''}${done ? ' !' : '…'}`, cx, py + ph * .32, ph * .36, ink, {sh: false});
        dsPill(g, cx, py + ph * .74, ph * .36, a == null || a < 0 ? 'pas de réponse' : `ta réponse : ${a}`, {fill: !done ? '#e6dfd0' : d === 0 ? DS.good : d === 1 ? DS.gold : DS.bad, col: !done || d === 1 ? ink : '#fff'});
        // les réponses des potes, côte à côte
        const rs = rivals.filter(R => !R.rec); if (rs.length && e > .6) { const y = H * .955, gap = W / (rs.length + 1);
          rs.forEach((R, i) => { const x = gap * (i + 1), v = rivAns(R, ri), p = done && v != null ? pts(v, n) : -1; dsPortrait(g, R.nm, x - W * .03, y, W * .028, {col: R.col}); dsPill(g, x + W * .03, y, H * .032, v == null ? '…' : v < 0 ? '–' : String(v), {fill: p === 3 ? DS.good : p === 1 ? DS.gold : p === 0 ? DS.bad : DS.paper, col: p === 3 || p === 0 ? '#fff' : ink}); }); }
      }
      fx.draw(g); ban.draw(g, W, H * .3, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.pts * 100000 + Math.max(0, 99999 - S.ms), live: () => S.pts,
    scoreTxt: () => `${ic('beer-stein')} ${S.pts} pt${S.pts > 1 ? 's' : ''}`, endTxt: v => `${Math.floor(v / 100000)} point${Math.floor(v / 100000) > 1 ? 's' : ''}`,
    snap: t => [t, S.r, ['in', 'show', 'ask', 'rev', 'end'].indexOf(S.ph), S.phT, S.typed ? +S.typed : -1, S.pts, ...Array.from({length: PT_R}, (_, i) => S.ans[i] == null ? -2 : S.ans[i]), S.ms],
    apply(a) {
      const [, r, ph, phT, ty, p, ...rest] = a, an = rest.slice(0, PT_R), was = S.ph + S.r; S.ms = rest[PT_R] || 0;
      S.r = r; S.ph = ['in', 'show', 'ask', 'rev', 'end'][ph] || 'in'; S.phT = phT; S.typed = ty >= 0 ? String(ty) : ''; S.ans = an.map(x => x === -2 ? undefined : x);
      if (S.ph === 'rev' && was !== 'rev' + r) verdict(p - S.pts, P.rounds[r].n, S.ans[r] == null || S.ans[r] < 0 ? null : S.ans[r]);
      S.pts = p;
    },
    ai(v, salt = 1) {                                          // un bot : juste, à 1 près ou à côté, et des temps de réponse qui font pile le total
      const want = Math.floor(v / 100000), ms = 99999 - v % 100000, r = seedR(cfg, 61 + salt), O = [0, 1, 3]; let best = null;
      for (let m = 0; m < Math.pow(3, PT_R); m++) { const p = []; let mm = m, s = 0; for (let i = 0; i < PT_R; i++) { p.push(O[mm % 3]); s += O[mm % 3]; mm = Math.floor(mm / 3); } const d = Math.abs(s - want) * 10 + r(); if (s <= want && (!best || d < best.d)) best = {d, p}; }
      const lo = 300, hi = PT_ASK * 1000, w = Array.from({length: PT_R}, () => .8 + r() * .4), tt = []; let rest = Math.max(PT_R * lo, Math.min(PT_R * hi, ms));
      for (let i = 0; i < PT_R; i++) { const left = PT_R - 1 - i, x = i === PT_R - 1 ? rest : Math.max(lo, Math.min(hi, Math.round(rest * w[i] / (w.slice(i).reduce((a, b) => a + b, 0))), rest - left * lo)); const y = Math.max(rest - left * hi, x); tt.push(y); rest -= y; }
      plan2 = best.p.map((p, i) => { const n = P.rounds[i].n, off = p === 3 ? 0 : p === 1 ? (r() < .5 && n > 0 ? -1 : 1) : (r() < .5 && n > 3 ? -1 : 1) * (2 + Math.floor(r() * 3)); return {v: Math.max(0, n + off), t: tt[i] / 1000}; });
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
  };
}
const PT_FIXMS = PT_ROUNDS.reduce((a, R0) => a + (PT_IN + R0.show + PT_REV) * 1000, 0);
PLACE_GAMES.pintes = {
  name: 'Combien de pintes ?', rule: 'Un soir de fête sur la terrasse du Café Maury : les pintes arrivent sur les tables, certaines sont bues d’un trait, les garçons passent avec leurs plateaux… Avant chaque manche, on te dit quoi compter (toutes les pintes, les pintes pêche, celles qui restent, celles des plateaux). Le store tombe : combien ? Pile juste : 3 points, à 1 près : 1 point. 5 manches.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, PT_R * 3 * 100000 + 99999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100000) + ' pt' + (Math.floor(v / 100000) > 1 ? 's' : ''), sub: v => 'réponses en ' + mgSec(99999 - v % 100000) + ' s',
  bot: () => { let p = 0, ms = 0; for (let i = 0; i < PT_R; i++) { const x = R(); p += x < .42 - i * .06 ? 3 : x < .8 - i * .05 ? 1 : 0; ms += 1500 + R() * 2400; } return p * 100000 + Math.max(0, 99999 - Math.round(ms)); },
  sim: (v, c, t) => { const ms = 99999 - v % 100000, end = PT_FIXMS + ms; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100000) * Math.max(0, t) / end)}; },
  dur: v => PT_FIXMS + (99999 - v % 100000) + 200,
  viz: s => lanePts(ic('beer-stein'), s, 15), scene: pintesScene,
};
window.__ptT = {pintesPlan};
