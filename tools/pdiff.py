# Compare two screenshot folders: prints files whose pixels differ (count of changed pixels).
import sys, os
from PIL import Image, ImageChops
a, b = sys.argv[1], sys.argv[2]; bad = 0
for f in sorted(os.listdir(a)):
    if not os.path.exists(os.path.join(b, f)): print('missing', f); bad += 1; continue
    A = Image.open(os.path.join(a, f)).convert('RGB'); B = Image.open(os.path.join(b, f)).convert('RGB')
    if A.size != B.size: print('size', f, A.size, B.size); bad += 1; continue
    d = ImageChops.difference(A, B).convert('L').point(lambda v: 255 if v > 2 else 0)
    n = sum(1 for v in d.getdata() if v)
    if n: print(f, n, d.getbbox()); bad += 1
print('differing files:', bad)
