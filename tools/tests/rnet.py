import asyncio, time
from playwright.async_api import async_playwright
U = 'http://localhost:3099/'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pages, errs = {}, []
        for n in ('Reda', 'Lucas M.', 'Isma'):
            ctx = await b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
            pg = await ctx.new_page(); await pg.route('**/js/board3d.js*', lambda r: r.abort())
            pg.on('pageerror', lambda e, n=n: errs.append(n + ' ' + str(e)[:300])); pages[n] = pg
        A, B, C = pages['Reda'], pages['Lucas M.'], pages['Isma']
        await A.goto(U); await A.wait_for_timeout(1500)
        await A.click('#mkRoom', force=True); await A.wait_for_timeout(1200)
        h = await A.evaluate('location.hash')
        await A.click('[data-take="Reda"]', force=True); await A.wait_for_timeout(500)
        await B.goto(U + h); await B.wait_for_timeout(1500)
        await B.click('[data-add="Lucas M."]', force=True); await B.wait_for_timeout(600)
        await B.click('[data-take="Lucas M."]', force=True); await B.wait_for_timeout(600)
        await C.goto(U + h); await C.wait_for_timeout(1500)
        await C.click('[data-add="Isma"]', force=True); await C.wait_for_timeout(600)
        await C.click('[data-take="Isma"]', force=True); await C.wait_for_timeout(600)
        await C.click('[data-add="Kilian"]', force=True); await C.wait_for_timeout(600)
        await A.click('[data-rm="Nathan"]', force=True); await A.wait_for_timeout(800)
        await A.evaluate("document.querySelector('.seats').scrollIntoView({block: 'start'})"); await A.wait_for_timeout(300)
        await A.screenshot(path='/tmp/mg/rn_lobby.png')
        ro = await A.evaluate("JSON.stringify(ROOM.roster)") if False else None
        await A.click('#go', force=True); await A.wait_for_timeout(2000)
        async def clicker(stop):
            while not stop['v']:
                for pg in pages.values():
                    try: await pg.evaluate("(()=>{ const g = document.querySelector('.mg-go'); if (g) { g.click(); return; } const bt = document.querySelector('.mg-bet [data-no]'); if (bt) { bt.click(); return; } const big = document.querySelector('#mini.play .mg-big, #mini.play .mg-full'); if (big) { big.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true})); big.dispatchEvent(new PointerEvent('pointerup', {bubbles: true})); return; } const pad = document.querySelector('#mini.play .mg-pad button'); if (pad) { pad.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true})); pad.click(); return; } if (document.querySelector('#mini.on')) return; const b = document.querySelector('#table.show .btns button.main:not([disabled])') || document.querySelector('#table.show .btns button:not([disabled])'); if (b) b.click(); })()")
                    except Exception: pass
                await asyncio.sleep(.5)
        stop = {'v': False}; task = asyncio.create_task(clicker(stop))
        await asyncio.sleep(90)
        st = [await pg.evaluate("JSON.stringify([MG.state().round, MG.state().cur, MG.state().players.map(p => [p.n, p.pintes, p.pos])])") for pg in pages.values()]
        print(st[0]); print('identique partout :', len(set(st)) == 1)
        await asyncio.sleep(40)
        st = [await pg.evaluate("JSON.stringify([MG.state().round, MG.state().cur, MG.state().players.map(p => [p.n, p.pintes, p.pos])])") for pg in pages.values()]
        print(st[0]); print('identique partout :', len(set(st)) == 1)
        await A.screenshot(path='/tmp/mg/rn_game.png')
        log = await A.evaluate("[...document.querySelectorAll('#log li span')].slice(0, 25).map(x => x.textContent)")
        print('\n'.join(log))
        stop['v'] = True; await task
        print('erreurs', errs[:5])
        await b.close()
asyncio.run(main())
