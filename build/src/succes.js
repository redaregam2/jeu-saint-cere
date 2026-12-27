// ================================================================ LES SUCCÈS DU PROFIL
// Des badges à débloquer, calculés à partir de ce que le serveur garde déjà sur le compte : les parties en ligne et contre les
// bots, les records d'arcade, les cartes quiz réussies. Rien de plus à stocker, et ça marche pareil sur tous les téléphones.
// Quand un nouveau succès tombe (après une partie, un record…), une petite bannière l'annonce.
const sucSt = a => a.st || {};
const sucRec = (a, g) => a.ar && a.ar[g] && typeof a.ar[g].k === 'number' ? a.ar[g].k : null;
const sucAt = (a, g, ok) => { const k = sucRec(a, g); return k !== null && ok(k); };
const sucQuiz = a => typeof a.qn === 'number' ? a.qn : Object.values(a.qz || {}).filter(v => v === 1).length;
// [id, icône, nom, ce qu'il faut faire, le test]
const SUCCES = [
  ['premier', 'globe', 'Premier pas', 'Jouer une partie en ligne', a => (sucSt(a).g || 0) >= 1],
  ['victoire', 'trophy', 'Première victoire', 'Gagner une partie en ligne', a => (sucSt(a).w || 0) >= 1],
  ['habitue', 'beer-stein', 'Habitué du Maury', 'Jouer 10 parties en ligne', a => (sucSt(a).g || 0) >= 10],
  ['patron', 'crown', 'Patron du Maury', 'Gagner 10 parties en ligne', a => (sucSt(a).w || 0) >= 10],
  ['podium', 'medal', 'Abonné au podium', 'Finir 5 fois sur le podium en ligne', a => (sucSt(a).pod || 0) >= 5],
  ['bande', 'users-three', 'Toute la bande', 'Jouer avec Reda, Lucas V., Quentin et Nathan', a => ['Reda', 'Lucas V.', 'Quentin', 'Nathan'].every(n => (sucSt(a).perso || {})[n])],
  ['bots', 'robot', 'Plus fort que les bots', 'Gagner une partie contre les bots', a => ((sucSt(a).solo || {}).w || 0) >= 1],
  ['bots10', 'game-controller', 'Entraînement intensif', 'Jouer 10 parties contre les bots', a => ((sucSt(a).solo || {}).g || 0) >= 10],
  ['tireuse', 'beer-stein', 'Pile au trait', 'La tireuse : moins de 4 % d’écart sur les 4 verres', a => sucAt(a, 'tireuse', k => k >= -40)],
  ['quad', 'flag-checkered', 'Plus rapide que Garo', 'Course de quad : battre le fantôme de Garo', a => sucAt(a, 'quad', k => k > -31000)],
  ['degaine', 'crosshair', 'La main la plus rapide', 'Dégaine ! : moins de 1 200 ms sur les 4 duels', a => sucAt(a, 'degaine', k => k > -1200)],
  ['commande', 'brain', 'Mémoire d’éléphant', 'La commande : servir les 23 boissons sans erreur', a => sucAt(a, 'commande', k => k >= 23000)],
  ['attrape', 'champagne', 'Pluie de pintes', 'Attrape-pintes : 60 points', a => sucAt(a, 'attrape', k => k >= 60)],
  ['pong', 'seal-check', 'Table rase', 'Le beer pong : vider les 10 gobelets', a => sucAt(a, 'pong', k => k >= 110)],
  ['tape', 'hand-tap', 'Tournée générale', 'Tape-pinte : 40 points', a => sucAt(a, 'tape', k => k >= 40)],
  ['pyramide', 'stack', 'Jusqu’au plafond', 'La pyramide : 15 étages', a => sucAt(a, 'pyramide', k => k >= 1500)],
  ['basket', 'basketball', 'En feu', 'Le panier : 30 points', a => sucAt(a, 'basket', k => k >= 3000)],
  ['salto', 'waves', 'Salto royal', 'Le salto : 20 points', a => sucAt(a, 'salto', k => k >= 2000)],
  ['moussette', 'person-simple-swim', 'Moussette n’a rien vu', '1, 2, 3… Moussette : 100 mètres', a => sucAt(a, 'moussette', k => k >= 10000)],
  ['tennis', 'tennis-ball', 'Roi de l’échange', 'L’échange : 24 points', a => sucAt(a, 'tennis', k => k >= 2400 && k < 100000)],
  ['vitrail', 'church', 'Le maître verrier', 'Le vitrail : le finir en entier', a => sucAt(a, 'vitrail', k => k >= 100000)],
  // la nouvelle fournée (les jeux ajoutés ou refaits : couvent, Dyonisos, rallye, et tous ceux passés à 30 s)
  ['couvent', 'church', 'Grand inquisiteur', 'L’Inquisition : 35 points', a => sucAt(a, 'couvent', k => k >= 35)],
  ['nuit', 'ghost', 'Même pas peur', 'La nuit au couvent : 350 points', a => sucAt(a, 'nuit', k => k >= 350)],
  ['cave', 'wine', 'Rat de cave', 'La cave du Dyonisos : 90 points', a => sucAt(a, 'cave', k => k >= 90)],
  ['descente', 'car-simple', 'Pilote des 3 châteaux', 'Le rallye des 3 châteaux : 900 mètres', a => sucAt(a, 'descente', k => k >= 9000)],
  ['glissade', 'beer-stein', 'Au ras du bord', 'Le comptoir du Maury : 370 points sur les 4 pintes', a => sucAt(a, 'glissade', k => k >= 370)],
  ['transfo', 'football', 'Le botteur du club', 'La transformation : 5 sur 5', a => sucAt(a, 'transfo', k => k >= 5000)],
  ['peche', 'fish', 'Roi de la Bave', 'La pêche à la Bave : 170 points', a => sucAt(a, 'peche', k => k >= 170)],
  ['memo', 'cards', 'Mémoire de la bande', 'Le mur du Maury : 1 000 points', a => sucAt(a, 'memo', k => k >= 1000)],
  ['capsules', 'coins', 'Ramasse-capsules', 'La pluie de capsules : 75 capsules', a => sucAt(a, 'capsules', k => k >= 75)],
  ['petard', 'rocket-launch', 'Nerfs d’acier', 'Les pétards : 900 points', a => sucAt(a, 'petard', k => k >= 900)],
  ['prisonnier', 'volleyball', 'Insaisissable', 'Balle au prisonnier : tenir 30 s sans perdre une vie', a => sucAt(a, 'prisonnier', k => k >= 300003)],
  ['controle', 'exam', 'Premier de la classe', 'Le contrôle surprise : 20/20', a => sucAt(a, 'controle', k => k >= 1700)],
  ['sac', 'person-simple-run', 'Kangourou', 'La course en sac : 95 mètres', a => sucAt(a, 'sac', k => k >= 9500)],
  ['balance', 'scales', 'Pile poil', 'La balance : pile au gramme près', a => sucAt(a, 'balance', k => k > -100)],
  ['flechettes', 'target', 'Cent quatre-vingts !', 'Les fléchettes : 180 points', a => sucAt(a, 'flechettes', k => k >= 180)],
  ['golf', 'golf', 'Sous le par', 'Le golf de Montal : 9 coups ou moins', a => sucAt(a, 'golf', k => k >= -9)],
  ['corde', 'sneaker-move', 'Infatigable', 'La corde à sauter : 40 sauts', a => sucAt(a, 'corde', k => k >= 40)],
  ['guetteur', 'binoculars', 'Œil de lynx', 'Le guetteur : moins de 7 secondes', a => sucAt(a, 'guetteur', k => k >= -7000)],
  ['chrono', 'timer', 'Horloge suisse', 'Pile 5 secondes : à moins de 0,1 s', a => sucAt(a, 'chrono', k => k > -100)],
  ['maire', 'megaphone', 'Monsieur le maire', 'Le maire a dit : 18 sur 18', a => sucAt(a, 'maire', k => k >= 18)],
  ['radeaux', 'fish', 'Roi de la Bave', 'Les radeaux de la Bave : 1 500 points', a => sucAt(a, 'radeaux', k => k >= 1500)],
  ['courses', 'shopping-cart-simple', 'Liste complète', 'La liste de courses : 12 sur 12', a => sucAt(a, 'courses', k => k >= 1200000)],
  ['tampon', 'stamp', 'Fonctionnaire modèle', 'Le tampon : 14 points', a => sucAt(a, 'tampon', k => k >= 1400)],
  ['banda', 'music-notes', 'Chef de la banda', 'Le concert de la fête : 350 points', a => sucAt(a, 'banda', k => k >= 350)],
  ['chaises', 'chair', 'Roi de la terrasse', 'Les chaises de la terrasse : 13 points', a => sucAt(a, 'chaises', k => k >= 1300000)],
  ['cache', 'eye', 'Œil de faucon', 'Cache-cache au Maury : trouver le caché en moins de 3 s', a => sucAt(a, 'cache', k => k >= 865 && k < 2000)],
  ['petanque', 'circle', 'Le roi du boulodrome', 'La pétanque du vieux gymnase : 700 points', a => sucAt(a, 'petanque', k => k >= 700)],
  ['chamboule', 'target', 'Chamboulé !', 'Le chamboule-tout : 600 points', a => sucAt(a, 'chamboule', k => k >= 600)],
  ['pintes', 'beer-stein', 'Œil de barman', 'Combien de pintes ? : 5 réponses pile justes', a => sucAt(a, 'pintes', k => k >= 1500000)],
  ['babyfoot', 'soccer-ball', 'Pissette en or', 'Le baby-foot du lycée : 700 points', a => sucAt(a, 'babyfoot', k => k >= 700)],
  ['babyfoot2', 'hand', 'Roi du foyer', 'Le baby-foot du lycée : 10 réussites sur 10 (5 buts, 5 arrêts)', a => sucAt(a, 'babyfoot', k => k >= 1000)],
  ['blindtest', 'music-notes', 'Juke-box humain', 'Le blind test du Casino : 3 000 points', a => sucAt(a, 'blindtest', k => k >= 3000)],
  ['touche', 'map-trifold', 'Touche-à-tout', 'Avoir un record dans 30 jeux d’arcade', a => typeof arcIds === 'function' && arcIds().filter(g => sucRec(a, g) !== null).length >= 30],
  ['arcade', 'star', 'Pilier de l’arcade', 'Avoir un record dans tous les jeux d’arcade', a => typeof arcIds === 'function' && arcIds().every(g => sucRec(a, g) !== null)],
  ['quiz25', 'cards', 'Incollable', 'Réussir 25 cartes quiz', a => sucQuiz(a) >= 25],
  ['quiz100', 'sparkle', 'Encyclopédie de Saint-Céré', 'Réussir 100 cartes quiz', a => sucQuiz(a) >= 100],
];
const sucGot = a => SUCCES.filter(s => { try { return s[4](a); } catch (e) { return false; } }).map(s => s[0]);

