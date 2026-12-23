import asyncio, sys, os
from playwright.async_api import async_playwright
U = 'http://127.0.0.1:3099/'
out = sys.argv[1]; W, H = int(sys.argv[2]), int(sys.argv[3])
os.makedirs(out, exist_ok=True)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        mob = W < 700
        ctx = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2 if mob else 1, has_touch=mob, is_mobile=mob)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto(U)
        try: await pg.wait_for_selector('body.has3d', timeout=60000)
        except Exception: print('pas de 3D')
        await pg.wait_for_timeout(1000)
        async def shot(n): await pg.screenshot(path=f'{out}/{n}.png')
        async def step(name, js, wait=1200):
            try:
                await pg.evaluate(js); await pg.wait_for_timeout(wait); await shot(name)
            except Exception as e: print('étape', name, str(e)[:160])
        await step('accform', "() => { openAccForm('new'); }")
        await step('board', "() => { document.querySelector('#panel .pclose').click(); openBoard(); }", 1800)
        await step('bug', "() => { document.querySelector('#panel .pclose').click(); document.querySelector('[data-bug]').click(); }")
        await pg.evaluate("() => { document.querySelectorAll('#bugform button').forEach(b => { if (b.getAttribute('aria-label') === 'Fermer' || /Annuler|Fermer/.test(b.textContent)) b.click(); }); const f = document.getElementById('bugform'); if (f) f.hidden = true; }")
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(2600); await shot('intro')
        await pg.wait_for_timeout(11000)
        await step('trophees', "() => { document.getElementById('menuBtn').click(); document.querySelector('[data-tab=\"trophees\"]').click(); }", 1000)
        await step('journal', "() => { document.querySelector('[data-tab=\"journal\"]').click(); }", 600)
        await pg.evaluate("() => { closeDrawer(); }")
        await step('shop', "() => { const S = MG.state(); const p = S.players[0]; p.pintes = 30; shop(p, 9); return 0; }", 2500)
        await step('cutin', "() => { JU.cutin('Nathan', 'DÉFI GAGNÉ', '+5 pintes', 'gold', 4000); }", 700)
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
