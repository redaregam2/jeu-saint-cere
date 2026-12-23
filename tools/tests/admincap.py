import asyncio, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
        await ctx.add_init_script("try{localStorage.setItem('jeuSCnoA2HS','1');localStorage.setItem('jeuSCadmin','test-cle-locale-123');sessionStorage.setItem('jeuSCa2hs','1')}catch(e){}")
        pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
        await pg.goto('http://127.0.0.1:3099/?no3d#admin'); await pg.wait_for_timeout(3500)
        await pg.evaluate("() => { const b = document.querySelector('[data-t=\"serveur\"]'); if (b) b.click(); }"); await pg.wait_for_timeout(700)
        await pg.screenshot(path=sys.argv[1], full_page=False)
        h = await pg.evaluate("() => { const b = document.querySelector('.ax-body'); return b ? b.scrollHeight : 0; }")
        await pg.evaluate("() => { const b = document.querySelector('.ax-body'); if (b) b.scrollTop = 99999; }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=sys.argv[1].replace('.png', '_bas.png'))
        print('erreurs', errs[:3], 'hauteur', h); await b.close()
asyncio.run(main())
