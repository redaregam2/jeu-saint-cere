// ================================================================ L'ÉCRAN D'AVANT-PARTIE, façon Mario Party
// En haut : le nom du jeu, son lieu et le type de partie (duel, tout le monde, arcade).
// À gauche : la démo — le vrai jeu, joué par un bot, en boucle, comme une vidéo — et « Essayer » pour s'entraîner
// au doigt pendant qu'on attend (l'essai ne compte pas).
// À droite : « Comment jouer » en deux lignes, les gestes, et le but. En bas : les joueurs, qui passent « Prêt ! »
// un par un, et le gros bouton. La règle complète reste à un toucher.
const GUIDE = {
  chrono: {how: 'L’aiguille part, puis tu ne la vois plus : compte dans ta tête et touche pile au temps demandé. 3 manches, de plus en plus de distractions.', ctl: [['hand-tap', 'Touche pile au bon moment'], ['eye-slash', 'L’aiguille se cache']], goal: 'Le plus petit écart sur les 3 manches'},
  tireuse: {how: 'Garde le doigt appuyé pour remplir la pinte, et lâche pile sur le trait. Ça monte de plus en plus vite !', ctl: [['hand-grabbing', 'Maintiens pour tirer'], ['hand-withdraw', 'Lâche sur le trait']], goal: 'Au plus près du trait : si ça déborde, perdu'},
  quad: {how: 'Tape l’écran le plus vite possible pendant 5 secondes : à chaque tape, ton quad avance.', ctl: [['hand-tap', 'Tape, tape, tape !'], ['hand-peace', 'À deux doigts : plus vite']], goal: 'Le plus de tapes en 5 secondes'},
  degaine: {how: 'Ne bouge pas… Attends le signal « SANTÉ ! », puis touche l’écran le plus vite possible.', ctl: [['hourglass', 'Attends le signal'], ['hand-tap', 'Touche !']], goal: 'Le plus rapide (trop tôt : faux départ)'},
  commande: {how: 'La commande s’affiche 3 secondes. Ensuite, refais-la dans l’ordre, sans te tromper.', ctl: [['eye', 'Mémorise la commande'], ['hand-tap', 'Touche les boissons dans l’ordre']], goal: 'Tout juste, et le plus vite'},
  chifoumi: {how: 'Pierre, feuille ou ciseaux : choisis ta main avant la fin du compte.', ctl: [['hand-fist', 'Pierre'], ['hand-palm', 'Feuille'], ['hand-peace', 'Ciseaux']], goal: 'Égalité : on rejoue'},
  attrape: {how: 'Des pintes tombent du ciel : déplace ton plateau pour les attraper. Évite le lait !', ctl: [['hand-swipe-right', 'Glisse pour bouger le plateau']], goal: 'Le plus de pintes (le lait : −2)'},
  pong: {how: '6 balles pour 6 gobelets. Pose le doigt sur la balle, glisse vers le haut et lâche.', ctl: [['arrow-fat-up', 'Glisse vers les gobelets'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de gobelets (attention au vent)'},
  tape: {how: 'Des pintes sortent des fenêtres du Café Maury : tape-les avant qu’elles ne rentrent.', ctl: [['hand-tap', 'Tape les pintes'], ['warning', 'Jamais les flics !']], goal: 'Le plus de pintes tapées'},
  pyramide: {how: 'Une pinte glisse au-dessus de la pile : touche pour la lâcher. Ce qui dépasse tombe.', ctl: [['hand-tap', 'Touche pour lâcher']], goal: 'La pile la plus haute (12 étages max)'},
  chaises: {how: 'La terrasse s’affiche 3 secondes, puis le rideau tombe : combien y avait-il de chaises ?', ctl: [['eye', 'Compte vite'], ['hand-tap', 'Choisis le nombre']], goal: 'Pile juste : 3 pts · à 1 près : 1 pt'},
  moussette: {how: 'Appuie pour nager, lâche pour t’arrêter. Quand Moussette se retourne avec sa lampe, ne bouge plus !', ctl: [['hand-grabbing', 'Maintiens : tu nages'], ['hand-withdraw', 'Lâche : tu t’arrêtes']], goal: 'Nager le plus loin en 24 secondes'},
  tennis: {how: 'Le côté où arrive la balle s’allume : touche-le quand le rond devient vert.', ctl: [['hand-tap', 'Touche le côté allumé'], ['check-circle', 'Rond doré : balle plus rapide']], goal: 'En duel : premier à 5 points'},
  courses: {how: 'Retiens la liste de courses, puis touche dans le rayon tout ce qui y était.', ctl: [['eye', 'Mémorise la liste'], ['hand-tap', 'Touche les produits']], goal: 'Le plus de bons produits (intrus : −1)'},
  basket: {how: 'Glisse le ballon vers le panier et lâche : la longueur du geste règle la force. Le cercle est large !', ctl: [['arrow-fat-up', 'Glisse vers le panier'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de points (3 de suite : EN FEU)'},
  salto: {how: 'Appuie : tu sautes et tu tournes en boule. Lâche pour t’ouvrir, et entre dans l’eau bien droit.', ctl: [['hand-grabbing', 'Maintiens : tu tournes'], ['hand-withdraw', 'Lâche dans le vert']], goal: 'Les demi-tours, puis les truites'},
  transfo: {how: 'Glisse le ballon vers les poteaux : la longueur règle la force, la direction règle la visée.', ctl: [['arrow-fat-up', 'Glisse vers les poteaux'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de transformations sur 5'},
  tampon: {how: 'Les papiers défilent : tamponne seulement ceux qui sont en règle. Gare aux défauts !', ctl: [['hand-tap', 'Touche pour tamponner']], goal: 'Bon papier +1 · mauvais −2'},
  balance: {how: 'Touche les cagettes pour remplir le plateau jusqu’au poids demandé, puis « C’est pesé ! ».', ctl: [['hand-tap', 'Ajoute des produits'], ['arrow-counter-clockwise', 'Trop lourd ? Retirer ou Vider'], ['check-circle', 'C’est pesé !']], goal: 'Le poids le plus juste'},
  prisonnier: {how: 'L’équipe d’en face te vise : glisse le doigt pour esquiver les ballons, au dernier moment.', ctl: [['hand-swipe-right', 'Glisse pour bouger']], goal: 'Tenir 20 secondes (3 vies)'},
  controle: {how: 'Interro de calcul mental : touche la bonne réponse parmi 4, le plus vite possible.', ctl: [['brain', 'Calcule'], ['hand-tap', 'Touche la réponse']], goal: 'Bonne +1 · fausse −1 · 20 secondes'},
  guetteur: {how: 'Du haut des tours, trouve dans la foule du marché le pote qu’on te demande.', ctl: [['binoculars', 'Cherche dans la foule'], ['hand-tap', 'Touche-le']], goal: 'Le plus rapide (erreur : +1,5 s)'},
  vitrail: {how: 'Tourne les anneaux de la rosace pour reformer les pétales, puis remets droits les carreaux de la fenêtre.', ctl: [['arrows-clockwise', 'Fais tourner les anneaux'], ['hand-tap', 'Touche les carreaux']], goal: 'Le plus vite possible'},
};
const PREP = {el: null, list: null, ok: null, kind: null};

// ---------------------------------------------------------------- les démos des jeux sans écran dessiné (même taille que les autres)
const ptx = (g, s, x, y, size, col, stroke = '#1a0e07') => { g.font = `400 ${size}px "Titan One"`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = Math.max(3, size / 5); g.strokeStyle = stroke; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
const ptap = (g, x, y, on, t) => {                       // le doigt : un rond blanc, et l'onde quand il appuie
  g.save(); g.fillStyle = on ? '#ffffffee' : '#ffffff77'; g.beginPath(); g.arc(x, y, on ? 21 : 17, 0, 7); g.fill();
  if (on) { const k = (t * 2.2) % 1; g.strokeStyle = `rgba(255,255,255,${(1 - k).toFixed(2)})`; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 24 + k * 26, 0, 7); g.stroke(); }
  g.restore();
};
const DEMO2D = {
  tireuse(g, W, H, t, c, v) {
    barBg(g, W, H, '#4c2b16', '#1e1009');
    const ms = t * 1000, s = MINI.tireuse.sim(v, c, ms), fin = s.fin !== undefined, lv = fin ? (v > 100 ? 104 : v) : s.v || 0;
    g.fillStyle = '#7b3b1d'; rrect(g, W / 2 - 7, 18, 14, 40, 6); g.fill();
    g.fillStyle = '#c9cdd3'; rrect(g, W / 2 - 62, 52, 124, 26, 11); g.fill(); g.fillStyle = '#9aa1a9'; g.fillRect(W / 2 - 9, 76, 18, 36);
    const gx = W / 2 - 74, gy = 176, gw = 148, gh = 300, fh = gh * Math.min(100, lv) / 100;
    g.fillStyle = '#ffffff1c'; rrect(g, gx, gy, gw, gh, 16); g.fill();
    if (!fin && ms > 700) { g.fillStyle = '#ffc94acc'; g.fillRect(W / 2 - 4, 112, 8, gy + gh - fh - 112); }
    if (fh > 1) {
      const gr = g.createLinearGradient(0, gy + gh - fh, 0, gy + gh); gr.addColorStop(0, '#ffcb4d'); gr.addColorStop(1, '#df8913');
      g.fillStyle = gr; rrect(g, gx + 5, gy + gh - fh, gw - 10, fh - 5, 12); g.fill();
      g.fillStyle = '#fffaf2'; rrect(g, gx + 5, gy + gh - fh - 13, gw - 10, 18, 9); g.fill();
    }
    if (fin && v > 100) { g.fillStyle = '#fffaf2'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(gx + 10 + i * 32, gy - 8 + (i % 2) * 6, 16, 0, 7); g.fill(); } rrect(g, gx - 6, gy, 14, 120, 7); g.fill(); }
    g.strokeStyle = '#ffffffaa'; g.lineWidth = 4; rrect(g, gx, gy, gw, gh, 16); g.stroke();
    const ly = gy + gh - gh * c.line / 100; g.setLineDash([10, 7]); g.strokeStyle = '#ff4d3a'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(gx - 14, ly); g.lineTo(gx + gw + 14, ly); g.stroke(); g.setLineDash([]);
    ptx(g, 'le trait', gx + gw - 18, ly - 18, 17, '#ff9a7c');
    ptx(g, fin ? (v > 100 ? 'Ça déborde !' : MINI.tireuse.fmt(v, c)) : ms < 700 ? 'Appuie…' : 'Maintiens…', W / 2, 520, fin ? 30 : 26, fin ? (v > 100 ? '#ff7a66' : '#ffd24b') : '#ffffff');
    ptap(g, W / 2, 565, !fin && ms > 300, t);
  },
  quad(g, W, H, t, c, v) {
    barBg(g, W, H, '#8cc152', '#4d7a2c');
    const ms = t * 1000, s = MINI.quad.sim(v, c, ms), fin = s.fin !== undefined, n = fin ? v : s.v || 0;
    g.fillStyle = '#b38c5d'; rrect(g, 14, 196, W - 28, 118, 22); g.fill();
    g.strokeStyle = '#ffffff66'; g.lineWidth = 4; g.setLineDash([16, 14]); g.beginPath(); g.moveTo(26, 255); g.lineTo(W - 26, 255); g.stroke(); g.setLineDash([]);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#222' : '#fff'; g.fillRect(W - 44 + j * 10, 200 + i * 14, 10, 14); }
    const x = 30 + (W - 150) * Math.min(1, n / 45);
    if (QUADIMG.complete && QUADIMG.naturalWidth) g.drawImage(QUADIMG, x, 214, 88, 80);
    if (!fin) for (let i = 0; i < 3; i++) { g.fillStyle = '#c9b08a99'; g.beginPath(); g.arc(x - 8 - i * 14, 286 - i * 4 + Math.sin(t * 20 + i) * 3, 8 - i * 2, 0, 7); g.fill(); }
    ptx(g, String(n), W / 2, 110, 66, '#ffd24b'); ptx(g, 'tapes', W / 2, 160, 22, '#ffffff');
    g.fillStyle = '#00000044'; rrect(g, 30, 340, W - 60, 14, 7); g.fill(); g.fillStyle = '#ffd24b'; rrect(g, 30, 340, (W - 60) * Math.max(0, 1 - ms / 5000), 14, 7); g.fill();
    if (fin) ptx(g, 'Arrivé !', W / 2, 440, 38, '#ffffff');
    else { const k = Math.floor(t * 9) % 2; ptap(g, W / 2 - 44, 480, k === 0, t); ptap(g, W / 2 + 44, 480, k === 1, t + .3); ptx(g, 'TAPE !', W / 2, 545, 30, '#ffffff'); }
  },
  degaine(g, W, H, t, c, v) {
    const ms = t * 1000, sig = ms >= c.delay, hit = v >= 9999 ? c.delay - 500 : c.delay + v, done = ms >= hit;
    barBg(g, W, H, sig ? '#ffb43a' : '#45294d', sig ? '#c2401f' : '#171021');
    emo(g, 'cowboy', W / 2, 220, 170);
    if (!sig && !done) ptx(g, 'Attends…', W / 2, 410, 40, '#ffffff');
    if (sig) ptx(g, 'SANTÉ !', W / 2, 410, 60, '#ffe066');
    if (done) { ptap(g, W / 2, 500, ms - hit < 300, t); ptx(g, v >= 9999 ? 'Faux départ !' : v + ' ms', W / 2, 560, 30, v >= 9999 ? '#ff7a66' : '#ffffff'); }
  },
  commande(g, W, H, t, c, v) {
    barBg(g, W, H, '#43234c', '#1c0e22');
    const ms = t * 1000, n = Math.floor(v / 10000), seq = c.seq;
    if (ms < 3000) {
      ptx(g, 'Retiens', W / 2, 70, 34, '#ffd24b'); ptx(g, 'la commande !', W / 2, 108, 26, '#ffffff');
      seq.forEach((d, i) => emo(g, DRINK[d], 70 + (i % 3) * 100, 230 + Math.floor(i / 3) * 110, 78));
      g.fillStyle = '#00000055'; rrect(g, 40, 430, W - 80, 14, 7); g.fill(); g.fillStyle = '#ffd24b'; rrect(g, 40, 430, (W - 80) * (1 - ms / 3000), 14, 7); g.fill();
      return;
    }
    const k = Math.floor((ms - 3000) / 560), got = Math.min(k, n), bad = k > n && n < 6;
    ptx(g, 'Refais-la dans l’ordre', W / 2, 66, 21, '#ffffff');
    for (let i = 0; i < 6; i++) {
      const x = 34 + i * 54, y = 128; g.fillStyle = '#ffffff1f'; rrect(g, x - 22, y - 24, 44, 48, 10); g.fill();
      if (i < got) emo(g, DRINK[seq[i]], x, y, 38);
      if (bad && i === n) ptx(g, '✕', x, y, 30, '#ff5a4a');
    }
    const tgt = seq[Math.min(5, got)];
    DRINK.forEach((d, i) => {
      const x = W / 2 + (i % 2 ? 72 : -72), y = 300 + Math.floor(i / 2) * 140, on = k <= n && k < 6 && i === tgt && (ms - 3000) % 560 < 260;
      g.fillStyle = on ? '#ffd24b' : '#ffffff26'; rrect(g, x - 62, y - 58, 124, 116, 22); g.fill(); emo(g, d, x, y, 78);
      if (on) ptap(g, x + 26, y + 30, true, t);
    });
    if (k > n) ptx(g, n === 6 ? 'Parfait !' : 'Raté !', W / 2, 560, 32, n === 6 ? '#7cf08a' : '#ff7a66');
  },
  chifoumi(g, W, H, t, c, v) {
    barBg(g, W, H, '#2b4170', '#131d38');
    const ms = t * 1000, shake = ms < 1200, other = HANDS.find(h => beats(v, h)) || HANDS[0], dy = shake ? -Math.abs(Math.sin(ms / 400 * Math.PI)) * 44 : 0;
    g.save(); g.translate(W / 2, 170 - dy); g.rotate(Math.PI); emo(g, shake ? 'pierre' : other, 0, 0, 130); g.restore();
    emo(g, shake ? 'pierre' : v, W / 2, 420 + dy, 130);
    ptx(g, shake ? ['Chi…', 'Fou…', 'Mi !'][Math.min(2, Math.floor(ms / 400))] : 'Gagné !', W / 2, 295, 40, shake ? '#ffffff' : '#7cf08a');
  },
};

// ---------------------------------------------------------------- la démo : le vrai jeu joué par un bot, en boucle ; « Essayer » pour s'entraîner
function mgDemo(box, g) {
  const cv = box.querySelector('canvas'), mk = TV_SCENE[g.id], d2 = DEMO2D[g.id];
  if (!cv || (!mk && !d2)) { box.parentNode.classList.add('none'); return; }
  const W = TVW, H = TVH, dpr = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth || 160, k = w * dpr / W;
  cv.width = Math.round(w * dpr); cv.height = Math.round(w * H / W * dpr); cv.style.height = Math.round(w * H / W) + 'px';
  const ctx = cv.getContext('2d'); ctx.setTransform(k, 0, 0, k, 0, 0);
  const tag = box.querySelector('.pp-tag'), scEl = box.querySelector('.pp-sc'), bar = box.querySelector('.pp-bar b'), tryB = box.parentNode.querySelector('.pp-try');
  const S = {mode: 'demo', sc: null, pp: [], cfg: null, v: 0, t0: 0, end: 1, hold: 0, txt: ''};
  const who = () => (typeof me !== 'undefined' && PERSO[me]) ? me : 'Reda';
  const run = f => { const keep = pops, R0 = R; pops = S.pp; R = Math.random; try { return f(); } catch (e) { return null; } finally { R = R0; pops = keep; } };
  const demo = () => run(() => {
    S.mode = 'demo'; S.hold = 0; S.pp.length = 0; S.cfg = g.cfg ? g.cfg() : {};
    let best = null;
    for (let i = 0; i < 3; i++) { const v = g.ok(g.bot(S.cfg, {n: 'Démo', bot: true}), S.cfg); if (best === null || g.key(v, S.cfg) > g.key(best, S.cfg)) best = v; }
    S.v = best;
    if (mk) { S.sc = mk(S.cfg, {n: who(), bot: true}, () => {}); S.sc.init(W, H); S.sc.mode = 'ai'; S.sc.ai(best, 3); S.end = S.sc.endT ? S.sc.endT() : g.dur(best, S.cfg) / 1000; }
    else S.end = g.dur(best, S.cfg) / 1000 + .3;
    S.t0 = performance.now();
    tag.innerHTML = `${ic('play')} Démo`; box.classList.remove('try'); if (tryB) tryB.innerHTML = `${ic('hand-tap')} Essayer`;
  });
  const practice = () => run(() => {
    S.mode = 'try'; S.hold = 0; S.pp.length = 0; S.cfg = g.cfg ? g.cfg() : {};
    S.sc = mk(S.cfg, {n: who()}, () => {}); S.sc.init(W, H); S.t0 = performance.now();
    tag.innerHTML = `${ic('hand-tap')} Entraînement`; box.classList.add('try'); if (tryB) tryB.innerHTML = `${ic('play')} Revoir la démo`;
  });
  if (tryB) { if (!mk) tryB.hidden = true; else tryB.addEventListener('click', e => { e.stopPropagation(); S.mode === 'try' ? demo() : practice(); }); }
  const pos = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * W / b.width, (e.clientY - b.top) * H / b.height]; };
  const tNow = () => (performance.now() - S.t0) / 1000;
  cv.addEventListener('pointerdown', e => { if (S.mode !== 'try' || S.hold) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* rien */ } run(() => S.sc.down && S.sc.down(...pos(e), tNow())); });
  cv.addEventListener('pointermove', e => { if (S.mode === 'try' && !S.hold) run(() => S.sc.move && S.sc.move(...pos(e))); });
  cv.addEventListener('pointerup', e => { if (S.mode === 'try' && !S.hold) run(() => S.sc.up && S.sc.up(...pos(e), tNow())); });
  cv.addEventListener('contextmenu', e => e.preventDefault());
  let last = performance.now();
  const frame = now => {
    if (!box.isConnected) return;
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    let t = (now - S.t0) / 1000;
    run(() => {
      if (S.mode === 'try') {
        if (!S.hold) { S.sc.step(dt, t); if (t >= S.sc.dur || S.sc.over) { S.hold = now; const v = S.sc.value(t); S.txt = 'Essai : ' + S.sc.endTxt(v); } }
        ctx.clearRect(0, 0, W, H); S.sc.draw(ctx, S.hold ? (S.hold - S.t0) / 1000 : t, !!S.hold);
        if (S.hold) { ctx.fillStyle = '#000a'; ctx.fillRect(0, 0, W, H); ptx(ctx, 'Fin de l’essai', W / 2, H / 2 - 24, 30, '#ffd24b'); ptx(ctx, S.txt.replace('Essai : ', ''), W / 2, H / 2 + 22, 26, '#ffffff'); }
        bar.style.width = Math.max(0, 100 - t / S.sc.dur * 100) + '%';
        const st = S.sc.scoreTxt(); if (st !== scEl._t) { scEl._t = st; scEl.innerHTML = st; }
        if (S.hold && now - S.hold > 2200) demo();
        return;
      }
      const done = t >= S.end;
      if (done && !S.hold) S.hold = now;
      const tt = done ? S.end : t;
      ctx.clearRect(0, 0, W, H);
      if (mk) { if (!done) S.sc.step(dt, tt); S.sc.draw(ctx, tt, done); const st = done ? esc(g.fmt(S.v, S.cfg)) : S.sc.scoreTxt(); if (st !== scEl._t) { scEl._t = st; scEl.innerHTML = st; } }
      else { d2(ctx, W, H, tt, S.cfg, S.v); if (scEl._t !== '') { scEl._t = ''; scEl.innerHTML = ''; } }
      bar.style.width = Math.min(100, tt / S.end * 100) + '%';
      if (S.hold && now - S.hold > 1900) demo();
    });
    requestAnimationFrame(frame);
  };
  demo(); requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- l'écran lui-même
// o : {kind: 'duel' | 'all' | 'arcade', pl, sub, mode: 'ready' | 'watch' | 'arcade', note, rec, fly, vs}
function mgPrepShow(g, o) {
  const G = GUIDE[g.id] || {how: g.rule, ctl: [], goal: ''};
  const kind = o.kind || PREP.kind || (o.pl && o.pl.length === 2 ? 'duel' : 'all');
  const [kt, kc, ki] = {duel: ['Duel', 're', 'sword'], all: ['Tout le monde', 'bl', 'users-three'], arcade: ['Arcade', 'pu', 'game-controller']}[kind] || ['Mini-jeu', 'pu', 'game-controller'];
  const act = o.mode === 'ready' ? `<button type="button" class="main pp-go">Je suis prêt !</button><small class="pp-auto">Ça commence tout seul dans <b>20</b> s</small>`
    : o.mode === 'arcade' ? `<p class="pp-rec">${o.rec ? ic('trophy') + ' Ton record : <b>' + esc(o.rec.txt) + '</b>' : 'Pas encore de record : à toi de jouer !'}</p><button type="button" class="main pp-go">Jouer !</button>
      ${o.vs ? `<button type="button" class="main pp-vsb" data-vs>${ic('tennis-ball')} Match contre un bot <small>premier à 5 points</small></button>` : ''}
      <div class="btns">${o.fly ? `<button type="button" data-fly>${ic('map-pin')} Revoir l’arrivée</button>` : ''}<button type="button" data-back>← Les autres jeux</button></div>`
    : `<p class="pp-wait">${o.note || 'On attend les joueurs…'}</p>`;
  const el = mgShow(`<div class="pp k-${kc}">
    <div class="pp-top"><span class="pp-ico">${g.ico}</span><div class="pp-tt${g.name.length > 17 ? ' long' : ''}"><b>${esc(g.name)}</b>${mgWhere(g.id) ? `<small>${ic('map-pin')} ${esc(mgWhere(g.id))}</small>` : ''}</div><span class="pp-kind">${ic(ki)} ${kt}</span></div>
    <div class="pp-mid">
      <div class="pp-dcol"><div class="pp-demo"><canvas></canvas><span class="pp-tag"></span><span class="pp-sc"></span><i class="pp-bar"><b></b></i></div><button type="button" class="pp-try"></button></div>
      <div class="pp-how"><h4>Comment jouer</h4><p>${esc(G.how)}</p><ul class="pp-ctl">${G.ctl.map(([i, t]) => `<li>${bdg(i, 'ye')}<span>${esc(t)}</span></li>`).join('')}</ul>${G.goal ? `<p class="pp-goal">${ic('trophy')} <span>${esc(G.goal)}</span></p>` : ''}
        <details class="pp-full"><summary>Toute la règle</summary><p>${esc(g.rule)}</p>${g.leg ? `<p class="mg-leg">${g.leg}</p>` : ''}</details></div>
    </div>
    ${o.sub ? `<p class="pp-sub">${esc(o.sub)}</p>` : ''}
    <div class="pp-pl"></div>
    <div class="pp-act">${act}</div></div>`, 'prep');
  el.dataset.prep = g.id; el._o = o;
  if (o.mode !== 'arcade') { PREP.el = el; PREP.g = g; }
  prepRow(el);
  // la démo prend toute la hauteur disponible (format portrait du jeu), la règle se range à côté
  const mid = el.querySelector('.pp-mid'), col = el.querySelector('.pp-dcol');
  const wMax = mid.clientWidth * .58, hAv = mid.clientHeight - 16 - 44;
  col.style.width = Math.round(Math.max(120, Math.min(wMax, hAv * TVW / TVH))) + 'px';
  mgDemo(el.querySelector('.pp-demo'), g);
  return el;
}
// les joueurs, en bas : chacun passe « Prêt ! » (les bots tout de suite)
function prepRow(el) {
  el = el || PREP.el; if (!el || !el.isConnected) return;
  const box = el.querySelector('.pp-pl'); if (!box) return;
  const o = el._o || {}, useList = PREP.el === el && PREP.list;
  const ent = useList ? PREP.list.map((e, i) => ({p: e.p, role: e.role, ok: PREP.ok[i]})) : (o.pl || []).map(p => ({p, role: 'ready', ok: o.mode === 'arcade'}));
  if (o.mode === 'arcade') { box.hidden = true; return; }
  const play = ent.filter(e => e.role !== 'bet'), fans = ent.filter(e => e.role === 'bet');
  const card = e => {
    const away = !e.ok && typeof NET !== 'undefined' && NET && NET.away && NET.away(e.p.n);
    const st = e.ok ? (e.role === 'bet' ? 'a parié' : 'Prêt !') : away ? 'déconnecté…' : e.role === 'bet' ? 'parie…' : e.p.bot ? 'Prêt !' : 'lit la règle…';
    return `<div class="pp-p${e.ok ? ' ok' : ''}${e.role === 'bet' ? ' fan' : ''}${mgMine(e.p) ? ' me' : ''}" style="--pc:${PERSO[e.p.n] ? PERSO[e.p.n].c : '#888'}">${PERSO[e.p.n] ? faceHTML(e.p.n) : ''}<b>${esc(e.p.n)}</b><span>${e.ok && e.role !== 'bet' ? ic('check') + ' ' : ''}${st}</span>${e.ok && e.role !== 'bet' ? '<i class="pp-ok">OK !</i>' : ''}</div>`;
  };
  const h = (play.length === 2 && (PREP.kind === 'duel' || o.kind === 'duel') ? card(play[0]) + '<em class="pp-vs">VS</em>' + card(play[1]) : play.map(card).join(''))
    + (fans.length ? `<div class="pp-fans">${ic('coins')} ${fans.map(card).join('')}</div>` : '');
  if (box._h !== h) { box._h = h; box.innerHTML = h; }
}
// « je suis prêt » : le bouton se calme, la démo continue, on attend les autres
function prepMine(el, txt) {
  el = el || PREP.el; if (!el || !el.isConnected) return;
  const b = el.querySelector('.pp-go'); if (b) { b.disabled = true; b.classList.add('done'); b.innerHTML = `${ic('check')} Prêt ! ${txt ? `<small>${txt}</small>` : ''}`; }
  const a = el.querySelector('.pp-auto'); if (a) a.textContent = 'On attend les autres… tu peux t’entraîner en attendant';
}
