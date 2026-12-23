import asyncio, json
from playwright.async_api import async_playwright
U = 'http://localhost:3099/'
CLICK = """(()=>{ const t = document.querySelector('#table.show'); if (!t) return;
  const bs = [...t.querySelectorAll('.btns button:not([disabled])')];
  if (/Choisis ta main/.test(t.textContent) && bs.length) { bs[Math.floor(Math.random() * bs.length)].click(); return; }
  const b = t.querySelector('.btns button.main:not([disabled])') || bs[0]; if (b) b.click(); })()"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pages, errs = {}, []
        for n in ('Reda', 'Nathan'):
            ctx = await b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
            await ctx.add_init_script("try { localStorage.setItem('jeuSCmode', 'classique'); localStorage.setItem('jeuSCnoA2HS', '1'); } catch (e) {}")
            pg = await ctx.new_page(); await pg.route('**/js/board3d.js*', lambda r: r.abort())
            pg.on('pageerror', lambda e, n=n: errs.append(n + ' ' + str(e)[:300])); pages[n] = pg
        A, B = pages['Reda'], pages['Nathan']
        await A.goto(U); await A.wait_for_timeout(1500)
        await A.click('#mkRoom', force=True); await A.wait_for_timeout(1200)
        h = await A.evaluate('location.hash')
        await A.click('[data-take="Reda"]', force=True); await A.wait_for_timeout(500)
        await B.goto(U + h); await B.wait_for_timeout(1500)
        print('B pas assis :', await B.evaluate("(document.querySelector('.modetag') || {}).textContent"))
        await B.click('[data-take="Nathan"]', force=True); await B.wait_for_timeout(600)
        print('mode salon :', await B.evaluate("(document.querySelector('[data-rmode].on') || {dataset: {}}).dataset.rmode"), '| ajoutables :', await B.evaluate("[...document.querySelectorAll('[data-add]')].map(x => x.dataset.add)"))
        # B passe en Ultra, ajoute Flo, puis repasse en Classique : Flo doit disparaître
        await B.click('[data-rmode="ultra"]', force=True); await B.wait_for_timeout(700)
        await B.click('[data-add="Flo"]', force=True); await B.wait_for_timeout(700)
        print('ultra :', await A.evaluate("(document.querySelector('[data-rmode].on') || {dataset: {}}).dataset.rmode"), await A.evaluate("JSON.stringify([...document.querySelectorAll('.seats .seat b')].map(x => x.textContent))"))
        await A.click('[data-rmode="classique"]', force=True); await A.wait_for_timeout(700)
        print('classique :', await B.evaluate("(document.querySelector('[data-rmode].on') || {dataset: {}}).dataset.rmode"), await B.evaluate("JSON.stringify([...document.querySelectorAll('.seats .seat b')].map(x => x.textContent))"))
        await A.click('[data-rm="Lucas V."]', force=True); await A.wait_for_timeout(700)
        await A.evaluate("document.querySelector('#online').scrollIntoView({block: 'start'})"); await A.wait_for_timeout(300)
        await A.screenshot(path='/tmp/mg/rc_lobby.png')
        await A.click('#go', force=True); await A.wait_for_timeout(2000)
        stop = {'v': False}
        async def clicker():
            while not stop['v']:
                for pg in pages.values():
                    try: await pg.evaluate(CLICK)
                    except Exception: pass
                await asyncio.sleep(.4)
        task = asyncio.create_task(clicker())
        for k in range(3):
            await asyncio.sleep(55)
            st = [await pg.evaluate("JSON.stringify([MG.state().mode, MG.state().round, MG.state().cur, MG.state().players.map(p => [p.n, p.pintes, p.pos])])") for pg in pages.values()]
            print(st[0]); print('identique partout :', len(set(st)) == 1)
        stop['v'] = True; await task
        log = await A.evaluate("MG.state().log.map(x => x.t || x[1] || JSON.stringify(x))")
        print('lignes chifoumi :', [l for l in log if 'chifoumi' in str(l).lower()][:4])
        print('événements :', await A.evaluate("MG.state().stat.ev || 0"), '| cq :', await A.evaluate("(MG.state().cq || []).length"))
        await A.screenshot(path='/tmp/mg/rc_game.png')
        print('erreurs', errs[:5])
        await b.close()
asyncio.run(main())
