"""VIS-013 v1.1 typographic correction: "inteligence" -> "intelligence".

Usage: python3 vis013_v1_1_correct_typography.py archive/visuals/VIS-013-master.png archive/visuals/VIS-013-v1.1-master.png

Re-sets subtitle line 2 of the master by integer-pixel glyph moves. The artwork's own 'l'
(rim, anti-aliasing and texture included) is duplicated, and the line stays centred.
Pixels outside the working box are untouched.

Model: I = Bg + D, where Bg is the smooth background under the line (harmonic fill
from the surrounding pixels) and D is the complete glyph layer (bright strokes plus the
dark rim the original rendering has around them). D is moved in whole pixels, never
resampled; vacated pixels get the background plus grain sampled from text-free rows."""
import sys
import numpy as np
from PIL import Image

SRC, DST = sys.argv[1], sys.argv[2]
Y0, Y1, X0, X1 = 1329, 1387, 975, 1805   # working box; line 2 glyphs: y 1338-1374, x 1001-1774
GLYPH_ROWS = (1336, 1378)                # line 2 only (line 1 descenders end at y 1326)
SHIFT_L, SHIFT_R = -6, +7                # total +13 px = one 'l' advance (measured l->i and l->i in "light" pitch)
SPLIT_NEW = 1626                         # in the new line: x <= 1626 from the left block, else from the right block
                                         # -> left block = source x <= 1632, right block = source x >= 1620 ('l' in both)
GRAIN_ROWS = 1382                        # grain donor rows 1382-1439 (text-free band below the line)

src = Image.open(SRC)
rgba = np.asarray(src).copy()
img = rgba[..., :3].astype(np.float64)
I = img[Y0:Y1, X0:X1]
h, w, _ = I.shape
xs = np.arange(X0, X1)

def dilate(m, rx, ry):
    out = m.copy()
    for _ in range(rx):
        t = out.copy(); t[:, 1:] |= out[:, :-1]; t[:, :-1] |= out[:, 1:]; out = t
    for _ in range(ry):
        t = out.copy(); t[1:] |= out[:-1]; t[:-1] |= out[1:]; out = t
    return out

def shift_cols(a, fill):
    """New-line array: left block shifted by SHIFT_L, right block by SHIFT_R."""
    out = np.full_like(a, fill)
    for j, x in enumerate(xs):
        sx = x - SHIFT_L if x <= SPLIT_NEW else x - SHIFT_R
        if X0 <= sx < X1:
            out[:, j] = a[:, sx - X0]
    return out

# 1. glyph mask: clearly-brighter cores, dilated to include anti-aliasing and the dark rim
lum = I.mean(2)
core = lum > np.median(lum, axis=0, keepdims=True) + 12
rows = np.arange(Y0, Y1)[:, None]
core &= (rows >= GLYPH_ROWS[0]) & (rows <= GLYPH_ROWS[1])
M = dilate(core, 6, 4)
Mn = shift_cols(M, False)
U = M | Mn
assert not U[0].any() and not U[-1].any() and not U[:, 0].any() and not U[:, -1].any()

# 2. smooth background over the union of old and new glyph areas (harmonic / Laplace fill)
B = I.copy()
B[U] = I[~U].mean(0)
for _ in range(8000):
    avg = 0.25 * (np.roll(B, 1, 0) + np.roll(B, -1, 0) + np.roll(B, 1, 1) + np.roll(B, -1, 1))
    B[U] = avg[U]

# 3. glyph layer, moved
D = np.where(M[..., None], I - B, 0.0)
Dn = shift_cols(D, 0.0)

# 4. grain for vacated pixels: high-pass of the text-free band below, same columns
donor = img[GRAIN_ROWS:GRAIN_ROWS + h, X0:X1]
k = np.ones(7) / 7
def box(v): return np.convolve(np.pad(v, 3, mode='edge'), k, 'valid')
lp = np.apply_along_axis(box, 0, donor); lp = np.apply_along_axis(box, 1, lp)
grain = donor - lp

out = np.where(U[..., None], B + Dn + np.where((U & ~Mn)[..., None], grain, 0.0), I)
rgba[Y0:Y1, X0:X1, :3] = np.clip(np.rint(out), 0, 255).astype(np.uint8)
# carry over the master's colour ancillary chunks (sRGB, sBIT; gAMA/cHRM if present) unchanged
from PIL import PngImagePlugin
info = PngImagePlugin.PngInfo()
raw = open(SRC, 'rb').read()
pos = 8
while pos < len(raw):
    n = int.from_bytes(raw[pos:pos + 4], 'big'); typ = raw[pos + 4:pos + 8]
    if typ in (b'sRGB', b'sBIT', b'gAMA', b'cHRM'):
        info.add(typ, raw[pos + 8:pos + 8 + n])
    if typ == b'IDAT':
        break
    pos += 12 + n
Image.fromarray(rgba, src.mode).save(DST, optimize=True, pnginfo=info)
print('written', DST)
