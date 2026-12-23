import asyncio, sys, os
from playwright.async_api import async_playwright
# uicap.py outdir w h steps(comma) [mode]
U = 'http://127.0.0.1:3099/'
out, W, H, steps = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4].split(',')
mode = sys.argv[5] if len(sys.argv) > 5 else 'ultra'
os.makedirs(out, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        mob = W < 700
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2 if mob else 1, has_touch=mob, is_mobile=mob)
        await ctx.add_init_script(f"try{{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','{mode}');sessionStorage.setItem('jeuSCa2hs','1')}}catch(e){{}}")
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto(U)
        try: await pg.wait_for_selector('body.has3d', timeout=60000)
        except Exception: print('pas de 3D')
        await pg.wait_for_timeout(1500)
        for st in steps:
            if st == 'home':
                await pg.screenshot(path=f'{out}/home.png')
            elif st == 'homefull':
                await pg.screenshot(path=f'{out}/homefull.png', full_page=False)
                await pg.evaluate("document.getElementById('setup').scrollTop = 9999"); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f'{out}/home_bas.png'); await pg.evaluate("document.getElementById('setup').scrollTop = 0")
            elif st == 'solo':
                await pg.evaluate("(document.querySelector('[data-go=\"solo\"]') || {click(){}}).click()"); await pg.wait_for_timeout(700)
                await pg.screenshot(path=f'{out}/solo.png')
                await pg.evaluate("document.getElementById('setup').scrollTop = 9999"); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f'{out}/solo_bas.png'); await pg.evaluate("document.getElementById('setup').scrollTop = 0")
            elif st == 'game':
                await pg.evaluate("document.querySelector('#pick [data-n=\"Quentin\"]').click()"); await pg.wait_for_timeout(300)
                await pg.evaluate("document.getElementById('startBtn').click()"); await pg.wait_for_timeout(14000)
                await pg.screenshot(path=f'{out}/game.png')
            elif st == 'drawer':
                await pg.evaluate("document.getElementById('menuBtn').click()"); await pg.wait_for_timeout(900)
                await pg.screenshot(path=f'{out}/drawer.png')
                await pg.evaluate("document.querySelector('.dfoot').scrollIntoView()"); await pg.wait_for_timeout(300)
                await pg.screenshot(path=f'{out}/drawer_bas.png')
                await pg.evaluate("closeDrawer()"); await pg.wait_for_timeout(500)
            elif st == 'roll':
                await pg.evaluate("(document.querySelector('#table .btns button.main') || {click(){}}).click()"); await pg.wait_for_timeout(5000)
                await pg.screenshot(path=f'{out}/roll.png')
            elif st == 'duel':
                await pg.evaluate("MG.duel('Lucas V.', 'Nathan', 'chifoumi', 3)"); await pg.wait_for_timeout(3500)
                await pg.screenshot(path=f'{out}/duel.png')
            elif st == 'arcade':
                await pg.evaluate("openArcade()"); await pg.wait_for_timeout(900)
                await pg.screenshot(path=f'{out}/arcade.png')
            elif st == 'board':
                await pg.evaluate("openBoard()"); await pg.wait_for_timeout(1500)
                await pg.screenshot(path=f'{out}/board.png')
            elif st == 'room':
                await pg.evaluate("document.getElementById('mkRoom').click()"); await pg.wait_for_timeout(1800)
                await pg.evaluate("(document.querySelector('[data-take=\"Reda\"]') || {click(){}}).click()"); await pg.wait_for_timeout(900)
                await pg.screenshot(path=f'{out}/room.png')
                await pg.evaluate("document.getElementById('setup').scrollTop = 9999"); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f'{out}/room_bas.png')
            elif st.startswith('wait'):
                await pg.wait_for_timeout(int(st[4:]))
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
