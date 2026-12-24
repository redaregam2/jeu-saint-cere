// ---------------------------------------------------------------- l'intro de partie : bandes cinéma, titre, les têtes qui arrivent
// (le plan-séquence 3D est dans board3d.js ; ici le texte par-dessus). Une touche n'importe où passe l'intro.
// le logo « Tous chez Maury ! » découpé en calques (traits de vitesse, lettres, « Tous chez ») : animé comme un générique
const INTRO_LOGO = '__LOGOANIM__';
const INTRO_DUR = 13;                                    // le vol du Maury au collège (board3d.js), les têtes arrivent à 86 %
function playIntro(names) {
  return new Promise(res => {
    if (!HAS3D || !window.B3 || !B3.intro || auto) { res(); return; }
    let el = $('intro');
    if (!el) { el = document.createElement('div'); el.id = 'intro'; document.body.appendChild(el); }
    const n = names.length;
    el.innerHTML = `<div class="lb t"></div><div class="lb b"></div>
      <div class="ititle">${INTRO_LOGO}<small>Saint-Céré · ce soir</small></div>
      <div class="iroster">${names.map((x, i) => `<div class="ip" style="--pc:${PERSO[x].c};--d:${(INTRO_DUR * (.86 + i * .11 / n)).toFixed(2)}s">${faceHTML(x)}<span>${esc(x)}</span></div>`).join('')}</div>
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
