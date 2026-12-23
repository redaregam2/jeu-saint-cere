import asyncio, json, os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 960, 'height': 600})
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page()
        await pg.goto('http://127.0.0.1:3099/')
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(15000)
        r = await pg.evaluate("""() => {
          const d = B3.dbg(), sc = d.scene, out = {};
          sc.traverseVisible(o => { if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite)) return;
            const g = o.geometry, tri = g ? ((g.index ? g.index.count : g.attributes.position.count) / 3) * (o.isInstancedMesh ? o.count : 1) : 0;
            const m = Array.isArray(o.material) ? o.material[0] : o.material;
            const k = (o.isInstancedMesh ? 'Inst ' : o.isSprite ? 'Sprite ' : o.isPoints ? 'Points ' : '') + (g ? g.type : '?') + ' / ' + (m ? m.type : '?') + (o.castShadow ? ' [ombre]' : '');
            const e = out[k] || (out[k] = [0, 0]); e[0]++; e[1] += tri; });
          return Object.entries(out).sort((a, b) => b[1][0] - a[1][0]);
        }""")
        for k, (n, t) in r: print(f'{n:4d} objets  {int(t):7d} tri  {k}')
        r = await pg.evaluate("() => { const d = B3.dbg(); const L = []; d.scene.traverse(o => { if (o.isLight) L.push([o.type, o.castShadow, o.castShadow ? o.shadow.mapSize.x : 0, o.visible]); }); return L; }")
        print('lumières :', r)
        await b.close()
asyncio.run(main())
