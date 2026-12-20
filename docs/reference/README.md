# Reference

Every part of Loupe a person meets: one page per window, and one table per kind
of thing. The task pages ([editor](../editor/README.md),
[render](../render/README.md), [board](../board/README.md)) say how to get
something done and link here for the details.

## Windows

| Page | The window |
|---|---|
| [Start panel](windows/Start-Panel.md) | what the window shows without a project: the demo project, recent projects and files |
| [New project](windows/New-Project.md) | a new project's name and folder |
| [Project files](windows/Project-Files.md) | a name for a new scene, a new folder or a rename, and a delete |
| [Rename object](windows/Rename-Object.md) | another name for an object of the scene |
| [Demo project](windows/Demo-Project.md) | where a copy of autana's demo scenes goes |
| [Viewport](windows/Viewport.md) | the frame, the handles on the selected object, a camera's path |
| [Scene](windows/Scene.md) | fly over the placed sources, select and frame objects |
| [Outliner](windows/Outliner.md) | the scene's objects by parent |
| [Inspector](windows/Inspector.md) | the selected object's placement and path, or the selected file |
| [Frame debugger](windows/Frame-Debugger.md) | Scenes, the debug view, the observer and the timeline |
| [Timeline](windows/Timeline.md) | a track-form director's tracks over time, scrubbing and Key here |
| [Curves](windows/Curves.md) | the picked track's curve, keys and tangents, and its speed match |
| [Console](windows/Console.md) | what Loupe and the programs it runs said |
| [Packages](windows/Packages.md) | the autana copies whose tools Loupe runs, and Refresh |
| [Project](windows/Project.md) | the project's files, by folder |
| [About](windows/About.md) | the build, and its updates |

## Tables

| Page | Lists |
|---|---|
| [Menus](Menus.md) | every menu bar item |
| [Shortcuts](Shortcuts.md) | every key and mouse gesture |
| [Asset kinds](Asset-Kinds.md) | every kind of file the Project panel names |
| [Boards](Boards.md) | the board list, a live view's lines, and a recording replayed |
| [Import settings](Import-Settings.md) | what the Inspector shows for a mesh import or its source |
| [Settings](Settings.md) | the settings folder's files, `settings.txt`, `loupe.project.toml` |
| [Command line](Command-Line.md) | every `loupe` flag |

The build's options are in [Build](../start/Build.md), and `loupe-storyboard`'s
flags and recipe steps in [Recipes](../development/Recipes.md).

A test, `manual_complete`, reads every window, menu item, control, key, mouse
gesture, asset kind, setting and flag from the source. It fails when one has
no page or row here, or when a row names one the source no longer has
([Tests](../development/Tests.md)).
