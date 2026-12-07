"""VIS-013 social derivative: master PNG -> 1200 x 630 JPEG for Open Graph / X.

Usage: python3 vis013_make_derivative.py <master.png> <out.jpg>

Full height kept; centred horizontal crop of the master to exactly 1200:630 (sub-pixel box);
single Lanczos resample; alpha discarded (master is opaque except an alpha-218 edge row);
JPEG quality 95, 4:4:4 chroma, Huffman-optimised, progressive, no EXIF/XMP/ICC/comments."""
import sys
from PIL import Image

src = Image.open(sys.argv[1])
W, H = src.size
cw = H * 1200 / 630
x0 = (W - cw) / 2
out = src.convert('RGB').resize((1200, 630), Image.LANCZOS, box=(x0, 0, x0 + cw, H))
out.save(sys.argv[2], 'JPEG', quality=95, subsampling=0, optimize=True, progressive=True)
print(f'{sys.argv[2]}: 1200x630 from {W}x{H}, crop {x0:.3f}px per side')
