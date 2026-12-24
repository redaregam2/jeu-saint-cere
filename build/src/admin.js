// ---------------------------------------------------------------- journal des bugs : les erreurs JavaScript des joueurs partent au serveur (sans rien bloquer)
// + le bouton « Signaler un bug » (menu) ; tout se lit sur la page admin (#admin).
const BUGREP = (() => {
  const on = !auto && /^https?:$/.test(location.protocol) && !/claudeusercontent|claude\.ai/.test(location.host);
  const seen = new Set(); let sent = 0;
  const ctx = () => ({build: typeof BUILD !== 'undefined' ? BUILD : '?', ua: navigator.userAgent.slice(0, 180), who: (typeof me !== 'undefined' && me) || '',
    room: (typeof ROOM !== 'undefined' && ROOM && ROOM.code) || '', screen: `${innerWidth}x${innerHeight}@${(devicePixelRatio || 1).toFixed(1)}`});
  function post(b) { if (!on) return Promise.resolve(false); return fetch('api/bug', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({...ctx(), ...b}), keepalive: true}).then(r => r.ok).catch(() => false); }
  function err(msg, stack, where) {
    msg = String(msg || '').slice(0, 400); if (!msg || /ResizeObserver loop|Script error\.?$|chrome-extension|moz-extension|safari-extension/i.test(msg + ' ' + where)) return;
    const k = msg + '|' + where; if (seen.has(k) || sent >= 8) return; seen.add(k); sent++;
    post({kind: 'error', msg, stack: String(stack || '').slice(0, 1600), where: String(where || '').replace(location.origin, '').slice(0, 200)});
  }
  window.addEventListener('error', e => { if (e.filename && !e.filename.startsWith(location.origin)) return; err(e.message, e.error && e.error.stack, `${e.filename || ''}:${e.lineno || 0}:${e.colno || 0}`); });
  window.addEventListener('unhandledrejection', e => { const r = e.reason; err('promesse : ' + (r && r.message || r), r && r.stack, 'promise'); });
  function form() {
    let el = $('bugform'); if (!el) { el = document.createElement('div'); el.id = 'bugform'; document.body.appendChild(el); }
    el.innerHTML = `<div class="bf-box"><div class="qp-top"><b>${bdg('bug', 're')} Signaler un bug</b><button type="button" class="qp-x" aria-label="Fermer">${ic('x')}</button></div>
      <p class="cap">Dis ce qui s’est passé (où, quand, ce que tu faisais). On joint tout seul la version du jeu, ton écran et la partie en cours.</p>
      <textarea id="bf-t" rows="5" maxlength="1500" placeholder="Ex. : sur le mini-jeu de la tireuse, le bouton ne réagit plus…"></textarea>
      <div class="btns"><button type="button" class="main" id="bf-send">Envoyer</button></div><p class="bf-msg" aria-live="polite"></p></div>`;
    el.hidden = false; $('bf-t').focus();
    const close = () => { el.hidden = true; };
    el.querySelector('.qp-x').onclick = close; el.onclick = e => { if (e.target === el) close(); };
    $('bf-send').onclick = async () => {
      const t = $('bf-t').value.trim(), m = el.querySelector('.bf-msg'); if (t.length < 3) { m.textContent = 'Écris au moins quelques mots.'; return; }
      $('bf-send').disabled = true; m.textContent = 'Envoi…';
      const ok = await post({kind: 'report', msg: t, where: location.hash || '/'});
      m.textContent = ok ? 'Merci ! C’est bien arrivé.' : (on ? 'Raté, réessaie dans un instant.' : 'Le signalement ne marche que sur le site en ligne.');
      if (ok) setTimeout(close, 1400); else $('bf-send').disabled = false;
    };
  }
  document.addEventListener('click', e => { const a = e.target.closest('[data-bug]'); if (!a) return; e.preventDefault(); if (typeof closeDrawer === 'function') try { closeDrawer(); } catch (x) { /* rien */ } form(); });
  return {form, err};
})();

