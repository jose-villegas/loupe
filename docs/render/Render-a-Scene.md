# Render a scene

With `-o` or `--video`, Loupe writes the frames and exits, without a window:

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml --view meshlets --frames 60 -o sponza.bmp
```

The flags pick what is drawn and how much: `--object`, `--camera`, `--view`,
`--set`, `--frames` and `--dt`. Each is in [Command line](../reference/Command-Line.md),
with its default. They are autana's
`third_party/autana/launcher/tools/render/scene_viewer.sh` flags, and the
output is the same bytes.

A `.apak` opens as it is: its folder is the asset dir, its name the scene id.
A `.scene.toml` run first brings the scene's pack up to date with autana's
`launcher/tools/r3d/build_pack.py`. A source build runs the pinned checkout's,
on the Python and git it was configured with, and keeps packs in
`build/<preset>/packs`. A download, or a build with `-DLOUPE_PACK_TOOL=OFF`,
finds them when it runs:

| What | Where |
|---|---|
| the checkout | the nearest folder above the `.scene.toml` holding `launcher/tools/r3d/build_pack.py`, unless the project names one |
| Python | the first `python` or `python3` on `PATH` (`python3` first on Linux) at the checkout's `scripts/lib/python-min-version` or newer |
| git, for `--compare` | the first `git` on `PATH` |
| the packs | `%LOCALAPPDATA%\loupe\packs` on Windows, `$XDG_CACHE_HOME/loupe/packs` (`~/.cache/loupe/packs`) elsewhere |

Where one is missing, Loupe says which and how to get it. A download then opens
its sample of the same name, when it holds one, and says so; otherwise the
scene does not open.
