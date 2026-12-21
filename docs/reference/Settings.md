# Settings

What Loupe keeps between runs, all in its settings folder, and the project file
it reads. A scripted run (`--ticks`, a recipe) writes none of it.

| System | Settings folder |
|---|---|
| Windows | `%APPDATA%\autana\loupe` |
| Linux | `~/.local/share/autana/loupe` |

## The settings folder

| File | Holds |
|---|---|
| `settings.txt` | the settings below, one `key=value` per line |
| `recent.txt` | the last 10 scenes, recordings and source meshes opened, most recent first |
| `boards.json` | the last board listing, shown at once on the next start ([View a board](../board/View-a-Board.md)) |
| `sources.json` | for each source mesh turned or given a texture folder, its Up axis and that folder ([Open a source mesh](../editor/Open-a-Source.md)) |
| `projects.txt` | the last 10 projects opened, most recent first |
| `loupe.log` | every line the [Console](windows/Console.md) shows; the last run's is kept as `loupe-prev.log` |
| `recordings/` | each board recording, `<board>-<yyyymmdd>-<hhmmss>.framerec` ([Boards](Boards.md)) |
| `logs/` | `<board>.log`: `autana record`'s output for that board's last live view |
| `projects/` | each untitled project's `loupe.project.toml`, in `projects/<id>/` ([Projects](../editor/Projects.md#untitled-projects)) |
| `update/` | for each folder a copy is installed in, `update/<id>/`: the update on its way, the build staged and the record of its swap, so two copies sharing this folder keep their updates apart ([Download](../start/Download.md#updates)) |

## The pack cache

The packs Loupe builds from scene files, kept until removed by hand: in
`%LOCALAPPDATA%\autana\loupe\packs`, or `~/.cache/autana/loupe/packs` on Linux.
Each scene has a folder there, `<scene>-<id>`, with its pack and
`build_pack.log`, what building it said.

| File | Holds |
|---|---|
| `imports/` | for each mesh a project's own imports make, `imports/<id>/`: what it was last made from, so it is made again only when that or the mesh changes, and `mesh_import.log`, what importing it said |

## settings.txt

| Setting | Values | Default | Set by |
|---|---|---|---|
| `updates` | `off`, `releases`, `main` | the channel the copy was built for; `off` for a local build, whatever the file says | [About](windows/About.md)'s Off, Official releases and Main builds |

## loupe.project.toml

| Key | Holds |
|---|---|
| `name` | the project's name, shown above its files |
| `roots` | one or more folders of assets, relative to the file; a root may sit outside the file's folder |
| `autana` | optional: the autana checkout whose tools (`build_pack.py`, `scene_edit.py`, `bake.py`) the project runs, relative to the file. Left out, the autana bundled with Loupe ([Packages](windows/Packages.md)), even for a project inside another checkout. A checkout whose pack formats differ from this Loupe's is refused ([Open a scene](../editor/Open-a-Scene.md#a-checkout-of-another-autana)) |

Any other key is refused, and the message names it, as is a root or a checkout
that is no folder.

## A demo project's folder

| File | Holds |
|---|---|
| `.loupe-demos` | beside `loupe.project.toml`: the autana commit its demos come from and each file's SHA-256, by which Loupe tells an edited copy ([the demo project](../editor/Projects.md#the-demo-project)) |
