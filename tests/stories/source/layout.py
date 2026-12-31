"""The two dock splitters meet at the Project panel's top right."""

import sys
from pathlib import Path

from PIL import Image


def size(name):
    with Image.open(Path(sys.argv[1]) / f"{name}.png") as crop:
        return crop.size


width, height = size("project")
assert size("outliner")[0] == width
assert size("timeline")[1] == height
assert size("timeline")[0] > size("viewport")[0]
assert size("outliner")[1] == size("viewport")[1]
