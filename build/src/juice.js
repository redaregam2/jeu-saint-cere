// ================================================================ « jus » de jeu vidéo
// Sons et musique synthétisés en direct (aucun fichier), tableau des scores animé, course vers le Café Maury,
// cut-ins façon Persona sur les gros moments, dé qu'on secoue, cérémonie du podium, réactions (emojis) en ligne.

// ---------------------------------------------------------------- 1. les sons
const SND = (() => {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx = null, out, sfx, mus, rev, nbuf;
  let pref = {}; try { pref = JSON.parse(localStorage.getItem('jeuSCson') || '{}') || {}; } catch (e) { /* rien */ }
  const st = {sfx: pref.sfx !== false, mus: pref.mus !== false};
  let hushed = false;                                   // mode télé : le téléphone se tait (la télé fait le son), sans toucher aux réglages
  const save = () => { try { localStorage.setItem('jeuSCson', JSON.stringify(st)); } catch (e) { /* rien */ } };
  function impulse(sec, dec) {
    const n = Math.floor(ctx.sampleRate * sec), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, dec); }
    return b;
  }
  function ensure() {
    if (ctx || !AC || auto) return ctx;
    try { ctx = new AC({latencyHint: 'interactive'}); } catch (e) { try { ctx = new AC(); } catch (e2) { return null; } }
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 3.5; comp.attack.value = .004; comp.release.value = .2; comp.connect(ctx.destination);
    out = ctx.createGain(); out.gain.value = .9; out.connect(comp);
    sfx = ctx.createGain(); sfx.gain.value = st.sfx && !hushed ? 1 : 0; sfx.connect(out);
    mus = ctx.createGain(); mus.gain.value = st.mus && !hushed ? .3 : 0; mus.connect(out);
    rev = ctx.createConvolver(); rev.buffer = impulse(1.8, 3);
    const rg = ctx.createGain(); rg.gain.value = .25; rev.connect(rg); rg.connect(out);
    const n = ctx.sampleRate * 2; nbuf = ctx.createBuffer(1, n, ctx.sampleRate);
    const d = nbuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }
  const now = () => ctx.currentTime;
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);
  function env(t, a, d, v, dest, send) {
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(v, .0002), t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d);
    g.connect(dest); if (send) { const s = ctx.createGain(); s.gain.value = send; g.connect(s); s.connect(rev); }
    return g;
  }
  function osc(o) {
    const t = o.t != null ? o.t : now(), a = o.a != null ? o.a : .005, d = o.d != null ? o.d : .2;
    const g = env(t, a, d, o.v != null ? o.v : .2, o.dest || sfx, o.rev);
    const x = ctx.createOscillator(); x.type = o.type || 'sine'; x.frequency.setValueAtTime(o.f, t);
    if (o.f2) x.frequency.exponentialRampToValueAtTime(o.f2, t + a + d);
    if (o.det) x.detune.value = o.det;
    let node = x; if (o.lp) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; x.connect(f); node = f; }
    node.connect(g); x.start(t); x.stop(t + a + d + .05);
  }
  function nz(o) {
    const t = o.t != null ? o.t : now(), a = o.a != null ? o.a : .002, d = o.d != null ? o.d : .1;
    const g = env(t, a, d, o.v != null ? o.v : .2, o.dest || sfx, o.rev);
    const s = ctx.createBufferSource(); s.buffer = nbuf; s.playbackRate.value = o.rate || 1;
    const f = ctx.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + a + d); f.Q.value = o.q != null ? o.q : 1;
    s.connect(f); f.connect(g); s.start(t, Math.random() * 1.4); s.stop(t + a + d + .05);
  }
  function bell(o) {                                // cloche / verre (synthèse FM)
    const t = o.t != null ? o.t : now(), d = o.d != null ? o.d : .8;
    const g = env(t, .003, d, o.v != null ? o.v : .12, o.dest || sfx, o.rev);
    const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain();
    c.frequency.value = o.f; m.frequency.value = o.f * (o.ratio || 3.5);
    mg.gain.setValueAtTime(o.f * (o.idx || 2), t); mg.gain.exponentialRampToValueAtTime(1, t + d);
    m.connect(mg); mg.connect(c.frequency); c.connect(g); c.start(t); m.start(t); c.stop(t + d + .05); m.stop(t + d + .05);
  }
  function brass(m, t, d, v) {                      // cuivre de fanfare
    const g = env(t, .02, d, v, sfx, .35);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(500, t);
    f.frequency.linearRampToValueAtTime(2800, t + .06); f.frequency.exponentialRampToValueAtTime(900, t + d); f.connect(g);
    for (const det of [-7, 7]) { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = midi(m); o.detune.value = det; o.connect(f); o.start(t); o.stop(t + d + .05); }
  }
  function crowd(t, dur, v) {                       // acclamations : bruit filtré qui « palpite »
    const s = ctx.createBufferSource(); s.buffer = nbuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = .6;
    const am = ctx.createGain(); am.gain.value = .6; const lfo = ctx.createOscillator(); lfo.frequency.value = 7; const lg = ctx.createGain(); lg.gain.value = .4;
    lfo.connect(lg); lg.connect(am.gain);
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .25); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(am); am.connect(g); g.connect(sfx);
    const sd = ctx.createGain(); sd.gain.value = .4; g.connect(sd); sd.connect(rev);
    s.start(t); lfo.start(t); s.stop(t + dur + .1); lfo.stop(t + dur + .1);
  }
  const ok = () => ensure() && st.sfx && ctx.state === 'running';
  const play = fn => (...a) => { if (!ok()) return; try { fn(...a); } catch (e) { /* jamais bloquant */ } };
  const fanfare = t => {
    let x = t; [[67, .12], [67, .12], [67, .12], [72, .5]].forEach(([m, d]) => { brass(m, x, d + .06, .06); x += d; });
    [72, 76, 79].forEach(m => brass(m, x, 1, .04));
  };
  let shakeIv = 0;
  const S = {
    click: play(() => osc({type: 'triangle', f: 1350, f2: 720, d: .045, v: .07})),
    pop: play(() => osc({f: 480, f2: 1350, d: .07, v: .13})),
    select: play(n => {
      const m = {Reda: [72, 76, 79, 84], 'Lucas V.': [67, 74, 79, 86], Quentin: [76, 74, 76, 79, 83], Nathan: [79, 83, 86, 91], Flo: [74, 78, 81, 86], Paul: [65, 69, 72, 77], Momo: [71, 74, 78, 83], 'Lucas M.': [62, 69, 74, 81], Lilian: [76, 79, 83, 88], Kilian: [69, 73, 76, 81], Isma: [77, 81, 84, 89]}[n] || [72, 79];
      m.forEach((x, i) => bell({f: midi(x), t: now() + i * .07, d: .55, v: .09, ratio: 2, idx: 1.2, rev: .4}));
      if (n === 'Reda') bell({f: midi(96), t: now() + .32, d: .6, v: .06, ratio: 2.5, idx: 1});
    }),
    hop: play(i => {                                 // chaque case sonne un cran plus haut (comme un compteur)
      const sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26], f = midi(67 + sc[Math.min(i, sc.length - 1)]);
      osc({f, d: .17, v: .13, rev: .15}); osc({f: f * 4, d: .04, v: .03}); nz({f: 2300, q: 2, d: .025, v: .1});
    }),
    land: play(() => { osc({f: 120, f2: 52, d: .28, v: .34}); nz({type: 'lowpass', f: 520, d: .13, v: .24}); }),
    whoosh: play(() => nz({f: 380, f2: 3200, q: .9, a: .08, d: .3, v: .18})),
    rocket: play(() => { osc({type: 'sine', f: 520, f2: 1900, a: .05, d: .62, v: .035, rev: .3}); nz({type: 'highpass', f: 2500, a: .1, d: .55, v: .035}); }),
    boomFw: play(() => {                             // explosion du feu d'artifice : coup sourd + crépitement
      osc({f: 95, f2: 38, d: .5, v: .28}); nz({type: 'lowpass', f: 700, d: .35, v: .22, rev: .5});
      for (let k = 0; k < 9; k++) nz({type: 'highpass', f: 3000 + Math.random() * 3000, a: .002, d: .03, v: .05 + Math.random() * .04, t: now() + .18 + k * .05 + Math.random() * .04});
    }),
    shutter: play(() => { nz({type: 'highpass', f: 2200, a: .001, d: .04, v: .2}); nz({type: 'bandpass', f: 1400, q: 2, a: .001, d: .05, v: .16, t: now() + .09}); osc({type: 'square', f: 2400, d: .02, v: .02, t: now() + .01}); }),
    page: play((v = 1) => {                          // une page de papier qu'on tourne : froissement qui balaie + petit claquement
      nz({f: 900, f2: 5200, q: .6, a: .09, d: .32, v: .13 * v, rate: .7});
      nz({type: 'highpass', f: 3800, a: .02, d: .18, v: .05 * v, t: now() + .06});
      nz({f: 1700, f2: 700, q: 1.4, a: .005, d: .07, v: .09 * v, t: now() + .38});
    }),
    shakeStart: () => {
      if (!ok() || shakeIv) return;
      shakeIv = setInterval(() => { if (!ok()) return; for (let i = 0; i < 2; i++) nz({type: 'bandpass', f: 2200 + Math.random() * 2400, q: 2.5, t: now() + Math.random() * .03, d: .025, v: .06 + Math.random() * .08}); osc({f: 180 + Math.random() * 90, d: .03, v: .05}); }, 52);
    },
    shakeStop: () => { clearInterval(shakeIv); shakeIv = 0; },
    diceHit: play((s = 1) => { nz({type: 'highpass', f: 1800, d: .05, v: .3 * s}); osc({f: 175, f2: 92, d: .08, v: .28 * s}); nz({f: 3600, q: 3, d: .02, v: .16 * s, t: now() + .018}); }),
    coinSpin: play(() => { for (let i = 0; i < 10; i++) bell({f: 2300 + i * 70, t: now() + i * .085, d: .12, v: .03, ratio: 1.41, idx: 1.4}); }),
    coinLand: play(full => {
      bell({f: 1900, d: .9, v: .11, ratio: 1.41, idx: 2.5, rev: .3}); nz({type: 'highpass', f: 3000, d: .04, v: .18});
      (full ? [76, 83] : [71, 64]).forEach((m, i) => osc({type: 'triangle', f: midi(m), t: now() + .12 + i * .1, d: .22, v: .08, rev: .3}));
    }),
    cubes: play(n => {                               // les cubes tintent en arrivant sur le plateau perso
      const k = Math.min(8, Math.abs(n)), t0 = now() + .55;
      for (let i = 0; i < k; i++) { const t = t0 + i * .06; osc({f: 2500 + Math.random() * 1900, t, d: .12, v: .065}); osc({f: 5200 + Math.random() * 1600, t, d: .05, v: .025}); }
      if (n >= 5) [84, 88, 91, 96].forEach((m, i) => bell({f: midi(m), t: t0 + k * .06 + i * .05, d: .7, v: .07, ratio: 2, idx: 1, rev: .45}));
    }),
    lose: play(n => {
      osc({type: 'triangle', f: 520, f2: 330, d: .22, v: .11, lp: 2000});
      if (n <= -3) osc({type: 'triangle', f: 330, f2: 196, t: now() + .22, d: .42, v: .11, lp: 1500});
    }),
    card: play(() => { nz({f: 600, f2: 4200, q: .8, a: .05, d: .24, v: .15}); nz({type: 'highpass', f: 4200, d: .03, v: .1, t: now() + .27}); }),
    stamp: play(() => { osc({f: 150, f2: 58, d: .22, v: .38}); nz({type: 'lowpass', f: 900, d: .08, v: .32}); }),
    quizOk: play(() => [72, 76, 79, 84].forEach((m, i) => { osc({type: 'square', f: midi(m), t: now() + i * .075, d: .17, v: .035, lp: 3000}); osc({type: 'triangle', f: midi(m + 12), t: now() + i * .075, d: .28, v: .05, rev: .3}); })),
    quizKo: play(() => { osc({type: 'sawtooth', f: 120, d: .42, v: .08, lp: 900}); osc({type: 'sawtooth', f: 113, d: .42, v: .08, lp: 900}); }),
    siren: play(kind => {                            // le « pin-pon » français
      const [hi, lo] = kind === 'jail' ? [587, 440] : [580, 435];
      for (let i = 0; i < 6; i++) { const t = now() + .3 + i * .42, f = i % 2 ? lo : hi; osc({type: 'square', f, t, a: .02, d: .38, v: .035, lp: 1700}); osc({type: 'triangle', f, t, a: .02, d: .38, v: .06}); }
    }),
    boom: play(() => { osc({f: 72, f2: 34, d: .6, v: .48}); nz({type: 'lowpass', f: 300, d: .42, v: .38}); }),
    party: play(rank => {
      const t = now();
      osc({type: 'sawtooth', f: 320, f2: 680, t: t + .1, a: .05, d: .5, v: .05, lp: 2400});
      crowd(t + .15, rank === 1 ? 2.6 : 1.7, rank === 1 ? .22 : .13);
      for (let i = 0; i < (rank === 1 ? 7 : 3); i++) nz({type: 'highpass', f: 1300, t: t + .2 + Math.random() * .9, d: .06, v: .28});
      if (rank === 1) fanfare(t + .35);
    }),
    fanfare: play(() => fanfare(now() + .05)),
    turn: play(() => { nz({f: 300, f2: 2600, q: .7, a: .1, d: .25, v: .12}); [79, 86].forEach((m, i) => bell({f: midi(m), t: now() + .18 + i * .1, d: .6, v: .06, ratio: 2, idx: 1, rev: .5})); }),
    maurice: play(() => { for (let i = 0; i < 14; i++) nz({type: 'highpass', f: 3000 + Math.random() * 3000, t: now() + Math.random() * .6, d: .02, v: .07 + Math.random() * .09}); osc({type: 'triangle', f: 300, f2: 920, d: .25, v: .08}); }),
    steal: play(() => [79, 75, 72, 67].forEach((m, i) => osc({type: 'triangle', f: midi(m), t: now() + i * .09, d: .12, v: .09}))),
    buy: play(() => { bell({f: midi(96), d: .5, v: .08, ratio: 2.5, idx: 1}); bell({f: midi(100), t: now() + .09, d: .7, v: .08, ratio: 2.5, idx: 1, rev: .3}); nz({type: 'lowpass', f: 700, t: now() + .2, d: .18, v: .18}); }),
    bar: play(() => { osc({f: 3300, d: .25, v: .055}); osc({f: 4150, d: .22, v: .045}); nz({type: 'highpass', f: 5000, t: now() + .12, a: .01, d: .3, v: .12}); }),
    defi: play(() => [0, .16].forEach(dt => { osc({f: 125, f2: 55, t: now() + dt, d: .3, v: .38}); nz({type: 'lowpass', f: 1200, t: now() + dt, d: .07, v: .22}); })),
    drumroll: play(dur => { const t0 = now(), n = Math.floor(dur * 28); for (let i = 0; i < n; i++) nz({f: 1800, q: .7, t: t0 + i / 28 + Math.random() * .004, d: .05, v: .04 + .11 * i / n}); }),
    crash: play(() => { nz({type: 'highpass', f: 3500, a: .002, d: 1.6, v: .26, rev: .5}); osc({f: 92, f2: 45, d: .4, v: .28}); }),
    dun: play(() => [0, .3, .6].forEach((dt, i) => brass([55, 54, 50][i], now() + dt, i === 2 ? 1 : .25, .06))),
    tick: play(() => osc({type: 'square', f: 1800, d: .02, v: .02, lp: 4000})),
    banda: play((n = 0) => {                         // les 4 instruments de la banda : trompette, grosse caisse, tuba, cymbales
      const t = now();
      if (n === 0) brass(74, t, .26, .07);
      else if (n === 1) { osc({f: 120, f2: 42, d: .32, v: .5}); nz({type: 'lowpass', f: 900, d: .12, v: .3}); }
      else if (n === 2) brass(41, t, .34, .1);
      else { nz({type: 'highpass', f: 5200, a: .002, d: .55, v: .17, rev: .3}); nz({type: 'bandpass', f: 8500, q: .7, d: .35, v: .08}); }
    }),
    // ---- les bruitages des mini-jeux des lieux
    whistle: play((long = 1) => {                    // le sifflet du maître-nageur (roulement de la bille)
      const t0 = now(), n = Math.round(10 * long);
      for (let i = 0; i < n; i++) osc({type: 'sine', f: i % 2 ? 3150 : 2860, t: t0 + i * .032, a: .004, d: .045, v: .07});
      osc({type: 'sine', f: 3000, t: t0, a: .01, d: .05 + n * .032, v: .05, rev: .2});
    }),
    splash: play((s = 1) => { nz({type: 'lowpass', f: 2400, f2: 260, a: .01, d: .55 * s, v: .34 * s, rev: .25}); nz({type: 'highpass', f: 3800, a: .004, d: .32 * s, v: .16 * s}); osc({f: 190, f2: 60, d: .18, v: .2 * s}); }),
    stroke: play(() => nz({type: 'bandpass', f: 900, f2: 500, q: 1.4, a: .03, d: .16, v: .07})),
    tok: play((s = 1) => { osc({type: 'triangle', f: 980, f2: 420, d: .06, v: .2 * s}); nz({f: 2600, q: 2, a: .001, d: .035, v: .2 * s}); }),
    bounce: play(() => osc({f: 260, f2: 140, d: .07, v: .14})),
    swish: play(() => { nz({type: 'highpass', f: 5200, f2: 1900, a: .02, d: .24, v: .14}); nz({f: 1300, q: 1.2, a: .01, d: .12, v: .06}); }),
    boing: play(() => { osc({type: 'triangle', f: 330, f2: 190, d: .32, v: .16}); bell({f: 700, d: .35, v: .05, ratio: 1.3, idx: 3}); }),
    thump: play(() => { osc({f: 110, f2: 48, d: .2, v: .34}); nz({type: 'lowpass', f: 700, d: .07, v: .2}); }),
    cheer: play((d = 1.6, v = .22) => crowd(now(), d, v)),
    ooh: play(() => { const t = now(); for (const f of [330, 392, 466]) osc({type: 'sawtooth', f, f2: f * .8, t, a: .12, d: .55, v: .018, lp: 1100, rev: .3}); }),
    ding: play((k = 0) => { bell({f: midi(84 + k), d: .45, v: .07, ratio: 2, idx: 1.2}); bell({f: midi(91 + k), t: now() + .06, d: .5, v: .05, ratio: 2, idx: 1, rev: .25}); }),
    buzz: play(() => { osc({type: 'square', f: 150, d: .26, v: .06, lp: 1400}); osc({type: 'square', f: 142, d: .26, v: .06, lp: 1400}); }),
    kick: play(() => { osc({f: 140, f2: 55, d: .14, v: .38}); nz({type: 'lowpass', f: 1600, d: .05, v: .3}); }),
    scale: play(() => { nz({type: 'lowpass', f: 600, d: .09, v: .22}); bell({f: 1900, t: now() + .03, d: .22, v: .025, ratio: 1.6, idx: 1}); }),
    chalk: play(() => nz({type: 'bandpass', f: 3400, q: 3, a: .005, d: .09, v: .05})),
  };

  // ---------------------------------------------------------------- 2. la musique : valse musette de jour, jazz-valse la nuit
  const MEL = [[76, 0, 0, 72, 76, 81], [80, 81, 83, 81, 80, 76], [77, 0, 0, 74, 77, 81], [79, 77, 76, 74, 72, 74],
    [76, 0, 0, 71, 74, 80], [80, 0, 0, 77, 76, 74], [72, 0, 74, 72, 71, 69], [69, 0, 0, 0, 0, 0],
    [81, 0, 0, 76, 81, 84], [79, 0, 0, 76, 73, 76], [77, 0, 0, 81, 77, 74], [76, 74, 72, 74, 76, 77],
    [76, 0, 0, 72, 69, 72], [71, 0, 0, 74, 80, 83], [81, 0, 0, 0, 0, 0], [76, 77, 76, 74, 71, 68]];
  const CH = ['Am', 'Am', 'Dm', 'Dm', 'E7', 'E7', 'Am', 'Am', 'Am', 'A7', 'Dm', 'Dm', 'Am', 'E7', 'Am', 'E7'];
  const VOX = {day: {Am: [57, 60, 64], Dm: [57, 62, 65], E7: [56, 59, 62, 64], A7: [57, 61, 64, 67]},
    night: {Am: [55, 57, 60, 64], Dm: [57, 60, 62, 65], E7: [56, 59, 62, 65], A7: [55, 57, 61, 64]}};
  const BASS = {Am: [45, 40], Dm: [38, 45], E7: [40, 47], A7: [45, 40]};
  function sustain(t, d, v, dest, a = .02, r = .08) {
    const g = ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a);
    g.gain.setValueAtTime(v, t + Math.max(a, d - r)); g.gain.exponentialRampToValueAtTime(.0001, t + d + r); g.connect(dest); return g;
  }
  function accordion(m, t, d, v) {
    const g = sustain(t, d, v, mus);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2300; f.Q.value = 1.2; f.connect(g);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.6; const lg = ctx.createGain(); lg.gain.value = 5; lfo.connect(lg);
    for (const [type, mul, det, vol] of [['sawtooth', 1, -9, .5], ['sawtooth', 1, 9, .5], ['square', .5, 0, .22]]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = midi(m) * mul; o.detune.value = det; lg.connect(o.detune);
      og.gain.value = vol; o.connect(og); og.connect(f); o.start(t); o.stop(t + d + .15);
    }
    lfo.start(t); lfo.stop(t + d + .15);
  }
  function keys(m, t, d, v) {                         // piano électrique
    const g = sustain(t, d, v, mus, .006, .35);
    const s = ctx.createGain(); s.gain.value = .3; g.connect(s); s.connect(rev);
    const c = ctx.createOscillator(), mo = ctx.createOscillator(), mg = ctx.createGain();
    c.frequency.value = midi(m); mo.frequency.value = midi(m) * 2; mg.gain.setValueAtTime(midi(m) * 1.2, t); mg.gain.exponentialRampToValueAtTime(midi(m) * .15, t + .4);
    mo.connect(mg); mg.connect(c.frequency); c.connect(g); c.start(t); mo.start(t); c.stop(t + d + .4); mo.stop(t + d + .4);
  }
  function bassNote(m, t, d, v) {
    const g = sustain(t, d, v, mus, .005, .12);
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = midi(m); o.connect(g); o.start(t); o.stop(t + d + .15);
  }
  function brush(t, v) { nz({type: 'bandpass', f: 5200, q: .5, t, a: .01, d: .1, v, dest: mus}); }
  let mOn = false, mTimer = 0, mNext = 0, mStep = 0, mood = 0, barNight = false, mVol = 1;
  function sched() {
    if (!mOn || !ctx || ctx.state !== 'running') return;
    while (mNext < now() + .3) {
      const e = mStep % 6, bar = Math.floor(mStep / 6) % 16, t = mNext;
      if (e === 0) barNight = mood > .55;
      const night = barNight, bpm = night ? 108 : 150, eighth = 60 / bpm / 2;
      const note = MEL[bar][e];
      if (note) {
        let len = 1; while (e + len < 6 && MEL[bar][e + len] === 0) len++;
        if (night) keys(note - 12, t, len * eighth, .05 * mVol); else accordion(note, t, len * eighth * .95, .04 * mVol);
      }
      const ch = CH[bar];
      if (e === 0) bassNote(BASS[ch][Math.floor(mStep / 6) % 2], t, eighth * 1.7, (night ? .16 : .13) * mVol);
      if (e === 2 || e === 4) (night ? VOX.night : VOX.day)[ch].forEach(m => night ? keys(m - 12, t, eighth * 1.5, .018 * mVol) : accordion(m - 12, t, eighth * .7, .012 * mVol));
      if (night && e % 2 === 0) brush(t, (e === 0 ? .05 : .032) * mVol);
      mNext += eighth * (night ? (e % 2 === 0 ? 1.18 : .82) : 1);
      mStep++;
    }
  }
  // ---------------------------------------------------------------- 2 bis. les vraies musiques (libres de droit) : un thème de jour, un thème de nuit, en fondu
  // si les fichiers ne se chargent pas, on retombe sur la petite musique jouée par le navigateur (ci-dessus)
  const TRACKS = window.MUSIC || {jour: [], nuit: []};
  let useFiles = !!(TRACKS.jour.length && TRACKS.nuit.length), slotNow = null, mWatch = 0;
  const slots = {};
  function slot(k) {
    if (slots[k]) return slots[k];
    const list = TRACKS[k], el = new Audio(); let i = Math.floor(Math.random() * list.length);
    el.preload = 'auto'; el.setAttribute('playsinline', ''); el.loop = list.length === 1; el.src = list[i];
    el.addEventListener('ended', () => { i = (i + 1) % list.length; el.src = list[i]; if (slotNow === k && mOn) el.play().catch(() => {}); });
    el.addEventListener('error', () => { if (!useFiles) return; useFiles = false; for (const x of Object.values(slots)) x.el.pause(); if (mOn) { mOn = false; mStart(); } });
    const g = ctx.createGain(); g.gain.value = 0;
    try { ctx.createMediaElementSource(el).connect(g); } catch (e) { useFiles = false; }
    g.connect(mus);
    return slots[k] = {el, g};
  }
  function fade(x, v, sec) { const t = now(); x.g.gain.cancelScheduledValues(t); x.g.gain.setValueAtTime(x.g.gain.value, t); x.g.gain.linearRampToValueAtTime(v, t + sec); }
  function pickSlot() {                                 // la nuit tombe (ou se lève) : fondu de 4 s, avec une marge pour ne pas faire le yoyo
    if (!mOn || !useFiles) return;
    const want = slotNow === 'nuit' ? (mood > .45 ? 'nuit' : 'jour') : (mood > .58 ? 'nuit' : 'jour');
    if (want === slotNow) return;
    const first = !slotNow; slotNow = want;
    for (const [k, x] of Object.entries(slots)) if (k !== want) { fade(x, 0, first ? .3 : 4); setTimeout(() => { if (slotNow !== k) x.el.pause(); }, first ? 400 : 4200); }
    const x = slot(want); x.el.play().catch(() => {}); fade(x, .95, first ? 1.5 : 4);
  }
  function mStart() {
    if (!ensure() || mOn || !st.mus || hushed) return; mOn = true;
    if (useFiles) {
      // iPhone : chaque lecteur doit démarrer une première fois pendant un geste ; on lance les deux, le thème inutile repart aussitôt en pause
      for (const k of ['jour', 'nuit']) { const x = slot(k); const pr = x.el.play(); if (pr) pr.then(() => { if (slotNow !== k) x.el.pause(); }).catch(() => {}); }
      slotNow = null; pickSlot(); clearInterval(mWatch); mWatch = setInterval(pickSlot, 1000); return;
    }
    mNext = now() + .2; mStep = 0; mTimer = setInterval(sched, 60);
  }
  function mStop() {
    mOn = false; clearInterval(mTimer); clearInterval(mWatch);
    for (const x of Object.values(slots)) { fade(x, 0, .4); setTimeout(() => { if (!mOn) x.el.pause(); }, 450); }
    slotNow = null;
  }
  S.music = on => on ? mStart() : mStop();
  S.hush = on => { on = !!on; if (on === hushed) return; hushed = on; if (sfx) sfx.gain.value = st.sfx && !hushed ? 1 : 0; if (mus) mus.gain.value = st.mus && !hushed ? .3 : 0; if (hushed) mStop(); else if (st.mus && ctx && ctx.state === 'running') mStart(); };
  S.hushed = () => hushed;
  S.mInfo = () => ({files: useFiles, on: mOn, slot: slotNow, mood, playing: Object.fromEntries(Object.entries(slots).map(([k, x]) => [k, !x.el.paused && +x.g.gain.value.toFixed(2)]))});   // tests
  S.mood = n => { mood = n; };
  S.duck = (v, sec) => { if (!ctx || !mus) return; const t = now(); mus.gain.cancelScheduledValues(t); mus.gain.setTargetAtTime(st.mus && !hushed ? .3 * v : 0, t, .15); if (sec) mus.gain.setTargetAtTime(st.mus && !hushed ? .3 : 0, t + sec, .5); };
  // ---------------------------------------------------------------- réglages, déblocage (les navigateurs exigent un geste)
  // Téléphones : seul un vrai geste (doigt levé, clic) a le droit d'allumer le son, pas le simple contact.
  // iPhone : sans ça, le bouton « silencieux » coupe tout ; on passe la page en mode « lecture » comme un lecteur audio.
  let silent = null;
  function iosPlayback() {
    try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { /* rien */ }
    if (navigator.audioSession || silent || !/iP(hone|ad|od)|Macintosh.*Mobile/.test(navigator.userAgent + (navigator.maxTouchPoints > 1 ? ' Mobile' : ''))) return;
    // anciens iPhone : un son muet en boucle fait le même effet
    const n = 4410, b = new DataView(new ArrayBuffer(44 + n * 2)), w = (o, t) => [...t].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0)));
    w(0, 'RIFF'); b.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
    b.setUint32(24, 44100, true); b.setUint32(28, 88200, true); b.setUint16(32, 2, true); b.setUint16(34, 16, true); w(36, 'data'); b.setUint32(40, n * 2, true);
    silent = new Audio(URL.createObjectURL(new Blob([b.buffer], {type: 'audio/wav'})));
    silent.loop = true; silent.setAttribute('playsinline', ''); silent.setAttribute('x-webkit-airplay', 'deny'); silent.preload = 'auto';
    silent.play().catch(() => { silent = null; });
  }
  S.unlock = () => {
    if (!ensure()) return;
    iosPlayback();
    if (ctx.state !== 'running') {
      // un petit son vide dans le geste lui-même : c'est ce qui débloque les vieux Safari
      try { const b = ctx.createBufferSource(); b.buffer = ctx.createBuffer(1, 1, 22050); b.connect(ctx.destination); b.start(0); } catch (e) { /* rien */ }
      ctx.resume().then(() => { if (st.mus) mStart(); }).catch(() => {});
    } else if (st.mus) mStart();
  };
  S.state = () => ctx ? ctx.state : 'none';
  S.toggle = kind => {
    st[kind] = !st[kind]; save(); ensure();
    if (kind === 'sfx' && sfx) sfx.gain.value = st.sfx && !hushed ? 1 : 0;
    if (kind === 'mus') { if (mus) mus.gain.value = st.mus && !hushed ? .3 : 0; if (st.mus) mStart(); else mStop(); }
    return st[kind];
  };
  S.st = st;
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { ctx.suspend(); if (silent) silent.pause(); for (const x of Object.values(slots)) x.el.pause(); }
    else { ctx.resume().catch(() => {}); if (silent) silent.play().catch(() => {}); if (mOn && slotNow && slots[slotNow]) slots[slotNow].el.play().catch(() => {}); }
  });
  return S;
})();
window.SND = SND;
const vib = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* rien */ } };
['pointerdown', 'pointerup', 'touchend', 'mouseup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, () => SND.unlock(), {capture: true, passive: true}));
document.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.classList.contains('dicebtn') && !b.closest('#pick')) SND.click(); }, true);
function soundLabels() {
  for (const [id, k, on, off] of [['sndBtn', 'sfx', 'Sons : oui', 'Sons : non'], ['musBtn', 'mus', 'Musique : oui', 'Musique : non'], ['sndBtn2', 'sfx', 'Sons : oui', 'Sons : non'], ['musBtn2', 'mus', 'Musique : oui', 'Musique : non']]) {
    const b = $(id); if (!b) continue; b.textContent = SND.st[k] ? on : off; b.classList.toggle('off', !SND.st[k]);
  }
}
for (const [id, k] of [['sndBtn', 'sfx'], ['musBtn', 'mus'], ['sndBtn2', 'sfx'], ['musBtn2', 'mus']]) { const b = $(id); if (b) b.addEventListener('click', () => { SND.toggle(k); soundLabels(); }); }
soundLabels();

