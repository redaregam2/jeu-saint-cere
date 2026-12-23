
// ---------- version « table 3D » : vraies cartes, HUD des potes, tiroir, galerie
let HAS3D = false;
// effets visuels de la table 3D (hôpital, comico, arrivée, quiz, achats…)
function vfx(k, p, d) {
  if (auto || behind()) return;
  try { juiceEv(k, p, d); } catch (e) { /* jamais bloquant */ }
  if (HAS3D && B3.event) try { B3.event(k, p.n, d); } catch (e) { /* jamais bloquant */ }
}
const OPTS = {potes: false};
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
  const d = $('drawer'); d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); $('scrim').classList.add('on');
  if (matsDirty && S) renderMats();               // le tiroir des joueurs n'est mis à jour que quand on l'ouvre
  if (tab) showTab(tab);
}
function closeDrawer() { const d = $('drawer'); d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); $('scrim').classList.remove('on'); }
function showTab(tab) {
  document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  document.querySelectorAll('.drawer section').forEach(s => { s.hidden = s.dataset.pane !== tab; });
  if (tab === 'journal') renderLog();
}
// ---------- galerie des cartes (recherche, zoom, photos des quiz en grand)
let CARDS = null, GFAM = 'tout', GQ = '';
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
function drawGallery() {
  const q = norm(GQ).trim();
  const list = CARDS.filter(c => q || GFAM === 'tout' || c.fam === GFAM || (GFAM === 'photo' && c.photo))
    .filter(c => !q || norm([c.text, c.ans, c.title, c.theme, (c.ch || []).join(' ')].join(' ')).includes(q));
  const lab = c => c.fam === 'quiz' || c.fam === 'quizpote' ? `<em>${esc(c.theme || '')}</em> ${esc(c.text)}` : `<em>${esc(c.title || '')}</em>${c.case ? ' · case ' + c.case : ''}`;
  $('ggrid').innerHTML = list.length ? list.map(c => `<div role="button" tabindex="0" class="gcard${c.ref[0] === 'Q' ? ' q' : ''}" data-zoom="${c.ref}"><div class="im"><img loading="lazy" decoding="async" src="img/cards/thumb/${c.ref}.webp" alt="" width="240" height="335"></div><span>${lab(c)}</span></div>`).join('')
    : '<p class="gempty">Aucune carte ne correspond.</p>';
}
function openViewer(ref, noAns) {
  const v = $('viewer'), c = CARDS && CARDS.find(x => x.ref === ref);
  const quiz = ref[0] === 'Q';
  let showPhoto = false, masked = quiz;
  const draw = () => {
    const src = showPhoto ? `img/photos/${ref}.jpg` : `img/cards/hd/${ref}.webp`;
    v.innerHTML = `<div class="vstage" id="vstage"><div class="vwrap" id="vwrap"><img src="${src}" alt="">${quiz && !showPhoto && masked ? `<div class="mask" id="vmask">${noAns ? 'Réponse cachée' : 'Réponse cachée · touche pour voir'}</div>` : ''}</div></div>
      ${quiz && !showPhoto && !masked && c ? `<p class="vcap">Réponse : <b>${esc(c.ans)}</b></p>` : ''}
      <div class="vbar">${c && c.photo ? `<button type="button" id="vph">${showPhoto ? 'Voir la carte' : 'Voir la photo en grand'}</button>` : ''}${quiz && !showPhoto && !noAns ? `<button type="button" id="vans">${masked ? 'Voir la réponse' : 'Cacher la réponse'}</button>` : ''}<button type="button" class="main" id="vclose">Fermer</button></div>`;
    $('vclose').onclick = () => { v.hidden = true; v.innerHTML = ''; pause3D(); };
    if ($('vph')) $('vph').onclick = () => { showPhoto = !showPhoto; draw(); };
    if ($('vans')) $('vans').onclick = () => { masked = !masked; draw(); };
    if ($('vmask') && !noAns) $('vmask').onclick = () => { masked = false; draw(); };
    zoomable($('vstage'), $('vwrap'));
  };
  v.hidden = false; draw(); pause3D();
}
// la table 3D se met en pause sous la galerie et le zoom (plus rien ne rame derrière)
function pause3D() { if (HAS3D) B3.pause(!$('gallery').hidden || !$('viewer').hidden); }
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
    const colors = Object.fromEntries(NAMES.map(n => [n, PERSO[n].c]));
    const ok = await B3.init({container: $('stage'), colors, pawnColors: colors, photos: PHOTO, me: me || 'Reda', order: S ? S.players.map(p => p.n) : null,
      fac: () => (auto || behind()) ? 0 : fac(), onFail: fallback2D});
    if (!ok) return fallback2D();
    HAS3D = true; document.body.classList.add('has3d');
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
$('closeDrawer').addEventListener('click', closeDrawer);
$('scrim').addEventListener('click', closeDrawer);
document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
$('galleryBtn').addEventListener('click', () => { closeDrawer(); openGallery(); });
$('galleryBtn2').addEventListener('click', () => openGallery());
$('viewBtn').addEventListener('click', () => { if (HAS3D) B3.overview(); });
$('recenter').addEventListener('click', () => { if (HAS3D) B3.recenter(); });
if (document.documentElement.requestFullscreen) $('fsBtn').addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); });
else $('fsBtn').hidden = true;
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('viewer').hidden) { $('viewer').hidden = true; } else if (!$('gallery').hidden) $('gallery').hidden = true; else closeDrawer(); pause3D(); } });
