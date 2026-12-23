import asyncio, json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("Object.defineProperty(navigator, 'hardwareConcurrency', {get: () => 8}); Object.defineProperty(navigator, 'deviceMemory', {get: () => 8}); try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCmode','ultra');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page()
        await pg.goto('http://127.0.0.1:3099/')
        await pg.wait_for_selector('body.has3d', timeout=60000)
        await pg.evaluate("() => { homeView('solo'); document.querySelector('#pick [data-n=\"Quentin\"]').click(); document.getElementById('startBtn').click(); }")
        await pg.wait_for_timeout(14000)
        # on joue un moment pour remplir le journal
        await pg.evaluate("() => { window.__ac = setInterval(() => { const b = document.querySelector('#table.show .btns button.main') || document.querySelector('#table.show .btns button') || document.querySelector('#mini .mg-go'); if (b) b.click(); }, 400); }")
        await pg.wait_for_timeout(30000)
        await pg.evaluate("() => clearInterval(window.__ac)")
        r = await pg.evaluate("""() => {
          const S = MG.state(); const t = (f, n = 30) => { f(); const a = performance.now(); for (let i = 0; i < n; i++) f(); return +((performance.now() - a) / n).toFixed(2); };
          const js = JSON.stringify({S});
          return {round: S.round, log: S.log.length, saveKB: Math.round(js.length / 1024), stringify: t(() => JSON.stringify({S})), save: t(() => save()), renderMats: t(() => renderMats()), renderHud: t(() => renderHud()), sync: t(() => B3.sync(S)), render: t(() => render()),
            matsNodes: document.getElementById('mats').querySelectorAll('*').length, keys: Object.keys(S).map(k => [k, JSON.stringify(S[k]).length]).sort((a, b) => b[1] - a[1]).slice(0, 8)};
        }""")
        print(json.dumps(r, ensure_ascii=False))
        await b.close()
asyncio.run(main())
