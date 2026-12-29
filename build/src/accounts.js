// ================================================================ COMPTES, CLASSEMENT, SALLE D'ARCADE
// Un compte = un pseudo, un avatar et un code à 4 chiffres (pour le retrouver sur un autre téléphone). Pas d'e-mail.
// Les parties EN LIGNE comptent pour le classement ; celles contre les bots vont seulement sur le profil.
let ACCT = null; try { ACCT = JSON.parse(localStorage.getItem('jeuSCacc') || 'null'); } catch (e) { /* rien */ }
const AVATARS = [...ORDER, '🍺', '🎮', '🔥', '😎', '🤠', '👑', '🐐', '🦁', '🦊', '🐸', '🍕', '⚽'];
const avHTML = (av, big) => PERSO[av] ? `<span class="avt${big ? ' big' : ''}" style="--pc:${PERSO[av].c}">${PHOTO[av] ? `<img src="${PHOTO[av]}" alt="">` : esc(String(av)[0])}</span>` : (AV_IC[av || '🍺'] ? `<span class="avt avi${big ? ' big' : ''}" style="--b:var(--${AV_IC[av || '🍺'][1]})">${ic(AV_IC[av || '🍺'][0])}</span>` : `<span class="avt emo${big ? ' big' : ''}">${esc(av || '🍺')}</span>`);
function saveAcct(a) { ACCT = a; try { a ? localStorage.setItem('jeuSCacc', JSON.stringify(a)) : localStorage.removeItem('jeuSCacc'); } catch (e) { /* rien */ } renderAccBar();
  const g = $('gallery'); if (g && !g.hidden && typeof drawGallery === 'function' && CARDS) drawGallery(); }   // la galerie suit le compte (réponses débloquées)
const accCall = (route, data) => api('/acc/' + route, {...(data || {}), atok: ACCT && ACCT.tok});
const pct = (a, b) => b ? Math.round(100 * a / b) + ' %' : '–';
const dateFR = t => new Date(t).toLocaleDateString('fr-FR', {day: 'numeric', month: 'short'});
const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

// ---------------------------------------------------------------- la barre du compte sur l'accueil
function renderAccBar() {
  const bar = $('accbar'); if (!bar) return;
  const me = ACCT && HAS_API ? `<button type="button" class="accme" data-ac="me">${avHTML(ACCT.av)}<b>${esc(ACCT.name)}</b></button>` : HAS_API ? `<button type="button" class="accnew" data-ac="new">${ic('user-circle')}<b>Crée ton compte</b></button>` : '';
  bar.innerHTML = (ACCT && ACCT.adm && HAS_API ? `<button type="button" class="accadm" data-ac="admin" aria-label="Interface admin" title="Interface admin">${ic('crown')}</button>` : '') + me;   // en haut à droite : le compte (et la couronne de l'admin)
  document.querySelectorAll('.needapi').forEach(x => { x.hidden = !HAS_API; });
  bar.querySelectorAll('[data-ac]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.ac;
    if (k === 'admin') location.hash = '#admin'; else if (k === 'me') openProfile(ACCT.id, true); else if (k === 'new') openAccForm('new'); else if (k === 'board') openBoard(); else openArcade();
  }));
  if (ACCT && HAS_API && !renderAccBar.checked) { renderAccBar.checked = true; accCall('me').then(d => { ACCT.name = d.me.name; ACCT.av = d.me.av; ACCT.ar = d.me.ar; ACCT.qz = d.me.qz || {}; ACCT.adm = !!d.me.adm; ACCT.st = d.me.st; saveAcct(ACCT); sucCheck(ACCT); qzFlush(); }).catch(e => { if (/introuvable/.test(e.message)) saveAcct(null); }); }
}

// les raccourcis de l'accueil (arcade, classement)
document.addEventListener('click', e => { const b = e.target.closest('.shorts [data-ac]'); if (!b) return; if (b.dataset.ac === 'board') openBoard(); else openArcade(); });

// ---------------------------------------------------------------- un grand panneau (compte, classement, profil, arcade)
function panel(title, html, cls) {
  let el = $('panel');
  if (!el) { el = document.createElement('div'); el.id = 'panel'; document.body.appendChild(el); }
  el.className = 'on ' + (cls || ''); el.hidden = false;
  el.innerHTML = `<div class="ph"><b>${title}</b><button type="button" class="pclose" aria-label="Fermer">${ic('x')}</button></div><div class="pbody">${html}</div>`;
  el.querySelector('.pclose').addEventListener('click', closePanel);
  return el.querySelector('.pbody');
}
function closePanel() { const el = $('panel'); if (el) { el.className = ''; el.hidden = true; el.innerHTML = ''; } }

