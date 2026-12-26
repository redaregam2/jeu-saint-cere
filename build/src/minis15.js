// ================================================================ 13. LE MUR DU MAURY (memory avec les photos de la bande)
// Au fond du Café Maury, le mur est couvert de photos de la bande… retournées. Touche une carte, puis une autre : si c'est la
// même photo, la paire reste. Sinon elles se retournent : retiens où elles sont ! Tout le monde joue en même temps, sur le même
// mur (les mêmes cartes aux mêmes places). 8 paires en 40 secondes ; chaque seconde d'avance rapporte un bonus.
const MM_NIMG = 19, MM_P = 8, MM_GO = 1.8, MM_T = 40, MM_END = MM_GO + MM_T, MM_SHOW = .7;
const MM_IMG = [];
function mmImgs() {                                             // les photos de la bande (chargées une fois)
  if (!MM_IMG.length) for (let i = 1; i <= MM_NIMG; i++) { const im = new Image(); im.src = `img/memo/m${String(i).padStart(2, '0')}.jpg?v=1`; MM_IMG.push(im); }
  return MM_IMG;
}
function memoPlan(seed) {
  const r = mulberry((seed ^ 0x6d656d6f) >>> 0), sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = sh([...Array(MM_NIMG).keys()]).slice(0, MM_P), cards = sh([...pick, ...pick]);
  return {pick, cards};
}
function mmBack(g, x, y, w, h) {                                // le dos des cartes : une pinte dorée sur fond bordeaux, contour encre
  const ink = DS.ink;
  rr(g, x, y + 3, w, h, w * .12, 'rgba(20,10,10,.35)');
  rr(g, x, y, w, h, w * .12, null); g.fillStyle = vgrad(g, y, y + h, ['#a8281d', '#7c1810']); g.fill(); g.strokeStyle = ink; g.lineWidth = 2.2; g.stroke();
  rr(g, x + w * .08, y + h * .08, w * .84, h * .84, w * .09, null, 'rgba(255,214,110,.55)', 1.5);
  g.save(); rr(g, x, y, w, h, w * .12); g.clip(); g.fillStyle = 'rgba(255,255,255,.12)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * .55, y); g.lineTo(x, y + h * .55); g.closePath(); g.fill(); g.restore();
  const cx = x + w / 2, cy = y + h * .54, s = w * .3;
  g.beginPath(); g.arc(cx + s * .5, cy, s * .28, -Math.PI / 2, Math.PI / 2); g.strokeStyle = ink; g.lineWidth = s * .22; g.stroke(); g.strokeStyle = '#ffc53d'; g.lineWidth = s * .12; g.stroke();
  rr(g, cx - s * .45, cy - s * .55, s * .9, s * 1.15, s * .12, null); g.fillStyle = vgrad(g, cy - s * .55, cy + s * .6, ['#ffd23f', '#e8a220']); g.fill(); g.strokeStyle = ink; g.lineWidth = 1.8; g.stroke();
  rr(g, cx - s * .52, cy - s * .8, s * 1.04, s * .34, s * .16, '#fff6dc', ink, 1.6);
  g.fillStyle = 'rgba(255,255,255,.45)'; g.fillRect(cx - s * .3, cy - s * .4, s * .12, s * .8);
}
function memoScene(cfg, q) {
  const P = memoPlan(cfg.seed);
  let W, H, S, fx, ban, plan = null, rivals = [], myOrd = 0, this_ = null, IM = []; const L = mkLoud(), BG = {}, me = q && q.n ? q.n : 'Reda', mcol = pcol(q);
  const geo = () => { const c = Math.min(W * .92 / 4, H * .56 / 4), x0 = W / 2 - c * 2, y0 = H * .15; return {c, x0, y0}; };
  const cardAt = (x, y) => { const {c, x0, y0} = geo(), cx = Math.floor((x - x0) / c), cy = Math.floor((y - y0) / c); return cx >= 0 && cx < 4 && cy >= 0 && cy < 4 ? cy * 4 + cx : -1; };
  const value = () => S.pairs * 100 + (S.doneT ? Math.round((MM_END - S.doneT) * 10) : 0);
  return {
    dur: MM_END + .6, skin: 'ds', hint: 'Retourne deux cartes : même photo, la paire reste. Sinon, retiens où elles sont !',
    init(w, h) {
      W = w; H = h; this_ = this; S = {pairs: 0, matched: Array(16).fill(false), open: [], hideT: 0, doneT: 0, flipT: Array(16).fill(-9), lastOk: -9, lastKo: -9, koA: -1, koB: -1};
      fx = mkFx2(); ban = dsBanner(); this._bump = dsBump(); if (!this._ghost) { pops.length = 0; IM = mmImgs(); }
      rivals = mpRivals(this, q, memoScene, cfg, W, H, 7); myOrd = mpMyOrd(q);
    },
    down(x, y, t) {
      if (this.mode || t < MM_GO || t >= MM_END || S.doneT) return;
      const i = cardAt(x, y); if (i < 0 || S.matched[i] || S.open.includes(i)) return;
      if (S.open.length === 2) { for (const j of S.open) S.flipT[j] = t; S.open = []; }   // on n'attend pas : la carte suivante referme les deux autres
      S.open.push(i); S.flipT[i] = t; L.snd('card');
      if (S.open.length === 2) {
        const [a, b] = S.open;
        if (P.cards[a] === P.cards[b]) {
          S.matched[a] = S.matched[b] = true; S.open = []; S.pairs++; S.lastOk = t; this.urgent = true;
          L.snd('ding', S.pairs); const {c, x0, y0} = geo(); for (const j of [a, b]) fx.burst(x0 + (j % 4 + .5) * c, y0 + ((j >> 2) + .5) * c, 12, {kind: 'star', cols: [DS.good, DS.gold, '#fff'], sp: 170, life: .6, grav: 120, sz: 5});
          if (S.pairs === MM_P) { S.doneT = t; L.snd('cheer'); ban.show('Toutes les paires !', DS.good, `bonus : +${Math.round((MM_END - t) * 10)}`, 1.6); fx.burst(W / 2, H * .3, 40, {kind: 'confetti', cols: [DS.gold, '#fff', DS.good, mcol], sp: 260, life: 1.2, grav: 300}); }
        } else { S.hideT = t + MM_SHOW; S.lastKo = t; S.koA = a; S.koB = b; }
      }
    },
    up() {},
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'tv') return;
      if (!this.mode && S.doneT && t - S.doneT > 1.5 && rivals.every(R => R.rec || (R.sc ? R.sc.state().doneT : R.a ? R.a[5] > 0 : false))) this.over = true;   // tout le monde a fini : on n'attend pas la fin du temps
      if (S.open.length === 2 && t >= S.hideT) { for (const j of S.open) S.flipT[j] = t; S.open = []; }
      if (this.mode === 'ai' && plan) while (S.pairs < plan.n && t >= plan.t[S.pairs]) {
        const id = plan.order[S.pairs]; P.cards.forEach((k, j) => { if (k === id) { S.matched[j] = true; S.flipT[j] = plan.t[S.pairs]; } });
        S.pairs++; if (S.pairs === MM_P) S.doneT = plan.doneT;
      }
      if (!this._ghost && !this.mode && t >= MM_END && !S.endShown && !S.doneT) { S.endShown = 1; ban.show('Temps écoulé !', DS.bad, `${S.pairs} paires sur ${MM_P}`, 1.4); L.snd('buzz'); }
    },
    draw(g, t) {
      const dt = 1 / 60, ink = DS.ink, clean = !!window.__thumbClean, {c, x0, y0} = geo();
      // le mur du fond du Maury : papier peint, lambris, guirlande lumineuse, la plaque ; le grand tableau de liège des photos
      const bk = 'memo2' + (dsFonts() ? 'f' : ''); if (!BG[bk]) for (const kk in BG) delete BG[kk];
      bgLayer(g, W, H, BG, bk, b => {
        b.fillStyle = vgrad(b, 0, H, ['#1d4a3b', '#163c31', '#10302a']); b.fillRect(0, 0, W, H);
        for (let i = 0; i < 9; i++) { b.fillStyle = i % 2 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.06)'; b.fillRect(W * i / 9, 0, W / 9, H); }
        b.fillStyle = 'rgba(214,190,120,.12)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 12; j++) { const x = W * (i + .5) / 9, y = H * .02 + j * H * .08 + (i % 2) * H * .04; b.beginPath(); b.moveTo(x, y - 5); b.lineTo(x + 3.5, y); b.lineTo(x, y + 5); b.lineTo(x - 3.5, y); b.closePath(); b.fill(); }
        b.fillStyle = vgrad(b, H * .82, H, ['#7d4b29', '#5c341c']); b.fillRect(0, H * .82, W, H * .18); line(b, 0, H * .82, W, H * .82, ink, 2);
        dsPanel(b, W * .2, H * .012, W * .6, H * .05, {fill: '#3b2516', r: 10, lip: 3, edge: ink});
        dsText(b, 'LE MUR DU MAURY', W / 2, H * .038, H * .024, DS.gold, {sh: false});
        b.strokeStyle = 'rgba(20,20,20,.6)'; b.lineWidth = 1.5; b.beginPath(); for (let x = 0; x <= W; x += 4) b.lineTo(x, H * .078 + Math.sin(x / W * Math.PI * 3) * H * .008); b.stroke();
        for (let i = 0; i < 14; i++) { const x = (i + .5) * W / 14, y = H * .078 + Math.sin(x / W * Math.PI * 3) * H * .008 + 4, cc = ['#ffd23f', '#ff7b7b', '#7bdcff', '#9dff8a'][i % 4]; const gl = b.createRadialGradient(x, y, 1, x, y, 11); gl.addColorStop(0, hexA(cc, .55)); gl.addColorStop(1, hexA(cc, 0)); b.fillStyle = gl; b.fillRect(x - 11, y - 11, 22, 22); circ(b, x, y, 3.5, cc); }
        const pad = W * .03, bx = x0 - pad, by = y0 - pad, bw = c * 4 + pad * 2;
        rr(b, bx + 3, by + 6, bw, bw, 12, 'rgba(0,0,0,.35)');
        rr(b, bx, by, bw, bw, 12, null); b.fillStyle = vgrad(b, by, by + bw, ['#a8703f', '#83522b']); b.fill(); b.strokeStyle = ink; b.lineWidth = 2.5; b.stroke();
        rr(b, bx + 7, by + 7, bw - 14, bw - 14, 8, null); b.fillStyle = '#c9a06c'; b.fill(); b.strokeStyle = 'rgba(0,0,0,.35)'; b.lineWidth = 1.5; b.stroke();
        const r0 = mulberry(3); b.fillStyle = 'rgba(110,70,30,.25)'; for (let i = 0; i < 420; i++) b.fillRect(bx + 8 + r0() * (bw - 16), by + 8 + r0() * (bw - 16), 1.5 + r0() * 1.5, 1.5 + r0() * 1.5);
        dsVignette(b, W, H, .25);
      });
      // le compteur et le chrono
      const left = Math.max(0, MM_END - Math.max(t, MM_GO)), sec = Math.ceil(left);
      if (!clean) {
        dsPill(g, W * .04, H * .118, H * .04, `Paires ${S.pairs}/${MM_P}`, {a: 'left', fill: DS.paper, s: this._bump ? this._bump(S.pairs, t) : 1});
        dsPill(g, W * .96, H * .118, H * .04, S.doneT ? `Fini · ${value()} pts` : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, {a: 'right', fill: S.doneT ? DS.good : left < 8 ? '#ffb4ac' : DS.paper, col: S.doneT ? '#fff' : ink});
      }
      // les 16 cartes, épinglées au liège : le dos bordeaux, ou la photo façon polaroïd
      for (let i = 0; i < 16; i++) {
        const cx = x0 + (i % 4) * c + c * .06, cy = y0 + (i >> 2) * c + c * .06, w = c * .88, up = S.matched[i] || S.open.includes(i), u = clamp01((t - S.flipT[i]) / .22);
        const showUp = u < .5 ? !up : up, sx = u < .5 ? 1 - u * 2 : u * 2 - 1, lift = Math.sin(u * Math.PI) * w * .08, tilt = ((i * 37) % 7 - 3) * .012;
        g.save(); g.translate(cx + w / 2, cy + w / 2 - lift); g.rotate(tilt); g.scale(Math.max(.02, sx), 1); g.translate(-w / 2, -w / 2);
        if (!showUp) mmBack(g, 0, 0, w, w);
        else {
          const im = IM[P.cards[i]], ko = (i === S.koA || i === S.koB) && t - S.lastKo < MM_SHOW && S.open.includes(i);
          rr(g, 0, 3, w, w, 6, 'rgba(20,10,10,.35)'); rr(g, 0, 0, w, w, 6, '#fbf8f0', ink, 2);
          const m = w * .07; g.save(); g.beginPath(); g.rect(m, m, w - m * 2, w - m * 2.6); g.clip();
          if (im && im.complete && im.naturalWidth) { const sq = Math.min(im.naturalWidth, im.naturalHeight); g.drawImage(im, (im.naturalWidth - sq) / 2, (im.naturalHeight - sq) / 2, sq, sq, m, m, w - m * 2, w - m * 2); } else { g.fillStyle = '#ddd'; g.fillRect(m, m, w - m * 2, w - m * 2.6); dsText(g, String(P.cards[i] + 1), w / 2, w / 2, w * .3, '#888', {sh: false}); }
          g.restore(); g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 1; g.strokeRect(m, m, w - m * 2, w - m * 2.6);
          if (S.matched[i] || ko) { rr(g, -2, -2, w + 4, w + 4, 8, null, S.matched[i] ? DS.good : DS.bad, 4); }
          if (S.matched[i]) { circ(g, w * .84, w * .14, w * .13, ink); circ(g, w * .84, w * .14, w * .11, DS.good); DS_ICO.check(g, w * .84, w * .14, w * .14, '#fff'); }
        }
        g.restore();
        if (showUp || !up) { circ(g, cx + w / 2, cy + w * .04 - lift, Math.max(2.5, w * .045), ink); circ(g, cx + w / 2, cy + w * .04 - lift, Math.max(1.8, w * .033), showUp ? '#e63946' : '#ffd23f'); }
      }
      if (t < MM_GO && !clean) dsText(g, 'Retourne les photos !', W / 2, y0 + c * 2, W * .075, '#fff', {out: ink, ow: 5});
      // toute la bande devant le mur : les paires de chacun
      const line_ = mpLine(rivals, myOrd), nn = line_.length, span = W * Math.min(.78, .22 * (nn - 1)), gap = nn > 1 ? span / (nn - 1) : 0;
      const s = Math.min(W * .09, H * .055, nn > 1 ? gap * .45 : W), gy = H * .955;
      line_.forEach((e, i) => {
        const x = W / 2 - span / 2 + i * gap; let st, nm, col, alpha = 1;
        if (e.me) { st = S; nm = me; col = mcol; }
        else { const R = e.R; nm = R.n === 'Ton record' ? me : R.nm; col = R.col; alpha = R.rec ? .5 : 1; st = R.sc ? R.sc.state() : R.a ? {pairs: R.a[1], doneT: R.a[5]} : {pairs: 0, doneT: 0}; }
        mpKid(g, x, gy, s, nm, col, st.doneT && t - st.doneT < 1.5 ? 'cheer' : 'stand', t * 2 + i, alpha);
        if (clean) return;
        if (st.doneT) { dsPill(g, x, gy - s * 2.25, s * .45, `fini ${nf(st.doneT - MM_GO, 1)} s`, {fill: DS.good, col: '#fff'}); }
        else for (let j = 0; j < MM_P; j++) { circ(g, x + (j - 3.5) * s * .19, gy - s * 2.15, s * .085, ink); circ(g, x + (j - 3.5) * s * .19, gy - s * 2.15, s * .065, j < st.pairs ? DS.good : 'rgba(255,255,255,.3)'); }
        if (e.me && nn > 1 && !st.doneT) mpToi(g, x, gy - s * 2.75, s, t);
        if (!e.me) dsText(g, (e.R.rec ? 'Ton record' : String(e.R.n).split(' ')[0]) + ` · ${st.pairs}/8`, x, gy + s * .3, s * .28, '#fff', {out: ink, ow: 3, sh: false, mw: gap * .95 || W});
      });
      fx.draw(g); ban.draw(g, W, H * .44, dt, W * .085); drawPops(g, dt);
    },
    value,
    live: () => S.pairs, scoreTxt: () => `${ic('cards')} ${S.pairs}/${MM_P} paires`,
    endTxt: v => v >= MM_P * 100 ? `les 8 paires · ${v} pts` : `${Math.floor(v / 100)} paires · ${v} pts`,
    snap: t => { let m = 0; S.matched.forEach((x, i) => { if (x) m |= 1 << i; }); return [t, S.pairs, m, S.open[0] !== undefined ? S.open[0] : -1, S.open[1] !== undefined ? S.open[1] : -1, Math.round(S.doneT * 1000) / 1000]; },
    apply(a) {
      const [t, pairs, m, o1, o2, dT] = a, open = [o1, o2].filter(x => x >= 0);
      for (let i = 0; i < 16; i++) { const was = S.matched[i] || S.open.includes(i), now = !!(m >> i & 1) || open.includes(i); if (was !== now) S.flipT[i] = t; S.matched[i] = !!(m >> i & 1); }
      S.open = open; S.pairs = pairs; S.doneT = dT;
    },
    ai(v, salt = 1) {                                          // combien de paires (et quand), et l'heure de la dernière pour finir pile à v
      const r = seedR(cfg, 881 + salt); v = Math.max(0, Math.round(v));
      const n = Math.min(MM_P, Math.floor(v / 100)), doneT = n === MM_P ? Math.max(MM_GO + 6, MM_END - (v - MM_P * 100) / 10) : null;
      const order = [...P.pick]; for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      const T1 = doneT !== null ? doneT : MM_END - .5 - r() * 3, tt = []; let last = MM_GO;
      for (let i = 0; i < n; i++) { const f = Math.pow((i + 1) / n, .8 + r() * .3); last = Math.max(last + .05, MM_GO + 1.2 + (T1 - MM_GO - 1.2) * f); tt.push(Math.min(T1, last)); }
      if (doneT !== null) tt[n - 1] = doneT;
      plan = {n, t: tt, order, doneT};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S, _plan: () => P,
    endT: () => MM_END + .5,
  };
}
PLACE_GAMES.memo = {
  ghostRec: r => r.k,
  name: 'Le mur du Maury', rule: 'Au fond du Café Maury, le mur est couvert de photos de la bande… retournées ! Touche une carte pour la retourner, puis une autre : si c’est la même photo, la paire reste. Sinon, elles se retournent : retiens bien où elles sont. Tout le monde joue en même temps sur le même mur. 8 paires à trouver en 40 secondes : chaque paire rapporte 100 points, et si tu les trouves toutes, chaque seconde d’avance rapporte 10 points de plus.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}), ok: v => Math.round(mgNum(v, 0, 1200, 0)), key: v => v,
  fmt: v => `${v} pts`, sub: v => v >= MM_P * 100 ? 'les 8 paires' : `${Math.floor(v / 100)} paires`,
  bot: () => { if (R() < .78) { const tm = 17 + R() * 21; return MM_P * 100 + Math.round((MM_T - tm) * 10); } return (4 + Math.floor(R() * 4)) * 100; },
  sim: progSim(v => v, MM_T * 1000), dur: () => MM_END * 1000,
  viz: s => `<span class="mv-txt">${ic('cards')} ${s.wait ? '…' : (s.fin !== undefined ? s.fin : s.v || 0) + ' pts'}</span>`,
  scene: memoScene,
};
