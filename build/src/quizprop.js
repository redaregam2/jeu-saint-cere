// ================================================================ « Propose ta question » : n'importe quel visiteur peut écrire une question quiz
// (QCM, vrai/faux, question ouverte, estimation où tout le monde joue), avec la réponse et une photo s'il veut.
// Elle part en attente ; une fois validée par l'admin (#admin), elle entre dans la pioche des cartes quiz du jeu en ligne.
const QPROP = (() => {
  const TYPES = [['qcm', 'QCM', 'Plusieurs réponses, une seule bonne'], ['vf', 'Vrai ou faux', 'Une affirmation à juger'],
    ['open', 'Question ouverte', 'On répond à voix haute'], ['est', 'Estimation', 'Tout le monde joue : le plus proche gagne']];
  const LEVELS = [[1, 'Facile'], [2, 'Simple'], [3, 'Moyen'], [4, 'Dur'], [5, 'Costaud']];
  let st = null, photo = null;

  function el() {
    let e = $('qprop');
    if (!e) { e = document.createElement('div'); e.id = 'qprop'; e.hidden = true; document.body.appendChild(e); }
    return e;
  }
  function open() {
    st = st || {type: 'qcm', pts: 3, aud: 'T', good: 0, nch: 3};
    const e = el(); e.hidden = false; render();
    if (window.SND && SND.pop) SND.pop();
  }
  function close() { el().hidden = true; }
  function val(id) { const x = $(id); return x ? x.value : ''; }
  function keepInputs() {                             // garder ce qui est déjà tapé quand on change de type
    if (!$('qp-text')) return;
    st.text = val('qp-text'); st.ans = val('qp-ans'); st.author = val('qp-author'); st.num = val('qp-num');
    st.ch = [0, 1, 2, 3].map(i => val('qp-ch' + i));
  }
  function render() {
    const e = el(), t = st.type, ch = st.ch || [];
    const choices = t === 'qcm' ? `<label class="qp-l">Les réponses <small>(coche la bonne)</small></label>
        ${[...Array(st.nch).keys()].map(i => `<div class="qp-ch"><input type="radio" name="qp-good" value="${i}" ${st.good === i ? 'checked' : ''} aria-label="Bonne réponse ${i + 1}"><input id="qp-ch${i}" maxlength="90" placeholder="Réponse ${i + 1}" value="${esc(ch[i] || '')}"></div>`).join('')}
        <div class="qp-mini">${st.nch < 4 ? '<button type="button" data-act="more">+ une réponse</button>' : ''}${st.nch > 2 ? '<button type="button" data-act="less">− une réponse</button>' : ''}</div>`
      : t === 'vf' ? `<label class="qp-l">C’est…</label><div class="qp-seg">${['Vrai', 'Faux'].map((x, i) => `<button type="button" data-good="${i}" class="${st.good === i ? 'on' : ''}">${x}</button>`).join('')}</div>`
      : t === 'est' ? `<label class="qp-l" for="qp-num">La bonne réponse (un nombre)</label><input id="qp-num" inputmode="decimal" maxlength="20" placeholder="ex. 1789 ou 5,3" value="${esc(st.num || '')}">`
      : '';
    const ansLabel = t === 'open' ? 'La réponse' : t === 'est' ? 'Réponse affichée <small>(facultatif, ex. « 5,30 € »)</small>' : 'Une précision sur la réponse <small>(facultatif)</small>';
    e.innerHTML = `<div class="qp-box">
      <div class="qp-top"><b>Propose ta question quiz</b><button type="button" class="qp-x" aria-label="Fermer">${ic('x')}</button></div>
      <p class="qp-lead">Elle pourra tomber dans les prochaines parties en ligne, avec ton nom dessus, une fois qu’on l’aura validée.</p>
      <label class="qp-l">Le type de question</label>
      <div class="qp-types">${TYPES.map(([k, n, d]) => `<button type="button" data-type="${k}" class="${t === k ? 'on' : ''}"><b>${n}</b><span>${d}</span></button>`).join('')}</div>
      <label class="qp-l" for="qp-text">La question</label>
      <textarea id="qp-text" maxlength="240" rows="3" placeholder="${t === 'vf' ? 'ex. Vrai ou faux : la Bave traverse Saint-Céré' : t === 'est' ? 'ex. Combien de marches pour monter aux tours de Saint-Laurent ?' : 'ex. Comment s’appelle le patron du Café Maury ?'}">${esc(st.text || '')}</textarea>
      ${choices}
      <label class="qp-l" for="qp-ans">${ansLabel}</label>
      <input id="qp-ans" maxlength="220" value="${esc(st.ans || '')}" placeholder="${t === 'open' ? 'La réponse attendue' : 'ex. une anecdote, une date…'}">
      <label class="qp-l">Une photo pour illustrer <small>(facultatif)</small></label>
      <div class="qp-photo">${photo ? `<img src="${photo}" alt=""><button type="button" data-act="nophoto">Retirer</button>` : ''}<label class="qp-file">${ic('camera')} ${photo ? 'Changer' : 'Ajouter une photo'}<input type="file" accept="image/*" hidden></label></div>
      <label class="qp-l">Difficulté <small>(= points de la carte)</small></label>
      <div class="qp-seg lv">${LEVELS.map(([v, n]) => `<button type="button" data-pts="${v}" class="${st.pts === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label class="qp-l">Pour qui ?</label>
      <div class="qp-seg">${[['T', 'Tout le monde'], ['P', 'Entre potes (sur la bande)']].map(([v, n]) => `<button type="button" data-aud="${v}" class="${st.aud === v ? 'on' : ''}">${n}</button>`).join('')}</div>
      <label class="qp-l" for="qp-author">Ton prénom ou pseudo <small>(facultatif, affiché sur la carte)</small></label>
      <input id="qp-author" maxlength="30" value="${esc(st.author || '')}" placeholder="ex. Florent Bargus">
      <p class="qp-err" id="qp-err"></p>
      <div class="btns"><button type="button" class="main" data-act="send">Envoyer ma question</button></div>
    </div>`;
    e.querySelector('.qp-x').onclick = close;
    e.querySelectorAll('[data-type]').forEach(b => b.onclick = () => { keepInputs(); st.type = b.dataset.type; st.good = 0; render(); });
    e.querySelectorAll('[data-good]').forEach(b => b.onclick = () => { st.good = +b.dataset.good; e.querySelectorAll('[data-good]').forEach(x => x.classList.toggle('on', x === b)); });
    e.querySelectorAll('[data-pts]').forEach(b => b.onclick = () => { st.pts = +b.dataset.pts; e.querySelectorAll('[data-pts]').forEach(x => x.classList.toggle('on', x === b)); });
    e.querySelectorAll('[data-aud]').forEach(b => b.onclick = () => { st.aud = b.dataset.aud; e.querySelectorAll('[data-aud]').forEach(x => x.classList.toggle('on', x === b)); });
    e.querySelectorAll('input[name=qp-good]').forEach(r => r.onchange = () => { st.good = +r.value; });
    e.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const a = b.dataset.act; keepInputs();
      if (a === 'more') { st.nch = Math.min(4, st.nch + 1); render(); }
      else if (a === 'less') { st.nch = Math.max(2, st.nch - 1); if (st.good >= st.nch) st.good = 0; render(); }
      else if (a === 'nophoto') { photo = null; render(); }
      else if (a === 'send') send(b);
    });
    e.querySelector('.qp-file input').onchange = async ev => { const f = ev.target.files && ev.target.files[0]; if (!f) return; keepInputs(); photo = await shrink(f); render(); };
  }
  async function shrink(f) {                          // photo réduite à 1280 px, JPEG léger
    const url = URL.createObjectURL(f);
    const im = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = url; });
    URL.revokeObjectURL(url); if (!im) return null;
    const s = Math.min(1, 1280 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    for (const q of [.85, .75, .65, .55]) { const d = c.toDataURL('image/jpeg', q); if (d.length * .75 < 600 * 1024) return d; }
    return c.toDataURL('image/jpeg', .45);
  }
  async function send(btn) {
    const err = $('qp-err'), t = st.type; err.textContent = '';
    const q = {type: t, text: (st.text || '').trim(), ans: (st.ans || '').trim(), pts: st.pts, aud: st.aud, author: (st.author || '').trim()};
    if (q.text.length < 8) { err.textContent = 'Écris la question (au moins quelques mots).'; return; }
    if (t === 'qcm') {
      const ch = (st.ch || []).slice(0, st.nch).map(x => (x || '').trim());
      if (ch.filter(Boolean).length < 2 || !ch[st.good]) { err.textContent = 'Remplis au moins 2 réponses et coche la bonne.'; return; }
      const kept = ch.map((x, i) => [x, i]).filter(([x]) => x); q.choices = kept.map(([x]) => x); q.good = kept.findIndex(([, i]) => i === st.good);
      if (q.ans) q.ans = ch[st.good] + ' : ' + q.ans;
    } else if (t === 'vf') { q.good = st.good; if (q.ans) q.ans = ['Vrai', 'Faux'][st.good] + ' : ' + q.ans; }
    else if (t === 'est') { const n = parseFloat(String(st.num || '').replace(/\s/g, '').replace(',', '.')); if (!isFinite(n)) { err.textContent = 'Donne la bonne réponse en chiffres.'; return; } q.good = n; }
    else if (!q.ans) { err.textContent = 'Donne la réponse attendue.'; return; }
    if (photo) q.photo = photo;
    btn.disabled = true; btn.textContent = 'Envoi…';
    try {
      let res; try { res = await fetch('api/questions', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(q)}); } catch (e) { throw new Error('pas de connexion au site'); }
      const d = await res.json().catch(() => ({})); if (!res.ok) throw new Error(res.status === 404 ? 'cette fonction n’est pas encore installée sur le serveur' : d.error || 'erreur ' + res.status);
      st = {type: t, pts: 3, aud: st.aud, good: 0, nch: 3, author: q.author}; photo = null;
      el().querySelector('.qp-box').innerHTML = `<div class="qp-top"><b>Merci !</b><button type="button" class="qp-x" aria-label="Fermer">${ic('x')}</button></div>
        <div class="qp-thanks"><div class="qp-stamp">Question reçue !</div><p>Elle sera ajoutée au jeu dès qu’on l’aura validée. Elle pourra tomber dans une prochaine partie en ligne, avec ton nom dessus.</p>
        <div class="btns"><button type="button" class="main" data-act="again">En proposer une autre</button><button type="button" data-act="close">Retour au jeu</button></div></div>`;
      if (window.SND && SND.stamp) SND.stamp();
      const b = el().querySelector('.qp-box'); b.querySelector('.qp-x').onclick = close; b.querySelector('[data-act=close]').onclick = close; b.querySelector('[data-act=again]').onclick = () => render();
    } catch (e) { btn.disabled = false; btn.textContent = 'Envoyer ma question'; err.textContent = 'Pas envoyée : ' + e.message + '.'; }
  }
  return {open, close};
})();

// ---------------------------------------------------------------- l'admin : valider, corriger ou refuser les questions proposées (#admin)
// La clé admin est choisie par le propriétaire et posée sur le serveur ; elle n'est gardée que dans ce navigateur.
const QADMIN = (() => {
  const TN = {qcm: 'QCM', vf: 'Vrai ou faux', open: 'Ouverte', est: 'Estimation'};
  let data = null;
  const key = () => { try { return localStorage.getItem('jeuSCadmin') || ''; } catch (e) { return ''; } };
  const accAdm = () => typeof ACCT !== 'undefined' && ACCT && ACCT.adm && ACCT.tok;   // connecté avec le compte admin : pas besoin de la clé
  function el() { let e = $('qadmin'); if (!e) { e = document.createElement('div'); e.id = 'qadmin'; e.hidden = true; document.body.appendChild(e); } return e; }
  async function call(method, b) {
    const res = await fetch('api/questions/admin', {method, headers: {'Content-Type': 'application/json', 'X-Admin-Key': key(), ...(accAdm() ? {'X-Acc-Tok': ACCT.tok} : {})}, body: b ? JSON.stringify(b) : undefined});
    const d = await res.json().catch(() => ({})); if (!res.ok) throw new Error(d.error || 'erreur ' + res.status); return d;
  }
  function login(msg) {
    el().innerHTML = `<div class="qa-box"><div class="qp-top"><b>Questions proposées</b><button type="button" class="qp-x" aria-label="Fermer">${ic('x')}</button></div>
      <p>${esc(msg || 'Entre la clé admin que tu as posée sur le serveur.')}</p>
      <form id="qa-login"><input type="password" id="qa-key" autocomplete="current-password" aria-label="Clé admin"><button type="submit" class="main">Entrer</button></form></div>`;
    el().querySelector('.qp-x').onclick = () => { el().hidden = true; history.replaceState(null, '', location.pathname + location.search); };
    $('qa-login').onsubmit = e => { e.preventDefault(); try { localStorage.setItem('jeuSCadmin', $('qa-key').value); } catch (x) { /* rien */ } load(); };
  }
  async function load() {
    el().hidden = false;
    if (!key() && !accAdm()) return login();
    try { data = await call('GET'); } catch (e) { return login(e.message); }
    render();
  }
  function qhtml(q, pending) {
    const body = q.type === 'qcm' ? `<ol>${q.choices.map((c, i) => `<li class="${i === q.good ? 'ok' : ''}">${esc(c)}</li>`).join('')}</ol>` : q.type === 'vf' ? `<p>Réponse : <b>${q.good ? 'Faux' : 'Vrai'}</b></p>` : q.type === 'est' ? `<p>Réponse : <b>${esc(String(q.good))}</b></p>` : '';
    return `<div class="qa-q" data-id="${q.id}">
      ${q.photo ? `<img src="qphoto/${q.id}.jpg" alt="">` : ''}
      <div><small>${TN[q.type]} · ${q.pts} pt${q.pts > 1 ? 's' : ''} · ${q.aud === 'P' ? 'entre potes' : 'tout le monde'} · ${esc(q.author || 'anonyme')}</small>
      <textarea data-f="text" rows="2">${esc(q.text)}</textarea>${body}
      <label>Réponse affichée <input data-f="ans" value="${esc(q.ans || '')}"></label>
      <div class="btns">${pending ? '<button type="button" class="main" data-a="approve">Valider</button><button type="button" data-a="reject">Refuser</button>' : '<button type="button" data-a="save">Enregistrer</button><button type="button" data-a="remove">Retirer du jeu</button>'}</div></div></div>`;
  }
  function render() {
    el().innerHTML = `<div class="qa-box"><div class="qp-top"><b>Questions proposées</b><button type="button" class="qp-x" aria-label="Fermer">${ic('x')}</button></div>
      <h4>À valider (${data.pending.length})</h4>${data.pending.map(q => qhtml(q, true)).join('') || '<p class="cap">Rien en attente.</p>'}
      <h4>Dans le jeu (${data.approved.length})</h4>${data.approved.slice().reverse().map(q => qhtml(q, false)).join('') || '<p class="cap">Aucune pour l’instant.</p>'}
      ${key() ? '<div class="btns"><button type="button" data-a="logout">Oublier la clé sur cet appareil</button></div>' : ''}</div>`;
    el().querySelector('.qp-x').onclick = () => { el().hidden = true; history.replaceState(null, '', location.pathname + location.search); };
    el().querySelectorAll('[data-a]').forEach(b => b.onclick = async () => {
      if (b.dataset.a === 'logout') { try { localStorage.removeItem('jeuSCadmin'); } catch (x) { /* rien */ } return login(); }
      const box = b.closest('.qa-q'), id = box.dataset.id, q = {text: box.querySelector('[data-f=text]').value, ans: box.querySelector('[data-f=ans]').value};
      if ((b.dataset.a === 'reject' || b.dataset.a === 'remove') && !confirm('Supprimer cette question ?')) return;
      b.disabled = true;
      try { await call('POST', {id, action: b.dataset.a, q}); data = await call('GET'); render(); } catch (e) { b.disabled = false; alert(e.message); }
    });
  }
  return {load};
})();
// liens « Propose ta question » partout dans le jeu, page admin, et chargement des questions validées pour les parties solo
document.addEventListener('click', e => { const a = e.target.closest('[data-propose]'); if (!a) return; e.preventDefault(); if (typeof closeDrawer === 'function') try { closeDrawer(); } catch (x) { /* rien */ } QPROP.open(); });
(() => {
  if (auto || !/^https?:$/.test(location.protocol)) return;
  fetch('api/questions').then(r => r.ok ? r.json() : null).then(d => { if (d && Array.isArray(d.items)) CQ = d.items.slice().sort((a, b) => a.id < b.id ? -1 : 1); }).catch(() => {});
  const adm = () => { if (location.hash === '#admin') ADMX.load(); };
  window.addEventListener('hashchange', adm); setTimeout(adm, 300);
})();
