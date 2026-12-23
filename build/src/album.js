// ================================================================ la photo souvenir de fin de soirée + l'album de toutes les parties
// À la fin : on prend la photo avec l'appareil du téléphone (selfie de la bande), le jeu ajoute par-dessus
// le classement, les points, les titres de la soirée, la date… On la garde, on la partage, et on l'ajoute
// à l'album en ligne que tout le monde peut feuilleter.
const ALBUM = (() => {
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const dateFR = t => { const d = new Date(t); return `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`; };
  const loadImg = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  let shot = null, shotKey = null, stream = null, facing = 'user', timer = true, info = null, lastPhoto = null;
  async function boardShot() { let bg = (typeof HAS3D !== 'undefined' && HAS3D && window.B3 && B3.snapshot) ? B3.snapshot() : null; if (!bg) bg = await loadImg('img/board_1024.webp?v=5'); return compose(bg, bg ? bg.width : 1, bg ? bg.height : 1, info, false); }

  // ---------------------------------------------------------------- les infos de la partie à imprimer sur la photo
  async function gather(r) {
    try { await Promise.all([document.fonts.load('60px "Titan One"'), document.fonts.load('600 30px Fredoka'), document.fonts.load('700 30px Fredoka')]); } catch (e) { /* polices système */ }
    const titles = (typeof pickTitles === 'function') ? pickTitles() : [];
    const faces = {}; await Promise.all(r.map(async x => { faces[x.n] = await loadImg(PHOTO[x.n]); }));
    const logo = await loadImg('img/ui/logo.webp');
    const mins = S && S.t0 ? Math.max(1, Math.round((Date.now() - S.t0) / 60000)) : 0;
    const dur = mins >= 60 ? `${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')}` : mins ? `${mins} min` : '';
    const humans = S ? S.players.filter(p => !p.bot).length : 1;
    const stats = [S && S.round ? `${S.round} tour${S.round > 1 ? 's' : ''}` : '', dur, humans > 1 ? `${humans} potes en vrai` : '', S && S.potes ? 'questions entre potes' : '', S && S.mode === 'classique' ? 'version Classique' : ''].filter(Boolean).join(' · ');
    return {r, titles, faces, logo, stats, date: dateFR(Date.now())};
  }
  // le cadre « fin de soirée » : bandeau du haut (logo, date) + bandeau du bas (classement, titres, stats)
  function drawFrame(g, W, H, I) {
    const u = Math.min(W, H) / 100, port = H > W;
    const txt = (t, x, y, size, col, align = 'left', font = 'Titan One', stroke = size * .16) => {
      g.font = `${font === 'Titan One' ? 400 : 700} ${size}px "${font}", sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
      if (stroke) { g.strokeStyle = 'rgba(27,15,8,.95)'; g.lineWidth = stroke; g.strokeText(t, x, y); }
      g.fillStyle = col; g.fillText(t, x, y);
    };
    let gr = g.createLinearGradient(0, 0, 0, H * .2); gr.addColorStop(0, 'rgba(20,10,5,.7)'); gr.addColorStop(1, 'rgba(20,10,5,0)');
    g.fillStyle = gr; g.fillRect(0, 0, W, H * .2);
    const bh = H * (port ? .34 : .38);
    gr = g.createLinearGradient(0, H - bh, 0, H); gr.addColorStop(0, 'rgba(20,10,5,0)'); gr.addColorStop(.28, 'rgba(20,10,5,.72)'); gr.addColorStop(1, 'rgba(20,10,5,.95)');
    g.fillStyle = gr; g.fillRect(0, H - bh, W, bh);
    if (I.logo) { const lh = u * (port ? 13 : 15), lw = I.logo.width * lh / I.logo.height; g.drawImage(I.logo, u * 3, u * 2.5, lw, lh); }
    txt('Fin de soirée', W - u * 3.5, u * 6, u * 5.4, '#ffd34a', 'right');
    txt(I.date, W - u * 3.5, u * 11.5, u * 3.4, '#fff', 'right', 'Fredoka', u * .7);
    // classement : 4 médaillons
    const r = I.r, n = r.length, slot = Math.min(W / n, u * (port ? 23 : 21)), x0 = W / 2 - slot * n / 2, R = slot * (port ? .27 : .25);
    // on construit de bas en haut : stats, titres, noms, médaillons, vainqueur
    const t = I.titles.slice(0, 4).map(q => `${q.name} : ${q.n}`);
    const lines = !t.length ? [] : port ? [t.slice(0, 2).join('   '), t.slice(2).join('   ')].filter(Boolean) : [t.join('   ')];
    const yFoot = H - u * 2.6, yT0 = yFoot - u * 4.2 - (lines.length - 1) * u * 3.6;
    const cy = (lines.length ? yT0 - u * 3.6 : yFoot - u * 4.4) - u * 3.2 - R * 1.12;
    const win = r[0];
    txt(`${win.n} gagne la soirée !`, W / 2, cy - R - u * 5, u * (port ? 5 : 4.4), '#ffd34a', 'center');
    r.forEach((p, i) => {
      const x = x0 + slot * (i + .5), rr = i === 0 ? R * 1.12 : R, col = PERSO[p.n].c;
      if (i === 0) { g.save(); g.shadowColor = '#ffd34a'; g.shadowBlur = u * 4; g.fillStyle = '#ffd34a'; g.beginPath(); g.arc(x, cy, rr + u * 1.1, 0, 7); g.fill(); g.restore(); }
      g.fillStyle = col; g.beginPath(); g.arc(x, cy, rr + u * .7, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(x, cy, rr, 0, 7); g.clip();
      const f = I.faces[p.n]; if (f) g.drawImage(f, x - rr, cy - rr, rr * 2, rr * 2); else { g.fillStyle = '#333'; g.fillRect(x - rr, cy - rr, rr * 2, rr * 2); }
      g.restore();
      g.fillStyle = ['#ffd34a', '#e3e9f0', '#e7a46a', '#9a8f86'][i] || '#9a8f86'; g.beginPath(); g.arc(x - rr * .78, cy + rr * .72, u * 2.6, 0, 7); g.fill(); g.lineWidth = u * .45; g.strokeStyle = '#1b0f08'; g.stroke();
      txt(String(i + 1), x - rr * .78, cy + rr * .72 + u * .2, u * 3, '#1b0f08', 'center', 'Titan One', 0);
      txt(`${p.n} · ${p.tot}`, x, cy + rr + u * 3.2, u * (i === 0 ? 3.2 : 2.8), i === 0 ? '#ffd34a' : '#fff', 'center');
    });
    // titres de la soirée + stats
    lines.forEach((l, k) => txt(l, W / 2, yT0 + k * u * 3.6, u * (port ? 2.5 : 2.3), '#f6ecd6', 'center', 'Fredoka', u * .5));
    txt([I.stats, 'Tous chez Maury ! · jeu.aderabi.fr'].filter(Boolean).join('   ·   '), W / 2, yFoot, u * 2.1, 'rgba(255,255,255,.78)', 'center', 'Fredoka', 0);
  }
  // une image (photo de l'appareil, photo choisie, ou la table en 3D) + le cadre → la photo finale
  function compose(src, sw, sh, I, mirror) {
    const port = sh > sw, W = port ? 1200 : 1600, H = port ? 1600 : 1200;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.fillStyle = '#1b0f08'; g.fillRect(0, 0, W, H);
    if (src) { const s = Math.max(W / sw, H / sh); g.save(); if (mirror) { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(src, (W - sw * s) / 2, (H - sh * s) / 2, sw * s, sh * s); g.restore(); }
    drawFrame(g, W, H, I);
    return c;
  }
  // JPEG assez léger pour partir même en 4G : on baisse la qualité, puis la taille si besoin
  function toJpeg(c, maxBytes) {
    let cv = c;
    for (let k = 0; k < 4; k++) {
      for (const q of [.88, .8, .72, .62]) { const u = cv.toDataURL('image/jpeg', q); if (u.length * .75 <= maxBytes) return u; }
      const s = document.createElement('canvas'); s.width = Math.round(cv.width * .8); s.height = Math.round(cv.height * .8); s.getContext('2d').drawImage(cv, 0, 0, s.width, s.height); cv = s;
    }
    return cv.toDataURL('image/jpeg', .55);
  }
  function thumbOf(c) { const w = 520, h = Math.round(c.height * w / c.width), t = document.createElement('canvas'); t.width = w; t.height = h; t.getContext('2d').drawImage(c, 0, 0, w, h); return toJpeg(t, 120 * 1024); }

  // ---------------------------------------------------------------- l'écran « appareil photo »
  function ui() {
    let el = $('photo');
    if (!el) { el = document.createElement('div'); el.id = 'photo'; el.hidden = true; document.body.appendChild(el); }
    return el;
  }
  function stopCam() { if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; } }
  function close() { stopCam(); ui().hidden = true; }
  async function take(r) {
    if (shot && shot.r !== r) lastPhoto = null;
    const el = ui(); el.hidden = false; el.className = 'cam';
    el.innerHTML = `<div class="cam-view"><video playsinline autoplay muted></video><canvas class="cam-frame"></canvas><div class="cam-count"></div><div class="cam-msg"></div></div>
      <div class="cam-bar">
        <button type="button" class="cam-x" aria-label="Fermer">${ic('x')}</button>
        <button type="button" class="cam-timer on" aria-label="Retardateur 3 secondes">${ic('timer')} 3 s</button>
        <button type="button" class="cam-shoot" aria-label="Prendre la photo"><i></i></button>
        <button type="button" class="cam-flip" aria-label="Changer de caméra">${ic('arrow-clockwise')}</button>
        <label class="cam-pick" aria-label="Choisir une photo">${ic('image')}<input type="file" accept="image/*" hidden></label>
      </div>`;
    el.querySelector('.cam-x').onclick = close;
    el.querySelector('.cam-timer').onclick = e => { timer = !timer; e.currentTarget.classList.toggle('on', timer); };
    el.querySelector('.cam-flip').onclick = () => { facing = facing === 'user' ? 'environment' : 'user'; startCam(); };
    el.querySelector('.cam-shoot').onclick = () => shoot();
    el.querySelector('.cam-pick input').onchange = e => { const f = e.target.files && e.target.files[0]; if (f) fromFile(f); };
    startCam();                                       // la caméra s'allume tout de suite, le cadre arrive juste après
    info = await gather(r);
    if (ui().hidden) return;
    paintFrame(); window.addEventListener('resize', paintFrame);
  }
  function paintFrame() {
    const cv = ui().querySelector('.cam-frame'); if (!cv || !info) return;
    const box = cv.parentElement.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(box.width * dpr); cv.height = Math.round(box.height * dpr);
    const g = cv.getContext('2d'); g.clearRect(0, 0, cv.width, cv.height); drawFrame(g, cv.width, cv.height, info);
  }
  async function startCam() {
    const el = ui(), v = el.querySelector('video'), msg = el.querySelector('.cam-msg');
    stopCam(); msg.textContent = '';
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return camFallback('Ton navigateur ne donne pas accès à la caméra ici.');
    try {
      stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: facing, width: {ideal: 1920}, height: {ideal: 1440}}, audio: false});
      if (ui().hidden) return stopCam();
      v.srcObject = stream; v.classList.toggle('mirror', facing === 'user'); await v.play().catch(() => {});
    } catch (e) { camFallback(e && e.name === 'NotAllowedError' ? 'La caméra est bloquée pour ce site (autorise-la dans les réglages du navigateur).' : 'Pas de caméra disponible.'); }
  }
  function camFallback(why) {
    const el = ui(); el.querySelector('.cam-msg').innerHTML = `${esc(why)}<br><label class="cam-native">${ic('camera')} Prendre la photo avec l’appareil<input type="file" accept="image/*" capture="user" hidden></label>`;
    el.querySelector('.cam-native input').onchange = e => { const f = e.target.files && e.target.files[0]; if (f) fromFile(f); };
  }
  async function shoot() {
    const el = ui(), v = el.querySelector('video'), cnt = el.querySelector('.cam-count');
    if (!info) return;
    if (stream && !v.videoWidth) await new Promise(r => { const t = setTimeout(r, 2500); v.addEventListener('loadedmetadata', () => { clearTimeout(t); setTimeout(r, 150); }, {once: true}); });
    if (!stream || !v.videoWidth) { camFallback('La caméra ne donne pas d’image.'); return; }
    el.querySelector('.cam-shoot').disabled = true;
    if (timer) for (const k of ['3', '2', '1', 'Santé !']) { cnt.textContent = k; cnt.classList.remove('go'); void cnt.offsetWidth; cnt.classList.add('go'); if (window.SND) (k.length > 1 ? SND.pop : SND.tick)(); await new Promise(r => setTimeout(r, k.length > 1 ? 450 : 850)); }
    cnt.textContent = '';
    if (window.SND && SND.shutter) SND.shutter();
    const c = compose(v, v.videoWidth, v.videoHeight, info, facing === 'user');
    stopCam(); lastPhoto = c; done(c, 'photo');
  }
  async function fromFile(f) {
    stopCam();
    const url = URL.createObjectURL(f), im = await loadImg(url);
    if (!im) { ui().querySelector('.cam-msg').textContent = 'Impossible de lire cette photo.'; return; }
    lastPhoto = compose(im, im.naturalWidth, im.naturalHeight, info, false); done(lastPhoto, 'photo'); setTimeout(() => URL.revokeObjectURL(url), 5000);
  }
  // ---------------------------------------------------------------- la photo prise : garder, partager, mettre dans l'album
  function done(c, kind) {
    window.removeEventListener('resize', paintFrame);
    const el = ui(); el.className = '';
    const url = toJpeg(c, 1400 * 1024);
    shot = {full: c, url, r: info.r, titles: info.titles};
    el.innerHTML = `<div class="ph-box"><div class="ph-flash"></div><div class="ph-img${c.height > c.width ? ' port' : ''}"><img src="${url}" alt="Photo souvenir de la soirée"></div>
      <div class="ph-btns"><button type="button" class="main ph-add">Ajouter à l'album</button><button type="button" class="ph-share">Partager</button><button type="button" class="ph-again">${ic('camera')} Reprendre</button><button type="button" class="ph-bg">${kind === 'photo' ? ic('map-trifold') + ' Le plateau en fond' : ic('camera') + (lastPhoto ? ' Remettre ma photo' : ' Prendre une photo')}</button><button type="button" class="ph-album">Voir l'album</button><button type="button" class="ph-x" aria-label="Fermer">${ic('x')}</button></div><p class="ph-msg"></p></div>`;
    el.querySelector('.ph-x').onclick = close;
    el.querySelector('.ph-album').onclick = () => { close(); openAlbum(); };
    el.querySelector('.ph-again').onclick = () => take(info.r);
    el.querySelector('.ph-bg').onclick = async () => { if (kind === 'photo') done(await boardShot(), 'board'); else if (lastPhoto) done(lastPhoto, 'photo'); else take(info.r); };
    shotKey = (typeof NET !== 'undefined' && NET && NET.gid) ? 'net-' + NET.gid + '-' + (NET.mine || '') : (S && (S.photoKey || (S.photoKey = 'solo-' + Math.random().toString(36).slice(2, 12))));
    const add = el.querySelector('.ph-add'), msg = el.querySelector('.ph-msg');
    add.onclick = async () => {
      add.disabled = true; add.textContent = 'Envoi…'; msg.textContent = '';
      try {
        const body = {img: url, thumb: thumbOf(c), meta: {key: shotKey + '-' + url.length, online: !!(typeof NET !== 'undefined' && NET),
          players: shot.r.map((x, i) => ({n: x.n, tot: x.tot, rank: i + 1})), titles: shot.titles.map(t => ({n: t.n, t: t.name, d: t.txt}))}};
        let res;
        try { res = await fetch('api/album', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(body)}); }
        catch (e) { throw new Error('pas de connexion au site, vérifie ton réseau'); }
        const d = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(res.status === 404 ? 'l’album n’est pas encore installé sur le serveur' : d.error || 'erreur ' + res.status);
        add.innerHTML = 'Dans l’album ' + ic('check'); if (window.SND && SND.stamp) SND.stamp();
        msg.textContent = 'Tout le monde peut la voir dans l’album des soirées.';
      } catch (e) { add.disabled = false; add.textContent = 'Réessayer'; msg.textContent = 'Pas envoyée : ' + e.message + '. Tu peux quand même la partager.'; }
    };
    el.querySelector('.ph-share').onclick = () => shareCanvas(c, `Tous_chez_Maury_${new Date().toISOString().slice(0, 10)}.jpg`);
  }
  function shareCanvas(c, name) {
    c.toBlob(async b => {
      const f = new File([b], name, {type: 'image/jpeg'});
      if (navigator.canShare && navigator.canShare({files: [f]})) { try { await navigator.share({files: [f], title: 'Tous chez Maury !', text: 'La soirée d’hier soir 🍻'}); return; } catch (e) { if (e.name === 'AbortError') return; } }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }, 'image/jpeg', .9);
  }

  // ---------------------------------------------------------------- l'album
  let items = [], more = false, loading = false;
  function albumEl() {
    let el = $('album');
    if (!el) {
      el = document.createElement('div'); el.id = 'album'; el.hidden = true; document.body.appendChild(el);
      el.innerHTML = `<div class="al-top"><b>L’album des soirées</b><span class="al-count"></span><button type="button" class="al-x" aria-label="Fermer">${ic('x')}</button></div>
        <div class="al-grid"></div><button type="button" class="al-more" hidden>Voir les plus anciennes</button>
        <div class="al-view" hidden><img alt=""><div class="al-cap"></div><div class="al-vb"><button type="button" data-v="-1" aria-label="Plus récente">‹</button><button type="button" data-v="dl">Télécharger</button><button type="button" data-v="1" aria-label="Plus ancienne">›</button><button type="button" data-v="0" aria-label="Fermer">${ic('x')}</button></div></div>`;
      el.querySelector('.al-x').onclick = () => { el.hidden = true; };
      el.querySelector('.al-more').onclick = () => load(false);
      el.querySelector('.al-grid').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) view(+b.dataset.i); });
      el.querySelector('.al-vb').addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v, vi = +el.querySelector('.al-view').dataset.i;
        if (v === '0') el.querySelector('.al-view').hidden = true;
        else if (v === 'dl') { const a = document.createElement('a'); a.href = `album/${items[vi].id}.jpg`; a.download = `Tous_chez_Maury_${items[vi].id}.jpg`; document.body.appendChild(a); a.click(); a.remove(); }
        else { const ni = vi + +v; if (ni >= 0 && ni < items.length) view(ni); }
      });
      document.addEventListener('keydown', e => { if (el.hidden) return; if (e.key === 'Escape') { const v = el.querySelector('.al-view'); if (!v.hidden) v.hidden = true; else el.hidden = true; } });
    }
    return el;
  }
  const who = a => { const w = a.players.find(p => p.rank === 1); return w ? w.n : ''; };
  function render() {
    const el = albumEl(), grid = el.querySelector('.al-grid');
    grid.innerHTML = items.length ? items.map((a, i) => `<button type="button" class="al-it" data-i="${i}" style="--pc:${(PERSO[who(a)] || {}).c || '#ffd34a'}">
      <img src="album/${a.id}_t.jpg" alt="" loading="lazy"><span><b>${ic('crown')} ${esc(who(a))}</b><em>${dateFR(a.at)}</em></span></button>`).join('')
      : `<p class="al-empty">${loading ? 'Chargement…' : 'Pas encore de photo. Termine une partie et prends la photo souvenir !'}</p>`;
    el.querySelector('.al-more').hidden = !more;
  }
  async function load(reset) {
    if (loading) return; loading = true;
    const el = albumEl(); if (reset) { items = []; render(); }
    try {
      const before = !reset && items.length ? items[items.length - 1].at : '';
      const d = await fetch('api/album?limit=30' + (before ? '&before=' + before : '')).then(r => { if (!r.ok) throw new Error(); return r.json(); });
      items = reset ? d.items : items.concat(d.items); more = d.more;
      el.querySelector('.al-count').textContent = d.total ? `${d.total} photo${d.total > 1 ? 's' : ''}` : '';
    } catch (e) { el.querySelector('.al-grid').innerHTML = '<p class="al-empty">L’album n’est disponible que sur le site en ligne.</p>'; loading = false; return; }
    loading = false; render();
  }
  function view(i) {
    const v = albumEl().querySelector('.al-view'), a = items[i]; v.dataset.i = i; v.hidden = false;
    v.querySelector('img').src = `album/${a.id}.jpg`;
    v.querySelector('.al-cap').innerHTML = `<b>${dateFR(a.at)}</b> · ${a.players.slice().sort((x, y) => x.rank - y.rank).map(p => `${p.rank}. ${esc(p.n)} (${p.tot})`).join(' · ')}` +
      (a.titles && a.titles.length ? `<br><small>${a.titles.map(t => `${esc(t.t)} : ${esc(t.n)}`).join(' · ')}</small>` : '');
  }
  function openAlbum() { const el = albumEl(); el.hidden = false; load(true); }
  return {take, open: openAlbum, close};
})();
document.addEventListener('click', e => { const a = e.target.closest('[data-album]'); if (!a) return; e.preventDefault(); if (typeof closeDrawer === 'function') try { closeDrawer(); } catch (x) { /* rien */ } ALBUM.open(); });
