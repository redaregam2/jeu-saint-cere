// ================================================================ MINI-JEUX DE DÉFI, PARIS DES SPECTATEURS, ÉVÉNEMENTS DE MANCHE
// Façon Mario Party, pensé pour le téléphone. En ligne, chaque téléphone mesure son propre score : le réseau ne fausse
// rien, seul le résultat entre dans la partie (comme un choix). À côté, un petit canal « live » montre aux autres la
// progression en direct ; il est purement visuel et rien n'y est gardé.
// Règle d'or du moteur : tout ce qui touche au jeu passe par R() dans le même ordre chez tout le monde ; l'affichage
// (roulette, compte à rebours, couloirs) n'appelle jamais R() et peut être sauté (bots rapides, rattrapage).

// le quad : il n'existe pas d'emoji quad (🏍️ est une moto, 🚜 un tracteur), donc on a notre propre petit dessin
const QUAD_SRC = 'img/ui/quad.svg', QUAD = `<img class="ico-quad" src="${QUAD_SRC}" alt="quad" draggable="false">`;
const QUADIMG = Object.assign(new Image(), {src: QUAD_SRC});
const HANDS = ['pierre', 'feuille', 'ciseaux'];
const beats = (x, y) => (x === 'pierre' && y === 'ciseaux') || (x === 'feuille' && y === 'pierre') || (x === 'ciseaux' && y === 'feuille');
const mgGauss = () => { let u = R(); while (u <= 1e-9) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
const mgSec = ms => (Math.max(0, ms) / 1000).toFixed(2).replace('.', ',');
const mgNum = (v, a, b, d) => typeof v === 'number' && isFinite(v) ? Math.min(b, Math.max(a, v)) : d;
const mgPl = n => n + ' pinte' + (Math.abs(n) > 1 ? 's' : '');
const DRINK = ['pinte', 'vin', 'whisky', 'cocktail'];   // des stickers dessinés
const mgMine = q => NET ? q.n === NET.mine : !q.bot;

// ---------------------------------------------------------------- canal « live » (progression en direct)
const LIVE = {};
// les adversaires de la manche en cours (les jeux dessinés peuvent les montrer : ex. les autres nageurs dans les couloirs voisins)
let MG_CTX = null;
function liveIn(d) { if (!d || !NET || d.gid !== NET.gid || typeof d.n !== 'string') return; LIVE[d.n] = {k: d.k, v: d.v, s: typeof d.s === 'string' ? d.s : null, at: performance.now()}; }
const liveSt = {last: 0, q: null, tm: 0};
function liveOut(k, v, force, s) {           // s : l'état de la partie (mini-jeux dessinés), pour que les spectateurs la voient en vrai
  if (!NET || !ROOM || !NET.mine) return;
  const ss = Array.isArray(s) ? s.map(x => +(+x).toFixed(3)).join(',') : undefined;   // jamais coupé au milieu d'un nombre : trop long, on n'envoie pas l'état
  liveSt.q = {k, v, s: ss && ss.length <= 900 ? ss : undefined};
  const go = () => {
    liveSt.tm = 0; const b = liveSt.q; liveSt.q = null; if (!b || !NET || !ROOM) return;
    liveSt.last = performance.now();
    api(`/room/${ROOM.code}/live`, {gid: NET.gid, k: b.k, v: b.v, s: b.s}).catch(() => { /* purement visuel */ });
  };
  const gap = force ? 75 : 150, dt = performance.now() - liveSt.last;
  clearTimeout(liveSt.tm); liveSt.tm = 0;
  if (dt >= gap) go(); else liveSt.tm = setTimeout(go, gap - dt);
}

// ---------------------------------------------------------------- plusieurs joueurs répondent EN MÊME TEMPS
// Chaque humain reçoit d'avance son numéro de choix (k, k+1…) : personne n'attend son tour pour jouer son mini-jeu.
// list : [{p, bot: () => valeur (tirée avec R), ui: () => Promise<valeur>}] ; hk : {done(i, v), view()} pour l'affichage.
async function askMany(list, hk) {
  hk = hk || {};
  const out = new Array(list.length);
  const fin = (i, v) => { out[i] = v; if (hk.done) { try { hk.done(i, v); } catch (e) { /* affichage */ } } };
  list.forEach((e, i) => { if (e.p.bot) out[i] = e.bot(); });           // les bots d'abord, dans l'ordre : même tirage partout
  list.forEach((e, i) => { if (e.p.bot) fin(i, out[i]); });
  const hum = list.map((e, i) => i).filter(i => !list[i].p.bot);
  const view = () => { if (hk.view && !auto) { try { hk.view(); } catch (e) { /* affichage */ } } };
  if (!NET) {
    for (const i of hum) fin(i, await list[i].ui());
    view(); return out;
  }
  const base = NET.k; NET.k += hum.length;
  const jobs = hum.map((i, j) => [i, base + j]);
  if (!jobs.some(([i, k]) => list[i].p.n === NET.mine && !(k in NET.got))) view();
  await Promise.all(jobs.map(async ([i, k]) => {
    if (k in NET.got) return fin(i, NET.got[k]);
    if (list[i].p.n === NET.mine) {
      let v = await list[i].ui();
      if (k in NET.got) v = NET.got[k]; else { NET.got[k] = v; NET.send(k, v); }
      fin(i, v); view(); return;
    }
    fin(i, await new Promise(res => { NET.wait[k] = res; }));
  }));
  return out;
}

// ---------------------------------------------------------------- l'écran des mini-jeux (par-dessus le plateau)
let mgRaf = 0, mgCur = null;                       // mgCur : le jeu à l'écran (pour l'arrêter proprement si l'écran se ferme)
function mgEl() {
  let el = $('mini');
  if (!el) { el = document.createElement('div'); el.id = 'mini'; document.body.appendChild(el); }
  return el;
}
function mg3d(hide) { window.__mgHide = hide; if (typeof HAS3D !== 'undefined' && HAS3D && typeof pause3D === 'function') pause3D(); }
function mgShow(html, cls) { const el = mgEl(); cancelAnimationFrame(mgRaf); el.className = 'on ' + (cls || ''); el.innerHTML = html; mg3d(!/\bfly\b/.test(cls || '')); return el; }
function mgClose() { const el = $('mini'); cancelAnimationFrame(mgRaf); if (mgCur) { const c = mgCur; mgCur = null; try { if (c.off) c.off(); } catch (e) { /* rien */ } } if (el) { el.className = ''; el.innerHTML = ''; } mg3d(false); if (typeof mgFlyEnd === 'function') mgFlyEnd(); }
const mgHead = (g, title, sub) => `<div class="mg-head"><span class="mg-ico">${g.ico}</span><div><b>${esc(g.name)}</b><small>${esc(title || '')}${sub ? ' · ' + esc(sub) : ''}</small></div></div>`;
const mgFace = q => `<span class="mg-f" style="--pc:${PERSO[q.n].c}">${faceHTML(q.n)}<b>${esc(q.n)}</b></span>`;
const mgWho = q => esc(q.n) + (mgMine(q) ? ' (toi)' : q.bot ? ' (bot)' : '');

// ---------------------------------------------------------------- les mini-jeux
// key(v, cfg) : plus c'est grand, mieux c'est. sim(v, cfg, t) : ce que montre le couloir d'un bot au temps t (ms).
// viz(s, cfg) : le couloir ({wait} / {v: progression} / {fin: résultat}) — ne dévoile jamais un score caché (chrono).
const MINI = {
  chrono: {
    name: 'Pile 5 secondes', ico: '⏱️', rule: 'Le chrono démarre puis disparaît au bout d’1,5 s. Touche STOP le plus près possible de 5,00 s.',
    ok: v => Math.round(mgNum(v, 0, 20000, 9000)),
    key: v => -Math.abs(v - 5000),
    fmt: v => mgSec(v) + ' s', sub: v => 'écart ' + mgSec(Math.abs(v - 5000)) + ' s',
    bot: () => Math.round(Math.min(9000, Math.max(2500, 5000 + mgGauss() * 330))),
    sim: (v, c, t) => t >= v ? {fin: v} : {v: 0}, dur: v => Math.min(9000, v),
    viz: s => s.wait ? '<span class="mv-txt dim">…</span>' : (s.fin !== undefined || s.v === 1) ? `<span class="mv-tag">STOP ${ic('check')}</span>` : '<span class="mv-chrono">' + ic('timer') + ' ?,??</span>',
    play: playChrono,
  },
  tireuse: {
    name: 'La tireuse', ico: '🍺', rule: 'Garde le doigt appuyé pour tirer la pinte, et lâche pile sur le trait. Ça accélère… et si ça déborde, c’est perdu !',
    cfg: () => ({line: 61 + Math.floor(R() * 25)}),
    ok: v => v === 999 ? 999 : Math.round(mgNum(v, 0, 100, 0) * 10) / 10,
    key: (v, c) => v > 100 ? -1000 : -Math.abs(v - c.line),
    fmt: v => v > 100 ? 'Ça déborde !' : String(Math.round(v)).replace('.', ',') + ' %',
    sub: (v, c) => v > 100 ? 'mousse partout' : 'à ' + Math.abs(v - c.line).toFixed(1).replace('.', ',') + ' du trait (' + c.line + ' %)',
    bot: c => { const v = c.line + mgGauss() * 4.6; return v > 100 ? 999 : Math.round(Math.max(5, v) * 10) / 10; },
    sim: (v, c, t) => { const lv = beerAt((t - 700) / 1000), top = v > 100 ? 104 : v; return lv >= top ? {fin: v} : {v: Math.max(0, lv)}; },
    dur: v => 700 + beerT(v > 100 ? 104 : v) * 1000 + 200,
    viz: (s, c) => { const f = s.fin !== undefined ? s.fin : null, lv = f !== null ? Math.min(100, f) : s.v || 0; return `<span class="mv-glass${f !== null && f > 100 ? ' over' : ''}"><i class="bb" style="height:${lv.toFixed(1)}%"></i><i class="ln" style="bottom:${c.line}%"></i></span>${f !== null ? `<span class="mv-tag">${ic('check')}</span>` : s.wait ? '<span class="mv-txt dim">…</span>' : ''}`; },
    play: playTireuse,
  },
  quad: {
    name: 'Course de quad', ico: QUAD, rule: 'Tape le plus vite possible pendant 5 secondes pour faire avancer ton quad. Avec deux doigts, ça va plus vite !',
    ok: v => Math.round(mgNum(v, 0, 150, 0)),
    key: v => v,
    fmt: v => v + ' tapes', sub: v => (v / 5).toFixed(1).replace('.', ',') + ' par seconde',
    bot: () => Math.round(Math.min(50, Math.max(14, 31 + mgGauss() * 5))),
    sim: (v, c, t) => t >= 5000 ? {fin: v} : {v: Math.floor(v * Math.max(0, t) / 5000)}, dur: () => 5000,
    viz: s => { const n = s.fin !== undefined ? s.fin : s.v || 0; return `<span class="mv-trk"><i style="left:${Math.min(88, n / 45 * 88).toFixed(1)}%">${QUAD}</i></span><span class="mv-txt">${s.wait ? '…' : n}</span>`; },
    play: playQuad,
  },
  degaine: {
    name: 'Dégaine !', ico: '🤠', rule: 'Attends le signal « SANTÉ ! » puis touche l’écran le plus vite possible. Trop tôt, c’est faux départ : perdu !',
    cfg: () => ({delay: 1300 + Math.floor(R() * 2600)}),
    ok: v => Math.round(mgNum(v, 0, 9999, 9999)),
    key: v => -v,
    fmt: v => v >= 9999 ? 'Faux départ !' : v >= 2500 ? 'Trop lent…' : v + ' ms', sub: v => v >= 9999 ? 'a tiré avant le signal' : v < 2500 ? (v < 260 ? 'réflexe de cow-boy' : 'temps de réaction') : '',
    bot: () => R() < .04 ? 9999 : Math.round(300 + Math.abs(mgGauss()) * 85),
    sim: (v, c, t) => t >= c.delay + (v >= 9999 ? -500 : v) ? {fin: v} : {v: 0}, dur: (v, c) => c.delay + (v >= 9999 ? 0 : v) + 200,
    viz: s => s.wait ? '<span class="mv-txt dim">…</span>' : (s.fin !== undefined ? (s.fin >= 9999 ? '<span class="mv-tag bad">faux départ</span>' : `<span class="mv-tag">${stk('pintes', 's-in')} tiré !</span>`) : s.v === -1 ? '<span class="mv-tag bad">faux départ</span>' : s.v === 1 ? `<span class="mv-tag">${stk('pintes', 's-in')} tiré !</span>` : `<span class="mv-txt">${stk('cowboy', 's-in')} attend…</span>`),
    play: playDegaine,
  },
  commande: {
    name: 'La commande', ico: '🍹', rule: 'La commande s’affiche 3 secondes. Refais-la dans l’ordre, sans te tromper, le plus vite possible.',
    cfg: () => ({seq: [0, 1, 2, 3, 4, 5].map(() => Math.floor(R() * 4))}),
    ok: v => Math.round(mgNum(v, 0, 69999, 0)),
    key: v => v,
    fmt: v => Math.floor(v / 10000) + '/6', sub: v => Math.floor(v / 10000) === 6 ? 'en ' + mgSec(9999 - v % 10000) + ' s' : 'erreur à la ' + (Math.floor(v / 10000) + 1) + (Math.floor(v / 10000) ? 'e' : 're') + ' boisson',
    bot: () => { let n = 0; while (n < 6 && R() < .9) n++; const ms = Math.round(900 + n * 520 + mgGauss() * 220); return n * 10000 + Math.max(0, 9999 - Math.max(500, ms)); },
    sim: (v, c, t) => { const n = Math.floor(v / 10000), k = Math.floor((t - 3000) / 560); return k > n ? {fin: v} : {v: Math.max(0, Math.min(n, k))}; },
    dur: v => 3000 + (Math.floor(v / 10000) + 1) * 560 + 200,
    viz: s => { const n = s.fin !== undefined ? Math.floor(s.fin / 10000) : Math.floor(s.v || 0), bad = s.fin !== undefined ? n < 6 : (s.v || 0) % 1 > 0; return `<span class="mv-dots">${[0, 1, 2, 3, 4, 5].map(i => `<i class="${i < n ? 'on' : i === n && bad ? 'bad' : ''}"></i>`).join('')}</span>`; },
    play: playCommande,
  },
  chifoumi: {
    name: 'Chifoumi', ico: '✊', rule: 'Le grand classique : pierre, feuille ou ciseaux ? En cas d’égalité, on rejoue.',
    ok: v => HANDS.includes(v) ? v : HANDS[0],
    key: () => 0,
    fmt: v => v, sub: () => '',
    bot: () => HANDS[rnd(3) - 1],
    sim: (v, c, t) => t >= 1200 ? {fin: v} : {v: 0}, dur: () => 1300,
    viz: s => s.wait || (s.fin === undefined && s.v !== 1) ? '<span class="mv-txt">choisit…</span>' : `<span class="mv-tag">${ic('check')} a choisi</span>`,
    play: playRps,
  },
};
const MINI_IDS = Object.keys(MINI);
const beerAt = t => t <= 0 ? 0 : 24 * t + 15 * t * t;                  // la bière monte de plus en plus vite (en %)
const beerT = lv => (-24 + Math.sqrt(576 + 60 * Math.max(0, lv))) / 30;
function mgCmp(id, cfg, a, b) {
  if (id === 'chifoumi') return a === b ? 0 : beats(a, b) ? 1 : -1;
  const g = MINI[id], ka = g.key(a, cfg), kb = g.key(b, cfg);
  return ka > kb ? 1 : ka < kb ? -1 : 0;
}

// ---------------------------------------------------------------- les écrans des mini-jeux (chez celui qui joue)
const bigBtn = (txt, cls) => `<button type="button" class="mg-big ${cls || ''}">${txt}</button>`;
function noGhost(btn) { btn.addEventListener('contextmenu', e => e.preventDefault()); }
function playChrono(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-zone"><div class="mg-dig">0,00</div><p class="mg-hint">Arrête-le pile à <b>5,00 s</b></p></div>` + bigBtn('STOP'), 'play');
    const dig = el.querySelector('.mg-dig'), hint = el.querySelector('.mg-hint'), btn = el.querySelector('.mg-big'), t0 = performance.now();
    let done = false; noGhost(btn);
    const stop = forced => {
      if (done) return; done = true; cancelAnimationFrame(mgRaf);
      const t = Math.round(forced != null ? forced : performance.now() - t0), d = Math.abs(t - 5000);
      send(1, true); vib(40); SND.stamp();
      dig.classList.remove('hid'); dig.textContent = mgSec(t);
      hint.innerHTML = d <= 50 ? `<b>Incroyable !</b> écart ${mgSec(d)} s` : `écart ${mgSec(d)} s`;
      btn.disabled = true; btn.innerHTML = ic('check'); setTimeout(() => res(t), 1100);
    };
    const tick = () => {
      if (done) return;
      const t = performance.now() - t0;
      if (t < 1500) dig.textContent = mgSec(t); else if (!dig.classList.contains('hid')) { dig.classList.add('hid'); dig.textContent = '?,??'; }
      if (t >= 9000) stop(9000); else mgRaf = requestAnimationFrame(tick);
    };
    btn.addEventListener('pointerdown', e => { e.preventDefault(); stop(); });
    mgRaf = requestAnimationFrame(tick);
  });
}
function playTireuse(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-zone"><div class="mg-glass"><i class="bb"></i><i class="fm"></i><i class="ln" style="bottom:${cfg.line}%"><span>${cfg.line}</span></i></div><p class="mg-hint">Garde le doigt appuyé, lâche sur le trait</p></div>` + bigBtn(ic('beer-stein') + ' Tirer'), 'play');
    const glass = el.querySelector('.mg-glass'), bb = el.querySelector('.bb'), fm = el.querySelector('.fm'), hint = el.querySelector('.mg-hint'), btn = el.querySelector('.mg-big');
    let st = 0, tp = 0, lv = 0; noGhost(btn);
    const draw = x => { const h = Math.min(100, x); bb.style.height = h + '%'; fm.style.bottom = h + '%'; };
    const end = v => {
      st = 2; clearTimeout(idle); send(v, true); vib(30);
      const d = v > 100 ? 0 : Math.abs(v - cfg.line);
      if (v > 100) { glass.classList.add('over'); hint.innerHTML = '<b>Ça déborde !</b> Mousse partout…'; SND.lose(-3); }
      else { hint.innerHTML = d <= 1.5 ? `<b>Pile sur le trait !</b>` : `à ${d.toFixed(1).replace('.', ',')} du trait`; SND.bar(); }
      btn.disabled = true; btn.innerHTML = ic('check'); setTimeout(() => res(v), 1200);
    };
    const release = () => {
      if (st !== 1) return; st = 3; cancelAnimationFrame(mgRaf); SND.shakeStop && SND.shakeStop();
      const t = (performance.now() - tp) / 1000, extra = (24 + 30 * t) * .06, from = lv, to = lv + extra, a0 = performance.now();
      const settle = () => {                          // la mousse pousse encore un peu après avoir lâché
        const k = Math.min(1, (performance.now() - a0) / 320); lv = from + (to - from) * (1 - Math.pow(1 - k, 2)); draw(lv);
        if (k < 1) mgRaf = requestAnimationFrame(settle); else end(lv > 100 ? 999 : Math.round(lv * 10) / 10);
      };
      settle();
    };
    const pour = () => {
      if (st !== 1) return;
      lv = beerAt((performance.now() - tp) / 1000); draw(lv); send(Math.round(lv));
      if (lv >= 104) { st = 3; draw(104); end(999); return; }
      mgRaf = requestAnimationFrame(pour);
    };
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); if (st !== 0) return;
      try { btn.setPointerCapture(e.pointerId); } catch (x) { /* rien */ }
      st = 1; tp = performance.now(); btn.classList.add('held'); vib(15); mgRaf = requestAnimationFrame(pour);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => btn.addEventListener(ev, () => { btn.classList.remove('held'); release(); }));
    const idle = setTimeout(() => { if (st === 0) { st = 2; send(0, true); hint.textContent = 'Trop tard : pinte vide…'; btn.disabled = true; setTimeout(() => res(0), 900); } }, 6500);
  });
}
function playQuad(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-zone"><div class="mg-trk"><i class="q">${QUAD}</i><i class="fl">${ic('flag-checkered')}</i></div><div class="mg-cnt">0</div><div class="mg-time"><i></i></div></div>` + bigBtn('TAPE !', 'mash'), 'play');
    const q = el.querySelector('.q'), cnt = el.querySelector('.mg-cnt'), bar = el.querySelector('.mg-time i'), btn = el.querySelector('.mg-big'), t0 = performance.now();
    let n = 0, done = false; noGhost(btn);
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); if (done) return;
      n++; cnt.textContent = n; q.style.left = Math.min(90, n / 45 * 90) + '%'; send(n); vib(6);
      btn.classList.remove('hit'); void btn.offsetWidth; btn.classList.add('hit');
    });
    const tick = () => {
      const t = performance.now() - t0; bar.style.width = Math.max(0, 100 - t / 50) + '%';
      if (t < 5000) { mgRaf = requestAnimationFrame(tick); return; }
      done = true; send(n, true); SND.stamp(); btn.disabled = true; btn.textContent = n + ' tapes !';
      setTimeout(() => res(n), 900);
    };
    mgRaf = requestAnimationFrame(tick);
  });
}
function playDegaine(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<button type="button" class="mg-full wait"><b>Attends…</b><small>Touche dès que « SANTÉ ! » s’affiche</small></button>`, 'play');
    const btn = el.querySelector('.mg-full'), b = btn.querySelector('b'), sm = btn.querySelector('small');
    let go = false, tGo = 0, done = false; noGhost(btn);
    const end = v => {
      if (done) return; done = true; clearTimeout(tmGo); clearTimeout(tmLate); send(v >= 9999 ? -1 : 1, true); vib(40);
      btn.className = 'mg-full ' + (v >= 9999 ? 'bad' : 'done');
      b.textContent = v >= 9999 ? 'Faux départ !' : v >= 2500 ? 'Trop lent…' : v + ' ms'; sm.textContent = v >= 9999 ? 'Tu as tiré avant le signal' : 'Ton temps de réaction';
      if (v >= 9999) SND.quizKo(); else SND.stamp();
      setTimeout(() => res(v), 1200);
    };
    const tmGo = setTimeout(() => {
      go = true; btn.className = 'mg-full go'; b.textContent = 'SANTÉ !'; sm.textContent = 'Touche !';
      requestAnimationFrame(() => { tGo = performance.now(); });
      tmLate = setTimeout(() => end(2500), 2600);
    }, cfg.delay);
    let tmLate = 0;
    btn.addEventListener('pointerdown', e => {
      e.preventDefault(); if (done) return;
      if (!go) return end(9999);
      end(Math.max(1, Math.round(performance.now() - (tGo || performance.now()))));
    });
  });
}
function playCommande(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-zone"><p class="mg-hint">Retiens la commande !</p><div class="mg-seq">${cfg.seq.map(i => `<span>${stk(DRINK[i])}</span>`).join('')}</div><div class="mg-time"><i></i></div></div>`, 'play');
    const bar = el.querySelector('.mg-time i'), t0 = performance.now();
    const memo = () => {
      const t = performance.now() - t0; bar.style.width = Math.max(0, 100 - t / 30) + '%';
      if (t < 3000) { mgRaf = requestAnimationFrame(memo); return; }
      start();
    };
    mgRaf = requestAnimationFrame(memo);
    function start() {
      const el2 = mgShow(head + `<div class="mg-zone"><p class="mg-hint">Refais la commande dans l’ordre</p><div class="mg-slots">${cfg.seq.map(() => '<span></span>').join('')}</div></div><div class="mg-pad">${DRINK.map((d, i) => `<button type="button" data-d="${i}" aria-label="${d}">${stk(d)}</button>`).join('')}</div>`, 'play');
      const slots = [...el2.querySelectorAll('.mg-slots span')], hint = el2.querySelector('.mg-hint'), tIn = performance.now();
      let c = 0, done = false;
      const finish = bad => {
        if (done) return; done = true; clearTimeout(late);
        const ms = Math.round(performance.now() - tIn), v = c * 10000 + Math.max(0, 9999 - ms);
        send(c + (bad ? .5 : 0), true);
        hint.innerHTML = c === 6 ? `<b>Parfait !</b> en ${mgSec(ms)} s` : bad ? `<b>Raté !</b> ${c}/6` : `Temps écoulé : ${c}/6`;
        if (c === 6) SND.quizOk(); else SND.quizKo();
        el2.querySelectorAll('.mg-pad button').forEach(x => { x.disabled = true; });
        setTimeout(() => res(v), 1200);
      };
      const late = setTimeout(() => finish(false), 12000);
      el2.querySelectorAll('.mg-pad button').forEach(btn => btn.addEventListener('pointerdown', e => {
        e.preventDefault(); if (done) return;
        const d = +btn.dataset.d; vib(10);
        if (d === cfg.seq[c]) { slots[c].innerHTML = stk(DRINK[d]); slots[c].className = 'ok'; c++; send(c); SND.pop(); if (c === 6) finish(false); }
        else { slots[c].innerHTML = ic('x'); slots[c].className = 'bad'; finish(true); }
      }));
    }
  });
}
function playRps(cfg, send, head) {
  return new Promise(res => {
    const el = mgShow(head + `<div class="mg-zone"><p class="mg-hint">Choisis ta main</p></div><div class="mg-pad rps">${HANDS.map(h => `<button type="button" data-h="${h}">${stk(h)}<small>${h}</small></button>`).join('')}</div><small class="mg-auto">Au hasard dans <b>6</b> s</small>`, 'play');
    let done = false, n = 6;
    const pick = h => {
      if (done) return; done = true; clearInterval(tm); send(1, true);
      el.querySelectorAll('.mg-pad button').forEach(x => { x.disabled = true; x.classList.toggle('on', x.dataset.h === h); });
      setTimeout(() => res(h), 500);
    };
    const tm = setInterval(() => { n--; const b = el.querySelector('.mg-auto b'); if (b) b.textContent = Math.max(0, n); if (n <= 0) pick(HANDS[Math.floor(Math.random() * 3)]); }, 1000);
    el.querySelectorAll('.mg-pad button').forEach(b => b.addEventListener('click', () => pick(b.dataset.h)));
  });
}

