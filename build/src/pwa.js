// ================================================================ PLEIN ÉCRAN SUR TÉLÉPHONE
// iPhone : Apple interdit à un site de cacher les barres de Safari ; la seule vraie solution est d'ajouter le jeu
// à l'écran d'accueil (il s'ouvre alors sans aucune barre, comme une appli). On le montre à l'arrivée.
// Android : plein écran automatique à la première touche, et bouton « Installer l'appli » quand Chrome le propose.
const PWA = (() => {
  const standalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
  const ua = navigator.userAgent, iphone = /iPhone|iPod/.test(ua), touch = matchMedia('(pointer: coarse)').matches;
  const canFS = () => !!(document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen);
  const inFS = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  let deferred = null, userLeft = false;
  const goFS = () => {
    if (standalone() || inFS() || !canFS() || userLeft || iphone || !touch || auto) return;
    const el = document.documentElement, f = el.requestFullscreen || el.webkitRequestFullscreen;
    try { const r = f.call(el, {navigationUI: 'hide'}); if (r && r.catch) r.catch(() => {}); } catch (e) { /* refusé : tant pis */ }
  };
  document.addEventListener('fullscreenchange', () => { if (!inFS()) userLeft = true; });
  ['pointerup', 'touchend', 'click'].forEach(ev => document.addEventListener(ev, () => { if (!userLeft) goFS(); }, {capture: true, passive: true}));
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; const b = $('installBtn'); if (b) b.hidden = false; });
  function guide(force) {
    if (!iphone || standalone() || auto) return;
    let off = false; try { off = localStorage.getItem('jeuSCnoA2HS') === '1' || sessionStorage.getItem('jeuSCa2hs') === '1'; } catch (e) { /* rien */ }
    if (off && !force) return;
    let el = $('a2hs'); if (!el) { el = document.createElement('div'); el.id = 'a2hs'; document.body.appendChild(el); }
    el.innerHTML = `<div class="a2"><div class="a2top"><img src="img/ui/app-180.png" alt=""><div><b>Joue en plein écran</b><span>Sans les barres de Safari, comme une vraie appli</span></div></div>
      <ol><li><i class="a2ico"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></i><span>Touche <b>Partager</b> (en bas, ou dans le menu <b>…</b>)</span></li>
      <li><i class="a2ico">＋</i><span>Choisis <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b></span></li>
      <li><img class="a2mini" src="img/ui/app-180.png" alt=""><span>Ouvre le jeu depuis l’icône <b>Maury !</b> : plus aucune barre, à chaque fois.</span></li></ol>
      <p class="a2alt">Juste pour cette fois : menu <b>…</b> (ou <b>aA</b>) → <b>Masquer la barre d’outils</b>.</p>
      <div class="btns"><button type="button" class="main" data-a2="ok">Compris</button><button type="button" data-a2="never">Ne plus afficher</button></div>
      <i class="a2arrow">⬇</i></div>`;
    el.className = 'on';
    el.querySelectorAll('[data-a2]').forEach(b => b.addEventListener('click', () => {
      try { if (b.dataset.a2 === 'never') localStorage.setItem('jeuSCnoA2HS', '1'); sessionStorage.setItem('jeuSCa2hs', '1'); } catch (e) { /* rien */ }
      el.className = '';
    }));
  }
  async function install() {
    if (iphone) return guide(true);
    if (deferred) { deferred.prompt(); try { await deferred.userChoice; } catch (e) { /* rien */ } deferred = null; const b = $('installBtn'); if (b) b.hidden = true; return; }
    toast('Dans le menu du navigateur (⋮), choisis « Installer l’appli » ou « Ajouter à l’écran d’accueil ».', 4200);
  }
  return {standalone, guide, install, goFS, iphone};
})();
