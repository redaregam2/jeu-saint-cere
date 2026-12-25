// ---------------------------------------------------------------- on range les jeux des lieux avec les autres
for (const [k, d] of Object.entries(PLACE_GAMES)) {
  const {scene, ...rest} = d;
  MINI[k] = {...rest, play: (cfg, send, head, q) => runCanvas(head, scene(cfg, q, send), send)};
  TV_SCENE[k] = scene;
  if (!MINI_IDS.includes(k)) MINI_IDS.push(k);
}
for (const k of Object.keys(MINI)) { MINI[k].ico = mgIco(k); MINI[k].id = k; }
// tests : la cinématique seule
if (window.MG) { MG.fly = id => mgFly(id); MG.flyEnd = () => { mgClose(); mgFlyEnd(); }; MG._t = {PLACE_GAMES, MINI, TV_SCENE, drawMauryChair, tnvDec, tnvEnc, drawProd, BL_PROD, balancePlan, vitrailPlan, vtLancet, VT_SUBJ, vtDiffs}; }
