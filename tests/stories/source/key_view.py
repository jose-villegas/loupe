"""The picture through the camera is the one its view was keyed from."""

import pathlib
import sys

from PIL import Image, ImageChops

folder = pathlib.Path(sys.argv[1])
with Image.open(folder / "flown.png") as flown, Image.open(folder / "through.png") as through:
    off = ImageChops.difference(flown.convert("L"), through.convert("L")).histogram()
    share = sum(off[16:]) / sum(off)
    print(f"{share:.2%} of the pixels differ")
    assert share < 0.02
