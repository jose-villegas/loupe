"""Replay metadata from the actual PNG bytes SDL returned offscreen."""

import getpass
import hashlib
import json
import math
import pathlib
import re
import sys

from PIL import Image

sys.path.insert(0, sys.argv[2])
from r3d.poses import parse_pose_rows

folder = pathlib.Path(sys.argv[1])
build = pathlib.Path(sys.argv[3]).parent
stamp = (build / "generated/commits.inc").read_text()
commits = {k: None if v == "unknown" else v for k, v in re.findall(r'#define LOUPE_(\w*COMMIT) "(.+)"', stamp)}
channel = re.search(r"^LOUPE_CHANNEL:STRING=(\w+)", (build / "CMakeCache.txt").read_text(), re.M)[1]
channels = {"None": "local build", "Releases": "release", "Main": "main build"}
cache = folder.parent / "cache/autana/loupe/packs"
if not cache.exists():  # pinned tools
    cache = build / "packs"
packs = {hashlib.sha256(p.read_bytes()).hexdigest()[:16] for p in cache.glob("props-*/props.apak")}


def shot(name, scene=False):
    with Image.open(folder / name) as image:
        image.load()
        text = image.info["AutanaPose"]
        assert text.isascii() and text.count("\n") == 3 and text.endswith("\n")
        context = json.loads(image.info["Loupe"])
        versions = context["versions"]
        assert versions["loupe"] == {"commit": commits["COMMIT"], "channel": channels[channel]}
        dirty = json.loads(re.search(r"#define LOUPE_AUTANA_DIRTY (\w+)", stamp)[1].replace("nullptr", "null"))
        assert versions["autana"] == {"commit": commits["AUTANA_COMMIT"], "dirty": dirty}
        digest = versions["pack"]["sha256"]
        assert digest in packs and versions["pack"] == {"source": "built", "sha256": digest}
        assert not any(s in image.info["Loupe"] for s in ("/", "\\", json.dumps(getpass.getuser())))
        if name != "start.png":
            copied = (folder / name).with_suffix(".txt").read_text("ascii")
            assert copied.startswith(text + "# ") and copied.count("\n") == 4
            assert json.loads(copied[len(text) + 2:]) == versions
        w, h, lens, near, (pose,) = parse_pose_rows(text)
        assert math.isclose(math.hypot(*pose[3:]), 1, abs_tol=1e-6)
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
        return pose, image.tobytes(), digest


start, before, original = shot("start.png")
flown, after, same = shot("flown.png")
assert original == same
assert start[2] < flown[2] < 0 and flown[5] > 0 and before != after
assert (folder / "preserved.png").read_bytes() == (folder / "flown.png").read_bytes()
assert shot("scene.png", True)[2] == original
assert shot("other.png")[2] != original

camera = folder.parent / "cameras"
with Image.open(camera / "tour.png") as tour, Image.open(camera / "visitor.png") as visitor:
    assert tour.tobytes() != visitor.tobytes()
    text = tour.info["AutanaPose"]
    assert (camera / "tour.txt").read_bytes().startswith(text.encode("ascii") + b"# ")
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