// ---------------------------------------------------------------- la page admin (#admin) : un vrai tableau de bord
// La clé admin est choisie par le propriétaire et posée sur le serveur ; elle n'est gardée que dans ce navigateur.
const ADMX = (() => {
  let data = null, tab = 'bugs', timer = 0, onlyOpen = true;
  const key = () => { try { return localStorage.getItem('jeuSCadmin') || ''; } catch (e) { return ''; } };
  const accAdm = () => typeof ACCT !== 'undefined' && ACCT && ACCT.adm && ACCT.tok;   // connecté avec le compte admin : pas besoin de la clé
  function el() { let e = $('adminx'); if (!e) { e = document.createElement('div'); e.id = 'adminx'; e.hidden = true; document.body.appendChild(e); } return e; }
  async function call(method, b) {
    const res = await fetch('api/admin', {method, headers: {'Content-Type': 'application/json', 'X-Admin-Key': key(), ...(accAdm() ? {'X-Acc-Tok': ACCT.tok} : {})}, body: b ? JSON.stringify(b) : undefined});
    const d = await res.json().catch(() => ({})); if (!res.ok) throw new Error(d.error || 'erreur ' + res.status); return d;
  }
  const close = () => { el().hidden = true; clearInterval(timer); history.replaceState(null, '', location.pathname + location.search); };
  const rel = t => { const s = (Date.now() - t) / 1000; return s < 60 ? 'à l’instant' : s < 3600 ? `il y a ${Math.round(s / 60)} min` : s < 86400 ? `il y a ${Math.round(s / 3600)} h` : `il y a ${Math.round(s / 86400)} j`; };
  const dur = ms => { const h = Math.floor(ms / 3600e3); return h >= 24 ? `${Math.floor(h / 24)} j ${h % 24} h` : `${h} h ${Math.floor(ms / 60e3) % 60} min`; };
  const av = a => (typeof PERSO !== 'undefined' && PERSO[a]) ? faceHTML(a) : `<span class="ax-emo">${ic('user')}</span>`;
  const face = n => (typeof PERSO !== 'undefined' && PERSO[n]) ? `<i class="ax-f" style="--pc:${PERSO[n].c}" title="${esc(n)}">${faceHTML(n)}</i>` : '';
  function login(msg) {
    el().hidden = false;
    el().innerHTML = `<div class="ax-login"><div class="ax-brand">Tous chez Maury · <b>admin</b></div><p>${esc(msg || 'Entre la clé admin que tu as posée sur le serveur.')}</p>
      <form id="ax-form"><input type="password" id="ax-key" autocomplete="current-password" aria-label="Clé admin"><button type="submit" class="main">Entrer</button></form>
      <button type="button" class="ax-link" data-x="close">Retour au jeu</button></div>`;
    $('ax-form').onsubmit = e => { e.preventDefault(); try { localStorage.setItem('jeuSCadmin', $('ax-key').value); } catch (x) { /* rien */ } load(); };
    el().querySelector('[data-x=close]').onclick = close;
  }
  async function load() {
    el().hidden = false;
    if (!key() && !accAdm()) return login();
    try { data = await call('GET'); } catch (e) { return login(e.message); }
    render(); clearInterval(timer); timer = setInterval(async () => { if (el().hidden) return clearInterval(timer); try { data = await call('GET'); render(true); } catch (e) { /* on réessaie */ } }, 20000);
  }
  const TABS = [['bugs', ic('bug') + ' Bugs'], ['rooms', ic('dice-five') + ' Parties'], ['acc', ic('user') + ' Comptes'], ['album', ic('camera') + ' Album'], ['quiz', ic('question') + ' Quiz'], ['serveur', ic('hard-drives') + ' Serveur']];
  function kpi(v, l, cls = '') { return `<div class="ax-kpi ${cls}"><b>${v}</b><span>${l}</span></div>`; }
  function body() {
    if (tab === 'serveur') return serveurHTML();
    if (tab === 'bugs') {
      const list = data.bugs.filter(b => !onlyOpen || !b.done);
      return `<div class="ax-bar"><label class="ax-chk"><input type="checkbox" id="ax-open" ${onlyOpen ? 'checked' : ''}> seulement les ouverts</label><span class="sp"></span><button type="button" data-a="bug-clear">Vider les réglés</button></div>
        ${list.map(b => `<div class="ax-card ax-bug${b.done ? ' done' : ''}" data-id="${b.id}">
          <div class="ax-row"><span class="ax-tag ${b.kind}">${b.kind === 'report' ? 'Signalement' : 'Erreur'}${b.n > 1 ? ` ×${b.n}` : ''}</span><span class="ax-when">${rel(b.last || b.at)}</span><span class="sp"></span>
            <button type="button" data-a="bug-done">${b.done ? 'Rouvrir' : ic('check') + ' Réglé'}</button><button type="button" class="ax-del" data-a="bug-del" aria-label="Supprimer">${ic('trash')}</button></div>
          <p class="ax-msg">${esc(b.msg)}</p>
          <div class="ax-meta">${b.who ? `<span>${ic('user')} ${esc(b.who)}</span>` : ''}${b.room ? `<span>${ic('dice-five')} ${esc(b.room)}</span>` : ''}${b.where ? `<span>${ic('map-pin')} ${esc(b.where)}</span>` : ''}<span>${ic('info')} ${esc(b.build || '?')}</span>${b.screen ? `<span>${ic('device-mobile')} ${esc(b.screen)}</span>` : ''}</div>
          ${b.stack || b.ua ? `<details><summary>Détails techniques</summary><pre>${esc(b.stack || '')}\n${esc(b.ua || '')}</pre></details>` : ''}</div>`).join('') || '<p class="ax-empty">Aucun bug ouvert.</p>'}`;
    }
    if (tab === 'rooms') {
      const st = {lobby: ['Salon', 'lobby'], play: ['En cours', 'play'], over: ['Finie', 'over']};
      return data.rooms.map(r => { const s = st[r.status] || [r.status, '']; return `<div class="ax-card ax-room" data-id="${r.code}">
        <div class="ax-row"><b class="ax-code">${esc(r.code)}</b><span class="ax-tag ${s[1]}">${s[0]}</span><span class="ax-tag">${r.mode === 'classique' ? ic('dice-five') + ' Classique' : ic('lightning') + ' Ultra'}</span>${r.online ? `<span class="ax-live">● ${r.online} connecté${r.online > 1 ? 's' : ''}</span>` : ''}<span class="sp"></span><span class="ax-when">${rel(r.touched)}</span>
          <button type="button" class="ax-del" data-a="room-del" aria-label="Fermer la salle">${ic('trash')}</button></div>
        <div class="ax-faces">${r.roster.map(n => `<span class="${r.seated.includes(n) ? 'hum' : 'bot'}">${face(n)}<small>${esc(r.who[n] || (r.seated.includes(n) ? n : 'bot'))}</small></span>`).join('')}</div>
        <div class="ax-meta"><span>${r.moves} coups joués</span>${r.result ? `<span>${ic('trophy')} ${r.result.slice(0, 3).map(x => `${esc(x.n)} ${x.tot}`).join(' · ')}</span>` : ''}<span>créée ${rel(r.created)}</span></div></div>`; }).join('') || '<p class="ax-empty">Aucune salle pour l’instant.</p>';
    }
    if (tab === 'acc') {
      return data.accounts.map(a => `<div class="ax-card ax-acc" data-id="${a.id}"><div class="ax-row"><span class="ax-av">${av(a.av)}</span><b>${esc(a.name)}</b>
        <span class="ax-meta"><span>${a.g} en ligne · ${a.w} victoire${a.w > 1 ? 's' : ''}</span><span>${a.solo} solo</span><span>vu ${rel(a.last)}</span></span><span class="sp"></span>
        <button type="button" data-a="acc-pin">Nouveau code</button><button type="button" class="ax-del" data-a="acc-del" aria-label="Supprimer le compte">${ic('trash')}</button></div></div>`).join('') || '<p class="ax-empty">Aucun compte pour l’instant.</p>';
    }
    if (tab === 'album') {
      return `<div class="ax-grid">${data.album.map(a => `<div class="ax-ph" data-id="${a.id}"><img src="album/${a.id}_t.jpg" alt="" loading="lazy"><div><small>${rel(a.at)}${a.online ? ' · en ligne' : ''}</small>
        <span>${a.players.slice(0, 3).map(p => esc(p.n)).join(' · ')}</span></div><button type="button" class="ax-del" data-a="album-del" aria-label="Supprimer la photo">${ic('trash')}</button></div>`).join('')}</div>` + (data.album.length ? '' : '<p class="ax-empty">L’album est vide.</p>');
    }
    return `<div class="ax-card"><p>${data.stats.pending} question${data.stats.pending > 1 ? 's' : ''} à valider, ${data.stats.approved} déjà dans le jeu.</p><div class="btns"><button type="button" class="main" data-x="quiz">Ouvrir les questions proposées</button></div></div>`;
  }
  // ---------- onglet Serveur : mise à jour automatique depuis GitHub et sauvegardes (état écrit par les scripts du VPS)
  const GH = 'https://github.com/redaregam2/';
  const MAJ = {ok: ['play', 'Active'], retour: ['lobby', 'Version précédente remise'], echec: ['lobby', 'Dernière version refusée'], 'attente-cle': ['lobby', 'En attente de la clé GitHub'],
    'attente-version': ['lobby', 'En attente de la première version'], injoignable: ['lobby', 'GitHub ne répond pas'], erreur: ['error', 'Problème']};
  const majOk = () => { const m = (data.serveur || {}).maj; return !!m && (m.etat === 'ok' || m.etat === 'retour') && Date.now() - m.verifie < 5 * 60e3; };
  function keyHTML(n, titre, k, repo, write) {
    return `<div class="ax-key"><div class="ax-row"><b>${n}. Dépôt <code>${repo}</code></b></div>
      <p>Sur GitHub : <b>Settings › Deploy keys › Add deploy key</b>. Titre : <i>${titre}</i>. Colle la clé, ${write ? '<b>coche</b> « Allow write access »' : '<b>ne coche pas</b> « Allow write access »'}, puis <b>Add key</b>.</p>
      <code class="ax-k">${esc(k || '…')}</code>
      <div class="ax-row"><button type="button" data-copy="${esc(k || '')}"${k ? '' : ' disabled'}>${ic('copy')} Copier la clé</button><a class="ax-lnk" href="${GH}${repo}/settings/keys/new" target="_blank" rel="noopener">${ic('github-logo')} Ouvrir la page GitHub</a></div></div>`;
  }
  function serveurHTML() {
    const sv = data.serveur || {}, m = sv.maj, b = sv.sauvegarde, k = sv.cles;
    if (!m && !k) return `<div class="ax-card"><div class="ax-row"><span class="ax-tag lobby">Pas encore installé</span></div>
      <p class="ax-msg">La mise à jour automatique n’est pas encore sur le serveur. Il faut lancer une dernière fois la commande d’installation depuis ton PC ; ensuite tout se fait d’ici.</p></div>`;
    const st = m ? (MAJ[m.etat] || ['', m.etat]) : ['lobby', 'Démarrage…'];
    const stale = m && Date.now() - m.verifie > 5 * 60e3;
    const majCard = `<div class="ax-card"><div class="ax-row">${ic('cloud-check')}<b>Mise à jour automatique</b><span class="sp"></span><span class="ax-tag ${stale ? 'error' : st[0]}">${stale ? 'Plus de nouvelles' : st[1]}</span></div>
      <p class="ax-msg">${esc(stale ? 'Le serveur ne vérifie plus GitHub depuis ' + rel(m.verifie) + '.' : (m && m.texte) || '')}</p>
      <div class="ax-meta">${m && m.version ? `<span>${ic('info')} version ${esc(m.version)}</span>` : ''}${m && m.at ? `<span>${ic('clock-counter-clockwise')} installée ${rel(m.at)}</span>` : ''}${m ? `<span>vérifié ${rel(m.verifie)}</span>` : ''}</div></div>`;
    const bst = !b ? ['lobby', 'Pas encore faite'] : b.github === 'ok' ? ['play', 'Serveur + GitHub'] : b.github === 'attente' ? ['lobby', 'Serveur seulement'] : ['error', 'GitHub en échec'];
    const sauvCard = `<div class="ax-card"><div class="ax-row">${ic('hard-drives')}<b>Sauvegardes</b><span class="sp"></span><span class="ax-tag ${bst[0]}">${bst[1]}</span></div>
      <p class="ax-msg">${esc(b ? b.texte : 'La première sauvegarde se fait dans les minutes qui suivent l’installation, puis chaque nuit vers 4 h 30.')}</p>
      <div class="ax-meta">${b ? `<span>${ic('clock-counter-clockwise')} ${rel(b.at)}</span><span>${b.locales} copie${b.locales > 1 ? 's' : ''} sur le serveur (14 jours)</span><span>${esc(b.taille)}</span>` : ''}</div>
      <div class="ax-row ax-act"><button type="button" data-a="sauvegarde">${ic('hard-drives')} Sauvegarder maintenant</button></div></div>`;
    const needKeys = !m || m.etat === 'attente-cle' || !b || b.github !== 'ok';
    const steps = needKeys && k ? `<div class="ax-card ax-steps"><div class="ax-row">${ic('github-logo')}<b>À faire une seule fois (depuis ton téléphone)</b></div>
      <p>0. Si ce n’est pas déjà fait, crée sur GitHub deux dépôts <b>privés</b> et <b>vides</b> (sans README) : <code>jeu-saint-cere</code> et <code>jeu-saint-cere-sauvegardes</code>. <a class="ax-lnk" href="https://github.com/new" target="_blank" rel="noopener">Créer un dépôt</a></p>
      ${!m || m.etat === 'attente-cle' ? keyHTML(1, 'serveur-maj', k.maj, 'jeu-saint-cere', false) : ''}
      ${!b || b.github !== 'ok' ? keyHTML(2, 'serveur-sauvegardes', k.sauvegarde, 'jeu-saint-cere-sauvegardes', true) : ''}
      <p class="ax-note">Ces clés sont des clés <b>publiques</b> : elles ne donnent accès qu’à ces deux dépôts, et leur partie secrète reste sur le serveur. Une minute après, cette page passe au vert.</p></div>` : '';
    return steps + majCard + sauvCard;
  }
  function render(soft) {
    const s = data.stats, y = el().querySelector('.ax-body') ? el().querySelector('.ax-body').scrollTop : 0;
    el().innerHTML = `<div class="ax-wrap"><header class="ax-head"><div class="ax-brand">Tous chez Maury · <b>admin</b></div><span class="ax-ver">version ${esc(data.build)} · en ligne depuis ${dur(data.up)} · ${data.mem} Mo</span><span class="sp"></span>
      <button type="button" data-x="refresh" aria-label="Actualiser">${ic('arrow-clockwise')}</button>${key() ? '<button type="button" data-x="logout">Oublier la clé</button>' : ''}<button type="button" class="qp-x" data-x="close" aria-label="Fermer">${ic('x')}</button></header>
      <div class="ax-kpis">${kpi(s.playing, 'parties en cours', s.playing ? 'hot' : '')}${kpi(s.online, 'joueurs connectés', s.online ? 'hot' : '')}${kpi(s.accounts, 'comptes')}${kpi(s.album, 'photos')}${kpi(s.pending, 'quiz à valider', s.pending ? 'warn' : '')}${kpi(s.bugs, 'bugs ouverts', s.bugs ? 'bad' : 'ok')}</div>
      <nav class="ax-tabs">${TABS.map(([k, l]) => `<button type="button" data-t="${k}" class="${k === tab ? 'on' : ''}">${l}${k === 'bugs' && s.bugs ? ` <i>${s.bugs}</i>` : k === 'quiz' && s.pending ? ` <i>${s.pending}</i>` : k === 'serveur' && !majOk() ? ' <i>!</i>' : ''}</button>`).join('')}</nav>
      <div class="ax-body">${body()}</div></div>`;
    if (soft) el().querySelector('.ax-body').scrollTop = y;
    else { const on = el().querySelector('.ax-tabs .on'); if (on && on.scrollIntoView) on.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
    el().querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    const op = $('ax-open'); if (op) op.onchange = () => { onlyOpen = op.checked; render(true); };
    el().querySelectorAll('[data-copy]').forEach(b => b.onclick = async () => {
      const t = b.dataset.copy; let ok = false;
      try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
        const ta = document.createElement('textarea'); ta.value = t; ta.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { /* rien */ } ta.remove();
      }
      b.innerHTML = ok ? ic('check') + ' Copiée' : 'Sélectionne la clé et copie-la'; setTimeout(() => { b.innerHTML = ic('copy') + ' Copier la clé'; }, 2500);
    });
    el().querySelectorAll('[data-x]').forEach(b => b.onclick = async () => {
      const x = b.dataset.x;
      if (x === 'close') return close();
      if (x === 'logout') { try { localStorage.removeItem('jeuSCadmin'); } catch (e) { /* rien */ } return login(); }
      if (x === 'refresh') { b.disabled = true; try { data = await call('GET'); } catch (e) { /* rien */ } return render(true); }
      if (x === 'quiz') return QADMIN.load();
    });
    el().querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
      const a = b.dataset.a, box = b.closest('[data-id]'), id = box ? box.dataset.id : '';
      const q = {action: a, id};
      if (a === 'room-del' && !confirm(`Fermer la salle ${id} ? Les joueurs connectés seront déconnectés.`)) return;
      if (a === 'acc-del' && !confirm('Supprimer ce compte et ses stats ?')) return;
      if (a === 'album-del' && !confirm('Supprimer cette photo de l’album ?')) return;
      if (a === 'bug-del' && !confirm('Supprimer ce bug du journal ?')) return;
      if (a === 'acc-pin') { const pin = prompt('Nouveau code à 4 chiffres pour ce compte :'); if (pin === null) return; if (!/^\d{4}$/.test(pin)) return alert('Le code fait 4 chiffres.'); q.pin = pin; }
      b.disabled = true;
      try { await call('POST', q); data = await call('GET'); render(true); if (a === 'acc-pin') alert('C’est fait : donne-lui son nouveau code. Il devra se reconnecter.'); if (a === 'sauvegarde') alert('C’est demandé : la sauvegarde part dans la minute.'); } catch (e) { b.disabled = false; alert(e.message); }
    });
  }
  return {load};
})();
