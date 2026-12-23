// ================================================================ 7. LE STADE : « La transformation »
// 5 pénalités de rugby, de plus en plus loin et de plus en plus de côté, avec du vent.
// Glisse le ballon vers les poteaux : la longueur du geste = la force, la direction = la visée.
const TF_N = 5, TF_FLY = 1.15, TF_AIM = 6;
function transfoPlan(seed) { const r = mulberry(seed); return [...Array(TF_N)].map((_, i) => ({off: i === 0 ? 0 : (r() < .5 ? -1 : 1) * (.08 + r() * .16 + i * .02), dist: .2 + i * .17 + r() * .06, wind: i === 0 ? 0 : Math.round((r() * 2 - 1) * (1 + i * .5) * 10) / 10})); }
function transfoScene(cfg, q) {
  let W, H, kicks, S, fx, ban, start = null, plan = null; const L = mkLoud();
  const col = pcol(q);
  const K = () => kicks[Math.min(TF_N - 1, S.i)];
  const postX = k => W / 2 - k.off * W * .9, postS = k => 1.25 - k.dist * .75, gap = k => W * .15 * postS(k);
  const BALL = () => [W / 2, H * .86];
  function kick(t, dx, dy) {
    const k = K(), p = -dy / (H * .38), need = .55 + k.dist * .5;
    const lat = dx * 1.05 + k.wind * W * .035, x1 = W / 2 + lat;
    const err = Math.abs(x1 - postX(k)) / gap(k);
    S.fly = {t0: t, x1, p, ok: p >= need && err < 1, short: p < need, acc: Math.max(0, 1 - err)};
    L.snd('kick'); L.vib(20);
  }
  function result(t) {
    const f = S.fly; S.done.push(f.ok ? 1 : 0);
    if (f.ok) { S.goals++; S.acc += f.acc; ban.show('Transformée !', MGOOD, f.acc > .8 ? 'en plein milieu' : null, 1); L.snd('cheer', 1.8, .26); L.vib(30); fx.burst(postX(K()), H * .25, 22, ['#ffd23f', '#ffffff', '#e63946', '#2a62d4'], 200, .9, 260, 4); }
    else { ban.show(f.short ? 'Trop court !' : 'À côté !', MBAD, null, 1); L.snd('ooh'); }
    S.ph = 'res'; S.phT = t;
  }
  return {
    dur: TF_N * (TF_AIM + TF_FLY + 1) + 1, hint: 'Glisse le ballon vers les poteaux et lâche',
    init(w, h) { W = w; H = h; kicks = transfoPlan(cfg.seed); S = {i: 0, ph: 'aim', phT: 0, goals: 0, acc: 0, fly: null, done: []}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) { if (this.mode || S.ph !== 'aim') return; start = [x, y]; },
    up(x, y, t) {
      if (this.mode || !start || S.ph !== 'aim') return;
      const dx = x - start[0], dy = y - start[1]; start = null;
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
      if (S.ph === 'aim' && e >= TF_AIM) { S.fly = {t0: t, x1: W / 2, p: 0, ok: false, short: true, acc: 0}; S.ph = 'fly'; S.phT = t - TF_FLY; }
      else if (S.ph === 'fly' && e >= TF_FLY) result(t);
      else if (S.ph === 'res' && e >= 1.2) { S.i++; S.fly = null; if (S.i >= TF_N) { this.over = true; S.ph = 'end'; } else { S.ph = 'aim'; S.phT = t; } }
    },
    bar(t) { return S.ph === 'aim' ? 1 - (t - S.phT) / TF_AIM : 0; },
    draw(g, t) {
      const dt = 1 / 60, k = K(), px = postX(k), ps = postS(k), hz = H * .34;
      g.fillStyle = vgrad(g, 0, hz, ['#3d7fd1', '#9fd0f7']); g.fillRect(0, 0, W, hz);
      // la tribune (d'un seul côté), pleine de monde
      g.fillStyle = '#8a8f99'; g.beginPath(); g.moveTo(0, hz * .35); g.lineTo(W * .62, hz * .55); g.lineTo(W * .62, hz); g.lineTo(0, hz); g.closePath(); g.fill();
      g.fillStyle = '#5b2a86'; g.beginPath(); g.moveTo(0, hz * .25); g.lineTo(W * .66, hz * .5); g.lineTo(W * .66, hz * .56); g.lineTo(0, hz * .35); g.closePath(); g.fill();
      const fans = ['#e63946', '#ffffff', '#2a62d4', '#ffd23f', '#f4a261'];
      for (let i = 0; i < 70; i++) { const u = (i * 37 % 100) / 100, v = (i * 53 % 100) / 100, x = u * W * .6, y = lerp(hz * (.4 + u * .22), hz * .95, v); circ(g, x, y + (S.ph === 'res' && S.fly && S.fly.ok ? -Math.abs(Math.sin(t * 12 + i)) * 4 : 0), 2.6, fans[i % 5]); }
      // le terrain, rayé, en perspective
      g.fillStyle = '#3f9b45'; g.fillRect(0, hz, W, H - hz);
      for (let i = 0; i < 9; i++) { const y0 = hz + (H - hz) * Math.pow(i / 9, 1.6), y1 = hz + (H - hz) * Math.pow((i + .5) / 9, 1.6); g.fillStyle = '#48a94e'; g.fillRect(0, y0, W, y1 - y0); }
      g.strokeStyle = '#ffffffcc'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, hz + 4); g.lineTo(W, hz + 4); g.stroke();
      line(g, W * .02, H, W * .3, hz + 4, '#ffffff99', 2); line(g, W * .98, H, W * .7, hz + 4, '#ffffff99', 2);
      // les poteaux en H
      const by = hz + 6, gw = gap(k), ph = H * .27 * ps, cb = by - H * .1 * ps;
      line(g, px - gw, by, px - gw, by - ph, '#ffffff', 5 * ps); line(g, px + gw, by, px + gw, by - ph, '#ffffff', 5 * ps); line(g, px - gw, cb, px + gw, cb, '#ffffff', 5 * ps);
      rr(g, px - gw - 5 * ps, by - H * .03 * ps, 10 * ps, H * .03 * ps, 2, '#e63946'); rr(g, px + gw - 5 * ps, by - H * .03 * ps, 10 * ps, H * .03 * ps, 2, '#e63946');
      // le vent : une flamme en haut du poteau + l'indication
      const wv = k.wind, fl = px + gw, fy = by - ph;
      g.beginPath(); g.moveTo(fl, fy); g.lineTo(fl + wv * 9 + (wv >= 0 ? 4 : -4) + Math.sin(t * 9) * 2, fy + 5); g.lineTo(fl, fy + 10); g.closePath(); g.fillStyle = '#ffd23f'; g.fill();
      rr(g, W * .66, H * .035, W * .31, H * .06, 12, '#0d1450cc');
      txf(g, Math.abs(wv) < .2 ? 'Pas de vent' : `Vent ${wv > 0 ? '→' : '←'} ${nf(Math.abs(wv), 1)}`, W * .815, H * .066, W * .04, '#fff', {w: 700});
      rr(g, W * .03, H * .035, W * .3, H * .06, 12, '#0d1450cc'); txf(g, `Tir ${Math.min(TF_N, S.i + 1)}/${TF_N}`, W * .18, H * .066, W * .045, '#fff', {w: 700});
      for (let i = 0; i < TF_N; i++) circ(g, W * (.38 + i * .055), H * .066, 7, S.done[i] === 1 ? '#36c46a' : S.done[i] === 0 ? '#e63946' : '#ffffff55');
      // le ballon (ovale), sur son tee ou en vol, en tournant
      const [bx, byy] = BALL(); let x = bx, y = byy, s = W * .07, rot = 0;
      if (S.fly && S.ph !== 'aim') {
        const f = S.fly, u = clamp01((t - f.t0) / TF_FLY), pw = Math.min(1.25, f.p);
        x = lerp(bx, f.x1, u); y = lerp(byy, f.short ? by - H * .02 : cb - H * .07 * ps, u) - Math.sin(u * Math.PI) * H * .3 * pw; s = W * .07 * (1 - .78 * u); rot = u * 14;
        if (f.short && u > .7) y += (u - .7) * H * .2;
      }
      ell(g, x, (S.ph === 'aim' ? byy : y) + s * .7, s * .8, s * .18, '#00000033');
      if (S.ph === 'aim') { g.beginPath(); g.moveTo(bx - 10, byy + s * .7); g.lineTo(bx + 10, byy + s * .7); g.lineTo(bx + 5, byy + s * .3); g.lineTo(bx - 5, byy + s * .3); g.closePath(); g.fillStyle = '#ff8a1e'; g.fill(); }
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, .62 + .38 * Math.abs(Math.cos(rot)));
      ell(g, 0, 0, s * .62, s, '#f4efe6'); ell(g, 0, 0, s * .62, s * .18, col); line(g, 0, -s * .45, 0, s * .45, '#c9c2b5', 1.5);
      g.restore();
      if (S.ph === 'aim' && S.i === 0 && !start) { const kk = (t % 1.3) / 1.3; g.globalAlpha = 1 - kk; line(g, bx, byy - W * .1, bx, byy - W * .1 - kk * H * .2, '#ffffff', 5); g.globalAlpha = 1; }
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .1); drawPops(g, dt);
    },
    value: () => S.goals * 1000 + Math.min(999, Math.round(S.acc * 199)), live: () => S.goals,
    scoreTxt: () => `${ic('football')} ${S.goals}/${TF_N}`, endTxt: v => `${Math.floor(v / 1000)} transformation${Math.floor(v / 1000) > 1 ? 's' : ''}`,
    snap: t => { const f = S.fly; return [t, S.i, ['aim', 'fly', 'res', 'end'].indexOf(S.ph), S.phT, S.goals, f ? f.t0 : -1, f ? f.x1 / W : 0, f ? f.p : 0, f && f.ok ? 1 : 0, f && f.short ? 1 : 0, ...S.done]; },
    apply(a) {
      const [, i, ph, phT, goals, ft0, fx1, fp, ok, short, ...done] = a;
      const P = ['aim', 'fly', 'res', 'end'][ph] || 'aim';
      if (P === 'res' && S.ph !== 'res') { ban.show(ok ? 'Transformée !' : short ? 'Trop court !' : 'À côté !', ok ? MGOOD : MBAD, null, 1); if (ok) fx.burst(postX(K()), H * .25, 22, ['#ffd23f', '#ffffff', '#e63946'], 200, .9, 260, 4); }
      S.i = i; S.ph = P; S.phT = phT; S.goals = goals; S.done = done;
      S.fly = ft0 >= 0 ? {t0: ft0, x1: fx1 * W, p: fp, ok: !!ok, short: !!short} : null;
    },
    ai(v, salt = 1) {                                          // un bot : ses buts, et des tirs ratés (trop courts ou à côté)
      const G = Math.floor(v / 1000), r = seedR(cfg, 151 + salt), win = new Set([0, 1, 2, 3, 4].sort(() => r() - .5).slice(0, G));
      plan = kicks.map((k, i) => win.has(i) ? {t: 1 + r() * 1.6, dx: (r() - .5) * .6} : {t: 1.2 + r() * 2, dx: (r() < .5 ? -1 : 1) * (1.2 + r() * .5), short: r() < .35});
    },
  };
}
PLACE_GAMES.transfo = {
  name: 'La transformation', rule: '5 tirs au but, de plus en plus loin et de côté. Glisse le ballon vers les poteaux et lâche : la longueur du geste règle la force, la direction règle la visée. Attention au vent !',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 5999, 0)), key: v => v,
  fmt: v => Math.floor(v / 1000) + '/' + TF_N, sub: v => Math.floor(v / 1000) ? 'précision ' + Math.min(100, Math.round((v % 1000) / 199 / Math.floor(v / 1000) * 100)) + ' %' : 'aucun but',
  bot: () => { let gl = 0, acc = 0; for (let i = 0; i < TF_N; i++) if (R() < .78 - i * .1) { gl++; acc += .4 + R() * .55; } return gl * 1000 + Math.min(999, Math.round(acc * 199)); },
  sim: (v, c, t) => { const end = TF_N * 3600; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 1000) * Math.max(0, t) / end)}; }, dur: () => TF_N * 3600 + 200,
  viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 1000) : s.v || 0; return `<span class="mv-dots">${[0, 1, 2, 3, 4].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`; },
  scene: transfoScene,
};