// ---------------------------------------------------------------- 3. tableau des scores façon Mario Party + course vers le Café Maury
const ORDX = {60: 9.5, 61: 50.5, 62: 40.6, 63: 40.3};
const ICO = {
  mission: '<svg viewBox="0 0 24 24"><path d="M4 8l8-4 8 4v8l-8 4-8-4z" fill="currentColor"/><path d="M4 8l8 4 8-4M12 12v8" stroke="#0005" stroke-width="1.6" fill="none"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="currentColor"/></svg>',
  card: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="13" height="18" rx="2.5" fill="currentColor"/><rect x="8" y="6" width="7" height="5" rx="1" fill="#0004"/></svg>',
  crown: '<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#ffd34a" stroke="#7a4c00" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  cross: '<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#fff"/></svg>',
  cuffs: '<svg viewBox="0 0 24 24"><circle cx="7" cy="14" r="4.5" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="17" cy="14" r="4.5" fill="none" stroke="#fff" stroke-width="2.6"/><path d="M10 9h4" stroke="#fff" stroke-width="2.6"/></svg>',
  zz: '<svg viewBox="0 0 24 24"><path d="M5 6h7l-7 8h7M13 12h6l-6 7h6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>',
};
const hudShown = {};
function hudScore(p) { return p.pintes + K.scale[Math.min(4, p.bars.length)]; }
function countTo(el, from, to) {                     // compteur qui défile comme une machine à sous
  const t0 = performance.now(), dur = Math.min(900, 280 + Math.abs(to - from) * 45);
  cancelAnimationFrame(el._raf);
  const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(from + (to - from) * e); if (k < 1) el._raf = requestAnimationFrame(step); };
  el._raf = requestAnimationFrame(step);
}
function renderHud() {
  const h = $('hud'), tp = $('turnpill'), race = $('race'); if (!h) return;
  document.body.classList.toggle('ingame', !!S && !S.over);
  if (!S) { h.innerHTML = ''; h.dataset.k = ''; tp.innerHTML = ''; if (race) race.hidden = true; return; }
  const key = S.players.map(p => p.n).join();
  if (h.dataset.k !== key) {
    h.dataset.k = key; for (const k in hudShown) delete hudShown[k];
    h.innerHTML = S.players.map(p => `<button type="button" class="pcard" data-n="${p.n}" style="--pc:${PERSO[p.n].c}">
      <span class="av">${faceHTML(p.n)}<i class="rk"></i><i class="crown">${ICO.crown}</i><i class="state"></i></span>
      <span class="info"><span class="nm">${esc(p.n)}</span><span class="pint"><i class="cube"></i><b class="num">${p.pintes}</b><em class="delta"></em></span>
      <span class="icons"><span class="sbs">${'<i></i>'.repeat(4)}</span><i class="ic mis">${ICO.mission}</i><i class="ic mau">${ICO.flame}</i><i class="ic itm">${ICO.card}<b></b></i></span></span>
      <span class="emo"></span></button>`).join('');
    h.querySelectorAll('.pcard').forEach(b => { b.onclick = () => { S.open[b.dataset.n] = true; renderMats(); openDrawer('joueurs'); }; });
  }
  // rangs : pintes + valeur du Barathon (ce que tout le monde voit sur la table)
  const sc = S.players.map(p => [p.n, hudScore(p)]).sort((a, b) => b[1] - a[1]);
  const rankOf = n => 1 + sc.findIndex(x => x[1] === sc.find(y => y[0] === n)[1]);
  const top = sc[0][1], lead = sc.filter(x => x[1] === top).length === 1 ? sc[0][0] : null;
  S.players.forEach((p, i) => {
    const el = h.querySelector(`.pcard[data-n="${p.n}"]`); if (!el) return;
    const now = i === S.cur && !S.over;
    el.classList.toggle('now', now); el.classList.toggle('done', !!p.rank); el.classList.toggle('lead', lead === p.n);
    el.classList.toggle('hosp', !!p.hosp); el.classList.toggle('jail', !!p.jail);
    el.querySelector('.rk').textContent = p.rank ? p.rank + (p.rank === 1 ? 'er' : 'e') : rankOf(p.n);
    el.querySelector('.rk').className = 'rk r' + (p.rank ? 'f' : rankOf(p.n));
    el.querySelector('.state').innerHTML = p.hosp ? ICO.cross : p.jail ? ICO.cuffs : p.skip ? ICO.zz : '';
    el.querySelectorAll('.sbs i').forEach((x, k) => x.classList.toggle('on', k < p.bars.length));
    el.querySelector('.mis').classList.toggle('on', !!p.mission);
    el.querySelector('.mau').classList.toggle('on', !!p.maurice);
    const it = el.querySelector('.itm'), nIt = p.items.length; it.classList.toggle('on', nIt > 0); it.querySelector('b').textContent = nIt || '';
    const num = el.querySelector('.num'), was = hudShown[p.n];
    if (was === undefined || behind()) { num.textContent = p.pintes; }
    else if (was !== p.pintes) {
      countTo(num, was, p.pintes);
      const d = p.pintes - was, dl = el.querySelector('.delta');
      dl.textContent = (d > 0 ? '+' : '') + d; dl.className = 'delta ' + (d > 0 ? 'up' : 'down');
      void dl.offsetWidth; dl.classList.add('go');
      el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
    }
    hudShown[p.n] = p.pintes;
    el.setAttribute('aria-label', `${p.n} : ${p.pintes} pintes, ${rankOf(p.n)}e`);
  });
  // la course
  if (race) {
    race.hidden = false;
    if (!race.dataset.k || race.dataset.k !== key) {
      race.dataset.k = key;
      const mk = (c, cls, t) => `<i class="mk ${cls}" style="left:${(c / 59 * 100).toFixed(2)}%" title="${t}"></i>`;
      race.innerHTML = `<div class="trk"><span class="lbl a">Collège</span><span class="lbl b">Chez Maury</span>
        ${mk(9, 'beer', 'Saro’s')}${mk(37, 'beer', 'Dyonisos')}${mk(50, 'beer', 'O’sam')}${mk(9, 'shop', 'Spar')}${mk(49, 'shop', 'Shopi')}${mk(28, 'mis', 'Mission')}${mk(35, 'mis', 'Mission')}${mk(47, 'mis', 'Mission')}
        <i class="fin"></i>${S.players.map(p => `<span class="rp" data-n="${p.n}" style="--pc:${PERSO[p.n].c}">${faceHTML(p.n)}</span>`).join('')}</div>`;
    }
    const pos = S.players.map(p => [p, p.rank ? 59 : (ORDX[p.pos] != null ? ORDX[p.pos] : p.pos)]);
    pos.forEach(([p, x]) => {
      const el = race.querySelector(`.rp[data-n="${p.n}"]`); if (!el) return;
      const close = pos.filter(([q, y]) => q !== p && Math.abs(y - x) < 2.2 && S.players.indexOf(q) < S.players.indexOf(p)).length;
      el.style.left = (x / 59 * 100).toFixed(2) + '%'; el.style.setProperty('--dy', close);
      el.classList.toggle('now', S.players[S.cur] === p && !S.over); el.classList.toggle('hosp', !!(p.hosp || p.jail));
    });
  }
  const cur = S.players[S.cur];
  tp.style.setProperty('--pc', cur ? PERSO[cur.n].c : '#f2b01e');
  const tk = S.over || !cur ? '' : S.round + ':' + S.cur;
  if (tk && tk !== splashKey && cur.n === me && !auto && !behind()) splash('À toi !', PERSO[cur.n].c);
  else if (tk && tk !== splashKey && NET && !auto && !behind()) toast(`Au tour de ${cur.n}${cur.bot ? ' (bot)' : ''}`, 1800);
  splashKey = tk;
  // Ultra : pendant le tour du dernier joueur, une manette annonce le mini-jeu de fin de tour
  const rmNext = S.mode === 'ultra' && !S.fin && !S.players.slice(S.cur + 1).some(q => !q.rank);
  tp.innerHTML = S.over ? '<b>Fin de soirée</b>' : `<span class="tn">Tour ${S.round}</span>${faceHTML(cur.n)}<b>${cur.n === me ? 'À toi de jouer' : esc(cur.n)}</b>${rmNext ? `<span class="tp-mg" title="Mini-jeu pour tous à la fin de ce tour">${ic('game-controller')}</span>` : ''}`;
  // la soirée avance aussi pour la musique
  const prog = Math.max(0, ...S.players.map(p => p.rank ? 1 : (ORDX[p.pos] != null ? ORDX[p.pos] : p.pos) / 59));
  SND.mood(S.over ? 1 : Math.min(1, Math.max(0, (prog - .12) / .83)));
  renderEv();
}

