// ---------------------------------------------------------------- l'intro de partie : bandes cinéma, titre, les têtes qui arrivent
// (le plan-séquence 3D est dans board3d.js ; ici le texte par-dessus). Une touche n'importe où passe l'intro.
// le logo « Tous chez Maury ! » découpé en calques (traits de vitesse, lettres, « Tous chez ») : animé comme un générique
const INTRO_LOGO = '__LOGOANIM__';
// le même logo ailleurs (accueil, télé) : chaque copie a ses propres id (sinon les copies se volent leurs découpes)
function logoHTML(pfx, cls) {
  return `<div class="${cls}" role="img" aria-label="Tous chez Maury !">${INTRO_LOGO.replace(/(id="|#)lg(?=[A-Z])/g, '$1' + pfx + 'lg')}</div>`;
}
(function homeLogo() {                                    // l'accueil : le logo se monte une seule fois, au chargement
  const go = () => {
    const img = document.querySelector('.setupcard img.logo'); if (!img) return;
    const t = document.createElement('div'); t.innerHTML = logoHTML('h', 'logo alogo on'); const el = t.firstChild;
    img.replaceWith(el);
    setTimeout(() => el.classList.remove('on'), 3600);    // ensuite il reste posé : revenir à l'accueil ne le rejoue pas
  };
  const start = () => requestAnimationFrame(() => requestAnimationFrame(go));   // après le premier dessin de la page
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true}); else start();
})();
const INTRO_DUR = 7;                                     // le plan-séquence (board3d.js) ; les têtes arrivent à partir de 68 %
function playIntro(names) {
  return new Promise(res => {
    if (!HAS3D || !window.B3 || !B3.intro || auto) { res(); return; }
    let el = $('intro');
    if (!el) { el = document.createElement('div'); el.id = 'intro'; document.body.appendChild(el); }
    const n = names.length;
    el.innerHTML = `<div class="lb t"></div><div class="lb b"></div>
      <div class="ititle">${logoHTML('i', 'alogo on')}<small>Saint-Céré · ce soir</small></div>
      <div class="iroster">${names.map((x, i) => `<div class="ip" style="--pc:${PERSO[x].c};--d:${(INTRO_DUR * (.68 + i * .2 / n)).toFixed(2)}s">${faceHTML(x)}<span>${esc(x)}</span></div>`).join('')}</div>
      <div class="iskip">Touche l'écran pour passer</div>`;
    el.hidden = false; el.classList.remove('out', 'on'); void el.offsetWidth; el.classList.add('on');
    let done = false;
    const end = () => {
      if (done) return; done = true; B3.skipIntro();
      el.classList.add('out'); setTimeout(() => { el.hidden = true; el.classList.remove('on', 'out'); }, 650); res();
    };
    el.onclick = end;
    B3.intro(names, INTRO_DUR).then(end);
    setTimeout(end, INTRO_DUR * 1000 + 3000);                                  // filet de sécurité : on ne bloque jamais la partie
  });
}
function introThen(fresh, go, id) {
  if (!fresh || !HAS3D || auto || (typeof behind === 'function' && behind())) { go(); return; }
  playIntro(S.players.map(p => p.n)).then(() => { if (id === runId) go(); });
}