// ================================================================ 8. LA MAIRIE : « Le tampon »
// Les papiers défilent sur le bureau du maire : tamponne seulement ceux qui sont SIGNÉS et PROPRES.
// Pas de signature, ou une tache de bière ? On ne tamponne pas !
const TP_DOCS = ['Acte de naissance', 'Permis de construire', 'Demande de terrasse', 'Permis de pêche', 'Inscription à la cantine', 'Carte d’électeur', 'Déclaration de chien', 'Fête de la musique', 'Tournoi de pétanque', 'Buvette du stade', 'Demande de mariage', 'Carte grise de quad'];
const TP_N = 18;
function tamponPlan(seed) {
  const r = mulberry(seed), out = []; let t = .6;
  for (let i = 0; i < TP_N; i++) {
    const d = Math.max(.95, 1.75 - i * .05), bad = i > 0 && r() < .42 ? (r() < .55 ? 'sign' : 'tache') : '';
    out.push({t, d, bad, doc: TP_DOCS[Math.floor(r() * TP_DOCS.length)], seed: Math.floor(r() * 1e6)});
    t += d + .3;
  }
  return out;
}
function tamponScene(cfg, q) {
  let W, H, pap, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const cur = t => { for (let i = 0; i < pap.length; i++) { const p = pap[i]; if (t >= p.t - .25 && t < p.t + p.d + .25) return i; } return -1; };
  function stamp(i, t) {
    const p = pap[i]; if (!p || S.st.has(i)) return;
    S.st.add(i); S.hit = {i, t};
    if (p.bad) { S.score -= 2; S.errs++; popTxt(W / 2, H * .3, '−2', MBAD); ban.show(p.bad === 'sign' ? 'Pas signé !' : 'Taché !', MBAD, null, .8); L.snd('buzz'); L.vib([50, 30, 50]); }
    else { S.score++; S.good++; popTxt(W / 2, H * .3, '+1', MGOOD); L.snd('stamp'); L.vib(25); fx.burst(W * .45, H * .55, 10, ['#c8102e', '#e94f64'], 120, .4, 0, 3); }
  }
  function drawPaper(g, p, x, y, w, h, t, stamped) {
    const r = mulberry(p.seed);
    g.save(); g.translate(x, y); g.rotate((r() - .5) * .06);
    rr(g, -w / 2 + 5, -h / 2 + 7, w, h, 4, '#00000040'); rr(g, -w / 2, -h / 2, w, h, 4, '#fffdf7');
    txf(g, 'RÉPUBLIQUE FRANÇAISE', 0, -h * .405, w * .055, '#1d2a6b', {w: 700});
    rr(g, -w * .075, -h * .49, w * .05, h * .04, 1, '#1450b8'); rr(g, -w * .025, -h * .49, w * .05, h * .04, 1, '#ffffff', '#ccc', .5); rr(g, w * .025, -h * .49, w * .05, h * .04, 1, '#e02b3a');
    txf(g, 'Mairie de Saint-Céré', 0, -h * .35, w * .05, '#555', {w: 500});
    tx(g, p.doc, 0, -h * .24, Math.min(w * .085, 21), '#1d2556', {st: false});
    for (let i = 0; i < 5; i++) { const ly = -h * .1 + i * h * .1; txf(g, ['Nom :', 'Adresse :', 'Né(e) le :', 'Motif :', 'Fait à :'][i], -w * .4, ly, w * .045, '#777', {a: 'left', w: 500}); line(g, -w * .12, ly + 4, w * .42, ly + 4, '#d0cdc4', 1); g.strokeStyle = '#2b4aa0'; g.lineWidth = 1.4; g.beginPath(); let sx = -w * .1; g.moveTo(sx, ly); for (let k = 0; k < 6 + r() * 8; k++) { sx += w * .035; g.lineTo(sx, ly - 2 + r() * 4); } g.stroke(); }
    txf(g, 'Signature :', w * .05, h * .36, w * .045, '#777', {a: 'left', w: 500});
    if (p.bad !== 'sign') { g.strokeStyle = '#1b3fa0'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(w * .12, h * .44); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * (.15 + k * .04), h * (.38 + (k % 2 ? .1 : -.02)), w * (.17 + k * .04), h * .43); g.stroke(); }
    else { line(g, w * .1, h * .45, w * .42, h * .45, '#d0cdc4', 1); }
    if (p.bad === 'tache') { const tx0 = (r() - .5) * w * .4, ty0 = (r() - .2) * h * .3; g.beginPath(); g.arc(tx0, ty0, w * .14, 0, Math.PI * 2); g.strokeStyle = '#b07a2a99'; g.lineWidth = 6; g.stroke(); circ(g, tx0 + w * .05, ty0 + w * .03, w * .07, '#c9963f55'); circ(g, tx0 - w * .08, ty0 + w * .1, w * .03, '#c9963f66'); }
    if (stamped) {                                                                                    // le coup de tampon
      const k = clamp01((t - stamped) / .12), sc = 1.6 - .6 * k;
      g.save(); g.translate(w * .12, h * .12); g.rotate(-.25); g.scale(sc, sc); g.globalAlpha = .9 * k;
      rr(g, -w * .28, -h * .07, w * .56, h * .14, 8, null, p.bad ? '#5a5a5a' : '#c8102e', 4);
      tx(g, p.bad ? 'ANNULÉ' : 'APPROUVÉ', 0, 1, w * .085, p.bad ? '#5a5a5a' : '#c8102e', {st: false});
      g.restore();
    }
    g.restore();
  }
  return {
    dur: 0, hint: 'Touche pour tamponner · seulement les papiers signés et propres',
    init(w, h) { W = w; H = h; pap = tamponPlan(cfg.seed); this.dur = pap[pap.length - 1].t + pap[pap.length - 1].d + .6; S = {score: 0, good: 0, errs: 0, st: new Set(), hit: null, miss: new Set()}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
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
      pap.forEach((p, i) => { if (!S.miss.has(i) && t > p.t + p.d) { S.miss.add(i); if (!p.bad && !S.st.has(i)) { popTxt(W * .2, H * .5, 'Oublié !', '#c9c2b2'); } } });
    },
    draw(g, t) {
      const dt = 1 / 60;
      bgLayer(g, W, H, BG, 'bureau', g => {
      g.fillStyle = vgrad(g, 0, H, ['#6b3e22', '#4e2b16']); g.fillRect(0, 0, W, H);                   // le bureau en bois
      g.strokeStyle = '#ffffff0a'; g.lineWidth = 2; for (let i = 0; i < 18; i++) { g.beginPath(); g.moveTo(0, i * H / 18 + Math.sin(i) * 6); g.bezierCurveTo(W * .3, i * H / 18 + 8, W * .7, i * H / 18 - 8, W, i * H / 18 + Math.cos(i) * 6); g.stroke(); }
      rr(g, W * .06, H * .03, W * .88, H * .1, 14, '#f4f1ea', '#c9c2b2', 2);                         // l'en-tête : la règle
      txf(g, 'Tamponne seulement les papiers', W / 2, H * .062, W * .043, '#1d2556', {w: 700});
      txf(g, 'SIGNÉS et PROPRES', W / 2, H * .1, W * .05, '#c8102e', {w: 700});
      // le pot à crayons, la Marianne, un café : le décor
      rr(g, W * .85, H * .86, W * .1, H * .09, 6, '#2a62d4'); for (const [dx, c] of [[.87, '#ffd23f'], [.9, '#e63946'], [.92, '#36c46a']]) line(g, W * dx, H * .86, W * (dx - .01), H * .82, c, 4);
      circ(g, W * .7, H * .93, W * .045, '#ffffff'); circ(g, W * .7, H * .93, W * .033, '#5a3218');
      });
      for (let i = 0; i < pap.length; i++) {
        const p = pap[i]; if (t < p.t - .25 || t > p.t + p.d + .25) continue;
        const u = t < p.t ? (t - p.t + .25) / .25 : t > p.t + p.d ? 1 + (t - p.t - p.d) / .25 : 1;
        const x = u <= 1 ? lerp(W * 1.6, W / 2, easeOut(u)) : lerp(W / 2, -W * .6, easeIO(u - 1)), st = S.st.has(i) ? (S.hit && S.hit.i === i ? S.hit.t : t - 1) : 0;
        drawPaper(g, p, x, H * .5, W * .78, H * .58, t, st);
        if (t >= p.t && t <= p.t + p.d) { const k = 1 - (t - p.t) / p.d; rr(g, W * .2, H * .815, W * .6 * k, 6, 3, k < .3 ? MBAD : '#ffd23f'); }
      }
      // le tampon, qui descend quand on tape
      const ht = S.hit ? t - S.hit.t : 9, down = ht < .15 ? Math.sin(ht / .15 * Math.PI) : 0;
      g.save(); g.translate(W * .16, H * .93 - down * H * .06);
      rr(g, -W * .1, -H * .02, W * .2, H * .04, 6, '#2b2b33'); rr(g, -W * .03, -H * .1, W * .06, H * .08, 4, '#8a5a2b'); circ(g, 0, -H * .11, W * .055, '#a06a35');
      g.restore();
      fx.draw(g); ban.draw(g, W, H * .2, dt, W * .1); drawPops(g, dt);
    },
    value: () => Math.max(0, S.score) * 100 + Math.min(99, S.good), live: () => Math.max(0, S.score),
    scoreTxt: () => `${ic('stamp')} ${Math.max(0, S.score)}`, endTxt: v => `${Math.floor(v / 100)} point${Math.floor(v / 100) > 1 ? 's' : ''}`,
    snap: t => [t, S.score, S.good, S.hit ? S.hit.i : -1, S.hit ? S.hit.t : -1, ...S.st],
    apply(a) {
      const [, score, good, hi, ht, ...st] = a;
      if (score !== S.score) { const d = score - S.score; popTxt(W / 2, H * .3, d > 0 ? '+' + d : '−' + -d, d > 0 ? MGOOD : MBAD); }
      S.score = score; S.good = good; S.hit = hi >= 0 ? {i: hi, t: ht} : null; S.st = new Set(st);
    },
    ai(v, salt = 1) {                                          // un bot : il tamponne une partie des bons papiers, et se trompe parfois
      const P0 = Math.floor(v / 100), r = seedR(cfg, 171 + salt), good = pap.map((p, i) => [p, i]).filter(([p]) => !p.bad), bad = pap.map((p, i) => [p, i]).filter(([p]) => p.bad);
      let nb = Math.min(bad.length, Math.max(0, Math.round((good.length - P0) / 3 * r()))), ng = Math.min(good.length, P0 + 2 * nb);
      while (ng > good.length && nb > 0) { nb--; ng -= 2; }
      plan = [...good.sort(() => r() - .5).slice(0, ng), ...bad.sort(() => r() - .5).slice(0, nb)].map(([p, i]) => ({i, t: p.t + Math.min(p.d * .8, .35 + r() * .45)}));
    },
  };
}
PLACE_GAMES.tampon = {
  name: 'Le tampon', rule: 'Les papiers défilent sur le bureau de la mairie : touche pour tamponner. Seulement ceux qui sont SIGNÉS et PROPRES : +1. Pas de signature ou une tache de bière : −2 si tu tamponnes ! Ça va de plus en plus vite.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 9999, 0)), key: v => v,
  fmt: v => Math.floor(v / 100) + ' pt' + (Math.floor(v / 100) > 1 ? 's' : ''), sub: v => (v % 100) + ' bons coups de tampon',
  bot: c => { let s = 0, gd = 0; for (const p of tamponPlan(c.seed)) { if (!p.bad) { if (R() < .82) { s++; gd++; } } else if (R() < .12) s -= 2; } return Math.max(0, s) * 100 + Math.min(99, gd); },
  sim: (v, c, t) => { const end = 25000; return t >= end ? {fin: v} : {v: Math.floor(Math.floor(v / 100) * Math.max(0, t) / end)}; }, dur: () => 25200,
  viz: s => lanePts(ic('stamp'), {...s, fin: s.fin !== undefined ? Math.floor(s.fin / 100) : undefined}, 14), scene: tamponScene,
};

