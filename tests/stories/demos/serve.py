"""A folder standing in for the release of the demos' sources (loupe.demo_sources).

usage: serve.py attic COPY AUTANA OUT
       serve.py named AUTANA OUT

attic  adds a demo, attic, to the demo project's copy COPY, listed as its own:
       the scene of tests/stories/source, whose mesh is a pointer to autana's
       stress prop, so its locked bake serves. Its archive is another each run,
       as the package cache keeps those of earlier ones. Its second scene,
       mixed.scene.toml, draws a copy of the demos' capybara too, a .blend with
       no .glb beside it. EDITED is edited, so that Loupe does not refresh the
       copy to the demos it carries
named  serves a file in place of the archive of each of AUTANA's demos: enough
       for a download that is never let through to its end
"""

import hashlib
import json
from pathlib import Path
import sys
import tempfile
import time

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools" / "ci"))
sys.dont_write_bytecode = True  # no __pycache__ in the source tree
import demo_sources  # noqa: E402

SCENES = Path(__file__).resolve().parents[1] / "source"
CAPYBARA = """
[[objects]]
name = "capybara"
position = [4.0, 0.0, -3.0]
[objects.skinned_renderer]
mesh = "pet/capybara.import.toml"
[objects.animator]
default_clip = "idle"
wrap = "loop"
"""
EDITED = demo_sources.ROOT + "bistro/street.keys.toml"


def serve(out: Path, archives: list[Path]) -> None:
    assets = [{"name": each.name, "digest": f"sha256:{hashlib.sha256(each.read_bytes()).hexdigest()}",
               "size": each.stat().st_size, "browser_download_url": f"https://example.invalid/{each.name}"}
              for each in archives]
    (out / "release.json").write_text(json.dumps({"tag_name": demo_sources.TAG, "assets": assets}))


def attic(copy: Path, autana: Path, out: Path) -> None:
    stress = autana / demo_sources.ROOT / "stress"
    mesh = (stress / "prop.obj").read_bytes()
    oid = hashlib.sha256(mesh).hexdigest()
    demo = demo_sources.Demo("attic", {
        "copyright.txt": f"Made by a test at {time.time_ns()}.\n".encode(),
        **{name: (stress / name).read_bytes() for name in ("prop.import.toml", "prop.mtl")},
        "prop.obj": f"version https://git-lfs.github.com/spec/v1\noid sha256:{oid}\nsize {len(mesh)}\n".encode()})
    scene = (SCENES / "props.scene.toml").read_text().replace(
        "../../../third_party/autana/launcher/demo/stress/", "source/")
    files = {"attic.scene.toml": scene.encode(), "mixed.scene.toml": (scene + CAPYBARA).encode(),
             **{f"source/{path}": data for path, data in demo.blobs.items()},
             **{f"pet/{name}": (copy / demo_sources.ROOT / "capybara_sponza" / name).read_bytes()
                for name in ("capybara.import.toml", "capybara.blend")},
             **{name: (SCENES / name).read_bytes() for name in ("tour.anim.toml", "tour.keys.toml")}}
    with (copy / ".loupe-demos").open("a", newline="\n") as listed:
        for path, data in files.items():
            file = copy / demo_sources.ROOT / "attic" / path
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_bytes(data)
            listed.write(f"{hashlib.sha256(data).hexdigest()}  {demo_sources.ROOT}attic/{path}\n")
    with (copy / EDITED).open("a", newline="\n") as edited:
        edited.write("# mine\n")
    with tempfile.TemporaryDirectory() as store:
        held = Path(store) / oid[:2] / oid[2:4] / oid
        held.parent.mkdir(parents=True)
        held.write_bytes(mesh)
        serve(out, [demo_sources.make(demo, Path(store), out)])


def named(autana: Path, out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    archives = [out / demo.archive for demo in demo_sources.demos(autana, "HEAD")]
    for each in archives:
        each.write_bytes(bytes(1000))
    serve(out, archives)


if __name__ == "__main__":
    {"attic": attic, "named": named}[sys.argv[1]](*map(Path, sys.argv[2:]))