// ---------------------------------------------------------------- les vignettes : une image de chaque jeu en pleine partie (salle d'arcade, roulette, choix du jeu)
// fabriquées avec tools/thumbs (le vrai jeu, rejoué par des bots, cadré en 16:10) ; ?v= à changer quand on les refait
const MG_TH = new Set(['petanque', 'chamboule', 'pintes', 'babyfoot', 'blindtest', 'cache', 'nuit', 'couvent', 'chrono', 'tireuse', 'quad', 'degaine', 'commande', 'attrape', 'pong', 'tape', 'pyramide', 'chaises', 'moussette', 'tennis', 'courses', 'basket', 'salto', 'transfo', 'tampon', 'balance', 'prisonnier', 'controle', 'guetteur', 'vitrail', 'corde', 'sac', 'flechettes', 'maire', 'radeaux', 'capsules', 'petard', 'descente', 'glissade', 'cave', 'banda', 'peche', 'memo', 'golf']);
const MG_THV = {tape: 2, tireuse: 2, vitrail: 2, maire: 2, radeaux: 3, chrono: 2, petanque: 1, chamboule: 1, pintes: 1, babyfoot: 1, blindtest: 1, cache: 2, capsules: 2, pyramide: 2, petard: 2, salto: 2, basket: 2, tampon: 2, memo: 2, peche: 2, couvent: 2, cave: 2, transfo: 2, quad: 3, golf: 3, balance: 2, moussette: 2, attrape: 2, prisonnier: 2, banda: 2, pong: 3, chaises: 2, commande: 2, glissade: 2, corde: 2, controle: 3, sac: 2, degaine: 2, descente: 2, tennis: 2, flechettes: 2, guetteur: 2, courses: 2};                                                   // une vignette refaite : son numéro monte (les téléphones gardent l'ancienne en cache)
const mgTh = g => MG_TH.has(g) ? `img/mg/${g}.jpg?v=${MG_THV[g] || 1}` : '';
const MG_MULTI = new Set(['petanque', 'chamboule', 'pintes', 'babyfoot', 'blindtest', 'cache', 'nuit', 'couvent', 'moussette', 'corde', 'sac', 'flechettes', 'quad', 'maire', 'radeaux', 'capsules', 'petard', 'descente', 'glissade', 'cave', 'banda', 'peche', 'memo']);         // tout le monde sur le même écran
const MG_NEW = new Set(['petanque', 'chamboule', 'pintes', 'babyfoot', 'blindtest', 'cache', 'nuit', 'couvent', 'banda', 'peche', 'memo', 'golf']);                       // les derniers arrivés : badge « Nouveau »
let mgThPre = false;
function mgThPreload() { if (mgThPre) return; mgThPre = true; for (const g of MG_TH) { const im = new Image(); im.decoding = 'async'; im.src = mgTh(g); } }
window.addEventListener('load', () => setTimeout(mgThPreload, 6000));        // la roulette doit les avoir sous la main
// ---------------------------------------------------------------- roulette, préparation, paris, compte à rebours
async function mgRoulette(id, title, sub, pool) {
  const ids = pool && pool.length ? pool : MINI_IDS, n = ids.length, end = Math.max(0, ids.indexOf(id)), tgt = Math.max(3, Math.ceil(16 / n)) * n + end;   // assez de tours même avec peu de jeux
  const strip = []; for (let i = 0; i <= tgt + 2; i++) strip.push(ids[(i + n) % n]);
  const el = mgShow(`<div class="mg-head"><span class="mg-ico">${bdg('sparkle', 'ye')}</span><div><b>Mini-jeu !</b><small>${esc(title)}${sub ? ' · ' + esc(sub) : ''}</small></div></div>
    <div class="mg-slot"><div class="mg-reel"><div class="mg-strip">${strip.map(x => `<div class="ri">${mgTh(x) ? `<span class="ri-th" style="background-image:url(${mgTh(x)})"><i>${MINI[x].ico}</i></span>` : `<span class="ri-i">${MINI[x].ico}</span>`}<div class="ri-t"><b>${esc(MINI[x].name)}</b><small>${mgWhere(x) ? ic('map-pin') + ' ' + esc(mgWhere(x)) : 'mini-jeu'}</small></div></div>`).join('')}</div></div><i class="mg-slot-l"></i><i class="mg-slot-r"></i></div>
    <div class="mg-dest"></div>`, 'roul');
  const reel = el.querySelector('.mg-reel'), stripEl = el.querySelector('.mg-strip'), items = [...stripEl.children];
  const ih = items[1] ? items[1].offsetTop - items[0].offsetTop : 88, off = (reel.clientHeight - ih) / 2;
  const T = fac() === 0 ? 0 : 2900, t0 = performance.now();
  let lastI = -1, lastTk = 0;
  await new Promise(res => {
    const step = now => {
      const k = T ? Math.min(1, (now - t0) / T) : 1, e = 1 - Math.pow(1 - k, 3.4), pos = e * tgt;
      stripEl.style.transform = `translate3d(0,${(off - pos * ih).toFixed(1)}px,0)`;
      const ci = Math.round(pos);
      if (ci !== lastI) { if (lastI >= 0 && items[lastI]) items[lastI].classList.remove('on'); if (items[ci]) items[ci].classList.add('on'); lastI = ci; if (now - lastTk > 38) { SND.tick(); lastTk = now; } }
      if (k < 1) mgRaf = requestAnimationFrame(step); else res();
    };
    mgRaf = requestAnimationFrame(step);
  });
  items[tgt].classList.add('sel'); el.querySelector('.mg-slot').classList.add('done'); SND.stamp(); vib(30);
  const w = mgWhere(id);
  if (w) { const d = el.querySelector('.mg-dest'); d.innerHTML = `${ic('map-pin')} Direction : <b>${esc(w)}</b>`; d.classList.add('on'); }
  await sleep(w ? 1100 : 800);
}
function mgReady(g, pl, sub) {
  return new Promise(res => {
    const el = mgPrepShow(g, {pl, sub, mode: 'ready'});
    let n = 20, tm = 0;
    const done = () => { clearInterval(tm); prepMine(el); res(1); };
    tm = setInterval(() => { if (!el.isConnected) { clearInterval(tm); res(1); return; } n--; const b = el.querySelector('.pp-auto b'); if (b) b.textContent = Math.max(0, n); if (n <= 0) done(); }, 1000);
    el.querySelector('.pp-go').addEventListener('click', done, {once: true});
  });
}
function mgBet(g, q, duo) {
  return new Promise(res => {
    const cap = Math.min(3, q.pintes);
    const el = mgShow(`<div class="mg-bet"><div class="big">${bdg('coins', 'ye')}</div><h3>Parie sur le gagnant</h3>
      <p>${esc(duo[0].n)} contre ${esc(duo[1].n)} à <b>${esc(g.name)}</b>. Bon pari : tu gagnes ta mise. Raté : tu la perds.</p>
      <div class="who">${duo.map(d => `<button type="button" data-n="${esc(d.n)}" style="--pc:${PERSO[d.n].c}">${faceHTML(d.n)}<b>${esc(d.n)}</b></button>`).join('')}</div>
      <div class="amt">${[1, 2, 3].map(a => `<button type="button" data-a="${a}"${a > cap ? ' disabled' : ''} class="${a === 1 ? 'on' : ''}">${a} ${ic('beer-stein')}</button>`).join('')}</div>
      <div class="btns"><button type="button" class="main" data-ok disabled>Je parie</button><button type="button" data-no>Je ne parie pas</button></div>
      <small class="mg-auto">Tu as ${mgPl(q.pintes)} · plus que <b>12</b> s</small></div>`, 'bet');
    let on = null, amt = 1, n = 12, tm = 0;
    const fin = v => { clearInterval(tm); res(v); };
    el.querySelectorAll('.who button').forEach(b => b.addEventListener('click', () => { on = b.dataset.n; el.querySelectorAll('.who button').forEach(x => x.classList.toggle('on', x === b)); el.querySelector('[data-ok]').disabled = false; }));
    el.querySelectorAll('.amt button').forEach(b => b.addEventListener('click', () => { amt = +b.dataset.a; el.querySelectorAll('.amt button').forEach(x => x.classList.toggle('on', x === b)); }));
    el.querySelector('[data-ok]').addEventListener('click', () => fin(on ? on + ':' + amt : null));
    el.querySelector('[data-no]').addEventListener('click', () => fin(null));
    tm = setInterval(() => { n--; const b = el.querySelector('.mg-auto b'); if (b) b.textContent = Math.max(0, n); if (n <= 0) fin(on ? on + ':' + amt : null); }, 1000);
  });
}
function botBet(q, duo) {
  if (q.pintes < 2 || R() >= .6) return null;
  const d = duo[R() < .5 ? 0 : 1], a = 1 + Math.floor(R() * Math.min(3, q.pintes));
  return d.n + ':' + a;
}
function readBet(v, q, duo) {
  if (typeof v !== 'string') return null;
  const [n, a] = v.split(':'), amt = Math.min(3, q.pintes, parseInt(a, 10) || 0);
  return duo.some(d => d.n === n) && amt >= 1 ? {q, on: n, amt} : null;
}
// pendant la préparation : qui est prêt, qui parie encore
function mgWaitHk(list, g, title, sub) {
  const ok = list.map(() => false); let on = false;
  Object.assign(PREP, {el: null, list, ok, kind: title === 'Tout le monde joue' ? 'all' : 'duel'});   // l'écran d'avant-partie suit qui est prêt
  const draw = () => {
    prepRow();
    const box = on && $('mini') && $('mini').querySelector('.mg-wait'); if (!box) return;
    box.innerHTML = list.map((e, i) => `<div class="mw${ok[i] ? ' ok' : ''}" style="--pc:${PERSO[e.p.n].c}">${faceHTML(e.p.n)}<b>${mgWho(e.p)}</b><span>${ok[i] ? (e.role === 'bet' ? 'a parié ' + ic('check') : 'prêt ' + ic('check')) : NET && NET.away(e.p.n) ? 'déconnecté…' : e.role === 'bet' ? 'parie…' : 'lit la règle…'}</span></div>`).join('');
  };
  return {
    done: i => { ok[i] = true; draw(); },
    view: () => {
      if (auto || behind()) return;
      if (PREP.el && PREP.el.isConnected) { prepMine(PREP.el); prepRow(); return; }      // on garde l'écran d'avant-partie (démo, essai)
      const mineI = list.findIndex(e => mgMine(e.p));
      mgPrepShow(g, {sub, mode: 'watch', note: mineI >= 0 && list[mineI].role === 'bet' ? `${ic('coins')} Pari enregistré : on attend les joueurs…` : 'On attend les joueurs…'});
    },
  };
}
async function mgCount(g, title, sub) {
  const el = mgShow(mgHead(g, title, sub) + `<div class="mg-cd"><b>3</b></div>`, 'cd');
  const b = el.querySelector('.mg-cd b');
  for (const t of ['3', '2', '1', 'GO !']) {
    b.textContent = t; b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
    if (t === 'GO !') { SND.stamp(); vib(50); } else SND.tick();
    await sleep(t === 'GO !' ? 420 : 600);
  }
}

