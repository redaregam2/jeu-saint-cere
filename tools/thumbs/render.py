# rend des images de jeu (scènes en mode bot) : python3 render.py spec.json  → /tmp/th/<id>_<t>.png
import asyncio, sys, json, base64; sys.path.insert(0, '/tmp/qa')
from h import *
JS = r"""async ({id, q, times, multi, k, frac}) => {
  const {MINI, TV_SCENE} = MG._t, g = MINI[id], W = 360, H = 640;
  const pl = [{n: q}, {n: 'Nathan', bot: true}, {n: 'Lucas V.', bot: true}, {n: 'Quentin', bot: true}];
  const cfg = g.cfg ? g.cfg(pl.slice(0, 2)) : {};
  const vs = []; for (let i = 0; i < 9; i++) vs.push(g.ok(g.bot(cfg, pl[0]), cfg)); vs.sort((a, b) => g.key(a, cfg) - g.key(b, cfg)); const v = vs[Math.min(8, Math.round(frac * 8))];
  window.__thumbCtx = multi ? {gk: 'thumb', list: pl.map((p, i) => ({q: i ? p : {n: q}, v: i ? vs[Math.max(0, 7 - i * 2)] : v}))} : null;
  const sc = TV_SCENE[id](cfg, {n: q}); sc.init(W, H); sc.mode = 'ai'; sc.ai(v, 1); window.__thumbCtx = null;
  const cv = document.createElement('canvas'); cv.width = W * k; cv.height = H * k; const c = cv.getContext('2d');
  const out = []; let t = 0;
  for (const T of times) {
    for (; t < T; t += 1 / 60) sc.step(1 / 60, t);
    for (let rep = 0; rep < 2; rep++) { c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); sc.draw(c, t); if (!rep) await new Promise(r => setTimeout(r, 350)); }
    out.push(cv.toDataURL('image/png'));
  }
  return out; }"""
async def main():
    spec = json.load(open(sys.argv[1]))
    async with async_playwright() as p:
        b, pg = await phone(p, gl=True)
        await pg.goto(URL); await pg.wait_for_timeout(5000)
        await pg.evaluate("document.fonts && document.fonts.ready")
        for it in spec:
            try:
                imgs = await pg.evaluate(JS, {'id': it['id'], 'q': it.get('q', 'Reda'), 'times': it['times'], 'multi': it.get('multi', False), 'k': it.get('k', 2), 'frac': it.get('frac', .8)})
            except Exception as e: print('ERR', it['id'], str(e)[:200]); continue
            for T, d in zip(it['times'], imgs): open(f"/tmp/th/{it['id']}_{T}.png", 'wb').write(base64.b64decode(d.split(',')[1]))
            print('ok', it['id'], flush=True)
        print(pg.errs); await b.close()
asyncio.run(main())
