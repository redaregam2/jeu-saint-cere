// ================================================================ TROIS AUTRES JEUX « TOUS ENSEMBLE », toujours dans l'esprit de 1, 2, 3… Moussette :
// 10. LES CAVES DU MAURY : on descend tous à la cave ; à chaque marche, un butin… ou un danger. Remonte à temps avec ton butin !
// 11. LA BANDA DE SAINT-CÉRÉ : la banda joue un air, tout le monde le rejoue ; une fausse note et tu es éliminé
// 12. LA PÊCHE À LA BAVE : le bouchon frétille (fausse alerte !)… ferre seulement quand il coule pour de bon

// ================================================================ 10. LES CAVES DU MAURY
// Toute la bande descend à la cave du Café Maury. À chaque marche, on découvre ce qu'il y a : des bouteilles (le butin grossit)
// ou un danger (un rat, l'ampoule qui grille, le patron qui descend). Le premier rat, ce n'est qu'une alerte… mais au DEUXIÈME
// danger du même genre, tous ceux qui sont encore en bas lâchent tout et perdent le butin de la descente.
// Touche l'écran pour remonter avec ce que tu as : c'est gagné pour de bon. Trois descentes.
const CV_N = 3, CV_GO = 2.2, CV_R0 = 1.1, CV_STEP = 1.45, CV_SHOW = 2.4, CV_MAXC = 11;
const CV_D = [{n: 'Un rat !', col: '#c9ced6'}, {n: 'L’ampoule grille !', col: '#ffd23f'}, {n: 'Le patron descend !', col: '#ff7a7a'}];
function cavePlan(seed) {
  const r = mulberry((seed ^ 0x63617665) >>> 0), K = []; let t = CV_GO;
  for (let k = 0; k < CV_N; k++) {
    const C = [], seen = [0, 0, 0];
    for (let i = 0; ; i++) {
      const force = i >= CV_MAXC - 1, pd = i === 0 ? 0 : force ? 1 : Math.min(.55, .14 + i * .04);
      if (r() < pd) { let d = Math.floor(r() * 3); if (force) { const s = seen.findIndex(x => x > 0); if (s >= 0) d = s; } C.push({d}); if (seen[d]++) break; }
      else { const big = r() < .08; C.push({v: big ? 12 + Math.floor(r() * 7) : 1 + Math.floor(r() * 4) + Math.floor(i * .7), gold: big}); }
    }
    const rev = C.map((_, i) => t + CV_R0 + i * CV_STEP), P = [0];
    C.forEach(c => P.push(P[P.length - 1] + (c.v || 0)));
    const end = rev[rev.length - 1] + CV_SHOW; K.push({t, C, rev, P, end}); t = end;
  }
  return {K, end: t};
}
function cvBottle(g, x, y, s, gold) {                           // une bouteille de la cave (la dorée : un grand cru)
  g.save(); g.translate(x, y);
  rr(g, -s * .2, -s * .3, s * .4, s * .75, s * .12, gold ? '#e9b949' : '#2f5d3a', gold ? '#8a6414' : '#14301c', 2);
  rr(g, -s * .07, -s * .55, s * .14, s * .3, s * .05, gold ? '#e9b949' : '#2f5d3a', gold ? '#8a6414' : '#14301c', 2);
  rr(g, -s * .08, -s * .6, s * .16, s * .08, 2, '#b3261e');
  rr(g, -s * .16, -s * .02, s * .32, s * .24, 3, '#f4ead2'); txf(g, 'MAURY', 0, s * .1, s * .085, '#5a3a1c', {w: 900});
  g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(-s * .14, -s * .26, s * .06, s * .6);
  if (gold) for (let i = 0; i < 4; i++) { const a = i * 1.7; txf(g, '✦', Math.cos(a) * s * .42, Math.sin(a) * s * .42 - s * .05, s * .14, '#fff3b0', {w: 900}); }
  g.restore();
}
function cvRat(g, x, y, s, t) {
  g.save(); g.translate(x, y);
  g.beginPath(); g.moveTo(s * .38, s * .05); g.quadraticCurveTo(s * .75, s * .1 + Math.sin(t * 6) * s * .08, s * .7, -s * .25); g.strokeStyle = '#d99aa0'; g.lineWidth = s * .05; g.stroke();
  ell(g, 0, 0, s * .42, s * .24, '#7d828c'); ell(g, -s * .36, -s * .06, s * .2, s * .15, '#7d828c');
  circ(g, -s * .3, -s * .2, s * .09, '#d99aa0'); circ(g, -s * .44, -s * .1, s * .035, '#111'); circ(g, -s * .55, -s * .02, s * .04, '#e86f7a');
  for (const dx of [-.2, .15]) line(g, s * dx, s * .2, s * dx, s * .3, '#7d828c', s * .06);
  g.restore();
}
function cvBulb(g, x, y, s, t, dead) {
  g.save(); g.translate(x, y); line(g, 0, -s * .7, 0, -s * .35, '#333', 2);
  rr(g, -s * .12, -s * .38, s * .24, s * .16, 3, '#8d8f96');
  g.beginPath(); g.arc(0, 0, s * .3, 0, Math.PI * 2); g.fillStyle = dead ? '#4a4a52' : `rgba(255,${200 + Math.sin(t * 40) * 50},90,1)`; g.fill(); g.strokeStyle = '#222'; g.lineWidth = 2; g.stroke();
  if (dead) { g.strokeStyle = '#ddd'; g.lineWidth = 2; g.beginPath(); g.moveTo(-s * .12, -s * .1); g.lineTo(0, s * .05); g.lineTo(-s * .05, s * .14); g.lineTo(s * .1, s * .2); g.stroke(); }
  else { g.save(); g.globalAlpha = .3; circ(g, 0, 0, s * .6, '#ffe28a'); g.restore(); }
  g.restore();
}
function cvBoss(g, x, y, s, t) {                                // le patron qui descend l'escalier, la lampe à la main
  g.save(); g.translate(x, y);
  rr(g, -s * .34, -s * .1, s * .68, s * .62, s * .2, '#5b3a29'); rr(g, -s * .22, s * .02, s * .44, s * .5, s * .06, '#f4f1ea');
  circ(g, 0, -s * .3, s * .24, '#f2c39b'); ell(g, 0, -s * .5, s * .22, s * .07, '#3a2a20');
  rr(g, -s * .13, -s * .26, s * .26, s * .06, s * .03, '#3a2a20');
  circ(g, -s * .08, -s * .34, s * .03, '#111'); circ(g, s * .08, -s * .34, s * .03, '#111');
  line(g, -s * .13, -s * .42, -s * .03, -s * .39, '#3a2a20', 2); line(g, s * .13, -s * .42, s * .03, -s * .39, '#3a2a20', 2);
  rr(g, s * .32, -s * .05, s * .14, s * .2, 3, '#ffd23f', '#7a5a10', 1.5); g.save(); g.globalAlpha = .25 + .1 * Math.sin(t * 9); circ(g, s * .39, s * .05, s * .3, '#ffe28a'); g.restore();
  g.restore();
}
const cvDanger = (g, d, x, y, s, t, dead) => d === 0 ? cvRat(g, x, y, s, t) : d === 1 ? cvBulb(g, x, y, s, t, dead) : cvBoss(g, x, y, s, t);
function caveScene(cfg, q) {
  const P = cavePlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null, shake = 0; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const roundAt = t => { for (let k = CV_N - 1; k >= 0; k--) if (t >= P.K[k].t) return k; return -1; };
  function leave(t) {
    if (!S.in) return;
    S.in = false; S.bank += S.pot; S.leftPot = S.pot; S.leftT = t; S.pot = 0; this_.urgent = true;
    if (!this_._ghost && !this_.mode) { L.snd('coinLand'); popTxt(W / 2, H * .74, `+${S.leftPot} à l’abri !`, MGOOD); }
  }
  return {
    dur: P.end + .2, hint: 'À chaque marche, un butin ou un danger. Touche pour remonter avec ton butin avant le 2e danger !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, seen: 0, in: false, pot: 0, bank: 0, leftPot: 0, leftT: -9, lost: 0, lostT: -9}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, caveScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) { if (!this.mode) leave(t); },              // on remonte avec ce qu'on a VU : une marche pas encore affichée ne compte pas
    up() {},
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; shake = Math.max(0, shake - dt * 2.5);
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      const k = roundAt(t); if (k < 0) return;
      const K = P.K[k];
      if (k !== S.k) {
        S.k = k; S.seen = 0;
        if (this.mode !== 'tv') { S.in = true; S.pot = 0; S.leftT = -9; S.leftPot = 0; S.lost = 0; S.lostT = -9; }
        if (!this._ghost && !this.mode) { ban.show(`Descente ${k + 1}/${CV_N}`, MGOLD, 'tout le monde descend à la cave', 1.2); L.snd('page'); }
      }
      while (S.seen < K.C.length && t >= K.rev[S.seen]) {      // une marche de plus : on découvre ce qu'il y a
        const i = S.seen++, c = K.C[i], bust = i === K.C.length - 1, loud = !this._ghost && !this.mode;
        if (c.v) { if (S.in && this.mode !== 'tv') S.pot += c.v; if (loud) { L.snd(c.gold ? 'coinLand' : 'ding', c.gold ? undefined : Math.min(7, i)); if (c.gold) fx.burst(W / 2, H * .3, 18, ['#ffd23f', '#fff3b0'], 200, .7, 120, 4); } }
        else if (bust) {
          if (S.in && this.mode !== 'tv') { S.lost = S.pot; S.lostT = K.rev[i]; S.pot = 0; S.in = false; this.urgent = true; }
          if (loud) { shake = 1; L.snd('crash'); if (S.lostT === K.rev[i]) L.vib([120, 60, 160]); ban.show(CV_D[c.d].n, MBAD, 'ceux qui sont encore en bas perdent tout !', 1.5); fx.burst(W / 2, H * .32, 26, ['#8d6e63', '#5d4037', '#bdbdbd'], 260, .9, 300, 5); }
        }
        else if (loud) { L.snd('ooh'); shake = .35; }
      }
      if (this.mode === 'ai' && plan && S.in && t >= plan.leave[k]) leave(t);
    },
    draw(g, t) {
      const dt = 1 / 60, k = Math.max(0, roundAt(t)), K = P.K[k], n = roundAt(t) < 0 ? 0 : S.seen, cur = n - 1, card = cur >= 0 ? K.C[cur] : null, over = n === K.C.length;
      const cnt = [0, 0, 0]; for (let i = 0; i < n; i++) if (K.C[i].d !== undefined) cnt[K.C[i].d]++;
      g.save(); if (shake > 0) g.translate((Math.random() - .5) * shake * 12, (Math.random() - .5) * shake * 12);
      // la cave : voûtes de pierre, casiers à bouteilles, tonneaux, l'escalier qui remonte vers le bar
      bgLayer(g, W, H, BG, 'cave', b => {
        b.fillStyle = vgrad(b, 0, H, ['#1a130f', '#2a2019', '#1d1611']); b.fillRect(0, 0, W, H);
        const bw = W / 7, bh = H * .045;
        for (let y = 0; y < H * .8; y += bh) for (let x = -((y / bh) % 2) * bw / 2; x < W; x += bw) { const v = ((x * 7 + y * 13) % 17) / 17; rr(b, x + 2, y + 2, bw - 4, bh - 4, 4, `rgba(${80 + v * 30},${66 + v * 22},${54 + v * 18},.55)`); }
        for (const [cx, r] of [[W * .25, W * .42], [W * .75, W * .42]]) { b.beginPath(); b.arc(cx, H * .3, r, Math.PI, 0); b.lineWidth = W * .05; b.strokeStyle = 'rgba(25,18,13,.85)'; b.stroke(); }
        for (const side of [0, 1]) {                            // les casiers à bouteilles sur les côtés
          const x0 = side ? W * .83 : W * .02, w = W * .15;
          rr(b, x0, H * .34, w, H * .3, 4, '#4a3020', '#2a1a10', 2);
          for (let r2 = 0; r2 < 6; r2++) for (let c2 = 0; c2 < 3; c2++) { circ(b, x0 + w * (.2 + c2 * .3), H * (.36 + r2 * .047), w * .11, '#1f3a26'); circ(b, x0 + w * (.2 + c2 * .3), H * (.36 + r2 * .047), w * .045, '#9a2a22'); }
        }
        for (const x of [W * .1, W * .9]) { ell(b, x, H * .72, W * .1, H * .055, '#6b4425'); for (const dy of [-.03, .03]) { b.strokeStyle = '#3a2a1a'; b.lineWidth = 3; b.beginPath(); b.ellipse(x, H * (.72 + dy), W * .1, H * .012, 0, 0, Math.PI * 2); b.stroke(); } }
        for (let i = 0; i < 6; i++) rr(b, W * (.02 + i * .03), H * (.24 - i * .035), W * .14, H * .03, 2, '#5a4636', '#2d2219', 1.5);   // l'escalier
        rr(b, W * .04, H * .005, W * .17, H * .055, 6, '#ffcf6b'); txf(b, 'BAR ↑', W * .125, H * .033, H * .02, '#5a3a1c', {w: 900});
        b.fillStyle = vgrad(b, H * .78, H, ['#3b2d22', '#271d16']); b.fillRect(0, H * .78, W, H * .22);
        const rg = b.createRadialGradient(W / 2, H * .42, W * .2, W / 2, H * .45, W * .95); rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, 'rgba(0,0,0,.62)'); b.fillStyle = rg; b.fillRect(0, 0, W, H);
      });
      const dark = card && card.d === 1 && over ? Math.min(.55, (t - K.rev[cur]) * 2) : 0;   // l'ampoule a grillé : il fait noir
      // les trois dangers de la descente : éteint (pas encore vu), orange (une alerte), rouge (c'est fini)
      for (let d = 0; d < 3; d++) {
        const x = W * (.32 + d * .18), y = H * .085, c = cnt[d], s = W * .14;
        rr(g, x - s / 2, y - s * .42, s, s * .84, s * .18, c >= 2 ? 'rgba(229,72,77,.9)' : c === 1 ? 'rgba(255,170,40,.85)' : 'rgba(255,255,255,.08)', c ? '#fff' : 'rgba(255,255,255,.2)', 2);
        g.save(); g.globalAlpha = c ? 1 : .35; cvDanger(g, d, x, y + s * .05, s * .62, t, c >= 2); g.restore();
        if (c === 1) txf(g, '!', x + s * .38, y - s * .34, s * .3, '#fff', {w: 900, st: true, sw: 3});
      }
      txf(g, `descente ${k + 1}/${CV_N} · marche ${n}`, W * .5, H * .165, H * .02, '#e9d8b8', {w: 800});
      // la marche qu'on vient de découvrir, en grand
      if (card) {
        const u = clamp01((t - K.rev[cur]) / .28), sc = easeOut(u), cx = W / 2, cy = H * .33, cs = W * .34;
        g.save(); g.translate(cx, cy); g.scale(sc, sc);
        rr(g, -cs * .62, -cs * .5, cs * 1.24, cs * 1.0, cs * .12, card.v ? 'rgba(60,40,22,.85)' : over ? 'rgba(120,20,20,.85)' : 'rgba(110,70,10,.85)', card.v ? '#c79a5a' : '#fff', 3);
        if (card.v) { cvBottle(g, -cs * .22, cs * .02, cs * .7, card.gold); tx(g, '+' + card.v, cs * .24, cs * .02, cs * (card.gold ? .34 : .3), card.gold ? '#fff3b0' : MGOLD, {sw: 5}); }
        else { cvDanger(g, card.d, 0, -cs * .06, cs * .62, t, over); txf(g, CV_D[card.d].n, 0, cs * .38, cs * .12, CV_D[card.d].col, {w: 900, st: true, sw: 3}); }
        g.restore();
        if (!card.v && !over && u >= 1) txf(g, 'Attention : au 2e, ceux qui restent perdent tout !', W / 2, H * .5, H * .019, '#ffb4b4', {w: 800, st: true, sw: 3});
      } else if (roundAt(t) >= 0) { txf(g, 'Tout le monde descend…', W / 2, H * .33, H * .032, '#e9d8b8', {w: 900, st: true, sw: 4}); }
      else tx(g, 'La cave du Maury', W / 2, H * .33, H * .045, '#ffd28a');
      // le butin de la descente (celui de tous ceux qui sont encore en bas)
      const pot = K.P[n] || 0;
      rr(g, W * .27, H * .52, W * .46, H * .07, H * .02, over ? 'rgba(120,20,20,.75)' : 'rgba(30,20,12,.8)', '#c79a5a', 2);
      txf(g, over ? 'butin perdu pour ceux restés en bas' : 'butin de la descente', W / 2, H * .537, H * .014, '#e9d8b8', {w: 800});
      txf(g, String(pot), W / 2, H * .568, H * .032, over ? '#ff9a9a' : MGOLD, {w: 900});
      // ce que je fais, moi
      if (!this.mode && roundAt(t) >= 0) {
        let msg = null, col = MGOLD, fg = '#2a1a0c';
        if (S.in && !over) { msg = n ? `Touche pour remonter avec ${S.pot}` : 'Prêt à remonter à tout moment…'; }
        else if (S.leftT >= K.t) { msg = `À l’abri avec +${S.leftPot} ✓`; col = '#22b35e'; fg = '#fff'; }
        else if (S.lostT >= K.t) { msg = S.lost ? `Trop tard : −${S.lost}` : 'Coincé en bas…'; col = MBAD; fg = '#fff'; }
        if (msg) { const pul = S.in && n ? 1 + .03 * Math.sin(t * 8) : 1; g.save(); g.translate(W / 2, H * .655); g.scale(pul, pul); rr(g, -W * .42, -H * .03, W * .84, H * .06, H * .03, col, 'rgba(0,0,0,.3)', 2); txf(g, msg, 0, 0, H * .024, fg, {w: 900, mw: W * .78}); g.restore(); }
      }
      rr(g, W * .66, H * .17 + H * .025, W * .3, H * .042, H * .021, 'rgba(10,8,5,.6)'); txf(g, `${S.bank} pts`, W * .81, H * .216, H * .022, MGOLD, {w: 900});
      // toute la bande : en bas avec sa lanterne, remontée (✓), ou coincée
      const line_ = mpLine(rivals, myOrd), nn = line_.length, span = W * Math.min(.78, .22 * (nn - 1)), gap = nn > 1 ? span / (nn - 1) : 0;
      const s = Math.min(W * .095, H * .066, nn > 1 ? gap * .45 : W), gy = H * .955;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {bank: R.a[1], in: !!R.a[3], leftPot: R.a[4], leftT: R.a[5], lost: R.a[6], lostT: R.a[7]} : {bank: 0, in: true, leftPot: 0, leftT: -9, lost: 0, lostT: -9}; }
        const left = st.leftT >= K.t, lost = st.lostT >= K.t, fresh = t - st.leftT < 1.3;
        ell(g, x, gy + 2, s * .6, s * .15, 'rgba(0,0,0,.35)');
        mpKid(g, x, gy, s, nm, col, lost ? (t - st.lostT < 1.6 ? 'fall' : 'out') : left && fresh ? 'cheer' : 'stand', lost ? t - st.lostT : t * 2 + i, alpha * (left && !fresh ? .55 : 1));
        if (!left && !lost && roundAt(t) >= 0) { circ(g, x + s * .55, gy - s * .95, s * .16, '#ffd23f'); g.save(); g.globalAlpha = .18; circ(g, x + s * .55, gy - s * .95, s * .5, '#ffe28a'); g.restore(); }
        if (left) { rr(g, x - s * .5, gy - s * 2.55, s, s * .4, s * .2, '#22b35e'); txf(g, `+${st.leftPot}`, x, gy - s * 2.35, s * .27, '#fff', {w: 900}); }
        if (lost && st.lost && t - st.lostT < 2.5) txf(g, `−${st.lost}`, x, gy - s * 2.4 - (t - st.lostT) * 10, s * .4, '#ff7a7a', {w: 900, st: true, sw: 3});
        if (fresh && st.leftPot) txf(g, '+' + st.leftPot, x, gy - s * 2.9 - (t - st.leftT) * 26, s * .42, MGOLD, {w: 900, st: true, sw: 3});
        if (e.me && nn > 1 && !left) mpToi(g, x, gy - s * 2.8, s, t);
        if (!e.me) txf(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.bank}`, x, gy + s * .3, s * .26, '#fff', {w: 800, st: true, sw: 3, mw: gap * .95 || W});
      });
      if (dark) { g.fillStyle = `rgba(0,0,0,${dark})`; g.fillRect(0, 0, W, H); }
      g.restore();
      fx.draw(g); ban.draw(g, W, H * .44, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.bank,
    live: () => S.bank, scoreTxt: () => `${ic('wine')} ${S.bank} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.bank, S.k, S.in ? 1 : 0, S.leftPot, Math.round(S.leftT * 1000) / 1000, S.lost, Math.round(S.lostT * 1000) / 1000],
    apply(a) { const [, bank, , inn, lp, lT, lost, lostT] = a; S.bank = bank; S.in = !!inn; S.leftPot = lp; S.leftT = lT; S.lost = lost; S.lostT = lostT; },
    ai(v, salt = 1) {                                          // choisir, pour chaque descente, à quelle marche remonter (ou rester coincé) pour finir pile à v
      const r = seedR(cfg, 851 + salt); v = Math.max(0, Math.round(v));
      const opts = P.K.map(K => { const o = [{j: null, p: 0}]; for (let j = 1; j < K.C.length; j++) o.push({j, p: K.P[j]}); return o; });
      let best = null, bestD = Infinity, cnt = 0;
      const pick = (k, acc, sum) => {
        if (k === CV_N) { const d = Math.abs(sum - v) + (sum > v ? .5 : 0); if (d < bestD) { bestD = d; best = acc; cnt = 1; } else if (d === bestD && r() < 1 / ++cnt) best = acc; return; }
        for (const o of opts[k]) pick(k + 1, [...acc, o], sum + o.p);
      };
      pick(0, [], 0);
      plan = {leave: best.map((o, k) => o.j === null ? Infinity : P.K[k].rev[o.j - 1] + .3 + r() * .8)};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _plan: () => P,
    endT: () => P.end + .3,
  };
}
PLACE_GAMES.cave = {
  ghostRec: r => r.k,
  name: 'Les caves du Maury', rule: 'Toute la bande descend à la cave du Café Maury, marche après marche. À chaque marche, on découvre ce qu’il y a : des bouteilles (le butin de la descente grossit, les grands crus rapportent gros)… ou un danger : un rat, l’ampoule qui grille, le patron qui descend. Le premier, ce n’est qu’une alerte. Mais au DEUXIÈME danger du même genre, tous ceux qui sont encore en bas lâchent tout et perdent le butin de la descente. Touche l’écran pour remonter avec ton butin : là, il est à l’abri pour de bon. Trois descentes, le plus gros butin gagne.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 3000, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'en trois descentes',
  bot: c => {
    const P = cavePlan(c.seed), nerve = .55 + R() * .6; let v = 0;
    for (const K of P.K) { const seen = [0, 0, 0]; let warn = 0;
      for (let i = 0; i < K.C.length - 1; i++) { const cd = K.C[i]; if (cd.d !== undefined) { seen[cd.d]++; warn++; } const pot = K.P[i + 1]; if (pot && R() < (warn * .16 + pot / 70) * nerve) { v += pot; break; } } }
    return v;
  },
  sim: progSim(v => v, 36000), dur: (v, c) => cavePlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('wine')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: caveScene,
};

