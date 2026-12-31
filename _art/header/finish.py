"""finish.py in.png out.webp [center]: lift the middle for the name and fade into the page color."""
import subprocess, sys, tempfile
import numpy as np
from PIL import Image

src, out = sys.argv[1:3]
center = float(sys.argv[3]) if len(sys.argv) > 3 else 0.4
paper = np.array([250, 248, 243], float)
img = np.asarray(Image.open(src).convert("RGB"), float)
h, w, _ = img.shape
v, u = np.mgrid[0:h, 0:w]
u, v = u / (w - 1), v / (h - 1)
smooth = lambda t: (lambda x: x * x * (3 - 2 * x))(np.clip(t, 0, 1))
veil = center * np.exp(-(((u - .5) / .095) ** 2 + ((v - .72) / .24) ** 2))
fade = smooth((v - .76) / .20)
keep = ((1 - veil) * (1 - fade))[..., None]
result = np.rint(img * keep + paper * (1 - keep)).astype("uint8")
with tempfile.NamedTemporaryFile(suffix=".png") as tmp:
    Image.fromarray(result).save(tmp.name)
    subprocess.run(["cwebp", "-quiet", "-q", "88", "-m", "6", "-sharp_yuv", tmp.name, "-o", out], check=True)
