import asyncio, os, sys
from playwright.async_api import async_playwright
out = '/tmp/k2'; os.makedirs(out, exist_ok=True)
CLICK = "(() => { const b = document.querySelector('#table.show .btns button.main') || document.querySelector('#table.show .btns button'); if (b) b.click(); })()"
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto('http://127.0.0.1:3099/')
        try: await pg.wait_for_selector('body.has3d', timeout=60000)
        except Exception: print('pas de 3D')
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(13000)
        await pg.evaluate("() => { JU.lieu(); }"); await pg.wait_for_timeout(2500); await pg.screenshot(path=f'{out}/lieu.png')
        for i in range(4):
            await pg.evaluate(CLICK); await pg.wait_for_timeout(4000); await pg.screenshot(path=f'{out}/lieu_{i}.png')
        print('erreurs', errs[:4]); await b.close()
asyncio.run(main())
