// ================================================================ LE TOURNOI : que des mini-jeux, enchaînés (comme les modes « mini-jeux » des jeux de console)
// Chaque manche, tout le monde joue au même mini-jeu ; le classement rapporte des pintes (5, 3, 2, 1). La pinte reste la seule
// monnaie, et le plateau devient le tableau des scores : chaque pion avance d'une case par pinte gagnée. Pour pimenter :
//  · une manche sur trois, c'est le dernier du classement qui choisit le jeu (parmi trois) ;
//  · « En feu ! » : deux victoires d'affilée → +1, trois → +2… ;
//  · des manches spéciales tirées au sort : Pinte en or, Tout ou rien, Remontada ;
//  · la finale (les deux dernières manches) compte double. Puis le podium.
// Tout passe par R() et par les choix enregistrés (askP, askMany) : en ligne, chaque téléphone joue exactement le même tournoi.
const TN_LEN = [5, 8, 12, 25], TN_ONLINE = 8, TN_FIN = 2;
const TN_LBL = {5: 'express', 8: 'normal', 12: 'long', 25: 'marathon'};
let TN_N = 8; try { const v = +localStorage.getItem('jeuSCtn'); if (TN_LEN.includes(v)) TN_N = v; } catch (e) { /* rien */ }
// les jeux du tournoi : « au hasard » (tous) ou « à la carte » (ceux qu'on a cochés), gardés sur le téléphone
const tnAllIds = () => MINI_IDS.filter(x => x !== 'chifoumi' && MINI[x]);
let TN_SEL = 'hasard', TN_POOL = [];
try { TN_SEL = localStorage.getItem('jeuSCtnSel') === 'carte' ? 'carte' : 'hasard'; TN_POOL = JSON.parse(localStorage.getItem('jeuSCtnPool') || '[]').filter(x => typeof x === 'string'); } catch (e) { /* rien */ }
const tnSave = () => { try { localStorage.setItem('jeuSCtn', TN_N); localStorage.setItem('jeuSCtnSel', TN_SEL); localStorage.setItem('jeuSCtnPool', JSON.stringify(TN_POOL)); } catch (e) { /* rien */ } };
const tnMyPool = () => { const p = TN_POOL.filter(x => tnAllIds().includes(x)); return TN_SEL === 'carte' && p.length ? p : null; };
const tnPool = () => { const all = tnAllIds(), p = (S && S.tnPool || []).filter(x => all.includes(x)); return p.length ? p : all; };
const TN_EV = {
  or: {ico: ic('star'), name: 'Pinte en or', d: '+3 pour le vainqueur'},
  tout: {ico: ic('lightning'), name: 'Tout ou rien', d: '8 pour le vainqueur, 0 pour les autres'},
  remontada: {ico: ic('arrow-fat-lines-up'), name: 'Remontada', d: 'les derniers marquent ×2'},
};
// les règles en un coup d'œil : le podium des pintes, puis quatre tuiles (une icône, deux mots)
function tnPtsHTML(n) {
  const k = Math.min(4, n), H = [100, 82, 68, 56];
  return `<div class="tn-pts">${[...Array(k).keys()].map(i => `<div class="tn-pt" style="--h:${H[i]}%"><b>+${tnPts(i, n)}</b><i>${ic('beer-stein')}</i><span>${i + 1}${i ? 'e' : 'er'}</span></div>`).join('')}</div>`;
}
function tnRulesHTML(n) {
  const t = (ico, b, s) => `<div class="tn-tile">${ico}<b>${b}</b><small>${s}</small></div>`;
  return tnPtsHTML(n) + `<p class="tn-case">${ic('map-pin')} 1 pinte = 1 case pour ton pion</p><div class="tn-tiles">
    ${t(ic('hand-pointing'), 'Le dernier choisit', '1 manche sur 3')}${t(ic('fire'), 'En feu', 'série = bonus')}
    ${t(ic('sparkle'), 'Manches spéciales', 'au hasard')}${t(ic('flag-checkered'), 'Finale ×2', `les ${TN_FIN} dernières`)}</div>`;
}
const tnPts = (m, n) => (n <= 2 ? [4, 1] : n === 3 ? [5, 3, 1] : [5, 3, 2, 1])[m] || 0;
const tnOrder = () => S.players.slice().sort((a, b) => b.pintes - a.pintes || b.tn.wins - a.tn.wins || S.players.indexOf(a) - S.players.indexOf(b));
const tnVis = () => !auto && !behind();
const tnFinale = r => r > S.tnN - TN_FIN;
function tnInit() {
  S.tnN = NET ? (TN_LEN.includes(OPTS.tn) ? OPTS.tn : TN_ONLINE) : TN_N; S.tnR = 1; S.tnDeck = []; S.round = 1; S.cur = 0;
  S.tnPool = NET ? (Array.isArray(OPTS.pool) && OPTS.pool.length ? OPTS.pool.slice() : null) : tnMyPool();   // en ligne : les jeux choisis par celui qui a lancé
  S.troph = []; S.mcard = {}; S.maurice = 0; S.log = [];        // rien du jeu de plateau sur la table : ni trophées, ni missions, ni Maurice
  for (const p of S.players) { p.pintes = 0; p.pos = 0; p.tn = {wins: 0, pods: 0, last: 0, fin: 0, streak: 0, best: 0}; }
  log(null, `Tournoi en ${S.tnN} manches : que des mini-jeux${S.tnPool ? ` (${S.tnPool.length} au choix)` : ''}, la finale compte double.`);
}
// la pioche des mini-jeux : chacun une fois avant qu'on rebatte
function tnDraw(k) {
  const pool = tnPool(), out = []; k = Math.min(k, pool.length);
  for (let guard = 0; out.length < k && guard < 200; guard++) {
    if (!S.tnDeck.length) { const h = S.miniHist || [], cnt = id => h.filter(x => x === id).length, rest = pool.filter(x => x !== S.lastMini); S.tnDeck = shuffle(rest.length ? rest : pool).sort((a, b) => cnt(a) - cnt(b)); }   // les moins joués d'abord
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
    await tnPause(card('Le Tournoi du Maury', '#7d4cc9', tnRulesHTML(S.players.length), `${S.tnN} manches`), 'C’est parti !', 5);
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
    const big = (ico, name, txt) => `<div class="tn-big">${ico}<b>${esc(name)}</b><small>${esc(txt)}</small></div>`;
    await flash(card(title, fin ? '#c8321f' : '#7d4cc9', ev ? big(TN_EV[ev].ico, TN_EV[ev].name, TN_EV[ev].d) + (fin ? big(ic('flag-checkered'), 'Finale', 'points ×2') : '')
      : fin ? big(ic('flag-checkered'), 'Finale', 'points ×2') : tnPtsHTML(n), fin ? 'la finale' : 'mini-jeu'), ev || fin ? 2.2 : 1.3);
  }
  // le jeu : une manche sur trois, le dernier choisit parmi trois ; sinon la roulette
  let gid;
  if (r % 3 === 0) {
    const ch = tnOrder()[n - 1], opts = tnDraw(3);
    const head = card('Le dernier choisit', '#14a3a8', `<p><b style="color:${PERSO[ch.n].c}">${esc(ch.n)}</b> est dernier : il choisit le prochain jeu.</p>`, 'manche ' + r);
    if (opts.length === 1) gid = opts[0];
    else if (ch.bot) { gid = opts[Math.floor(R() * opts.length)]; if (tnVis()) await flash(head + `<div class="mgpick one"><span class="mgp">${mgCardHTML(gid)}</span></div><p class="cap">${esc(ch.n)} choisit <b>${esc(MINI[gid].name)}</b>.</p>`, 1.8); }
    else gid = await askP(ch, head + (ch.n === me ? '<p class="cap">C’est toi qui choisis !</p>' : ''), opts.map(x => [MINI[x].name, x, 'mgpb', mgCardHTML(x).replace(/<span class="gtx">[\s\S]*$/, '')]));
    S.tnDeck = S.tnDeck.filter(x => x !== gid); closeT();
    if (tnVis()) await mgFly(gid);
  } else {
    gid = tnDraw(1)[0];
    if (tnVis()) { await mgRoulette(gid, title, sub, tnPool()); await mgFly(gid); }
  }
  if (id !== runId) return;
  S.lastMini = gid; (S.miniHist || (S.miniHist = [])).push(gid);
  const g = MINI[gid];
  const list = pl.map(q => ({p: q, role: 'ready', bot: () => 1, ui: () => mgReady(g, pl, sub)}));
  await askMany(list, mgWaitHk(list, g, title, sub));
  const cfg = g.cfg ? g.cfg(pl) : {};                    // le tennis : en vrai match quand on est 2 (ou par matchs à deux)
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
  const foot = next > S.tnN ? 'Et maintenant… le podium !' : nfin ? 'Prochaine manche : LA FINALE (points ×2)' : next % 3 === 0 ? `Prochaine manche : ${tnOrder()[n - 1].n} (dernier) choisit le jeu` : '';
  if (tnVis()) {
    openT(tnBoardHTML(gains, `Classement après la manche ${r}`, `${S.tnN - r} manche${S.tnN - r > 1 ? 's' : ''} restante${S.tnN - r > 1 ? 's' : ''}`) + (foot ? `<p class="cap tn-next">${esc(foot)}</p>` : ''));
    await tnAdvance();
    await tnPause(tnBoardHTML(gains, `Classement après la manche ${r}`, `${S.tnN - r} manche${S.tnN - r > 1 ? 's' : ''} restante${S.tnN - r > 1 ? 's' : ''}`) + (foot ? `<p class="cap tn-next">${esc(foot)}</p>` : ''), next > S.tnN ? 'Le podium !' : 'Manche suivante', 3);
  } else await tnAdvance();
}
// la fin : le classement final, puis le podium
async function tnEnd(id) {
  if (id !== runId) return;
  S.over = true;
  const o = tnOrder();
  S.leaderBefore = o[0].n;
  S.result = o.map(p => ({n: p.n, pintes: p.pintes, tot: p.pintes, bar: 0, nb: 0, qp: 0, nq: 0, troph: 0, wins: p.tn.wins}));
  log(null, `Fin du tournoi : ${o[0].n} gagne avec ${o[0].pintes} pintes.`);
  render();
  if (!auto) {
    openT(`<h3>${esc(o[0].n)} gagne le tournoi !</h3>${tnBoardHTML(null, 'Classement final', `${S.tnN} manches`)}
      <div class="btns"><button type="button" class="main">${ic('arrow-counter-clockwise')} Rejouer</button></div>`);
    try { juicePodium(S.result, true); } catch (e) { /* jamais bloquant */ }
    tbl.querySelector('button.main').addEventListener('click', () => { if (NET && ROOM) { $('setup').hidden = false; renderOnline(); } else openSetup('solo'); });
  }
  try { reportGame(); } catch (e) { /* jamais bloquant */ }
}
// tests : la fin du tournoi tout de suite
window.TN = {end: () => tnEnd(runId)};
// le podium du tournoi n'a pas de titres
function tnTitles() { return []; }
