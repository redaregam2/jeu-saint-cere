import asyncio, os
from playwright.async_api import async_playwright
out = '/tmp/k3'; os.makedirs(out, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto('http://127.0.0.1:3099/')
        try: await pg.wait_for_selector('body.has3d', timeout=60000)
        except Exception: print('pas de 3D')
        shot = lambda n: pg.screenshot(path=f'{out}/{n}.png')
        # arcade : la commande, chifoumi, attrape, tape, pong
        for g, waits in [('commande', [600, 1800, 3600]), ('attrape', [5200]), ('tape', [5600]), ('pong', [4600])]:
            await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_timeout(2500)
            await pg.evaluate("openArcade()"); await pg.wait_for_timeout(700)
            await pg.evaluate(f"document.querySelector('.arcc[data-g=\"{g}\"]').click()"); await pg.wait_for_timeout(900)
            await shot(f'{g}_ready')
            await pg.evaluate("(document.querySelector('.mg-go') || {click(){}}).click()")
            t0 = 0
            for i, w in enumerate(waits):
                await pg.wait_for_timeout(w - t0); t0 = w; await shot(f'{g}_{i}')
        await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(13000)
        await pg.evaluate("document.getElementById('emoBtn').click()"); await pg.wait_for_timeout(600); await shot('emobar')
        await pg.evaluate("() => { const S0 = MG.state(); const em = ['😂','😱','🔥','💀']; S0.players.forEach((q, i) => setTimeout(() => showEmote(q.n, em[i % 4]), i * 120)); document.getElementById('emobar').classList.remove('open'); }")
        await pg.wait_for_timeout(700); await shot('emotes')
        await pg.evaluate("() => { const S0 = MG.state(); const em = ['🍻','😤','🤡','👏']; S0.players.forEach((q, i) => setTimeout(() => showEmote(q.n, em[i % 4]), i * 120)); }")
        await pg.wait_for_timeout(700); await shot('emotes2')
        await pg.wait_for_timeout(2000)
        await pg.evaluate("() => { const S0 = MG.state(); const me = S0.players.find(q => !q.bot), o = S0.players.find(q => q.bot); chifoumiDuel(me, o, 3); }")
        await pg.wait_for_timeout(1500); await shot('rps_pick')
        await pg.evaluate("document.querySelector('#table .btns button').click()"); await pg.wait_for_timeout(1500); await shot('rps_res')
        await pg.evaluate("() => { const b = document.querySelector('#table .btns button.main') || document.querySelector('#table .btns button'); if (b) b.click(); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("() => { const S0 = MG.state(); const me = S0.players.find(q => !q.bot), o = S0.players.find(q => q.bot); MG.duel(me.n, o.n, 'chifoumi', 3); }")
        await pg.wait_for_timeout(1800); await shot('mgrps_ready')
        await pg.evaluate("(document.querySelector('.mg-go') || {click(){}}).click()"); await pg.wait_for_timeout(4200); await shot('mgrps_pad')
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
