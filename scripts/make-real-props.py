# REAL PROPS (2026-12-02): the show's own pictures of named things the game drew as plain shapes. Each is trimmed, turned or cut as said beside it, scaled to
# about twice the size it is drawn at, and saved as a small palette PNG. Sources: CREDITS.md, "Real props".
# usage: make-real-props.py <srcdir> <outdir>     (<srcdir>/<name>.png, as downloaded with format=original)
import sys, os
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
def load(n):
    im = Image.open(os.path.join(src, n + '.png')).convert('RGBA'); return im
def trim(im):
    a = np.array(im)[..., 3]; ys, xs = np.nonzero(a > 40); return im.crop((int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))
def save(im, name, long=None, size=None):
    if size is None: s = long/max(im.size); size = (max(1, round(im.width*s)), max(1, round(im.height*s)))
    p = np.array(im).astype(float); al = p[..., 3:]/255; p[..., :3] *= al   # (scaled with its edge colours kept clean)
    ch = [np.array(Image.fromarray(p[..., k].astype(np.float32)).resize(size, Image.LANCZOS)) for k in range(4)]
    a = np.clip(ch[3], 0, 255); rgb = np.stack([np.clip(ch[k]/np.maximum(a/255, 1e-3), 0, 255) for k in range(3)] + [a], -1)
    rgb[a < 10] = 0
    f = os.path.join(out, name + '.png'); Image.fromarray(rgb.round().astype(np.uint8)).quantize(200, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(f, optimize=True); print(name, size, os.path.getsize(f))
b = trim(load('board')); w = round(b.height*0.19)   # the corkboard stood edge-on-narrow: its two framed edges, the cork between them left out (it is 30 x 100 in the game)
n = Image.new('RGBA', (2*w, b.height)); n.paste(b.crop((0, 0, w, b.height)), (0, 0)); n.paste(b.crop((b.width - w, 0, b.width, b.height)), (w, 0)); save(n, 'rpboard', size=(66, 220))
save(trim(load('mirror')), 'rpmirror', 130)
save(trim(load('skillet')), 'rpskillet', 130)
save(trim(load('carton')), 'rpcarton', 120)
save(trim(load('shovel')), 'rpshovel', 200)
save(trim(load('boulder')), 'rpboulder', 130)
b = trim(load('belt')); h = b.height; n = Image.new('RGBA', (4*h, h)); n.paste(b.crop((0, 0, 2*h, h)), (0, 0)); n.paste(b.crop((b.width - 2*h, 0, b.width, h)), (2*h, 0)); save(n, 'rpbelt', size=(128, 32))   # the belt's two ends: the middle is stretched between them
save(trim(load('mic').rotate(-24, Image.BICUBIC, expand=True)), 'rpmic', 64)   # stood upright
save(trim(load('candle')), 'rpcandle', 90)
save(trim(load('club')), 'rpclub', 110)
save(trim(load('hammer')), 'rphammer', 100)
save(trim(load('piggy')), 'rppiggy', 110)
save(trim(load('sack')), 'rpsack', 100)
save(trim(load('pillow')), 'rppillow', 120)
save(trim(load('cart')).transpose(Image.FLIP_LEFT_RIGHT), 'rpcart', 110)   # turned to push to the right
