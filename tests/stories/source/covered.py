"""The same selected mark has a dark tone only where the wall covers it."""

import sys
from pathlib import Path

from PIL import Image


def tones(name):
    with Image.open(Path(sys.argv[1]) / f"{name}.png") as shot:
        width, height = shot.size
        # The mark is near the middle; leave out the tools and the camera preview.
        centre = shot.convert("RGB").crop((width // 3, height // 3, width * 2 // 3, height * 2 // 3))
        return {rgb: count for count, rgb in centre.getcolors(centre.width * centre.height)}


bright = (246, 184, 140)
dark = (123, 92, 70)
covered = tones("covered")
exposed = tones("exposed")
assert covered.get(dark, 0) >= 4, "covered mark has no dark ink"
assert exposed.get(bright, 0) >= 4, "exposed mark has no bright ink"
assert exposed.get(dark, 0) < covered[dark], "the mark stays dark with the wall moved aside"
