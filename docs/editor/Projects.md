# Projects

The window always works in a project: the folders of assets it lists in the
[Project](../reference/windows/Project.md) panel, named by a
`loupe.project.toml` anywhere on disk.

```bash
build/default/loupe path/to/loupe.project.toml
```

It opens with the scene you last had open in it
([As you left it](Open-a-Scene.md#as-you-left-it)).

![The demo project with Sponza open: the Project panel under the Outliner, the
tour selected](../shots/project.png)

## The demo project

Loupe comes with **Sponza**, **Bistro** and **Capybara in Sponza**. On the start
panel, **Open demo project** copies them to a folder you pick
([Demo project](../reference/windows/Demo-Project.md)) and opens that as a
project. It names no `autana`, so Loupe's own tools build it.

Choose a scene in the Viewport. In **Capybara in Sponza** two capybaras
run down the atrium, a camera following the big one along a path.
[Try Timeline and Curves](Timeline.md) to change the run. In the Project panel
it is `capybara_sponza/sponza.scene.toml`;
the atrium by itself is `sponza/sponza.scene.toml`.

| Doing | Takes |
|---|---|
| opening and playing a demo nobody edited | a moment: Loupe ships its pack ready-made |
| picking and editing its objects | a moment |
| saving an edit, or opening a demo after one | for the large scenes up to about a minute to build the pack again; the first time, Loupe also downloads the scene's bakes |

What can be changed depends on the object. Bistro's street is baked, so it
stays where it is, but its camera's path can be edited; the capybara can be
moved. The [Inspector](../reference/windows/Inspector.md) says why an object
is locked.

![Bistro open in the demo project, its street locked in the Inspector](../shots/demo-bistro.png)

A newer Loupe can carry newer demos. When it opens a copy made by an older one:

| The copy | Becomes |
|---|---|
| not edited | this Loupe's demos, in the same folder |
| edited, or with files added or removed | left as it is. The Viewport names the edited files, and **Open a fresh copy** puts the new demos beside it |
| in use by another program | left as it is, with the reason and the same button |

Loupe tells an edit by each file's content, against the list in the copy's
`.loupe-demos`. Opening, playing and closing a demo changes none of its files.

## Make a project

**New Project...**, on the start panel and in the File menu, asks for a name and
a folder and makes the project there, with an empty scene in it
([New project](../reference/windows/New-Project.md)). Drop assets on the window, or
put them in its folder: the Project panel lists them and imports the meshes
([What comes in is imported](../reference/windows/Project.md#what-comes-in-is-imported)).
A right-click there makes scenes and folders, and renames and deletes them.

For assets kept elsewhere, write the
`loupe.project.toml` beside or above the assets; its keys are in
[Settings](../reference/Settings.md#loupeprojecttoml):

```toml
name = "autana demos"
# Folders holding the project's assets, relative to this file.
roots = ["../autana/launcher/demo"]
```

Which autana builds, bakes and draws the project is not in the file: it is the
bundled one until you choose another in
[Packages](../reference/windows/Packages.md#which-autana-a-project-uses).

Open it with **File > Open Project...**, the start panel's **Open Project...**,
or on the command line.

## Find and open a file

The Project panel shows each root as a folder tree, each file with its
[kind](../reference/Asset-Kinds.md)'s icon. Type in its filter to narrow it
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
whatever name was typed, its roots rewritten relative to the new file;
your choice of autana goes with it.
**File > Close Project** goes back to the start panel.

`--frame`, `--compare`, `-o` and `--video` render a scene file and open no
project ([Command line](../reference/Command-Line.md)).
