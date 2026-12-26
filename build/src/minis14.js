// ================================================================ TROIS AUTRES JEUX « TOUS ENSEMBLE », toujours dans l'esprit de 1, 2, 3… Moussette :
// 10. LES CAVES DU MAURY : on descend tous à la cave ; à chaque marche, un butin… ou un danger. Remonte à temps avec ton butin !
// 11. LE CONCERT DE LA FÊTE À SAINT-CÉRÉ : la banda joue un air, tout le monde le rejoue ; une fausse note et on reprend du début
// 12. LA PÊCHE À LA BAVE : le bouchon frétille (fausse alerte !)… ferre seulement quand il coule pour de bon

// ================================================================ 10. LES CAVES DU MAURY
// Toute la bande descend à la cave du Dyonisos. À chaque marche, on découvre ce qu'il y a : des bouteilles (le butin grossit)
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
      else tx(g, 'La cave du Dyonisos', W / 2, H * .33, H * .045, '#ffd28a');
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
  name: 'La cave du Dyonisos', rule: 'Toute la bande descend à la cave du Dyonisos, marche après marche. À chaque marche, on découvre ce qu’il y a : des bouteilles (le butin de la descente grossit, les grands crus rapportent gros)… ou un danger : un rat, l’ampoule qui grille, le patron qui descend. Le premier, ce n’est qu’une alerte. Mais au DEUXIÈME danger du même genre, tous ceux qui sont encore en bas lâchent tout et perdent le butin de la descente. Touche l’écran pour remonter avec ton butin : là, il est à l’abri pour de bon. Trois descentes, le plus gros butin gagne.',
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