// ================================================================ 9. LA HALLE : « La balance »
// Fais tomber des fruits dans le plateau de la vieille balance : pile 1 kilo ! L'aiguille bouge encore un peu après chaque fruit…
// Chaque fruit a son poids (le même pour tout le monde : la 2e pomme pèse pareil chez tout le monde).
const BL_FR = [['melon', 'Melon', 520, 720, '#9bc53d'], ['pomme', 'Pomme', 140, 230, '#e63946'], ['prune', 'Prune', 30, 55, '#7b3f9e'], ['noix', 'Noix', 9, 16, '#a47148']];
const BL_DUR = 16, BL_MAX = 2000;
function balancePlan(seed) { const r = mulberry(seed); return BL_FR.map(([, , a, b]) => [...Array(40)].map(() => Math.round(a + r() * (b - a)))); }
function drawFruit(g, k, x, y, s) {
  if (k === 'melon') { ell(g, x, y, s * 1.15, s * .95, '#9bc53d'); g.strokeStyle = '#6a8f22'; g.lineWidth = 2; for (const d of [-.5, 0, .5]) { g.beginPath(); g.ellipse(x + d * s * .6, y, s * .35, s * .92, 0, 0, Math.PI * 2); g.stroke(); } circ(g, x - s * .35, y - s * .35, s * .2, '#ffffff33'); }
  else if (k === 'pomme') { circ(g, x - s * .25, y, s * .62, '#e63946'); circ(g, x + s * .25, y, s * .62, '#e63946'); line(g, x, y - s * .55, x + s * .1, y - s * .9, '#5a3a22', 3); ell(g, x + s * .3, y - s * .75, s * .25, s * .12, '#3f9b45', -.4); circ(g, x - s * .35, y - s * .25, s * .16, '#ffffff55'); }
  else if (k === 'prune') { ell(g, x, y, s * .55, s * .65, '#7b3f9e'); g.beginPath(); g.ellipse(x - s * .08, y, s * .08, s * .55, 0, 0, Math.PI * 2); g.fillStyle = '#5e2c7a'; g.fill(); circ(g, x - s * .2, y - s * .25, s * .12, '#ffffff44'); }
  else { ell(g, x, y, s * .5, s * .58, '#c49a6c'); g.strokeStyle = '#8a6239'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - s * .55); g.lineTo(x, y + s * .55); g.stroke(); for (const d of [-.2, .2]) { g.beginPath(); g.arc(x + d * s, y, s * .3, -1.2, 1.2); g.stroke(); } }
}
function balanceScene(cfg, q) {
  let W, H, wts, S, fx, ban, plan = null; const L = mkLoud(), BG = {};
  const crate = i => ({x: W * (.14 + i * .24), y: H * .87, w: W * .21, h: H * .11});
  const OK = () => ({x: W * .5, y: H * .7, w: W * .5, h: H * .065});
  function drop(i, t) {
    if (S.done || S.n >= 30) return;
    const w = wts[i][S.cnt[i]]; S.cnt[i]++; S.n++; S.tot += w;
    S.pile.push({k: BL_FR[i][0], t, x: (Math.random() - .5) * .8});
    L.snd('scale'); L.vib(8);
  }
  function finish(t) { if (S.done) return; S.done = t; S.dev = Math.abs(S.tot - 1000); const d = S.dev;
    ban.show(d === 0 ? 'PILE 1 KILO !' : d <= 10 ? 'Presque parfait !' : d <= 40 ? 'Pas mal !' : 'Bof…', d <= 10 ? MGOLD : d <= 40 ? MGOOD : MBAD, `${S.tot} g`, 1.6); L.snd(d <= 10 ? 'fanfare' : d <= 40 ? 'ding' : 'quizKo'); }
  return {
    dur: BL_DUR + 1.6, hint: 'Touche les cagettes · puis « C’est pesé ! »', bar: t => S.done ? 0 : 1 - t / BL_DUR,
    init(w, h) { W = w; H = h; wts = balancePlan(cfg.seed); S = {cnt: [0, 0, 0, 0], n: 0, tot: 0, needle: 0, nv: 0, pile: [], done: 0, dev: 0}; fx = mkFx(); ban = mkBanner(); pops.length = 0; },
    down(x, y, t) {
      if (this.mode || S.done) return;
      for (let i = 0; i < 4; i++) { const c = crate(i); if (Math.abs(x - c.x) < c.w / 2 && Math.abs(y - c.y) < c.h / 2 + 10) { drop(i, t); return; } }
      const o = OK(); if (S.n && Math.abs(x - o.x) < o.w / 2 && Math.abs(y - o.y) < o.h / 2 + 6) finish(t);
    },
    step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      // l'aiguille : un ressort amorti qui suit le poids
      const goal = S.tot / BL_MAX;
      for (let i = 0; i < 2; i++) { const h = dt / 2; S.nv += (60 * (goal - S.needle) - 4.6 * S.nv) * h; S.needle += S.nv * h; }
      S.needle = Math.max(-.02, Math.min(1.05, S.needle));
      if (S.done && t - S.done > 1.5) this.over = true;
      if (this.mode === 'tv') return;
      if (this.mode === 'ai' && plan && !S.done) { const a = plan[S.n]; if (a && t >= a.t) drop(a.i, t); else if (!a && t >= (plan.end || 0)) finish(t); }
      if (!S.done && t >= BL_DUR) finish(t);
    },
    draw(g, t) {
      const dt = 1 / 60, cx = W / 2, cy = H * .43, R0 = W * .31;
      bgLayer(g, W, H, BG, 'halle', g => {
      // la halle : charpente en bois, ardoises, piliers de pierre
      g.fillStyle = vgrad(g, 0, H, ['#3b3a46', '#5a5767', '#2e2c36']); g.fillRect(0, 0, W, H);
      g.fillStyle = '#4a3a2c'; g.beginPath(); g.moveTo(0, H * .14); g.lineTo(W / 2, 0); g.lineTo(W, H * .14); g.lineTo(W, H * .19); g.lineTo(W / 2, H * .05); g.lineTo(0, H * .19); g.closePath(); g.fill();
      for (let i = 1; i < 6; i++) line(g, W * i / 6, H * .02 + Math.abs(i - 3) * H * .04, W * i / 6, H * .2, '#6b4f36', 5);
      line(g, 0, H * .2, W, H * .2, '#6b4f36', 7);
      for (const x of [.04, .96]) { rr(g, W * x - W * .035, H * .2, W * .07, H * .8, 4, '#b8a888'); for (let y = H * .22; y < H; y += H * .05) line(g, W * x - W * .035, y, W * x + W * .035, y, '#9c8e72', 1); }
      // l'étal : la nappe à carreaux
      rr(g, W * .06, H * .77, W * .88, H * .2, 6, '#c1121f'); g.fillStyle = '#ffffff55'; for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) g.fillRect(W * .06 + i * W * .88 / 12, H * .77 + j * H * .05, W * .88 / 12, H * .05);
      // les cagettes de fruits
      for (let i = 0; i < 4; i++) {
        const c = crate(i), [k, nm] = BL_FR[i];
        rr(g, c.x - c.w / 2, c.y - c.h / 2 + 4, c.w, c.h, 6, '#00000044'); rr(g, c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, 6, '#d9a35b', '#8a5a2b', 2);
        for (let j = 0; j < 3; j++) drawFruit(g, k, c.x + (j - 1) * c.w * .27, c.y - c.h * .1 + (j % 2) * 4, c.w * (k === 'melon' ? .16 : k === 'pomme' ? .17 : .14));
        rr(g, c.x - c.w * .42, c.y + c.h * .12, c.w * .84, c.h * .3, 4, '#fff8e6'); txf(g, nm, c.x, c.y + c.h * .27, c.w * .17, '#5a3a22', {w: 700});
      }
      // la balance : le cadran
      rr(g, cx - W * .1, cy + R0 * .7, W * .2, H * .1, 8, '#2a4f9e');
      circ(g, cx, cy, R0 + 10, '#1d3a78'); circ(g, cx, cy, R0, '#fbf8ef');
      for (let v = 0; v <= BL_MAX; v += 50) { const a = Math.PI * .75 + (v / BL_MAX) * Math.PI * 1.5, big = v % 250 === 0; line(g, cx + Math.cos(a) * R0 * (big ? .8 : .88), cy + Math.sin(a) * R0 * (big ? .8 : .88), cx + Math.cos(a) * R0 * .95, cy + Math.sin(a) * R0 * .95, '#333', big ? 2.5 : 1.2); if (v % 500 === 0) txf(g, v === 1000 ? '1 kg' : v / 1000 + '', cx + Math.cos(a) * R0 * .66, cy + Math.sin(a) * R0 * .66, W * .045, v === 1000 ? '#c8102e' : '#333', {w: 700}); }
      const a1 = Math.PI * .75 + .5 * Math.PI * 1.5; line(g, cx + Math.cos(a1) * R0 * .72, cy + Math.sin(a1) * R0 * .72, cx + Math.cos(a1) * R0 * .97, cy + Math.sin(a1) * R0 * .97, '#c8102e', 4);
      txf(g, 'grammes', cx, cy + R0 * .38, W * .035, '#888');
      });
      const an = Math.PI * .75 + clamp01(S.needle) * Math.PI * 1.5;
      line(g, cx - Math.cos(an) * R0 * .12, cy - Math.sin(an) * R0 * .12, cx + Math.cos(an) * R0 * .86, cy + Math.sin(an) * R0 * .86, '#c8102e', 3.5); circ(g, cx, cy, 7, '#222');
      // le plateau au-dessus du cadran, et la pile de fruits
      const py = cy - R0 - 16 + clamp01(S.needle) * 10;
      ell(g, cx, py, W * .3, H * .025, '#c9ccd3'); ell(g, cx, py - 3, W * .28, H * .02, '#e9ecf1');
      S.pile.forEach((f, i) => { const u = clamp01((t - f.t) / .28), sz = f.k === 'melon' ? W * .07 : f.k === 'pomme' ? W * .05 : W * .035; drawFruit(g, f.k, cx + f.x * W * .2, lerp(py - H * .3, py - sz * .7 - Math.min(10, i) * 2.2, easeOut(u)), sz); });
      // le bouton « C'est pesé ! »
      if (!S.done) { const o = OK(); rr(g, o.x - o.w / 2, o.y - o.h / 2 + 5, o.w, o.h, 16, S.n ? '#1f8a45' : '#566078'); rr(g, o.x - o.w / 2, o.y - o.h / 2, o.w, o.h, 16, S.n ? '#36c46a' : '#7c86a0'); tx(g, 'C’est pesé !', o.x, o.y + 1, W * .055, '#fff', {st: false}); }
      else { rr(g, W * .25, H * .66, W * .5, H * .08, 16, '#0d1450ee'); tx(g, `${S.tot} g`, W / 2, H * .7, W * .08, S.dev <= 10 ? MGOLD : '#fff', {st: false}); }
      txf(g, `${S.n} fruit${S.n > 1 ? 's' : ''}`, W * .88, H * .23, W * .04, '#ffffffaa', {w: 700, a: 'right'});
      fx.draw(g); ban.draw(g, W, H * .13, dt, W * .09); drawPops(g, dt);
    },
    value: t => { const d = Math.min(9999, Math.abs(S.tot - 1000)); return d * 100 + Math.min(99, Math.round(((S.done || t) || 0) * 6)); }, live: () => S.n,
    scoreTxt: () => S.done ? `${ic('scales')} ${S.tot} g` : `${ic('scales')} ? g`, endTxt: v => `à ${Math.floor(v / 100)} g du kilo`,
    snap: t => [t, S.tot, S.n, S.done, ...S.cnt, ...S.pile.slice(-8).map(f => BL_FR.findIndex(x => x[0] === f.k))],
    apply(a) {
      const [, tot, n, done, c0, c1, c2, c3, ...ks] = a;
      if (n > S.n) { for (let i = S.n; i < n; i++) { const k = BL_FR[ks[Math.max(0, ks.length - (n - i))]] || BL_FR[1]; S.pile.push({k: k[0], t: a[0], x: (Math.random() - .5) * .8}); } }
      if (done && !S.done) { S.done = done; S.dev = Math.abs(tot - 1000); ban.show(S.dev <= 10 ? 'Presque parfait !' : `${tot} g`, S.dev <= 10 ? MGOLD : '#fff', null, 1.4); }
      S.tot = tot; S.n = n; S.cnt = [c0, c1, c2, c3];
    },
    ai(v, salt = 1) {                                          // un bot : il trouve une combinaison qui fait exactement son poids final
      const dev = Math.floor(v / 100), r = seedR(cfg, 191 + salt), pre = wts.map(w => { const s = [0]; w.forEach(x => s.push(s[s.length - 1] + x)); return s; });
      let best = null;
      for (const tgt of [1000 - dev, 1000 + dev]) for (let m = 0; m <= 2; m++) for (let a = 0; a <= 8; a++) for (let p = 0; p <= 20; p++) {
        const rest = tgt - pre[0][m] - pre[1][a] - pre[2][p]; if (rest < 0) break;
        const ni = pre[3].indexOf(rest); if (ni >= 0 && m + a + p + ni <= 30 && (!best || m + a + p + ni < best.n)) best = {c: [m, a, p, ni], n: m + a + p + ni};
      }
      const seq = []; if (best) best.c.forEach((n, i) => { for (let k = 0; k < n; k++) seq.push(i); });
      const tEnd = Math.min(BL_DUR - .3, (v % 100) / 6 || 8), gap = seq.length ? Math.min(.9, (tEnd - 1) / seq.length) : 1;
      plan = seq.map((i, k) => ({i, t: .8 + k * gap + r() * gap * .3})); plan.end = tEnd;
    },
  };
}
PLACE_GAMES.balance = {
  name: 'La balance', rule: 'Fais tomber des fruits dans le plateau de la balance de la halle : il faut faire pile 1 kilo ! Chaque fruit a son poids, et l’aiguille bouge encore un peu après chaque fruit. Quand tu penses y être : « C’est pesé ! ».',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 999999, 999999)), key: v => -v,
  fmt: v => (Math.floor(v / 100) === 0 ? 'Pile 1 kg !' : 'à ' + Math.floor(v / 100) + ' g'), sub: v => 'en ' + nf((v % 100) / 6, 1) + ' s',
  bot: c => {                                          // le bot pèse vraiment, mais lit l'aiguille avec un peu d'erreur
    const W8 = balancePlan(c.seed), cnt = [0, 0, 0, 0]; let tot = 0, n = 0, t = 1;
    const eye = () => (R() - .5) * 90;
    for (let g = 0; g < 2 && tot + W8[0][cnt[0]] < 900; g++) { tot += W8[0][cnt[0]++]; n++; t += .7; }
    while (tot + eye() < 860 && n < 30) { tot += W8[1][cnt[1]++]; n++; t += .6; }
    while (tot + eye() < 965 && n < 30) { tot += W8[2][cnt[2]++]; n++; t += .5; }
    while (tot + eye() < 994 && n < 30) { tot += W8[3][cnt[3]++]; n++; t += .45; }
    return Math.min(9999, Math.abs(tot - 1000)) * 100 + Math.min(99, Math.round(Math.min(BL_DUR, t + 1) * 6));
  },
  sim: (v, c, t) => { const end = ((v % 100) / 6) * 1000; return t >= end ? {fin: v} : {v: 0}; }, dur: v => ((v % 100) / 6) * 1000 + 300,
  viz: (s, c) => s.fin !== undefined ? `<span class="mv-tag">${ic('scales')} ${Math.floor(s.fin / 100)} g</span>` : s.wait ? '<span class="mv-txt dim">…</span>' : `<span class="mv-txt">${ic('scales')} pèse…</span>`,
  scene: balanceScene,
};
