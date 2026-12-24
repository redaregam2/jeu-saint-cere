// ================================================================ LE TOURNOI : que des mini-jeux, enchaînés (comme les modes « mini-jeux » des jeux de console)
// Chaque manche, tout le monde joue au même mini-jeu ; le classement rapporte des pintes (5, 3, 2, 1). La pinte reste la seule
// monnaie, et le plateau devient le tableau des scores : chaque pion avance d'une case par pinte gagnée. Pour pimenter :
//  · une manche sur trois, c'est le dernier du classement qui choisit le jeu (parmi trois) ;
//  · « En feu ! » : deux victoires d'affilée → +1, trois → +2… ;
//  · des manches spéciales tirées au sort : Pinte en or, Tout ou rien, Remontada ;
//  · la finale (les deux dernières manches) compte double ;
//  · à la fin, trois bonus surprises dévoilés un par un (+4 chacun) qui peuvent tout retourner. Puis le podium.
// Tout passe par R() et par les choix enregistrés (askP, askMany) : en ligne, chaque téléphone joue exactement le même tournoi.
const TN_LEN = [5, 8, 12], TN_ONLINE = 8, TN_FIN = 2, TN_BONUS = 4;
let TN_N = 8; try { const v = +localStorage.getItem('jeuSCtn'); if (TN_LEN.includes(v)) TN_N = v; } catch (e) { /* rien */ }
const TN_EV = {
  or: {ico: ic('star'), name: 'Pinte en or', d: 'Le vainqueur de la manche prend 3 pintes de plus.'},
  tout: {ico: ic('lightning'), name: 'Tout ou rien', d: 'Seul le vainqueur marque : 8 pintes. Les autres, rien du tout.'},
  remontada: {ico: ic('arrow-fat-lines-up'), name: 'Remontada', d: 'Ceux de la moitié basse du classement marquent double.'},
};
const TN_AW = {                                            // les bonus de fin : [icône, nom, ce qu'il récompense, mesure (le plus haut gagne)]
  podium: [ic('medal'), 'Le roi du podium', 'le plus de podiums', p => p.tn.pods],
  feu: [ic('fire'), 'Toujours en feu', 'la plus longue série de victoires', p => p.tn.best],
  bol: [ic('smiley-sad'), 'Le pas de bol', 'le plus de dernières places', p => p.tn.last],
  finale: [ic('flag-checkered'), 'Le finisseur', 'le plus de pintes en finale', p => p.tn.fin],
};
const tnPts = (m, n) => (n <= 2 ? [4, 1] : n === 3 ? [5, 3, 1] : [5, 3, 2, 1])[m] || 0;
const tnOrder = () => S.players.slice().sort((a, b) => b.pintes - a.pintes || b.tn.wins - a.tn.wins || S.players.indexOf(a) - S.players.indexOf(b));
const tnVis = () => !auto && !behind();
const tnFinale = r => r > S.tnN - TN_FIN;
function tnInit() {
  S.tnN = NET ? TN_ONLINE : TN_N; S.tnR = 1; S.tnDeck = []; S.round = 1; S.cur = 0;
  S.troph = []; S.mcard = {}; S.maurice = 0; S.log = [];        // rien du jeu de plateau sur la table : ni trophées, ni missions, ni Maurice
  for (const p of S.players) { p.pintes = 0; p.pos = 0; p.tn = {wins: 0, pods: 0, last: 0, fin: 0, streak: 0, best: 0}; }
  log(null, `Tournoi en ${S.tnN} manches : que des mini-jeux, la finale compte double.`);
}
// la pioche des mini-jeux : chacun une fois avant qu'on rebatte
function tnDraw(k) {
  const pool = MINI_IDS.filter(x => x !== 'chifoumi' && MINI[x]), out = [];
  while (out.length < k) {
    if (!S.tnDeck.length) S.tnDeck = shuffle(pool.filter(x => x !== S.lastMini));
    const id = S.tnDeck.shift(); if (!out.includes(id)) out.push(id);
  }
  return out;
}
// le classement, en barres (les écarts se voient d'un coup d'œil)
function tnBoardHTML(gains, title, sub) {
  const o = tnOrder(), top = Math.max(1, o[0].pintes), meds = o.map(p => o.findIndex(q => q.pintes === p.pintes));
  return `<div class="tn-st"><div class="tn-h">${bdg('trophy', 'ye')}<div><b>${esc(title)}</b><small>${esc(sub || '')}</small></div></div>
    ${o.map((p, i) => `<div class="tn-row${p.n === me ? ' me' : ''}" style="--pc:${PERSO[p.n].c};--w:${Math.round(8 + 92 * p.pintes / top)}%;--d:${(i * .07).toFixed(2)}s">
      ${rankBadge(meds[i])}${faceHTML(p.n)}<b>${esc(p.n)}${p.tn.streak >= 2 ? ` <i class="tn-fire">${ic('fire')}${p.tn.streak}</i>` : ''}</b>
      <span class="tn-bar"><i></i></span><em>${p.pintes}</em>${gains && gains[p.n] ? `<small class="tn-plus">+${gains[p.n]}</small>` : ''}</div>`).join('')}</div>`;
}
// les pions avancent ensemble, case par case, d'autant de pintes qu'ils viennent de gagner (le plateau = la course aux pintes)
async function tnAdvance() {
  const goal = p => Math.min(LAST - 1, p.pintes);
  if (!tnVis()) { for (const p of S.players) p.pos = goal(p); render(); return; }
  if (HAS3D && B3.overview) B3.overview();
  for (let k = 0; k < 40 && S.players.some(p => p.pos < goal(p)); k++) {
    for (const p of S.players) if (p.pos < goal(p)) p.pos++;
    render(); SND.tick(); await sleep(170);
  }
  render();
}
async function tnPause(html, label, sec) {               // seul : on lit et on enchaîne ; en ligne, quelques secondes pour tout le monde
  if (!tnVis()) return;
  if (NET) { openT(html); await wait(sec || 3.4); return; }
  await ask(html, [[label || 'Manche suivante', 1, 'main']]);
}
async function tnLoop(id) {
  if (!S.tn0) { tnInit(); S.tn0 = 1; render(); save(); }
  document.body.classList.add('tournoi');
  if (S.tnR === 1 && tnVis()) {
    await tnPause(card('Le Tournoi du Maury', '#7d4cc9', `<p><b>${S.tnN} manches de mini-jeux</b>. À chaque manche : 5 pintes au 1er, 3 au 2e, 2 au 3e, 1 au 4e. Ton pion avance d’une case par pinte.</p>
      <ul class="tn-rules"><li>${ic('hand-pointing')} Une manche sur trois, <b>le dernier choisit le jeu</b></li><li>${ic('fire')} Victoires d’affilée : <b>bonus « En feu »</b></li>
      <li>${ic('sparkle')} Des <b>manches spéciales</b> tombent au hasard</li><li>${ic('flag-checkered')} <b>La finale</b> (${TN_FIN} dernières manches) compte double</li>
      <li>${ic('confetti')} À la fin, <b>3 bonus surprises</b> de ${TN_BONUS} pintes…</li></ul>`, 'que des mini-jeux'), 'C’est parti !', 5);
    if (id !== runId) return;
  }
  while (S && !S.over && id === runId && S.tnR <= S.tnN) {
    await tnRound(S.tnR, id); if (id !== runId) return;
    S.tnR++; S.round = Math.min(S.tnR, S.tnN); save();
  }
  if (id === runId && S && !S.over) await tnEnd(id);
}
async function tnRound(r, id) {
  const pl = S.players.slice(), n = pl.length, fin = tnFinale(r), before = tnOrder();
  // une manche spéciale ? (jamais la première, jamais en finale)
  let ev = null;
  if (r >= 2 && !fin && R() < .35) { const ks = Object.keys(TN_EV).filter(k => k !== 'tout' || n >= 3); ev = ks[Math.floor(R() * ks.length)]; }
  const tags = [fin ? `${ic('flag-checkered')} Finale : points ×2` : '', ev ? `${TN_EV[ev].ico} ${TN_EV[ev].name}` : ''].filter(Boolean);
  const title = `Manche ${r} / ${S.tnN}`, sub = fin ? 'Finale : points ×2' : ev ? TN_EV[ev].name : '5 · 3 · 2 · 1 pintes';
  if (tnVis()) {
    if (fin && r === S.tnN - TN_FIN + 1) cutin(before[0].n, 'LA FINALE !', 'Les points comptent double', 'gold', 1900);
    if (r === S.tnN) cutin(before[0].n, 'DERNIÈRE MANCHE !', `${before[0].n} mène avec ${before[0].pintes} pintes`, 'gold', 1900);
    await flash(card(title, fin ? '#c8321f' : '#7d4cc9', `${ev ? `<p><b>${TN_EV[ev].ico} ${TN_EV[ev].name}</b> : ${esc(TN_EV[ev].d)}</p>` : ''}${fin ? '<p><b>Finale</b> : toutes les pintes de la manche comptent double !</p>' : ''}${!ev && !fin ? '<p>Tout le monde joue. 5, 3, 2, 1 pintes selon le classement.</p>' : ''}`, tags.length ? '' : 'mini-jeu'), ev || fin ? 2.6 : 1.4);
  }
  // le jeu : une manche sur trois, le dernier choisit parmi trois ; sinon la roulette
  let gid;
  if (r % 3 === 0) {
    const ch = tnOrder()[n - 1], opts = tnDraw(3);
    const head = card('Le dernier choisit', '#14a3a8', `<p><b style="color:${PERSO[ch.n].c}">${esc(ch.n)}</b> est dernier : il choisit le prochain jeu.</p>`, 'manche ' + r);
    if (ch.bot) { gid = opts[Math.floor(R() * opts.length)]; if (tnVis()) await flash(head + `<p class="cap">${esc(ch.n)} choisit <b>${esc(MINI[gid].name)}</b>.</p>`, 1.6); }
    else gid = await askP(ch, head + (ch.n === me ? '<p class="cap">C’est toi qui choisis !</p>' : ''), opts.map(x => [MINI[x].name, x]));
    S.tnDeck = S.tnDeck.filter(x => x !== gid); closeT();
    if (tnVis()) await mgFly(gid);
  } else {
    gid = tnDraw(1)[0];
    if (tnVis()) { await mgRoulette(gid, title, sub, MINI_IDS.filter(x => x !== 'chifoumi')); await mgFly(gid); }
  }
  if (id !== runId) return;
  S.lastMini = gid;
  const g = MINI[gid];
  const list = pl.map(q => ({p: q, role: 'ready', bot: () => 1, ui: () => mgReady(g, pl, sub)}));
  await askMany(list, mgWaitHk(list, g, title, sub));
  const cfg = g.cfg ? g.cfg() : {};
  const vals = await mgPlay(g, gid, cfg, pl, title, sub);
  if (id !== runId) return;
  // les pintes de la manche
  const ks = vals.map(v => g.key(v, cfg)), lv = [...new Set(ks)].sort((a, b) => b - a), medals = ks.map(k => lv.indexOf(k)), worst = Math.max(...medals);
  const low = new Set(before.slice(Math.ceil(n / 2)).map(p => p.n)), gains = {}, lines = [];
  pl.forEach((q, i) => {
    const m = medals[i], why = [];
    let v = ev === 'tout' ? (m === 0 ? 8 : 0) : tnPts(m, n);
    if (ev === 'remontada' && low.has(q.n) && v) { v *= 2; why.push('remontada ×2'); }
    if (fin && v) { v *= 2; why.push('finale ×2'); }
    if (ev === 'or' && m === 0) { v += 3; why.push('pinte en or +3'); }
    q.tn.streak = m === 0 ? q.tn.streak + 1 : 0; q.tn.best = Math.max(q.tn.best, q.tn.streak);
    if (q.tn.streak >= 2) { v += q.tn.streak - 1; why.push(`en feu +${q.tn.streak - 1}`); }
    if (m === 0) q.tn.wins++;
    if (m <= (n >= 5 ? 2 : 1)) q.tn.pods++;
    if (n >= 3 && m === worst && worst > 0) q.tn.last++;
    if (fin) q.tn.fin += v;
    if (v > 0) { gain(q, v, true); gains[q.n] = v; }
    lines.push({m, txt: `${rankBadge(m)} ${esc(q.n)} ${v ? `<b class="up">+${v}</b>` : '<b>0</b>'}${why.length ? ` <small>${why.join(' · ')}</small>` : ''}`});
  });
  lines.sort((a, b) => a.m - b.m);
  const first = pl.filter((q, i) => medals[i] === 0);
  log(null, `Manche ${r} (${g.name}) : ${first.map(q => q.n).join(' et ')} ${first.length > 1 ? 'gagnent' : 'gagne'}.`);
  render();
  if (tnVis()) {
    const hot = first.find(q => q.tn.streak >= 2);
    await mgResult(g, cfg, pl, vals, first, title, sub, `<b>${esc(first.map(q => q.n).join(' et '))} ${first.length > 1 ? 'gagnent' : 'gagne'} !</b>`, lines.map(x => x.txt), medals);
    if (hot) cutin(hot.n, 'EN FEU !', `${hot.tn.streak} victoires d’affilée`, 'gold', 1600);
  }
  mgClose(); mgFlyEnd();
  if (id !== runId) return;
  // le classement, pendant que les pions avancent
  const next = r + 1, nfin = next <= S.tnN && tnFinale(next) && !fin;
  const foot = next > S.tnN ? 'Et maintenant… les bonus surprises !' : nfin ? 'Prochaine manche : LA FINALE (points ×2)' : next % 3 === 0 ? `Prochaine manche : ${tnOrder()[n - 1].n} (dernier) choisit le jeu` : '';
  if (tnVis()) {
    openT(tnBoardHTML(gains, `Classement après la manche ${r}`, `${S.tnN - r} manche${S.tnN - r > 1 ? 's' : ''} restante${S.tnN - r > 1 ? 's' : ''}`) + (foot ? `<p class="cap tn-next">${esc(foot)}</p>` : ''));
    await tnAdvance();
    await tnPause(tnBoardHTML(gains, `Classement après la manche ${r}`, `${S.tnN - r} manche${S.tnN - r > 1 ? 's' : ''} restante${S.tnN - r > 1 ? 's' : ''}`) + (foot ? `<p class="cap tn-next">${esc(foot)}</p>` : ''), next > S.tnN ? 'Les bonus !' : 'Manche suivante', 3);
  } else await tnAdvance();
}
// la fin : trois bonus surprises (+4), puis le podium
async function tnEnd(id) {
  const lead0 = tnOrder()[0].n;
  const ks = shuffle(Object.keys(TN_AW)).slice(0, 3), awards = [];
  for (const k of ks) {
    const [ico, name, what, f] = TN_AW[k], mx = Math.max(...S.players.map(f));
    const w = mx > 0 ? S.players.filter(p => f(p) === mx) : [];
    for (const p of w) gain(p, TN_BONUS, true);
    awards.push({k, ico, name, w: w.map(p => p.n), what, mx});
    log(null, `Bonus « ${name} » : ${w.length ? w.map(p => p.n).join(', ') + ' +' + TN_BONUS : 'personne'}.`);
    if (tnVis()) {
      await flash(card('Bonus surprise', '#b8860b', `<div class="tn-aw"><span>${ico}</span><b>${esc(name)}</b><small>pour ${esc(what)}</small></div>`, `${awards.length} / 3`), 1.8);
      render();
      await tnPause(card('Bonus surprise', '#b8860b', `<div class="tn-aw"><span>${ico}</span><b>${esc(name)}</b><small>pour ${esc(what)}</small>
        <div class="tn-aww">${w.length ? w.map(p => `<span style="--pc:${PERSO[p.n].c}">${faceHTML(p.n)}<b>${esc(p.n)}</b><i>+${TN_BONUS}</i></span>`).join('') : '<em>Personne…</em>'}</div></div>`, `${awards.length} / 3`), awards.length < 3 ? 'Bonus suivant' : 'Le classement final', 3.2);
      if (w.length) { SND.fanfare(); await tnAdvance(); }
    } else await tnAdvance();
    if (id !== runId) return;
  }
  S.tnAwards = awards;
  S.over = true;
  const o = tnOrder();
  S.leaderBefore = lead0;
  S.result = o.map(p => ({n: p.n, pintes: p.pintes, tot: p.pintes, bar: 0, nb: 0, qp: 0, nq: 0, troph: 0, wins: p.tn.wins}));
  log(null, `Fin du tournoi : ${o[0].n} gagne avec ${o[0].pintes} pintes${lead0 !== o[0].n ? ' (les bonus ont tout retourné !)' : ''}.`);
  render();
  if (!auto) {
    const twist = lead0 !== o[0].n;
    openT(`<h3>${esc(o[0].n)} gagne le tournoi !</h3>${twist ? `<p class="cap twist">Retournement : avant les bonus, c’était ${esc(lead0)}.</p>` : ''}${tnBoardHTML(null, 'Classement final', `${S.tnN} manches`)}
      <div class="btns"><button type="button" class="main">${ic('arrow-counter-clockwise')} Rejouer</button></div>`);
    try { juicePodium(S.result, true); } catch (e) { /* jamais bloquant */ }
    tbl.querySelector('button.main').addEventListener('click', () => { if (NET && ROOM) { $('setup').hidden = false; renderOnline(); } else openSetup('solo'); });
  }
  try { reportGame(); } catch (e) { /* jamais bloquant */ }
}
// tests : la fin du tournoi tout de suite
window.TN = {end: () => tnEnd(runId)};
// les titres du podium : les bonus du tournoi
function tnTitles() {
  return (S.tnAwards || []).filter(a => a.w.length === 1).map(a => ({n: a.w[0], k: a.k, ico: a.ico, name: a.name, txt: a.what}));
}
