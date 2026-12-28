# Render a scene

With `-o` or `--video`, Loupe writes the frames and exits, without a window:

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml --view meshlets --frames 60 -o sponza.bmp
```

The flags pick what is drawn and how much: `--object`, `--textured`, `--camera`, `--view`,
`--set`, `--frames` and `--dt`. Each is in [Command line](../reference/Command-Line.md),
with its default. They are autana's
`third_party/autana/launcher/tools/render/scene_viewer.sh` flags, and the
output is the same bytes.

For Sponza's floor and bricks, add `--textured atrium_fitted_full`.
Exports leave textures off by default, as the viewer does. The window keeps
its own [Textures](../reference/windows/Viewport.md) choice for each scene.

A `.apak` opens as it is: its folder is the asset dir, its name the scene id.
A `.scene.toml` run first brings the scene's pack up to date with autana's
`launcher/tools/r3d/build_pack.py`. The tools are the autana bundled with
Loupe, unpacked into its package cache
([Packages](../reference/windows/Packages.md)), unless you chose another
for the project. A source build runs them on the Python and git it was configured
with, and keeps packs in `build/<preset>/packs`. A download, or a build with
`-DLOUPE_PINNED_TOOLS=OFF`, finds them when it runs:

| What | Where |
|---|---|
| the checkout | the one you chose for the project in Packages; else the bundled autana, which needs no git. A checkout you choose must be a git clone: `build_pack.py` lists the files git tracks |
| Python | for the bundled autana, the one a download carries, unpacked into the package cache on first use. For a checkout you choose, and in a build that carries none (`LOUPE_CARRIED_PYTHON`), the first `python` or `python3` on `PATH` (`python3` first on Linux) at the checkout's `scripts/lib/python-min-version` or newer; with none there, the carried one |
| git, for `--compare` | the first `git` on `PATH` |
| the packs | `%LOCALAPPDATA%\autana\loupe\packs` on Windows, `$XDG_CACHE_HOME/autana/loupe/packs` (`~/.cache/autana/loupe/packs`) elsewhere: a folder per scene file and checkout, kept until you delete it |

Where one is missing, Loupe says which and how to get it, and the scene does
not open; the command line exits 1. A demo scene nobody edited still opens in a
download's window, on the pack it ships.
