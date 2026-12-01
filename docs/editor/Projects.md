# Projects

The window always works in a project: the folders of assets it lists in the
Project panel, named by a `loupe.project.toml` anywhere on disk.

```bash
build/default/loupe path/to/loupe.project.toml
```

![The demo project with Sponza open: the Project panel under the Outliner, the
tour selected](../shots/project.png)

## The project file

```toml
name = "autana demos"
# Folders holding the project's assets, relative to this file.
roots = ["../autana/launcher/demo"]
# The autana checkout whose tools build, bake and edit the project, relative to this file.
autana = "../autana"
```

| Key | Holds |
|---|---|
| `name` | the project's name, shown above its files |
| `roots` | one or more folders, relative to the file; a root may sit outside the file's folder |
| `autana` | optional: the autana checkout whose tools (`build_pack.py`, `scene_edit.py`, `bake.py`) the project runs. Left out, Loupe's own (`third_party/autana`) |

Any other key is refused, and the message names it, as is a root or a checkout
that is no folder. File > Open Project... and the start panel's Open Project...
open one; the start panel lists the last 10 opened.

## The Project panel

The Project panel docks under the Outliner. It shows each root as a folder tree,
each file with its kind, read from its name alone:

| Kind | Files |
|---|---|
| scene | `.scene.toml` |
| import | `.import.toml` |
| source | `.obj`, `.glb`, `.gltf`, `.blend`: what an import reads |
| texture | `.png`, `.jpg`, `.textures.toml` |
| animation | `.anim.toml`, `.keys.toml` |
| probes | `.probes.toml` |
| pack | `.apak` |
| recording | `.framerec` |

Any other file is shown dimmed, without a kind. Files and folders whose names
start with a dot, such as `.git`, are left out of the panel and its watch.

![The Project panel filtered to the scene files but the stress ones](../shots/project-filtered.png)

The filter takes the Console's syntax over each file's path under its root:
`a,b` keeps files holding either, and `-a` drops those holding `a`. While it
filters, every folder holding a file it keeps is open.

The panel follows the disk: a file added, renamed or deleted under a root shows
in it at once, the system's own file events (ReadDirectoryChangesW on Windows,
inotify on Linux) heard on a thread of its own, and a burst of them applied
once the roots have been quiet for a tenth of a second. Each change scans the
roots again, so a root holding a whole drive's worth of files is slow to follow.

A click selects a file, and the Inspector shows it (below). The window has one
selection: an object picked in the Outliner or the viewport takes it from the
file, and a file picked takes it from the object. A double-click on a scene or a
pack opens it, the project staying open.

## The Inspector

There is one Inspector, and the selection picks what it shows: a file's name,
kind and path under its root (the whole path on hover), or an object's placement
([Edit a scene](Edit-a-Scene.md)).

An import (`.import.toml`) also shows its settings, read-only for now, as
autana's `launcher/tools/r3d/import_edit.py read` gives them:

- **Validity:** a green "valid" at the top, or in red the reason autana's
  import checks refuse the file, such as an unknown key. The rows still show
  when the file is refused.
- **Rows:** each table in the file's order under its name, one row per key, its
  value as the file writes it. An inline table, such as
  `simplify = { ... }`, is a table of its own (`geometry.simplify`), and each
  `[[variants]]` is one, `variants[0]` first. Only the keys the file sets show,
  not the defaults of those it leaves out. A value too long for the panel ends
  in an ellipsis. Hovering shows it whole, with its line in the file, and a click
  copies it.
- **Used by:** the scenes whose mesh or skinned renderers name the import, each
  a link that opens the scene.

A source (`.obj`, `.glb`, `.gltf`, `.blend`) shows the settings of the import
whose `[source].path` names it. When several do, an Import list picks one; when
none does, the Inspector says so.

| ![bistro.import.toml selected: its rows and the scene that uses it](../shots/import-settings.png) | ![bistro.obj selected: the settings of the import that names it](../shots/import-source.png) |
|---|---|
| bistro.import.toml: its last tables, and Used by | bistro.obj, its source: the same import, from the top |

Each selection reads the file once through the tool, about a quarter of a
second, and again after any change under the roots.

## Untitled projects

A file opened alone, from the start panel, Open... or the command line, opens
in an untitled project: its folder is the one root, and the project is named
after it. Its `loupe.project.toml` is kept in the settings folder, as
`projects/<id>/loupe.project.toml` (`%APPDATA%\autana\loupe` on Windows,
`~/.local/share/autana/loupe` on Linux), the id the folder's own, so a file
from the same folder opens the same project. Nothing is written beside the
file. A file under the open project's roots opens in that project.

File > Save Project As... writes `loupe.project.toml` in the folder picked,
whatever name was typed, its roots rewritten relative to the new file, and the
recent list keeps it there, by its name.
File > Close Project goes back to the start panel.

`--frame`, `--compare`, `-o` and `--video` render a scene file as before, and
open no project.
