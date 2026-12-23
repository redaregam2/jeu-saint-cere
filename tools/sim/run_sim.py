import asyncio, json, sys, time
from playwright.async_api import async_playwright
html, n, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = await b.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        await pg.add_init_script('window.__n = 1e9;')
        await pg.goto('file://' + html + '#autotest')
        got = []; t0 = time.time(); last = 0
        while len(got) < n:
            await asyncio.sleep(1.5)
            chunk = await pg.evaluate('window.__results ? window.__results.splice(0) : []')
            got += chunk
            if len(got) == last and time.time() - t0 > 30: print('bloqué ?', len(got), errs[:5]); break
            last = len(got)
        json.dump({'games': got[:n], 'errors': errs[:50]}, open(out, 'w'), ensure_ascii=False)
        print(out, len(got), 'parties', round(time.time() - t0), 's', 'erreurs:', len(errs), errs[:3])
        await b.close()
asyncio.run(main())
