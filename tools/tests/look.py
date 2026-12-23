import asyncio, os, sys
from playwright.async_api import async_playwright
out = sys.argv[1]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 1280, 'height': 800})
        await ctx.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8}); Object.defineProperty(navigator, 'deviceMemory', {get: () => 8}); try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('http://127.0.0.1:3099/')
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(16000)
        await pg.evaluate("() => { document.getElementById('table').style.visibility = 'hidden'; B3.overview(); }")
        await pg.wait_for_timeout(5000)
        await pg.screenshot(path=out)
        # gros plan sur les pions (ombres dynamiques)
        await pg.evaluate("() => { const S = MG.state(); B3.follow(S.players[0].n); }"); await pg.wait_for_timeout(4000)
        await pg.screenshot(path=out.replace('.png', '_pion.png'))
        print('erreurs', errs[:3]); await b.close()
asyncio.run(main())
