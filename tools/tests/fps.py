import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('http://127.0.0.1:3099/?fps'); await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(15000); await pg.screenshot(path='/tmp/fps.png', clip={'x': 0, 'y': 744, 'width': 220, 'height': 100})
        print(await pg.evaluate("() => [...document.querySelectorAll('body > div')].map(d => d.textContent).filter(t => /img\\/s/.test(t))"), errs[:3]); await b.close()
asyncio.run(main())
