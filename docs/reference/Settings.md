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
| `state.json` | the window's size and place, whether it was maximised, how its [panels](Menus.md#where-panels-start) stand and which lists of the [Inspector](windows/Inspector.md) are folded; and for the last 200 projects and 200 scenes opened, [how each was left](../editor/Open-a-Scene.md#as-you-left-it). One that is missing, damaged or another version's gives the defaults, and `loupe.log` says so |
| `recent.txt` | the last 10 scenes, recordings and source meshes opened, most recent first |
| `autana.json` | the autana folders you added or had fetched, and the one you chose for each project; one that does not read is kept beside it as `autana.json.bad` ([Packages](windows/Packages.md#which-autana-a-project-uses)) |
| `trusted-renderers.txt` | the autana folders you trust to run, one per line |
| `boards.json` | the last board listing, shown at once on the next start ([View a board](../board/View-a-Board.md)) |
| `sources.json` | each [source mesh](../editor/Open-a-Source.md)'s Up axis and texture folder; from an older Loupe also scenes' Textures, Marks and Show origin, taken over as each scene first opens |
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
| `autana` | optional, reserved for the version of autana the project needs, as `autana = "0.1"`: not compared with anything yet, and not written by Save Project As. A folder here, from an older Loupe, or a git address (`https://HOST/OWNER/autana.git#BRANCH`), is offered to you and used only if you choose it ([Packages](windows/Packages.md#which-autana-a-project-uses)) |

Any other key is refused, and the message names it, as is a root that
is no folder.

## A demo project's folder

| File | Holds |
|---|---|
| `.loupe-demos` | beside `loupe.project.toml`: the autana commit its demos come from and each file's SHA-256, by which Loupe tells an edited copy ([the demo project](../editor/Projects.md#the-demo-project)) |
