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

for step in ("drag", "flight"):
    with Image.open(shots / f"during-{step}.png") as held:
        rgb = held.convert("RGB")
        # Ignore the toolbar, the cube, and the edges of the panel.
        picture = rgb.crop((60, 75, rgb.width - 80, rgb.height - 25))
        ink = sum(n for n, (r, g, b) in picture.getcolors(picture.width * picture.height)
                  if r >= 228 and 140 <= g <= 161 and 60 <= b <= 70)
        assert ink > 10, f"Scene has no orange dashes during {step}"
