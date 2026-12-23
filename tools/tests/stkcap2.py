import asyncio, os
from playwright.async_api import async_playwright
out = '/tmp/k4'; os.makedirs(out, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        shot = lambda n: pg.screenshot(path=f'{out}/{n}.png')
        for g in ['commande', 'tape', 'attrape']:
            await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_timeout(2500)
            await pg.evaluate("openArcade()"); await pg.wait_for_timeout(700)
            await pg.evaluate(f"document.querySelector('.arcc[data-g=\"{g}\"]').click()"); await pg.wait_for_timeout(900); await shot(f'{g}_ready')
            await pg.evaluate("(document.querySelector('.mg-go') || {click(){}}).click()")
            if g == 'commande':
                for t in range(8): await pg.wait_for_timeout(400); await shot(f'commande_m{t}')
            else:
                await pg.wait_for_timeout(5500); await shot(f'{g}_play')
        await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(13000)
        await pg.evaluate("() => { JU.rps(); }"); await pg.wait_for_timeout(1500); await shot('rps_pick')
        await pg.evaluate("document.querySelector('#table .btns button').click()"); await pg.wait_for_timeout(1800); await shot('rps_res')
        await pg.evaluate("() => { const b = document.querySelector('#table .btns button.main') || document.querySelector('#table .btns button'); if (b) b.click(); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { const S0 = MG.state(); const me = S0.players.find(q => !q.bot), o = S0.players.find(q => q.bot); MG.duel(me.n, o.n, 'chifoumi', 3); }")
        await pg.wait_for_timeout(2500); await shot('mgrps_ready')
        await pg.evaluate("(document.querySelector('.mg-go') || {click(){}}).click()"); await pg.wait_for_timeout(4200); await shot('mgrps_pad')
        print('erreurs', errs[:5])
        ctx2 = await b.new_context(viewport={'width': 1280, 'height': 800})
        await ctx2.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx2.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(13000)
        await pg.evaluate("document.getElementById('emoBtn').click()"); await pg.wait_for_timeout(700); await pg.screenshot(path=f'{out}/emobar_desk.png')
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
