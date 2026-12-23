import asyncio, sys, os
from playwright.async_api import async_playwright
U = 'http://127.0.0.1:3099/'
out = sys.argv[1]; W, H = int(sys.argv[2]), int(sys.argv[3]); only = sys.argv[4].split(',') if len(sys.argv) > 4 else None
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
        await pg.wait_for_timeout(1200)
        async def shot(n): await pg.screenshot(path=f'{out}/{n}.png')
        async def esc(): await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300)
        steps = ['gallery', 'book', 'album', 'propose', 'mgready', 'mgplay', 'mgres', 'game', 'quiz', 'shop', 'podium']
        for st in steps:
            if only and st not in only: continue
            try:
                if st == 'gallery':
                    await pg.evaluate("document.getElementById('galleryBtn2').click()"); await pg.wait_for_timeout(1500); await shot('gallery')
                    await pg.evaluate("document.querySelector('#gallery .ghead button, #gallery [data-close]')?.click(); document.getElementById('gallery').hidden = true"); await pg.wait_for_timeout(300)
                elif st == 'book':
                    await pg.evaluate("document.querySelector('[data-book]').click()"); await pg.wait_for_timeout(1500); await shot('book')
                    await pg.evaluate("document.getElementById('book').hidden = true; location.hash = ''"); await pg.wait_for_timeout(300)
                elif st == 'album':
                    await pg.evaluate("document.querySelector('[data-album]').click()"); await pg.wait_for_timeout(1500); await shot('album')
                    await esc(); await pg.evaluate("location.hash = ''; document.querySelectorAll('#album, .album').forEach(x => x.hidden = true)"); await pg.wait_for_timeout(300)
                elif st == 'propose':
                    await pg.evaluate("document.querySelector('[data-propose]').click()"); await pg.wait_for_timeout(1200); await shot('propose')
                    await esc(); await pg.evaluate("location.hash = ''"); await pg.wait_for_timeout(300)
                elif st == 'mgready':
                    await pg.evaluate("openArcade()"); await pg.wait_for_timeout(700)
                    await pg.evaluate("document.querySelector('.arcc[data-g=\"quad\"]').click()"); await pg.wait_for_timeout(900); await shot('mgready')
                elif st == 'mgplay':
                    await pg.evaluate("(document.querySelector('.mg-go') || {click(){}}).click()"); await pg.wait_for_timeout(4300)
                    for i in range(20):
                        await pg.evaluate("(() => { const b = document.querySelector('#mini .mg-big'); if (b) { b.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true})); b.dispatchEvent(new PointerEvent('pointerup', {bubbles: true})); } })()"); await pg.wait_for_timeout(60)
                    await shot('mgplay')
                elif st == 'mgres':
                    await pg.wait_for_timeout(4500); await shot('mgres')
                    await pg.evaluate("document.querySelectorAll('#mini button').forEach(b => { if (/autres/i.test(b.textContent)) b.click(); })"); await pg.wait_for_timeout(500)
                    await pg.evaluate("document.querySelector('#panel .pclose')?.click()"); await pg.wait_for_timeout(400)
                elif st == 'game':
                    await pg.evaluate("homeView('solo')"); await pg.wait_for_timeout(300)
                    await pg.evaluate("document.querySelector('#pick [data-n=\"Quentin\"]').click()"); await pg.wait_for_timeout(300)
                    await pg.evaluate("document.getElementById('startBtn').click()"); await pg.wait_for_timeout(13000)
                elif st == 'quiz':
                    await pg.evaluate("() => { JU.q(); }"); await pg.wait_for_timeout(2500); await shot('quiz')
                    await pg.evaluate("(document.querySelector('#table .btns button') || {click(){}}).click()"); await pg.wait_for_timeout(2500); await shot('quiz2')
                elif st == 'shop':
                    await pg.evaluate("() => { const S = MG.state(); const p = S.players[0]; p.pintes = 30; shop(p, 9); return 0; }"); await pg.wait_for_timeout(2500); await shot('shop')
                elif st == 'podium':
                    await pg.evaluate("() => { const S = MG.state(); S.players.forEach((p, i) => { p.pintes = 30 - i * 3; }); finish(); }"); await pg.wait_for_timeout(8000)
                    for i in range(14):
                        await pg.wait_for_timeout(1300)
                        done = await pg.evaluate("() => { const pd = document.getElementById('podium'); if (pd && !pd.hidden) return true; const bs = [...document.querySelectorAll('button[data-i]')].filter(x => x.offsetParent); if (bs.length) bs[bs.length - 1].click(); return false; }")
                        if done: break
                    await pg.wait_for_timeout(4500); await shot('podium')
            except Exception as e:
                print('étape', st, 'échouée :', str(e)[:200])
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
