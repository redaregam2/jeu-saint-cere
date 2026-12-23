import asyncio, json, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=3, has_touch=True, is_mobile=True)
        await ctx.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8}); Object.defineProperty(navigator, 'deviceMemory', {get: () => 8}); try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page()
        await pg.goto('http://127.0.0.1:3099/')
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(15000)
        r = await pg.evaluate("""() => { B3.pause(true); const d = B3.dbg(), r = d.renderer; r.info.autoReset = false;
          const one = (sh) => { r.info.reset(); r.shadowMap.needsUpdate = sh; if (r.shadowMap.autoUpdate === false || !sh) {} ; d.composer ? d.composer.render() : r.render(d.scene, d.camera); return {calls: r.info.render.calls, tris: r.info.render.triangles}; };
          const auto = r.shadowMap.autoUpdate;
          const res = {autoUpdate: auto, avecOmbres: one(true), sansOmbres: auto ? null : one(false)};
          // temps JS du rendu (CPU) : 30 images
          const gl = r.getContext(); const t = (sh) => { const a = performance.now(); for (let i = 0; i < 20; i++) { r.shadowMap.needsUpdate = sh; d.composer ? d.composer.render() : r.render(d.scene, d.camera); } return +((performance.now() - a) / 20).toFixed(2); };
          gl.finish(); res.msAvec = t(true); gl.finish(); res.msSans = t(false); gl.finish();
          r.info.autoReset = true; return res; }""")
        print(json.dumps(r)); await b.close()
asyncio.run(main())
