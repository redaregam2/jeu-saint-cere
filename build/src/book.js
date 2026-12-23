// ================================================================ le livret de règles, comme le vrai : on le feuillette
// Deux pages côte à côte sur ordi (la couverture seule à droite, comme un livret plié), une page à la fois sur téléphone.
// On tourne les pages au doigt (on attrape le bord et on tire), avec les flèches, le clavier ou le sommaire.
// Double-clic / double-tape sur une page : loupe pour lire les petits textes.
const BOOK = (() => {
  const N = 16, pad = i => String(i).padStart(2, '0');
  const SRC = i => `img/livret/p${pad(i)}.webp`, THUMB = i => `img/livret/t${pad(i)}.webp`;
  const CH = [[1, 'Couverture', '#1f5f99'], [2, 'Le but', '#1f5f99'], [3, 'Le matériel', '#1f5f99'], [4, 'Mise en place', '#1f5f99'], [6, 'Ton tour', '#e8701e'],
    [7, 'Les cases', '#d9a21b'], [9, 'Comico, hôpital, Maurice', '#2a6fb0'], [10, 'Missions', '#c0392b'], [11, 'Boutique', '#7d4fb0'], [12, 'Quiz et défis', '#1f8f8a'],
    [13, 'Plateau et persos', '#c2417e'], [14, 'Trophées', '#c9821b'], [15, 'Fin de soirée', '#c0392b'], [16, 'Aide-mémoire', '#1f5f99']];
  const A = 1166 / 1654;                       // proportions d'une page A5
  let el, bookEl, slots = {}, leaf, fF, fB, shade, prevBtn, nextBtn, numEl, tocEl, zoomEl;
  let two = true, s = 0, busy = false, pw = 300, ph = 425, built = false, wasPaused = false;
  const pages = k => two ? {L: k === 0 ? 0 : 2 * k, R: 2 * k + 1 <= N ? 2 * k + 1 : 0} : {L: 0, R: k + 1};
  const last = () => two ? Math.ceil(N / 2) : N - 1;
  const pageOfState = () => { const p = pages(s); return p.R || p.L; };
  function img(i) { return i ? `<img src="${SRC(i)}" alt="Page ${i}" draggable="false" decoding="async">` : ''; }
  function setSlot(slot, i, blank) { slot.dataset.p = i || ''; slot.innerHTML = i ? img(i) : (blank ? '<div class="paper"></div>' : ''); slot.classList.toggle('empty', !i && !blank); }
  function preload(k) { for (const d of [-1, 1, 2]) { const p = pages(k + d); for (const i of [p.L, p.R]) if (i) { const im = new Image(); im.src = SRC(i); } } }

  function build() {
    if (built) return; built = true;
    el = $('book');
    el.innerHTML = `<div class="bk-top"><b>Livret de règles</b><span class="bk-num"></span><button type="button" class="bk-loupe" aria-label="Loupe">${ic('magnifying-glass')}</button><a class="bk-pdf" href="livret.pdf" download="Tous_chez_Maury_regles.pdf" title="Télécharger le PDF">PDF</a><button type="button" class="bk-x" aria-label="Fermer le livret">${ic('x')}</button></div>
      <div class="bk-stage"><div class="bk-book"><div class="bk-slot L"></div><div class="bk-slot R"></div><div class="bk-spine"></div>
        <div class="bk-leaf" hidden><div class="bk-face f"></div><div class="bk-face b"></div><i class="bk-shade"></i></div></div></div>
      <button type="button" class="bk-arr prev" aria-label="Page précédente">‹</button><button type="button" class="bk-arr next" aria-label="Page suivante">›</button>
      <div class="bk-toc">${CH.map(([p, t, c]) => `<button type="button" data-p="${p}" style="--cc:${c}"><img src="${THUMB(p)}" alt="" loading="lazy"><span>${t}</span></button>`).join('')}</div>
      <div class="bk-hint">Tire le coin de la page pour la tourner · double-tape pour zoomer</div>
      <div class="bk-zoom" hidden><div class="bk-zin"><img alt=""></div><div class="bk-zbar"><button type="button" data-z="-1" aria-label="Dézoomer">−</button><button type="button" data-z="1" aria-label="Zoomer">+</button><button type="button" data-z="0" aria-label="Fermer la loupe">${ic('x')}</button></div></div>`;
    bookEl = el.querySelector('.bk-book'); slots.L = el.querySelector('.bk-slot.L'); slots.R = el.querySelector('.bk-slot.R');
    leaf = el.querySelector('.bk-leaf'); fF = leaf.querySelector('.f'); fB = leaf.querySelector('.b'); shade = leaf.querySelector('.bk-shade');
    prevBtn = el.querySelector('.prev'); nextBtn = el.querySelector('.next'); numEl = el.querySelector('.bk-num'); tocEl = el.querySelector('.bk-toc'); zoomEl = el.querySelector('.bk-zoom');
    el.querySelector('.bk-x').addEventListener('click', close);
    el.querySelector('.bk-loupe').addEventListener('click', () => { const p = pages(s); zoom(two ? (p.L || p.R) : p.R); });
    prevBtn.addEventListener('click', () => turn(-1)); nextBtn.addEventListener('click', () => turn(1));
    tocEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) goPage(+b.dataset.p); });
    document.addEventListener('keydown', e => {
      if (el.hidden) return;
      if (e.key === 'Escape') { if (!zoomEl.hidden) zoom(0); else close(); }
      else if (!zoomEl.hidden) return;
      else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); turn(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); }
    });
    window.addEventListener('resize', () => { if (!el.hidden) layout(); });
    gestures(); zoomSetup();
  }

  // ---------------------------------------------------------------- mise en page
  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight, narrow = vw < 700;
    const top = 54, bottom = narrow ? 86 : 104, side = narrow ? 10 : 70;
    const W = vw - 2 * side, H = vh - top - bottom - (narrow ? 8 : 20);
    const twoNow = W > H * 1.05 && vw >= 640;
    if (twoNow !== two) { const p = pageOfState(); two = twoNow; s = two ? Math.floor(p / 2) : p - 1; }
    ph = Math.floor(Math.min(H, W / (two ? 2 * A : A))); pw = Math.floor(ph * A);
    el.style.setProperty('--pw', pw + 'px'); el.style.setProperty('--ph', ph + 'px');
    el.classList.toggle('two', two); el.classList.toggle('one', !two);
    show();
  }
  function show() {
    const p = pages(s);
    if (two) { setSlot(slots.L, p.L); setSlot(slots.R, p.R); } else { setSlot(slots.L, 0); setSlot(slots.R, p.R); }
    // couverture seule ou dos seul : le livret glisse pour rester centré, comme un vrai livret fermé
    bookEl.style.setProperty('--shift', two ? (p.L ? (p.R ? 0 : pw / 2) : -pw / 2) + 'px' : '0px');
    bookEl.classList.toggle('closed', two && (!p.L || !p.R));
    numEl.textContent = two ? (p.L && p.R ? `${p.L}-${p.R}` : `${p.L || p.R}`) + ` / ${N}` : `${p.R} / ${N}`;
    prevBtn.disabled = s <= 0; nextBtn.disabled = s >= last();
    const cur = p.R || p.L; let on = CH[0];
    for (const c of CH) if (c[0] <= Math.max(p.L, p.R)) on = c;
    tocEl.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.p === on[0]));
    const act = tocEl.querySelector('.on'); if (act && act.scrollIntoView) act.scrollIntoView({block: 'nearest', inline: 'center', behavior: 'smooth'});
    preload(s); void cur;
  }

  // ---------------------------------------------------------------- la page qui tourne
  // dir 1 : la page de droite tourne vers la gauche ; dir -1 : celle de gauche revient vers la droite.
  function setupLeaf(dir, to) {
    const a = pages(s), b = pages(to);
    leaf.hidden = false; leaf.className = 'bk-leaf ' + (dir > 0 ? 'fwd' : 'back');
    if (two) {
      if (dir > 0) { setSlot.call(null, fF, a.R); setSlot(fB, b.L, true); setSlot(slots.R, b.R); }
      else { setSlot(fF, a.L); setSlot(fB, b.R, true); setSlot(slots.L, b.L); }
    } else {
      if (dir > 0) { setSlot(fF, a.R); setSlot(fB, 0, true); setSlot(slots.R, b.R); }
      else { setSlot(fF, b.R); setSlot(fB, 0, true); }
    }
  }
  function setAngle(dir, t) {                                   // t : 0 (à plat) → 1 (tournée)
    const ang = two ? (dir > 0 ? -180 * t : 180 * t) : (dir > 0 ? -180 * t : -180 * (1 - t));
    leaf.style.transform = `rotateY(${ang}deg)`;
    const k = Math.sin(Math.PI * Math.min(1, Math.abs(ang) / 180));
    leaf.style.setProperty('--sh', k.toFixed(3));
    if (!two) leaf.style.opacity = Math.abs(ang) > 150 ? Math.max(0, (180 - Math.abs(ang)) / 30).toFixed(3) : 1;
  }
  let anim = null;
  function run(dir, to, from, done) {
    const t0 = performance.now(), dur = 620 * (1 - from) + 120;
    cancelAnimationFrame(anim);
    const step = now => {
      const u = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - u, 3), t = from + (done ? 1 - from : -from) * e;
      setAngle(dir, t);
      if (u < 1) anim = requestAnimationFrame(step);
      else finish(dir, to, done);
    };
    anim = requestAnimationFrame(step);
  }
  function finish(dir, to, done) {
    leaf.hidden = true; leaf.style.transform = ''; busy = false;
    if (done) s = to;
    show();
  }
  function turn(dir, to) {
    if (to == null) to = s + dir;
    if (busy || to < 0 || to > last() || to === s) return;
    busy = true; if (window.SND && SND.page) SND.page();
    setupLeaf(dir, to);
    if (two) bookEl.style.setProperty('--shift', (() => { const p = pages(to); return (p.L ? (p.R ? 0 : pw / 2) : -pw / 2) + 'px'; })());
    run(dir, to, 0, true);
  }
  function goPage(p) { const to = two ? Math.floor(p / 2) : p - 1; if (to !== s) turn(to > s ? 1 : -1, to); }

  // ---------------------------------------------------------------- au doigt : on attrape la page et on la tire
  function gestures() {
    let g = null, lastTap = 0;
    const stage = el.querySelector('.bk-stage');
    stage.addEventListener('pointerdown', e => {
      if (busy || e.button > 0 || !zoomEl.hidden) return;
      const r = bookEl.getBoundingClientRect(); if (e.clientX < r.left - 30 || e.clientX > r.right + 30) return;
      const mid = r.left + r.width / 2, dir = two ? (e.clientX >= mid ? 1 : -1) : (e.clientX >= r.left + r.width * .35 ? 1 : -1);
      const pp = pages(s); g = {x: e.clientX, y: e.clientY, dir, t: performance.now(), started: false, id: e.pointerId, pg: two ? (dir > 0 ? pp.R : pp.L) : pp.R};
      try { stage.setPointerCapture(e.pointerId); } catch (x) { /* rien */ }
    });
    stage.addEventListener('pointermove', e => {
      if (!g || e.pointerId !== g.id) return;
      const dx = e.clientX - g.x;
      if (!g.started && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - g.y)) {
        const dir = dx < 0 ? 1 : -1, to = s + dir;
        if (to < 0 || to > last()) { g = null; return; }
        g.dir = dir; g.to = to; g.started = true; busy = true; setupLeaf(dir, to); if (window.SND && SND.page) SND.page(.5);
      }
      if (g.started) { g.p = Math.max(0, Math.min(1, -dx * g.dir / (pw * (two ? 1.6 : 1.1)))); setAngle(g.dir, g.p); }
    });
    const up = e => {
      if (!g || e.pointerId !== g.id) return;
      const dt = performance.now() - g.t, dx = e.clientX - g.x, gg = g; g = null;
      if (gg.started) { const fling = dt < 300 && Math.abs(dx) > 40; run(gg.dir, gg.to, gg.p || 0, fling || (gg.p || 0) > .35); return; }
      if (Math.abs(dx) < 8 && Math.abs(e.clientY - gg.y) < 8) {
        const now = performance.now();
        if (now - lastTap < 320 && gg.pg) { lastTap = 0; zoom(gg.pg); return; }
        lastTap = now;
        setTimeout(() => { if (lastTap === now) turn(gg.dir); }, 330);                 // un tap tourne la page (après avoir laissé sa chance au double-tap)
      }
    };
    stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  }

  // ---------------------------------------------------------------- la loupe
  let zs = 1;
  function zoomSetup() {
    const zin = zoomEl.querySelector('.bk-zin'), im = zin.querySelector('img');
    zoomEl.querySelector('.bk-zbar').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.z; if (!d) zoom(0); else setZ(zs * (d > 0 ? 1.35 : 1 / 1.35)); });
    // deux doigts pour zoomer, un doigt (ou la souris) pour se promener
    const pts = new Map(); let pinch = null, drag = null;
    zin.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); try { zin.setPointerCapture(e.pointerId); } catch (x) { /* rien */ }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = {d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), z: zs}; drag = null; }
      else drag = {x: e.clientX, y: e.clientY, sl: zin.scrollLeft, st: zin.scrollTop}; });
    zin.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, e);
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; setZ(pinch.z * Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) / Math.max(20, pinch.d)); }
      else if (drag) { zin.scrollLeft = drag.sl - (e.clientX - drag.x); zin.scrollTop = drag.st - (e.clientY - drag.y); } });
    const end = e => { pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) drag = null; };
    zin.addEventListener('pointerup', end); zin.addEventListener('pointercancel', end);
    zin.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); setZ(zs * Math.exp(-e.deltaY * .01)); } }, {passive: false});
    let lt = 0; zin.addEventListener('pointerup', () => { const n = performance.now(); if (n - lt < 300) setZ(zs > 1.6 ? 1 : 2.2); lt = n; });
    void im;
  }
  function setZ(z) {
    const zin = zoomEl.querySelector('.bk-zin'), im = zin.querySelector('img');
    const old = zs; zs = Math.max(1, Math.min(4, z));
    const cx = (zin.scrollLeft + zin.clientWidth / 2) / (im.offsetWidth || 1), cy = (zin.scrollTop + zin.clientHeight / 2) / (im.offsetHeight || 1);
    const base = Math.min(zin.clientWidth - 16, (zin.clientHeight - 16) * A, 1166);
    im.style.width = Math.round(Math.max(base, Math.min(zin.clientWidth, 1166 * 1.1)) * zs * (window.innerWidth < 700 ? 1 : .9)) + 'px';
    zin.scrollLeft = cx * im.offsetWidth - zin.clientWidth / 2; zin.scrollTop = cy * im.offsetHeight - zin.clientHeight / 2;
    void old;
  }
  function zoom(p) {
    if (!p) { zoomEl.hidden = true; return; }
    const im = zoomEl.querySelector('img'); im.src = SRC(p); im.alt = 'Page ' + p;
    zoomEl.hidden = false; zs = 1; requestAnimationFrame(() => { setZ(window.innerWidth < 700 ? 1.7 : 1); const zin = zoomEl.querySelector('.bk-zin'); zin.scrollTop = 0; zin.scrollLeft = 0; });
    if (window.SND && SND.pop) SND.pop();
  }

  // ---------------------------------------------------------------- ouvrir / fermer
  function open(p) {
    build();
    el.hidden = false; document.body.classList.add('bookopen');
    layout(); if (p) { s = two ? Math.floor(p / 2) : p - 1; show(); }
    el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
    if (window.SND && SND.page) SND.page(.7);
    if (typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.pause) { wasPaused = false; B3.pause(true); }
    const h = el.querySelector('.bk-hint'); h.classList.remove('go'); void h.offsetWidth; h.classList.add('go');
  }
  function close() {
    if (!el || el.hidden) return;
    el.hidden = true; zoom(0); document.body.classList.remove('bookopen');
    if (typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.pause && !wasPaused) B3.pause(false);
  }
  return {open, close};
})();
document.addEventListener('click', e => {
  const a = e.target.closest('[data-book]'); if (!a) return;
  e.preventDefault(); if (typeof closeDrawer === 'function') try { closeDrawer(); } catch (x) { /* rien */ }
  BOOK.open(+a.dataset.book || 0);
});
