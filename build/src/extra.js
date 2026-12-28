
// ---------- version « table 3D » : vraies cartes, HUD des potes, tiroir, galerie
let HAS3D = false;
// effets visuels de la table 3D (hôpital, comico, arrivée, quiz, achats…)
function vfx(k, p, d) {
  if (auto || behind()) return;
  try { juiceEv(k, p, d); } catch (e) { /* jamais bloquant */ }
  if (HAS3D && B3.event) try { B3.event(k, p.n, d); } catch (e) { /* jamais bloquant */ }
}
const OPTS = {potes: false, tn: 0, pool: null};
const pad2 = c => String(c).padStart(2, '0');
const TREF = {client: 'T1', intello: 'T2', coursier: 'T3', pilier: 'T4', crapule: 'T5', trouillard: 'T6', radin: 'T7', cancre: 'T8'};
const OREF = {relance: 'O1', excuse: 'O2', de8: 'O3', coupbas: 'O4', truque: 'O5', platre: 'O6', piston: 'O7'};
const MREF = {M2: 'MI28', Bexor: 'MI35', Quad: 'MI47'};
const cardSrc = ref => 'img/cards/' + ref + '.webp';
function cref(c) {
  if (L[c]) return 'L' + pad2(c);
  const t = C[c] && C[c][0];
  if (t === 'unique' || t === 'tournee') return 'E' + pad2(c);
  if (t === 'house') return 'M' + c;
  if (MSTART[c]) return 'MI' + c;
  return null;
}
// les textes des cartes Lieu imprimées
Object.entries(LTXT).forEach(([c, v]) => { if (L[c]) { L[c][0][2] = v[0]; L[c][1][2] = v[1]; } });
function drawQ() {
  if (!S.qdeck || !S.qdeck.length) S.qdeck = shuffle(Q.map((q, i) => i).filter(i => Q[i][7] !== 'P' || S.potes));
  return S.qdeck.pop();
}
function bigCard(ref, hl) {
  return `<div class="rbig" data-zoom="${ref}"><img src="${cardSrc(ref)}" alt="">${hl ? `<div class="dim ${hl === 'v' ? 'p' : 'v'}"></div><div class="glow ${hl}"></div>` : ''}</div>`;
}
let toastT = 0;
function toast(msg, ms) {
  if (auto || behind()) return;
  const t = $('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('on'); clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('on'), ms || 1500);
}
let splashKey = '';
function splash(txt, col) {
  const s = $('splash'); if (!s) return;
  s.querySelector('b').textContent = txt; s.style.setProperty('--pc', col);
  s.classList.remove('on'); void s.offsetWidth; s.classList.add('on');
  SND.turn(); vib(30);
}
// ---------- tiroir
function openDrawer(tab) {
  dfootLayout();
  const d = $('drawer'); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); $('scrim').classList.add('on');
  if (matsDirty && S) renderMats();               // le tiroir des joueurs n'est mis à jour que quand on l'ouvre
  { const sm = document.querySelector('#homeBtn small'); if (sm) sm.textContent = (typeof NET !== 'undefined' && NET) ? 'tu pourras revenir dans la partie' : 'ta partie reste sauvegardée'; }
  if (tab) showTab(tab);
}
function closeDrawer() { const d = $('drawer'); d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); $('scrim').classList.remove('on'); }
function showTab(tab) {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  document.querySelectorAll('.drawer section').forEach(s => { s.hidden = s.dataset.pane !== tab; });
  if (tab === 'journal') renderLog();
}
// ---------- galerie des cartes (recherche, zoom, photos des quiz en grand)
let CARDS = null, GFAM = 'tout', GQ = '', GQS = 'tout';
// cartes quiz : la réponse ne se voit dans la galerie que si TON compte l'a trouvée en partie (1 = trouvée, 0 = ratée, rien = jamais tombée)
const isQ = ref => ref && ref[0] === 'Q';
const qzOf = ref => (typeof ACCT !== 'undefined' && ACCT && ACCT.qz) ? ACCT.qz[ref] : undefined;
const qzOpen = ref => qzOf(ref) === 1;
function qzCounts(fam) {
  const qs = (CARDS || []).filter(c => isQ(c.ref) && (!fam || c.fam === fam)); let ok = 0, ko = 0;
  for (const c of qs) { const v = qzOf(c.ref); if (v === 1) ok++; else if (v === 0) ko++; }
  return {all: qs.length, ok, ko, nv: qs.length - ok - ko};
}
function goAccount(mode) { const v = $('viewer'); if (v && !v.hidden) { v.hidden = true; v.innerHTML = ''; } openAccForm(mode || 'new'); }
const FAMS = [['tout', 'Tout'], ['quiz', 'Quiz'], ['photo', 'Photos'], ['quizpote', 'Entre potes'], ['lieu', 'Lieux'], ['evenement', 'Événements'], ['objet', 'Objets'], ['mission', 'Missions'], ['trophee', 'Trophées'], ['maison', 'Maisons'], ['perso', 'Persos']];
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
async function openGallery(fam) {
  if (!CARDS) { try { CARDS = await fetch('data/cards.json').then(r => r.json()); } catch (e) { CARDS = []; } }
  if (fam) GFAM = fam;
  const g = $('gallery'); g.hidden = false; pause3D();
  g.innerHTML = `<div class="ghead"><h2>Les cartes</h2><input type="search" id="gq" placeholder="Chercher (question, réponse, lieu…)" value="${esc(GQ)}" aria-label="Chercher une carte"><button type="button" class="round" id="gclose" aria-label="Fermer">${ic('x')}</button></div>
    <div class="gfams">${FAMS.map(([k, l]) => `<button type="button" data-f="${k}" class="${k === GFAM ? 'on' : ''}">${l}</button>`).join('')}</div><div class="ggrid" id="ggrid"></div>`;
  $('gclose').onclick = () => { g.hidden = true; pause3D(); };
  g.querySelectorAll('[data-f]').forEach(b => { b.onclick = () => { GFAM = b.dataset.f; g.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b)); drawGallery(); }; });
  $('gq').oninput = e => { GQ = e.target.value; drawGallery(); };
  drawGallery();
}
function quizBand() {
  if (GFAM !== 'quiz' && GFAM !== 'quizpote') return '';
  if (typeof ACCT === 'undefined' || !ACCT) {
    let local = 0; try { local = Object.values(JSON.parse(localStorage.getItem('jeuSCqz') || '{}')).filter(v => v === 1).length; } catch (e) { /* rien */ }
    return `<div class="qband"><div class="qbt">${bdg('lock-key', 'ye')}<div><b>Les réponses se débloquent en jouant</b>
      <span>Crée ton compte : chaque carte à laquelle tu réponds juste en partie dévoile sa réponse ici.${local ? ` Tu en as déjà trouvé ${local} sur ce téléphone : elles seront débloquées.` : ''}</span></div></div>
      <div class="qbb"><button type="button" class="main" data-acc="new">Créer mon compte</button><button type="button" data-acc="login">J’ai déjà un compte</button></div></div>`;
  }
  const k = qzCounts(GFAM), f = [['tout', 'Toutes', k.all], ['ok', 'Trouvées', k.ok], ['ko', 'Ratées', k.ko], ['nv', 'Pas vues', k.nv]];
  return `<div class="qband"><div class="qbt">${bdg('lock-key-open', 'gr')}<div><b>${k.ok} / ${k.all} réponses débloquées</b><span>Réponds juste en partie pour débloquer les autres.</span></div></div>
    <div class="qbar"><i style="width:${k.all ? Math.round(100 * k.ok / k.all) : 0}%"></i></div>
    <div class="qfil">${f.map(([c, l, n]) => `<button type="button" data-qs="${c}" class="${c === GQS ? 'on' : ''}">${l} <i>${n}</i></button>`).join('')}</div></div>`;
}
function drawGallery() {
  const q = norm(GQ).trim(), quizTab = GFAM === 'quiz' || GFAM === 'quizpote';
  const list = CARDS.filter(c => q || GFAM === 'tout' || c.fam === GFAM || (GFAM === 'photo' && c.photo))
    .filter(c => !quizTab || q || GQS === 'tout' || (GQS === 'ok' ? qzOf(c.ref) === 1 : GQS === 'ko' ? qzOf(c.ref) === 0 : qzOf(c.ref) === undefined))
    // on ne cherche dans la réponse que si elle est débloquée (sinon la recherche la trahirait)
    .filter(c => !q || norm([c.text, isQ(c.ref) && !qzOpen(c.ref) ? '' : c.ans, c.title, c.theme, isQ(c.ref) && !qzOpen(c.ref) ? '' : (c.ch || []).join(' ')].join(' ')).includes(q));
  const old = $('gallery').querySelector('.qband'); if (old) old.remove();
  const band = quizBand(); if (band) $('ggrid').insertAdjacentHTML('beforebegin', band);
  const gb = $('gallery').querySelector('.qband');
  if (gb) { gb.querySelectorAll('[data-qs]').forEach(b => { b.onclick = () => { GQS = b.dataset.qs; drawGallery(); }; }); gb.querySelectorAll('[data-acc]').forEach(b => { b.onclick = () => goAccount(b.dataset.acc); }); }
  const mark = c => { if (!isQ(c.ref) || typeof ACCT === 'undefined' || !ACCT) return ''; const v = qzOf(c.ref); return v === 1 ? `<b class="qs ok">${ic('check')}</b>` : v === 0 ? `<b class="qs ko">${ic('x')}</b>` : ''; };
  const lab = c => c.fam === 'quiz' || c.fam === 'quizpote' ? `<em>${esc(c.theme || '')}</em> ${esc(c.text)}` : `<em>${esc(c.title || '')}</em>${c.case ? ' · case ' + c.case : ''}`;
  $('ggrid').innerHTML = list.length ? list.map(c => `<div role="button" tabindex="0" class="gcard${c.ref[0] === 'Q' ? ' q' : ''}" data-zoom="${c.ref}"><div class="im">${mark(c)}<img loading="lazy" decoding="async" src="img/cards/thumb/${c.ref}.webp" alt="" width="240" height="335"></div><span>${lab(c)}</span></div>`).join('')
    : '<p class="gempty">Aucune carte ne correspond.</p>';
}
function openViewer(ref, noAns) {
  const v = $('viewer'), c = CARDS && CARDS.find(x => x.ref === ref);
  const quiz = ref[0] === 'Q';
  let showPhoto = false, masked = quiz;
  const hasAcc = typeof ACCT !== 'undefined' && !!ACCT, st = quiz ? qzOf(ref) : undefined, open = quiz && !noAns && st === 1;
  const lockTxt = noAns ? 'Réponse cachée' : !hasAcc ? 'Réponse cachée · crée ton compte pour la débloquer en jouant' : st === 0 ? 'Ratée en partie · trouve-la pour débloquer la réponse' : 'Réponse cachée · trouve-la en partie pour la débloquer';
  const chip = quiz && !noAns && hasAcc ? `<p class="vqs ${st === 1 ? 'ok' : st === 0 ? 'ko' : 'nv'}">${st === 1 ? ic('check') + ' Trouvée' : st === 0 ? ic('x') + ' Ratée' : ic('lock-key') + ' Jamais tombée'}</p>` : '';
  const draw = () => {
    const src = showPhoto ? `img/photos/${ref}.jpg` : `img/cards/hd/${ref}.webp`;
    v.innerHTML = `${chip}<div class="vstage" id="vstage"><div class="vwrap" id="vwrap"><img src="${src}" alt="">${quiz && !showPhoto && masked ? `<div class="mask" id="vmask">${open ? 'Réponse cachée · touche pour voir' : lockTxt}</div>` : ''}</div></div>
      ${quiz && !showPhoto && !masked && c ? `<p class="vcap">Réponse : <b>${esc(c.ans)}</b></p>` : ''}
      <div class="vbar">${c && c.photo ? `<button type="button" id="vph">${showPhoto ? 'Voir la carte' : 'Voir la photo en grand'}</button>` : ''}${open && !showPhoto ? `<button type="button" id="vans">${masked ? 'Voir la réponse' : 'Cacher la réponse'}</button>` : ''}${quiz && !noAns && !hasAcc && !showPhoto ? `<button type="button" id="vacc">${ic('lock-key')} Créer mon compte</button>` : ''}<button type="button" class="main" id="vclose">Fermer</button></div>`;
    $('vclose').onclick = () => { v.hidden = true; v.innerHTML = ''; pause3D(); };
    if ($('vph')) $('vph').onclick = () => { showPhoto = !showPhoto; draw(); };
    if ($('vans')) $('vans').onclick = () => { masked = !masked; draw(); };
    if ($('vacc')) $('vacc').onclick = () => goAccount('new');
    if ($('vmask') && open) $('vmask').onclick = () => { masked = false; draw(); };
    zoomable($('vstage'), $('vwrap'));
  };
  v.hidden = false; draw(); pause3D();
}
// la table 3D se met en pause sous la galerie et le zoom (plus rien ne rame derrière)
function pause3D() { if (HAS3D) B3.pause(!$('gallery').hidden || !$('viewer').hidden || !!window.__mgHide); }
function zoomable(stage, el) {
  let s = 1, x = 0, y = 0; const pts = new Map(); let lastTap = 0;
  const apply = () => { el.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
  stage.onpointerdown = e => { pts.set(e.pointerId, {x: e.clientX, y: e.clientY}); stage.setPointerCapture(e.pointerId);
    const n = performance.now(); if (pts.size === 1 && n - lastTap < 280) { s = s > 1.2 ? 1 : 2.6; x = y = 0; apply(); } lastTap = n; };
  stage.onpointermove = e => {
    const p = pts.get(e.pointerId); if (!p) return;
    if (pts.size === 2) {
      const [a, b] = [...pts.values()], d0 = Math.hypot(a.x - b.x, a.y - b.y);
      p.x = e.clientX; p.y = e.clientY; const [a2, b2] = [...pts.values()], d1 = Math.hypot(a2.x - b2.x, a2.y - b2.y);
      if (d0 > 10) s = Math.max(1, Math.min(6, s * d1 / d0)); apply(); return;
    }
    if (s > 1) { x += e.clientX - p.x; y += e.clientY - p.y; apply(); }
    p.x = e.clientX; p.y = e.clientY;
  };
  stage.onpointerup = stage.onpointercancel = e => { pts.delete(e.pointerId); if (s <= 1) { x = y = 0; apply(); } };
  stage.onwheel = e => { e.preventDefault(); s = Math.max(1, Math.min(6, s * Math.exp(-e.deltaY * .002))); if (s === 1) x = y = 0; apply(); };
}
document.addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]'); if (!z) return;
  e.preventDefault();
  (async () => { if (!CARDS) { try { CARDS = await fetch('data/cards.json').then(r => r.json()); } catch (x) { CARDS = []; } } openViewer(z.dataset.zoom, !!z.closest('#table')); })();
});
// ---------- la table en 3D
async function boot3D() {
  if (auto || FAST) return;
  try {
    await import('./js/board3d.js?v=' + BUILD);
    if (typeof SPL !== 'undefined' && SPL.on) { SPL.step(.8, 'On allume le village…'); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0))); }
    const colors = Object.fromEntries(NAMES.map(n => [n, PERSO[n].c]));
    const ok = await B3.init({container: $('stage'), colors, pawnColors: colors, photos: PHOTO, me: me || 'Reda', order: S ? S.players.map(p => p.n) : null,
      fac: () => (auto || behind()) ? 0 : fac(), onFail: fallback2D});
    if (!ok) return fallback2D();
    HAS3D = true; document.body.classList.add('has3d');
    B3.hiddenBy = () => !$('setup').hidden && !document.body.classList.contains('mgfly');   // derrière l'accueil opaque, la 3D se repose
    if (S) { B3.setMe(me || 'Reda', S.players.map(p => p.n)); B3.sync(S); if ($('setup').hidden) B3.follow(S.players[S.cur].n); else B3.idleSpin(true); }
    else B3.idleSpin(true);
  } catch (e) { console.warn('3D indisponible :', e); fallback2D(); }
}
function fallback2D() {
  HAS3D = false; document.body.classList.remove('has3d');
  drawBoard(); if (S) render();
}
function on3DGame() {
  if (!HAS3D || !S) return;
  B3.idleSpin(false); B3.reset(); B3.setMe(me || 'Reda', S.players.map(p => p.n)); B3.sync(S);
  const c = S.players[S.cur]; if (c) B3.follow(c.n);
}
$('menuBtn').addEventListener('click', () => openDrawer());
$('homeBtn').addEventListener('click', () => { closeDrawer(); podiumHide(); openSetup(); });   // l'accueil (la partie solo reste sauvegardée : « Reprendre la partie »)
$('closeDrawer').addEventListener('click', closeDrawer);
$('scrim').addEventListener('click', closeDrawer);
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
$('galleryBtn').addEventListener('click', () => { closeDrawer(); openGallery(); });
$('galleryBtn2').addEventListener('click', () => openGallery());
$('viewBtn').addEventListener('click', () => { if (HAS3D) B3.overview(); });
$('recenter').addEventListener('click', () => { if (HAS3D) B3.recenter(); });
if (document.documentElement.requestFullscreen) $('fsBtn').addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); });
else $('fsBtn').hidden = true;
// le bas du menu : les boutons visibles se partagent toute la largeur (2 par ligne s'il y en a 4, sinon 3, la dernière ligne s'étire)
function dfootLayout() {
  const f = document.querySelector('.dfoot'); if (!f) return;
  const bs = [...f.querySelectorAll('button:not(.home)')].filter(b => !b.hidden), n = bs.length, per = n === 4 ? 2 : 3, last = n % per || per;
  // jusqu'à 5 boutons : une seule rangée de tuiles, le contenu du menu garde de la place au-dessus
  const one = n <= 5; f.classList.toggle('one', one); f.style.gridTemplateColumns = one ? `repeat(${n}, minmax(0, 1fr))` : '';
  bs.forEach((b, i) => { b.style.gridColumn = one ? 'auto' : 'span ' + 6 / (i >= n - last ? last : per); });
}
dfootLayout();
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('viewer').hidden) { $('viewer').hidden = true; } else if (!$('gallery').hidden) $('gallery').hidden = true; else closeDrawer(); pause3D(); } });
