# rendu du plateau : python3 render_any.py <board.json> <px> <sortie> [leg]
import os, sys, asyncio, io
os.environ['BOARD_OVERRIDE'] = sys.argv[1]
sys.path.insert(0, '/home/claude/work/board')
from PIL import Image
import plateau_v7
import v4_vintage as V4
V = V4.V
if len(sys.argv) < 5: plateau_v7.legend_card = lambda style: ''
async def main(px, out):
    from playwright.async_api import async_playwright
    sv, _ = V4.svg(); os.makedirs('/tmp/noleg', exist_ok=True)
    open('/tmp/noleg/p.html', 'w').write(f'<!doctype html><html><head><meta charset="utf-8"><style>{V.FONTCSS}html,body{{margin:0;background:#fff}}svg{{display:block}}</style></head><body>{sv}</body></html>')
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1000, 'height': 1000}, device_scale_factor=px / 1000)
        await pg.goto('file:///tmp/noleg/p.html'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(800)
        png = await pg.screenshot(); await b.close()
    Image.open(io.BytesIO(png)).convert('RGB').save(out)
asyncio.run(main(int(sys.argv[2]), sys.argv[3]))
