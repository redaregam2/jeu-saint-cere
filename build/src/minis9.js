// ---------------------------------------------------------------- on range les jeux des lieux avec les autres
for (const [k, d] of Object.entries(PLACE_GAMES)) {
  const {scene, ...rest} = d;
  MINI[k] = {...rest, play: (cfg, send, head, q) => runCanvas(head, scene(cfg, q, send), send)};
  TV_SCENE[k] = scene;
  if (!MINI_IDS.includes(k)) MINI_IDS.push(k);
}
for (const k of Object.keys(MINI)) { MINI[k].ico = mgIco(k); MINI[k].id = k; }
// tests : la cinématique seule
if (window.MG) { MG.fly = id => mgFly(id); MG.flyEnd = () => { mgClose(); mgFlyEnd(); }; MG._t = {PLACE_GAMES, MINI, TV_SCENE, drawMauryChair, tnvDec, tnvEnc, drawProd, BL_PROD, balancePlan, vitrailPlan, vtLancet, VT_SUBJ, vtDiffs,
  arc: {play: (id, r, d) => playArcade(id, r, d), vs: id => arcadeVs(id), round: (...a) => mgPlay(...a), close: () => mgClose(), api: () => HAS_API},   // tests : le journal des mini-jeux
  reg: () => { const T = f => { try { return f(); } catch (e) { return null; } }; return {place: T(() => MG_PLACE), th: T(() => [...MG_TH]), thv: T(() => MG_THV), multi: T(() => [...MG_MULTI]), nw: T(() => [...MG_NEW]), guide: T(() => GUIDE), succ: T(() => SUCCES.map(x => [x[0], x[1], x[2]])), ic: T(() => MG_IC)}; }};   // pour les tests (inventaire)
}
