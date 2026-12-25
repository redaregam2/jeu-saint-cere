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
  const go = $('tvGo'); go.focus();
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
  const card = n => {
    const v = ROOM.seats[n], who = ROOM.who && ROOM.who[n], on = ROOM.online[n];
    return `<div class="tv-p${v ? ' in' : ''}${v && !on ? ' off' : ''}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<b>${esc(n)}</b><span>${v ? (who ? esc(who) : 'un pote') + (on ? '' : ' · pas connecté') : 'libre : un bot jouera'}</span>${v ? `<i class="tv-ok">${ic('check')}</i>` : ''}</div>`;
  };
  const nIn = ro.filter(n => ROOM.seats[n]).length;
  el.innerHTML = `<div class="tv-lobby">
    <div class="tv-join"><img class="tv-logo" src="img/ui/logo.webp" alt="Tous chez Maury !">
      <div class="tv-qr">${teleQR(link, 300)}</div>
      <p class="tv-scan">Scanne avec ton téléphone<br>pour prendre ton perso</p>
      <div class="tv-code"><span>ou tape le code sur <b>${esc(location.host)}</b></span><b>${esc(code)}</b></div></div>
    <div class="tv-side">
      <div class="tv-mode"><span>${ic(ROOM.mode === 'classique' ? 'dice-five' : ROOM.mode === 'tournoi' ? 'trophy' : 'lightning')}</span><div><b>${ROOM.mode === 'tournoi' ? 'Le tournoi' : 'Version ' + (ROOM.mode === 'classique' ? 'Classique' : 'Ultra')}</b><small>${ROOM.mode === 'classique' ? 'le plateau tel quel, les 4 potes' : ROOM.mode === 'tournoi' ? 'que des mini-jeux, podium à la fin' : 'mini-jeux, paris, événements'}</small></div></div>
      <h2>${ro.length} joueurs · ${nIn ? `${nIn} sur leur téléphone` : 'en attente des téléphones…'}</h2>
      <div class="tv-ps n${ro.length}">${ro.map(card).join('')}</div>
      <div class="tv-foot"><p>${ic('device-mobile')} Quand tout le monde est prêt, ${ROOM.chefN ? `<b>${esc(ROOM.chefN)}</b> (le chef) lance la partie depuis son téléphone…` : 'le premier qui prend son perso devient le chef et lance la partie…'}</p>
        <button type="button" class="tv-go small" id="tvStart">${ic('play')}<span>… ou d’ici</span></button></div>
    </div></div>`;
  $('tvStart').addEventListener('click', e => { e.currentTarget.disabled = true; api(`/room/${code}/start`, {ver: BUILD, opts: netOpts()}).catch(x => { netBar(x.message); renderOnline(); }); });
  return true;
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