// ---------------------------------------------------------------- une manche de mini-jeu : tout le monde joue en même temps
// Renvoie les résultats (dans l'ordre de pl). Les spectateurs voient les couloirs en direct.
async function mgPlay(g, id, cfg, pl, title, sub, note) {
  const vis = !auto && !behind();
  const botV = pl.map(q => q.bot ? g.ok(g.bot(cfg, q), cfg) : undefined);   // tirés AVANT tout affichage : même ordre partout
  if (vis && g.pre && pl.some(q => !q.bot && mgMine(q))) try { g.pre(cfg); } catch (e) { /* rien */ }   // ce que le jeu doit charger (les extraits du blind test) part pendant le compte à rebours
  if (vis) await mgCount(g, title, sub);
  const st = {g, id, cfg, pl, botV, fin: [], t0: performance.now(), gk: NET ? NET.k : 0, head: mgHead(g, title, sub), note};
  const hk = vis ? (pl.length <= 4 ? mgTv(st) : mgLanes(st)) : {};      // jusqu'à 4 joueurs : un mini-écran chacun
  MG_CTX = {list: pl.map((q, i) => ({q, v: botV[i]})), gk: st.gk};
  const vals = await askMany(pl.map((q, i) => ({p: q, bot: () => botV[i], ui: () => g.play(cfg, Object.assign((v, f, s) => liveOut(st.gk, v, f, s), {gk: st.gk}), st.head, q)})), hk);
  MG_CTX = null;
  if (vis && !behind() && fac() !== 0) {                // on laisse les bots finir leur course à l'écran
    const need = Math.max(0, ...pl.map((q, i) => q.bot ? g.dur(botV[i], cfg) : 0)) - (performance.now() - st.t0);
    if (need > 0) await sleep(Math.min(9000, need) + 250);
  }
  cancelAnimationFrame(mgRaf);
  const out0 = vals.map(v => g.ok(v, cfg)), out = g.fix ? g.fix(cfg, out0) : out0;
  // le journal de l'admin : le mini-jeu que ce téléphone vient de jouer (sa place dans la manche, le mode, solo ou en ligne)
  if (vis && typeof mgJournal === 'function') pl.forEach((q, i) => {
    if (q.bot || !mgMine(q)) return;
    const ks = out.map(v => g.key(v, cfg)), sub = g.sub ? g.sub(out[i], cfg) : '';
    mgJournal({game: id, m: 'partie', k: ks[i], txt: g.fmt(out[i], cfg) + (sub ? ' · ' + sub : ''), pn: q.n, mode: (typeof S !== 'undefined' && S && S.mode) || (typeof MODE !== 'undefined' ? MODE : ''), net: !!NET,
      rank: 1 + ks.filter(x => x > ks[i]).length, of: pl.length});
  });
  return out;
}
function mgLanes(st) {
  let el = null;
  const draw = () => {
    if (!el || !el.isConnected) return;
    const t = performance.now() - st.t0;
    st.pl.forEach((q, i) => {
      const row = el.querySelector(`.ml[data-i="${i}"]`); if (!row) return;
      let s;
      if (q.bot) s = st.g.sim(st.botV[i], st.cfg, t);
      else if (st.fin[i] !== undefined) s = {fin: st.g.ok(st.fin[i], st.cfg)};
      else { const L = LIVE[q.n]; s = L && L.k === st.gk ? {v: L.v} : mgMine(q) ? {v: 0} : {wait: true}; }
      const h = st.g.viz(s, st.cfg); if (row._h !== h) { row.querySelector('.viz').innerHTML = h; row._h = h; }
    });
    mgRaf = requestAnimationFrame(draw);
  };
  return {
    done: (i, v) => { st.fin[i] = v; },
    view: () => {
      if (auto || behind()) return;
      el = mgShow(st.head + `<div class="mg-lanes">${st.pl.map((q, i) => `<div class="ml" data-i="${i}" style="--pc:${PERSO[q.n].c}">${faceHTML(q.n)}<b>${mgWho(q)}</b><div class="viz"></div></div>`).join('')}</div><p class="mg-note"><i class="live"></i> En direct</p>${st.note ? `<div class="mg-lines bets">${st.note}</div>` : ''}`, 'lanes');
      draw();
    },
  };
}
// l'écran des résultats : scores dévoilés, gagnant, paris
async function mgResult(g, cfg, pl, vals, win, title, sub, banner, lines, medals) {
  if (auto || behind()) return;
  const order = pl.map((q, i) => i);
  if (medals) order.sort((a, b) => medals[a] - medals[b]);
    const el = mgShow(mgHead(g, title, sub) + `<div class="mg-lanes res">${order.map(i => { const q = pl[i], w = win.includes(q);
    return `<div class="ml${w ? ' win' : ''}" style="--pc:${PERSO[q.n].c}">${faceHTML(q.n)}<b>${medals && medals[i] < 3 ? rankBadge(medals[i]) + ' ' : w ? ic('crown') + ' ' : ''}${mgWho(q)}</b><div class="viz"><span class="mv-res">${esc(g.fmt(vals[i], cfg))}</span><small>${esc(g.sub(vals[i], cfg) || '')}</small></div></div>`; }).join('')}</div>
    <div class="mg-win">${banner}</div>${lines.length ? `<div class="mg-lines">${lines.map(l => `<p>${l}</p>`).join('')}</div>` : ''}<small class="mg-tap">Touche pour continuer</small>`, 'res');
  if (win.some(mgMine)) { SND.fanfare(); vib([40, 60, 40]); } else if (pl.some(mgMine)) SND.lose(-3); else SND.cubes(5);
  await new Promise(r => { const tm = setTimeout(r, 4300); el.addEventListener('click', () => { clearTimeout(tm); r(); }, {once: true}); });
}