// ---------------------------------------------------------------- créer son compte / se connecter
function openAccForm(mode) {
  let av = ACCT ? ACCT.av : (me && PERSO[me] ? me : '🍺');
  const box = panel(mode === 'new' ? 'Ton compte' : 'Me connecter', `
    <div class="acc-tabs"><button type="button" data-t="new" class="${mode === 'new' ? 'on' : ''}">Créer mon compte</button><button type="button" data-t="login" class="${mode === 'login' ? 'on' : ''}">J’ai déjà un compte</button></div>
    <p class="cap">${mode === 'new' ? 'Un pseudo, un avatar et un code à 4 chiffres : tes parties en ligne comptent pour le classement, et tes records d’arcade sont gardés.' : 'Retrouve ton compte sur ce téléphone avec ton pseudo et ton code.'}</p>
    <label class="fl">Pseudo<input id="accName" maxlength="16" autocomplete="nickname" autocapitalize="words" spellcheck="false" placeholder="Ton pseudo"></label>
    ${mode === 'new' ? `<p class="fl">Ton avatar</p><div class="avpick">${AVATARS.map(a => `<button type="button" data-av="${esc(a)}" class="${a === av ? 'on' : ''}">${avHTML(a)}</button>`).join('')}</div>` : ''}
    <label class="fl">Code à 4 chiffres<input id="accPin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="••••"></label>
    ${mode === 'new' ? '<p class="cap">Retiens-le bien : il sert à retrouver ton compte sur un autre téléphone.</p>' : ''}
    <p class="err" id="accErr"></p>
    <div class="btns"><button type="button" class="main" id="accGo">${mode === 'new' ? 'Créer mon compte' : 'Me connecter'}</button></div>`, 'accp');
  box.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => openAccForm(b.dataset.t)));
  box.querySelectorAll('[data-av]').forEach(b => b.addEventListener('click', () => { av = b.dataset.av; box.querySelectorAll('[data-av]').forEach(x => x.classList.toggle('on', x === b)); if (PERSO[av]) SND.select(av); }));
  const pin = $('accPin'); pin.addEventListener('input', () => { pin.value = pin.value.replace(/\D/g, '').slice(0, 4); });
  $('accGo').addEventListener('click', async e => {
    const name = $('accName').value.trim(), code = pin.value, err = $('accErr');
    if (name.length < 2) { err.textContent = 'Choisis un pseudo (2 à 16 lettres).'; return; }
    if (!/^\d{4}$/.test(code)) { err.textContent = 'Le code fait 4 chiffres.'; return; }
    e.target.disabled = true; err.textContent = '';
    try {
      const d = await api('/acc/' + mode, {name, pin: code, av});
      saveAcct({tok: d.tok, id: d.me.id, name: d.me.name, av: d.me.av, ar: d.me.ar, qz: d.me.qz || {}, adm: !!d.me.adm, st: d.me.st}); qzFlush(); sucCheck(ACCT);
      toast(mode === 'new' ? `Bienvenue ${d.me.name} !` : `Re-bonjour ${d.me.name} !`, 2200); SND.fanfare();
      openProfile(d.me.id, true, d.me);
    } catch (x) { err.textContent = x.message; e.target.disabled = false; }
  });
}

// ---------------------------------------------------------------- les réponses des cartes quiz : chaque compte les débloque en répondant juste en partie
// 1 = réussie (réponse débloquée), 0 = ratée, rien = jamais tombée. Sans compte, on garde les résultats sur le téléphone
// et ils passent sur le compte dès qu'on en crée un (ou qu'on se connecte).
let QZL = {}; try { QZL = JSON.parse(localStorage.getItem('jeuSCqz') || '{}'); } catch (e) { /* rien */ }
const qzState = ref => ACCT && ACCT.qz ? ACCT.qz[ref] : undefined;
function qzLocal(ref, ok) { if (ok) QZL[ref] = 1; else if (QZL[ref] === undefined) QZL[ref] = 0; try { localStorage.setItem('jeuSCqz', JSON.stringify(QZL)); } catch (e) { /* rien */ } }
function qzRecord(ref, ok) {
  if (!ref || !/^Q\d/.test(String(ref))) return;
  if (ACCT && HAS_API) {
    ACCT.qz = ACCT.qz || {}; const was = ACCT.qz[ref];
    if (ok) ACCT.qz[ref] = 1; else if (was === undefined) ACCT.qz[ref] = 0;
    saveAcct(ACCT);
    accCall('quiz', {items: [[ref, ok ? 1 : 0]]}).catch(() => qzLocal(ref, ok));     // hors ligne : renvoyé plus tard
    if (ok && was !== 1) setTimeout(() => toast('Réponse débloquée dans tes cartes', 2400), 2600);
  } else qzLocal(ref, ok);
}
async function qzFlush() {
  const items = Object.entries(QZL); if (!items.length || !ACCT || !HAS_API) return;
  try { const d = await accCall('quiz', {items}); ACCT.qz = d.qz || ACCT.qz; saveAcct(ACCT); QZL = {}; localStorage.removeItem('jeuSCqz'); } catch (e) { /* on réessaiera */ }
}

