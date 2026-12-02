# TPOT 17's Ferris wheel (File:TheFerrisWheel.jpeg, the A-twos-ment Park page), cut out of its frame into the parts that move:
#   ferriswheel.png  the rim, the twelve spokes and the inner ring (what the cars and the stand cover is filled from the frame's own clear parts: the wheel repeats every 30 degrees)
#   ferriscar.png    one car           ferrisstand.png  the green stand with Two's hub
# usage: make_wheel.py <frame.jpg> <outdir>
import sys, math, os
import numpy as np
from PIL import Image, ImageDraw
src, out = sys.argv[1], sys.argv[2]
A = np.array(Image.open(src).convert('RGB')).astype(float)[60:1260, 100:1230]
CX, CY = 561.5, 513.0
H, W = A.shape[:2]
def bil(x, y):
    x = np.clip(x, 0, W - 1.001); y = np.clip(y, 0, H - 1.001); x0 = x.astype(int); y0 = y.astype(int); fx = (x - x0)[..., None]; fy = (y - y0)[..., None]
    return A[y0, x0]*(1-fx)*(1-fy) + A[y0, x0+1]*fx*(1-fy) + A[y0+1, x0]*(1-fx)*fy + A[y0+1, x0+1]*fx*fy
R, G, B = 0, 1, 2
def save(im, name, w, h, n=256):
    im = im.resize((w, h), Image.LANCZOS) if im.size != (w, h) else im
    a = np.array(im); a[..., 3][a[..., 3] < 10] = 0; a[a[..., 3] == 0, :3] = 0
    p = os.path.join(out, name); Image.fromarray(a).quantize(n, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(p, optimize=True); print(name, (w, h), os.path.getsize(p))
# ---- the wheel, rebuilt from the top sector (spoke, ring) and the clear bits of rim between the cars ----
S = 1000; k = 500/470.0   # output radius 500 = 470 source px
yy, xx = np.mgrid[0:S, 0:S]; dx = (xx - S/2 + 0.5)/k; dy = (yy - S/2 + 0.5)/k
r = np.hypot(dx, dy); th = np.degrees(np.arctan2(dy, dx))
d = (th + 90 + 15) % 30 - 15                       # angle from the nearest spoke, -15..15
rr = np.minimum(r, 362)                            # past the car's foot the spoke is a straight bar: keep its own width, not its angle
d = np.abs(d)   # (mirrored about each spoke, so the ring's sides meet)
sx = np.where(r > 362, r*np.sin(np.radians(d)), rr*np.sin(np.radians(d))); sy = np.where(r > 362, -362, -rr*np.cos(np.radians(d)))
c = bil(CX - 0.5 + sx, CY + sy)
diff = c[..., G] - c[..., R]
al = np.clip((40 - diff)/30, 0, 1)
al = np.where((r < 84) | (r > 420), 0, al)
# un-mix the sky from the soft edges
sky = np.array([180, 231, 251.]); fg = np.where(al[..., None] > 0.05, (c - sky*(1 - al[..., None]))/np.maximum(al[..., None], 0.05), c); fg = np.clip(fg, 0, 255)
# the rim: the clear bit at -17.5..-8.5 degrees (right side), stretched and mirrored over each half sector (0 at a car, 15 half way); radial from the frame
u = np.abs(d)/15.0
t = -9.2 - u*7.6
rim = bil(563.5 + r*np.cos(np.radians(t)), CY + r*np.sin(np.radians(t)))
ral = np.clip((rim[..., G] - rim[..., B] + 12)/36, 0, 1); ral = np.where((r > 398) & (r < 466), ral, 0)
rfg = np.clip((rim - sky*(1 - ral[..., None]))/np.maximum(ral[..., None], 0.08), 0, 255)
oa = ral + al*(1 - ral); col = (rfg*ral[..., None] + fg*(al*(1 - ral))[..., None])/np.maximum(oa, 1e-3)[..., None]
whl = Image.fromarray(np.dstack([col, oa*255]).clip(0, 255).astype(np.uint8), 'RGBA')
save(whl, 'ferriswheel.png', 480, 480)
# ---- the car: the top one (sky and rim behind) ----
x0, y0, x1, y1 = 450, 16, 676, 146
c = A[y0:y1, x0:x1]
# its outline: the lip (a bar), the bowl (a half ellipse), the foot
SS = 4; m = Image.new('L', ((x1-x0)*SS, (y1-y0)*SS), 0); dr = ImageDraw.Draw(m); q = lambda *p: [(v - (x0 if i % 2 == 0 else y0))*SS for i, v in enumerate(p)]
dr.rounded_rectangle(q(458, 23, 666.5, 41), 4*SS, fill=255)
dr.pieslice(q(466, 41-89.5, 658, 41+89.5), 0, 180, fill=255)
dr.rectangle(q(466, 38, 658, 42), fill=255)
dr.rounded_rectangle(q(525, 118, 601.5, 138.5), 4*SS, fill=255)
m = m.resize((x1-x0, y1-y0), Image.LANCZOS); car = np.dstack([c, np.array(m)]).astype(np.uint8)
Image.fromarray(car, 'RGBA').save(os.path.join(out, '_car_raw.png'))
save(Image.fromarray(car, 'RGBA').crop((7, 6, 218, 124)), 'ferriscar.png', 150, 84)
# ---- the stand and the hub ----
SS = 3; m = Image.new('L', (W*SS, H*SS), 0); dr = ImageDraw.Draw(m)
poly = [(472,498),(560,470),(655,498),(664,530),(943,1127),(943,1147),(748,1147),(745,1118),(710,1118),(709,1098),(603,633),(525,633),(414,1098),(412,1118),(383,1118),(380,1147),(185,1147),(186,1127),(462,530)]
dr.polygon([(x*SS, y*SS) for x, y in poly], fill=255); m = np.array(m.resize((W, H), Image.LANCZOS))/255.0
green = np.clip((A[..., G] - np.maximum(A[..., R], A[..., B]) - 6)/18, 0, 1)
al = m
for P in ([(525,633),(414,1098),(386,1098),(514,633)], [(603,633),(709,1098),(740,1098),(613,633)]):   # the back legs: the ring and the rim that cross them in the frame are painted out (the wheel is drawn behind the whole stand)
    b = Image.new('L', (W, H), 0); ImageDraw.Draw(b).polygon(P, fill=255); b = np.array(b) > 0
    bad = b & ((A[..., G] > 160) | (green < 0.5)) ; A[bad] = (83, 139, 92)
green = np.clip((A[..., G] - np.maximum(A[..., R], A[..., B]) - 6)/18, 0, 1)
yr = np.arange(H)[:, None]; xr = np.arange(W)[None, :]; feet = (yr >= 1127) | ((yr >= 1098) & (xr > 381) & (xr < 748)); al = m*np.maximum(green, feet)
mh = Image.new('L', (W*4, H*4), 0); ImageDraw.Draw(mh).ellipse([(564-92.5)*4, (518-92)*4, (564+92.5)*4, (518+92)*4], fill=255); mh = np.array(mh.resize((W, H), Image.LANCZOS))/255.0
al = np.maximum(al, mh)
st = np.dstack([A, al*255]).clip(0, 255).astype(np.uint8)
im = Image.fromarray(st, 'RGBA').crop((181, 421, 947, 1151)); print('stand crop: hub centre at', 561.5-181, 513-421, 'of', im.size)
save(im, 'ferrisstand.png', 383, 365)
