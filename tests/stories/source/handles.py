"""Both views draw the move, then return to the original picture on one undo."""

import sys
from pathlib import Path

from PIL import Image, ImageChops


shots = Path(sys.argv[1])
for view in ("scene", "viewport"):
    with (
        Image.open(shots / f"{view}-before.png") as before,
        Image.open(shots / f"{view}-moved.png") as moved,
        Image.open(shots / f"{view}-undone.png") as undone,
    ):
        base = before.convert("RGB")
        assert ImageChops.difference(base, moved.convert("RGB")).getbbox(), f"{view}: move did not draw"
        assert not ImageChops.difference(base, undone.convert("RGB")).getbbox(), f"{view}: undo did not restore it"
