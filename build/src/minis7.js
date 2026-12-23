// ================================================================ 10. LE NOUVEAU GYMNASE : « Balle au prisonnier »
// Tu es au milieu du terrain : l'équipe d'en face te vise ! Glisse le doigt pour bouger et esquive les ballons.
// 3 vies, 20 secondes. Chaque lanceur vise l'endroit où tu es quand il arme son bras : bouge au dernier moment !
const BP_DUR = 20, BP_ARM = .6;
function prisonPlan(seed) {
  const r = mulberry(seed), out = []; let t = .9;
  while (t < BP_DUR) {
    const side = r() < .5 ? 0 : r() < .5 ? 1 : 2, u = .12 + r() * .76, sp = .55 + .55 * (t / BP_DUR) + r() * .15;
    out.push({t, side, u, sp, jx: (r() - .5) * .12, jy: (r() - .5) * .12});
    if (t > 6 && r() < .3) out.push({t: t + .12, side: (side + 1) % 3, u: .12 + r() * .76, sp: sp * .95, jx: (r() - .5) * .2, jy: (r() - .5) * .2});
    t += Math.max(.42, 1.15 - t * .04) * (.75 + r() * .5);
  }
  return out;
}
function prisonScene(cfg, q) {
  let W, H, pat, S, fx, ban, drag = null, plan = null; const L = mkLoud();
  const name = q && q.n;
  const Z = () => ({x0: W * .08, x1: W * .92, y0: H * .2, y1: H * .95});
  const PR = () => W * .065, BR = () => W * .042;
  const from = b => { const z = Z(); return b.side === 0 ? [lerp(z.x0, z.x1, b.u), z.y0 - H * .07] : b.side === 1 ? [z.x0 - W * .05, lerp(z.y0, z.y1 - H * .2, b.u)] : [z.x1 + W * .05, lerp(z.y0, z.y1 - H * .2, b.u)]; };
  // la position d'un ballon : il part au moment du lancer vers la cible visée, et continue tout droit
  function ballAt(i, t) {
    const b = pat[i], A = S.aim[i]; if (!A || t < b.t + BP_ARM) return null;
    const [x0, y0] = from(b), dx = A[0] - x0, dy = A[1] - y0, d = Math.hypot(dx, dy) || 1, u = (t - b.t - BP_ARM) * b.sp * H;
    const x = x0 + dx / d * u, y = y0 + dy / d * u;
    return x < -60 || x > W + 60 || y > H + 60 || y < -80 ? null : [x, y];
  }
  function hit(t) {
    S.lives--; S.inv = t + 1.3; S.lastHit = t;
    if (S.lives <= 0) { S.out = t; ban.show('Prisonnier !', MBAD, null, 1.4); L.snd('crash'); L.vib([80, 40, 120]); }
    else { ban.show('Touché !', MBAD, `encore ${S.lives} vie${S.lives > 1 ? 's' : ''}`, .9); L.snd('thump'); L.vib(90); }
    fx.burst(S.x, S.y, 16, ['#ff6a55', '#ffffff', '#ffd23f'], 200, .5, 0, 4);
  }
  return {
    dur: BP_DUR, hint: 'Glisse le doigt n’importe où pour bouger',
    init(w, h) { W = w; H = h; pat = prisonPlan(cfg.seed); const z = Z(); S = {x: W / 2, y: lerp(z.y0, z.y1, .62), tx: W / 2, ty: lerp(z.y0, z.y1, .62), lives: 3, inv: 0, out: 0, lastHit: -9, aim: {}, hits: new Set()}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y) { if (this.mode) return; drag = [x, y, S.tx, S.ty]; },
    move(x, y) { if (this.mode || !drag) return; const z = Z(); S.tx = Math.max(z.x0 + PR(), Math.min(z.x1 - PR(), drag[2] + (x - drag[0]) * 1.15)); S.ty = Math.max(z.y0 + PR(), Math.min(z.y1 - PR(), drag[3] + (y - drag[1]) * 1.15)); },
    up() { drag = null; },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.now = t;
      const z = Z();
      if (this.mode === 'ai' && plan && !S.out) {                  // un bot : il esquive… sauf quand il doit se faire toucher
        const want = plan.hits.find(h => !h.done && t >= h.t - .5);
        let best = null;
        for (let k = 0; k < 13; k++) {
          const a = k * Math.PI * 2 / 12, rr0 = k === 12 ? 0 : W * .14, cx = Math.max(z.x0 + PR(), Math.min(z.x1 - PR(), S.x + Math.cos(a) * rr0)), cy = Math.max(z.y0 + PR(), Math.min(z.y1 - PR(), S.y + Math.sin(a) * rr0));
          let md = 1e9; for (let i = 0; i < pat.length; i++) { if (pat[i].t > t + 1 || pat[i].t + BP_ARM + 3 < t) continue; for (const f of [.1, .25, .45]) { const p = ballAt(i, t + f); if (p) md = Math.min(md, Math.hypot(p[0] - cx, p[1] - cy)); } }
          if (want) md = -md;
          const sc = md - Math.hypot(cx - W / 2, cy - lerp(z.y0, z.y1, .6)) * .15;
          if (!best || sc > best.sc) best = {sc, cx, cy};
        }
        S.tx = best.cx; S.ty = best.cy;
        if (want && t >= want.t) { want.done = 1; if (t > S.inv) hit(t); }
      }
      if (!S.out) { const sp = W * 1.6 * dt, dx = S.tx - S.x, dy = S.ty - S.y, d = Math.hypot(dx, dy); if (d > sp) { S.x += dx / d * sp; S.y += dy / d * sp; } else { S.x = S.tx; S.y = S.ty; } }
      // les lanceurs visent là où tu es quand ils arment
      pat.forEach((b, i) => { if (!S.aim[i] && t >= b.t) S.aim[i] = [S.x + b.jx * W, S.y + b.jy * H]; });
      if (this.mode === 'tv' || this.mode === 'ai' || S.out) { if (S.out && t - S.out > 1.4) this.over = true; return; }
      if (t > S.inv) for (let i = 0; i < pat.length; i++) { if (S.hits.has(i)) continue; const p = ballAt(i, t); if (p && Math.hypot(p[0] - S.x, p[1] - S.y) < PR() + BR() * .8) { S.hits.add(i); hit(t); break; } }
    },
    draw(g, t) {
      const dt = 1 / 60, z = Z();
      // le gymnase : le parquet bleu, les lignes, les murs rouges et le vitrage
      g.fillStyle = '#b03a2e'; g.fillRect(0, 0, W, H); g.fillStyle = '#d9eef7'; g.fillRect(0, 0, W, H * .06);
      g.fillStyle = '#2f6fb5'; g.fillRect(W * .03, H * .07, W * .94, H * .92);
      g.strokeStyle = '#ffffffd0'; g.lineWidth = 3; g.strokeRect(z.x0, z.y0, z.x1 - z.x0, z.y1 - z.y0);
      g.beginPath(); g.arc(W / 2, z.y0, W * .18, 0, Math.PI); g.stroke(); line(g, W * .03, z.y0, W * .97, z.y0, '#ffffffd0', 3);
      g.strokeStyle = '#ffd23f88'; g.lineWidth = 2; g.beginPath(); g.arc(W / 2, (z.y0 + z.y1) / 2, W * .14, 0, Math.PI * 2); g.stroke();
      // les adversaires qui arment leur bras (ligne de visée en pointillé)
      pat.forEach((b, i) => {
        if (t < b.t - .4 || t > b.t + BP_ARM + .4) return;
        const [x, y] = from(b), arm = t >= b.t && t < b.t + BP_ARM, A = S.aim[i];
        const s0 = W * .05, lean = arm ? Math.sin(clamp01((t - b.t) / BP_ARM) * Math.PI) * .25 : 0;      // un joueur de l'équipe d'en face (maillot violet)
        ell(g, x + 3, y + 5, s0, s0 * .55, '#00000035'); ell(g, x, y, s0, s0 * .62, '#4b2a86'); circ(g, x, y - s0 * .15, s0 * .52, '#e0b089'); g.beginPath(); g.arc(x, y - s0 * .15, s0 * .52, Math.PI, Math.PI * 2); g.fillStyle = '#3a2618'; g.fill();
        if (arm && A) { const ang = Math.atan2(A[1] - y, A[0] - x) - .9 - lean * 2; line(g, x, y, x + Math.cos(ang) * s0 * 1.1, y + Math.sin(ang) * s0 * 1.1, '#e0b089', s0 * .28); }
        if (arm && A) { g.setLineDash([6, 8]); line(g, x, y, A[0], A[1], '#ffffff66', 2); g.setLineDash([]); const ang = Math.atan2(A[1] - y, A[0] - x) - .9; circ(g, x + Math.cos(ang) * W * .065, y + Math.sin(ang) * W * .065, BR() * .9, '#ff4d2e'); circ(g, A[0], A[1], W * .03, '#ffffff22'); }
      });
      for (let i = 0; i < pat.length; i++) { const p = ballAt(i, t); if (!p) continue; ell(g, p[0] + 4, p[1] + 6, BR(), BR() * .6, '#00000040'); circ(g, p[0], p[1], BR(), '#ff4d2e'); g.strokeStyle = '#b3261e'; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], BR() * .7, -1, 1); g.stroke(); circ(g, p[0] - BR() * .3, p[1] - BR() * .3, BR() * .25, '#ffffff66'); }
      // moi : ma tête
      const blink = t < S.inv && Math.floor(t * 12) % 2 === 0;
      if (!blink) { ell(g, S.x + 4, S.y + 8, PR(), PR() * .6, '#00000044'); if (name) face(g, name, S.x, S.y, PR(), 3); else circ(g, S.x, S.y, PR(), '#e8584a'); }
      if (S.out) { g.fillStyle = '#000000' + Math.round(clamp01((t - S.out) / .5) * 100).toString(16).padStart(2, '0'); g.fillRect(0, 0, W, H); }
      for (let i = 0; i < 3; i++) { const on = i < S.lives; circ(g, W * (.08 + i * .07), H * .035, W * .025, on ? '#ff4d6d' : '#ffffff33'); }
      txf(g, `${nf(Math.min(BP_DUR, S.out || t), 1)} s`, W * .9, H * .035, W * .045, MINK, {w: 700, a: 'right'});
      if (t - S.lastHit < .25) { g.fillStyle = `rgba(255,60,40,${.3 * (1 - (t - S.lastHit) / .25)})`; g.fillRect(0, 0, W, H); }
      fx.draw(g); ban.draw(g, W, H * .45, dt, W * .1); drawPops(g, dt);
    },
    value: t => Math.round(Math.min(BP_DUR, S.out || t) * 1000) * 10 + Math.max(0, S.lives), live: () => Math.floor(Math.min(BP_DUR, S.out || S.now || 0)),
    scoreTxt: () => `${ic('volleyball')} ${'♥'.repeat(Math.max(0, S.lives))}`, endTxt: v => (v % 10 ? `${v % 10} vie${v % 10 > 1 ? 's' : ''} sauvée${v % 10 > 1 ? 's' : ''}` : `${nf(Math.floor(v / 10) / 1000, 1)} s`),
    snap: t => [t, S.x / W, S.y / H, S.lives, S.out, ...Object.entries(S.aim).filter(([i]) => pat[i].t > t - 3).flatMap(([i, a]) => [+i, a[0] / W, a[1] / H])],
    apply(a) {
      const [, x, y, lives, out, ...am] = a;
      if (lives < S.lives) { S.lastHit = a[0]; S.inv = a[0] + 1.3; ban.show(lives ? 'Touché !' : 'Prisonnier !', MBAD, null, .9); fx.burst(S.x, S.y, 14, ['#ff6a55', '#ffffff'], 200, .5, 0, 4); }
      S.tx = x * W; S.ty = y * H; S.lives = lives; S.out = out;
      for (let i = 0; i + 2 < am.length; i += 3) S.aim[am[i]] = [am[i + 1] * W, am[i + 2] * H];
    },
    ai(v, salt = 1) {                                          // un bot : il tient « s » secondes et se fait toucher le bon nombre de fois
      const lives = v % 10, surv = Math.floor(v / 10) / 1000, n = 3 - lives, r = seedR(cfg, 211 + salt);
      const hits = [];
      if (lives === 0) { for (let i = 0; i < 2; i++) hits.push({t: surv * (.25 + i * .35) + r() * .5}); hits.push({t: surv}); }
      else for (let i = 0; i < n; i++) hits.push({t: 2 + (i + r() * .8) * (BP_DUR - 3) / Math.max(1, n)});
      plan = {hits: hits.sort((a, b) => a.t - b.t)};
    },
  };
}
PLACE_GAMES.prisonnier = {
  name: 'Balle au prisonnier', rule: 'Tu es seul sur le terrain et l’équipe d’en face te vise ! Glisse le doigt pour bouger et esquiver les ballons. Ils visent là où tu es quand ils armeront leur bras : bouge au dernier moment ! 3 vies, tiens 20 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, BP_DUR * 10000 + 3, 0)), key: v => v,
  fmt: v => Math.floor(v / 10) >= BP_DUR * 1000 ? (v % 10) + ' vie' + (v % 10 > 1 ? 's' : '') : nf(Math.floor(v / 10) / 1000, 1) + ' s', sub: v => Math.floor(v / 10) >= BP_DUR * 1000 ? 'a tenu jusqu’au bout' : 'fait prisonnier',
  bot: () => { let t = 0, l = 3; while (t < BP_DUR && l > 0) { t += .1; if (R() < .1 * (.05 + .16 * t / BP_DUR)) l--; } return Math.round(Math.min(BP_DUR, t) * 1000) * 10 + l; },
  sim: (v, c, t) => { const end = Math.floor(v / 10); return t >= end ? {fin: v} : {v: Math.floor(Math.max(0, t) / 1000)}; }, dur: v => Math.floor(v / 10) + 300,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('volleyball')} ${esc(PLACE_GAMES.prisonnier.fmt(s.fin))}</span>` : `<span class="mv-txt">${s.wait ? '…' : (s.v || 0) + ' s'}</span>`, scene: prisonScene,
};

// ================================================================ 11. LE COLLÈGE : « Le contrôle surprise »
// Du calcul mental, le plus vite possible : 4 réponses, une seule bonne. Une bonne : +1, une fausse : −1. 20 secondes.
const CT_DUR = 20;
function controlePlan(seed) {
  const r = mulberry(seed), I = (a, b) => a + Math.floor(r() * (b - a + 1)), out = [];
  for (let i = 0; i < 40; i++) {
    let s, c;
    if (i < 4) { if (r() < .6) { const a = I(3, 19), b = I(2, 15); s = `${a} + ${b}`; c = a + b; } else { const a = I(10, 30), b = I(2, a - 1); s = `${a} − ${b}`; c = a - b; } }
    else if (i < 9) { const a = I(3, 9), b = I(3, 9); s = `${a} × ${b}`; c = a * b; }
    else if (i < 14) { const k = r(); if (k < .35) { const a = I(14, 68), b = I(13, 49); s = `${a} + ${b}`; c = a + b; } else if (k < .7) { const b = I(3, 9), c0 = I(3, 9); s = `${b * c0} ÷ ${b}`; c = c0; } else { const a = I(42, 95), b = I(13, a - 8); s = `${a} − ${b}`; c = a - b; } }
    else { const k = r(); if (k < .4) { const a = I(3, 9), b = I(3, 9), d = I(2, 12); s = `${a} × ${b} + ${d}`; c = a * b + d; } else if (k < .7) { const a = I(11, 15), b = I(3, 7); s = `${a} × ${b}`; c = a * b; } else { const a = I(120, 250), b = I(35, 99); s = `${a} − ${b}`; c = a - b; } }
    const opts = new Set([c]), cand = [c + 1, c - 1, c + 10, c - 10, c + 2, c - 2, +String(c).split('').reverse().join(''), c + 5, c - 5];
    while (opts.size < 4) { const x = cand[Math.floor(r() * cand.length)]; if (x >= 0 && x !== c) opts.add(x); else opts.add(c + 3 + Math.floor(r() * 9)); }
    out.push({s, c, o: [...opts].sort(() => r() - .5)});
  }
  return out;
}
const ctNote = pts => Math.max(0, Math.min(20, Math.round(pts * 1.5)));
function controleScene(cfg, q) {
  let W, H, P, S, fx, ban, plan = null; const L = mkLoud();
  const btn = k => ({x: W * (k % 2 ? .73 : .27), y: H * (.66 + Math.floor(k / 2) * .15), w: W * .4, h: H * .12});
  function answer(k, t) {
    if (S.lock > t) return;
    const pb = P[S.i], ok = pb.o[k] === pb.c; S.last = {k, t, ok, i: S.i};
    if (ok) { S.good++; S.streak++; popTxt(btn(k).x, btn(k).y - 40, S.streak >= 3 ? `+1 · série ${S.streak}` : '+1', MGOOD); L.snd('ding', Math.min(6, S.streak)); L.vib(10); S.lock = t + .3; }
    else { S.bad++; S.streak = 0; popTxt(btn(k).x, btn(k).y - 40, '−1', MBAD); L.snd('buzz'); L.vib(70); S.lock = t + .75; }
    S.next = S.lock;
  }
  return {
    dur: CT_DUR, hint: 'Touche la bonne réponse, le plus vite possible',
    init(w, h) { W = w; H = h; P = controlePlan(cfg.seed); S = {i: 0, good: 0, bad: 0, streak: 0, last: null, lock: 0, next: 0}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode) return;
      for (let k = 0; k < 4; k++) { const b = btn(k); if (Math.abs(x - b.x) < b.w / 2 && Math.abs(y - b.y) < b.h / 2) { answer(k, t); return; } }
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (S.last && S.last.i === S.i && t >= S.next) S.i++;
      if (this.mode === 'ai' && plan) { const a = plan[S.i]; if (a && S.lock <= t && t >= a.t) { const pb = P[S.i]; answer(a.ok ? pb.o.indexOf(pb.c) : pb.o.findIndex(x => x !== pb.c), t); } }
    },
    draw(g, t, done) {
      const dt = 1 / 60;
      // la copie : papier Seyès, marge rouge
      g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#c6d8f0'; g.lineWidth = 1; for (let y = H * .05; y < H; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      g.strokeStyle = '#8fb0e0'; for (let y = H * .05; y < H; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      for (let x = W * .12; x < W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.strokeStyle = '#e3ecf8'; g.stroke(); }
      line(g, W * .1, 0, W * .1, H, '#e8737a', 2);
      txf(g, 'Contrôle surprise', W * .14, H * .055, W * .06, '#1d3a8a', {a: 'left', w: 700});
      txf(g, 'Collège Jean Lurçat · calcul mental', W * .14, H * .1, W * .036, '#6b7a99', {a: 'left', w: 500});
      txf(g, `Question ${S.i + 1}`, W * .94, H * .055, W * .036, '#6b7a99', {a: 'right', w: 600});
      // la question
      const pb = P[S.i], sh = S.last && S.last.i === S.i && !S.last.ok ? Math.sin((t - S.last.t) * 50) * 5 * clamp01(1 - (t - S.last.t) / .4) : 0;
      tx(g, pb.s + ' = ?', W / 2 + sh, H * .33, Math.min(W * .13, 52), '#1d2556', {st: false});
      if (S.streak >= 3) { rr(g, W / 2 - W * .18, H * .43, W * .36, H * .055, 14, '#ffd23f'); txf(g, `Série de ${S.streak} !`, W / 2, H * .458, W * .045, '#7a4a00', {w: 700}); }
      // les 4 réponses
      for (let k = 0; k < 4; k++) {
        const b = btn(k), L0 = S.last && S.last.i === S.i ? S.last : null, mine = L0 && L0.k === k, good = L0 && pb.o[k] === pb.c && !L0.ok;
        const fill = mine ? (L0.ok ? '#36c46a' : '#e94f4f') : good ? '#bdf0cc' : '#ffffff';
        rr(g, b.x - b.w / 2, b.y - b.h / 2 + 5, b.w, b.h, 18, '#1d255633'); rr(g, b.x - b.w / 2, b.y - b.h / 2, b.w, b.h, 18, fill, '#1d2556', 3);
        tx(g, String(pb.o[k]), b.x, b.y + 1, Math.min(W * .1, 40), mine ? '#fff' : '#1d2556', {st: false});
      }
      if (S.last && t - S.last.t < .45) { const k = (t - S.last.t) / .45, b = btn(S.last.k); g.globalAlpha = 1 - k; if (S.last.ok) { g.strokeStyle = '#1f8a45'; g.lineWidth = 7; g.beginPath(); g.moveTo(b.x - 20, b.y - 60); g.lineTo(b.x - 6, b.y - 46); g.lineTo(b.x + 22, b.y - 78); g.stroke(); } g.globalAlpha = 1; }
      // la note, au stylo rouge
      const pts = Math.max(0, S.good - S.bad);
      g.save(); g.translate(W * .8, H * .2); g.rotate(-.12); g.beginPath(); g.ellipse(0, 0, W * .14, H * .045, 0, 0, Math.PI * 2); g.strokeStyle = '#d62828'; g.lineWidth = 2.5; g.stroke();
      tx(g, `${ctNote(pts)}/20`, 0, 1, W * .07, '#d62828', {st: false}); g.restore();
      fx.draw(g); ban.draw(g, W, H * .45, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.max(0, S.good - S.bad) * 100 + Math.min(99, S.good), live: () => Math.max(0, S.good - S.bad),
    scoreTxt: () => `${ic('exam')} ${Math.max(0, S.good - S.bad)}`, endTxt: v => `Note : ${ctNote(Math.floor(v / 100))}/20`,
    snap: t => [t, S.i, S.good, S.bad, S.streak, S.last ? S.last.k : -1, S.last ? S.last.t : -1, S.last && S.last.ok ? 1 : 0, S.last ? S.last.i : -1],
    apply(a) {
      const [, i, good, bad, streak, lk, lt, lok, li] = a;
      if (good > S.good) popTxt(W / 2, H * .5, '+1', MGOOD); if (bad > S.bad) popTxt(W / 2, H * .5, '−1', MBAD);
      Object.assign(S, {i, good, bad, streak, last: lk >= 0 ? {k: lk, t: lt, ok: !!lok, i: li} : null, next: 1e9});
    },
    ai(v, salt = 1) {                                          // un bot : ses bonnes et fausses réponses, à un rythme régulier
      const pts = Math.floor(v / 100), good = Math.max(pts, v % 100), bad = good - pts, n = good + bad, r = seedR(cfg, 231 + salt);
      const wrong = new Set([...Array(n).keys()].sort(() => r() - .5).slice(0, bad)), gap = (CT_DUR - 1.5) / Math.max(1, n + bad * .5);
      let t = .8; plan = [...Array(n)].map((_, i) => { const a = {t, ok: !wrong.has(i)}; t += gap * (a.ok ? 1 : 1.5) * (.85 + r() * .3); return a; });
    },
  };
}
PLACE_GAMES.controle = {
  name: 'Le contrôle surprise', rule: 'Interro de calcul mental au collège ! 4 réponses, une seule est bonne : touche-la le plus vite possible. Bonne réponse : +1, fausse : −1. Ça devient de plus en plus dur. 20 secondes.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => ctNote(Math.floor(v / 100)) + '/20', sub: v => (v % 100) + ' bonne' + (v % 100 > 1 ? 's' : '') + ' réponse' + (v % 100 > 1 ? 's' : ''),
  bot: () => { let gd = 0, bd = 0, t = .8; while (t < CT_DUR) { const ok = R() < .86 - gd * .012; if (ok) gd++; else bd++; t += (1.15 + R() * .9) * (ok ? 1 : 1.5) + gd * .03; } return Math.max(0, gd - bd) * 100 + Math.min(99, gd); },
  sim: progSim(v => Math.floor(v / 100), CT_DUR * 1000), dur: () => CT_DUR * 1000,
  viz: s => lanePts(ic('exam'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 16), scene: controleScene,
};

// ================================================================ 12. LES TOURS DE SAINT-LAURENT : « Le guetteur »
// Du haut des tours, tu surveilles la place du marché : trouve le pote demandé dans la foule, le plus vite possible !
// Attention, les autres potes sont aussi dans la foule… 3 manches.
const GT_ROUND = 8, GT_N = 3, GT_PEN = 1.5;
const GT_SKIN = ['#f1c7a5', '#e0ac85', '#c68863', '#8d5a3b', '#f6d5b8'], GT_HAIR = ['#2b1d14', '#5a3a22', '#a0692e', '#d9b25f', '#1a1a1a', '#7a4a2a', '#c0c0c0'];
const GT_SHIRT = ['#e63946', '#2a62d4', '#36c46a', '#ffd23f', '#9b5de5', '#f15bb5', '#00bbf9', '#f4a261', '#ffffff', '#3d405b'];
function guetteurPlan(seed, names) {
  const r = mulberry(seed), pool = names.filter(n => PHOTO[n]).sort(() => r() - .5);
  return [...Array(GT_N)].map((_, ri) => {
    const tgt = pool[ri % pool.length], decoys = pool.filter(n => n !== tgt), people = [];
    const n = 34 + ri * 8, nf0 = Math.min(decoys.length, 4 + ri * 2);
    for (let i = 0; i < n; i++) people.push({x: r(), y: r(), vx: (r() - .5) * .08, vy: (r() - .5) * .06, skin: GT_SKIN[Math.floor(r() * 5)], hair: GT_HAIR[Math.floor(r() * 7)], shirt: GT_SHIRT[Math.floor(r() * 10)], bald: r() < .12, hat: r() < .1});
    for (let i = 0; i < nf0; i++) people[i].who = decoys[i % decoys.length];
    people[nf0].who = tgt; people[nf0].tgt = true;
    return {tgt, people: people.sort(() => r() - .5)};
  });
}
const gtTri = v => { const m = ((v % 2) + 2) % 2; return m > 1 ? 2 - m : m; };
function guetteurScene(cfg, q) {
  let W, H, plan, S, fx, ban, ai = null; const L = mkLoud(), BG = {};
  const Z = () => ({x0: W * .05, x1: W * .95, y0: H * .2, y1: H * .9}), HR = () => W * .042;
  const at = (p, t) => { const z = Z(); return [lerp(z.x0 + HR(), z.x1 - HR(), gtTri(p.x + p.vx * t)), lerp(z.y0 + HR(), z.y1 - HR(), gtTri(p.y + p.vy * t))]; };
  const RD = () => plan[Math.min(GT_N - 1, S.r)];
  function found(t) { const e = t - S.phT; S.tot += e + S.pen; S.times.push(e + S.pen); S.ph = 'got'; S.phT = t; ban.show('Trouvé !', MGOOD, `${nf(e + S.pen, 1)} s`, .9); L.snd('quizOk'); L.vib(25); }
  function tapAt(x, y, t) {
    if (S.ph !== 'look') return;
    const P = RD(); let best = null;
    for (const p of P.people) { const [px, py] = at(p, t - S.phT), d = Math.hypot(px - x, py - y); if (d < HR() * 1.6 && (!best || d < best.d)) best = {p, d, px, py}; }
    if (!best) return;
    if (best.p.tgt) { S.hitP = [best.px, best.py]; found(t); fx.burst(best.px, best.py, 16, ['#ffd23f', '#ffffff', '#36c46a'], 160, .6, 0, 4); }
    else { S.pen += GT_PEN; S.wrongs++; popTxt(best.px, best.py - 30, best.p.who ? `Non, c’est ${best.p.who} !` : 'Raté !', MBAD); L.snd('buzz'); L.vib(60); }
  }
  return {
    dur: GT_N * (GT_ROUND + 1.9) + .5, hint: 'Touche le pote demandé dans la foule',
    init(w, h) { W = w; H = h; plan = guetteurPlan(cfg.seed, cfg.names || NAMES); S = {r: 0, ph: 'in', phT: 0, tot: 0, pen: 0, wrongs: 0, times: [], hitP: null}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode) return; tapAt(x, y, t); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'tv') return;
      const e = t - S.phT;
      if (this.mode === 'ai' && ai && S.ph === 'look' && e >= ai[S.r]) { const p = RD().people.find(x => x.tgt), [px, py] = at(p, e); S.hitP = [px, py]; found(t); }
      if (S.ph === 'in' && e >= .9) { S.ph = 'look'; S.phT = S.phT + .9; S.pen = 0; }
      else if (S.ph === 'look' && e >= GT_ROUND) { S.tot += GT_ROUND + S.pen; S.times.push(GT_ROUND + S.pen); const p = RD().people.find(x => x.tgt); S.hitP = at(p, e); S.ph = 'got'; S.phT = t; ban.show('Raté…', MBAD, `${RD().tgt} était là !`, 1); L.snd('quizKo'); }
      else if (S.ph === 'got' && e >= 1) { if (S.r >= GT_N - 1) { this.over = true; S.ph = 'end'; } else { S.r++; S.ph = 'in'; S.phT = t; S.hitP = null; } }
    },
    bar(t) { return S.ph === 'look' ? 1 - (t - S.phT) / GT_ROUND : S.ph === 'in' ? 1 : 0; },
    draw(g, t) {
      const dt = 1 / 60, z = Z(), P = RD();
      // la place pavée vue d'en haut, avec les étals du marché
      bgLayer(g, W, H, BG, 'place', g => {
        g.fillStyle = '#b9ae9a'; g.fillRect(0, 0, W, H);
        g.fillStyle = '#a89c86'; for (let y = z.y0, j = 0; y < z.y1; y += 14, j++) for (let x = z.x0 + (j % 2) * 9; x < z.x1; x += 18) rr(g, x, y, 15, 11, 4, (x * 7 + y * 3) % 5 < 2 ? '#a39780' : '#b2a690');
        for (const [x, c] of [[.1, '#e63946'], [.5, '#2a62d4'], [.9, '#36c46a']]) { rr(g, W * x - W * .12, z.y0 - H * .02, W * .24, H * .05, 4, c); g.fillStyle = '#ffffff55'; for (let i = 0; i < 6; i++) if (i % 2) g.fillRect(W * x - W * .12 + i * W * .04, z.y0 - H * .02, W * .04, H * .05); }
      });
      // la foule (de haut : épaules, cheveux) ; les potes, avec leur vraie tête
      const tt = S.ph === 'look' ? t - S.phT : S.ph === 'got' ? S.times[S.r] - S.pen : 0;
      if (S.ph === 'look' || S.ph === 'got') for (const p of P.people) {
        const [x, y] = at(p, Math.max(0, tt)), r0 = HR();
        ell(g, x + 3, y + 5, r0 * 1.25, r0 * .8, '#00000030'); ell(g, x, y + r0 * .45, r0 * 1.25, r0 * .75, p.shirt);
        if (p.who) face(g, p.who, x, y - r0 * .1, r0 * .92, 1.5);
        else { circ(g, x, y - r0 * .1, r0 * .92, p.skin); if (!p.bald) { g.beginPath(); g.arc(x, y - r0 * .1, r0 * .92, Math.PI * .95, Math.PI * 2.05); g.fillStyle = p.hair; g.fill(); } if (p.hat) { circ(g, x, y - r0 * .35, r0 * .8, '#3d405b'); } circ(g, x - r0 * .3, y + r0 * .05, r0 * .09, '#1d2556'); circ(g, x + r0 * .3, y + r0 * .05, r0 * .09, '#1d2556'); }
      }
      if (S.ph === 'got' && S.hitP) { const k = clamp01((t - S.phT) / .3); g.beginPath(); g.arc(S.hitP[0], S.hitP[1], HR() * (2.6 - k), 0, Math.PI * 2); g.strokeStyle = S.times[S.r] >= GT_ROUND ? MBAD : '#36c46a'; g.lineWidth = 5; g.stroke(); }
      // le parapet de la tour, en bas
      g.fillStyle = '#8c7f6a'; g.fillRect(0, H * .92, W, H * .08);
      for (let i = 0; i < 7; i++) rr(g, i * W / 6 - W * .05, H * .89, W * .1, H * .05, 3, '#9c8f78');
      // l'avis de recherche, en haut
      rr(g, W * .04, H * .015, W * .92, H * .15, 18, '#0d1450f2', '#ffd23f', 3);
      if (S.ph === 'in' || S.ph === 'look' || S.ph === 'got') {
        face(g, P.tgt, W * .17, H * .09, W * .085, 3);
        txf(g, `Manche ${S.r + 1}/${GT_N} · trouve`, W * .31, H * .06, W * .042, '#ffd23f', {a: 'left', w: 600});
        tx(g, P.tgt + ' !', W * .31, H * .11, Math.min(W * .085, 32), '#fff', {a: 'left', st: false});
      }
      if (S.ph === 'in') { g.fillStyle = '#0d1450aa'; g.fillRect(0, H * .17, W, H * .83); tx(g, `Où est ${P.tgt} ?`, W / 2, H * .5, W * .08, MGOLD, {sw: 6}); }
      if (S.ph === 'look' && S.pen) txf(g, `+${nf(S.pen, 1)} s de pénalité`, W * .92, H * .145, W * .034, '#ff9d8a', {a: 'right', w: 600});
      fx.draw(g); ban.draw(g, W, H * .55, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.round(S.tot * 1000), live: () => S.times.length,
    scoreTxt: () => `${ic('binoculars')} ${nf(S.tot, 1)} s`, endTxt: v => `${nf(v / 1000, 1)} s au total`,
    snap: t => [t, S.r, ['in', 'look', 'got', 'end'].indexOf(S.ph), S.phT, S.tot, S.pen, ...S.times],
    apply(a) {
      const [, r, ph, phT, tot, pen, ...times] = a, P = ['in', 'look', 'got', 'end'][ph] || 'in';
      if (P === 'got' && S.ph !== 'got') { const tm = times[r] || GT_ROUND, p = plan[Math.min(GT_N - 1, r)].people.find(x => x.tgt); S.hitP = at(p, tm - pen); ban.show(tm >= GT_ROUND ? 'Raté…' : 'Trouvé !', tm >= GT_ROUND ? MBAD : MGOOD, `${nf(tm, 1)} s`, .9); }
      if (P === 'in') S.hitP = null;
      Object.assign(S, {r, ph: P, phT, tot, pen, times});
    },
    ai(v, salt = 1) { const r = seedR(cfg, 251 + salt), tot = v / 1000, w = [...Array(GT_N)].map(() => .6 + r()), sw = w.reduce((a, b) => a + b); ai = w.map(x => Math.min(GT_ROUND - .05, Math.max(.6, tot * x / sw))); },
  };
}
PLACE_GAMES.guetteur = {
  name: 'Le guetteur', rule: 'Du haut des tours de Saint-Laurent, tu surveilles la place du marché : trouve le pote demandé dans la foule, le plus vite possible ! Attention, les autres potes sont là aussi : te tromper coûte 1,5 s. 3 manches.',
  cfg: () => ({seed: Math.floor(R() * 2e9), names: NAMES.slice()}), ok: v => Math.round(mgNum(v, 0, 99999, 99999)), key: v => -v,
  fmt: v => nf(v / 1000, 1) + ' s', sub: () => 'pour trouver les 3 potes',
  bot: () => { let s = 0; for (let i = 0; i < GT_N; i++) s += R() < .1 ? GT_ROUND : 1.4 + R() * 3.6 + (R() < .25 ? GT_PEN : 0); return Math.round(s * 1000); },
  sim: (v, c, t) => { const end = v + GT_N * 1900; return t >= end ? {fin: v} : {v: Math.min(GT_N - 1, Math.floor(Math.max(0, t) / (end / GT_N)))}; }, dur: v => v + GT_N * 1900 + 200,
  viz: s => s.fin !== undefined ? `<span class="mv-tag">${ic('binoculars')} ${nf(s.fin / 1000, 1)} s</span>` : `<span class="mv-dots">${[0, 1, 2].map(i => `<i class="${i < (s.v || 0) ? 'on' : ''}"></i>`).join('')}</span>`,
  scene: guetteurScene,
};

// ================================================================ LE LYCÉE : « Pile 5 secondes », sur la grande horloge de la façade
// L'aiguille part… et au bout d'1,5 s, les pigeons du lycée se posent sur l'horloge ! Touche STOP pile à 5,00 s.
function lyceeScene(cfg, q) {
  let W, H, S, fx, ban, aiStop = null; const L = mkLoud(), BG = {};
  const birds = [...Array(9)].map((_, i) => ({a: i / 9 * Math.PI * 2 + .3, r: .3 + (i % 3) * .28, s: .8 + (i % 4) * .12, side: i % 2 ? 1 : -1, d: i * .04}));
  const CX = () => W / 2, CY = () => H * .3, CR = () => W * .27;
  function stop(t) {
    if (S.stop >= 0) return;
    S.stop = Math.round(Math.min(9, t) * 1000); S.at = t;
    const d = Math.abs(S.stop - 5000);
    ban.show(d <= 50 ? 'Incroyable !' : d <= 150 ? 'Bien joué !' : d <= 400 ? 'Pas mal' : 'Raté…', d <= 150 ? MGOLD : d <= 400 ? '#ffffff' : MBAD, `écart ${mgSec(d)} s`, 1.3);
    L.snd('stamp'); L.vib(40); if (d <= 150) L.snd('quizOk');
    fx.burst(CX(), CY(), 12, ['#9aa0aa', '#ffffff', '#6e7480'], 220, .7, -120, 4);
  }
  return {
    dur: 10.6, hint: 'Touche l’écran pile à 5,00 secondes',
    init(w, h) { W = w; H = h; S = {stop: -1, at: 0}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode) return; stop(t); },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      if (this.mode === 'ai' && aiStop != null && S.stop < 0 && t * 1000 >= aiStop) stop(aiStop / 1000);
      if (this.mode !== 'tv' && S.stop < 0 && t >= 9) stop(9);
      if (S.stop >= 0 && t - S.at > 1.4) this.over = true;
    },
    bar: () => 1,
    draw(g, t) {
      const dt = 1 / 60, cx = CX(), cy = CY(), R0 = CR(), run = S.stop < 0 ? t : S.stop / 1000;
      bgLayer(g, W, H, BG, 'lycee', g => {
      // le ciel, la façade classique en pierre du lycée
      g.fillStyle = vgrad(g, 0, H, ['#8fc7ef', '#d7eefc']); g.fillRect(0, 0, W, H);
      g.fillStyle = '#e8dcc3'; g.fillRect(W * .04, H * .2, W * .92, H * .8);
      g.fillStyle = '#d9cbb0'; g.beginPath(); g.moveTo(W * .12, H * .2); g.lineTo(W / 2, H * .03); g.lineTo(W * .88, H * .2); g.closePath(); g.fill();
      g.strokeStyle = '#bfae8e'; g.lineWidth = 3; g.stroke();
      line(g, W * .04, H * .2, W * .96, H * .2, '#bfae8e', 5);
      for (let row = 0; row < 3; row++) for (let i = 0; i < 6; i++) {                                  // les fenêtres
        const x = W * (.09 + i * .145), y = H * (.6 + row * .12);
        if (row === 2 && (i === 2 || i === 3)) continue;
        rr(g, x, y, W * .09, H * .085, 3, '#4a6a8a', '#bfae8e', 3); line(g, x + W * .045, y, x + W * .045, y + H * .085, '#bfae8e', 2); line(g, x, y + H * .04, x + W * .09, y + H * .04, '#bfae8e', 2);
      }
      rr(g, W * .37, H * .84, W * .26, H * .16, 6, '#5a3a22'); g.beginPath(); g.arc(W / 2, H * .84, W * .13, Math.PI, 0); g.fillStyle = '#5a3a22'; g.fill();
      rr(g, W * .2, H * .51, W * .6, H * .055, 6, '#fbf6ea', '#bfae8e', 2); txf(g, 'LYCÉE JEAN LURÇAT', W / 2, H * .538, W * .048, '#4a3a22', {w: 700});
      line(g, W * .86, H * .02, W * .86, H * .2, '#666', 3);                                              // le drapeau
      circ(g, cx, cy, R0 + 12, '#6b5a43'); circ(g, cx, cy, R0 + 6, '#c9a34a'); circ(g, cx, cy, R0, '#fbf8ef');
      for (let i = 0; i < 100; i++) { const a = -Math.PI / 2 + i / 100 * Math.PI * 2, big = i % 10 === 0; line(g, cx + Math.cos(a) * R0 * (big ? .82 : .9), cy + Math.sin(a) * R0 * (big ? .82 : .9), cx + Math.cos(a) * R0 * .96, cy + Math.sin(a) * R0 * .96, i === 50 ? '#c8102e' : '#333', big ? 3 : 1); if (big) tx(g, String(i / 10), cx + Math.cos(a) * R0 * .68, cy + Math.sin(a) * R0 * .68, R0 * .16, i === 50 ? '#c8102e' : '#333', {st: false}); }
      });
      const wv = Math.sin(t * 5) * 3; for (const [k, c] of [[0, '#1450b8'], [1, '#ffffff'], [2, '#e02b3a']]) { g.fillStyle = c; g.fillRect(W * .86 + k * W * .04, H * .025 + wv * (k / 3), W * .04, H * .045); }
      // la grande horloge, graduée en secondes (un tour = 10 s) : le cadran est dans le décor
      if (S.stop >= 0) { const a0 = -Math.PI / 2 + Math.PI, a1 = -Math.PI / 2 + run / 10 * Math.PI * 2; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R0 * .95, Math.min(a0, a1), Math.max(a0, a1)); g.closePath(); g.fillStyle = Math.abs(S.stop - 5000) <= 150 ? '#ffd23f88' : '#ff6a5566'; g.fill(); }
      const ah = -Math.PI / 2 + run / 10 * Math.PI * 2, hideH = S.stop < 0 ? clamp01((t - 1.5) / .25) : 0;      // une fois les pigeons posés, plus d'aiguille
      if (hideH < 1) { g.globalAlpha = 1 - hideH; line(g, cx - Math.cos(ah) * R0 * .15, cy - Math.sin(ah) * R0 * .15, cx + Math.cos(ah) * R0 * .9, cy + Math.sin(ah) * R0 * .9, '#c8102e', 4); g.globalAlpha = 1; }
      circ(g, cx, cy, 8, '#222');
      // les pigeons du lycée : ils se posent sur l'horloge à 1,5 s… et s'envolent au STOP
      const land = clamp01((t - 1.5) / .4), gone = S.stop >= 0 ? clamp01((t - S.at) / .5) : 0;
      if (land > 0) for (const b of birds) {
        const k = clamp01((land - b.d) / (1 - b.d)), fly = 1 - easeOut(k), x = cx + Math.cos(b.a) * b.r * R0 + b.side * fly * W * .8 + gone * b.side * W * .9, y = cy + Math.sin(b.a) * b.r * R0 - fly * H * .1 - gone * H * .5;
        const s = R0 * .36 * b.s, flap = (fly > .02 || gone > 0) ? Math.sin(t * 30 + b.a * 5) : 0;
        g.save(); g.translate(x, y); g.scale(b.side, 1);
        ell(g, 0, 0, s * .55, s * .38, '#8d939e'); circ(g, s * .42, -s * .2, s * .22, '#7c828d'); ell(g, s * .42, -s * .05, s * .14, s * .1, '#5fa88a');
        g.beginPath(); g.moveTo(s * .62, -s * .2); g.lineTo(s * .76, -s * .14); g.lineTo(s * .62, -s * .1); g.fillStyle = '#e8a33a'; g.fill(); circ(g, s * .48, -s * .26, s * .04, '#ff6a2a');
        g.beginPath(); g.moveTo(-s * .1, -s * .05); g.lineTo(-s * .55, -s * (.15 + flap * .45)); g.lineTo(-s * .45, s * .12); g.closePath(); g.fillStyle = '#6e7480'; g.fill();
        g.beginPath(); g.moveTo(-s * .5, s * .05); g.lineTo(-s * .8, s * .2); g.lineTo(-s * .5, s * .22); g.fillStyle = '#5c6270'; g.fill();
        g.restore();
      }
      // l'afficheur et le gros bouton STOP
      rr(g, W * .3, H * .405, W * .4, H * .075, 12, '#16161c', '#5a5a66', 2);
      tx(g, S.stop >= 0 ? mgSec(S.stop) + ' s' : t < 1.5 ? mgSec(t * 1000) + ' s' : '?,?? s', W / 2, H * .443, W * .07, S.stop >= 0 ? '#ffd23f' : '#ff4d4d', {st: false});
      if (S.stop < 0 && !this.mode) { const pz = 1 + Math.sin(t * 6) * .02; g.save(); g.translate(W / 2, H * .9); g.scale(pz, pz); rr(g, -W * .3, -H * .045 + 6, W * .6, H * .09, 22, '#8f1515'); rr(g, -W * .3, -H * .045, W * .6, H * .09, 22, '#e63946'); tx(g, 'STOP', 0, 1, W * .09, '#fff', {st: false}); g.restore(); }
      fx.draw(g); ban.draw(g, W, H * .68, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.stop >= 0 ? S.stop : 9000, live: () => S.stop >= 0 ? 1 : 0,
    scoreTxt: () => `${ic('timer')} ${S.stop >= 0 ? mgSec(S.stop) : '?,??'} s`, endTxt: v => `${mgSec(v)} s`,
    snap: t => [t, S.stop],
    apply(a) { if (a[1] >= 0 && S.stop < 0) { S.stop = a[1]; S.at = a[0]; const d = Math.abs(S.stop - 5000); ban.show(d <= 150 ? 'Bien joué !' : 'Raté…', d <= 150 ? MGOLD : MBAD, `écart ${mgSec(d)} s`, 1.3); } },
    ai(v) { aiStop = v; },
  };
}
Object.assign(MINI.chrono, {rule: 'L’aiguille de la grande horloge du lycée démarre… et au bout d’1,5 s, les pigeons se posent dessus ! Touche l’écran le plus près possible de 5,00 s.', play: (cfg, send, head, q) => runCanvas(head, lyceeScene(cfg, q), send)});
TV_SCENE.chrono = lyceeScene;
