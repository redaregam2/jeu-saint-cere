// ================================================================ 20. LE BLIND TEST DU CASINO
// Au Casino de Saint-Céré sont passés Aznavour, Brel, Brassens, Nougaro, Dalida, Johnny, Claude François, Polnareff,
// Serge Lama, Mouloudji… Le blind test : 8 extraits de chansons françaises (années 40 à 80), il faut trouver qui chante
// parmi 4 noms (que des chanteuses quand c'est une chanteuse, que des chanteurs quand c'est un chanteur). Plus on répond vite,
// plus on marque ; une seule réponse par extrait. Les extraits (30 s) viennent de Deezer : le serveur redemande leurs liens
// à chaque partie (ils expirent), le téléphone les télécharge et les joue lui-même. Sans le son, on affiche le titre à la place.
const BT_ART = [["Johnny Hallyday", "h", 1], ["Jacques Brel", "h", 1], ["Georges Brassens", "h", 1], ["Claude Nougaro", "h", 1], ["Charles Aznavour", "h", 1], ["Claude François", "h", 1], ["Michel Polnareff", "h", 1], ["Serge Lama", "h", 1], ["Mouloudji", "h", 1], ["Gilbert Bécaud", "h", 0], ["Jean Ferrat", "h", 0], ["Serge Gainsbourg", "h", 0], ["Yves Montand", "h", 0], ["Eddy Mitchell", "h", 0], ["Michel Sardou", "h", 0], ["Joe Dassin", "h", 0], ["Léo Ferré", "h", 0], ["Charles Trenet", "h", 0], ["Bourvil", "h", 0], ["Henri Salvador", "h", 0], ["Georges Moustaki", "h", 0], ["Salvatore Adamo", "h", 0], ["Hugues Aufray", "h", 0], ["Jacques Dutronc", "h", 0], ["Christophe", "h", 0], ["Michel Delpech", "h", 0], ["Pierre Perret", "h", 0], ["Nino Ferrer", "h", 0], ["Gérard Lenorman", "h", 0], ["Daniel Guichard", "h", 0], ["Julien Clerc", "h", 0], ["Pierre Bachelet", "h", 0], ["Dalida", "f", 1], ["Édith Piaf", "f", 0], ["Barbara", "f", 0], ["Juliette Gréco", "f", 0], ["Françoise Hardy", "f", 0], ["Sylvie Vartan", "f", 0], ["Sheila", "f", 0], ["France Gall", "f", 0], ["Mireille Mathieu", "f", 0], ["Nana Mouskouri", "f", 0], ["Marie Laforêt", "f", 0], ["Jane Birkin", "f", 0], ["Nicoletta", "f", 0], ["Annie Cordy", "f", 0], ["Véronique Sanson", "f", 0], ["Brigitte Bardot", "f", 0], ["Petula Clark", "f", 0], ["Régine", "f", 0], ["Michèle Torr", "f", 0], ["Marie Myriam", "f", 0], ["Zizi Jeanmaire", "f", 0], ["Line Renaud", "f", 0], ["Patricia Kaas", "f", 0]];
const BT_TR = [
  [0, "Que je t'aime", 1969, 14113667],
  [0, "Retiens la nuit", 1961, 2178419],
  [0, "L'idole des jeunes", 1962, 558519782],
  [0, "Quelque chose de Tennessee", 1985, 2461757],
  [0, "Noir c'est noir", 1966, 922605],
  [1, "Ne me quitte pas", 1959, 2296855],
  [1, "Amsterdam", 1964, 121672886],
  [1, "Le plat pays", 1962, 70780737],
  [1, "Quand on n'a que l'amour", 1956, 931797],
  [1, "La valse à mille temps", 1959, 70780721],
  [1, "Ces gens-là", 1966, 1523343152],
  [2, "Les copains d'abord", 1964, 2420855],
  [2, "Chanson pour l'Auvergnat", 1954, 90649369],
  [2, "La mauvaise réputation", 1952, 1087308],
  [2, "Les amoureux des bancs publics", 1953, 515826692],
  [2, "Le gorille", 1952, 90649353],
  [3, "Toulouse", 1967, 1101597],
  [3, "Nougayork", 1987, 74971698],
  [3, "Armstrong", 1965, 1101590],
  [3, "Le jazz et la java", 1962, 1101582],
  [4, "La bohème", 1965, 3413187],
  [4, "Emmenez-moi", 1967, 89572411],
  [4, "Hier encore", 1964, 89311277],
  [4, "For me formidable", 1963, 89572149],
  [4, "Les comédiens", 1962, 72089052],
  [5, "Comme d'habitude", 1967, 1090312],
  [5, "Alexandrie Alexandra", 1977, 793796],
  [5, "Le lundi au soleil", 1972, 535660],
  [5, "Belles ! Belles ! Belles !", 1962, 5702259],
  [5, "Cette année-là", 1976, 743689],
  [6, "On ira tous au paradis", 1972, 1117125],
  [6, "Love Me, Please Love Me", 1966, 1150880],
  [6, "Lettre à France", 1977, 1117105],
  [6, "La poupée qui fait non", 1966, 1150885],
  [6, "Tout, tout pour ma chérie", 1969, 1117123],
  [7, "Je suis malade", 1973, 2326603],
  [7, "Les p'tites femmes de Pigalle", 1973, 2420720],
  [8, "Comme un p'tit coquelicot", 0, 2454107],
  [8, "Un jour tu verras", 1954, 2423126],
  [9, "Nathalie", 1964, 3105016],
  [9, "Et maintenant", 1961, 3105014],
  [9, "L'important c'est la rose", 1967, 3105021],
  [10, "La montagne", 1964, 1820871617],
  [10, "Que serais-je sans toi", 1964, 1820871687],
  [10, "Ma môme", 1960, 1820871587],
  [11, "Le poinçonneur des Lilas", 1958, 14405450],
  [11, "La javanaise", 1963, 508426542],
  [11, "Couleur café", 1964, 111011718],
  [12, "À bicyclette", 1968, 2296224],
  [12, "Les feuilles mortes", 0, 1323202],
  [12, "C'est si bon", 0, 61513780],
  [13, "La dernière séance", 1977, 923186],
  [13, "Couleur menthe à l'eau", 1980, 502755302],
  [13, "Sur la route de Memphis", 1976, 2501182],
  [14, "Les lacs du Connemara", 1981, 882920],
  [14, "La maladie d'amour", 1973, 1086370],
  [14, "En chantant", 1978, 908789],
  [15, "Les Champs-Élysées", 1969, 561685],
  [15, "L'été indien", 1975, 561683],
  [15, "Et si tu n'existais pas", 1975, 561686],
  [15, "Siffler sur la colline", 1968, 561690],
  [16, "Avec le temps", 1970, 2172214],
  [16, "Jolie môme", 1961, 1256876162],
  [17, "La mer", 1946, 3123626],
  [17, "Douce France", 1947, 3413067],
  [17, "Y'a d'la joie", 1938, 417196532],
  [18, "La tactique du gendarme", 1957, 1130285942],
  [18, "Salade de fruits", 1959, 1130285962],
  [19, "Le travail c'est la santé", 1965, 3484574],
  [19, "Syracuse", 1962, 3484555],
  [19, "Zorro est arrivé", 1964, 3130426],
  [20, "Le métèque", 1969, 2430025],
  [20, "Ma liberté", 1969, 73141335],
  [21, "Tombe la neige", 1963, 854688952],
  [21, "Inch'Allah", 1966, 409932022],
  [22, "Santiano", 1961, 2235136],
  [22, "Céline", 1966, 2150021],
  [23, "Il est cinq heures, Paris s'éveille", 1968, 540432],
  [23, "Les cactus", 1967, 540428],
  [24, "Aline", 1965, 3783107532],
  [24, "Les mots bleus", 1974, 3783163382],
  [25, "Pour un flirt", 1971, 1572095],
  [25, "Quand j'étais chanteur", 1975, 1572075],
  [26, "Lily", 1977, 3487037741],
  [26, "Les jolies colonies de vacances", 1966, 3487044821],
  [27, "Le Sud", 1975, 70659551],
  [27, "Mirza", 1965, 2628773],
  [28, "La ballade des gens heureux", 1975, 513829202],
  [29, "Mon vieux", 1974, 1126298],
  [30, "Ma préférence", 1978, 3105622],
  [30, "Ce n'est rien", 1971, 3105615],
  [31, "Les corons", 1982, 100936224],
  [31, "Elle est d'ailleurs", 1980, 1060044],
  [32, "Bambino", 1956, 1165860],
  [32, "Gigi l'amoroso", 1974, 1165859],
  [32, "Paroles, paroles", 1973, 4051559151],
  [32, "Laissez-moi danser", 1979, 7314746],
  [32, "Il venait d'avoir 18 ans", 1973, 1165845],
  [32, "Mourir sur scène", 1983, 1165849],
  [32, "Le temps des fleurs", 1968, 1728791637],
  [33, "La vie en rose", 1947, 3129926],
  [33, "Non, je ne regrette rien", 1960, 3156614],
  [33, "Hymne à l'amour", 1950, 29190691],
  [33, "Milord", 1959, 3156607],
  [33, "La foule", 1957, 3129949],
  [34, "L'aigle noir", 1970, 125538466],
  [34, "Göttingen", 1965, 125538468],
  [34, "Dis, quand reviendras-tu ?", 1962, 3786031502],
  [34, "Nantes", 1964, 921359],
  [34, "Ma plus belle histoire d'amour", 1966, 61033399],
  [35, "Déshabillez-moi", 1967, 472667602],
  [35, "Sous le ciel de Paris", 1951, 2447559],
  [35, "Jolie môme", 1961, 1124608],
  [36, "Tous les garçons et les filles", 1962, 540002],
  [36, "Le temps de l'amour", 1962, 540006],
  [36, "Comment te dire adieu", 1968, 4316912792],
  [36, "Mon amie la rose", 1964, 7956107],
  [37, "La plus belle pour aller danser", 1964, 3819673981],
  [37, "Comme un garçon", 1967, 3786102562],
  [37, "Nicolas", 1979, 3786050362],
  [38, "L'école est finie", 1963, 795210],
  [38, "Les rois mages", 1971, 739619],
  [38, "Bang bang", 1966, 687712],
  [39, "Poupée de cire, poupée de son", 1965, 5097410],
  [39, "Ella, elle l'a", 1987, 61397214],
  [39, "Résiste", 1981, 61397415],
  [39, "Il jouait du piano debout", 1980, 61397414],
  [40, "Mon credo", 1966, 3556104411],
  [40, "Pardonne-moi ce caprice d'enfant", 1970, 85795127],
  [40, "Une femme amoureuse", 1980, 85795169],
  [41, "L'enfant au tambour", 1965, 930814],
  [41, "Quand tu chantes", 1979, 931126],
  [42, "Viens, viens", 1973, 903701772],
  [42, "Ivan, Boris et moi", 1967, 1408746382],
  [42, "Les vendanges de l'amour", 1963, 903701062],
  [43, "Ex fan des sixties", 1978, 8103363],
  [43, "Baby Alone in Babylone", 1983, 72063339],
  [44, "Mamy Blue", 1971, 1061838],
  [44, "Il est mort le soleil", 1968, 2694099712],
  [45, "Tata Yoyo", 1980, 3785416142],
  [45, "La bonne du curé", 1974, 3783354092],
  [46, "Amoureuse", 1972, 800576],
  [46, "Chanson sur ma drôle de vie", 1973, 800613],
  [47, "Harley Davidson", 1967, 1101462],
  [47, "La Madrague", 1963, 1093562],
  [48, "Chariot", 1962, 3786043752],
  [49, "Les p'tits papiers", 1965, 593716072],
  [50, "Emmène-moi danser ce soir", 1978, 1649211182],
  [51, "L'oiseau et l'enfant", 1977, 346035241],
  [52, "Mon truc en plumes", 1961, 2923273821],
  [53, "Ma cabane au Canada", 1948, 3535111],
  [54, "Mademoiselle chante le blues", 1987, 2722075692],
  [54, "Mon mec à moi", 1988, 831730962]
];
const BT_N = 8, BT_GO = 2, BT_R = 13.6, BT_IN = .9, BT_WIN = 10, BT_END = BT_GO + BT_N * BT_R + .4, BT_PTS = 40;
const btA = r => BT_GO + r * BT_R + BT_IN;                          // l'extrait r commence (le chrono de la réponse aussi)
const btPts = tt => 100 + Math.round(Math.max(0, BT_WIN - tt) * BT_PTS);
// la partie : 8 chansons de 8 artistes différents (au moins 3 passés au Casino), et pour chacune 4 noms du même genre
function btPlan(seed) {
  const r = mulberry(((seed || 1) ^ 0x626c696e) >>> 0), sh = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const byArt = {}; BT_TR.forEach((t, i) => (byArt[t[0]] = byArt[t[0]] || []).push(i));
  const cas = sh(Object.keys(byArt).map(Number).filter(a => BT_ART[a][2])), oth = sh(Object.keys(byArt).map(Number).filter(a => !BT_ART[a][2]));
  const nc = 3 + Math.floor(r() * 2), arts = sh([...cas.slice(0, nc), ...oth.slice(0, BT_N - nc)]);
  return arts.map(a => {
    const tr = byArt[a][Math.floor(r() * byArt[a].length)], g = BT_ART[a][1];
    const pool = sh(BT_ART.map((x, i) => i).filter(i => i !== a && BT_ART[i][1] === g)), ch = sh([a, ...pool.slice(0, 3)]);
    return {tr, a, ch, ok: ch.indexOf(a)};
  });
}
// le son : un AudioContext à nous, ouvert pendant un geste (les téléphones l'exigent), et les extraits décodés à l'avance
const BTA = {ctx: null, an: null};
function btCtx() {
  if (BTA.ctx) return BTA.ctx; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  try { BTA.ctx = new AC(); BTA.an = BTA.ctx.createAnalyser(); BTA.an.fftSize = 64; BTA.an.connect(BTA.ctx.destination); } catch (e) { BTA.ctx = null; }
  return BTA.ctx;
}
['pointerup', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, () => { const c = btCtx(); if (c && c.state !== 'running') c.resume().catch(() => {}); }, {capture: true, passive: true}));
// les extraits : gardés d'une partie à l'autre (rejouer ne retélécharge rien), téléchargés deux par deux dans l'ordre des manches
// (le 1er arrive le plus tôt possible), et réduits à leurs 13 premières secondes (on n'en écoute que 12) : deux fois et demie moins de mémoire
const BT_BUF = new Map(), BT_KEEP = 13.2;
let btWant = new Set();                                          // les extraits de la partie en cours : on ne télécharge plus ceux d'une partie abandonnée
async function btFetch(c, u) {
  if (!u) return null;
  try {
    const r = await fetch(u); if (!r.ok) return null; const ab = await r.arrayBuffer();
    const b = await new Promise((ok, ko) => { const p = c.decodeAudioData(ab, ok, ko); if (p && p.then) p.then(ok, ko); });
    const n = Math.min(b.length, Math.ceil(b.sampleRate * BT_KEEP)); if (n >= b.length) return b;
    const o = c.createBuffer(b.numberOfChannels, n, b.sampleRate);
    for (let ch = 0; ch < b.numberOfChannels; ch++) o.copyToChannel(b.getChannelData(ch).subarray(0, n), ch);
    return o;
  } catch (e) { return null; }                                    // cet extrait n'aura pas de son
}
async function btLoad(ids, onOne) {                                 // les liens des extraits (par notre serveur), puis les sons eux-mêmes
  const c = btCtx(); if (!c) return;
  btWant = new Set(ids);
  const need = ids.filter(id => !BT_BUF.has(id));
  if (need.length) {
    const jobs = need.map(id => { let done; BT_BUF.set(id, new Promise(r => { done = r; })); return [id, done]; });
    let map = {}; try { const r = await fetch('/api/dz?ids=' + need.join(','), {cache: 'no-store'}); if (r.ok) map = await r.json(); } catch (e) { /* pas de réseau */ }
    let k = 0;
    const lane = async () => { while (k < jobs.length) { const [id, done] = jobs[k++];
      if (!btWant.has(id)) { BT_BUF.delete(id); done(null); continue; }        // partie abandonnée entre-temps : on laisse la place aux extraits de la nouvelle
      const b = await btFetch(c, map[id] && map[id].p); if (!b) BT_BUF.delete(id); done(b); } };   // raté : on réessaiera la prochaine fois
    lane(); lane();
    for (const key of BT_BUF.keys()) { if (BT_BUF.size <= 16) break; if (!ids.includes(key)) BT_BUF.delete(key); }   // ménage : cette partie et la précédente
  }
  ids.forEach((id, i) => { const p = BT_BUF.get(id); if (p) p.then(b => { if (b) onOne(i, b); }); });
}
const btIds = cfg => btPlan(cfg.seed).map(x => BT_TR[x.tr][3]);
function blindScene(cfg, q) {
  let W, H, S, fx, ban, plan = null, rivals = [], this_ = null, P = null, BG = null, BGk = '';
  const L = mkLoud(), me = q && q.n ? q.n : 'Reda', mcol = pcol(q), ink = DS.ink;
  const round = t => Math.max(0, Math.min(BT_N - 1, Math.floor((t - BT_GO) / BT_R)));
  const ph = t => { if (t < BT_GO) return 'intro'; if (t >= BT_GO + BT_N * BT_R) return 'end'; const u = t - btA(round(t)); return u < 0 ? 'ready' : u < BT_WIN ? 'play' : 'rev'; };
  const value = () => this_ && this_.mode === 'ai' && plan ? plan.v : S.ans.reduce((s, a, r) => s + (a && a.c === P[r].ok ? btPts(a.t) : 0), 0);
  const shown = t => this_ && this_.mode === 'ai' && plan && ph(t) !== 'end' ? S.ans.reduce((s, a, r) => s + (a && a.c === P[r].ok ? btPts(a.t) : 0), 0) : value();   // la démo : le score monte au fil des réponses
  const btn = i => [W * .06, H * (.565 + i * .093), W * .88, H * .078];
  function rivAns(R, r) { if (R.sc) { const a = R.sc.state().ans[r]; return a || null; } if (R.a) { const c = R.a[2 + r]; return c >= 0 ? {c: Math.floor(c / 10000), t: (c % 10000) / 100} : null; } return null; }
  function stopSound(fade = .35) { const s = S && S.src; if (!s) return; S.src = null; try { const c = BTA.ctx, t = c.currentTime; s.g.gain.cancelScheduledValues(t); s.g.gain.setValueAtTime(s.g.gain.value, t); s.g.gain.linearRampToValueAtTime(0, t + fade); s.n.stop(t + fade + .05); } catch (e) { /* rien */ } }
  function playSound(r) {
    const c = BTA.ctx, b = S.buf[r]; if (!c || !b || c.state !== 'running') return false;
    try { const n = c.createBufferSource(), g = c.createGain(); n.buffer = b; n.connect(g); g.connect(BTA.an); const t = c.currentTime; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .25); n.start(t); S.src = {n, g}; return true; } catch (e) { return false; }
  }
  return {
    dur: BT_END, skin: 'ds', hint: 'Écoute l’extrait… et touche qui chante !',
    bar: t => { const p = ph(t), r = round(t); return p === 'play' ? 1 - (t - btA(r)) / BT_WIN : p === 'rev' || p === 'end' ? 0 : 1; },
    init(w, h) {
      W = w; H = h; this_ = this; P = btPlan(cfg.seed);
      S = {ans: P.map(() => null), buf: P.map(() => null), mute: P.map(() => false), heard: [], src: null, said: {}, now: 0, sc: 0};
      fx = mkFx2(); ban = dsBanner(); if (!this._ghost) pops.length = 0;
      rivals = mpRivals(this, q, blindScene, cfg, W, H, 7);
      if (!this.mode && !this._ghost) { const mine = S; btLoad(btIds(cfg), (i, b) => { mine.buf[i] = b; }); if (window.SND && SND.duck) SND.duck(0, BT_END + 3); }
      dsFonts();
    },
    down(x, y, t) {
      if (this.mode || !S) return; const c = BTA.ctx; if (c && c.state !== 'running') c.resume().catch(() => {});
      const p = ph(t), r = round(t); if (p !== 'play' || S.ans[r]) return;
      for (let i = 0; i < 4; i++) { const [bx, by, bw, bh] = btn(i), m = (H * .093 - bh) / 2 + 1; if (x >= bx - 8 && x <= bx + bw + 8 && y >= by - m && y <= by + bh + m) {   // la zone couvre la moitié de l'écart : un doigt entre deux billets compte
        const tt = Math.round((t - btA(r)) * 100) / 100; S.ans[r] = {c: i, t: tt}; this.urgent = true;
        const ok = i === P[r].ok; L.snd(ok ? 'ding' : 'buzz', ok ? 1.2 : 1); L.vib(ok ? 30 : 90);
        if (ok) { popTxt(bx + bw * .8, by, `+${btPts(tt)}`, DS.gold); fx.burst(bx + bw * .8, by + bh / 2, 14, {kind: 'star', cols: [DS.gold, '#ffffff'], sp: 180, life: .6}); }
        return; } }
    },
    // on quitte, on recommence, ou l'écran se ferme : la musique s'arrête tout de suite, et celle du jeu revient
    off() { if (this.mode || this._ghost || !S) return; stopSound(.12); if (window.SND && SND.duck) SND.duck(1); },
    step(dt, t) { mpStep(this, dt, t); },
    _step(dt, t) {
      fx.step(dt); L.quiet = !!this.mode; S.now = t;
      for (const R of rivals) { if (R.sc) R.sc.step(dt, t); else { const a = mpLive(R); if (a) R.a = a; } }
      if (this.mode === 'ai' && plan) { while (plan.ev.length && plan.ev[0].at <= t) { const e = plan.ev.shift(); S.ans[e.r] = {c: e.c, t: e.t}; } }
      if (this.mode) return;
      const p = ph(t), r = round(t);
      if (!this._ghost) {
        if (p === 'play' && !S.heard[r]) { S.heard[r] = 1; S.goT = t; if (!playSound(r)) S.mute[r] = true; L.snd('tok'); }
        if (p === 'play' && S.mute[r] && !S.src && S.buf[r] && t - btA(r) < BT_WIN - 2.5 && playSound(r)) S.mute[r] = false;   // l'extrait arrive en retard (ou le son vient d'être débloqué) : on le lance quand même
        if (p === 'rev' && !S.said['r' + r]) { S.said['r' + r] = 1; const a = S.ans[r], ok = a && a.c === P[r].ok; if (!a) L.snd('quizKo'); if (ok) L.snd('fanfare'); }
        if ((p === 'ready' || p === 'end') && S.src) stopSound(.6);
        if (p === 'rev' && t - (btA(r) + BT_WIN) > 2.1 && S.src) stopSound(.5);
        if (p === 'end' && !S.said.end) { S.said.end = 1; if (window.SND && SND.duck) SND.duck(1); }
      }
      if (t >= BT_END) this.over = true;
    },
    draw(g, t) {
      const dt = 1 / 60, clean = !!window.__thumbClean, p = ph(t), r = round(t), k = dsK(g), bk = W + 'x' + H + '@' + k + (dsFonts() ? 'f' : ''), R0 = P[r], tr = BT_TR[R0.tr], art = BT_ART[R0.a];
      // le décor (dessiné une fois) : la scène du Casino, le rideau rouge, l'enseigne à ampoules
      if (BGk !== bk) { BGk = bk; BG = document.createElement('canvas'); BG.width = Math.ceil(W * k); BG.height = Math.ceil(H * k); const b = BG.getContext('2d'); b.scale(k, k);
        b.fillStyle = vgrad(b, 0, H, ['#1a1030', '#2a1238', '#140a22']); b.fillRect(0, 0, W, H);
        const fold = (x0, x1, dir) => { for (let i = 0; i < 9; i++) { const xa = x0 + (x1 - x0) * i / 9, xb = x0 + (x1 - x0) * (i + 1) / 9, gr = b.createLinearGradient(xa, 0, xb, 0); gr.addColorStop(0, '#5e0f1c'); gr.addColorStop(.5, '#b3243a'); gr.addColorStop(1, '#5e0f1c'); b.fillStyle = gr; b.beginPath(); b.moveTo(xa, H * .1); b.lineTo(xb, H * .1); b.lineTo(xb + dir * W * .01 * (9 - i), H * .53); b.lineTo(xa + dir * W * .01 * (9 - i), H * .53); b.fill(); } };
        b.fillStyle = vgrad(b, H * .1, H * .53, ['#2a1a3e', '#3a2450']); b.fillRect(0, H * .1, W, H * .43);
        const sp = b.createRadialGradient(W / 2, H * .3, 4, W / 2, H * .3, W * .5); sp.addColorStop(0, 'rgba(255,235,170,.35)'); sp.addColorStop(1, 'rgba(255,235,170,0)'); b.fillStyle = sp; b.fillRect(0, H * .1, W, H * .43);
        fold(0, W * .18, 1); fold(W, W * .82, -1);
        b.fillStyle = '#8a1626'; b.beginPath(); b.moveTo(0, H * .1); for (let i = 0; i <= 12; i++) b.quadraticCurveTo(W * (i + .5) / 12, H * .145, W * (i + 1) / 12, H * .1); b.lineTo(W, H * .085); b.lineTo(0, H * .085); b.fill();
        rr(b, -4, H * .53, W + 8, H * .025, 0, vgrad(b, H * .53, H * .555, ['#a06a3a', '#6b4423']), ink, 2);
        b.fillStyle = vgrad(b, H * .555, H, ['#241536', '#1a0f28']); b.fillRect(0, H * .555, W, H * .445);
        rr(b, W * .1, H * .058, W * .8, H * .052, 8, '#2b1a10', '#d4a64a', 3);
        dsText(b, 'CASINO DE SAINT-CÉRÉ', W / 2, H * .085, W * .052, '#ffe39a', {sh: 'rgba(255,170,40,.8)'});
      }
      g.drawImage(BG, 0, 0, W, H);
      // les ampoules de l'enseigne
      for (let i = 0; i < 18; i++) { const on = (Math.floor(t * 4) + i) % 3 !== 0; circ(g, W * (.115 + i * .77 / 17), H * .056, 2.4, on ? '#fff2b0' : '#6a5a3a'); circ(g, W * (.115 + i * .77 / 17), H * .112, 2.4, on ? '#6a5a3a' : '#fff2b0'); }
      // l'affiche du spectacle : « ??? » pendant l'écoute, puis l'artiste, le titre, l'année
      const px = W * .22, py = H * .17, pw = W * .56, ph2 = H * .3, rev = p === 'rev' || (p === 'end'), pk = p === 'play' && S.goT !== undefined ? Math.max(0, 1 - (t - S.goT) / .35) : 0;
      g.save(); g.translate(W / 2, py + ph2 / 2); g.scale(1 + pk * .06, 1 + pk * .06); g.translate(-W / 2, -(py + ph2 / 2));   // l'affiche saute quand l'extrait commence
      rr(g, px + 4, py + 5, pw, ph2, 10, 'rgba(0,0,0,.35)'); rr(g, px, py, pw, ph2, 10, rev ? '#fff6dc' : '#f4e3b8', ink, 3);
      rr(g, px + 8, py + 8, pw - 16, ph2 - 16, 6, null, rev ? '#c8333f' : '#8a5a32', 2);
      dsText(g, 'CE SOIR', W / 2, py + ph2 * .12, W * .04, '#8a1626', {f: DS.body, w: 900, sh: false});
      if (p === 'intro' && !clean) { dsText(g, 'Blind test', W / 2, py + ph2 * .45, W * .085, ink, {sh: false}); dsText(g, `${BT_N} extraits`, W / 2, py + ph2 * .66, W * .045, '#8a1626', {f: DS.body, w: 900, sh: false}); }
      else if (rev || clean) {
        dsText(g, art[0], W / 2, py + ph2 * .36, W * .075, ink, {sh: false, mw: pw - 24});
        dsText(g, `« ${tr[1]} »`, W / 2, py + ph2 * .58, W * .042, '#8a1626', {f: DS.body, w: 900, sh: false, mw: pw - 24});
        if (tr[2]) dsText(g, String(tr[2]), W / 2, py + ph2 * .74, W * .038, ink, {f: DS.body, w: 800, sh: false});
        if (art[2]) dsPill(g, W / 2, py + ph2 * .9, H * .03, 'Passé au Casino de Saint-Céré !', {fill: DS.gold});
      } else {
        dsText(g, '? ? ?', W / 2, py + ph2 * .42, W * .11, ink, {sh: false});
        if (S.mute[r] && p === 'play') { dsText(g, 'Pas de son pour celui-là :', W / 2, py + ph2 * .66, W * .032, '#8a1626', {f: DS.body, w: 800, sh: false}); dsText(g, `qui chante « ${tr[1]} » ?`, W / 2, py + ph2 * .78, W * .04, ink, {f: DS.body, w: 900, sh: false, mw: pw - 20}); }
        else dsText(g, p === 'ready' ? `Extrait ${r + 1}…` : art[1] === 'f' ? 'une chanteuse' : 'un chanteur', W / 2, py + ph2 * .7, W * .045, '#8a1626', {f: DS.body, w: 900, sh: false});
      }
      g.restore();
      // l'égaliseur (le vrai son si on l'a, sinon il danse en rythme)
      if (p === 'play' || p === 'rev') { const n = 14, bw = pw / n, d = BTA.an && S.src ? new Uint8Array(BTA.an.frequencyBinCount) : null; if (d) BTA.an.getByteFrequencyData(d);
        for (let i = 0; i < n; i++) { const v = d ? d[Math.min(d.length - 1, 1 + i * 2)] / 255 : (S.mute[r] || this.mode ? .15 + .1 * Math.abs(Math.sin(t * 5 + i)) : .25 + .5 * Math.abs(Math.sin(t * (6 + i % 4) + i * 1.7))), hh = H * .05 * v + 2;
          rr(g, px + i * bw + 2, py + ph2 + H * .012 + H * .05 - hh, bw - 4, hh, 2, `hsl(${40 - i * 2},90%,${55 + v * 20}%)`); } }
      // en haut : l'extrait, les points
      if (!clean) { dsPill(g, W * .04, H * .025, H * .036, p === 'intro' ? 'Blind test' : `Extrait ${r + 1}/${BT_N}`, {a: 'left', fill: DS.paper}); dsPill(g, W * .96, H * .025, H * .036, `${shown(t)} pts`, {a: 'right', fill: DS.gold}); }
      // les 4 noms
      const a = S.ans[r];
      for (let i = 0; i < 4; i++) {
        const [bx, by, bw, bh] = btn(i), name = p === 'intro' ? '…' : BT_ART[R0.ch[i]][0], mine = a && a.c === i, good = i === R0.ok, show = rev && !clean;
        const fill = show ? (good ? '#2fb35a' : mine ? '#e8453c' : '#f4ecd8') : mine ? DS.gold : p === 'play' && !a ? '#fffaf0' : '#e9e1cf';
        const press = mine && !show ? 2 : 0; g.globalAlpha = p === 'intro' ? .5 : show && !good && !mine ? .6 : 1;
        rr(g, bx, by + 4, bw, bh, 12, ink); rr(g, bx, by + press, bw, bh, 12, fill, ink, 2.5);
        for (const sx of [bx + bh * .42, bx + bw - bh * .42]) circ(g, sx, by + press + bh / 2, bh * .18, 'rgba(0,0,0,.12)');
        dsText(g, name, bx + bw / 2, by + press + bh / 2 + 1, Math.min(H * .034, W * .06), show && (good || mine) ? '#fff' : ink, {sh: false, mw: bw - bh * 1.2});
        if (show && good && a && a.c === i) dsText(g, `+${btPts(a.t)}`, bx + bw - bh * .9, by + bh / 2, H * .026, '#fff', {sh: 'rgba(0,0,0,.3)'});
        g.globalAlpha = 1;
        // les autres : qui a choisi ce nom (révélé à la fin de l'extrait)
        if (show) { let n = 0; for (const R of rivals) { if (R.rec) continue; const ra = rivAns(R, r); if (!ra || ra.c !== i) continue; dsPortrait(g, R.nm, bx + bh * .55 + n * bh * .55, by + bh / 2, bh * .24, {col: R.col}); n++; } }
      }
      // ceux qui ont déjà répondu (pendant l'écoute)
      if (p === 'play' && !clean) { let x = W * .06; for (const R of rivals) { if (R.rec) continue; const done = !!rivAns(R, r); g.globalAlpha = done ? 1 : .35; dsPortrait(g, R.nm, x, H * .955, W * .028, {col: R.col}); g.globalAlpha = 1; x += W * .075; } }
      if (!clean) dsText(g, 'Extraits : Deezer', W * .96, H * .985, W * .026, 'rgba(255,255,255,.5)', {a: 'right', f: DS.body, w: 700, sh: false});
      if (!clean && p === 'play' && BTA.ctx && BTA.ctx.state !== 'running' && !this.mode) { const k2 = .5 + .5 * Math.sin(t * 6); dsPill(g, W / 2, H * .515, H * .036, 'Touche l’écran pour avoir le son', {fill: hexA('#ffd23f', .7 + .3 * k2)}); }
      fx.draw(g); ban.draw(g, W, H * .36, dt, W * .07); drawPops(g, dt);
    },
    value,
    live: () => value(),
    scoreTxt: () => `${ic('music-notes')} ${value()} pts`,
    endTxt: v => v > 0 ? `${v} points` : 'Aucune bonne réponse…',
    snap: t => [t, value(), ...S.ans.map(a => a ? a.c * 10000 + Math.round(a.t * 100) : -1)],
    apply(a) { for (let r = 0; r < BT_N; r++) { const c = a[2 + r]; S.ans[r] = c >= 0 ? {c: Math.floor(c / 10000), t: (c % 10000) / 100} : null; } },
    ai(v, salt = 1) {                                          // un bot : ses bonnes réponses (et quand) font pile v ; les autres sont fausses (ou rien)
      const rr2 = seedR(cfg, 303 + salt), Pl = P || btPlan(cfg.seed); v = Math.max(0, Math.round(v));
      const m = v < 100 ? 0 : Math.max(Math.ceil(v / 500), Math.min(BT_N, Math.floor(v / 100), Math.max(1, Math.round(v / 300))));   // combien de bonnes réponses
      const rounds = Pl.map((x, i) => i).sort(() => rr2() - .5), good = rounds.slice(0, m), pts = good.map(() => 100); let rest = v - 100 * m;
      for (let guard = 0; rest > 0 && guard < 200; guard++) { const i = Math.floor(rr2() * m), add = Math.min(rest, 400 - (pts[i] - 100), 1 + Math.floor(rr2() * 160)); if (add > 0) { pts[i] += add; rest -= add; } }
      const ev = [];
      Pl.forEach((x, r) => { const gi = good.indexOf(r);
        if (gi >= 0) { const tt = Math.round((BT_WIN - (pts[gi] - 100) / BT_PTS) * 100) / 100; ev.push({r, c: x.ok, t: tt, at: btA(r) + tt}); }
        else if (rr2() < .75) { const tt = Math.round((2 + rr2() * 7) * 100) / 100, c = (x.ok + 1 + Math.floor(rr2() * 3)) % 4; ev.push({r, c, t: tt, at: btA(r) + tt}); } });
      plan = {v, ev: ev.sort((a2, b2) => a2.at - b2.at)};
    },
    ghostly() { this._ghost = true; this.mode = 'ai'; },
    state: () => S,
    endT: () => BT_END,
  };
}
PLACE_GAMES.blindtest = {
  ghostRec: r => r.k,
  name: 'Le blind test du Casino', rule: 'Au Casino de Saint-Céré sont passés Aznavour, Brel, Brassens, Nougaro, Dalida, Johnny, Claude François, Polnareff, Serge Lama, Mouloudji… Huit extraits de chansons françaises (des années 40 aux années 80) : trouve qui chante parmi quatre noms (que des chanteuses quand c’est une chanteuse, que des chanteurs quand c’est un chanteur). Plus tu réponds vite, plus tu marques ; une seule réponse par extrait. Extraits musicaux : Deezer.',
  cfg: () => ({seed: Math.floor(R() * 2e9)}),
  pre: cfg => btLoad(btIds(cfg), () => {}),             // dès que le jeu est connu (pendant le compte à rebours) : les extraits commencent à arriver
  ok: v => Math.round(mgNum(v, 0, BT_N * (100 + BT_WIN * BT_PTS), 0)), key: v => v,
  fmt: v => `${v} pts`, sub: () => `sur ${BT_N} extraits`,
  bot: () => { const sk = .4 + R() * .4; let s = 0; for (let i = 0; i < BT_N; i++) if (R() < sk) s += btPts(1.5 + R() * 8); return s; },
  sim: (v, c, t) => t >= BT_END * 1000 ? {fin: v} : {v: Math.round(v * Math.max(0, t / 1000 - BT_GO) / (BT_N * BT_R))},
  dur: () => BT_END * 1000,
  viz: s => `<span class="mv-txt">${ic('music-notes')} ${s.fin !== undefined ? s.fin : s.v || 0} pts</span>`,
  scene: blindScene,
};
window.__btT = {btPlan, BT_ART, BT_TR};   // crochets de test (comme window.__chT)
