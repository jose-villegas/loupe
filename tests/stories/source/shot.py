"""Replay metadata from the actual PNG bytes SDL returned offscreen."""

import json
import math
import pathlib
import sys

from PIL import Image

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[3] / "third_party/autana/launcher/tools"))
from r3d.poses import parse_pose_rows


def shot(name, scene=False):
    with Image.open(pathlib.Path(sys.argv[1]) / name) as image:
        image.load()
        text = image.info["AutanaPose"]
        assert text.isascii() and text.count("\n") == 3 and text.endswith("\n")
        w, h, lens, near, (pose,) = parse_pose_rows(text)
        assert (w, h) == image.size
        assert math.isclose(math.hypot(*pose[3:]), 1, abs_tol=1e-6)
        context = json.loads(image.info["Loupe"])
        assert context["scene"] == context["pack"] == "props"
        assert context["orientation"] == "upright"
        if scene:
            assert context["quarter"] == 0 and context["view"] == "Scene"
            assert math.isclose(lens, math.tan(math.radians(25)) * min(w, h) / h, rel_tol=1e-6)
            assert near > 0 and pose[5] < 0
        else:
            assert context["quarter"] == 1 and context["view"] == "Free view"
            assert (w, h) == (448, 368) and lens == 0.5 and math.isclose(near, 0.05, rel_tol=1e-6)
        assert any(lo != hi for lo, hi in image.getextrema())
        return pose, image.tobytes()


start, before = shot("start.png")
flown, after = shot("flown.png")
assert start[2] < flown[2] < 0 and flown[5] > 0 and before != after
shot("scene.png", True)
