import sys
from PIL import Image
out = sys.argv[1]; files = sys.argv[2:]
ims = [Image.open(f) for f in files]
H = max(i.height for i in ims); W = sum(i.width for i in ims) + 24 * (len(ims) - 1)
c = Image.new('RGB', (W, H), (60, 60, 60)); x = 0
for i in ims: c.paste(i, (x, 0)); x += i.width + 24
s = min(1, 1600 / W); c = c.resize((int(W * s), int(H * s))); c.save(out); print(c.size)