// ================================================================ 11. LA BANDA DE SAINT-CÉRÉ (fête du Mercadial)
// La banda joue un air sur ses quatre instruments (trompette, grosse caisse, tuba, cymbales). Puis c'est à tout le monde de le
// rejouer, en même temps, dans le bon ordre. Chaque manche, une note de plus. Une fausse note, ou trop lent : éliminé !
const BD_GO = 2.4, BD_MAX = 6, BD_PAUSE = .8, BD_Y0 = .28, BD_Y1 = .72;
const BD_INS = [['Trompette', '#ffb703'], ['Grosse caisse', '#e63946'], ['Tuba', '#3a86ff'], ['Cymbales', '#2ec27e']];
function bandaPlan(seed) {
  const r = mulberry((seed ^ 0x62616e64) >>> 0), seq = [];
  for (let i = 0; i < BD_MAX + 3; i++) { let n; do n = Math.floor(r() * 4); while (i >= 2 && n === seq[i - 1] && n === seq[i - 2]); seq.push(n); }
  const RD = []; let t = BD_GO;
  for (let k = 0; k < BD_MAX; k++) {
    const L = 3 + k, ns = Math.max(.34, .56 - k * .04), p0 = t + .8, pe = p0 + L * ns + .3, win = 1.3 + L * .52, ie = pe + win;
    RD.push({L, ns, t, p0, pe, win, ie}); t = ie + BD_PAUSE;
  }
  return {seq, R: RD, end: t + .4};
}
function bdIns(g, n, x, y, s) {                                 // les quatre instruments de la banda
  g.save(); g.translate(x, y);
  if (n === 0) {                                               // trompette
    rr(g, -s * .55, -s * .06, s * .75, s * .12, s * .06, '#f4c542', '#8a6414', 2);
    g.beginPath(); g.moveTo(s * .18, -s * .07); g.lineTo(s * .55, -s * .26); g.lineTo(s * .55, s * .26); g.lineTo(s * .18, s * .07); g.closePath(); g.fillStyle = '#f4c542'; g.fill(); g.strokeStyle = '#8a6414'; g.lineWidth = 2; g.stroke();
    for (const dx of [-.25, -.12, .01]) rr(g, s * dx, -s * .22, s * .07, s * .17, 2, '#d9a521', '#8a6414', 1.5);
    circ(g, -s * .58, 0, s * .06, '#d9a521');
  } else if (n === 1) {                                        // grosse caisse
    circ(g, 0, 0, s * .42, '#c1121f'); circ(g, 0, 0, s * .34, '#fdf0d5'); circ(g, 0, 0, s * .1, 'rgba(0,0,0,.08)');
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(g, Math.cos(a) * s * .34, Math.sin(a) * s * .34, Math.cos(a) * s * .42, Math.sin(a) * s * .42, '#f4c542', 2); }
    line(g, s * .25, -s * .55, s * .05, -s * .2, '#6b4425', s * .05); circ(g, s * .05, -s * .2, s * .07, '#eee');
  } else if (n === 2) {                                        // tuba
    g.beginPath(); g.arc(0, s * .08, s * .3, 0, Math.PI * 2); g.lineWidth = s * .12; g.strokeStyle = '#e0b13a'; g.stroke();
    g.beginPath(); g.moveTo(s * .12, -s * .2); g.lineTo(s * .3, -s * .58); g.lineTo(-s * .1, -s * .58); g.lineTo(-s * .05, -s * .2); g.closePath(); g.fillStyle = '#f4c542'; g.fill(); g.strokeStyle = '#8a6414'; g.lineWidth = 2; g.stroke();
    ell(g, s * .1, -s * .58, s * .2, s * .05, '#8a6414');
    for (const dx of [-.12, 0, .12]) rr(g, s * dx - s * .03, s * .02, s * .06, s * .14, 2, '#d9a521');
  } else {                                                     // cymbales
    for (const [dx, a] of [[-.17, -.35], [.17, .35]]) { g.save(); g.translate(s * dx, 0); g.rotate(a); ell(g, 0, 0, s * .32, s * .09, '#f2c94c'); ell(g, 0, -s * .02, s * .08, s * .04, '#b8891a'); g.restore(); }
    for (let i = 0; i < 3; i++) line(g, -s * .05 + i * s * .05, -s * .32, -s * .08 + i * s * .08, -s * .45, '#fff3b0', 2);
  }
  g.restore();
}
function bandaScene(cfg, q) {
  const P = bandaPlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const roundAt = t => { for (let k = BD_MAX - 1; k >= 0; k--) if (t >= P.R[k].t) return k; return -1; };
  const tileRect = n => { const c = n % 2, r = n >> 1, w = W * .88 / 2, h = H * (BD_Y1 - BD_Y0) / 2; return [W * .06 + c * w + W * .012, H * BD_Y0 + r * h + H * .008, w - W * .024, h - H * .016]; };
  const tileAt = (x, y) => { for (let n = 0; n < 4; n++) { const [x0, y0, w, h] = tileRect(n); if (x >= x0 - 6 && x <= x0 + w + 6 && y >= y0 - 6 && y <= y0 + h + 6) return n; } return -1; };
  function press(n, t) {
    const k = S.k, RD = P.R[k]; if (k < 0 || S.out || S.done) return;
    S.tapT = t; S.tapN = n; const loud = !this_._ghost && !this_.mode;
    if (loud) L.snd('banda', n);
    if (n === P.seq[S.pos]) {
      S.pos++;
      if (S.pos === RD.L) {
        const b = this_.mode === 'ai' && plan ? plan.b[k] : Math.max(0, Math.min(9, Math.floor(10 * (1 - (t - RD.pe) / RD.win))));
        S.done = true; S.okT = t; S.score += RD.L * 10 + b; this_.urgent = true;
        if (loud) { L.snd('ding', 7); popTxt(W / 2, H * .2, `Bravo ! +${RD.L * 10 + b}`, MGOOD); }
      }
    } else {
      S.out = true; S.outK = k; S.outT = t; S.wrong = n; this_.urgent = true;
      if (loud) { L.snd('buzz'); L.vib([90, 50, 140]); ban.show('Fausse note !', MBAD, `éliminé avec ${S.score} pts`, 1.5); }
    }
  }
  return {
    dur: P.end, hint: 'Écoute la banda, puis rejoue l’air dans le bon ordre. Une fausse note et c’est fini !',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, pos: 0, done: false, out: false, outK: -1, outT: -9, okT: -9, score: 0, tapT: -9, tapN: -1, wrong: -1, lit: -1, ti: 0}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, bandaScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) {
      if (this.mode) return; const n = tileAt(x, y), k = roundAt(t); if (n < 0 || k < 0) return; const RD = P.R[k];
      if (t < RD.pe) { if (!S.out) popTxt(W / 2, H * .2, 'Écoute d’abord !', '#fff'); return; }
      if (t >= RD.ie) return;
      press(n, t);
    },
    up() {},
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      const k = roundAt(t); if (k < 0) return; const RD = P.R[k], loud = !this._ghost && !this.mode;
      if (k !== S.k) { S.k = k; S.lit = -1; S.ti = 0; if (this.mode !== 'tv') { S.pos = 0; S.done = false; } if (loud && !S.out) ban.show(`Manche ${k + 1}/${BD_MAX}`, MGOLD, `${RD.L} notes à retenir`, 1); }
      const li = Math.floor((t - RD.p0) / RD.ns);                 // la banda joue
      if (li >= 0 && li < RD.L && li !== S.lit && t - RD.p0 - li * RD.ns < RD.ns * .72) { S.lit = li; if (loud) L.snd('banda', P.seq[li]); }
      if (this.mode === 'tv') return;
      if (!S.out && !S.done && t >= RD.ie) { S.out = true; S.outK = k; S.outT = RD.ie; this.urgent = true; if (loud) { L.snd('buzz'); ban.show('Trop lent !', MBAD, `éliminé avec ${S.score} pts`, 1.5); } }
      if (this.mode === 'ai' && plan && !S.out && !S.done) { const T = plan.taps[k]; while (S.ti < T.length && t >= T[S.ti].t) { press(T[S.ti++].n, t); if (S.out || S.done) break; } }
    },
    draw(g, t) {
      const dt = 1 / 60, k0 = roundAt(t), k = Math.max(0, k0), RD = P.R[k], ph = k0 < 0 ? 'go' : t < RD.pe ? 'play' : t < RD.ie ? 'in' : 'pause';
      // la fête au Mercadial : façades, guirlandes de fanions, la banderole
      bgLayer(g, W, H, BG, 'banda', b => {
        b.fillStyle = vgrad(b, 0, H * .3, ['#1d2b53', '#3b3f7a', '#7a5c8f']); b.fillRect(0, 0, W, H * .3);
        const cols = ['#e8d5b0', '#d9b99b', '#f0e2c8', '#c9a88a', '#e3cfa8'];
        for (let i = 0; i < 6; i++) { const x = i * W / 5.5 - W * .05, h = H * (.12 + (i % 3) * .03); rr(b, x, H * .3 - h, W / 5.5 + 2, h, 0, cols[i % 5]); for (let j = 0; j < 2; j++) rr(b, x + W * (.04 + j * .08), H * .3 - h + H * .025, W * .04, H * .035, 2, '#ffcf6b'); b.fillStyle = '#9c4a33'; b.beginPath(); b.moveTo(x - 4, H * .3 - h); b.lineTo(x + W / 11, H * .3 - h - H * .04); b.lineTo(x + W / 5.5 + 4, H * .3 - h); b.fill(); }
        b.fillStyle = vgrad(b, H * .26, H, ['#7a6a58', '#5e5143']); b.fillRect(0, H * .26, W, H * .74);
        for (let y = H * .27; y < H; y += H * .03) for (let x = ((y / (H * .03)) % 2) * W * .03; x < W; x += W * .06) rr(b, x + 1, y + 1, W * .058, H * .028, 4, 'rgba(255,255,255,.05)');
        for (const [y0, sag] of [[H * .05, H * .05], [H * .13, H * .04]]) { b.strokeStyle = '#ddd'; b.lineWidth = 1; b.beginPath(); for (let x = 0; x <= W; x += 4) b.lineTo(x, y0 + Math.sin(x / W * Math.PI) * sag); b.stroke(); for (let i = 0; i < 12; i++) { const x = (i + .5) * W / 12, y = y0 + Math.sin(x / W * Math.PI) * sag; b.fillStyle = ['#e63946', '#ffb703', '#3a86ff', '#2ec27e'][i % 4]; b.beginPath(); b.moveTo(x - W * .03, y); b.lineTo(x + W * .03, y); b.lineTo(x, y + H * .03); b.fill(); } }
      });
      // en haut : où on en est
      txf(g, `manche ${k + 1}/${BD_MAX} · ${RD.L} notes`, W * .06, H * .2, H * .02, '#fff', {w: 800, a: 'left', st: true, sw: 3});
      rr(g, W * .66, H * .18, W * .3, H * .042, H * .021, 'rgba(10,8,30,.6)'); txf(g, `${S.score} pts`, W * .81, H * .201, H * .022, MGOLD, {w: 900});
      let head = '', hc = '#fff';
      if (ph === 'go') head = 'La banda s’installe…';
      else if (this.mode) head = ph === 'play' ? 'La banda joue…' : ph === 'in' ? 'À vous !' : '';
      else if (S.out) { head = 'Éliminé : regarde les autres !'; hc = '#ffb4b4'; }
      else if (ph === 'play') head = 'Écoute bien…';
      else if (ph === 'in') { head = S.done ? 'Bravo !' : 'À toi : rejoue l’air !'; hc = S.done ? '#8ff0b0' : MGOLD; }
      else head = S.done ? 'Bravo ! Une note de plus…' : '';
      if (head) txf(g, head, W / 2, H * .245, H * .032, hc, {w: 900, st: true, sw: 5});
      if (ph === 'in') { const f = clamp01((RD.ie - t) / RD.win); rr(g, W * .2, H * .263, W * .6, H * .006, 3, 'rgba(255,255,255,.25)'); rr(g, W * .2, H * .263, W * .6 * f, H * .006, 3, f < .25 ? MBAD : MGOOD); }
      // les quatre instruments (ce sont aussi les boutons)
      for (let n = 0; n < 4; n++) {
        const [x0, y0, w, h] = tileRect(n), col = BD_INS[n][1];
        let lit = 0;
        if (ph === 'play') { const i = Math.floor((t - RD.p0) / RD.ns); if (i >= 0 && i < RD.L && P.seq[i] === n && t - RD.p0 - i * RD.ns < RD.ns * .72) lit = 1; }
        if (!this.mode && S.tapN === n && t - S.tapT < .2) lit = S.out && S.wrong === n && t - S.outT < .2 ? 2 : 1;
        const sc = lit ? 1.04 : 1;
        g.save(); g.translate(x0 + w / 2, y0 + h / 2); g.scale(sc, sc);
        if (lit) { g.save(); g.globalAlpha = .45; rr(g, -w / 2 - 8, -h / 2 - 8, w + 16, h + 16, w * .14, lit === 2 ? MBAD : col); g.restore(); }
        rr(g, -w / 2, -h / 2, w, h, w * .12, lit === 2 ? '#7a1e22' : lit ? col : shade(col, -.55), lit ? '#fff' : 'rgba(255,255,255,.25)', lit ? 4 : 2);
        g.save(); g.globalAlpha = lit ? 1 : .75; bdIns(g, n, 0, -h * .06, Math.min(w, h) * .62); g.restore();
        txf(g, BD_INS[n][0], 0, h * .36, Math.min(w, h) * .1, '#fff', {w: 900, st: true, sw: 3});
        g.restore();
      }
      if (ph === 'play') for (let i = 0; i < RD.L; i++) circ(g, W / 2 + (i - (RD.L - 1) / 2) * W * .05, H * .738, W * .014, t >= RD.p0 + i * RD.ns ? '#fff' : 'rgba(255,255,255,.25)');
      if (ph === 'in' && !this.mode && !S.out) for (let i = 0; i < RD.L; i++) circ(g, W / 2 + (i - (RD.L - 1) / 2) * W * .05, H * .738, W * .014, i < S.pos ? MGOOD : 'rgba(255,255,255,.3)');
      // toute la bande, avec ses notes déjà rejouées
      const line_ = mpLine(rivals, myOrd), nn = line_.length, span = W * Math.min(.78, .22 * (nn - 1)), gap = nn > 1 ? span / (nn - 1) : 0;
      const s = Math.min(W * .09, H * .055, nn > 1 ? gap * .45 : W), gy = H * .955;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {score: R.a[1], pos: R.a[3], done: !!R.a[4], out: !!R.a[5], okT: R.a[6], outT: R.a[7]} : {score: 0, pos: 0, done: false, out: false, okT: -9, outT: -9}; }
        const out = st.out, outAgo = t - st.outT;
        ell(g, x, gy + 2, s * .6, s * .15, 'rgba(0,0,0,.3)');
        mpKid(g, x, gy, s, nm, col, out ? (outAgo < 1.4 ? 'fall' : 'out') : t - st.okT < 1 ? 'cheer' : 'stand', out ? outAgo : t * 2 + i, alpha * (out && outAgo > 1.4 ? .5 : 1));
        if (!out && ph === 'in') { const m = Math.min(RD.L, 9); for (let j = 0; j < m; j++) circ(g, x + (j - (m - 1) / 2) * s * .2, gy - s * 2.15, s * .07, j < st.pos ? MGOOD : 'rgba(255,255,255,.35)'); }
        if (st.done && !out && ph !== 'go') mpMark(g, x, gy - s * 2.5, s, true, Math.min(.69, (t - st.okT) / 1.5));
        if (out) mpMark(g, x, gy - s * 2.4, s, false, Math.min(.69, outAgo / 2));
        if (e.me && nn > 1 && !out && !st.done) mpToi(g, x, gy - s * 2.8, s, t);
        if (!e.me) txf(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.score}`, x, gy + s * .3, s * .26, '#fff', {w: 800, st: true, sw: 3, mw: gap * .95 || W});
      });
      fx.draw(g); ban.draw(g, W, H * .5, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('music-notes')} ${S.score} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.score, S.k, S.pos, S.done ? 1 : 0, S.out ? 1 : 0, Math.round(S.okT * 1000) / 1000, Math.round(S.outT * 1000) / 1000],
    apply(a) { const [, sc, , pos, done, out, okT, outT] = a; S.score = sc; S.pos = pos; S.done = !!done; S.out = !!out; S.okT = okT; S.outT = outT; },
    ai(v, salt = 1) {                                          // combien de manches réussies, quels bonus de vitesse, puis la manche ratée (fausse note ou trop lent)
      const r = seedR(cfg, 861 + salt); v = Math.max(0, Math.round(v));
      let m = 0, base = 0; while (m < BD_MAX && base + P.R[m].L * 10 <= v) { base += P.R[m].L * 10; m++; }
      const b = P.R.map(() => 0); let rem = Math.min(v - base, 9 * m);
      while (rem > 0) { const i = Math.floor(r() * m); if (b[i] < 9) { b[i]++; rem--; } }
      const taps = P.R.map((RD, k) => {
        const T = [], s = P.seq;
        if (k < m) { const done = RD.pe + RD.win * (1 - (b[k] + .5) / 10); for (let i = 0; i < RD.L; i++) T.push({t: RD.pe + (done - RD.pe) * (i + 1) / RD.L, n: s[i]}); }
        else if (k === m) {
          const f = Math.floor(r() * RD.L);
          if (r() < .72) { const tf = RD.pe + .45 + r() * Math.min(2, RD.win * .45); for (let i = 0; i < f; i++) T.push({t: RD.pe + (tf - RD.pe) * (i + 1) / (f + 1), n: s[i]}); T.push({t: tf, n: (s[f] + 1 + Math.floor(r() * 3)) % 4}); }
          else for (let i = 0; i < f; i++) T.push({t: RD.pe + .5 + i * .45, n: s[i]});
        }
        return T;
      });
      plan = {b, taps};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _plan: () => P,
    endT: () => P.end + .2,
  };
}
PLACE_GAMES.banda = {
  ghostRec: r => r.k,
  name: 'La banda de Saint-Céré', rule: 'C’est la fête au Mercadial ! La banda joue un petit air sur ses quatre instruments : la trompette, la grosse caisse, le tuba et les cymbales (chacun s’allume quand il joue). Puis tout le monde le rejoue en même temps, en touchant les instruments dans le même ordre. À chaque manche, une note de plus. Une fausse note, ou trop lent, et tu es éliminé ! Chaque manche réussie rapporte 10 points par note, plus un bonus si tu as été rapide.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 400, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'jusqu’à la fausse note',
  bot: c => { const P = bandaPlan(c.seed), mem = 4 + R() * 4.2; let v = 0; for (const RD of P.R) { const pf = RD.L > mem ? .5 + (RD.L - mem) * .25 : .05 + RD.L * .015; if (R() < pf) break; v += RD.L * 10 + Math.floor(R() * 7); } return v; },
  sim: progSim(v => v, 50000), dur: (v, c) => bandaPlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('music-notes')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: bandaScene,
};

// ================================================================ 12. LA PÊCHE À LA BAVE
// Tout le monde pêche au bord de la Bave, le même poisson rôde. Le bouchon frétille, plonge à moitié… fausses alertes !
// Ferre (touche l'écran) seulement quand il COULE pour de bon : plus tu es rapide, plus le poisson compte. Trop tôt, il fuit.
// Trop tard, il a mangé l'appât. Cinq poissons, et le dernier, c'est le gros brochet de la Bave.
const PC_N = 5, PC_GO = 2, PC_W = .62, PC_SHOW = 1.6;
const PC_FISH = [['un gardon', 30, '#b8c4cc'], ['une perche', 40, '#9cbf4a'], ['une truite', 50, '#c98f6b'], ['un chevesne', 40, '#a7b0a0']], PC_BIG = ['le brochet de la Bave !', 100, '#6f8f3a'];
const pcPts = (val, dt) => Math.round(val * (1 - .6 * Math.min(1, Math.max(0, dt) / PC_W)));
function pechePlan(seed) {
  const r = mulberry((seed ^ 0x70656368) >>> 0), K = []; let t = PC_GO;
  for (let k = 0; k < PC_N; k++) {
    const f = k === PC_N - 1 ? PC_BIG : PC_FISH[Math.floor(r() * 4)], land = t + .9, B = land + 2.6 + r() * 3.4 + (k === PC_N - 1 ? .8 : 0), ev = [];
    for (let x = land + .8 + r() * .7; x < B - .75;) { const big = k >= 1 && r() < .2 + k * .07; ev.push({t: x, d: big ? .5 + r() * .15 : .15 + r() * .13, len: big ? .45 : .3, big}); x += (big ? .95 : .55) + r() * 1.2; }
    K.push({t, land, B, f, ev, end: B + PC_W + PC_SHOW}); t = B + PC_W + PC_SHOW;
  }
  return {K, end: t};
}
const pcDip = (K, t) => {                                       // de combien le bouchon s'enfonce (1 : il a coulé)
  if (t < K.land) return 0;
  if (t >= K.B && t < K.B + PC_W) return Math.min(1.25, (t - K.B) / .07 * 1.25);
  if (t >= K.B + PC_W) return Math.max(0, 1.25 - (t - K.B - PC_W) / .25 * 1.25);
  let d = 0; for (const e of K.ev) { const u = (t - e.t) / e.len; if (u > 0 && u < 1) d = Math.max(d, e.d * Math.sin(u * Math.PI)); } return d;
};
function pcFish(g, x, y, s, col, a) {                           // un poisson au bout de la ligne
  g.save(); g.translate(x, y); g.rotate(a);
  ell(g, 0, 0, s * .45, s * .18, col); g.beginPath(); g.moveTo(s * .38, 0); g.lineTo(s * .62, -s * .16); g.lineTo(s * .62, s * .16); g.closePath(); g.fillStyle = shade(col, -.2); g.fill();
  circ(g, -s * .28, -s * .04, s * .04, '#111'); g.beginPath(); g.moveTo(-s * .05, -s * .16); g.lineTo(s * .12, -s * .27); g.lineTo(s * .2, -s * .14); g.fillStyle = shade(col, -.25); g.fill();
  g.restore();
}
function pcFloat(g, x, y, s, dip, t) {                          // le bouchon rouge et blanc, à moitié dans l'eau
  const yy = y + dip * s * .55, wob = Math.sin(t * 2.3) * s * .03;
  g.save(); g.beginPath(); g.rect(x - s, y - s * 2, s * 2, s * 2); g.clip();                  // ce qui dépasse de l'eau
  line(g, x + wob, yy - s * .55, x + wob, yy - s * 1.05, '#222', Math.max(1.5, s * .05));
  circ(g, x + wob, yy - s * 1.05, s * .06, '#ffd23f');
  g.beginPath(); g.arc(x + wob, yy - s * .2, s * .32, Math.PI, 0); g.fillStyle = '#e63946'; g.fill();
  g.beginPath(); g.moveTo(x + wob - s * .32, yy - s * .2); g.lineTo(x + wob, yy - s * .6); g.lineTo(x + wob + s * .32, yy - s * .2); g.fill();
  rr(g, x + wob - s * .32, yy - s * .22, s * .64, s * .22, 2, '#fff');
  g.restore();
  g.save(); g.globalAlpha = .35; ell(g, x, y + s * .04, s * (.5 + dip * .3), s * .1, '#cfefff'); g.restore();
}
function pecheScene(cfg, q) {
  const P = pechePlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const rings = [];
  const roundAt = t => { for (let k = PC_N - 1; k >= 0; k--) if (t >= P.K[k].t) return k; return -1; };
  function strike(t) {
    const k = roundAt(t); if (k < 0 || S.tapK === k) return; const K = P.K[k];
    if (t < K.land + .25 || t >= K.B + PC_W) return;           // pendant le lancer, ou une fois le poisson parti : rien
    S.tapK = k; S.tapT = t; const loud = !this_._ghost && !this_.mode; this_.urgent = true;
    if (t >= K.B) {
      const p = this_.mode === 'ai' && plan ? plan.p[k] : pcPts(K.f[1], t - K.B);
      S.total += p; S.last = p; S.res = 1; S.resK = k; S.resT = t;
      if (loud) { L.snd('splash', .7); L.snd(p >= K.f[1] * .85 ? 'cheer' : 'ding', p >= K.f[1] * .85 ? undefined : 3); popTxt(W / 2, H * .3, `+${p} · ${K.f[0]}`, MGOLD); fx.burst(W / 2, H * .44, 18, ['#cfefff', '#ffffff', '#8fd3ff'], 220, .6, 300, 4); }
    } else {
      S.last = 0; S.res = 2; S.resK = k; S.resT = t;
      if (loud) { L.snd('splash', .4); L.vib(70); }
    }
  }
  return {
    dur: P.end + .2, hint: 'Le bouchon frétille : fausse alerte ! Ferre seulement quand il coule pour de bon.',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, total: 0, tapK: -1, tapT: -9, res: 0, resK: -1, resT: -9, last: 0}; fx = mkFx(); ban = mkBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, pecheScene, cfg, W, H, 7); myOrd = mpMyOrd(q); },
    down(x, y, t) { if (!this.mode) strike(t); },
    up() {},
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      const k = roundAt(t); if (k < 0) return; const K = P.K[k], loud = !this._ghost && !this.mode;
      if (k !== S.k) { S.k = k; S.evi = 0; if (loud) { L.snd('whoosh'); ban.show(`Poisson ${k + 1}/${PC_N}`, MGOLD, k === PC_N - 1 ? 'le gros brochet rôde…' : 'chut… on lance', 1); } }
      if (loud) {                                              // les « ploc » des fausses alertes, et le grand plouf de la vraie touche
        while (S.evi < K.ev.length && t >= K.ev[S.evi].t) { const e = K.ev[S.evi++]; L.snd('tok', e.big ? .9 : .4); rings.push({t, big: e.big}); }
        if (S.biteK !== k && t >= K.B) { S.biteK = k; L.snd('splash', 1); rings.push({t, big: true, bite: true}); }
      }
      if (this.mode === 'tv') return;
      if (S.resK !== k && t >= K.B + PC_W) { S.res = 3; S.resK = k; S.resT = K.B + PC_W; S.last = 0; if (loud) L.snd('buzz'); }
      if (this.mode === 'ai' && plan && S.tapK !== k && plan.tap[k] !== null && t >= plan.tap[k]) strike(Math.max(t, K.land + .26));
    },
    draw(g, t) {
      const dt = 1 / 60, k0 = roundAt(t), k = Math.max(0, k0), K = P.K[k], dip = k0 < 0 ? 0 : pcDip(K, t);
      // la Bave : l'autre rive (arbres, maisons de Saint-Céré), l'eau, notre berge
      bgLayer(g, W, H, BG, 'bave', b => {
        b.fillStyle = vgrad(b, 0, H * .2, ['#9fd3f0', '#d6ecf5']); b.fillRect(0, 0, W, H * .2);
        for (let i = 0; i < 7; i++) { const x = i * W / 6.5, h = H * (.06 + (i % 3) * .02); rr(b, x, H * .2 - h, W / 7, h, 0, ['#efe2c6', '#e3d2b0', '#f3e9d4'][i % 3]); b.fillStyle = '#8a4a36'; b.beginPath(); b.moveTo(x - 3, H * .2 - h); b.lineTo(x + W / 14, H * .2 - h - H * .03); b.lineTo(x + W / 7 + 3, H * .2 - h); b.fill(); }
        rr(b, W * .7, H * .02, W * .05, H * .12, 2, '#d8c7a5'); b.fillStyle = '#7a6a58'; b.beginPath(); b.moveTo(W * .69, H * .02); b.lineTo(W * .725, -H * .02); b.lineTo(W * .76, H * .02); b.fill();
        for (let i = 0; i < 14; i++) circ(b, (i * 0.075 + .02) * W, H * .205, W * (.04 + (i % 3) * .012), ['#4e8a3e', '#5e9b49', '#3f7a33'][i % 3]);
        b.fillStyle = vgrad(b, H * .21, H * .76, ['#3f7f8c', '#2f6b78', '#26606c']); b.fillRect(0, H * .21, W, H * .55);
        b.strokeStyle = 'rgba(255,255,255,.12)'; b.lineWidth = 2; for (let i = 0; i < 26; i++) { const x = (i * 97) % W, y = H * (.24 + ((i * 37) % 50) / 100); b.beginPath(); b.moveTo(x, y); b.lineTo(x + W * .08, y); b.stroke(); }
        b.fillStyle = vgrad(b, H * .75, H, ['#6aa84f', '#4f8a3a']); b.beginPath(); b.moveTo(0, H * .77); for (let x = 0; x <= W; x += W / 12) b.lineTo(x, H * (.76 + .01 * Math.sin(x * .05))); b.lineTo(W, H); b.lineTo(0, H); b.fill();
        for (let i = 0; i < 18; i++) { const x = (i * 53) % W; line(b, x, H * .79, x + 3, H * .74, '#3e6e2c', 2); }
      });
      // les ronds dans l'eau
      for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i], u = (t - r.t) / (r.bite ? 1.2 : .8); if (u > 1) { rings.splice(i, 1); continue; } g.save(); g.globalAlpha = (1 - u) * .7; g.strokeStyle = '#e8f8ff'; g.lineWidth = 2; g.beginPath(); g.ellipse(W / 2, H * .44, W * (.08 + u * (r.big ? .25 : .14)), H * (.012 + u * (r.big ? .035 : .02)), 0, 0, Math.PI * 2); g.stroke(); g.restore(); }
      // LE bouchon, en grand
      if (k0 >= 0) {
        if (t < K.land) { const u = clamp01((t - K.t) / .9); circ(g, W / 2, lerp(H * .7, H * .44, u) - Math.sin(u * Math.PI) * H * .12, W * .02, '#e63946'); }
        else pcFloat(g, W / 2, H * .44, W * .16, dip, t);
        txf(g, `poisson ${k + 1}/${PC_N}`, W * .06, H * .245, H * .02, '#e8f8ff', {w: 800, a: 'left', st: true, sw: 3});
        let msg = '', mc = '#fff';
        if (S.resK === k && !this.mode) { msg = S.res === 1 ? `Ferré ! +${S.last} · ${K.f[0]}` : S.res === 2 ? 'Trop tôt : le poisson a filé !' : 'Trop tard : il a mangé l’appât…'; mc = S.res === 1 ? MGOLD : '#ffb4b4'; }
        else if (t >= K.land && t < K.B + PC_W) msg = this.mode ? 'Chut…' : 'Attends qu’il coule pour de bon…';
        if (msg) txf(g, msg, W / 2, H * .6, H * (msg.length > 26 ? .024 : .03), mc, {w: 900, st: true, sw: 5, mw: W * .9});
      } else tx(g, 'À la pêche !', W / 2, H * .4, H * .05, '#fff');
      rr(g, W * .66, H * .225, W * .3, H * .042, H * .021, 'rgba(10,30,40,.55)'); txf(g, `${S.total} pts`, W * .81, H * .246, H * .022, MGOLD, {w: 900});
      // toute la bande sur la berge, la canne à la main
      const line_ = mpLine(rivals, myOrd), nn = line_.length, span = W * Math.min(.76, .22 * (nn - 1)), gap = nn > 1 ? span / (nn - 1) : 0;
      const s = Math.min(W * .09, H * .062, nn > 1 ? gap * .45 : W), gy = H * .955;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {total: R.a[1], tapK: R.a[2], tapT: R.a[3], res: R.a[4], resK: R.a[2], last: R.a[5], resT: R.a[3]} : {total: 0, tapK: -1, tapT: -9, res: 0, resK: -1, last: 0, resT: -9}; }
        const mine = st.resK === k && k0 >= 0, res = mine ? st.res : 0, ago = t - (st.resT || -9), pull = res && res < 3 ? clamp01(1 - ago / 1.4) : 0;
        ell(g, x, gy + 2, s * .6, s * .15, 'rgba(0,0,0,.25)');
        mpKid(g, x, gy, s, nm, col, res === 1 && ago < 1.2 ? 'cheer' : 'stand', t * 2 + i, alpha);
        const hx = x + s * .35, hy = gy - s * 1.15, tx2 = x + s * (.9 - pull * .5), ty2 = gy - s * (2.6 + pull * .6);
        g.save(); g.globalAlpha = alpha; line(g, hx, hy, tx2, ty2, '#6b4425', Math.max(2, s * .07));
        const fy = H * .7, fdip = k0 >= 0 && t >= K.land ? pcDip(K, t) : 0, fx2 = x + s * .1;
        if (res === 1 && ago < 1.6) { line(g, tx2, ty2, tx2, ty2 + s * .9, 'rgba(255,255,255,.7)', 1); pcFish(g, tx2, ty2 + s * 1.25, s * (K.f[1] >= 100 ? 1.5 : 1.1), K.f[2], Math.PI / 2 + Math.sin(t * 14) * .3); }
        else if (!res || res === 3) { line(g, tx2, ty2, fx2, fy + fdip * s * .2, 'rgba(255,255,255,.55)', 1); if (k0 >= 0 && t >= K.land) pcFloat(g, fx2, fy, s * .45, fdip, t + i); }
        g.restore();
        if (res === 1 && ago < 1.4) txf(g, '+' + st.last, x, gy - s * 3.3 - ago * 20, s * .42, MGOLD, {w: 900, st: true, sw: 3});
        if (res === 2) txf(g, 'trop tôt', x, gy - s * 2.1, s * .3, '#ffb4b4', {w: 900, st: true, sw: 3});
        if (res === 3) txf(g, 'raté', x, gy - s * 2.1, s * .3, '#ffd2a0', {w: 900, st: true, sw: 3});
        if (e.me && nn > 1) mpToi(g, x - s * .1, gy - s * 2.55, s * .9, t);
        if (!e.me) txf(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.total}`, x, gy + s * .3, s * .26, '#fff', {w: 800, st: true, sw: 3, mw: gap * .95 || W});
      });
      fx.draw(g); ban.draw(g, W, H * .52, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.total,
    live: () => S.total, scoreTxt: () => `${ic('fish')} ${S.total} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.total, S.resK, Math.round(S.resT * 1000) / 1000, S.resK >= 0 ? S.res : 0, S.last],
    apply(a) { const [, tot, rk, rT, res, last] = a; S.total = tot; S.resK = rk; S.resT = rT; S.res = res; S.last = last; },
    ai(v, salt = 1) {                                          // quels poissons il attrape (et à quelle vitesse) pour finir pile à v ; les autres : trop tôt ou trop tard
      const r = seedR(cfg, 871 + salt); v = Math.max(0, Math.round(v));
      const lo = P.K.map(K => pcPts(K.f[1], PC_W - 1e-6)), hi = P.K.map(K => K.f[1]);
      const subs = []; for (let m = 0; m < 1 << PC_N; m++) { let a = 0, b = 0, c = 0; for (let i = 0; i < PC_N; i++) if (m >> i & 1) { a += lo[i]; b += hi[i]; c++; } subs.push({m, a, b, c, w: r()}); }
      subs.sort((x, y) => (Math.abs(x.c - 3.6) - Math.abs(y.c - 3.6)) || x.w - y.w);
      let sub = subs.find(x => v >= x.a && v <= x.b);
      if (!sub) { sub = subs.reduce((bst, x) => { const d = v < x.a ? x.a - v : v - x.b; return !bst || d < bst.d ? {...x, d} : bst; }, null); v = Math.max(sub.a, Math.min(sub.b, v)); }
      const p = P.K.map((_, i) => sub.m >> i & 1 ? lo[i] : 0); let rem = v - sub.a;
      const ids = P.K.map((_, i) => i).filter(i => sub.m >> i & 1);
      while (rem > 0) { const i = ids[Math.floor(r() * ids.length)]; const add = Math.min(rem, hi[i] - p[i], 1 + Math.floor(r() * 8)); p[i] += add; rem -= add; }
      const tap = P.K.map((K, i) => {
        if (sub.m >> i & 1) { const dt = Math.min(PC_W - .08, PC_W * (1 - p[i] / K.f[1]) / .6); return K.B + Math.max(0, dt); }
        if (r() < .55) { const big = K.ev.filter(e => e.big), e = (big.length ? big : K.ev)[Math.floor(r() * (big.length ? big.length : K.ev.length))]; return e ? Math.max(K.land + .3, e.t + e.len * .45) : Math.max(K.land + .3, K.B - .35); }
        return null;
      });
      plan = {p, tap};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _plan: () => P,
    endT: () => P.end + .3,
  };
}
PLACE_GAMES.peche = {
  ghostRec: r => r.k,
  name: 'La pêche à la Bave', rule: 'Toute la bande pêche au bord de la Bave, et le même poisson rôde sous tous les bouchons. Le bouchon frétille, puis plonge à moitié… fausses alertes ! Ferre (touche l’écran) seulement quand il COULE pour de bon : plus tu es rapide, plus le poisson compte. Trop tôt, il file ; trop tard, il a mangé l’appât. Cinq poissons, et le dernier, c’est le gros brochet de la Bave (il compte double).',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 400, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'en cinq poissons',
  bot: c => { const P = pechePlan(c.seed), jit = R() * .25; let v = 0; for (const K of P.K) { if (K.ev.some(e => R() < (e.big ? .22 : .05))) continue; const rt = .17 + jit + R() * .32; if (rt < PC_W) v += pcPts(K.f[1], rt); } return v; },
  sim: progSim(v => v, 30000), dur: (v, c) => pechePlan(c.seed).end * 1000,
  viz: s => `<span class="mv-txt">${ic('fish')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: pecheScene,
};
