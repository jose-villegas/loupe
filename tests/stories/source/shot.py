"""Replay metadata from the actual PNG bytes SDL returned offscreen."""

import json
import math
import pathlib
import sys

from PIL import Image

sys.path.insert(0, sys.argv[2])
from r3d.poses import parse_pose_rows

folder = pathlib.Path(sys.argv[1])


def shot(name, scene=False):
    with Image.open(folder / name) as image:
        image.load()
        text = image.info["AutanaPose"]
        assert text.isascii() and text.count("\n") == 3 and text.endswith("\n")
        if name != "start.png":
            assert (folder / name).with_suffix(".txt").read_bytes() == text.encode("ascii")
        w, h, lens, near, (pose,) = parse_pose_rows(text)
        assert math.isclose(math.hypot(*pose[3:]), 1, abs_tol=1e-6)
        context = json.loads(image.info["Loupe"])
        assert context["render_size"] == [w, h] and tuple(context["png_size"]) == image.size
        assert context["scene"] == context["pack"] == "props"
        assert context["orientation"] == "upright"
        if scene:
            assert (w, h) == image.size
            assert context["quarter"] == 0 and context["view"] == "Scene"
            assert math.isclose(lens, math.tan(math.radians(25)) * min(w, h) / h, rel_tol=1e-6)
            assert near > 0 and pose[5] < 0
        else:
            assert context["quarter"] == 1 and context["view"] == "Viewport"
            assert (w, h) == (224, 184) and image.size == (448, 368)
            assert lens == 0.5 and math.isclose(near, 0.05, rel_tol=1e-6)
        assert any(lo != hi for lo, hi in image.getextrema())
        return pose, image.tobytes()


start, before = shot("start.png")
flown, after = shot("flown.png")
assert start[2] < flown[2] < 0 and flown[5] > 0 and before != after
assert (folder / "preserved.png").read_bytes() == (folder / "flown.png").read_bytes()
shot("scene.png", True)

camera = folder.parent / "cameras"
with Image.open(camera / "tour.png") as tour, Image.open(camera / "visitor.png") as visitor:
    assert tour.tobytes() != visitor.tobytes()
    text = tour.info["AutanaPose"]
    assert (camera / "tour.txt").read_bytes() == text.encode("ascii")
    _, _, lens, near, (pose,) = parse_pose_rows(text)
    assert math.isclose(lens, 0.62, rel_tol=1e-6) and near == 6
    assert all(math.isclose(a, b, abs_tol=0.001) for a, b in zip(pose[:3], (410, 180, -190)))

lighting = folder.parent / "lighting"
with Image.open(lighting / "lit.png") as lit, Image.open(lighting / "moved.png") as moved:
    for image in (lit, moved):
        context = json.loads(image.info["Loupe"])
        assert context["lighting"] == "path traced" and context["samples"] >= 2
        assert context["denoised"] is True
        assert image.size == parse_pose_rows(image.info["AutanaPose"])[:2]
    assert lit.info["AutanaPose"] != moved.info["AutanaPose"]
    assert lit.tobytes() != moved.tobytes()