// ---------------------------------------------------------------- 4. cut-ins façon Persona sur les gros moments
const CUTQ = []; let cutBusy = false;
function cutin(n, title, sub, kind, dur) {
  if (auto || behind() || !PERSO[n]) return;
  if (CUTQ.length > 2) CUTQ.shift();
  CUTQ.push({n, title, sub, kind, dur}); if (!cutBusy) nextCut();
}
function nextCut() {
  const c = CUTQ.shift(); const el = $('cutin');
  if (!c || !el) { cutBusy = false; return; }
  cutBusy = true;
  el.style.setProperty('--pc', PERSO[c.n].c);
  el.innerHTML = `<div class="cbg"></div><div class="cband"><i></i></div><div class="cpor">${PHOTO[c.n] ? `<img src="${PHOTO[c.n]}" alt="">` : ''}</div><div class="ctxt"><b>${esc(c.title)}</b>${c.sub ? `<span>${esc(c.sub)}</span>` : ''}</div>`;
  el.className = 'on ' + (c.kind || '');
  setTimeout(() => { el.className = 'out ' + (c.kind || ''); setTimeout(nextCut, 330); }, c.dur || 1450);
}

// ---------------------------------------------------------------- 5. réactions (emojis) : les tiennes, celles des potes en ligne, et les bots qui chambrent
const EMOS = ['🍻', '😂', '😱', '😤', '🔥', '👏', '🤡', '💀'];
function showEmote(n, e) {
  if (auto || !S || !EMOS.includes(e)) return;
  SND.pop();
  const el = $('hud') && $('hud').querySelector(`.pcard[data-n="${n}"] .emo`);
  if (el) { el.innerHTML = emoHTML(e); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
  if (HAS3D && !behind()) B3.fx(n, emoHTML(e), 'emo');
}
let lastEmo = 0;
function sendEmote(e) {
  const t = performance.now(); if (t - lastEmo < 700) return; lastEmo = t;
  const mine = NET ? NET.mine : me; if (!mine) return;
  showEmote(mine, e);
  if (NET && ROOM) api(`/room/${ROOM.code}/emote`, {e}).catch(() => {});
  else botAnswer(mine, e);
}
function juiceEmote(n, e) { if (NET && n === NET.mine) return; showEmote(n, e); }
const REACT = {hosp: ['😂', '🤡', '💀', '😂'], jail: ['😂', '🤡', '😱'], quizko: ['😂', '🤡'], steal: ['😱', '😤'], arrive: ['👏', '🍻', '🔥'], deliver: ['👏', '🔥'], defi: ['😤', '🔥'], maurice: ['😂', '🔥']};
function botReact(k, p) {
  const set = REACT[k]; if (!set || !S || Math.random() > .55) return;
  const bots = S.players.filter(q => q.bot && q.n !== p.n && !(NET && q.n === NET.mine)); if (!bots.length) return;
  const b = bots[Math.floor(Math.random() * bots.length)];
  setTimeout(() => showEmote(b.n, set[Math.floor(Math.random() * set.length)]), 500 + Math.random() * 900);
}
function botAnswer(n, e) {                            // tu chambres, un bot te répond parfois
  if (!S || Math.random() > .4) return;
  const bots = S.players.filter(q => q.bot && q.n !== n); if (!bots.length) return;
  const b = bots[Math.floor(Math.random() * bots.length)];
  const back = {'🍻': '🍻', '😂': '😤', '😱': '😂', '😤': '😂', '🔥': '👏', '👏': '🍻', '🤡': '😤', '💀': '😂'}[e] || '😂';
  setTimeout(() => showEmote(b.n, back), 700 + Math.random() * 900);
}
(function emoteBar() {
  const bar = $('emobar'); if (!bar) return;
  bar.querySelector('.emos').innerHTML = EMOS.map(e => `<button type="button" data-e="${e}" aria-label="${EMO_STK[e][1]}" title="${EMO_STK[e][1]}">${emoHTML(e)}</button>`).join('');
  $('emoBtn').addEventListener('click', () => bar.classList.toggle('open'));
  bar.querySelectorAll('[data-e]').forEach(b => b.addEventListener('click', () => { sendEmote(b.dataset.e); bar.classList.remove('open'); }));
})();

// ---------------------------------------------------------------- 6. les événements du moteur -> sons, cut-ins, réactions
const RANKTXT = r => r === 1 ? '1ER CHEZ MAURY !' : r + 'E CHEZ MAURY';
// les titres de la soirée : on compte qui finit à l'hosto, qui vole, qui rate ses quiz… (affiché au podium)
function tally(n, k, v = 1) { if (!S || !n) return; const T = S.titles || (S.titles = {}); const t = T[n] || (T[n] = {}); t[k] = (t[k] || 0) + v; }
const TITLES = [
  ['hosp', '🚑', 'Abonné de l’hosto', n => `${n} passage${n > 1 ? 's' : ''} à l’hôpital`, 1],
  ['jail', '🚓', 'Habitué du comico', n => `${n} nuit${n > 1 ? 's' : ''} au poste`, 1],
  ['steal', '🦝', 'Pickpocket', n => `${n} mission${n > 1 ? 's' : ''} volée${n > 1 ? 's' : ''}`, 1],
  ['maurice', '🥔', 'Patate chaude', n => `s’est tapé Maurice ${n} fois`, 1],
  ['quizko', '🤡', 'Bonnet d’âne', n => `${n} quiz raté${n > 1 ? 's' : ''}`, 2],
  ['deliver', '📦', 'Livreur express', n => `${n} mission${n > 1 ? 's' : ''} livrée${n > 1 ? 's' : ''}`, 1],
  ['quizok', '🧠', 'Cerveau de la bande', n => `${n} bonne${n > 1 ? 's' : ''} réponse${n > 1 ? 's' : ''}`, 2],
  ['defi', '🎮', 'Roi des défis', n => `${n} défi${n > 1 ? 's' : ''} gagné${n > 1 ? 's' : ''}`, 1],
  ['bar', '🍺', 'Pilier de bar', n => `${n} sous-bock${n > 1 ? 's' : ''}`, 2],
  ['buy', '🛍️', 'Accro au shopping', n => `${n} achat${n > 1 ? 's' : ''}`, 2],
  ['lost', '💸', 'Panier percé', n => `${n} pintes envolées`, 8],
  ['gain', '🤑', 'Aspirateur à pintes', n => `${n} pintes ramassées`, 15],
];
function pickTitles() {
  const T = (S && S.titles) || {}, names = S ? S.players.map(p => p.n) : [], out = [], used = new Set();
  const cand = [];
  for (const [k, ico, name, txt, min] of TITLES) {
    const v = names.map(n => (T[n] && T[n][k]) || 0), mx = Math.max(...v);
    if (mx < min || v.filter(x => x === mx).length > 1) continue;              // pas d'ex æquo : un titre, c'est un seul gagnant
    const second = v.slice().sort((a, b) => b - a)[1] || 0;
    cand.push({n: names[v.indexOf(mx)], k, ico, name, txt: txt(mx), score: (mx - second) / Math.max(1, min) + mx / (min * 4)});
  }
  cand.sort((a, b) => b.score - a.score);
  for (const c of cand) { if (used.has(c.n) || out.length >= 4) continue; used.add(c.n); out.push(c); }
  return out;
}
function juiceEv(k, p, d) {
  if (auto || behind()) return;
  if (p) tally(p.n, k);
  switch (k) {
    case 'hosp': SND.boom(); SND.siren('hosp'); cutin(p.n, 'À L’HOSTO !', 'Passe un tour', 'bad'); vib([60, 40, 120]); break;
    case 'jail': SND.boom(); SND.siren('jail'); cutin(p.n, 'AU COMICO !', 'Paie 5 pintes ou fais 5-6', 'bad'); vib([60, 40, 120]); break;
    case 'arrive': SND.party(d); cutin(p.n, RANKTXT(d), `+${K.rank[d - 1]} pintes`, 'gold', 1900); SND.duck(.35, 3); break;
    case 'deliver': SND.fanfare(); cutin(p.n, 'MISSION ACCOMPLIE !', '', 'gold'); break;
    case 'steal': SND.steal(); cutin(p.n, 'MISSION VOLÉE !', d ? `à ${d}` : '', 'bad'); break;
    case 'maurice': SND.maurice(); cutin(p.n, 'MAURICE !', d ? `refilé par ${d}` : 'patate chaude', 'hot'); break;
    case 'mauriceup': SND.maurice(); cutin(p.n, 'MAURICE !', 'patate chaude : refile-le avant le Café Maury', 'hot'); break;
    case 'quizok': SND.quizOk(); break;
    case 'quizko': SND.quizKo(); break;
    case 'buy': SND.buy(); break;
    case 'bar': SND.bar(); break;
    case 'defi': SND.defi(); cutin(p.n, 'DÉFI GAGNÉ !', '', 'gold', 1200); break;
  }
  botReact(k, p);
}
function juiceFx(p, txt) {
  if (auto || behind()) return;
  if (/^\+\d+$/.test(txt)) { SND.cubes(+txt); if (p) tally(p.n, 'gain', +txt); } else if (/^-\d+$/.test(txt)) { SND.lose(+txt); if (p) tally(p.n, 'lost', -txt); }
}

// ---------------------------------------------------------------- 7. le dé qu'on secoue + sons des cartes qui se retournent
(function watchTable() {
  const tb = $('table'); if (!tb) return;
  let lastSheet = null;
  new MutationObserver(() => {
    const sh = tb.querySelector('.sheet'); if (!sh || sh === lastSheet) return;
    lastSheet = sh;
    // la grande carte ne s'anime qu'une fois son image décodée (sinon le décodage tombe pendant le retournement : à-coups)
    sh.querySelectorAll('.rbig').forEach(rb => {
      const img = rb.querySelector('img'); if (!img) return;
      rb.classList.add('wait');
      const go = () => { if (!rb.classList.contains('wait')) return; rb.classList.remove('wait'); if (window.B3 && B3.calm) B3.calm(850); };
      (img.decode ? img.decode() : Promise.resolve()).then(go, go); setTimeout(go, 450);
    });
    prefetchCards();
    if (sh.querySelector('.lcard.trophy .stamp')) { SND.drumroll(.75); setTimeout(() => SND.crash(), 780); }
    else if (sh.querySelector('.lcard, .rbig')) SND.card();
    if (sh.querySelector('.stamp') && !sh.querySelector('.lcard.trophy')) setTimeout(() => SND.stamp(), 380);
    sh.querySelectorAll('button').forEach(b => { if (/^Lancer (le dé|les dés)/.test(b.textContent.trim())) armDice(b); });
  }).observe(tb, {childList: true, subtree: true});
})();
// les cartes des cases arrivent en douce dans le cache pendant la partie : la première fois qu'on tombe dessus, elle est déjà là
let prefetched = false;
function prefetchCards() {
  if (prefetched || auto) return; prefetched = true;
  const refs = ['L01', 'L02', 'L03', 'L08', 'L12', 'L20', 'L22', 'L27', 'L33', 'L34', 'L37', 'L38', 'L43', 'L53', 'L56', 'L58',
    'E05', 'E10', 'E15', 'E21', 'E30', 'E48', 'E50', 'E52', 'M17', 'M24', 'M31', 'M46', 'MI28', 'MI35', 'MI47'];
  let i = 0;
  const next = () => { if (i >= refs.length) return; const r = refs[i++]; fetch(cardSrc(r), {priority: 'low'}).catch(() => {}).finally(() => setTimeout(next, 700)); };
  setTimeout(next, 4000);
}
function armDice(b) {
  if (b.dataset.hold) return; b.dataset.hold = '1'; b.classList.add('dicebtn');
  b.insertAdjacentHTML('beforeend', '<i class="hint">maintiens pour secouer</i>');
  let t0 = 0, vi = 0;
  b.addEventListener('pointerdown', () => { t0 = performance.now(); b.classList.add('shaking'); SND.shakeStart(); vib(15); vi = setInterval(() => vib(12), 120); });
  const end = () => {
    if (!t0) return; const held = performance.now() - t0; t0 = 0; clearInterval(vi);
    b.classList.remove('shaking'); SND.shakeStop();
    if (window.B3) B3.power = Math.min(1.7, .75 + held / 1100);
  };
  b.addEventListener('pointerup', end); b.addEventListener('pointerleave', end); b.addEventListener('pointercancel', end);
  b.addEventListener('click', () => SND.whoosh());
}

// ---------------------------------------------------------------- 8. la cérémonie : podium, roulement de tambour, confettis
function juicePodium(r, fresh) {
  const el = $('podium'); if (!el || auto || !r || !r.length) return;
  const twist = S.leaderBefore && S.leaderBefore !== r[0].n;
  const place = [1, 0, 2, ...r.map((_, i) => i).slice(3)];                          // ordre d'affichage : 2e, 1er, 3e, puis 4e en dessous
  el.innerHTML = `<div class="pspot"></div><div class="ptitle">${S.mode === 'tournoi' ? 'Fin du tournoi' : 'Fin de soirée'}</div>
    <div class="steps">${place.filter(i => r[i]).map(i => { const x = r[i]; return `<div class="pst s${Math.min(i + 1, 4)}" data-r="${i + 1}" style="--pc:${PERSO[x.n].c};--d:${[2.9, 1.6, .9][i] ?? .35}s">
      <div class="pav">${faceHTML(x.n)}${i === 0 ? `<i class="crown">${ICO.crown}</i>` : ''}</div><b class="pn">${esc(x.n)}</b><span class="ptot" data-v="${x.tot}">0</span>
      <div class="block"><i>${i + 1}</i></div></div>`; }).join('')}</div>
    ${twist ? `<div class="ptwist">RETOURNEMENT ! <small>${S.mode === 'tournoi' ? 'avant les bonus surprises' : 'sans les cartes quiz et les trophées'}, c’était ${esc(S.leaderBefore)}</small></div>` : ''}
    ${(() => { const t = S.mode === 'tournoi' ? tnTitles() : pickTitles(); return t.length ? `<div class="ptitles"><h4>${S.mode === 'tournoi' ? 'Les bonus du tournoi' : 'Les titres de la soirée'}</h4><div>${t.map((x, i) => `<div class="ptit" style="--pc:${PERSO[x.n].c};--d:${(skipT(fresh) ? 0 : 4.4 + i * .45).toFixed(2)}s">
      ${faceHTML(x.n)}<b><i>${x.ico || tiIco(x.k)}</i> ${esc(x.name)}</b><span>${esc(x.n)} · ${esc(x.txt)}</span></div>`).join('')}</div></div>` : ''; })()}
    <div class="conf"></div><div class="pbtns"><button type="button" class="main pagain">${ic('arrow-counter-clockwise')} Rejouer</button><button type="button" class="pphoto">${ic('camera')} Photo souvenir</button><button type="button" class="pclose">Détail des points</button></div>`;
  const p3d = typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.podium && fresh;
  el.classList.toggle('p3d', !!p3d);
  if (p3d) { try { B3.podium(r.map(x => x.n)); } catch (e) { el.classList.remove('p3d'); } }
  el.hidden = false; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
  const skip = !fresh;
  SND.duck(.25, skip ? 2 : 6);
  if (!skip) SND.drumroll(2.7);
  el.querySelectorAll('.pst').forEach(s => {
    const d = parseFloat(getComputedStyle(s).getPropertyValue('--d')) * 1000, tot = s.querySelector('.ptot');
    setTimeout(() => { countTo(tot, 0, +tot.dataset.v); if (s.classList.contains('s1')) { SND.crash(); SND.party(1); confettiDOM(el.querySelector('.conf')); if (HAS3D && !el.classList.contains('p3d')) B3.event('arrive', r[0].n, 1); } else SND.stamp(); }, skip ? 0 : d);
  });
  if (twist) setTimeout(() => SND.dun(), skip ? 0 : 4300);
  el.querySelectorAll('.ptit').forEach(t => setTimeout(() => SND.stamp(), skip ? 0 : parseFloat(t.style.getPropertyValue('--d')) * 1000 + 150));
  el.querySelector('.pclose').addEventListener('click', () => { el.hidden = true; el.classList.remove('on', 'p3d'); });
  el.querySelector('.pagain').addEventListener('click', () => {               // rejouer direct depuis le podium (en ligne : retour au salon)
    el.hidden = true; el.classList.remove('on', 'p3d');
    try { if (typeof HAS3D !== 'undefined' && HAS3D && B3.endPodium) B3.endPodium(); } catch (e) { /* rien */ }
    if (NET && ROOM) { $('setup').hidden = false; renderOnline(); } else openSetup('solo');
  });
  el.querySelector('.pphoto').addEventListener('click', () => { if (typeof ALBUM !== 'undefined') ALBUM.take(r); });
}
function skipT(fresh) { return !fresh; }
// on quitte le podium par un autre chemin (menu : retour à l'accueil) : il ne doit pas rester par-dessus
function podiumHide() {
  const el = $('podium'); if (!el || el.hidden) return;
  el.hidden = true; el.classList.remove('on', 'p3d');
  try { if (typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.endPodium) B3.endPodium(); } catch (e) { /* rien */ }
}
function confettiDOM(box) {
  if (!box) return;
  const cols = ['#ffcf3a', '#ff5a7a', '#4fd1ff', '#7cf08a', '#ffffff', '#c58bff', '#ff8a3a'];
  box.innerHTML = Array.from({length: 90}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};--r:${Math.round(Math.random() * 720 - 360)}deg;--x:${Math.round(Math.random() * 160 - 80)}px;animation-delay:${(Math.random() * .9).toFixed(2)}s;animation-duration:${(2.4 + Math.random() * 1.8).toFixed(2)}s"></i>`).join('');
}

// outils de test
window.JU = {cutin, showEmote, podium: juicePodium, ev: juiceEv, tally, q: () => { S.qdeck = [Q.length - 1]; return quiz(S.players.find(p => !p.bot) || S.players[0]); }};
// tests : une carte quiz d'un type donné (avec sa vraie carte), une case Lieu
JU.qt = t => { const i = Q.findIndex(q => q[0] === t && q[6] && !String(q[6]).startsWith('U:')); S.qdeck = [i]; return quiz(S.players.find(p => !p.bot) || S.players[0]); };
JU.rps = () => { const me = S.players.find(p => !p.bot) || S.players[0], o = S.players.find(p => p !== me); return chifoumiDuel(me, o, 3); };
JU.lieu = c => { const k = Object.keys(L).map(Number); return lieu(S.players.find(p => !p.bot) || S.players[0], L[c] ? c : k[0]); };
