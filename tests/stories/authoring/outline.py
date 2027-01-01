"""Two shots of Scene hold the same outline: what the background, each one's corner, leaves drawn."""

import sys

from PIL import Image

# Pixels an edge may move by, from the last digit of a float.
ALLOWED = 8


def drawn(path):
    with Image.open(path) as image:
        rgb = image.convert("RGB").tobytes()
    return [rgb[at : at + 3] != rgb[:3] for at in range(0, len(rgb), 3)]


before, after = drawn(sys.argv[1]), drawn(sys.argv[2])
apart = sum(a != b for a, b in zip(before, after, strict=True))
if not any(before) or apart > ALLOWED:
    sys.exit(f"{sys.argv[2]}: {apart} pixels of the outline are not {sys.argv[1]}'s")
