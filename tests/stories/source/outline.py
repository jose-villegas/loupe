"""The Scene selection is visible in the window and leaves Copy Shot alone."""

import sys
from pathlib import Path

from PIL import Image, ImageChops


def picture(name):
    with Image.open(Path(sys.argv[1]) / f"{name}.png") as shot:
        return shot.convert("RGB")


def dashes(shot):
    # The antialiased stroke blends its orange with the dark rim beneath it.
    return sum(count for count, (r, g, b) in shot.getcolors(shot.width * shot.height)
               if r >= 228 and 140 <= g <= 161 and 60 <= b <= 70)


assert dashes(picture("selected")) > dashes(picture("clear")) + 10, (
    "Scene has no orange dashes over the selected mesh"
)
assert ImageChops.difference(picture("selected-copy"), picture("clear-copy")).getbbox() is None, (
    "Copy Shot includes the outline or selection changed the mesh's colours"
)
