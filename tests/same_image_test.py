"""Check same_image's channel and pixel allowances on two rows of RGB pixels."""

import subprocess
import sys
from pathlib import Path

from PIL import Image

program, folder = sys.argv[1], Path(sys.argv[2])
folder.mkdir(parents=True, exist_ok=True)
left, right = folder / "left.png", folder / "right.png"
image = Image.new("RGB", (5, 2))
image.save(left)


def compare(expected, *flags):
    image.save(right)
    result = subprocess.run([program, *flags, left, right], check=False)
    if result.returncode != expected:
        sys.exit(f"{flags}: expected exit {expected}, got {result.returncode}")


limits = ("--within", "3", "--pixels", "8")
image.putdata([(9, 9, 9)] * 8 + [(3, 3, 3)] * 2)
compare(0, *limits)
compare(1, "--within", "3")
image.putpixel((3, 1), (0, 0, 4))
compare(1, *limits)
compare(0, "--differ", *limits)
compare(2, "--pixels", "-1")
