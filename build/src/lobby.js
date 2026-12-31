// ================================================================ LE SALON EN LIGNE : un chef de salle
// Celui qui a créé la salle en est le chef : lui seul règle la partie (version, manches, jeux du tournoi, questions entre potes,
// qui joue) et la lance. Les autres prennent leur perso et voient les réglages en direct. Si le chef s'en va, le serveur
// donne la main au premier arrivé encore connecté (avec la télé : le premier téléphone assis).
let lobbyOptsSent = '';
// les réglages de la salle (ceux du serveur, sinon ceux par défaut)
function netOpts() {
  const o = (ROOM && ROOM.opts) || {};
  return {potes: !!o.potes, tn: TN_LEN.includes(o.tn) ? o.tn : TN_ONLINE, pool: Array.isArray(o.pool) && o.pool.length ? o.pool.filter(x => MINI[x]) : null};
}
// le chef change un réglage : on l'envoie au serveur (et on le garde comme préférence sur son téléphone)
function netOptsSet(o) {
  TN_N = o.tn; if (o.pool && o.pool.length) { TN_POOL = o.pool.slice(); TN_SEL = 'carte'; } else TN_SEL = 'hasard'; tnSave();
  SND.tick();
  api(`/room/${ROOM.code}/opts`, {opts: {potes: !!o.potes, tn: o.tn, pool: o.pool && o.pool.length ? o.pool : null}}).catch(x => netBar(x.message));
}
function lobbyRender(box, code, st) {
  const link = location.origin + location.pathname + '#salle=' + code;
  const mySeat = NAMES.find(n => ROOM.seats[n] === 'me');
  const playing = st === 'play' && ROOM.game, lob = st === 'lobby';
  const stale = playing && ROOM.game.ver !== BUILD;
  const over = playing && typeof S !== 'undefined' && S && S.over && NET;
  const chef = !!ROOM.chef, chefN = ROOM.chefN, ro = ROOM.roster || CLASSIC, o = netOpts();
  const chefTxt = chefN ? `<b style="color:${PERSO[chefN].c}">${esc(chefN)}</b>` : ROOM.tv ? '<b>le premier qui prend son perso</b>' : '<b>le créateur de la salle</b>';
  // le chef arrive dans une salle neuve : ses réglages habituels (manches, jeux) deviennent ceux de la salle
  if (chef && lob && !ROOM.opts && lobbyOptsSent !== code) { lobbyOptsSent = code; netOptsSet({potes: false, tn: TN_N, pool: tnMyPool()}); }
  const seat = n => {
    const v = ROOM.seats[n], on = ROOM.online[n];
    const pn = ROOM.who && ROOM.who[n];
    const status = v === 'me' ? (pn ? `toi (${esc(pn)})` : 'toi') : v ? `${pn ? esc(pn) : 'un pote'}, ${on ? 'connecté' : 'pas connecté'}` : (playing ? 'bot' : 'libre (bot)');
    let btn = '';
    if (lob) {
      if (v === 'me') btn = `<button type="button" data-leave="${n}">Laisser</button>`;
      else if (!v) btn = `<button type="button" class="main" data-take="${n}">Prendre</button>`;
      else if (chef) btn = `<button type="button" class="lb-free" data-free="${esc(n)}" title="Libérer la place">${ic('x-circle')} Libérer</button>`;
    }
    const rm = chef && lob && !v && ro.length > 2 ? `<button type="button" class="rm" data-rm="${esc(n)}" title="Retirer de la partie">${ic('x')}</button>` : '';
    const crown = n === chefN ? `<i class="lb-crown" title="Chef de la salle">${ic('crown')}</i>` : '';
    return `<div class="seat${v === 'me' ? ' mine' : ''}${n === chefN ? ' chef' : ''}">${faceHTML(n)}${crown}<b style="color:color-mix(in srgb,${PERSO[n].c} 62%,#fff)">${esc(n)}</b><span>${status}</span>${btn}${rm}</div>`;
  };
  const actions = [];
  if (stale) actions.push(`<p class="cap twist">La partie a été lancée avec une autre version du jeu : recharge la page (Ctrl + F5, ou tire vers le bas sur téléphone).</p>`);
  else if (playing) {
    const mine = mySeat && ROOM.game.humans.includes(mySeat);
    actions.push(`<p class="cap">${over ? 'La partie est finie.' : `Partie en cours${mine ? '' : ' : tu la regardes'}.`}</p><div class="btns"><button type="button" class="main" id="back">${over ? 'Revoir la fin' : 'Retourner à la partie'}</button>${chef ? `<button type="button" id="toLobby">${over ? 'Revenir au salon pour rejouer' : 'Arrêter et revenir au salon'}</button>` : ''}</div>${!chef && over ? `<p class="cap lb-wait">${ic('crown')} ${chefTxt} vous ramène au salon pour la prochaine.</p>` : ''}`);
  } else if (chef) {
    actions.push(`${ROOM.mode !== 'tournoi' ? `<label class="opt"><input type="checkbox" id="potesNet"${o.potes ? ' checked' : ''}> Ajouter les questions « entre potes »</label>` : ''}<div class="btns"><button type="button" class="main" id="go">${ROOM.mode === 'tournoi' ? 'Lancer le tournoi' : 'Lancer la partie'}</button></div><p class="cap">Les places libres seront jouées par des bots.</p>`);
  } else {
    actions.push(!chefN && ROOM.tv && !mySeat ? `<div class="lb-wait">${ic('crown')}<span>Prends ton perso : le premier arrivé devient le chef et lance la partie.<br><small>On peut aussi tout régler et lancer depuis la télé.</small></span></div>`
      : `<div class="lb-wait">${ic('crown')}<span>On attend ${chefTxt} : c’est le chef qui lance la partie${ROOM.tv ? ' (ou la télé)' : ''}.${mySeat ? '' : '<br><small>Prends un perso en attendant !</small>'}</span></div>`);
  }
  const chefBar = lob ? `<div class="lb-chef${chef ? ' me' : ''}">${ic('crown')}<span>${chef ? '<b>Tu es le chef de la salle</b>Tu choisis la version, les joueurs et les réglages, puis tu lances.' : (!chefN && ROOM.tv ? `<b>Pas encore de chef</b><small>Le premier qui prend son perso devient le chef : il choisit la version et les joueurs. La télé peut aussi tout régler.</small>` : `<b>${chefN ? `<em style="color:${PERSO[chefN].c}">${esc(chefN)}</em>` : 'Le créateur de la salle'} est le chef de la salle</b><small>C’est lui qui règle et lance la partie${ROOM.tv ? ' (la télé aussi)' : ''}. Toi, prends ton perso.</small>`)}</span></div>` : '';
  box.innerHTML = `<h3>Partie en ligne</h3>
    <div class="bigcode"><span>Code de la partie</span><b>${esc(code)}</b><small>Donne ce code à tes potes : ils le tapent sur l’accueil, dans « Rejoindre ».</small></div>
    <div class="share"><input type="text" readonly value="${esc(link)}" aria-label="Lien de la salle"><button type="button" id="copy">Copier le lien</button></div>
    ${chefBar}${lobbyModeHTML(st, mySeat)}<p class="cap">${ro.length} joueurs dans la partie, dans l’ordre du tour :</p><div class="seats">${ro.map(seat).join('')}</div>${chef && lob && ro.length < maxOf(ROOM.mode) ? `<div class="addp"><span class="lbl">Ajouter un pote (joué par un bot si personne ne le prend) :</span>${poolOf(ROOM.mode).filter(n => !ro.includes(n)).map(n => `<button type="button" class="rc" data-add="${esc(n)}" style="--pc:${PERSO[n].c}">${faceHTML(n)}<b>${esc(n)}</b></button>`).join('')}</div>` : ''}${actions.join('')}
    <div class="btns"><button type="button" id="quit">Quitter la salle</button></div>`;
  const fail = x => netBar(x.message);
  $('copy').addEventListener('click', () => { navigator.clipboard?.writeText(link).then(() => { $('copy').textContent = 'Lien copié'; }, () => {}); box.querySelector('.share input').select(); });
  $('quit').addEventListener('click', leaveRoom);
  box.querySelectorAll('[data-take]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/seat`, {n: b.dataset.take, take: true, atok: ACCT && ACCT.tok}).catch(fail)));
  box.querySelectorAll('[data-leave]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/seat`, {n: b.dataset.leave, take: false}).catch(fail)));
  box.querySelectorAll('[data-free]').forEach(b => b.addEventListener('click', () => { if (confirm(`Libérer la place de ${b.dataset.free} ?`)) api(`/room/${code}/seat`, {n: b.dataset.free, free: true}).catch(fail); }));
  box.querySelectorAll('.tnopt.net').forEach(t => bindTnOpt(t, netOpts(), netOptsSet));
  box.querySelectorAll('[data-rmode]').forEach(b => b.addEventListener('click', () => { if (!b.classList.contains('on')) api(`/room/${code}/mode`, {mode: b.dataset.rmode}).catch(fail); }));
  box.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => api(`/room/${code}/roster`, {n: b.dataset.rm, on: false}).catch(fail)));
  box.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => { SND.select(b.dataset.add); api(`/room/${code}/roster`, {n: b.dataset.add, on: true}).catch(fail); }));
  $('potesNet')?.addEventListener('change', e => netOptsSet({...netOpts(), potes: e.target.checked}));
  $('go')?.addEventListener('click', e => { e.target.disabled = true; api(`/room/${code}/start`, {ver: BUILD, opts: netOpts()}).catch(x => { e.target.disabled = false; fail(x); }); });
  $('back')?.addEventListener('click', () => { $('setup').hidden = true; });
  $('toLobby')?.addEventListener('click', () => { if (over || confirm('Arrêter la partie pour tout le monde ?')) { try { podiumHide(); } catch (e) { /* rien */ } api(`/room/${code}/lobby`).catch(fail); } });
}