// ================================================================ 11. LE CONCERT DE LA FÊTE À SAINT-CÉRÉ (place du Mercadial)
// Sur la scène du Mercadial, la banda joue un air sur ses quatre instruments (trompette, grosse caisse, tuba, cymbales). Puis c'est
// à tout le monde de le rejouer, en même temps, avec les quatre gros boutons : chaque bouton fait jouer son musicien. Une note de
// plus à chaque manche. Une fausse note : on reprend l'air depuis le début, tout de suite (−5 points, 10 au plus par manche).
// Pas réussi avant la fin du temps : la manche ne rapporte rien, mais on continue jusqu'au bout du concert.
const BD_GO = 2.4, BD_MAX = 6, BD_PAUSE = .8, BD_ERR = 5, BD_ERRMAX = 2;
const BD_INS = [['Trompette', '#ffb703'], ['Grosse caisse', '#e63946'], ['Tuba', '#3a86ff'], ['Cymbales', '#2ec27e']];
function bandaPlan(seed) {
  const r = mulberry((seed ^ 0x62616e64) >>> 0), seq = [];
  for (let i = 0; i < BD_MAX + 3; i++) { let n; do n = Math.floor(r() * 4); while (i >= 2 && n === seq[i - 1] && n === seq[i - 2]); seq.push(n); }
  const RD = []; let t = BD_GO;
  for (let k = 0; k < BD_MAX; k++) {
    const L = 3 + k, ns = Math.max(.34, .56 - k * .04), p0 = t + .8, pe = p0 + L * ns + .3, win = 1.6 + L * .62, ie = pe + win;   // (le temps de rattraper une fausse note)
    RD.push({L, ns, t, p0, pe, win, ie}); t = ie + BD_PAUSE;
  }
  return {seq, R: RD, end: t + .4};
}
const bdGain = (L, b, e) => L * 10 + b - BD_ERR * Math.min(BD_ERRMAX, e);     // une manche réussie : de 10L − 10 à 10L + 9
function bdIns(g, n, x, y, s) {                                 // les quatre instruments (icônes des boutons)
  const ink = DS.ink;
  g.save(); g.translate(x, y); g.lineJoin = 'round';
  if (n === 0) {                                               // trompette
    rr(g, -s * .55, -s * .06, s * .75, s * .12, s * .06, '#f4c542', ink, 1.6);
    g.beginPath(); g.moveTo(s * .18, -s * .07); g.lineTo(s * .55, -s * .26); g.lineTo(s * .55, s * .26); g.lineTo(s * .18, s * .07); g.closePath(); g.fillStyle = '#f4c542'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
    for (const dx of [-.25, -.12, .01]) rr(g, s * dx, -s * .22, s * .07, s * .17, 2, '#d9a521', ink, 1.2);
    circ(g, -s * .58, 0, s * .06, '#d9a521');
  } else if (n === 1) {                                        // grosse caisse
    circ(g, 0, 0, s * .42 + 1.5, ink); circ(g, 0, 0, s * .42, '#c1121f'); circ(g, 0, 0, s * .34, '#fdf0d5'); circ(g, 0, 0, s * .1, 'rgba(0,0,0,.08)');
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(g, Math.cos(a) * s * .34, Math.sin(a) * s * .34, Math.cos(a) * s * .42, Math.sin(a) * s * .42, '#f4c542', 2); }
    line(g, s * .25, -s * .55, s * .05, -s * .2, '#6b4425', s * .05); circ(g, s * .05, -s * .2, s * .07, '#eee');
  } else if (n === 2) {                                        // tuba
    g.beginPath(); g.arc(0, s * .08, s * .3, 0, Math.PI * 2); g.lineWidth = s * .12 + 3; g.strokeStyle = ink; g.stroke(); g.lineWidth = s * .12; g.strokeStyle = '#e0b13a'; g.stroke();
    g.beginPath(); g.moveTo(s * .12, -s * .2); g.lineTo(s * .3, -s * .58); g.lineTo(-s * .1, -s * .58); g.lineTo(-s * .05, -s * .2); g.closePath(); g.fillStyle = '#f4c542'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.6; g.stroke();
    ell(g, s * .1, -s * .58, s * .2, s * .05, '#8a6414');
  } else {                                                     // cymbales
    for (const [dx, a] of [[-.17, -.35], [.17, .35]]) { g.save(); g.translate(s * dx, 0); g.rotate(a); g.beginPath(); g.ellipse(0, 0, s * .32, s * .09, 0, 0, Math.PI * 2); g.fillStyle = '#f2c94c'; g.fill(); g.strokeStyle = ink; g.lineWidth = 1.4; g.stroke(); ell(g, 0, -s * .02, s * .08, s * .04, '#b8891a'); g.restore(); }
    for (let i = 0; i < 3; i++) line(g, -s * .05 + i * s * .05, -s * .32, -s * .08 + i * s * .08, -s * .45, '#fff3b0', 2);
  }
  g.restore();
}
// ---- un musicien de la banda (tenue blanche, foulard et béret rouges) : (x, y) = les pieds, s = sa taille ; k = depuis quand il joue
const BD_LOOK = [{skin: '#f0c49e', hair: '#3a2a20'}, {skin: '#d9a27a', hair: '#1f1712', mus: 1}, {skin: '#e8b48e', hair: '#5a3e2e', mus: 1}, {skin: '#f3d0b5', hair: '#a0692e'}];
function bdMusician(g, n, x, y, s, t, k) {
  const ink = DS.ink, lw = Math.max(1.3, s * .012), L = BD_LOOK[n], play = k < .45, pk = play ? Math.sin(clamp01(k / .45) * Math.PI) : 0, bob = Math.sin(t * 4.2 + n * 1.3) * s * .008 - pk * s * .02;
  dsShadow(g, x, y, s * .24, s * .045, .45);
  g.save(); g.translate(x, y + bob);
  const P = (pts, fill) => { g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a * s, b * s) : g.moveTo(a * s, b * s)); g.closePath(); g.fillStyle = fill; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); };
  const limb = (x1, y1, x2, y2, x3, y3, w, c) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x1 * s, y1 * s); g.lineTo(x2 * s, y2 * s); g.lineTo(x3 * s, y3 * s); g.strokeStyle = ink; g.lineWidth = w * s + lw * 2; g.stroke(); g.strokeStyle = c; g.lineWidth = w * s; g.stroke(); };
  // les jambes (pantalon blanc), les chaussures
  for (const sd of [-1, 1]) { P([[sd * .02, -.44], [sd * .12, -.44], [sd * .11, -.04], [sd * .035, -.04]], '#f6f4ee'); g.beginPath(); g.ellipse(sd * .08 * s, -.025 * s, .07 * s, .03 * s, 0, 0, Math.PI * 2); g.fillStyle = '#2a2420'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  // le buste (chemise blanche, ceinture rouge), le foulard
  P([[-.15, -.78], [.15, -.78], [.17, -.46], [-.17, -.46]], vgrad(g, -.78 * s, -.46 * s, ['#ffffff', '#e9e7e0']));
  P([[-.17, -.5], [.17, -.5], [.17, -.43], [-.17, -.43]], '#d62828');
  P([[-.09, -.79], [.09, -.79], [0, -.66]], '#d62828');
  // la tête, le béret rouge
  const hy = -.88;
  circ(g, 0, hy * s, .1 * s + lw, ink); { const sk = g.createRadialGradient(-.03 * s, (hy - .04) * s, .01 * s, 0, hy * s, .11 * s); sk.addColorStop(0, shade(L.skin, .12)); sk.addColorStop(1, shade(L.skin, -.12)); circ(g, 0, hy * s, .1 * s, sk); }
  const puff = (n === 0 || n === 2) && play ? .03 * pk : 0;
  for (const sd of [-1, 1]) { circ(g, sd * .035 * s, (hy - .005) * s, .011 * s, ink); circ(g, sd * .055 * s, (hy + .04) * s, (.022 + puff) * s, 'rgba(240,110,110,.4)'); }
  if (L.mus) { g.fillStyle = L.hair; g.beginPath(); g.ellipse(0, (hy + .035) * s, .05 * s, .016 * s, 0, 0, Math.PI * 2); g.fill(); }
  if (n === 0 || n === 2) circ(g, .012 * s, (hy + .05) * s, (.018 + puff * .4) * s, '#7a2230'); else { g.beginPath(); g.arc(0, (hy + .03) * s, .03 * s, .2, Math.PI - .2); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); }
  g.beginPath(); g.ellipse(-.01 * s, (hy - .075) * s, .12 * s, .045 * s, -.12, 0, Math.PI * 2); g.fillStyle = '#c81e2a'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); line(g, -.01 * s, (hy - .115) * s, .01 * s, (hy - .14) * s, ink, lw * 1.4);
  // l'instrument et les bras : au repos, ou en train de jouer
  if (n === 0) {                                               // la trompette : on la lève, on souffle
    const a = -.15 - pk * .35; g.save(); g.translate(.02 * s, (hy + .05) * s); g.rotate(a);
    rr(g, 0, -.016 * s, .26 * s, .032 * s, .016 * s, '#f4c542', ink, lw); g.beginPath(); g.moveTo(.22 * s, -.02 * s); g.lineTo(.34 * s, -.07 * s); g.lineTo(.34 * s, .07 * s); g.lineTo(.22 * s, .02 * s); g.closePath(); g.fillStyle = '#ffd666'; g.fill(); g.stroke();
    for (const dx of [.08, .12, .16]) rr(g, dx * s, -.05 * s, .018 * s, .035 * s, 1, '#d9a521', ink, 1);
    g.restore();
    limb(-.14, -.74, -.12, -.6, .06, (hy + .06 + a * .2), .045, '#ffffff'); limb(.14, -.74, .16, -.62, .14, (hy + .02 + a * .3), .045, '#ffffff');
  } else if (n === 1) {                                        // la grosse caisse sur le ventre, la mailloche qui tape
    limb(-.14, -.74, -.2, -.62, -.12, -.56, .045, '#ffffff');
    g.save(); g.translate(0, -.58 * s); g.scale(1 + pk * .04, 1 + pk * .04); g.beginPath(); g.ellipse(0, 0, .2 * s, .2 * s, 0, 0, Math.PI * 2); g.fillStyle = '#c1121f'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    g.beginPath(); g.ellipse(-.02 * s, 0, .16 * s, .17 * s, 0, 0, Math.PI * 2); g.fillStyle = '#fdf0d5'; g.fill(); g.stroke(); for (let i = 0; i < 6; i++) { const aa = i / 6 * Math.PI * 2; circ(g, Math.cos(aa) * .185 * s, Math.sin(aa) * .185 * s, .012 * s, '#f4c542'); } g.restore();
    const ma = play ? -.2 + pk * 1.1 : -.6; limb(.14, -.74, .26, -.66, .24 + Math.cos(ma) * .02, -.66 + Math.sin(ma) * .02, .045, '#ffffff');
    g.save(); g.translate(.24 * s, -.66 * s); g.rotate(ma + 2.6); line(g, 0, 0, .16 * s, 0, '#6b4425', .022 * s); circ(g, .17 * s, 0, .035 * s, '#f4f1e6'); g.strokeStyle = ink; g.lineWidth = 1; g.beginPath(); g.arc(.17 * s, 0, .035 * s, 0, Math.PI * 2); g.stroke(); g.restore();
  } else if (n === 2) {                                        // le tuba qui s'enroule, le pavillon au-dessus de l'épaule
    g.save(); g.translate(-.02 * s, -.62 * s); g.scale(1 + pk * .03, 1 + pk * .05);
    g.beginPath(); g.arc(0, 0, .14 * s, 0, Math.PI * 2); g.lineWidth = .06 * s + lw * 2; g.strokeStyle = ink; g.stroke(); g.lineWidth = .06 * s; g.strokeStyle = '#e0b13a'; g.stroke();
    g.beginPath(); g.moveTo(.06 * s, -.12 * s); g.lineTo(.16 * s, -.36 * s); g.lineTo(-.04 * s, -.36 * s); g.lineTo(-.02 * s, -.12 * s); g.closePath(); g.fillStyle = '#f4c542'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke();
    g.beginPath(); g.ellipse(.06 * s, -.36 * s, .11 * s, .03 * s, 0, 0, Math.PI * 2); g.fillStyle = '#8a6414'; g.fill(); g.stroke(); g.restore();
    limb(-.14, -.74, -.2, -.62, -.1, -.6, .045, '#ffffff'); limb(.14, -.74, .2, -.64, .1, -.62, .045, '#ffffff');
  } else {                                                     // les cymbales : écartées, puis frappées au-dessus de la tête
    const sp = play ? (1 - pk) * .22 + .02 : .26, up = play ? pk * .12 : 0;
    for (const sd of [-1, 1]) { const cx = sd * sp, cy = -.64 - up; limb(sd * .14, -.74, sd * (sp + .06), -.68 - up * .5, cx, cy, .045, '#ffffff');
      g.save(); g.translate(cx * s, cy * s); g.rotate(sd * (play ? .2 + pk * .9 : 1.2)); g.beginPath(); g.ellipse(0, 0, .14 * s, .04 * s, 0, 0, Math.PI * 2); g.fillStyle = '#f2c94c'; g.fill(); g.strokeStyle = ink; g.lineWidth = lw; g.stroke(); ell(g, 0, -.008 * s, .035 * s, .015 * s, '#b8891a'); g.restore(); }
  }
  g.restore();
  // ce qui sort de l'instrument quand il joue : des notes, une onde de choc, des étincelles
  if (play) {
    const a = 1 - clamp01(k / .45), cx = x, cy = y + bob - s * .65;
    if (n === 0 || n === 2) for (let i = 0; i < 3; i++) { const u = clamp01(k / .45) + i * .15; g.globalAlpha = a; dsText(g, i % 2 ? '♫' : '♪', cx + s * (n === 0 ? .32 + u * .25 : .1 + Math.sin(u * 6) * .06), cy - s * (n === 0 ? .25 + u * .3 : .45 + u * .35), s * .11, BD_INS[n][1], {out: DS.ink, ow: 2, sh: false}); g.globalAlpha = 1; }
    if (n === 1) for (let i = 0; i < 2; i++) { const u = clamp01(k / .45) + i * .2; g.globalAlpha = a * .8; g.beginPath(); g.arc(cx, y + bob - s * .58, s * (.22 + u * .25), 0, Math.PI * 2); g.strokeStyle = '#fff'; g.lineWidth = 2.5 * (1 - u * .5); g.stroke(); g.globalAlpha = 1; }
    if (n === 3) for (let i = 0; i < 8; i++) { const aa = i * Math.PI / 4 + .3, u = clamp01(k / .45); g.globalAlpha = a; line(g, cx + Math.cos(aa) * s * (.08 + u * .1), y + bob - s * .76 + Math.sin(aa) * s * (.08 + u * .1), cx + Math.cos(aa) * s * (.16 + u * .14), y + bob - s * .76 + Math.sin(aa) * s * (.16 + u * .14), '#fff6b0', 2.5); g.globalAlpha = 1; }
  }
}
// ---- la place du Mercadial un soir de fête (dessinée une fois) : ciel de crépuscule, maisons à colombages, guirlandes, la scène
function bdPaintPlace(b, W, H) {
  const ink = DS.ink, sy = H * .47;
  b.fillStyle = vgrad(b, 0, H * .42, ['#1c1d4f', '#4a3778', '#b0587a', '#f29a6b']); b.fillRect(0, 0, W, H * .62);
  for (let i = 0; i < 18; i++) circ(b, (i * 97 % 100) / 100 * W, (i * 41 % 100) / 100 * H * .12, i % 5 ? .7 : 1.2, 'rgba(255,255,255,.7)');
  const HS = [[-.04, .2, '#e9d3a8', 1], [.15, .17, '#d9b48b', 0], [.31, .19, '#f0dfbf', 1], [.49, .16, '#cfa47c', 1], [.64, .18, '#e6cba0', 0], [.81, .23, '#dcc19a', 1]];
  HS.forEach(([fx0, fw, col, tim], i) => {
    const hx = W * fx0, hw = W * fw, top = H * (.16 + (i % 3) * .02), bot = H * .5;
    b.fillStyle = vgrad(b, top, bot, [shade(col, -.15), shade(col, -.35)]); b.fillRect(hx, top, hw, bot - top);
    b.fillStyle = '#5c2f26'; b.beginPath(); b.moveTo(hx - W * .012, top + 1); b.lineTo(hx + hw * .5, top - H * .05); b.lineTo(hx + hw + W * .012, top + 1); b.closePath(); b.fill(); b.strokeStyle = ink; b.lineWidth = 1.4; b.stroke();
    if (tim) { b.strokeStyle = 'rgba(70,40,26,.85)'; b.lineWidth = Math.max(1.5, W * .006); b.beginPath(); for (const fy of [.22, .55]) { b.moveTo(hx, top + (bot - top) * fy); b.lineTo(hx + hw, top + (bot - top) * fy); } for (let c = 1; c < 4; c++) { b.moveTo(hx + hw * c / 4, top); b.lineTo(hx + hw * c / 4, bot); } b.moveTo(hx, top + (bot - top) * .22); b.lineTo(hx + hw * .25, top + (bot - top) * .55); b.moveTo(hx + hw, top + (bot - top) * .22); b.lineTo(hx + hw * .75, top + (bot - top) * .55); b.stroke(); }
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const ww = W * .03, wh = H * .03, wx = hx + hw * (c + .5) / 2 - ww / 2, wy = top + H * (.025 + r * .07); b.fillStyle = (i + r + c) % 3 ? '#ffcf6b' : '#5b4a6e'; b.fillRect(wx, wy, ww, wh); b.strokeStyle = ink; b.lineWidth = 1.2; b.strokeRect(wx, wy, ww, wh); if ((i + r + c) % 3) { const gl = b.createRadialGradient(wx + ww / 2, wy + wh / 2, 1, wx + ww / 2, wy + wh / 2, W * .06); gl.addColorStop(0, 'rgba(255,200,100,.25)'); gl.addColorStop(1, 'rgba(255,200,100,0)'); b.fillStyle = gl; b.fillRect(wx - W * .06, wy - W * .06, ww + W * .12, wh + W * .12); } }
  });
  b.fillStyle = 'rgba(40,20,60,.25)'; b.fillRect(0, H * .14, W, H * .36);
  // la scène : la toile de fond, la banderole, le plancher, le tour de scène en fanions
  rr(b, W * .03, H * .2, W * .94, sy - H * .2, 6, 'rgba(30,14,40,.55)');
  for (const px of [W * .05, W * .95]) { rr(b, px - W * .012, H * .12, W * .024, sy - H * .12, 3, '#3a3a48', ink, 1.4); }
  { const bx = W * .14, bw = W * .72, by = H * .135, bh = H * .05; rr(b, bx + 2, by + 3, bw, bh, 5, 'rgba(0,0,0,.3)'); rr(b, bx, by, bw, bh, 5, '#c81e2a', ink, 1.8); rr(b, bx + 4, by + 4, bw - 8, bh - 8, 3, null, 'rgba(255,255,255,.4)', 1.2);
    dsText(b, 'FÊTE DE SAINT-CÉRÉ', W / 2, by + bh / 2 + 1, W * .045, '#fff6d6', {sh: 'rgba(0,0,0,.35)', mw: bw * .9}); line(b, W * .05, by + bh / 2, bx, by + bh / 2, '#3a3a48', 2); line(b, bx + bw, by + bh / 2, W * .95, by + bh / 2, '#3a3a48', 2); }
  b.fillStyle = vgrad(b, sy - H * .02, sy + H * .035, ['#9a6b3e', '#7a5230']); b.fillRect(W * .02, sy - H * .015, W * .96, H * .05);
  for (let i = 1; i < 12; i++) line(b, W * (.02 + i * .08), sy - H * .015, W * (.02 + i * .08), sy + H * .035, 'rgba(60,34,18,.35)', 1);
  b.strokeStyle = ink; b.lineWidth = 1.6; b.strokeRect(W * .02, sy - H * .015, W * .96, H * .05);
  for (let i = 0; i < 16; i++) { const x = W * .02 + i * W * .06; b.beginPath(); b.moveTo(x, sy + H * .035); b.lineTo(x + W * .06, sy + H * .035); b.lineTo(x + W * .03, sy + H * .06); b.closePath(); b.fillStyle = ['#e63946', '#ffb703', '#3a86ff', '#2ec27e'][i % 4]; b.fill(); b.strokeStyle = 'rgba(28,27,58,.6)'; b.lineWidth = 1; b.stroke(); }
  // le bas : les pavés de la place, la nuit tombée
  b.fillStyle = vgrad(b, sy + H * .06, H, ['#3b2f45', '#241c30']); b.fillRect(0, sy + H * .06, W, H);
  for (let y = sy + H * .07; y < H; y += H * .028) for (let x = ((y / (H * .028)) % 2) * W * .03; x < W; x += W * .06) rr(b, x + 1, y + 1, W * .056, H * .025, 4, 'rgba(255,255,255,.035)');
  dsGrain(b, W, H, .04);
}
function bandaScene(cfg, q) {
  const P = bandaPlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q), bump = dsBump();
  const roundAt = t => { for (let k = BD_MAX - 1; k >= 0; k--) if (t >= P.R[k].t) return k; return -1; };
  const BY = () => H * .665, BR = () => Math.min(W * .095, H * .058);
  const btnX = n => W * (.135 + n * .243);
  const tileRect = n => { const w = W * .235, h = H * .15; return [btnX(n) - w / 2, BY() - h * .55, w, h]; };
  const tileAt = (x, y) => { for (let n = 0; n < 4; n++) { const [x0, y0, w, h] = tileRect(n); if (x >= x0 && x <= x0 + w && y >= y0 && y <= y0 + h) return n; } return -1; };
  function press(n, t) {
    const k = S.k, RD = P.R[k]; if (k < 0 || S.miss || S.done) return;
    S.tapT = t; S.tapN = n; S.play[n] = t; const loud = !this_._ghost && !this_.mode;
    if (loud) L.snd('banda', n);
    if (n === P.seq[S.pos]) {
      S.pos++;
      if (S.pos === RD.L) {
        const b = this_.mode === 'ai' && plan ? plan.b[k] : Math.max(0, Math.min(9, Math.floor(10 * (1 - (t - RD.pe) / RD.win)))), gn = bdGain(RD.L, b, S.err);
        S.done = true; S.okT = t; S.score += gn; this_.urgent = true;
        if (loud) { L.snd('ding', 7); popTxt(W / 2, H * .508, `Bravo ! +${gn}`, MGOOD); fx.burst(W / 2, H * .3, 22, {cols: ['#ffd84d', '#ffffff', '#ff7a8a', '#6fc3ff', '#7cf08a'], sp: 240, up: 100, life: 1, sz: 5}); }
      }
    } else {                                                     // fausse note : on reprend l'air du début, tout de suite
      S.err++; S.errT = t; S.wrong = n; S.pos = 0; this_.urgent = true;
      if (loud) { L.snd('buzz'); L.vib([70, 40, 90]); popTxt(W / 2, H * .508, S.err <= BD_ERRMAX ? `Fausse note ! −${BD_ERR} · on reprend` : 'Fausse note ! On reprend', '#ffb4b4'); }
    }
  }
  return {
    dur: P.end, hint: 'Écoute la banda, puis rejoue l’air avec les boutons. Une fausse note ? On reprend du début !', skin: 'ds',
    init(w, h) { W = w; H = h; this_ = this; S = {k: -1, pos: 0, done: false, miss: false, err: 0, errT: -9, okT: -9, missT: -9, score: 0, tapT: -9, tapN: -1, wrong: -1, lit: -1, ti: 0, play: [-9, -9, -9, -9]}; fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0; rivals = mpRivals(this, q, bandaScene, cfg, W, H, 7); myOrd = mpMyOrd(q); dsFonts(); },
    down(x, y, t) {
      if (this.mode) return; const n = tileAt(x, y), k = roundAt(t); if (n < 0 || k < 0) return; const RD = P.R[k];
      if (t < RD.pe) { popTxt(W / 2, H * .508, 'Écoute d’abord !', '#fff'); return; }
      if (t >= RD.ie) return;
      press(n, t);
    },
    up() {},
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      const k = roundAt(t); if (k < 0) return; const RD = P.R[k], loud = !this._ghost && !this.mode;
      if (k !== S.k) { S.k = k; S.lit = -1; S.ti = 0; if (this.mode !== 'tv') { S.pos = 0; S.done = false; S.miss = false; S.err = 0; } if (loud) ban.show(`Manche ${k + 1}/${BD_MAX}`, MGOLD, `${RD.L} notes à retenir`, 1); }
      const li = Math.floor((t - RD.p0) / RD.ns);                 // la banda joue
      if (li >= 0 && li < RD.L && li !== S.lit && t - RD.p0 - li * RD.ns < RD.ns * .72) { S.lit = li; S.play[P.seq[li]] = t; if (loud) L.snd('banda', P.seq[li]); }
      if (this.mode === 'tv') return;
      if (!S.miss && !S.done && t >= RD.ie) { S.miss = true; S.missT = RD.ie; this.urgent = true; if (loud) { L.snd('buzz'); ban.show('Trop tard !', DS.bad, 'pas de points pour cette manche', 1.3); } }
      if (this.mode === 'ai' && plan && !S.miss && !S.done) { const T = plan.taps[k]; while (S.ti < T.length && t >= T[S.ti].t) { press(T[S.ti++].n, t); if (S.miss || S.done) break; } }
    },
    draw(g, t) {
      const dt = Math.max(0, Math.min(.1, t - (this._lt2 || 0))), k0 = roundAt(t), k = Math.max(0, k0), RD = P.R[k], ph = k0 < 0 ? 'go' : t < RD.pe ? 'play' : t < RD.ie ? 'in' : 'pause'; this._lt2 = t;
      bgLayer(g, W, H, BG, 'mercadial' + (dsFonts() ? 1 : 0), b => bdPaintPlace(b, W, H));
      // les guirlandes d'ampoules qui clignotent
      for (const [y0, sag] of [[H * .02, H * .05], [H * .09, H * .035]]) { g.strokeStyle = 'rgba(30,20,30,.8)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 0; x <= W; x += 6) g.lineTo(x, y0 + Math.sin(x / W * Math.PI) * sag); g.stroke();
        for (let i = 0; i < 14; i++) { const x = (i + .5) * W / 14, y = y0 + Math.sin(x / W * Math.PI) * sag + 4, on = .55 + .45 * Math.sin(t * 3 + i * 1.7 + y0), c = ['#ffd23f', '#ff7a8a', '#7fd3ff', '#9cf07a'][i % 4];
          const gl = g.createRadialGradient(x, y, 1, x, y, W * .035); gl.addColorStop(0, c); gl.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = on * .5; g.fillStyle = gl; g.fillRect(x - W * .035, y - W * .035, W * .07, W * .07); g.globalAlpha = 1; circ(g, x, y, W * .009 + 1, 'rgba(30,20,30,.8)'); circ(g, x, y, W * .009, c); } }
      // la banda sur scène : chaque musicien s'éclaire et joue quand sa note passe (et quand tu appuies sur son bouton)
      const sy = H * .47, ms = H * .2;
      for (let n = 0; n < 4; n++) { const kk = (t - S.play[n]), lit = kk < .45; if (!lit) continue; const x = btnX(n), a = 1 - kk / .45;
        g.save(); g.globalCompositeOperation = 'lighter'; const gr = g.createLinearGradient(0, H * .12, 0, sy); gr.addColorStop(0, `rgba(255,255,255,${.05 * a})`); gr.addColorStop(1, hexA(BD_INS[n][1], .35 * a));
        g.fillStyle = gr; g.beginPath(); g.moveTo(x - W * .025, H * .12); g.lineTo(x + W * .025, H * .12); g.lineTo(x + W * .13, sy + H * .01); g.lineTo(x - W * .13, sy + H * .01); g.closePath(); g.fill();
        g.beginPath(); g.ellipse(x, sy, W * .13, H * .016, 0, 0, Math.PI * 2); g.fillStyle = hexA(BD_INS[n][1], .45 * a); g.fill(); g.restore(); }
      for (let n = 0; n < 4; n++) bdMusician(g, n, btnX(n), sy, ms, t, t - S.play[n]);
      // le public devant la scène (silhouettes), qui danse
      for (let i = 0; i < 13; i++) { const x = (i + .3) * W / 12.4, hop = Math.abs(Math.sin(t * 4.2 + i * 1.1)) * H * .006, y = sy + H * .085 - hop, hc = ['#2a2238', '#33283f', '#251d31'][i % 3];
        rr(g, x - W * .04, y, W * .08, H * .06, W * .03, hc); circ(g, x, y - H * .006, W * .026, hc); if (i % 4 === 1 && Math.sin(t * 2 + i) > .2) { line(g, x + W * .025, y + H * .01, x + W * .045, y - H * .03, hc, W * .016); } }
      // en haut : la manche, le score
      if (!window.__thumbClean) {
        dsPill(g, W * .03, H * .045, H * .042, `Manche ${k + 1}/${BD_MAX} · ${RD.L} notes`, {a: 'left', fill: DS.paper});
        dsPill(g, W * .97, H * .045, H * .042, `${S.score} pts`, {a: 'right', fill: DS.gold, s: bump(S.score, t)});
      }
      // le statut, la jauge de temps pour rejouer
      let head = '', hc = '#fff';
      if (ph === 'go') head = 'La banda s’installe…';
      else if (this.mode) head = ph === 'play' ? 'La banda joue…' : ph === 'in' ? 'À vous !' : '';
      else if (ph === 'play') head = 'Écoute bien…';
      else if (ph === 'in') { head = S.done ? 'Bravo !' : S.miss ? 'Trop tard…' : t - S.errT < .9 ? 'On reprend du début !' : 'À toi : rejoue l’air !'; hc = S.done ? '#8ff0b0' : S.miss || t - S.errT < .9 ? '#ffb4b4' : DS.gold; }
      else head = S.done ? 'Bravo ! Une note de plus…' : S.miss ? 'Raté… on continue !' : '';
      if (head) dsText(g, head, W / 2, H * .555, H * .03, hc, {out: DS.ink, ow: 4, sh: false, mw: W * .9});
      if (ph === 'in' && !S.done && !S.miss) { const f = clamp01((RD.ie - t) / RD.win); rr(g, W * .22, H * .576, W * .56, H * .009, H * .0045, 'rgba(255,255,255,.2)'); rr(g, W * .22, H * .576, W * .56 * f, H * .009, H * .0045, f < .25 ? DS.bad : DS.good); }
      // les quatre gros boutons d'arcade (un par musicien)
      for (let n = 0; n < 4; n++) {
        const x = btnX(n), y = BY(), r = BR(), col = BD_INS[n][1];
        let lit = 0;
        if (ph === 'play') { const i = Math.floor((t - RD.p0) / RD.ns); if (i >= 0 && i < RD.L && P.seq[i] === n && t - RD.p0 - i * RD.ns < RD.ns * .72) lit = 1; }
        if (!this.mode && S.tapN === n && t - S.tapT < .2) lit = S.wrong === n && t - S.errT < .2 ? 2 : 1;
        const dn = lit && !this.mode && S.tapN === n && t - S.tapT < .2 ? r * .1 : 0, c2 = lit === 2 ? DS.bad : col;
        dsShadow(g, x, y + r * .95, r * 1.1, r * .3, .45);
        circ(g, x, y + r * .22, r * 1.12, DS.ink); circ(g, x, y + r * .2, r * 1.08, '#2b2d3a'); circ(g, x, y + r * .12, r * 1.02, '#454858');
        circ(g, x, y + r * .2, r * .92, shade(c2, -.45));
        if (lit) { g.save(); g.globalCompositeOperation = 'lighter'; const gl = g.createRadialGradient(x, y + dn, r * .5, x, y + dn, r * 1.8); gl.addColorStop(0, hexA(c2, .55)); gl.addColorStop(1, hexA(c2, 0)); g.fillStyle = gl; g.fillRect(x - r * 2, y - r * 2, r * 4, r * 4); g.restore(); }
        const cg = g.createRadialGradient(x - r * .3, y - r * .35 + dn, r * .1, x, y + dn, r * .95); cg.addColorStop(0, shade(c2, lit ? .55 : .3)); cg.addColorStop(1, shade(c2, lit ? .05 : -.2));
        circ(g, x, y + dn, r * .9 + 1.5, DS.ink); circ(g, x, y + dn, r * .9, cg);
        g.beginPath(); g.ellipse(x - r * .2, y - r * .42 + dn, r * .42, r * .18, -.4, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,.45)'; g.fill();
        bdIns(g, n, x, y + dn + r * .04, r * 1.1);
        dsText(g, BD_INS[n][0], x, y + r * 1.45, Math.min(H * .019, W * .036), '#fff', {f: DS.body, w: 900, out: DS.ink, ow: 3, sh: false, mw: W * .23});
      }
      // tes notes déjà rejouées
      if ((ph === 'play' || ph === 'in') && !this.mode) for (let i = 0; i < RD.L; i++) { const x = W / 2 + (i - (RD.L - 1) / 2) * W * .055, y = H * .775, on = ph === 'play' ? t >= RD.p0 + i * RD.ns : i < S.pos || S.done;
        circ(g, x, y, W * .015 + 1.5, DS.ink); circ(g, x, y, W * .015, ph === 'play' ? (on ? '#fff' : 'rgba(255,255,255,.2)') : on ? DS.good : 'rgba(255,255,255,.25)'); }
      // toute la bande en bas, avec ses notes déjà rejouées
      const line_ = mpLine(rivals, myOrd), nn = line_.length, span = W * Math.min(.78, .22 * (nn - 1)), gap = nn > 1 ? span / (nn - 1) : 0;
      const s = Math.min(W * .085, H * .05, nn > 1 ? gap * .45 : W), gy = H * .965;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {score: R.a[1], pos: R.a[3], done: !!R.a[4], miss: !!R.a[5], okT: R.a[6], errT: R.a[7]} : {score: 0, pos: 0, done: false, miss: false, okT: -9, errT: -9}; }
        const errAgo = t - st.errT;
        mpKid(g, x, gy, s, nm, col, errAgo < .6 ? 'fall' : t - st.okT < 1 ? 'cheer' : 'stand', errAgo < .6 ? errAgo * 2 : t * 2 + i, alpha * (st.miss ? .55 : 1));
        if (!st.miss && !st.done && ph === 'in') { const m = Math.min(RD.L, 9); for (let j = 0; j < m; j++) circ(g, x + (j - (m - 1) / 2) * s * .2, gy - s * 2.15, s * .07, j < st.pos ? MGOOD : 'rgba(255,255,255,.35)'); }
        if (st.done && ph !== 'go') mpMark(g, x, gy - s * 2.5, s, true, Math.min(.69, (t - st.okT) / 1.5));
        if (st.miss) mpMark(g, x, gy - s * 2.4, s, false, Math.min(.69, (t - RD.ie) / 2));
        if (e.me && nn > 1 && !st.done) mpToi(g, x, gy - s * 2.8, s, t);
        if (!e.me) txf(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.score}`, x, gy + s * .3, s * .26, '#fff', {w: 800, st: true, sw: 3, mw: gap * .95 || W});
      });
      fx.draw(g); ban.draw(g, W, H * .32, dt, W * .085); drawPops(g, dt);
    },
    value: () => S.score,
    live: () => S.score, scoreTxt: () => `${ic('music-notes')} ${S.score} pts`,
    endTxt: v => `${v} points`,
    snap: t => [t, S.score, S.k, S.pos, S.done ? 1 : 0, S.miss ? 1 : 0, Math.round(S.okT * 1000) / 1000, Math.round(S.errT * 1000) / 1000],
    apply(a) { const [t0, sc, , pos, done, miss, okT, errT] = a; S.score = sc; S.pos = pos; S.done = !!done; S.miss = !!miss; S.okT = okT; if (errT > S.errT) S.errT = errT; if (pos > 0 && t0 - S.tapT > .05) { const nn = P.seq[pos - 1]; if (nn !== undefined) S.play[nn] = t0; } },
    ai(v, salt = 1) {                                          // quelles manches réussies (et avec combien de fausses notes, quel bonus), pour faire pile v
      const r = seedR(cfg, 861 + salt); v = Math.max(0, Math.round(v));
      const Ls = P.R.map(R => R.L), lo = m => Ls.reduce((a, L, i) => a + (m >> i & 1 ? L * 10 - 10 : 0), 0), hi = m => Ls.reduce((a, L, i) => a + (m >> i & 1 ? L * 10 + 9 : 0), 0);
      const masks = [...Array(64).keys()].sort((a, b) => { const pre = m => (m & (m + 1)) === 0 ? 0 : 1; return pre(a) - pre(b) || Math.abs((a.toString(2).match(/1/g) || []).length) - Math.abs((b.toString(2).match(/1/g) || []).length) || a - b; });
      let mask = masks.find(m => v >= lo(m) && v <= hi(m)); if (mask === undefined) mask = 0;
      const ok = Ls.map((_, i) => !!(mask >> i & 1)), gains = Ls.map((L, i) => ok[i] ? L * 10 : 0); let d = v - gains.reduce((a, x) => a + x, 0), guard = 0;
      while (d !== 0 && guard++ < 2000) { const i = Math.floor(r() * 6); if (!ok[i]) continue; const L = Ls[i], s = Math.sign(d); if (gains[i] + s >= L * 10 - 10 && gains[i] + s <= L * 10 + 9) { gains[i] += s; d -= s; } }
      const e = gains.map((gn, i) => !ok[i] ? 0 : gn >= Ls[i] * 10 ? 0 : Math.ceil((Ls[i] * 10 - gn) / BD_ERR)), b = gains.map((gn, i) => !ok[i] ? 0 : gn - (Ls[i] * 10 - BD_ERR * e[i]));
      const taps = P.R.map((RD, k) => {
        const T = [], s = P.seq; let tt = RD.pe + .3;
        const wrong = i => (s[i] + 1 + Math.floor(r() * 3)) % 4;
        if (ok[k]) {
          const done = RD.pe + RD.win * (1 - (b[k] + .5) / 10), taps0 = [];
          for (let j = 0; j < e[k]; j++) { const f = Math.floor(r() * RD.L); for (let i = 0; i < f; i++) taps0.push(s[i]); taps0.push(wrong(f)); }
          for (let i = 0; i < RD.L; i++) taps0.push(s[i]);
          const span = Math.max(.3, done - tt); taps0.forEach((n, i) => T.push({t: tt + span * (i + 1) / taps0.length, n}));
        } else {
          const tries = 1 + Math.floor(r() * 2); for (let j = 0; j < tries; j++) { const f = Math.floor(r() * RD.L); for (let i = 0; i < f; i++) { tt += .38 + r() * .2; T.push({t: tt, n: s[i]}); } tt += .45; T.push({t: tt, n: wrong(f)}); tt += .5; }
          T.forEach(x => { x.t = Math.min(x.t, RD.ie - .05); });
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
  name: 'Le concert de la fête à Saint-Céré', rule: 'C’est la fête au Mercadial ! Sur la scène, la banda joue un petit air sur ses quatre instruments : la trompette, la grosse caisse, le tuba et les cymbales (chaque musicien s’éclaire quand il joue). Puis tout le monde le rejoue en même temps avec les quatre gros boutons : chaque bouton fait jouer son musicien. À chaque manche, une note de plus. Une fausse note ? Pas d’élimination : on reprend l’air du début tout de suite (−5 points, 10 au plus par manche). Pas fini à temps : la manche ne rapporte rien, et on continue jusqu’à la fin du concert. Chaque manche réussie rapporte 10 points par note, plus un bonus si tu as été rapide.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 400, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => 'sur tout le concert',
  bot: c => { const P = bandaPlan(c.seed), mem = 4 + R() * 4.2; let v = 0; for (const RD of P.R) { const pf = RD.L > mem ? .4 + (RD.L - mem) * .2 : .03 + RD.L * .01; if (R() < pf) continue; const e = R() < .55 ? 0 : R() < .7 ? 1 : 2; v += bdGain(RD.L, Math.floor(R() * 7), e); } return v; },
  sim: progSim(v => v, 60000), dur: (v, c) => bandaPlan(c.seed).end * 1000,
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
