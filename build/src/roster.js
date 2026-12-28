// ================================================================ LES NOUVEAUX PERSOS (version en ligne) : jusqu'à 8 joueurs par partie
// Chaque perso a sa maison (une case « Rue » qui devient « Chez lui » quand il joue) et son pouvoir.
// Les chiffres de KP sont réglés par simulation (des milliers de parties de bots) pour que chacun gagne autant que les autres.
// réglages validés sur 9 000 parties de 4 à 8 joueurs : chaque perso gagne entre 0,9 et 1,1 fois sa part
const KP = {flo: 2, floMax: 1, paul: 7, momo: 1, momoMax: 1, lil: 4, kil: 3, kc: 3, isma: 4, hhN: 2, lb: 4, lvBig: 5, qBig: 5};
if (window.__KP) Object.assign(KP, window.__KP);            // simulations : on essaie d'autres réglages
const NEWP = {
  'Flo': {c: '#14a3a8', pw: 'Le pilote', home: 6, d: () => `Quand il fait 1 au dé, il appuie sur le champignon : il avance de ${1 + KP.flo} cases. Celui qui conduit toujours.`},
  'Paul': {c: '#9a5b2e', pw: 'Le pilier de comptoir', home: 11, d: () => `Ses sous-bocks valent ${KP.paul} pintes au lieu de 5 au décompte. Le premier au bar.`},
  'Momo': {c: '#7d4cc9', pw: 'Le filou', home: 16, d: () => `Quand il double un joueur, il lui pique ${KP.momo} pinte${KP.momo > 1 ? 's' : ''} en passant (un seul par tour, et pas pendant une patrouille). Le chapardeur.`},
  'Lucas M.': {c: '#2a3f8f', pw: 'M. le commissaire', home: 29, d: () => `Au comico, il montre sa carte : il ne paie pas, repart tout de suite et garde sa mission. Et quand un autre part au comico, il touche l’amende : +${KP.lb} pintes. Celui qui s’en sort toujours.`},
  'Lilian': {c: '#c99a14', pw: 'Le cerveau', home: 36, d: () => `Chaque carte quiz qu’il gagne lui rapporte ${KP.lil} points de plus au décompte. Le Wikipédia de la bande.`},
  'Kilian': {c: '#3a3a42', pw: 'Le compétiteur', home: 42, d: () => `${KP.kc} fois par partie, s’il s’arrête sur la case d’un pote, il peut le défier sur-le-champ. Chaque duel qu’il gagne : +${KP.kil} pintes.`},
  'Isma': {c: '#e0559a', pw: 'L’ambianceur', home: 40, d: () => `${KP.hhN === 2 ? 'Deux fois' : 'Une fois'} par partie, au début de son tour, il lance l’happy hour : pendant un tour complet, les pintes gagnées comptent double pour tout le monde… et ×${KP.isma} pour lui. Celui qui met l’ambiance.`},
};
const CLASSIC = ['Quentin', 'Lucas V.', 'Nathan', 'Reda'];
const ORDER = ['Quentin', 'Lucas V.', 'Nathan', 'Reda', 'Flo', 'Paul', 'Momo', 'Lucas M.', 'Lilian', 'Kilian', 'Isma'];
const MAXP = 8;
// les deux versions du jeu : Classique (le jeu de plateau, tel quel) et Ultra (mini-jeux, paris, événements, 11 persos)
const MODES = {
  classique: {name: 'Classique', ico: 'dice-five', c: 'gr', d: 'Le jeu de plateau, tel quel', long: 'Le jeu de plateau, tel quel : les 4 potes, le défi au chifoumi.'},
  ultra: {name: 'Ultra', ico: 'lightning', c: 'pu', d: 'Un mini-jeu à chaque tour', long: 'Un mini-jeu pour tous à chaque fin de tour (🥇 +3 · 🥈 +2 · 🥉 +1), des duels avec paris, des événements, 11 persos.'},
  tournoi: {name: 'Tournoi', ico: 'trophy', c: 'ye', d: 'Que des mini-jeux, podium à la fin', long: 'Que des mini-jeux à la suite : des pintes à chaque manche, une finale, le podium.'},
};
const modeOk = m => m === 'classique' || m === 'tournoi' ? m : 'ultra';
const modeName = m => MODES[modeOk(m)].name;
const poolOf = m => modeOk(m) === 'classique' ? CLASSIC : ORDER;
const maxOf = m => modeOk(m) === 'classique' ? CLASSIC.length : MAXP;
let MODE = 'ultra'; try { MODE = modeOk(localStorage.getItem('jeuSCmode')); } catch (e) { /* rien */ }
if (PERSO['Lucas V.'] && !/joueurs ou plus/.test(PERSO['Lucas V.'].d)) PERSO['Lucas V.'].d += ` En ligne, à ${KP.lvBig} joueurs ou plus, il n’évite plus son 1er hôpital.`;
if (PERSO.Quentin && !/joueurs ou plus/.test(PERSO.Quentin.d)) PERSO.Quentin.d += ` En ligne, à ${KP.qBig} joueurs ou plus, il baratine 3 fois.`;
for (const [n, v] of Object.entries(NEWP)) { PERSO[n] = {c: v.c, pw: v.pw, get d() { return v.d(); }}; if (!NAMES.includes(n)) NAMES.push(n); }
Object.assign(PHOTO, __NEWPHOTOS__);
const slug = n => String(n).normalize('NFD').replace(/[^A-Za-z0-9]/g, '');
// l'ordre du tour est fixe (comme sur la table) ; le joueur humain est toujours de la partie
function rosterOrder(roster, H) {
  const pool = poolOf(OPTS.mode);
  let r = (roster && roster.length >= 2 ? roster : CLASSIC).filter(n => pool.includes(n));
  if (!auto) for (const h of H || []) if (pool.includes(h) && !r.includes(h)) r.push(h);
  if (r.length < 2) r = CLASSIC.slice();
  return ORDER.filter(n => r.includes(n)).slice(0, maxOf(OPTS.mode));
}
// les maisons : une case « Rue » devient « Chez Flo » quand Flo joue ; la maison d'un absent ne coûte rien
const BASEC = {}, NEWH = {};
function syncHouses(names) {
  for (const [n, v] of Object.entries(NEWP)) {
    const c = v.home; if (!BASEC[c]) BASEC[c] = C[c].slice();
    if (names.includes(n)) { C[c] = ['house', 'Chez ' + n, 'Chez ' + n, BASEC[c][3] || '']; HOUSE[c] = n; NEWH[c] = n; }
    else { C[c] = BASEC[c].slice(); delete HOUSE[c]; delete NEWH[c]; }
  }
}
const hRef = c => NEWH[c] ? null : 'M' + c;
function initPower(p) {
  if (p.n === 'Kilian') p.kc = KP.kc;
  if (p.n === 'Isma') p.hh = KP.hhN;
  if (p.n === 'Lucas V.' && KP.lvBig && S.players.length >= KP.lvBig) p.lh = false;
  if (p.n === 'Quentin' && KP.qBig && S.players.length >= KP.qBig) { p.qc = 3; p.qmax = 3; }
}
// le Barathon : 5 pintes par sous-bock (7 pour Paul), 4 au maximum
const barPer = p => p && p.n === 'Paul' ? KP.paul : K.scale[1];
const barPts = p => barPer(p) * Math.min(4, p.bars.length);
// Flo le pilote : un petit dé se transforme en grand
const fk = (p, k) => p && p.n === 'Flo' && k <= KP.floMax ? k + KP.flo : k;
// l'happy hour : l'événement de manche (×2) ou celle d'Isma (un tour complet : ×2 pour tous, ×3 pour lui)
const hhOn = () => !!(S && S.hh && ((S.round === S.hh.r && S.cur >= S.hh.c) || (S.round === S.hh.r + 1 && S.cur < S.hh.c)));
function hhMul(p) {
  let m = S && S.ev === 'happy' ? 2 : 1;
  if (hhOn()) m = Math.max(m, p.n === S.hh.n ? KP.isma : 2);
  return m;
}
async function ismaHH(p) {
  if (!(p.hh > 0)) return;
  p.hh--; S.hh = {n: p.n, r: S.round, c: S.cur};
  log(p, `${p.n} met l’ambiance : happy hour pendant un tour complet ! Pintes ×2 pour tout le monde, ×${KP.isma} pour lui.`); render();
  if (!auto && !behind()) { cutin(p.n, 'HAPPY HOUR !', `Pintes ×2 pour tous, ×${KP.isma} pour ${p.n}`, 'gold', 1700); SND.fanfare(); await sleep(1600); }
}
function botHH(p) {
  const left = 59 - ord(p.pos);
  return (left < 16 && !p.rank) || (S.round >= 6 && R() < .3);
}
// Momo le filou : chaque joueur qu'il double lui laisse une pinte
async function filou(p, from) {
  if (p.n !== 'Momo' || S.ev === 'patrouille') return;
  const a = ord(from), b = p.rank ? 99 : ord(p.pos);
  const vic = S.players.filter(q => q !== p && !q.rank && !q.untouch && !q.hosp && !q.jail && q.pos !== p.pos && ord(q.pos) >= a && ord(q.pos) < b && q.pintes > 0);
  if (!vic.length) return;
  vic.sort((x, y) => ord(y.pos) - ord(x.pos)); vic.length = Math.min(vic.length, KP.momoMax);
  let n = 0; for (const q of vic) n += pay(q, KP.momo, p);
  log(p, `${p.n} le filou double ${vic.map(q => q.n).join(', ')} : +${n} pinte${n > 1 ? 's' : ''}.`); render();
  if (!auto && !behind()) { fx(p, 'Filou ! +' + n, 'good'); await sleep(500); }
}
// Lucas M. le commissaire : le comico ne le retient jamais
function amende(p) {
  const lb = KP.lb && P('Lucas M.');
  if (lb && lb !== p) { gain(lb, KP.lb, true); log(lb, `${lb.n} le commissaire encaisse l’amende de ${p.n} : +${mgPl(KP.lb)}.`); }
}
function commissaire(p) {
  if (p.n !== 'Lucas M.') return false;
  log(p, `${p.n} montre sa carte de commissaire : il repart tout de suite et garde sa mission.`); fx(p, 'Commissaire !', 'info'); render();
  return true;
}
// Kilian le compétiteur : sur la case d'un pote, il peut le défier sur-le-champ
async function rival(p) {
  if (p.n !== 'Kilian' || !(p.kc > 0) || p.pintes <= 0 || p.rank || p.hosp || p.jail) return;
  const on = S.players.filter(q => q !== p && q.pos === p.pos && !q.rank && !q.hosp && !q.jail && HOUSE[q.pos] !== q.n && q.pintes > 0);
  if (!on.length) return;
  const sc = q => q.pintes + 3 * ord(q.pos);
  let tgt, bet;
  if (p.bot) {
    tgt = on.reduce((a, b) => sc(b) > sc(a) ? b : a);
    const cap = Math.min(K.defi, p.pintes, tgt.pintes), trail = S.players.some(q => q !== p && sc(q) > sc(p));
    bet = trail ? cap : Math.max(1, Math.min(cap, 4));
  } else {
    const head = who(p) + card('Le compétiteur', TCOL.defi, `Tu es sur la case de ${on.map(q => esc(q.n)).join(' et ')}. Tu peux le défier sur un mini-jeu, tout de suite (${p.kc} défi${p.kc > 1 ? 's' : ''} restant${p.kc > 1 ? 's' : ''}). Chaque duel gagné : +${KP.kil} pintes.`, 'Pouvoir');
    const v = await askP(p, head, [...on.map(q => [`Défier ${q.n} (${q.pintes} pintes)`, q.n]), ['Pas maintenant', null, 'main']]);
    if (!v || !P(v)) return closeT();
    tgt = P(v);
    const cap = Math.min(K.defi, p.pintes, tgt.pintes);
    bet = await askP(p, head + `<p>Combien tu mises contre ${esc(tgt.n)} ? Il met la même somme.</p>`, [...new Set([1, 3, 5, cap])].filter(x => x <= cap).sort((a, b) => a - b).map(x => [mgPl(x), x, x === cap ? 'main' : '']));
  }
  p.kc--; closeT();
  log(p, `${p.n} le compétiteur défie ${tgt.n} sur-le-champ (${p.kc} défi${p.kc > 1 ? 's' : ''} restant${p.kc > 1 ? 's' : ''}).`);
  await duelRun(p, tgt, bet);
}