// ---------------------------------------------------------------- profil d'un joueur
async function openProfile(id, mine, pre) {
  const box = panel(mine ? 'Mon profil' : 'Profil', '<p class="cap">Chargement…</p>', 'prof');
  let a = pre;
  if (!a) { try { a = mine ? (await accCall('me')).me : (await fetch('/api/acc/view?id=' + encodeURIComponent(id)).then(r => r.json())).acc; } catch (e) { a = null; } }
  if (!a) { box.innerHTML = '<p class="cap">Profil introuvable.</p>'; return; }
  const st = a.st || {}, mk = new Date().toISOString().slice(0, 7), mo = (a.mo || {})[mk] || {g: 0, w: 0, p: 0};
  const fav = Object.entries(st.perso || {}).sort((x, y) => y[1] - x[1])[0];
  const tile = (v, l) => `<div class="tile"><b>${v}</b><span>${l}</span></div>`;
  const ar = Object.entries(a.ar || {}).filter(([g]) => MINI[g]);
  box.innerHTML = `<div class="phero">${avHTML(a.av, true)}<div><b>${esc(a.name)}</b><span>membre depuis le ${dateFR(a.created)}</span></div></div>
    <div class="tiles">${tile(st.g || 0, 'parties en ligne')}${tile(st.w || 0, 'victoires')}${tile(pct(st.w || 0, st.g || 0), 'de victoires')}${tile(st.g ? Math.round(st.pts / st.g) : '–', 'pintes en moyenne')}${tile(st.best || '–', 'record de pintes')}${tile(st.pod || 0, 'podiums')}</div>
    <div class="tiles two">${tile(`${mo.p} pt${mo.p > 1 ? 's' : ''}`, `championnat de ${MONTHS[new Date().getMonth()]}`)}${tile(`${(st.solo || {}).w || 0} / ${(st.solo || {}).g || 0}`, 'victoires contre les bots')}</div>
    ${sucHTML(a)}
    ${mine ? (() => { const z = Object.values(a.qz || {}), ok = z.filter(v => v === 1).length, ko = z.filter(v => v === 0).length;
      return `<h4>Cartes quiz</h4><div class="tiles two">${tile(ok, 'réponses débloquées')}${tile(ko, 'cartes ratées')}</div><div class="btns"><button type="button" id="accQz">${ic('cards')} Voir mes cartes quiz</button></div>`; })() : ''}
    ${fav ? `<div class="favp">${faceHTML(fav[0])}<span>Perso préféré : <b>${esc(fav[0])}</b> (${fav[1]} partie${fav[1] > 1 ? 's' : ''})</span></div>` : ''}
    ${ar.length ? `<h4>Records d’arcade</h4><div class="arl">${ar.map(([g, r]) => `<div><span>${MINI[g].ico} ${esc(MINI[g].name)}</span><b>${esc(r.txt)}</b></div>`).join('')}</div>` : ''}
    <h4>Dernières parties</h4>${(a.games || []).length ? `<div class="gl">${a.games.slice(0, 15).map(gameRow).join('')}</div>` : '<p class="cap">Pas encore de partie. Lance-toi !</p>'}
    ${mine ? `<h4>Mon avatar</h4><div class="avpick">${AVATARS.map(v => `<button type="button" data-av="${esc(v)}" class="${v === a.av ? 'on' : ''}">${avHTML(v)}</button>`).join('')}</div><div class="btns">${ACCT && ACCT.adm ? `<button type="button" id="accAdm">${ic('crown')} Interface admin</button>` : ''}<button type="button" id="accOut">Me déconnecter de ce téléphone</button></div>` : ''}`;
  if (mine) {
    if ($('accQz')) $('accQz').addEventListener('click', () => { closePanel(); GQS = 'tout'; openGallery('quiz'); });
    box.querySelectorAll('[data-av]').forEach(b => b.addEventListener('click', async () => { try { const d = await accCall('edit', {av: b.dataset.av}); saveAcct({...ACCT, av: d.me.av}); openProfile(id, true, d.me); } catch (x) { toast(x.message, 2000); } }));
    if ($('accAdm')) $('accAdm').addEventListener('click', () => { closePanel(); location.hash = '#admin'; });
    $('accOut').addEventListener('click', async () => { try { await accCall('logout'); } catch (x) { /* déjà déconnecté */ } saveAcct(null); closePanel(); toast('Déconnecté. Ton compte reste là, avec ton pseudo et ton code.', 3000); });
  }
}
function gameRow(gm) {
  const res = gm.res || [], who = gm.who || {};
  const top = res.map(([n, t], i) => `<span class="${n === gm.me ? 'me' : ''}">${i < 3 ? rankBadge(i) : (i + 1) + 'e'} ${esc(n)}${who[n] ? ` <i>(${esc(who[n])})</i>` : ''} <b>${t}</b></span>`).join('');
  return `<div class="grow"><div class="gh"><b>${gm.solo ? ic('device-mobile') + ' Contre les bots' : ic('globe') + ' En ligne'}</b><span>${dateFR(gm.at)}${gm.rank ? ` · ${gm.rank === 1 ? 'victoire !' : gm.rank + 'e'}` : ''}</span></div><div class="gres">${top}</div></div>`;
}

