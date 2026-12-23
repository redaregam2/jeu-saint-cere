import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.route('**/js/board3d.js*', lambda r: r.abort())
        await pg.goto('http://127.0.0.1:3099/'); await pg.wait_for_timeout(2500)
        await pg.evaluate("openAccForm('new')"); await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/t6/accform.png')
        await pg.evaluate("document.querySelector('#panel .pclose').click(); document.querySelector('.shorts [data-ac=board]').click()"); await pg.wait_for_timeout(1500); await pg.screenshot(path='/tmp/t6/board.png')
        await pg.evaluate("document.querySelector('#panel .pclose').click(); document.querySelector('[data-bug]').click()"); await pg.wait_for_timeout(900); await pg.screenshot(path='/tmp/t6/bug.png')
        print('erreurs', errs); await b.close()
asyncio.run(main())