// ---------------------------------------------------------------- le défi : un duel sur un mini-jeu tiré à la roulette
async function defi(p, c) {
  const head = who(p) + card('Défi : ' + C[c][3], TCOL.defi, S.mode === 'classique' ? `Défie un pote au chifoumi. Chacun mise la même somme (1 à ${K.defi} pintes) : le gagnant prend tout.` : `Défie un pote sur un mini-jeu. Chacun mise la même somme (1 à ${K.defi} pintes) : le gagnant prend tout. Les autres parient sur le gagnant.`, 'Défi');
  const others = S.players.filter(q => q !== p && !q.rank && HOUSE[q.pos] !== q.n && !q.hosp && !q.jail && q.pintes > 0);
  if (!others.length || p.pintes <= 0) { log(p, `${p.n} tombe sur un défi, mais personne à défier.`); await seen(p, head + '<p class="cap">Personne à défier pour l’instant.</p>', 1); return closeT(); }
  const sc = q => q.pintes + 3 * ord(q.pos);
  let tgt, bet;
  if (p.bot) {
    const lead = S.players.reduce((a, b) => sc(b) > sc(a) ? b : a);
    tgt = others.includes(lead) ? lead : others.reduce((a, b) => b.pintes > a.pintes ? b : a);
    const cap = Math.min(K.defi, p.pintes, tgt.pintes), trail = S.players.some(q => q !== p && sc(q) > sc(p));
    bet = trail ? cap : Math.max(1, Math.min(cap, 3));
  } else {
    tgt = P(await askP(p, head + '<p>Qui tu défies ?</p>', others.map((q, i) => [`${q.n} (${q.pintes} pintes)`, q.n, i === 0 ? 'main' : ''])));
    const cap = Math.min(K.defi, p.pintes, tgt.pintes);
    bet = await askP(p, head + `<p>Combien tu mises contre ${esc(tgt.n)} ? Il met la même somme.</p>`, [...new Set([1, 3, 5, cap])].filter(x => x <= cap).sort((a, b) => a - b).map(x => [mgPl(x), x, x === cap ? 'main' : '']));
  }
  if (S.mode === 'classique') return chifoumiDuel(p, tgt, bet);
  closeT();
  await duelRun(p, tgt, bet);
}
// version Classique : le défi du jeu de plateau, au chifoumi (chacun choisit sa main), le gagnant prend tout
async function chifoumiDuel(p, tgt, bet) {
  log(p, `${p.n} défie ${tgt.n} au chifoumi : ${mgPl(bet)} chacun.`);
  const title = `${p.n} contre ${tgt.n}`, pot = `${mgPl(bet)} chacun`;
  const pick = q => q.bot ? Promise.resolve(HANDS[rnd(3) - 1]) : askP(q, who(q) + card(title, TCOL.defi, `${esc(pot)}. Choisis ta main :`, 'Chifoumi'), HANDS.map(h => [h, h, '', stk(h, 's-in')]));
  const eye = p.bot && !tgt.bot ? tgt : p;
  let a, b;
  for (;;) {
    if (p.bot && tgt.bot) await flash(card(title, TCOL.defi, esc(pot) + '. Chi… fou… mi !', 'Chifoumi'), .9);
    a = await pick(p); b = await pick(tgt);
    const hands = `<div class="hands"><div><span>${stk(a)}</span><b>${esc(p.n)}</b></div><em>contre</em><div><span>${stk(b)}</span><b>${esc(tgt.n)}</b></div></div>`;
    if (a !== b) { await seen(eye, card(title, TCOL.defi, '', 'Chifoumi', hands), 1.2); break; }
    log(p, `Chifoumi : ${a} contre ${b}, égalité, on rejoue.`);
    await seen(eye, card(title, TCOL.defi, 'Égalité : on rejoue !', 'Chifoumi', hands), 1);
  }
  const [w, l] = beats(a, b) ? [p, tgt] : [tgt, p];
  const [n, tot] = duelWin(l, bet, w); w.defis++;
  log(p, `${w.n} gagne le défi (${beats(a, b) ? a + ' bat ' + b : b + ' bat ' + a}) et prend ${mgPl(n)} à ${l.n}${tot > n ? `, +${mgPl(tot - n)} avec l’happy hour` : ''}.`); render();
  await seen(eye, card(title, TCOL.defi, `${esc(w.n)} gagne le défi !`, 'Chifoumi', `<div class="stamp good">${esc(w.n)} +${tot}</div>`), 1.4);
  closeT();
}
// le prochain jeu : d'abord ceux qu'on n'a pas encore joués dans cette partie, sinon les moins récents (très peu de chances d'en rejouer un)
function mgPickFresh(pool) {
  const h = S.miniHist || (S.miniHist = []); let cand = pool.filter(x => !h.includes(x));
  if (!cand.length) { const recent = h.slice(-Math.max(1, Math.floor(pool.length * .7))); cand = pool.filter(x => !recent.includes(x)); }
  if (!cand.length) cand = pool.filter(x => x !== S.lastMini);
  if (!cand.length) cand = pool;
  return cand[rnd(cand.length) - 1];
}
async function duelRun(p, tgt, bet, force) {
  const id = force || mgPickFresh(MINI_IDS), g = MINI[id]; (S.miniHist || (S.miniHist = [])).push(id);
  S.lastMini = id;
  const duo = [p, tgt], title = `${p.n} contre ${tgt.n}`, sub = `${mgPl(bet)} chacun`;
  log(p, `${p.n} défie ${tgt.n} à « ${g.name} » : ${mgPl(bet)} chacun.`);
  const vis = () => !auto && !behind();
  if (vis()) { await mgRoulette(id, title, sub); await mgFly(id); }
  // 1. préparation : les deux joueurs lisent la règle, les autres parient — tout le monde en même temps
  const fans = S.players.filter(q => !duo.includes(q) && q.pintes > 0);
  const list = [...duo.map(q => ({p: q, role: 'ready', bot: () => 1, ui: () => mgReady(g, duo, sub)})),
    ...fans.map(q => ({p: q, role: 'bet', bot: () => botBet(q, duo), ui: () => mgBet(g, q, duo)}))];
  const prep = await askMany(list, mgWaitHk(list, g, title, sub));
  const bets = fans.map((q, i) => readBet(prep[duo.length + i], q, duo)).filter(Boolean);
  for (const b of bets) log(b.q, `${b.q.n} parie ${mgPl(b.amt)} sur ${b.on}.`);
  // 2. le duel (on rejoue en cas d'égalité parfaite)
  let w = null, vals = null, cfg = null;
  for (let t = 0; t < 5 && !w; t++) {
    cfg = g.cfg ? g.cfg(duo) : {};
    vals = await mgPlay(g, id, cfg, duo, title, sub, bets.map(b => `<p>${ic('coins')} ${esc(b.q.n)} parie ${b.amt} sur ${esc(b.on)}</p>`).join(''));
    const r = mgCmp(id, cfg, vals[0], vals[1]);
    if (r) { w = r > 0 ? p : tgt; break; }
    log(p, `${g.name} : égalité parfaite (${g.fmt(vals[0], cfg)} partout), on rejoue.`);
    if (vis()) await mgResult(g, cfg, duo, vals, [], title, sub, '<b>Égalité !</b><span>On rejoue…</span>', []);
    if (id !== 'chifoumi' && t >= 1) break;
  }
  // 3. on paie : le perdant donne sa mise, les parieurs gagnent ou perdent la leur (à la banque)
  const lines = [];
  let banner;
  if (w) {
    const l = w === p ? tgt : p, [n, tot, x] = duelWin(l, bet, w); w.defis++;
    log(p, `${w.n} gagne le défi « ${g.name} » (${g.fmt(vals[duo.indexOf(w)], cfg)} contre ${g.fmt(vals[duo.indexOf(l)], cfg)}) et prend ${mgPl(n)} à ${l.n}${tot > n ? `, +${mgPl(tot - n)} avec l’happy hour` : ''}.`);
    banner = `<b>${esc(w.n)} gagne le duel !</b><span>+${mgPl(tot)}${x > 1 ? ` (happy hour ×${x})` : ''}</span>`;
    if (w.n === 'Kilian') { gain(w, KP.kil, true); lines.push(`${ic('trophy')} ${esc(w.n)} le compétiteur : <b class="up">+${KP.kil}</b>`); log(w, `${w.n} le compétiteur : +${mgPl(KP.kil)} pour sa victoire.`); }
    for (const b of bets) {
      if (b.on === w.n) { gain(b.q, b.amt, true); lines.push(`${ic('coins')} ${esc(b.q.n)} avait parié ${b.amt} sur ${esc(b.on)} : <b class="up">+${b.amt}</b>`); log(b.q, `${b.q.n} gagne son pari : +${mgPl(b.amt)}.`); }
      else { const m = pay(b.q, b.amt); lines.push(`${ic('coins')} ${esc(b.q.n)} avait parié ${b.amt} sur ${esc(b.on)} : <b class="down">−${m}</b>`); log(b.q, `${b.q.n} perd son pari : −${mgPl(m)}.`); }
    }
  } else {
    log(p, `${g.name} : toujours égalité, personne ne gagne. Les mises et les paris sont annulés.`);
    banner = '<b>Égalité parfaite</b><span>Mises et paris annulés</span>';
  }
  render();
  if (vis()) await mgResult(g, cfg, duo, vals, w ? [w] : [], title, sub, banner, lines);
  mgClose(); mgFlyEnd();
  if (w) vfx('defi', w);
  render(); closeT();
}

