# Projects

The window always works in a project: the folders of assets it lists in the
[Project](../reference/windows/Project.md) panel, named by a
`loupe.project.toml` anywhere on disk.

```bash
build/default/loupe path/to/loupe.project.toml
```

![The demo project with Sponza open: the Project panel under the Outliner, the
tour selected](../shots/project.png)

## Make a project

Write a `loupe.project.toml` beside or above the assets; its keys are in
[Settings](../reference/Settings.md#loupeprojecttoml):

```toml
name = "autana demos"
# Folders holding the project's assets, relative to this file.
roots = ["../autana/launcher/demo"]
# The autana checkout whose tools build, bake and edit the project, relative to this file.
autana = "../autana"
```

Open it with **File > Open Project...**, the start panel's **Open Project...**,
or on the command line.

## Find and open a file

The Project panel shows each root as a folder tree, each file with its
[kind](../reference/Asset-Kinds.md). Type in its filter to narrow it
([Project](../reference/windows/Project.md)).

![The Project panel filtered to the scene files but the stress ones](../shots/project-filtered.png)

A click selects a file and the [Inspector](../reference/windows/Inspector.md)
shows it; for a mesh import or its source, that is its
[import settings](../reference/Import-Settings.md). A double-click on a scene, a
pack or a recording opens it, the project staying open.

The panel follows the disk; a root holding a whole drive is slow to follow.

## Untitled projects

A file opened alone, from the start panel, Open... or the command line, opens
in an untitled project: its folder is the one root, and the project is named
after it. Its `loupe.project.toml` is kept in the
[settings folder](../reference/Settings.md), under `projects/<id>/`, the id the
folder's own however its path is spelled (on Windows, in any case).

So a file from the same folder opens the same project. Nothing is written beside
the file. A file under the open project's roots opens in that project.

**File > Save Project As...** writes `loupe.project.toml` in the folder picked,
whatever name was typed, its roots rewritten relative to the new file.
**File > Close Project** goes back to the start panel.

`--frame`, `--compare`, `-o` and `--video` render a scene file and open no
project ([Command line](../reference/Command-Line.md)).