// ---------------------------------------------------------------- le classement
async function openBoard(tab) {
  tab = tab || 'mois';
  const box = panel(`${bdg('trophy', 'ye')} Classement`, '<p class="cap">Chargement…</p>', 'boardp');
  let d; try { d = await fetch('/api/board', {cache: 'no-store'}).then(r => r.json()); } catch (e) { box.innerHTML = '<p class="cap">Impossible de charger le classement.</p>'; return; }
  const mk = d.month, mName = MONTHS[+mk.slice(5) - 1];
  const tabs = [['mois', 'Ce mois-ci'], ['tout', 'Général'], ['arcade', 'Arcade'], ['parties', 'Parties']];
  const row = (a, i, right, sub) => `<button type="button" class="brow${ACCT && a.id === ACCT.id ? ' me' : ''}" data-id="${esc(a.id)}"><i class="rk">${i < 3 ? rankBadge(i) : i + 1}</i>${avHTML(a.av)}<span class="bn"><b>${esc(a.name)}</b><small>${sub}</small></span><em>${right}</em></button>`;
  let html = '';
  if (tab === 'mois') {
    const L = d.players.filter(a => a.mo && a.mo[mk] && a.mo[mk].g).sort((x, y) => y.mo[mk].p - x.mo[mk].p || y.mo[mk].w - x.mo[mk].w);
    html = `<p class="cap">Championnat de ${mName} : 3 points pour une victoire, 2 pour la 2e place, 1 pour la 3e (parties en ligne).</p>` +
      (L.length ? L.map((a, i) => row(a, i, `${a.mo[mk].p} pts`, `${a.mo[mk].w} victoire${a.mo[mk].w > 1 ? 's' : ''} · ${a.mo[mk].g} partie${a.mo[mk].g > 1 ? 's' : ''}`)).join('') : '<p class="cap">Personne n’a encore joué ce mois-ci.</p>');
  } else if (tab === 'tout') {
    const L = d.players.filter(a => a.st && a.st.g).sort((x, y) => y.st.w - x.st.w || y.st.w / y.st.g - x.st.w / x.st.g);
    html = (L.length ? L.map((a, i) => row(a, i, `${a.st.w} ${ic('trophy')}`, `${a.st.g} parties · ${pct(a.st.w, a.st.g)} · ${Math.round(a.st.pts / a.st.g)} pintes en moyenne`)).join('') : '<p class="cap">Pas encore de partie en ligne comptée. Créez vos comptes et lancez une partie !</p>');
  } else if (tab === 'arcade') {
    const K = arcKings(d.arcade);
    html = `<p class="cap">${ic('crown')} Le roi de l’arcade : le plus de 🥇 1res places sur les mini-jeux, puis de 🥈 2es, puis de 🥉 3es.</p>` +
      (K.length ? K.map(a => row(a, a.rk - 1, `${a.m[0]} ${ic('crown')}`, arcMed(a.m))).join('') : '<p class="cap">Personne n’a encore de record en arcade.</p>') +
      `<h4 class="arch">${ic('game-controller')} Jeu par jeu</h4>`;
    html += MINI_IDS.filter(g => d.arcade[g]).sort((x, y) => (d.arcade[y].length > 0) - (d.arcade[x].length > 0))   // les jeux qui ont un podium d'abord
      .map(g => `<div class="arcb"><div class="ah">${MINI[g].ico} <b>${esc(MINI[g].name)}</b></div>${d.arcade[g].length ? d.arcade[g].slice(0, 5).map((r, i) => `<div class="ar"><i>${i < 3 ? rankBadge(i) : i + 1}</i>${avHTML(r.av)}<span>${esc(r.name)}</span><b>${esc(r.txt)}</b></div>`).join('') : '<p class="cap">Pas encore de record.</p>'}</div>`).join('');
  } else {
    html = d.recent.length ? `<div class="gl">${d.recent.map(gameRow).join('')}</div>` : '<p class="cap">Pas encore de partie en ligne comptée.</p>';
  }
  box.innerHTML = `<div class="acc-tabs four">${tabs.map(([k, l]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${l}</button>`).join('')}</div>${html}` +
    (!ACCT ? `<div class="btns"><button type="button" class="main" id="bNew">${ic('user-circle')} Créer mon compte</button><button type="button" id="bLog">Me connecter</button></div>` : '');
  box.querySelectorAll('[data-t]').forEach(b => b.addEventListener('click', () => openBoard(b.dataset.t)));
  box.querySelectorAll('.brow').forEach(b => b.addEventListener('click', () => openProfile(b.dataset.id, ACCT && b.dataset.id === ACCT.id)));
  $('bNew')?.addEventListener('click', () => openAccForm('new')); $('bLog')?.addEventListener('click', () => openAccForm('login'));
}

// ---------------------------------------------------------------- fin de partie : on la fait compter
let reportedKey = '';
function reportGame() {
  if (!S || !S.result || auto || !HAS_API) return;
  const res = S.result.map(r => ({n: r.n, tot: r.tot, pintes: r.pintes, troph: r.troph}));
  if (NET && ROOM && NET.mine) {
    if (reportedKey === NET.gid) return; reportedKey = NET.gid;
    api(`/room/${ROOM.code}/result`, {gid: NET.gid, res}).then(d => { if (d.counted) setTimeout(() => toast('Partie comptée dans le classement', 2800), 2500); sucRefresh(5600); }).catch(() => { /* pas grave */ });
  } else if (!NET && ACCT) {
    const k = 'solo' + S.t0; if (reportedKey === k) return; reportedKey = k;
    accCall('solo', {res, me}).then(() => { setTimeout(() => toast('Partie ajoutée à ton profil (contre les bots, hors classement)', 2800), 2500); sucRefresh(5600); }).catch(() => { /* pas grave */ });
  }
}

// ---------------------------------------------------------------- la salle d'arcade : les mini-jeux en solo, pour battre ses records
let ARCREC = {}; try { ARCREC = JSON.parse(localStorage.getItem('jeuSCarc') || '{}'); } catch (e) { /* rien */ }
// le chrono du lycée est passé à 3 manches (décembre 2026) : ses anciens records ne se comparent plus
// les jeux du comptoir refaits (décembre 2026) : nouvelles règles, nouveaux records
const ARC_RESET = {tennis: 1798254778947, descente: 1798252857258, chrono: 1798088400000, tireuse: 1798097012706, quad: 1798251301208, degaine: 1798097012706, commande: 1798098099989, attrape: 1798098099989, pong: 1798098099989, tape: 1798098099989, pyramide: 1798098099989};
if (ARCREC.chrono && !ARCREC.chrono.v2) delete ARCREC.chrono;
const arcIds = () => MINI_IDS.filter(x => x !== 'chifoumi');
// tous les jeux ensemble, par ordre alphabétique (sans « Le », « La », « L’ »… ni le « 1, 2, 3… » de Moussette)
const arcKey = g => MINI[g].name.replace(/^(1, 2, 3… |Les |Le |La |L’|L')/i, '');
// une carte de jeu : sa vignette (le jeu en pleine partie), son nom, ton record
function mgCardHTML(g, sub, extra) {
  const th = mgTh(g);
  return `<span class="gth${th ? '' : ' noth'}"${th ? ` style="background-image:url(${th})"` : ''}>${th ? '' : `<span class="gth-ico">${MINI[g].ico}</span>`}<i class="gth-b">${MINI[g].ico}</i>${MG_MULTI.has(g) ? `<em class="gth-tag">${ic('users-three')} Tous ensemble</em>` : ''}${extra || ''}</span><span class="gtx"><b>${esc(MINI[g].name)}</b>${sub ? `<small>${sub}</small>` : ''}</span>`;
}
// la carte d'une salle d'arcade : ton record, le meilleur joueur, et un bouton pour le classement du jeu
let ARC_BOARD = null, ARC_BOARD_AT = 0;
const arcMain = txt => String(txt || '').split(' · ')[0];                  // « 66 pts · en 30 secondes » → « 66 pts »
function arcLines(g, r, top) {
  const me = r ? `<span class="al me">${ic('trophy')}<i>Toi</i><b>${esc(arcMain(r.txt))}</b></span>` : `<span class="al pl">${ic('map-pin')}<i>${esc(mgWhere(g) || 'à découvrir')}</i></span>`;
  if (!HAS_API) return me;
  const b = top && top[0];
  const best = top === undefined ? `<span class="al best wait">${ic('crown')}<i>…</i></span>`
    : b ? (ACCT && b.id === ACCT.id ? `<span class="al best">${ic('crown')}<i>Le meilleur, c’est toi !</i></span>` : `<span class="al best">${ic('crown')}<i>${esc(b.name)}</i><b>${esc(arcMain(b.txt))}</b></span>`)
    : `<span class="al best none">${ic('crown')}<i>Pas encore de record</i></span>`;
  return me + best;
}
function arcCardHTML(g, r, top) {
  const th = mgTh(g), isNew = MG_NEW.has(g) && !r;
  return `<span class="gth${th ? '' : ' noth'}"${th ? ` style="background-image:url(${th})"` : ''}>${th ? '' : `<span class="gth-ico">${MINI[g].ico}</span>`}<i class="gth-b">${MINI[g].ico}</i>${MG_MULTI.has(g) ? `<em class="gth-tag">${ic('users-three')} Tous ensemble</em>` : ''}${isNew ? '<em class="gth-new">Nouveau</em>' : ''}${HAS_API ? `<span class="arc-i" role="button" tabindex="0" data-i="${g}" aria-label="Le classement de ${esc(MINI[g].name)}">${ic('ranking')}<em>Top</em></span>` : ''}</span>
    <span class="gtx arcx"><b>${esc(MINI[g].name)}</b><span class="als">${arcLines(g, r, top)}</span></span>`;
}
// le classement d'un jeu, dans un tiroir qui monte du bas
function arcSheet(g, recOf) {
  const old = document.querySelector('.arc-sheet'); if (old) old.remove();
  const G = MINI[g], gd = typeof GUIDE !== 'undefined' && GUIDE[g], r = recOf(g), top = ARC_BOARD ? ARC_BOARD[g] || [] : null;
  const mine = ACCT && top && top.findIndex(x => x.id === ACCT.id);
  const el = document.createElement('div'); el.className = 'arc-sheet';
  el.innerHTML = `<div class="arc-sh" role="dialog" aria-label="Classement ${esc(G.name)}">
    <div class="arc-sh-h">${G.ico}<div><b>${esc(G.name)}</b><small>${ic('ranking')} Le classement</small></div><button type="button" class="arc-sh-x" aria-label="Fermer">${ic('x')}</button></div>
    ${gd && gd.goal ? `<p class="arc-sh-goal">${ic('target')} <span>Ce qui compte : <b>${esc(gd.goal)}</b></span></p>` : ''}
    ${top === null ? '<p class="cap">Le classement n’est pas disponible pour l’instant (pas de connexion).</p>'
      : top.length ? `<div class="arc-sh-l">${top.map((x, i) => `<div class="arw${ACCT && x.id === ACCT.id ? ' me' : ''}"><i>${i < 3 ? rankBadge(i) : i + 1}</i>${avHTML(x.av)}<span>${esc(x.name)}${ACCT && x.id === ACCT.id ? ' <em>toi</em>' : ''}</span><b>${esc(arcMain(x.txt))}</b>${x.txt.includes(' · ') ? `<small>${esc(x.txt.split(' · ').slice(1).join(' · '))}</small>` : ''}</div>`).join('')}</div>`
      : '<p class="arc-sh-none">Personne n’a encore de record ici : à toi d’être le premier !</p>'}
    <div class="arc-sh-me">${r ? `${ic('trophy')} <span>Ton record : <b>${esc(r.txt)}</b>${ACCT && top && mine < 0 && top.length >= 10 ? ' · pas encore dans le top 10' : ''}</span>` : `${ic('trophy')} <span>Tu n’as pas encore joué à ce jeu.</span>`}</div>
    ${!ACCT ? '<p class="cap">Crée ton compte pour apparaître dans le classement.</p>' : ''}
    <button type="button" class="main arc-sh-go">${ic('play')} Jouer</button></div>`;
  document.body.appendChild(el); SND.tick();
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.addEventListener('click', e => { if (e.target === el) close(); });
  el.querySelector('.arc-sh-x').addEventListener('click', close);
  el.querySelector('.arc-sh-go').addEventListener('click', () => { el.remove(); playArcade(g); });
}
// ---------------------------------------------------------------- le roi de l'arcade : le classement général
// Chaque mini-jeu a son podium (les records). On compte qui a le plus de 1res places, puis de 2es, puis de 3es (comme un tableau des médailles).
function arcKings(B) {
  const M = new Map();
  for (const g of arcIds()) (B && B[g] || []).slice(0, 3).forEach((x, i) => {
    const m = M.get(x.id) || {id: x.id, name: x.name, av: x.av, m: [0, 0, 0], g1: []};
    m.m[i]++; if (i === 0) m.g1.push(g); M.set(x.id, m);
  });
  const L = [...M.values()].sort((a, b) => b.m[0] - a.m[0] || b.m[1] - a.m[1] || b.m[2] - a.m[2] || a.name.localeCompare(b.name, 'fr'));
  const same = (a, b) => a.m[0] === b.m[0] && a.m[1] === b.m[1] && a.m[2] === b.m[2];
  L.forEach((x, i) => { x.rk = i && same(x, L[i - 1]) ? L[i - 1].rk : i + 1; });      // ex æquo : même place
  return L;
}
const arcMed = m => `🥇 ${m[0]} · 🥈 ${m[1]} · 🥉 ${m[2]}`;
const arcRk = r => r === 1 ? '1ʳᵉ' : r + 'ᵉ';
// le bandeau en haut de la salle d'arcade : le roi, et ta place
function arcKingHTML(B) {
  if (!B) return '';
  const K = arcKings(B), k = K[0], me = ACCT && K.find(x => x.id === ACCT.id);
  if (!k) return `<button type="button" class="arc-king none"><span class="ak-c">${ic('crown')}</span><span class="ak-t"><small>Le roi de l’arcade</small><b>Personne pour l’instant</b><i>Bats un record : le premier sera roi !</i></span><span class="ak-go">${ic('ranking')}</span></button>`;
  const kings = K.filter(x => x.rk === 1), mine = me && me.rk === 1;
  return `<button type="button" class="arc-king${mine ? ' me' : ''}"><span class="ak-c">${ic('crown')}</span>${avHTML(k.av)}
    <span class="ak-t"><small>${mine ? 'C’est toi le roi de l’arcade !' : kings.length > 1 ? 'Les rois de l’arcade' : 'Le roi de l’arcade'}</small><b>${esc(kings.map(x => x.name).join(' et '))}</b>
    <i>${k.m[0]} première${k.m[0] > 1 ? 's' : ''} place${k.m[0] > 1 ? 's' : ''}${ACCT && !mine ? ` · toi : ${me ? arcRk(me.rk) : 'pas encore classé'}` : ''}</i></span>
    <span class="ak-go">${ic('ranking')} Top</span></button>`;
}
function arcKingSheet() {
  const old = document.querySelector('.arc-sheet'); if (old) old.remove();
  const B = ARC_BOARD, K = B ? arcKings(B) : null, me = ACCT && K && K.find(x => x.id === ACCT.id);
  const th = g => `<i title="${esc(MINI[g].name)}" style="background-image:url(${mgTh(g)})"></i>`;
  const el = document.createElement('div'); el.className = 'arc-sheet';
  el.innerHTML = `<div class="arc-sh" role="dialog" aria-label="Le roi de l’arcade">
    <div class="arc-sh-h">${bdg('crown', 'ye')}<div><b>Le roi de l’arcade</b><small>${ic('ranking')} Le classement général · ${arcIds().length} mini-jeux</small></div><button type="button" class="arc-sh-x" aria-label="Fermer">${ic('x')}</button></div>
    <p class="arc-sh-goal">${ic('crown')} <span>Chaque mini-jeu a son podium. Ce qui compte : <b>le plus de 🥇 1res places</b>, puis de 🥈 2es, puis de 🥉 3es.</span></p>
    ${K === null ? '<p class="cap">Le classement n’est pas disponible pour l’instant (pas de connexion).</p>'
      : K.length ? `<div class="arc-sh-l">${K.map(x => `<div class="arw akw${ACCT && x.id === ACCT.id ? ' me' : ''}${x.rk === 1 ? ' king' : ''}"><i>${x.rk <= 3 ? rankBadge(x.rk - 1) : x.rk}</i>${avHTML(x.av)}<span>${esc(x.name)}${ACCT && x.id === ACCT.id ? ' <em>toi</em>' : ''}</span><b>${x.m[0]} ${ic('crown')}</b>
          <small>${arcMed(x.m)}</small>${x.g1.length ? `<span class="akth">${x.g1.slice(0, 7).map(th).join('')}${x.g1.length > 7 ? `<em>+${x.g1.length - 7}</em>` : ''}</span>` : ''}</div>`).join('')}</div>`
      : '<p class="arc-sh-none">Personne n’a encore de record : bats-en un, et tu seras le premier roi de l’arcade !</p>'}
    <div class="arc-sh-me">${ic('trophy')} <span>${!ACCT ? 'Crée ton compte pour apparaître dans le classement.' : me ? `Toi : <b>${arcRk(me.rk)}</b> · ${arcMed(me.m)}` : 'Tu n’as pas encore de médaille : finis dans le top 3 d’un mini-jeu pour entrer dans le classement.'}</span></div>
    <button type="button" class="main arc-sh-go">${ic('game-controller')} Aux jeux !</button></div>`;
  document.body.appendChild(el); SND.tick();
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 180); };
  el.addEventListener('click', e => { if (e.target === el) close(); });
  el.querySelector('.arc-sh-x').addEventListener('click', close);
  el.querySelector('.arc-sh-go').addEventListener('click', close);
}
async function arcBoard(force) {                                   // le classement d'arcade du serveur (gardé une minute)
  if (!HAS_API) return null;
  if (!force && ARC_BOARD && Date.now() - ARC_BOARD_AT < 60e3) return ARC_BOARD;
  try { ARC_BOARD = (await fetch('/api/board', {cache: 'no-store'}).then(x => x.json())).arcade || {}; ARC_BOARD_AT = Date.now(); } catch (e) { /* hors ligne */ }
  return ARC_BOARD;
}
let ARC_F = 'all';
const ARC_GOAL = 46;                                          // l'objectif : 46 mini-jeux (les cases grises : ceux qui arrivent)
function openArcade() {
  if (NET && S && !S.over) { toast('Termine d’abord ta partie en ligne.', 2200); return; }
  const recOf = g => (ACCT && ACCT.ar && ACCT.ar[g]) || ARCREC[g];
  const all = arcIds().sort((x, y) => arcKey(x).localeCompare(arcKey(y), 'fr'));
  const F = {all: ['Tous', () => true], multi: ['Tous ensemble', g => MG_MULTI.has(g)], new: ['Jamais joués', g => !recOf(g)]};
  if (!all.some(F[ARC_F][1])) ARC_F = 'all';
  const ids = all.filter(F[ARC_F][1]);
  const box = panel(`${bdg('game-controller', 'pu')} Salle d’arcade`, `<p class="cap">Tous les mini-jeux, seul, autant de fois que tu veux. Bats tes records${ACCT ? '' : ' (crée ton compte pour apparaître dans le classement)'} !</p>
    ${HAS_API ? `<div class="arc-kingw">${ARC_BOARD ? arcKingHTML(ARC_BOARD) : '<button type="button" class="arc-king wait"><span class="ak-c">' + ic('crown') + '</span><span class="ak-t"><small>Le roi de l’arcade</small><b>…</b></span></button>'}</div>` : ''}
    <div class="arc-seg">${Object.entries(F).map(([k, [t, f]]) => `<button type="button" data-f="${k}" class="${k === ARC_F ? 'on' : ''}">${t}<i>${k === 'all' ? Math.max(ARC_GOAL, all.length) : all.filter(f).length}</i></button>`).join('')}</div>
    <div class="arcg th"><button type="button" class="arct arc-rand"><span class="gth rnd"><span class="rnd-q">?</span>${ids.slice(0, 4).map((g, i) => `<i class="rnd-m m${i}" style="background-image:url(${mgTh(g)})"></i>`).join('')}</span><span class="gtx"><b>Au hasard</b><small>${ic('shuffle')} la roulette choisit</small><small>${ic('dice-five')} parmi ${ids.length} jeu${ids.length > 1 ? 'x' : ''}</small></span></button>${ids.map(g => { const r = recOf(g); return `<button type="button" class="arct" data-g="${g}">${arcCardHTML(g, r, ARC_BOARD ? ARC_BOARD[g] || [] : undefined)}</button>`; }).join('')}${ARC_F === 'all' ? Array.from({length: Math.max(0, ARC_GOAL - all.length)}, (_, i) => `<button type="button" class="arct arc-dev" disabled aria-disabled="true"><span class="gth noth arc-dev-th"><span class="gth-ico">${ic('lock-key')}</span><em class="arc-dev-n">${all.length + i + 1}</em></span><span class="gtx"><b>Jeu en développement</b><small>${ic('hammer')} bientôt</small></span></button>`).join('') : ''}</div>`, 'arcade');
  box.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', e => { if (e.target.closest('.arc-i')) return; playArcade(b.dataset.g); }));
  box.querySelectorAll('.arc-i').forEach(b => {
    const go = e => { e.preventDefault(); e.stopPropagation(); arcSheet(b.dataset.i, recOf); };
    b.addEventListener('click', go); b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') go(e); });
  });
  if (HAS_API) arcBoard().then(B => {                                 // le meilleur de chaque jeu, dès que le serveur répond
    if (!B || !box.isConnected) return;
    box.querySelectorAll('.arct[data-g]').forEach(t => { const g = t.dataset.g, als = t.querySelector('.als'); if (als) als.innerHTML = arcLines(g, recOf(g), B[g] || []); });
    const kw = box.querySelector('.arc-kingw'); if (kw) { kw.innerHTML = arcKingHTML(B); kingGo(); }
  });
  const kingGo = () => { const k = box.querySelector('.arc-king:not(.wait)'); if (k) k.addEventListener('click', arcKingSheet); };
  kingGo();
  box.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => { ARC_F = b.dataset.f; SND.tick(); openArcade(); }));
  box.querySelector('.arc-rand').addEventListener('click', async () => {      // la roulette, comme en partie, parmi les jeux affichés
    const gid = ids[Math.floor(Math.random() * ids.length)]; const el = $('panel'); if (el) el.hidden = true;
    mgThPreload(); await mgRoulette(gid, 'Salle d’arcade', 'au hasard', ids); playArcade(gid);
  });
  mgThPreload();
}
// le vrai match contre un bot, comme en duel (sans record)
// le journal des mini-jeux (onglet « Mini-jeux » de l'admin) : chaque mini-jeu terminé, avec ou sans compte.
// Sans compte, seul un numéro d'appareil tiré au hasard permet de regrouper les parties d'un même téléphone.
const MGDEV = (() => { try { let d = localStorage.getItem('jeuSCdev'); if (!/^[a-f0-9]{6}$/.test(d || '')) { d = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'); localStorage.setItem('jeuSCdev', d); } return d; } catch (e) { return ''; } })();
function mgJournal(o) {
  if (auto || typeof HAS_API === 'undefined' || !HAS_API) return;
  try { api('/mg', {...o, dv: MGDEV, atok: ACCT && ACCT.tok}).catch(() => {}); } catch (e) { /* jamais bloquant */ }
}
async function arcadeVs(id) {
  const g = MINI[id], meN = PERSO[me] ? me : (ACCT && PERSO[ACCT.av] ? ACCT.av : 'Reda');
  const pool = Object.keys(PERSO).filter(n => n !== meN), opN = pool[Math.floor(Math.random() * pool.length)];
  const R0 = R; R = Math.random; const cfg = g.cfg([{n: meN}, {n: opN, bot: true}]); R = R0;
  if (g.pre) try { g.pre(cfg); } catch (e) { /* rien */ }
  const head = mgHead(g, 'Salle d’arcade', `${meN} contre ${opN}`);
  await mgCount(g, 'Salle d’arcade', '');
  let raw; MG_PAUSABLE = true;
  try { raw = await g.play(cfg, () => {}, head, {n: meN}); } finally { MG_PAUSABLE = false; }
  if (raw === MG_QUIT) { mgClose(); openArcade(); return; }
  if (raw === MG_AGAIN) return arcadeVs(id);
  const v = g.ok(raw, cfg), win = g.key(v, cfg) > 100, sub = g.sub(v, cfg);
  mgJournal({game: id, m: 'defi', k: g.key(v, cfg), txt: g.fmt(v, cfg) + (sub ? ' · ' + sub : ''), vs: opN, win, pn: meN});
  if (win) { SND.fanfare(); vib([40, 60, 40]); } else SND.cubes(4);
  const again = await new Promise(res => {
    const m = mgShow(mgHead(g, 'Salle d’arcade', '') + `<div class="arcres"><span class="big">${win ? bdg('trophy', 'ye') : g.ico}</span><b>${win ? 'Gagné' : 'Perdu'} contre ${esc(opN)}</b><small>${esc(sub || '')}</small>
      <div class="btns"><button type="button" class="main" data-again>Rejouer</button><button type="button" data-back>Les autres jeux</button></div></div>`, 'res');
    m.querySelector('[data-again]').addEventListener('click', () => res(true), {once: true});
    m.querySelector('[data-back]').addEventListener('click', () => res(false), {once: true});
  });
  if (again) return arcadeVs(id);
  mgClose(); openArcade();
}
async function playArcade(id, replay, direct) {
  const g = MINI[id], el = $('panel'); if (el) el.hidden = true;
  const okRec = r => { if (!r) return null; const T = ARC_RESET[id]; if (!T) return r; if (r.at) return r.at > T ? r : null; return id === 'chrono' && r.v2 ? r : null; };
  const rec = () => okRec(ACCT && ACCT.ar && ACCT.ar[id]) || okRec(ARCREC[id]);
  const r0 = rec();
  // comme en partie : la caméra s'envole jusqu'au lieu du jeu (pas en « Rejouer »)
  if (!replay) await mgFly(id);
  // la règle, puis « Jouer » (ou revoir l'arrivée sur le lieu)
  let go = direct ? true : null;
  while (!direct && (go = await new Promise(res => {
    const m = mgPrepShow(g, {kind: 'arcade', mode: 'arcade', pl: [{n: PERSO[me] ? me : (ACCT && PERSO[ACCT.av] ? ACCT.av : 'Reda')}], rec: r0, fly: mgCanFly(id), vs: !!g.vsArcade});
    m.querySelector('.pp-go').addEventListener('click', () => res(true), {once: true});
    m.querySelector('[data-back]').addEventListener('click', () => res(false), {once: true});
    const f = m.querySelector('[data-fly]'); if (f) f.addEventListener('click', () => res('fly'), {once: true});
    const vb = m.querySelector('[data-vs]'); if (vb) vb.addEventListener('click', () => res('vs'), {once: true});
  })) === 'fly') { mgFlyEnd(); await sleep(250); await mgFly(id); }
  if (!go) { mgClose(); openArcade(); return; }
  if (go === 'vs') return arcadeVs(id);
  const R0 = R; R = Math.random; const cfg = g.cfg ? g.cfg() : {}; R = R0;           // n'abîme pas le tirage d'une partie en cours
  if (g.pre) try { g.pre(cfg); } catch (e) { /* rien */ }    // les extraits du blind test arrivent pendant le compte à rebours
  const head = mgHead(g, 'Salle d’arcade', r0 ? 'record : ' + r0.txt : '');
  await mgCount(g, 'Salle d’arcade', '');
  const meN = PERSO[me] ? me : (ACCT && PERSO[ACCT.av] ? ACCT.av : 'Reda');
  MG_CTX = r0 && g.ghostRec ? {list: [{q: {n: meN, bot: true}, v: g.ghostRec(r0), rec: true}], gk: -1} : null;   // ton record, en fantôme (si le jeu sait le montrer)
  let raw; MG_PAUSABLE = true;
  try { raw = await g.play(cfg, () => {}, head, {n: meN}); } finally { MG_PAUSABLE = false; MG_CTX = null; }
  if (raw === MG_QUIT) { mgClose(); openArcade(); return; }                     // quitté en cours : rien n'est compté
  if (raw === MG_AGAIN) return playArcade(id, true, true);                      // recommencer : tout de suite, sans repasser par la règle
  const v = g.ok(raw, cfg);
  const k = g.key(v, cfg), sub = g.sub(v, cfg), txt = g.fmt(v, cfg) + (sub ? ' · ' + sub : '');
  const best = !r0 || k > r0.k;
  mgJournal({game: id, m: 'arcade', k, txt, best, pn: meN});
  if (!okRec(ARCREC[id]) || k > ARCREC[id].k) { ARCREC[id] = {k, txt, v2: 1, at: Date.now()}; try { localStorage.setItem('jeuSCarc', JSON.stringify(ARCREC)); } catch (e) { /* rien */ } }
  let top = null;
  if (ACCT && HAS_API) {
    try { const d = await accCall('arcade', {game: id, k, txt}); ACCT.ar = ACCT.ar || {}; ACCT.ar[id] = d.rec; saveAcct(ACCT); sucCheck(ACCT); } catch (e) { /* hors ligne */ }
  }
  const B0 = ARC_BOARD, was1 = !!(ACCT && B0 && B0[id] && B0[id][0] && B0[id][0].id === ACCT.id);
  const wasKing = !!(ACCT && B0 && arcKings(B0).some(x => x.rk === 1 && x.id === ACCT.id));
  let crown = '';
  if (HAS_API) { const B = await arcBoard(true); top = B ? B[id] || [] : null;
    if (B && ACCT && top && top[0] && top[0].id === ACCT.id && !was1) {        // une 1re place prise : on le dit, avec la place au classement général
      const me = arcKings(B).find(x => x.id === ACCT.id);
      crown = `<p class="arc-crown">${ic('crown')} <span>${me && me.rk === 1 && !wasKing ? '<b>Tu deviens le roi de l’arcade !</b>' : '<b>Tu prends la 1re place !</b>'} ${me ? `${me.m[0]} couronne${me.m[0] > 1 ? 's' : ''} · ${arcRk(me.rk)} au classement de l’arcade` : ''}</span></p>`;
    }
  }
  if (best) { SND.fanfare(); vib([40, 60, 40]); } else SND.cubes(4);
  const again = await new Promise(res => {
    const m = mgShow(mgHead(g, 'Salle d’arcade', '') + `<div class="arcres"><span class="big">${best ? bdg('trophy', 'ye') : g.ico}</span><b>${esc(g.fmt(v, cfg))}</b><small>${esc(sub || '')}</small>
      <p class="rec">${best ? (r0 ? 'Nouveau record !' : 'Premier record !') : 'Ton record : ' + esc(r0.txt)}</p>${crown}
      ${top && top.length ? `<div class="arcb"><div class="ah">Les meilleurs</div>${top.slice(0, 5).map((r, i) => `<div class="ar${ACCT && r.id === ACCT.id ? ' me' : ''}"><i>${i < 3 ? rankBadge(i) : i + 1}</i>${avHTML(r.av)}<span>${esc(r.name)}</span><b>${esc(r.txt)}</b></div>`).join('')}</div>` : !ACCT && HAS_API ? '<p class="cap">Crée ton compte pour mettre ton record au classement.</p>' : ''}
      <div class="btns"><button type="button" class="main" data-again>Rejouer</button><button type="button" data-back>Les autres jeux</button></div></div>`, 'res');
    m.querySelector('[data-again]').addEventListener('click', () => res(true), {once: true});
    m.querySelector('[data-back]').addEventListener('click', () => res(false), {once: true});
  });
  if (again) return playArcade(id, true);
  mgClose(); openArcade();
}
