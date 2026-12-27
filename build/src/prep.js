// ================================================================ L'ÉCRAN D'AVANT-PARTIE, façon Mario Party
// En haut : le nom du jeu, son lieu et le type de partie (duel, tout le monde, arcade).
// À gauche : la démo — le vrai jeu, joué par un bot, en boucle, comme une vidéo — et « Essayer » pour s'entraîner
// au doigt pendant qu'on attend (l'essai ne compte pas).
// À droite : « Comment jouer » en deux lignes, les gestes, et le but. En bas : les joueurs, qui passent « Prêt ! »
// un par un, et le gros bouton. La règle complète reste à un toucher.
const GUIDE = {
  chrono: {how: 'L’objectif s’affiche en grand (« pile 4 secondes »), puis TOP : l’aiguille part et se cache vite. Compte dans ta tête et touche pile au temps demandé. 3 manches, de plus en plus de distractions.', ctl: [['hand-tap', 'Touche pile au bon moment'], ['eye-slash', 'L’aiguille se cache']], goal: 'Le plus petit écart sur les 3 manches'},
  tireuse: {how: 'La pinte pêche de Reda, la blonde de Quentin, le maté de Nathan, le Perrier tranche de Lucas V. Maintiens pour verser, lâche avant le trait : la mousse monte encore.', ctl: [['hand-grabbing', 'Maintiens pour verser'], ['hand-withdraw', 'Lâche avant le trait']], goal: 'Le plus près du trait, 4 verres'},
  quad: {how: 'Tape pour mettre les gaz : en alternant gauche et droite, ça pousse plus fort. Pendant un saut, LÂCHE tout pour une réception parfaite. Gare à la boue !', ctl: [['hand-tap', 'Tape gauche-droite'], ['hand-withdraw', 'Lâche pendant les sauts']], goal: 'Le meilleur chrono sur 540 m (30 à 40 s)'},
  degaine: {how: 'Quatre duels place du Mercadial. Au signal « SANTÉ ! », touche l’écran le plus vite possible. « SAUCISSE ! », « SAMEDI ! »… ce sont des pièges.', ctl: [['hourglass', 'Attends le vrai signal'], ['hand-tap', 'Touche !']], goal: 'Le plus rapide sur 4 duels'},
  commande: {how: 'Un pote passe commande : retiens le carnet, puis touche les bonnes boissons (dans n’importe quel ordre). 3, puis 4, puis 5 boissons. Manche 3 : l’étagère bouge !', ctl: [['eye', 'Retiens le carnet'], ['hand-tap', 'Sers les boissons']], goal: 'Le plus de boissons justes'},
  chifoumi: {how: 'Pierre, feuille ou ciseaux : choisis ta main avant la fin du compte.', ctl: [['hand-fist', 'Pierre'], ['hand-palm', 'Feuille'], ['hand-peace', 'Ciseaux']], goal: 'Égalité : on rejoue'},
  attrape: {how: 'Il pleut des pintes sur le jardin public ! Déplace le serveur sous les pintes. Dorée : +3, la tournée : +5. Le plateau XXL élargit tout.', ctl: [['hand-swipe-right', 'Glisse pour bouger le serveur']], goal: 'Le plus de points'},
  pong: {how: 'Pose le doigt sur la balle et glisse vers le haut : les pointillés montrent où elle tombe, mais sans le vent. Regarde le drapeau, vise un peu à côté, et lâche.', ctl: [['arrow-fat-up', 'Glisse : plus loin, plus fort'], ['wind', 'Corrige le vent'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de gobelets (doré ×2)'},
  tape: {how: 'Les volets du Café Maury s’ouvrent : tape les potes qui lèvent leur pinte. Au milieu : « Tournée générale ! », toutes les fenêtres s’ouvrent.', ctl: [['hand-tap', 'Tape les potes'], ['warning', 'Jamais les gendarmes !']], goal: 'Le plus de points'},
  pyramide: {how: 'Un plateau de pintes glisse au-dessus de la pile : touche pour le lâcher. Ce qui dépasse tombe. Pile dessus = « Parfait ! », et 3 parfaits le font regrandir.', ctl: [['hand-tap', 'Touche pour lâcher']], goal: 'La tour la plus haute'},
  chaises: {how: 'La terrasse s’affiche quelques secondes, puis le store tombe : combien y avait-il de chaises ? 5 manches, de plus en plus dures.', ctl: [['eye', 'Compte vite'], ['hand-tap', 'Tape le nombre']], goal: 'Pile juste : 3 pts · à 1 près : 1 pt'},
  moussette: {how: 'Appuie pour nager, lâche pour t’arrêter. Quand Moussette se retourne avec sa lampe, ne bouge plus !', ctl: [['hand-grabbing', 'Maintiens : tu nages'], ['hand-withdraw', 'Lâche : tu t’arrêtes']], goal: 'Nager le plus loin en 30 secondes'},
  tennis: {how: 'La machine lance-balles envoie à gauche ou à droite : touche le côté allumé quand le rond devient vert. Une chandelle ? Glisse vers le haut pour smasher !', ctl: [['hand-tap', 'Touche le côté allumé'], ['arrow-fat-lines-up', 'Chandelle : glisse, smash !']], goal: 'Le plus de points en 30 s · contre un pote en ligne : un set'},
  courses: {how: 'Retiens la liste de courses, puis touche dans le rayon tout ce qui y était.', ctl: [['eye', 'Mémorise la liste'], ['hand-tap', 'Touche les produits']], goal: 'Le plus de bons produits (intrus : −1)'},
  basket: {how: 'Glisse le ballon vers le panier et lâche : la longueur du geste règle la force. Le cercle est large !', ctl: [['arrow-fat-up', 'Glisse vers le panier'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de points'},
  salto: {how: 'Appuie : tu sautes et tu tournes en boule. Lâche pour t’ouvrir, et entre dans l’eau bien droit.', ctl: [['hand-grabbing', 'Maintiens : tu tournes'], ['hand-withdraw', 'Lâche dans le vert']], goal: 'Les demi-tours, puis les truites'},
  transfo: {how: 'Glisse le ballon vers les poteaux : la longueur règle la force, la direction règle la visée.', ctl: [['arrow-fat-up', 'Glisse vers les poteaux'], ['hand-withdraw', 'Lâche pour tirer']], goal: 'Le plus de transformations sur 5'},
  tampon: {how: 'Les papiers défilent : tamponne seulement ceux qui sont en règle. Gare aux défauts !', ctl: [['hand-tap', 'Touche pour tamponner']], goal: 'Bon papier +1 · mauvais −2'},
  balance: {how: 'Touche les cagettes pour remplir le plateau jusqu’au poids demandé, puis « C’est pesé ! ».', ctl: [['hand-tap', 'Ajoute des produits'], ['arrow-counter-clockwise', 'Trop lourd ? Retirer ou Vider'], ['check-circle', 'C’est pesé !']], goal: 'Le poids le plus juste'},
  prisonnier: {how: 'L’équipe d’en face te vise : glisse le doigt pour esquiver les ballons, au dernier moment.', ctl: [['hand-swipe-right', 'Glisse pour bouger']], goal: 'Tenir 30 secondes (3 vies)'},
  controle: {how: 'Interro surprise de Mme Belvédère : touche la bonne réponse parmi 4, le plus vite possible.', ctl: [['brain', 'Calcule'], ['hand-tap', 'Touche la réponse']], goal: 'Bonne +1 · fausse −1 · 30 secondes'},
  guetteur: {how: 'Du haut des tours, trouve dans la foule du marché le pote qu’on te demande.', ctl: [['binoculars', 'Cherche dans la foule'], ['hand-tap', 'Touche-le']], goal: 'Le plus rapide (erreur : +1,5 s)'},
  corde: {how: 'La grande corde tourne de plus en plus vite : touche l’écran pour sauter quand elle passe sous tes pieds. Tout le monde saute en même temps !', ctl: [['hand-tap', 'Touche pour sauter'], ['heart', '3 cœurs, pas plus']], goal: 'Le plus de sauts'},
  sac: {how: 'Touche pour sauter dans ton sac, et retouche dès que tu retombes : en rythme, tu vas de plus en plus loin. Trop tôt, en l’air : patatras !', ctl: [['hand-tap', 'Touche à chaque retombée'], ['fire', 'En rythme : plus loin']], goal: 'Le plus loin en 30 s'},
  golf: {how: 'Trois trous du golf de Montal. Pose le doigt n’importe où et tire vers le bas comme un lance-pierre : plus tu tires, plus ça part loin (le cercle montre où la balle tombe). Glisse sur le côté pour viser, lâche pour frapper. Sur le green, le même geste dose le putt : regarde la pente.', ctl: [['hand-swipe-right', 'Glisse : viser'], ['hand-pointing', 'Tire vers le bas, lâche']], goal: 'Le moins de coups possible'},
  memo: {how: 'Les photos de la bande sont retournées sur le mur du Maury. Touche deux cartes : si c’est la même photo, la paire reste. Sinon elles se retournent : retiens bien où elles sont !', ctl: [['cards', 'Touche une carte, puis une autre'], ['brain', 'Retiens les photos']], goal: 'Les 8 paires, le plus vite possible'},
  nuit: {how: 'Minuit dans le couloir du couvent, tout est noir : les nonnes fantômes n’apparaissent que dans le faisceau de ta lampe. Balaie le couloir (la lampe éclaire juste au-dessus du doigt) et garde-les dans la lumière jusqu’à ce qu’elles disparaissent. L’écran rougit quand l’une d’elles est tout près !', ctl: [['hand-swipe-right', 'Balaie avec ta lampe'], ['ghost', 'Garde-la dans la lumière']], goal: 'Le plus de points avant le jour (ou la fuite)'},
  cache: {how: 'Un pote se déguise en objet du Café Maury et se cache dans la salle, en 3D. Glisse pour regarder partout et retiens bien le décor pendant 10 secondes : quand la lumière revient, touche l’objet qui n’était pas là ! Celui qui se cache choisit son déguisement en bas, puis sa place, et peut siffler (mais il bouge).', ctl: [['hand-swipe-right', 'Glisse : regarde partout'], ['hand-pointing', 'Touche l’objet de trop']], goal: 'Le trouver le plus vite (3 essais) · caché : le rester'},
  petanque: {how: 'Devant le vieux gymnase : 3 mènes de 3 boules. Glisse vers le haut, le rond sur le gravier montre où ta boule va tomber ; lâche pour lancer. Elle roule encore un peu après : vise un peu court ! On mesure à la fin de chaque mène.', ctl: [['hand-swipe-right', 'Glisse pour viser'], ['circle', 'Lâche pour lancer']], goal: 'Au plus près du cochonnet (130 s’il le touche)'},
  chamboule: {how: 'Le stand de la fête : 3 balles par manche contre une pyramide de boîtes. Glisse vers le haut et lâche : plus le geste est long, plus la balle monte (la jauge montre où sont les boîtes). Vise le bas : tout ce qui est au-dessus tombe avec !', ctl: [['hand-swipe-right', 'Glisse vers le haut'], ['target', 'Vise les boîtes']], goal: 'Toute la pyramide d’un coup : +30'},
  pintes: {how: 'La terrasse du Maury s’anime : des pintes arrivent sur les tables, d’autres sont bues, les garçons passent avec leurs plateaux. On te dit avant quoi compter. Le store tombe : tape le nombre !', ctl: [['eye', 'Compte bien'], ['hand-tap', 'Tape le nombre']], goal: 'Pile juste : 3 points, à 1 près : 1'},
  babyfoot: {how: 'Tirs au but au baby-foot, défenses relevées. En attaque : glisse pour promener la balle, lâche pour frapper — si ton doigt file encore, ça part en biais. Feinte le gardien ! En défense : glisse pour placer ton gardien devant leur frappe.', ctl: [['hand-swipe-right', 'Glisse pour placer'], ['soccer-ball', 'Lâche pour tirer']], goal: 'Le plus de buts et d’arrêts en 5 + 5'},
  blindtest: {how: 'Un extrait de chanson française (des années 40 aux années 80) passe : trouve qui chante parmi 4 noms ! Plus tu réponds vite, plus tu marques. Une seule réponse par extrait, 8 extraits.', ctl: [['music-notes', 'Écoute l’extrait'], ['hand-pointing', 'Touche qui chante']], goal: 'Le plus de points sur 8 extraits'},
  couvent: {how: 'Tu es l’Inquisition, dans la cour du couvent. Trace un cercle au doigt autour des hérétiques (robe de bure, livre rouge) : +1, +3 pour le doré, bonus si tu en prends plusieurs d’un coup. Un cercle autour d’une sœur, d’un curé ou de l’évêque : −2 !', ctl: [['hand-swipe-right', 'Fais un cercle autour'], ['church', 'Pas les gens d’Église']], goal: 'Le plus de points en 30 s'},
  cave: {how: 'On descend la cave marche par marche : des bouteilles pour ton panier… ou un danger. Le même danger 2 fois, et ceux restés en bas perdent leur panier. Appuie sur « Remonter » pour le mettre à l’abri !', ctl: [['stairs', 'Ça descend tout seul'], ['hand-pointing', 'Remonter : panier à l’abri']], goal: 'Le plus de bouteilles à l’abri en 3 descentes'},
  banda: {how: 'Sur la scène du Mercadial, la banda joue un air : regarde bien quels musiciens s’éclairent. Puis rejoue-le avec les quatre gros boutons, dans le même ordre : chaque bouton fait jouer son musicien. Une note de plus à chaque manche. Une fausse note ? On reprend du début, sans être éliminé.', ctl: [['music-notes', 'Écoute, puis rejoue'], ['hand-pointing', 'Appuie sur les boutons']], goal: 'Le plus de points sur tout le concert'},
  peche: {how: 'Le bouchon frétille et plonge à moitié : fausses alertes ! Touche pour ferrer seulement quand il coule pour de bon. Plus tu es rapide, plus le poisson compte.', ctl: [['fish', 'Attends qu’il coule'], ['hand-pointing', 'Touche pour ferrer']], goal: 'Le plus de points en 5 poissons'},
  petard: {how: 'Pose le doigt et garde-le : la mèche brûle, par à-coups. Lâche pour lancer ton pétard : plus tu l’as gardé, plus ça rapporte. Si la mèche arrive au bout dans ta main : BOUM, zéro !', ctl: [['hand-pointing', 'Garde le doigt posé'], ['rocket-launch', 'Lâche pour lancer']], goal: 'Le plus de points en 3 pétards'},
  descente: {how: 'Le rallye des 3 châteaux : glisse le doigt de bas en haut, encore et encore, pour accélérer. Trois virages en épingle : passe-les à 90 km/h max (la pédale de frein t’aide), sinon tête-à-queue !', ctl: [['arrow-fat-lines-up', 'Glisse vers le haut'], ['hand-pointing', 'Pédale : frein avant les virages']], goal: 'Le plus loin en 30 s'},
  glissade: {how: 'Fais glisser ta pinte le long du comptoir du Maury, le plus près du bout… sans qu’elle tombe. Pose le doigt : la jauge monte et redescend, lâche au bon moment.', ctl: [['hand-pointing', 'Pose, puis lâche'], ['beer-stein', 'Le trait « bord » : la limite']], goal: 'Le plus de points en 4 pintes'},
  maire: {how: 'Le maire donne ses ordres : « Le maire a dit : ROUGE ! » → lève le rouge (à gauche), « BLEU ! » → le bleu (à droite). S’il n’a pas dit « Le maire a dit », on ne bouge pas !', ctl: [['flag', 'Touche à gauche ou à droite'], ['heart', '3 cœurs, pas plus']], goal: 'Le plus d’ordres réussis'},
  radeaux: {how: 'Le pêcheur annonce une couleur : touche le radeau de cette couleur (et de ce symbole) pour sauter dessus avant la fin du compte. Les autres coulent ! Saute vite pour un Éclair, suis le pêcheur s’il change d’avis, et touche la truite dorée quand elle saute.', ctl: [['hand-tap', 'Touche un radeau pour sauter'], ['lightning', 'Saute vite : Éclair ! +50'], ['fish', 'La truite dorée : +100 et une bouée'], ['lifebuoy', '2 bouées']], goal: 'Le plus de points'},
  capsules: {how: 'Glisse le doigt pour attraper dans ta pinte les capsules qui tombent du toit de la Halle (l’ombre au sol montre où). Dorée : 5 points. Gare aux guêpes !', ctl: [['hand-swipe-right', 'Glisse pour te placer'], ['coins', 'Dorée : 5 points']], goal: 'Le plus de capsules en 30 s'},
  flechettes: {how: 'Une ligne balaie la cible : touche pour la bloquer, puis une deuxième, et la fléchette part. Tout le monde lance sur la même cible !', ctl: [['hand-tap', 'Bloque les deux lignes'], ['target', 'Vise le triple 20']], goal: 'Le plus de points'},
  vitrail: {how: 'Tourne les anneaux de la rosace pour reformer les pétales, puis remets droits les carreaux du grand vitrail : un lieu du coin, différent à chaque partie.', ctl: [['arrows-clockwise', 'Fais tourner les anneaux'], ['hand-tap', 'Touche les carreaux']], goal: 'Le plus vite possible'},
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
  const W = TVW, H = TVH, dpr = Math.min(3, (window.devicePixelRatio || 1) * (document.body.classList.contains('tele') ? 1.6 : 1)), w = box.clientWidth || 160, k = w * dpr / W;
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
    <div class="pp-top"><span class="pp-ico">${g.ico}</span><div class="pp-tt${g.name.length > 14 ? ' long' : ''}"><b>${esc(g.name)}</b>${mgWhere(g.id) ? `<small>${ic('map-pin')} ${esc(mgWhere(g.id))}</small>` : ''}</div><span class="pp-kind">${ic(ki)} ${kt}</span></div>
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
  const wMax = mid.clientWidth * .54, hAv = mid.clientHeight - 16 - 54;   // 54 : « Essayer » et l'espace qui le sépare de la démo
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
