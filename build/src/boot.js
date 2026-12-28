// ---------------------------------------------------------------- l'écran de chargement (à l'ouverture de l'appli)
// Rien que le logo et une pinte qui se remplit, le temps que tout se mette en place derrière. L'ordre compte :
//   1. la page est prête : on attend les polices et les images de l'accueil (au plus 1,2 s) ;
//   2. le logo se monte, en entier : rien de lourd ne tourne à ce moment-là, donc le motion design reste fluide ;
//   3. la 3D s'installe derrière (le gros calcul) : la pinte et ses bulles bougent encore, elles ne tiennent qu'à des transform ;
//   4. le logo file se poser à sa place sur l'accueil, qui est déjà complet, et l'écran s'efface.
// Une touche, une fois le logo monté, passe directement à l'accueil.
// Pas d'écran de chargement pour les tests automatiques, le mode « vite », la télé (elle a son propre générique) et la page admin.
const SPL = (() => {
  const el = document.getElementById('boot');
  const ss = k => { try { return sessionStorage.getItem(k) === '1'; } catch (e) { return false; } };
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const painted = () => new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));   // une image affichée avant un gros calcul
  let on = !!el, tap = null;
  function kill() { on = false; if (el && el.isConnected) el.remove(); }
  if (el && (location.hash === '#autotest' || /[?&]vite\b/.test(location.search) || /^#(tele|tv|admin)$/.test(location.hash) || ss('jeuSCnoSplash') || ss('jeuSCtele'))) kill();
  function step(p, txt) {
    if (!on) return;
    el.style.setProperty('--p', p);
    const t = el.querySelector('.bt-txt');
    if (txt && t && t.textContent !== txt) { t.textContent = txt; t.classList.remove('nw'); void t.offsetWidth; t.classList.add('nw'); }
  }
  // les images de l'accueil (et de la barre du compte) : chargées et décodées
  const imgs = () => Promise.all([...document.querySelectorAll('#setup img, #accbar img')].map(i => i.complete
    ? (i.decode ? i.decode().catch(() => {}) : 0)
    : new Promise(r => { i.addEventListener('load', r, {once: true}); i.addEventListener('error', r, {once: true}); })));
  const skip = () => new Promise(r => { tap = r; });
  async function reveal() {
    tap = null;
    const box = el.querySelector('.bt-logo'), src = el.querySelector('.lg');
    const home = document.querySelector('#setup:not([hidden]) .setupcard .alogo .lg');
    const r = home && home.getBoundingClientRect();
    const fly = !reduce && r && r.width > 40 && r.bottom > 0 && r.top < innerHeight;
    if (fly) {
      const a = src.getBoundingClientRect(), o = box.getBoundingClientRect(), s = r.width / a.width;
      box.style.setProperty('--s', s);                     // l'ombre encrée garde son épaisseur pendant que le logo rétrécit
      box.style.transform = `translate(${r.left - o.left - s * (a.left - o.left)}px,${r.top - o.top - s * (a.top - o.top)}px) scale(${s})`;
    } else el.classList.add('nofly');
    el.classList.add('out');
    await wait(fly ? 880 : reduce ? 340 : 560);           // la transition (0,74 s) a vraiment fini de se poser : aucun saut quand l'écran s'en va
    kill();
  }
  // boot3D : la 3D (une fonction qui renvoie une promesse) ; api : la promesse de la salle en ligne (le bloc « En ligne avec les potes »)
  async function start(boot3D, api) {
    let started = false;
    const go3D = () => { if (started) return null; started = true; return Promise.resolve().then(boot3D).catch(() => {}); };
    if (!on) { go3D(); return; }
    el.dataset.live = '1';
    el.addEventListener('pointerdown', () => { if (tap) tap(); }, {passive: true});
    try {
      await Promise.race([Promise.all([document.fonts ? document.fonts.ready : 0, imgs()]), wait(1200)]);
      step(.3, 'On ouvre le café…');
      await painted();
      el.classList.remove('wait');
      const logo = el.querySelector('.alogo'); if (logo && !reduce) logo.classList.add('on');
      setTimeout(() => step(.48, 'On tire les pintes…'), 900);
      await Promise.race([wait(reduce ? 500 : 2700), wait(reduce ? 0 : 1900).then(skip)]);
      step(.62, 'On installe le plateau…');
      await painted();
      const p3 = go3D();
      await Promise.race([Promise.all([p3, api || 0, wait(350)]), wait(4200), skip()]);
      step(1, 'Santé !');
      await Promise.race([imgs(), wait(500)]);
      await wait(380);
      await reveal();
    } catch (e) {
      console.warn('écran de chargement :', e); kill(); go3D();
    }
  }
  // filet de sécurité : si le démarrage n'a jamais pris la main (erreur avant), l'écran ne reste pas
  if (on) setTimeout(() => { if (on && !el.dataset.live) kill(); }, 9000);
  return {get on() { return on; }, start, step};
})();
