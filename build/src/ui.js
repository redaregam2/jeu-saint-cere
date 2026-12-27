// ================================================================ ICÔNES ET BADGES (style « jeu mobile premium »)
// Plus d'emojis dans l'interface : un seul jeu d'icônes dessinées (Phosphor, licence MIT), qui prennent la couleur du texte.
// ic('trophy') → l'icône seule ; bdg('trophy', 'ye') → l'icône dans un badge carré en relief (gr, ye, pu, re, or, bl, wh).
const IC = __ICONS__;
const ic = (n, cls) => IC[n] ? `<svg class="icn${cls ? ' ' + cls : ''}" viewBox="0 0 256 256" aria-hidden="true" focusable="false">${IC[n]}</svg>` : '';
// les stickers dessinés (réactions, mains du chifoumi, boissons, objets des mini-jeux) : stk('pinte') en HTML, stkImg('pinte') pour un canvas
const STK = __STICKERS__;
// musiques d'ambiance (fichiers libres de droit dans public/audio) : thème de jour, thème de nuit
window.MUSIC = __MUSIC__;
// les mains (chifoumi, bravo) : emojis Microsoft Fluent (version plate), licence MIT (img/stk/LICENSE-fluent-emoji.txt)
const STK_PIC = {pierre: 'img/stk/pierre.svg', feuille: 'img/stk/feuille.svg', ciseaux: 'img/stk/ciseaux.svg', 'r-bravo': 'img/stk/bravo.svg'};
const stk = (n, cls) => STK_PIC[n] ? `<span class="stk stk-pic${cls ? ' ' + cls : ''}" aria-hidden="true"><img src="${STK_PIC[n]}" alt="" draggable="false"></span>`
  : STK[n] ? `<span class="stk${cls ? ' ' + cls : ''}" aria-hidden="true">${STK[n]}</span>` : '';
const STK_IMG = {};
function stkImg(n) { let i = STK_IMG[n]; if (!i && (STK[n] || STK_PIC[n])) { i = STK_IMG[n] = new Image(); i.src = STK_PIC[n] || 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(STK[n]); } return i; }
setTimeout(() => { for (const n in STK) stkImg(n); for (const n in STK_PIC) stkImg(n); }, 1500);
// les réactions : on garde les mêmes clés (emojis) dans les échanges en ligne, on les dessine à l'affichage
const EMO_STK = {'🍻': ['r-sante', 'Santé'], '😂': ['r-mdr', 'Mort de rire'], '😱': ['r-choc', 'Choqué'], '😤': ['r-vener', 'Vénère'], '🔥': ['r-feu', 'Le feu'], '👏': ['r-bravo', 'Bravo'], '🤡': ['r-clown', 'Clown'], '💀': ['r-mort', 'Mort']};
const emoHTML = e => stk((EMO_STK[e] || EMO_STK['🍻'])[0], 'emo-s');
const bdg = (n, c, cls) => `<span class="bdg bdg-${c || 'pu'}${cls ? ' ' + cls : ''}" aria-hidden="true">${ic(n)}</span>`;
// les mini-jeux, les événements et les titres de fin de soirée : une icône et une couleur chacun
const MG_IC = {chrono: ['timer', 'bl'], tireuse: ['beer-stein', 'ye'], quad: ['quad', 'wh'], degaine: ['crosshair', 're'], commande: ['martini', 'pu'],
  attrape: ['basket', 'or'], pong: ['ping-pong', 'gr'], tape: ['hammer', 're'], pyramide: ['stack', 'ye'], chifoumi: ['hand-fist', 'pu'],
  // les mini-jeux des lieux (un par bâtiment en 3D)
  chaises: ['chair', 'ye'], moussette: ['person-simple-swim', 'bl'], tennis: ['tennis-ball', 'gr'], courses: ['shopping-cart-simple', 're'],
  basket: ['basketball', 'or'], salto: ['waves', 'bl'], transfo: ['football', 'gr'], tampon: ['stamp', 're'], balance: ['scales', 'ye'],
  prisonnier: ['volleyball', 'pu'], controle: ['exam', 'bl'], guetteur: ['binoculars', 'pu'], vitrail: ['church', 'pu'],
  // les jeux « tous sur le même écran »
  corde: ['sneaker-move', 'or'], sac: ['person-simple-run', 're'], flechettes: ['target', 'gr'],
  maire: ['megaphone', 'bl'], radeaux: ['lifebuoy', 're'], capsules: ['coins', 'ye'],
  petard: ['rocket-launch', 're'], descente: ['car-simple', 'or'], glissade: ['beer-stein', 'ye'],
  babyfoot: ['soccer-ball', 'bl'], pintes: ['beer-stein', 'or'], chamboule: ['target', 're'], petanque: ['circle', 'wh'], cave: ['wine', 'pu'], banda: ['music-notes', 're'], peche: ['fish', 'bl'], memo: ['cards', 'or'], golf: ['golf', 'gr'], couvent: ['church', 'pu'], nuit: ['ghost', 'bl'], cache: ['eye', 'ye'], blindtest: ['vinyl-record', 're']};
const mgIco = id => { const [n, c] = MG_IC[id] || ['game-controller', 'pu']; return n === 'quad' ? `<span class="bdg bdg-wh bdg-quad" aria-hidden="true"><img src="img/ui/quad.svg" alt=""></span>` : bdg(n, c); };
const EV_IC = {happy: ['beer-stein', 'ye'], marche: ['shopping-cart', 'gr'], patrouille: ['siren', 'bl'], patron: ['hand-coins', 'or'], tous: ['game-controller', 'pu'], or: ['star', 'ye']};
const evIco = k => { const [n, c] = EV_IC[k] || ['sparkle', 'pu']; return bdg(n, c); };
const TI_IC = {hosp: 'first-aid-kit', jail: 'police-car', steal: 'hand-grabbing', maurice: 'fire', quizko: 'x-circle', deliver: 'package', quizok: 'brain',
  defi: 'game-controller', bar: 'beer-stein', buy: 'shopping-bag', lost: 'money', gain: 'coins'};
const tiIco = k => ic(TI_IC[k] || 'medal');
// les places 1, 2, 3 : une pastille or, argent, bronze (au lieu des médailles emoji)
const rankBadge = i => `<span class="rkb rk${Math.min(i + 1, 4)}">${i + 1}</span>`;
// l'accueil a deux écrans : « home » (Jouer, En ligne, raccourcis) et « solo » (version, perso, qui joue) ; « room » = dans une salle en ligne
function homeView(v) {
  const st = document.getElementById('setup'); if (!st) return;
  st.dataset.v = v; st.scrollTop = 0;
  if (v === 'solo' && typeof renderPick === 'function') renderPick();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); homeView(b.dataset.go); } });
// les avatars « fun » des comptes : gardés tels quels côté serveur, dessinés en badges ici
const AV_IC = {'🍺': ['beer-stein', 'yel'], '🎮': ['game-controller', 'pur'], '🔥': ['fire', 'org'], '😎': ['sunglasses', 'sky'], '🤠': ['cowboy-hat', 'org'], '👑': ['crown', 'yel'],
  '🐐': ['trophy', 'grn'], '🦁': ['cat', 'org'], '🦊': ['paw-print', 'red'], '🐸': ['butterfly', 'grn'], '🍕': ['pizza', 'org'], '⚽': ['soccer-ball', 'sky']};