// ---------------------------------------------------------------- l'accueil : ton perso + qui joue (solo contre des bots)
// qui joue, retenu pour chaque version (Ultra garde l'ancienne clé)
const RKEY = {ultra: 'jeuSCroster', classique: 'jeuSCrosterC', tournoi: 'jeuSCrosterT'}, ROSTERS = {};
for (const [k, key] of Object.entries(RKEY)) try { ROSTERS[k] = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { ROSTERS[k] = null; }
function soloRoster() {
  const pool = poolOf(MODE), mx = maxOf(MODE), saved = ROSTERS[MODE];
  if (!pool.includes(me)) me = 'Reda';
  let r = Array.isArray(saved) ? saved.filter(n => pool.includes(n)) : CLASSIC.slice();
  if (me && !r.includes(me)) { r.push(me); while (r.length > mx) r.splice(r.findIndex(n => n !== me), 1); }
  if (r.length < 2) r = CLASSIC.includes(me) ? CLASSIC.slice() : [me, ...CLASSIC.slice(0, 3)];
  return ORDER.filter(n => r.includes(n));
}
const saveRoster = r => { ROSTERS[MODE] = r; try { localStorage.setItem(RKEY[MODE], JSON.stringify(r)); } catch (e) { /* rien */ } };
function setMode(m) {
  m = modeOk(m); if (m === MODE) return;
  MODE = m; try { localStorage.setItem('jeuSCmode', m); } catch (e) { /* rien */ }
  renderPick();
}
// texte d'un perso : en Classique, on enlève ce qui ne vaut qu'à 5 joueurs ou plus
const persoD = n => modeOk(MODE) === 'classique' ? String(PERSO[n].d).replace(/ En ligne, à \d+ joueurs ou plus[^.]*\./, '') : PERSO[n].d;
const modeSelHTML = (cur, attr) => Object.entries(MODES).map(([k, m]) => `<button type="button" ${attr}="${k}" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}" title="${esc(m.long || m.d)}">${bdg(m.ico, m.c)}<b>${m.name}</b><span>${esc(m.d)}</span></button>`).join('');
// salle en ligne : la version se choisit au salon, par le chef de la salle ; les autres voient ses réglages
function lobbyModeHTML(st, mySeat) {
  const cur = modeOk(st !== 'lobby' && ROOM.game && ROOM.game.mode ? ROOM.game.mode : ROOM.mode), m = MODES[cur], o = netOpts();
  if (st === 'lobby' && ROOM.chef) return `<p class="lead">Quelle version ?</p><div class="modesel">${modeSelHTML(cur, 'data-rmode')}</div>${cur === 'tournoi' ? `<div class="tnopt net">${tnOptHTML(o)}</div>` : ''}`;
  const extra = st === 'lobby' && cur === 'tournoi' ? tnOptHTML(o, true) : st === 'lobby' && o.potes ? `<div class="tno-sum">${ic('chat-circle')} avec les questions « entre potes »</div>` : '';
  return `<div class="modecard">${bdg(m.ico, m.c)}<div><b>Version ${m.name}</b><span>${esc(m.d)}</span>${extra}</div></div>`;
}
// les réglages du tournoi : o = {tn, pool} (pool = null : au hasard) ; ro = juste les montrer (pas le chef)
function tnOptHTML(o, ro) {
  const pool = o.pool && o.pool.length ? o.pool : null, n = pool ? pool.length : 0;
  const strip = tag => `<${tag}${tag === 'button' ? ' type="button" aria-label="Changer les jeux"' : ''} class="tno-strip">${pool.slice(0, 10).map(g => `<i style="background-image:url(${mgTh(g)})"></i>`).join('')}${n > 10 ? `<b>+${n - 10}</b>` : ''}${tag === 'button' ? `<em>${ic('pencil-simple')}</em>` : ''}</${tag}>`;
  if (ro) return `<div class="tno-sum">${ic('flag-checkered')} <b>${o.tn} manches</b> · ${pool ? `${ic('hand-pointing')} <b>${n} jeu${n > 1 ? 'x' : ''} choisi${n > 1 ? 's' : ''}</b>` : `${ic('shuffle')} jeux <b>au hasard</b>`}</div>${pool ? strip('div') : ''}`;
  return `<div class="tno-r"><span>${ic('flag-checkered')} Manches</span>${TN_LEN.map(k => `<button type="button" data-tn="${k}" class="${k === o.tn ? 'on' : ''}">${k}<small>${k === 5 ? 'express' : k === 8 ? 'normal' : 'long'}</small></button>`).join('')}</div>
    <div class="tno-r"><span>${ic('game-controller')} Les jeux</span><button type="button" data-tsel="hasard" class="tsel${pool ? '' : ' on'}">${ic('shuffle')}<small>Au hasard</small></button><button type="button" data-tsel="carte" class="tsel${pool ? ' on' : ''}">${ic('hand-pointing')}<small>À la carte${pool ? ` · ${n}` : ''}</small></button></div>
    ${pool ? strip('button') : ''}`;
}
// apply(nouveaux réglages) : en solo, on les garde sur le téléphone ; en ligne, le chef les envoie à la salle
function bindTnOpt(root, o, apply) {
  const pick = async () => { const p = await openTnPicker(o.pool || (TN_POOL.length ? TN_POOL : null)); apply({...o, pool: p}); };
  root.querySelectorAll('[data-tn]').forEach(b => b.addEventListener('click', () => apply({...o, tn: +b.dataset.tn})));
  root.querySelectorAll('[data-tsel]').forEach(b => b.addEventListener('click', () => { if (b.dataset.tsel === 'hasard') apply({...o, pool: null}); else pick(); }));
  root.querySelectorAll('button.tno-strip').forEach(b => b.addEventListener('click', pick));
}
const tnSoloSet = o => { TN_N = o.tn; if (o.pool && o.pool.length) { TN_POOL = o.pool.slice(); TN_SEL = 'carte'; } else TN_SEL = 'hasard'; tnSave(); SND.tick(); renderPick(); };
// « à la carte » : la grille des vignettes, on coche les jeux du tournoi
function openTnPicker(init) {              // rend la liste choisie (null : aucun jeu coché, donc tous au hasard)
  return new Promise(res => {
    const all = tnAllIds().sort((x, y) => arcKey(x).localeCompare(arcKey(y), 'fr')), sel = new Set(init && init.length ? init : all);
    const done = () => { const p = all.filter(g => sel.has(g)); closePanel(); res(p.length ? p : null); };
    const box = panel(`${bdg('hand-pointing', 'pu')} Les jeux du tournoi`, `<p class="cap">Touche les jeux pour les garder ou les enlever. Le tournoi les tire au sort parmi ceux-là.</p>
      <div class="tnp-bar"><button type="button" data-all>${ic('check-circle')} Tous</button><button type="button" data-none>${ic('x-circle')} Aucun</button><button type="button" data-multi>${ic('users-three')} Tous ensemble</button></div>
      <div class="arcg th tnsel">${all.map(g => `<button type="button" class="arct" data-p="${g}">${mgCardHTML(g, '', `<em class="gth-ck">${ic('check')}</em>`)}</button>`).join('')}</div>
      <div class="tnp-go"><button type="button" class="main" data-ok></button></div>`, 'arcade tnpick');
    const okB = box.querySelector('[data-ok]');      // gardé tout de suite : le bouton est ensuite déplacé hors de la zone qui défile
    const sync = () => { box.querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', sel.has(b.dataset.p))); const n = sel.size, ok = okB; ok.innerHTML = n ? `${ic('check')} Garder ces ${n} jeu${n > 1 ? 'x' : ''}` : `${ic('shuffle')} Aucun : tous au hasard`; };
    box.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => { const g = b.dataset.p; if (sel.has(g)) sel.delete(g); else sel.add(g); SND.tick(); sync(); }));
    box.querySelector('[data-all]').addEventListener('click', () => { all.forEach(g => sel.add(g)); sync(); });
    box.querySelector('[data-none]').addEventListener('click', () => { sel.clear(); sync(); });
    box.querySelector('[data-multi]').addEventListener('click', () => { sel.clear(); all.filter(g => MG_MULTI.has(g)).forEach(g => sel.add(g)); sync(); });
    okB.addEventListener('click', done);
    const x = $('panel') && $('panel').querySelector('.pclose'); if (x) { x.removeEventListener('click', closePanel); x.addEventListener('click', done); }
    const go = box.querySelector('.tnp-go'); if (go && $('panel')) $('panel').appendChild(go);   // le bouton reste collé en bas, hors de la zone qui défile
    sync(); mgThPreload();
  });
}
function renderPick() {
  const pick = $('pick'); if (!pick) return;
  const pool = poolOf(MODE), mx = maxOf(MODE);
  const ms = $('modeSel');
  if (ms) { ms.innerHTML = modeSelHTML(MODE, 'data-mode'); ms.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode))); }
  soloRoster();
  pick.classList.toggle('many', pool.length > 4);
  pick.innerHTML = pool.map(n => `<button type="button" data-n="${esc(n)}" class="pk${n === me ? ' on' : ''}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<i class="toi">TOI</i><b>${esc(n)}</b><em>${esc(PERSO[n].pw)}</em></button>`).join('');
  pick.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const n = b.dataset.n; if (me !== n) SND.select(n);
    const r = soloRoster(); me = n; if (!r.includes(n)) { r.push(n); if (r.length > mx) r.splice(r.findIndex(x => x !== n), 1); } saveRoster(r);
    renderPick();     // on reste sur l'écran de la partie (avant : retour à l'accueil)
  }));
  // le tournoi : combien de manches ; pas de questions « entre potes » (il n'y a que des mini-jeux)
  const tno = $('tnOpt'), po = $('potesOpt'), sb = $('startBtn');
  if (tno) {
    tno.hidden = MODE !== 'tournoi';
    { const o = {tn: TN_N, pool: tnMyPool()}; tno.innerHTML = tnOptHTML(o); bindTnOpt(tno, o, tnSoloSet); }
  }
  if (po && po.closest('label')) po.closest('label').hidden = MODE === 'tournoi';
  if (sb) sb.innerHTML = ic('play') + (MODE === 'tournoi' ? 'Lancer le tournoi' : 'Lancer la partie');
  const inf = $('pkinfo');
  if (inf && PERSO[me]) inf.innerHTML = `${faceHTML(me)}<div><b style="color:${PERSO[me].c}">${esc(me)} · ${esc(PERSO[me].pw)}</b><span>${esc(persoD(me))}</span></div>`;
  if (inf) inf.style.display = MODE === 'tournoi' ? 'none' : '';   // en tournoi, les pouvoirs du plateau ne jouent pas
  const r = soloRoster(), box = $('rost');
  if (box) {
    box.innerHTML = pool.map(n => `<button type="button" data-n="${esc(n)}" class="rc${r.includes(n) ? ' on' : ''}${n === me ? ' me' : ''}" style="--pc:${PERSO[n].c}"${n === me ? ' disabled' : ''}>${faceHTML(n)}<b>${esc(n)}</b></button>`).join('');
    box.querySelectorAll('button:not([disabled])').forEach(b => b.addEventListener('click', () => {
      const n = b.dataset.n, cur = soloRoster();
      if (cur.includes(n)) { if (cur.length <= 2) return toast('Il faut au moins 2 joueurs.', 1800); cur.splice(cur.indexOf(n), 1); }
      else { if (cur.length >= mx) return toast(`${mx} joueurs maximum${mx < MAXP ? ' en Classique' : ''}.`, 1800); cur.push(n); SND.select(n); }
      saveRoster(ORDER.filter(x => cur.includes(x))); renderPick();
    }));
  }
  const nb = $('rostN'); if (nb) nb.textContent = `${r.length} joueurs : toi et ${r.length - 1} bot${r.length > 2 ? 's' : ''}.` + (MODE === 'tournoi' ? '' : ` Ordre du tour : ${r.join(', ')}.`);
}