// ---------------------------------------------------------------- le mini-jeu de fin de tour (Ultra), au rythme de Mario Party
// Quand tout le monde a joué son tour : un mini-jeu pour tous, en même temps, chacun sur son téléphone. 🥇 +3 · 🥈 +2 · 🥉 +1
// (à 2 joueurs, seul le 1er gagne ; à 3, les deux premiers). Les ex æquo prennent le même gain. La partie finit aussi sur un dernier mini-jeu.
const RM_PRIZE = [3, 2, 1], RM_MED = ['🥇', '🥈', '🥉'];
const rmPrizes = n => RM_PRIZE.slice(0, Math.max(1, Math.min(3, n - 1)));
const rmSub = n => rmPrizes(n).map((v, i) => `${RM_MED[i]} +${v}`).join(' · ');
async function roundMini(r, last) {
  if (!S || S.mode !== 'ultra' || S.players.length < 2) return;
  const T = window.MG && MG.nextRm; if (T) MG.nextRm = null;      // tests : forcer le jeu de fin de tour
  const st = S.stat || (S.stat = {}); st.rm = (st.rm || 0) + 1;
  await miniAll(T || null, 'fin', {r, last});
}

// ---------------------------------------------------------------- mini-jeu pour tous (le mini-jeu de fin de tour, ou l'ancien événement de manche, forcé par les tests)
async function miniAll(force, kind, o = {}) {
  const pool = MINI_IDS.filter(x => x !== 'chifoumi'), id = force || mgPickFresh(pool), g = MINI[id]; (S.miniHist || (S.miniHist = [])).push(id);
  S.lastMini = id;
  const fin = kind === 'fin', pl = S.players.slice(), title = fin ? (o.last ? 'Le dernier mini-jeu' : `Fin du tour ${o.r}`) : 'Tout le monde joue', sub = fin ? rmSub(pl.length) : '1er +5 · 2e +2';
  const vis = () => !auto && !behind();
  if (vis()) { await mgRoulette(id, title, sub, pool); await mgFly(id); }
  const list = pl.map(q => ({p: q, role: 'ready', bot: () => 1, ui: () => mgReady(g, pl, sub)}));
  await askMany(list, mgWaitHk(list, g, title, sub));
  const cfg = g.cfg ? g.cfg(pl) : {};                    // le tennis : en vrai match quand on est 2 (ou par matchs à deux)
  const vals = await mgPlay(g, id, cfg, pl, title, sub);
  const ks = vals.map(v => g.key(v, cfg)), lv = [...new Set(ks)].sort((a, b) => b - a);
  const medals = ks.map(k => lv.indexOf(k));
  if (fin) {                                              // classement « 1, 1, 3 » : les ex æquo prennent le même gain
    const rk = ks.map(k => ks.filter(x => x > k).length), pz = rmPrizes(pl.length), won = [], lines = [];
    pl.forEach((q, i) => { const v = pz[rk[i]] || 0; if (v) { gain(q, v, true); won.push([q, v, rk[i]]); } });
    won.sort((a, b) => a[2] - b[2]).forEach(([q, v, r]) => lines.push(`${rankBadge(r)} ${esc(q.n)} <b class="up">+${v}</b>`));
    const top = pl.filter((q, i) => rk[i] === 0);
    log(null, `${o.last ? 'Dernier mini-jeu' : `Fin du tour ${o.r}`} (${g.name}) : ${won.map(([q, v]) => `${q.n} +${v}`).join(', ')}.`);
    render();
    if (vis()) await mgResult(g, cfg, pl, vals, top, title, sub, `<b>${esc(top.map(q => q.n).join(' et '))} ${top.length > 1 ? 'gagnent' : 'gagne'} le tour !</b>`, lines, rk);
    mgClose(); mgFlyEnd(); render();
    return;
  }
  const first = pl.filter((q, i) => medals[i] === 0), second = first.length === 1 ? pl.filter((q, i) => medals[i] === 1) : [];
  const lines = [];
  for (const q of first) { gain(q, 5, true); lines.push(`${rankBadge(0)} ${esc(q.n)} <b class="up">+5</b>`); }
  for (const q of second) { gain(q, 2, true); lines.push(`${rankBadge(1)} ${esc(q.n)} <b class="up">+2</b>`); }
  log(null, `Mini-jeu pour tous (${g.name}) : ${first.map(q => q.n).join(' et ')} +5${second.length ? ', ' + second.map(q => q.n).join(' et ') + ' +2' : ''}.`);
  render();
  if (vis()) await mgResult(g, cfg, pl, vals, first, title, sub, `<b>${esc(first.map(q => q.n).join(' et '))} ${first.length > 1 ? 'gagnent' : 'gagne'} !</b>`, lines, medals);
  mgClose(); mgFlyEnd(); render();
}

