import asyncio, json, os
from playwright.async_api import async_playwright
U = 'http://127.0.0.1:3099/'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': int(os.environ.get('W', 390)), 'height': int(os.environ.get('H', 844))}, device_scale_factor=2 if int(os.environ.get('W', 390)) < 700 else 1, has_touch=int(os.environ.get('W', 390)) < 700, is_mobile=int(os.environ.get('W', 390)) < 700)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');localStorage.setItem('jeuSCroster', JSON.stringify(['Quentin','Lucas V.','Nathan','Reda']));sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
        await pg.goto(U)
        try: await pg.wait_for_selector('body.has3d', timeout=60000)
        except Exception: print('pas de 3D')
        await pg.evaluate("document.querySelector('#pick [data-n=\"Quentin\"]').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("document.getElementById('startBtn').click()"); await pg.wait_for_timeout(12000)
        # 1. happy hour + défi gagné
        r = await pg.evaluate("""async () => { const S = MG.state(); S.ev = 'happy';
          const a = S.players.find(q => q.n === 'Lucas V.'), b = S.players.find(q => q.n === 'Nathan'); a.pintes = 10; b.pintes = 10;
          await MG.duel('Lucas V.', 'Nathan', 'chifoumi', 4);
          return [a.pintes, b.pintes, S.log.slice(0, 3).map(x => x.t || JSON.stringify(x))]; }""")
        print('happy hour, défi à 4 :', r)
        # 2. pinte en or : cas étalé et cas groupé
        r = await pg.evaluate("""() => { const S = MG.state(); S.ev = null;
          const set = ps => S.players.forEach((q, i) => { q.pos = ps[i]; q.rank = 0; q.hosp = 0; q.jail = 0; q.skip = 0; q.mission = null; });
          const out = [];
          for (const ps of [[5, 12, 20, 40], [10, 13, 15, 16], [3, 30, 31, 33]]) { set(ps); const cs = goldCands();
            out.push([ps.join('/'), cs.slice(0, 6).join(','), cs.length ? S.players.filter(q => reachSet(q).has(cs[0])).map(q => q.n).join('+') : '-']); }
          return out; }""")
        for x in r: print('positions', x[0], '→ cases', x[1], '| à portée de', x[2])
        # 3. fin de partie → podium : bouton Rejouer + menu accessible
        await pg.evaluate("() => { const S = MG.state(); S.players.forEach((p, i) => { p.pintes = 30 - i * 3; }); finish(); }"); await pg.wait_for_timeout(8000)
        for i in range(14):
            await pg.wait_for_timeout(1300)
            done = await pg.evaluate("() => { const pd = document.getElementById('podium'); if (pd && !pd.hidden) return true; const bs = [...document.querySelectorAll('button[data-i]')].filter(x => x.offsetParent); if (bs.length) bs[bs.length - 1].click(); return false; }")
            if done: break
        await pg.wait_for_timeout(4500)
        await pg.screenshot(path=os.environ.get('P', '/tmp/endt/')+'podium.png')
        await pg.evaluate("document.getElementById('podium').scrollTop = 9999"); await pg.wait_for_timeout(400); await pg.screenshot(path=os.environ.get('P', '/tmp/endt/')+'podium_bas.png')
        await pg.evaluate("document.getElementById('podium').scrollTop = 0")
        top = await pg.evaluate("() => { const m = document.getElementById('menuBtn').getBoundingClientRect(); const el = document.elementFromPoint(m.x + m.width / 2, m.y + m.height / 2); return el && (el.id || el.className); }")
        print('élément sous le bouton menu :', top)
        await pg.evaluate("document.getElementById('menuBtn').click()"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=os.environ.get('P', '/tmp/endt/')+'podium_menu.png')
        await pg.evaluate("closeDrawer()"); await pg.wait_for_timeout(500)
        await pg.evaluate("document.querySelector('#podium .pagain').click()"); await pg.wait_for_timeout(2500)
        print('après Rejouer : podium caché', await pg.evaluate("document.getElementById('podium').hidden"), '| accueil visible', await pg.evaluate("!document.getElementById('setup').hidden"))
        await pg.screenshot(path=os.environ.get('P', '/tmp/endt/')+'after.png')
        print('erreurs', errs[:5]); await b.close()
asyncio.run(main())
