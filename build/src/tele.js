// ================================================================ LE MODE TÉLÉ
// La télé (son navigateur, ou un PC branché dessus) ouvre jeu.aderabi.fr/tv : elle crée la salle et affiche un QR code.
// Chacun le scanne avec son téléphone et prend son perso. Pendant la partie, la télé montre le plateau en grand, les
// mini-jeux de tout le monde en direct, la musique et les bruitages ; les téléphones deviennent des manettes, en silence.
// Techniquement, la télé est une spectatrice de la salle (elle rejoue la partie comme les autres) : rien à synchroniser en plus.
let TELE = (() => { try { return sessionStorage.getItem('jeuSCtele') === '1'; } catch (e) { return false; } })();
function teleSet(on) {
  TELE = !!on; try { on ? sessionStorage.setItem('jeuSCtele', '1') : sessionStorage.removeItem('jeuSCtele'); } catch (e) { /* rien */ }
  document.body.classList.toggle('tele', TELE);
}
const teleEl = () => { let e = $('tele'); if (!e) { e = document.createElement('div'); e.id = 'tele'; e.hidden = true; document.body.appendChild(e); } return e; };
function teleQR(txt, px) {                                    // le QR code, dessiné en SVG (net à toutes les tailles)
  try {
    const q = QRGEN(0, 'M'); q.addData(txt); q.make(); const n = q.getModuleCount(), m = 2, s = n + m * 2; let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + m} ${y + m}h1v1h-1z`;
    return `<svg viewBox="0 0 ${s} ${s}" width="${px}" height="${px}" shape-rendering="crispEdges" aria-label="QR code de la salle"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#1a1022"/></svg>`;
  } catch (e) { return ''; }
}
// un téléphone (écran tactile, petit) n'est pas une télé : on lui explique quoi faire au lieu de lancer le mode télé
const teleIsPhone = () => { try { return matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 600; } catch (e) { return false; } };
function telePhoneHelp() {
  const el = teleEl(); el.hidden = false; $('setup').hidden = true; const url = location.host + '/tv';
  el.innerHTML = `<div class="tv-intro tv-phone"><img class="tv-logo" src="img/ui/logo.webp" alt="Tous chez Maury !">
    <h1>${ic('television')} Mode télé</h1>
    <p>Le mode télé se lance <b>sur la télé</b>, pas sur le téléphone.</p>
    <ol class="tv-steps"><li><b>1</b><span>Sur la télé (ou un PC branché dessus), ouvre le navigateur internet.</span></li>
      <li><b>2</b><span>Tape l’adresse :<strong>${esc(url)}</strong></span></li>
      <li><b>3</b><span>Un QR code s’affiche sur la télé : scanne-le avec ce téléphone pour prendre ton perso.</span></li></ol>
    <button type="button" class="tv-go small" id="tvBack">${ic('arrow-left')}<span>Retour à l’accueil</span></button>
    <button type="button" class="tv-link" id="tvAnyway">Ce n’est pas un téléphone ? Lancer quand même ici</button></div>`;
  $('tvBack').addEventListener('click', () => { teleSet(false); el.hidden = true; history.replaceState(null, '', location.pathname); openSetup(); });
  $('tvAnyway').addEventListener('click', () => teleIntro('', true));
}
// ---------------------------------------------------------------- 1. l'écran d'accueil de la télé (avant la salle)
function teleIntro(msg, force) {
  if (!force && teleIsPhone()) { telePhoneHelp(); return; }
  teleSet(true); const el = teleEl(); el.hidden = false; $('setup').hidden = true;
  el.innerHTML = `<div class="tv-intro">${logoHTML('t', 'tv-logo alogo on')}
    <h1>${ic('television')} Mode télé</h1><p>La télé montre le plateau, les mini-jeux et met l’ambiance.<br>Les téléphones servent de manettes.</p>
    <button type="button" class="tv-go" id="tvGo" autofocus>${ic('play')}<span>Commencer</span></button>
    ${msg ? `<p class="tv-err">${esc(msg)}</p>` : ''}<button type="button" class="tv-link" id="tvOut">Retour au jeu normal</button></div>`;
  const go = $('tvGo'); go.focus(); teleNav();
  go.addEventListener('click', async () => {
    go.disabled = true; SND.unlock();
    try { const d = await api('/room', {mode: typeof MODE !== 'undefined' ? MODE : 'ultra', tv: true}); location.hash = 'salle=' + d.code; }
    catch (x) { go.disabled = false; teleIntro('Impossible de créer la salle : ' + x.message); }
  });
  $('tvOut').addEventListener('click', () => { teleSet(false); el.hidden = true; history.replaceState(null, '', location.pathname); openSetup(); });
}
// ---------------------------------------------------------------- 2. la salle vue de la télé : le QR code et les joueurs qui arrivent
function teleLobby() {
  if (ROOM && ROOM.tvMe && !TELE) teleSet(true);               // la télé qui recharge sa page : la salle la reconnaît
  if (!TELE) { queueMicrotask(telePhoneNote); return false; }
  const el = teleEl(), code = ROOM && ROOM.code;
  if (!code) { teleIntro(); return true; }
  const st = ROOM.status;
  if (st === 'play' && ROOM.game) { el.hidden = true; return true; }   // la partie : le plateau prend tout l'écran
  $('setup').hidden = true; el.hidden = false;
  if (st === 'connecting') { el.innerHTML = `<div class="tv-intro"><h1>Connexion à la salle ${esc(code)}…</h1></div>`; return true; }
  if (st === 'gone') { el.innerHTML = `<div class="tv-intro"><h1>Cette salle n’existe plus.</h1><button type="button" class="tv-go" id="tvNew" autofocus>${ic('arrow-counter-clockwise')}<span>Nouvelle salle</span></button></div>`; $('tvNew').addEventListener('click', () => { history.replaceState(null, '', location.pathname + '#tele'); ROOM = null; teleIntro(); }); $('tvNew').focus(); return true; }
  const link = location.origin + location.pathname + '#salle=' + code, ro = ROOM.roster || CLASSIC;
  // la télé règle tout elle-même (version, joueurs, manches), à la souris ou à la télécommande : le serveur la reconnaît comme chef
  const md = modeOk(ROOM.mode), o = netOpts(), mx = maxOf(md), chefN = ROOM.chefN;
  const card = n => {
    const v = ROOM.seats[n], who = ROOM.who && ROOM.who[n], on = ROOM.online[n];
    const rm = !v && ro.length > 2 ? `<button type="button" class="tv-x" data-k="rm-${esc(n)}" data-rm="${esc(n)}" title="Retirer ${esc(n)}" aria-label="Retirer ${esc(n)} de la partie">${ic('x')}</button>` : '';
    return `<div class="tv-p${v ? ' in' : ''}${v && !on ? ' off' : ''}${n === chefN ? ' chef' : ''}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<b>${esc(n)}${n === chefN ? ` <i class="tv-crown" title="Chef de la salle">${ic('crown')}</i>` : ''}</b><span>${v ? (who ? esc(who) : 'un pote') + (on ? '' : ' · pas connecté') : 'libre : un bot jouera'}</span>${v ? `<i class="tv-ok">${ic('check')}</i>` : ''}${rm}</div>`;
  };
  const nIn = ro.filter(n => ROOM.seats[n]).length;
  const TVM = {classique: 'le plateau, les 4 potes', ultra: 'mini-jeux, paris, événements', tournoi: 'que des mini-jeux, comme l’arcade'};
  const modes = `<div class="tv-modes">${Object.keys(MODES).map(k => `<button type="button" class="tv-m${k === md ? ' on' : ''}" data-k="m-${k}" data-rmode="${k}" aria-pressed="${k === md}">${bdg(MODES[k].ico, MODES[k].c)}<span><b>${MODES[k].name}</b><small>${TVM[k]}</small></span></button>`).join('')}</div>`;
  const opt = md === 'tournoi'
    ? `<div class="tv-opt"><span>${ic('flag-checkered')} Manches</span>${TN_LEN.map(k => `<button type="button" class="tv-c${k === o.tn ? ' on' : ''}" data-k="tn-${k}" data-tn="${k}" aria-pressed="${k === o.tn}">${k}<small>${k === 5 ? 'express' : k === 8 ? 'normal' : 'long'}</small></button>`).join('')}<em>${o.pool ? `${ic('hand-pointing')} ${o.pool.length} jeu${o.pool.length > 1 ? 'x' : ''} choisi${o.pool.length > 1 ? 's' : ''}` : `${ic('shuffle')} jeux au hasard`}</em></div>`
    : `<div class="tv-opt"><button type="button" class="tv-c tv-tog${o.potes ? ' on' : ''}" data-k="potes" data-potes aria-pressed="${o.potes}"><i class="tv-box">${o.potes ? ic('check') : ''}</i>Questions « entre potes »</button></div>`;
  const adds = ro.length < mx ? poolOf(md).filter(n => !ro.includes(n)) : [];
  const add = adds.length ? `<div class="tv-add"><span>${ic('plus')} Ajouter</span>${adds.map(n => `<button type="button" class="tv-addp" data-k="add-${esc(n)}" data-add="${esc(n)}" style="--pc:${PERSO[n].c}" aria-label="Ajouter ${esc(n)}">${faceHTML(n)}<b>${esc(n)}</b></button>`).join('')}</div>` : '';
  const fk = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.k : '';   // la télécommande garde sa place
  el.innerHTML = `<div class="tv-lobby">
    <div class="tv-join"><img class="tv-logo" src="img/ui/logo.webp" alt="Tous chez Maury !">
      <div class="tv-qr">${teleQR(link, 300)}</div>
      <p class="tv-scan">Scanne avec ton téléphone<br>pour prendre ton perso</p>
      <div class="tv-code"><span>ou tape le code sur <b>${esc(location.host)}</b></span><b>${esc(code)}</b></div></div>
    <div class="tv-side">
      ${modes}${opt}
      <h2>${ro.length} joueurs · ${nIn ? `${nIn} sur leur téléphone` : 'en attente des téléphones…'}</h2>
      <div class="tv-ps n${ro.length}">${ro.map(card).join('')}</div>
      ${add}
      <div class="tv-foot"><button type="button" class="tv-go" id="tvStart" data-k="start">${ic('play')}<span>${md === 'tournoi' ? 'Lancer le tournoi' : 'Lancer la partie'}</span></button>
        <p>${ic('game-controller')} Tout se règle ici (souris ou télécommande)${chefN ? `, ou sur le téléphone de <b>${esc(chefN)}</b>, le chef` : ', ou sur le téléphone du premier qui prend son perso (il devient le chef)'}. Places libres : des bots.</p></div>
    </div></div>`;
  if (fk) { const f = el.querySelector(`[data-k="${CSS.escape(fk)}"]`) || $('tvStart'); f.focus({preventScroll: true}); }
  const fail = x => netBar(x.message);
  el.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => { if (b.classList.contains('on')) return; SND.tick(); api(`/room/${code}/mode`, {mode: b.dataset.rmode}).catch(fail); }));
  el.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { SND.tick(); api(`/room/${code}/roster`, {n: b.dataset.rm, on: false}).catch(fail); }));
  el.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => { SND.select(b.dataset.add); api(`/room/${code}/roster`, {n: b.dataset.add, on: true}).catch(fail); }));
  el.querySelectorAll('[data-tn]').forEach(b => b.addEventListener('click', () => netOptsSet({...o, tn: +b.dataset.tn})));
  el.querySelector('[data-potes]')?.addEventListener('click', () => netOptsSet({...o, potes: !o.potes}));
  $('tvStart').addEventListener('click', e => { e.currentTarget.disabled = true; api(`/room/${code}/start`, {ver: BUILD, opts: netOpts()}).catch(x => { netBar(x.message); renderOnline(); }); });
  teleNav();
  return true;
}
// la télécommande : les flèches passent d'un bouton à l'autre (le plus proche dans la direction), OK appuie
let teleNavOn = false;
function teleNav() {
  if (teleNavOn) return; teleNavOn = true;
  document.addEventListener('keydown', e => {
    const el = $('tele'), dir = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}[e.key];
    if (!dir || !TELE || !el || el.hidden) return;
    const bs = [...el.querySelectorAll('button:not(:disabled)')].filter(b => b.offsetParent); if (!bs.length) return;
    e.preventDefault();
    const a = document.activeElement; if (!bs.includes(a)) { ($('tvStart') || bs[0]).focus(); return; }
    const r = a.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    // d'abord les boutons sur la même ligne (ou la même colonne), puis les autres
    let best = null, bd = Infinity;
    for (const b of bs) {
      if (b === a) continue;
      const q = b.getBoundingClientRect(), dx = q.left + q.width / 2 - cx, dy = q.top + q.height / 2 - cy;
      const along = dx * dir[0] + dy * dir[1], across = Math.abs(dx * dir[1] + dy * dir[0]);
      if (along <= 4) continue;
      const lined = dir[0] ? q.bottom > r.top + 2 && q.top < r.bottom - 2 : q.right > r.left + 2 && q.left < r.right - 2;
      const d = (lined ? 0 : 1e5) + along + across * 2.5; if (d < bd) { bd = d; best = b; }
    }
    if (best) best.focus();
  });
}
// ---------------------------------------------------------------- 3. les téléphones quand une télé est là : silence, et une note dans la salle
let teleHush = false;
function telePhone() {
  const on = !!(ROOM && ROOM.tv && !TELE);
  if (on !== teleHush) { teleHush = on; try { SND.hush(on); } catch (e) { /* rien */ } }
  const man = on && !!NET && ROOM.status === 'play';
  // (le plateau 3D continue de tourner, en tout petit : la partie attend la fin de ses animations, mais il ne coûte presque rien)
  if (document.body.classList.contains('manette') !== man) document.body.classList.toggle('manette', man);
  if (man) teleManette(); else { const m = $('manette'); if (m) m.hidden = true; }
}
function telePhoneNote() {
  telePhone();
  const ob = $('online');
  if (ob && !(ROOM && ROOM.code) && !ob.querySelector('#teleBtn')) { const card = ob.querySelector('.honline') || ob; card.insertAdjacentHTML('beforeend', `<button type="button" id="teleBtn" class="linkbtn tv-entry">${ic('television')} Mode télé : la partie sur la télé</button>`); $('teleBtn').addEventListener('click', () => { location.hash = 'tele'; }); }
  const box = $('online'); if (!box || !ROOM || !ROOM.tv || TELE || box.querySelector('.tv-note')) return;
  box.insertAdjacentHTML('afterbegin', `<div class="tv-note">${ic('television')}<span><b>La télé est branchée</b>Le plateau et le son sont sur la télé : ton téléphone sert de manette.</span></div>`);
}
// ---------------------------------------------------------------- 4. la manette : ce que le téléphone montre pendant la partie
let teleMT = 0;
function teleManette() {
  let m = $('manette'); if (!m) { m = document.createElement('div'); m.id = 'manette'; document.body.appendChild(m); }
  m.hidden = false;
  if (!teleMT) teleMT = setInterval(() => { if (document.body.classList.contains('manette')) teleManetteDraw(); else { clearInterval(teleMT); teleMT = 0; } }, 400);
  teleManetteDraw();
}
function teleManetteDraw() {
  const m = $('manette'); if (!m || !S || !S.players) return;
  const mineN = NET && NET.mine, mineP = mineN && S.players.find(p => p.n === mineN), cur = S.players[S.cur], myTurn = cur && cur.n === mineN && !S.over;
  const rank = [...S.players].sort((a, b) => b.pintes - a.pintes);
  const html = `<div class="mt-me" style="--pc:${mineP ? PERSO[mineP.n].c : '#888'}">${mineP ? faceHTML(mineP.n) : ''}<div><b>${mineP ? esc(mineP.n) : 'Spectateur'}</b><span>${mineP ? `${mineP.pintes} pinte${mineP.pintes > 1 ? 's' : ''} · ${mineP.pos ? 'case ' + mineP.pos : 'au départ'}` : 'tu regardes la partie'}</span></div></div>
    <div class="mt-turn${myTurn ? ' mine' : ''}">${S.over ? `${ic('trophy')}<b>Partie terminée</b><span>Les résultats sont sur la télé</span>` : myTurn ? `${ic('hand-tap')}<b>À toi de jouer !</b><span>Tes choix s’affichent ici</span>` : `${cur ? faceHTML(cur.n) : ''}<b>Tour de ${cur ? esc(cur.n) : '…'}</b><span>${ic('television')} Regarde la télé</span>`}</div>
    <div class="mt-rank">${rank.map((p, i) => `<div class="${p.n === mineN ? 'me' : ''}" style="--pc:${PERSO[p.n].c}"><i>${i + 1}</i>${faceHTML(p.n)}<b>${esc(p.n)}</b><span>${p.pintes}</span></div>`).join('')}</div>`;
  if (m.dataset.h !== html) { m.dataset.h = html; m.innerHTML = html; }
}
// ---------------------------------------------------------------- 5. au démarrage : /tv (ou #tele) ouvre le mode télé sur cet écran
function teleBoot() {
  window.addEventListener('hashchange', () => { if (/^#(tele|tv)$/.test(location.hash) && !(ROOM && ROOM.code)) teleIntro(); });
  if (/^#(tele|tv)$/.test(location.hash)) { teleIntro(); return true; }
  if (TELE && teleIsPhone()) teleSet(false);                 // un téléphone resté coincé en « télé » : on le libère
  if (TELE) document.body.classList.add('tele');
  return false;
}
// à chaque nouvel état de la salle : la télé cache son écran d'accueil pendant la partie ; les téléphones se mettent en manette
let teleSndT = 0;
function teleSound() {
  let p = $('tvsnd'); const need = TELE && typeof SND !== 'undefined' && SND.state() !== 'running';
  if (!need) { if (p) p.remove(); clearInterval(teleSndT); teleSndT = 0; return; }
  if (!p) { document.body.insertAdjacentHTML('beforeend', `<div id="tvsnd">${ic('speaker-high')} Appuie sur OK (ou clique) pour avoir le son</div>`); }
  if (!teleSndT) teleSndT = setInterval(teleSound, 1000);
}
function teleRoom() {
  if (ROOM && ROOM.tvMe && !TELE) teleSet(true);
  if (TELE) teleSound();
  if (TELE && ROOM && ROOM.status === 'play' && ROOM.game) { const el = $('tele'); if (el) el.hidden = true; }
  telePhone();
}