// ---------------------------------------------------------------- événements de manche (au hasard, ~1 manche sur 4)
// Ils ne touchent qu'aux pintes, jamais aux déplacements : la partie dure toujours aussi longtemps.
const EVP = .3;
const GOLDT = ['rue', 'pinte', 'lieu', 'quiz', 'defi'];
// les cases qu'un joueur peut atteindre avec son lancer de cette manche (dé 6, Flo, Bexor, quad)
function reachSet(q) {
  const ks = q.mission === 'Quad' ? [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
    : [1, 2, 3, 4, 5, 6].map(k => fk(q, k)).map(k => q.mission === 'Bexor' ? Math.max(1, k - 1) : k);
  return new Set(ks.map(k => target(q, k)));
}
const goldRunners = () => S.players.filter(q => !q.rank && !q.hosp && !q.jail && !(q.skip > 0));
// la pinte en or : sur une case que le plus de joueurs possible peuvent atteindre d'un seul lancer
function goldCands() {
  const pl = goldRunners(); if (!pl.length) return [];
  const sets = pl.map(reachSet), score = [];
  for (let c = 1; c < LAST; c++) if (GOLDT.includes(C[c][0])) { const n = sets.filter(x => x.has(c)).length; if (n) score.push([c, n]); }
  const best = Math.max(0, ...score.map(x => x[1]));
  return score.filter(x => x[1] === best).map(x => x[0]);
}
// un défi gagné compte aussi pendant l'happy hour : le perdant paie sa mise, la banque double (ou triple)
function duelWin(l, bet, w) {
  const n = pay(l, bet, w), x = hhMul(w), b = n * (x - 1);
  if (b > 0) gain(w, b, true);
  return [n, n + b, x];
}
const EVTS = {
  happy: {ico: '🍻', name: 'Happy hour', d: 'Pendant cette manche, les pintes gagnées à la banque et aux défis comptent double (sauf l’arrivée).', chip: 'pintes ×2', w: 3},
  marche: {ico: '🛒', name: 'Marché du dimanche', d: 'Pendant cette manche, tout est à moitié prix au Spar et au Shopi.', chip: 'boutique −50 %', w: 2,
    ok: () => S.players.some(q => !q.rank && [9, 49].some(s => s - ord(q.pos) > 0 && s - ord(q.pos) <= 7))},
  patrouille: {ico: '🚓', name: 'Patrouille', d: 'Les flics tournent : pas de coup bas et pas de vol de mission pendant cette manche.', chip: 'ni vol ni coup bas', w: 2,
    ok: () => S.players.some(q => !q.rank && (q.mission || q.items.includes('coupbas')))},
  patron: {ico: '💸', name: 'Le patron régale', d: 'Le premier du classement offre 1 pinte à chacun des autres.', w: 2},
  tous: {ico: '🎮', name: 'Mini-jeu pour tous', d: 'Tout le monde joue en même temps : le 1er prend +5, le 2e +2.', w: 3, ok: () => false},   // remplacé par le mini-jeu de fin de tour (on peut encore le forcer en test)
  or: {ico: '⭐', name: 'Pinte en or', d: 'Une case brille pendant deux manches : le premier qui s’y arrête prend +8.', chip: '', w: 2, ok: () => goldCands().length > 0},
};
const mgPrice = it => S && S.ev === 'marche' ? Math.ceil(PRICE[it] / 2) : PRICE[it];
async function roundStart() {
  if (S.mode === 'classique') return;                // Classique : pas d'événements de manche, comme sur le plateau
  // la pinte en or brille deux manches : la deuxième, on la laisse en place (et pas d'autre événement)
  if (S.gold && S.ev === 'or' && S.round - S.gold.at === 1 && !(window.MG && MG.next)) {
    S.evAt = S.round;                                                // pas de nouvel événement juste après
    log(null, `Manche ${S.round} : la pinte en or brille encore sur la case ${S.gold.c} (${caseName(S.gold.c)}). Dernière manche pour la prendre !`);
    render(); if (!auto && !behind()) toast(`Pinte en or : dernière manche pour la case ${S.gold.c} !`, 2600);
    return;
  }
  if (S.ev || S.gold) { S.ev = null; S.gold = null; render(); }
  const T = window.MG && MG.next; if (T) MG.next = null;            // tests : forcer un duel ou un événement (les deux téléphones en même temps)
  if (T && T.a) return duelRun(P(T.a), P(T.b), T.bet || 3, T.id);
  let k;
  if (T && T.ev) k = T.ev;
  else {
    if (S.round < 2 || !S.players.some(q => !q.rank)) return;
    if (S.evAt && S.round - S.evAt < 2) return;                      // jamais deux manches de suite
    if (R() >= EVP) return;
    const pool = Object.keys(EVTS).filter(kk => !EVTS[kk].ok || EVTS[kk].ok());
    if (!pool.length) return;
    let x = R() * pool.reduce((a, kk) => a + EVTS[kk].w, 0); k = pool[pool.length - 1];
    for (const kk of pool) { x -= EVTS[kk].w; if (x < 0) { k = kk; break; } }
  }
  if (k === 'or' && !goldCands().length) k = 'happy';
  let d = EVTS[k].d;
  S.ev = k; S.evAt = S.round; S.stat.ev = (S.stat.ev || 0) + 1;
  if (k === 'or') {
    const cs = goldCands(), c = cs[Math.floor(R() * cs.length)]; S.gold = {c, at: S.round}; S.stat.gold = (S.stat.gold || 0) + 1;
    const can = goldRunners().filter(q => reachSet(q).has(c)).map(q => q.n);
    d = `Case ${c} (${caseName(c)}) : le premier qui s’y arrête prend +8. Elle brille pendant deux manches. À portée de dé pour ${can.length === goldRunners().length && can.length > 1 ? 'tout le monde' : can.join(', ')}.`;
  }
  const e = EVTS[k];
  log(null, `Manche ${S.round} : ${e.name} ! ${d}`);
  render();
  await evBanner(e, d);
  if (k === 'patron') {
    const lead = S.players.reduce((a, b) => hudScore(b) > hudScore(a) ? b : a);
    let n = 0; for (const q of S.players) if (q !== lead) n += pay(lead, 1, q);
    log(lead, `${lead.n}, premier du classement, régale : ${mgPl(n)} distribuée${n > 1 ? 's' : ''}.`); render();
    if (!auto && !behind()) { cutin(lead.n, 'LE PATRON RÉGALE', `1 pinte pour chacun`, 'gold', 1500); await sleep(1500); }
  }
  if (k === 'tous') await miniAll(T && T.id);
  render();
}
window.MG = {next: null, duel: (a, b, id, bet) => duelRun(P(a), P(b), bet || 3, id), all: id => miniAll(id), state: () => S};
async function goldHit(p) {
  S.gold = null; S.stat.goldHit = (S.stat.goldHit || 0) + 1; gain(p, 8, true); log(p, `${p.n} s’arrête sur la pinte en or : +8 pintes !`); render();
  if (!auto && !behind()) { cutin(p.n, 'PINTE EN OR !', '+8 pintes', 'gold', 1500); SND.fanfare(); await sleep(1300); }
}
async function evBanner(e, d) {
  if (auto || behind()) return;
  let el = $('evban'); if (!el) { el = document.createElement('div'); el.id = 'evban'; document.body.appendChild(el); }
  el.innerHTML = `<div class="eb"><span class="ei">${evIco(Object.keys(EVTS).find(k => EVTS[k] === e))}</span><small>Manche ${S.round} · événement</small><b>${esc(e.name)}</b><p>${esc(d)}</p></div>`;
  el.className = 'on'; SND.fanfare(); vib(60);
  await new Promise(r => { const tm = setTimeout(r, 2800); el.onclick = () => { clearTimeout(tm); r(); }; });
  el.className = 'out'; setTimeout(() => { if (el.className === 'out') el.className = ''; }, 420);
}
// la pastille de l'événement en cours (sous la course) + la pinte en or sur le plateau 3D
let evChipK = null, goldK;
function renderEv() {
  document.body.classList.toggle('many', !!S && S.players.length > 4);
  const isma = S && !S.over && hhOn() ? S.hh.n : '';
  const k = isma ? 'isma' : S && !S.over && S.ev && (EVTS[S.ev].chip !== undefined) ? S.ev : '';
  let ch = $('evchip');
  if (!ch && k) {
    ch = document.createElement('button'); ch.type = 'button'; ch.id = 'evchip'; document.body.appendChild(ch);
    ch.addEventListener('click', () => { if (S && hhOn()) toast(`Happy hour de ${S.hh.n} : jusqu’à son prochain tour, les pintes gagnées comptent double (triple pour lui).`, 3600); else if (S && S.ev) toast(EVTS[S.ev].name + ' : ' + (S.ev === 'or' && S.gold ? 'case ' + S.gold.c + ', +8 pour le premier qui s’y arrête' + (S.round > S.gold.at ? ' (dernière manche)' : ' (encore 2 manches)') : EVTS[S.ev].d), 3600); });
  }
  const key = k + isma + (S && S.gold ? ':' + S.gold.c + ':' + (S.round > S.gold.at) : '');
  if (ch && key !== evChipK) {
    evChipK = key; ch.hidden = !k;
    if (k === 'isma') ch.innerHTML = `${evIco('happy')}<b>Happy hour de ${esc(isma)}</b><em>×2 · ×${KP.isma} pour lui</em>`;
    else if (k) ch.innerHTML = `${evIco(k)}<b>${esc(EVTS[k].name)}</b><em>${esc(k === 'or' ? (S.gold ? 'case ' + S.gold.c + (S.round > S.gold.at ? ' · dernière manche' : ' · 2 manches') : 'prise !') : EVTS[k].chip)}</em>`;
  }
  const gc = S && !S.over && S.gold ? S.gold.c : null;
  if (gc !== goldK && typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.gold) { goldK = gc; B3.gold(gc); }
}