// la grille du profil : débloqués en couleur, les autres en gris avec ce qu'il faut faire
function sucHTML(a) {
  const got = new Set(sucGot(a));
  return `<h4>Succès <small>${got.size} / ${SUCCES.length}</small></h4><div class="sucg">${[...SUCCES].sort((x, y) => got.has(y[0]) - got.has(x[0])).map(([id, icon, nm, how]) => `<div class="suc${got.has(id) ? ' on' : ''}"><i>${ic(got.has(id) ? icon : 'lock-simple')}</i><b>${esc(nm)}</b><span>${esc(how)}</span></div>`).join('')}</div>`;
}

// un nouveau succès : la bannière (les déjà gagnés avant d'installer cette version ne s'annoncent pas)
let sucQ = [], sucBusy = false;
function sucCheck(a) {
  if (!a || !a.id) return;
  const k = 'jeuSCsuc:' + a.id, got = sucGot(a);
  let seen = null; try { seen = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { /* rien */ }
  try { localStorage.setItem(k, JSON.stringify(got)); } catch (e) { /* rien */ }
  if (!Array.isArray(seen)) return;
  got.filter(id => !seen.includes(id)).forEach(id => sucQ.push(SUCCES.find(s => s[0] === id)));
  sucNext();
}
function sucNext() {
  if (sucBusy || !sucQ.length || (typeof auto !== 'undefined' && auto)) return;
  const s = sucQ.shift(); sucBusy = true;
  const el = document.createElement('div'); el.className = 'sucpop';
  el.innerHTML = `<i>${ic(s[1])}</i><div><small>Succès débloqué !</small><b>${esc(s[2])}</b><span>${esc(s[3])}</span></div>`;
  document.body.appendChild(el); if (typeof SND !== 'undefined' && SND.fanfare) try { SND.fanfare(); } catch (e) { /* rien */ }
  requestAnimationFrame(() => el.classList.add('on'));
  setTimeout(() => { el.classList.remove('on'); setTimeout(() => { el.remove(); sucBusy = false; sucNext(); }, 450); }, 3600);
}
// on relit le compte (parties en ligne et contre les bots comptées par le serveur), puis on regarde ce qui est tombé
function sucRefresh(delay = 0) {
  if (typeof ACCT === 'undefined' || !ACCT || !HAS_API) return;
  setTimeout(() => accCall('me').then(d => { Object.assign(ACCT, {name: d.me.name, av: d.me.av, ar: d.me.ar, qz: d.me.qz || {}, st: d.me.st, adm: !!d.me.adm}); saveAcct(ACCT); sucCheck(ACCT); }).catch(() => { /* hors ligne */ }), delay);
}
