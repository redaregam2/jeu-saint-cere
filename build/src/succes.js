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
  ['tireuse', 'beer-stein', 'Pile au trait', 'La tireuse : moins de 3 % d’écart sur les 3 verres', a => sucAt(a, 'tireuse', k => k >= -30)],
  ['quad', 'flag-checkered', 'Plus rapide que Garo', 'Course de quad : battre le fantôme de Garo', a => sucAt(a, 'quad', k => k > -31000)],
  ['degaine', 'crosshair', 'La main la plus rapide', 'Dégaine ! : moins de 900 ms sur les 3 duels', a => sucAt(a, 'degaine', k => k > -900)],
  ['commande', 'brain', 'Mémoire d’éléphant', 'La commande : servir les 12 boissons sans erreur', a => sucAt(a, 'commande', k => k >= 12000)],
  ['attrape', 'champagne', 'Pluie de pintes', 'Attrape-pintes : 40 points', a => sucAt(a, 'attrape', k => k >= 40)],
  ['pong', 'seal-check', 'Table rase', 'Le beer pong : vider les 10 gobelets', a => sucAt(a, 'pong', k => k >= 110)],
  ['tape', 'hand-tap', 'Tournée générale', 'Tape-pinte : 33 points', a => sucAt(a, 'tape', k => k >= 33)],
  ['pyramide', 'stack', 'Jusqu’au plafond', 'La pyramide : 15 étages', a => sucAt(a, 'pyramide', k => k >= 1500)],
  ['basket', 'basketball', 'En feu', 'Le panier : 25 points', a => sucAt(a, 'basket', k => k >= 2500)],
  ['salto', 'waves', 'Salto royal', 'Le salto : 15 points', a => sucAt(a, 'salto', k => k >= 1500)],
  ['moussette', 'person-simple-swim', 'Moussette n’a rien vu', '1, 2, 3… Moussette : 80 mètres', a => sucAt(a, 'moussette', k => k >= 8000)],
  ['tennis', 'tennis-ball', 'Roi de l’échange', 'L’échange : 20 points', a => sucAt(a, 'tennis', k => k >= 2000 && k < 100000)],
  ['vitrail', 'church', 'Le maître verrier', 'Le vitrail : le finir en entier', a => sucAt(a, 'vitrail', k => k >= 100000)],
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
