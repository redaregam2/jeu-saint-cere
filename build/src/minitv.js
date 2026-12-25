// ================================================================ les spectateurs voient les parties EN DIRECT
// Un mini-écran par joueur, avec sa tête : on y voit vraiment sa partie (les gobelets qui tombent, les pintes qui tombent…).
// En ligne, chaque téléphone envoie l'état de sa partie quelques fois par seconde ; ici, on le redessine avec le même code.
// Un bot, ou un joueur dont on n'a que le résultat, est rejoué d'après son score (mêmes pintes, mêmes gobelets).
const TV_SCENE = {attrape: attrapeScene, pong: pongScene, tape: tapeScene, pyramide: pyramideScene};
const TVW = 340, TVH = 590;
function mgTv(st) {
  const mk = TV_SCENE[st.id];
  let el = null, lastNow = 0;
  const tiles = [];
  function sceneFor(q, i) {
    const sc = mk(st.cfg, q), pp = [];
    const keep = pops; pops = pp; sc.init(TVW, TVH); pops = keep;
    const T = {sc, pp, mode: null, lastL: null, clock0: 0, tFix: null};
    const vc = st.cfg && st.cfg.pairs && typeof tnvCfg === 'function' ? tnvCfg(st.cfg, q) : st.cfg;     // tennis par matchs à deux : son adversaire
    const opp = (st.pl.length === 2 || (st.cfg && st.cfg.pairs)) && vc && vc.vs && st.pl.find(o => o !== q && vc.vs.includes(o.n));
    if (q.bot && opp && !opp.bot && st.g.mirror) { sc.mode = 'tv'; T.mode = 'wait'; T.src = opp.n; T.mir = true; }   // vrai match contre un humain : le bot est vu à travers la partie de l'autre
    else if (q.bot) { sc.mode = 'ai'; sc.ai(st.botV[i], i + 1); T.mode = 'bot'; }
    else { sc.mode = 'tv'; T.mode = 'wait'; }
    return T;
  }
  function replay(T, v) {                                // on n'a que le résultat : on rejoue la partie d'après le score, jusqu'au bout
    const sc = T.sc, keep = pops; pops = T.pp;
    sc.mode = 'ai'; sc.ai(v, 7);
    const end = sc.endT ? sc.endT() : st.g.dur(v, st.cfg) / 1000; for (let t = 0; t <= end; t += .05) sc.step(.05, t);
    T.pp.length = 0; pops = keep; T.mode = 'done'; T.tFix = end;
  }
  const draw = now => {
    if (!el || !el.isConnected) return;
    const dt = Math.min(.05, lastNow ? (now - lastNow) / 1000 : 1 / 60); lastNow = now;
    const tb = (now - st.t0) / 1000;
    st.pl.forEach((q, i) => {
      const T = tiles[i]; if (!T) return;
      const fi = T.mir ? st.pl.findIndex(o => o.n === T.src) : i, fin0 = st.fin[fi] !== undefined ? st.g.ok(st.fin[fi], st.cfg) : undefined;
      const fin = T.mir && fin0 !== undefined ? st.g.mirror(fin0) : fin0;
      let done = false;
      if (T.sc) {
        let t = 0;
        if (T.mode === 'bot') { t = tb; done = tb * 1000 >= st.g.dur(st.botV[i], st.cfg); }
        else {
          const L = LIVE[T.src || q.n];
          if (L && L.k === st.gk && L.s && L !== T.lastL) {          // un nouvel état est arrivé du téléphone du joueur
            const a = L.s.split(',').map(Number);
            if (a.length && a.every(isFinite)) { const keep = pops; pops = T.pp; try { T.sc.apply(a, T.mir); } catch (e) { /* état abîmé : on garde l'ancien */ } pops = keep; T.clock0 = L.at - a[0] * 1000; T.mode = 'live'; }
            T.lastL = L;
          }
          if (T.mode === 'wait' && fin !== undefined) replay(T, fin);
          if (T.mode === 'live') { t = (now - T.clock0) / 1000; if (fin !== undefined) { if (T.tFix == null) T.tFix = t; t = T.tFix; done = true; } }
          else if (T.mode === 'done') { t = T.tFix; done = true; }
        }
        const keep = pops; pops = T.pp;
        try { if (T.mode !== 'done') T.sc.step(dt, t); T.g.clearRect(0, 0, TVW, TVH); T.sc.draw(T.g, t, done); } catch (e) { /* jamais bloquant */ }
        pops = keep;
        const sc = done ? esc(st.g.fmt(q.bot && !T.mir ? st.g.ok(st.botV[i], st.cfg) : fin, st.cfg)) : T.mode === 'wait' ? '…' : T.sc.scoreTxt();
        if (T.scH !== sc) { T.scH = sc; T.s.innerHTML = sc; }
      } else {                                            // mini-jeux sans écran dessiné : la même jauge que d'habitude, en grand
        let s;
        if (q.bot) s = st.g.sim(st.botV[i], st.cfg, tb * 1000);
        else if (fin !== undefined) s = {fin};
        else { const L = LIVE[q.n]; s = L && L.k === st.gk ? {v: L.v} : mgMine(q) ? {v: 0} : {wait: true}; }
        done = s.fin !== undefined;
        const h = st.g.viz(s, st.cfg); if (T.vH !== h) { T.vH = h; T.v.innerHTML = h; }
        const sc = done ? esc(st.g.fmt(s.fin, st.cfg)) : ''; if (T.scH !== sc) { T.scH = sc; T.s.innerHTML = sc; }
      }
      if (T.el.classList.contains('fin') !== done) T.el.classList.toggle('fin', done);
    });
    mgRaf = requestAnimationFrame(draw);
  };
  return {
    done: (i, v) => { st.fin[i] = v; },
    view: () => {
      if (auto || behind()) return;
      el = mgShow(st.head + `<div class="mg-tv n${st.pl.length}">${st.pl.map((q, i) => `<div class="tvc${mgMine(q) ? ' me' : ''}" data-i="${i}" style="--pc:${PERSO[q.n].c}">
        <div class="tvh">${faceHTML(q.n)}<b>${esc(q.n)}<small>${mgMine(q) ? 'toi' : q.bot ? 'bot' : 'en direct'}</small></b></div>
        <div class="tvz">${mk ? '<canvas></canvas>' : '<div class="viz"></div>'}<span class="tvs"></span><i class="tvo">Terminé !</i></div></div>`).join('')}${st.pl.length === 2 ? '<b class="tvvs">VS</b>' : ''}</div>
        <p class="mg-note"><i class="live"></i> En direct</p>${st.note ? `<div class="mg-lines bets">${st.note}</div>` : ''}`, 'tv');
      const dpr = Math.min(3, (window.devicePixelRatio || 1) * (document.body.classList.contains('tele') ? 1.6 : 1));
      st.pl.forEach((q, i) => {
        const box = el.querySelector(`.tvc[data-i="${i}"]`), T = mk ? sceneFor(q, i) : {};
        T.el = box; T.s = box.querySelector('.tvs'); T.v = box.querySelector('.viz');
        if (mk) {
          const cv = box.querySelector('canvas'), w = cv.clientWidth || 160, k = w * dpr / TVW;
          cv.width = Math.round(w * dpr); cv.height = Math.round(w * TVH / TVW * dpr); cv.style.height = Math.round(w * TVH / TVW) + 'px';
          T.g = cv.getContext('2d'); T.g.setTransform(k, 0, 0, k, 0, 0);
        }
        tiles[i] = T;
      });
      mgRaf = requestAnimationFrame(draw);
    },
  };
}
