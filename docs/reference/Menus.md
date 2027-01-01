# Menus

The window's menu bar, on the start panel and over a project alike. Before a
command closes a scene, Loupe [asks about unsaved changes](windows/Saving.md).

![The Window menu, its panels under their headings, those on screen ticked](../shots/window-menu.png)

The Window menu lists every panel by topic. A panel on screen is ticked:
picking it brings it to the front. A closed one opens where the default layout
has it. A grey one is closed and has nothing to show now, and its tooltip says
what it needs. Every panel but the Viewport closes with the x on its tab.
The menu only shows a panel; Ctrl+Shift+C and Ctrl+Shift+P show and hide theirs.

| Item | Keys | Shown or enabled | Does |
|---|---|---|---|
| File > New Project... | | always | asks for a name and a folder, and makes a project there ([New project](windows/New-Project.md)) |
| File > Open... | | always | picks a `.scene.toml`, an `.apak`, a recording or a [source mesh](../editor/Open-a-Source.md) and opens it, in the open project when it lies under its roots, else in an untitled one ([Projects](../editor/Projects.md)) |
| File > Open Project... | | always | picks a `loupe.project.toml` and opens it |
| File > Save Project As... | | with a project | writes the project's `loupe.project.toml` into the folder picked, its roots rewritten relative to it |
| File > Close Project | | with a project or live board | ends any live view and returns to the [Start panel](windows/Start-Panel.md) |
| Edit > Undo | Ctrl+Z | shown with a project open; enabled with an edit to undo | undoes the last move, field change, key edit, or object added, copied, renamed or deleted; a scene's moves, fields and keys close with it, its object changes stay |
| Edit > Redo | Ctrl+Y, Ctrl+Shift+Z | as Undo, with an undone edit | does it again |
| Edit > Save | Ctrl+S | with a `.scene.toml` open and unsaved changes | writes the changes back to the `.scene.toml` and `.keys.toml` files ([Edit a scene](../editor/Edit-a-Scene.md)) |
| Window > Viewport | | with a project or a board | shows the [Viewport](windows/Viewport.md) |
| Window > Scene | | with a `.scene.toml` that draws a mesh | shows [Scene](windows/Scene.md) |
| Window > Outliner | | with a scene, a recording or a source mesh | shows the [Outliner](windows/Outliner.md) |
| Window > Inspector | | with a project | shows the [Inspector](windows/Inspector.md) |
| Window > Project | | with a project | shows the [Project](windows/Project.md) panel |
| Window > Timeline | | with a scene or a pack | shows the [Timeline](windows/Timeline.md) |
| Window > Curves | | with a scene that has a timeline of tracks, or while on screen | shows [Curves](windows/Curves.md) |
| Window > Frame debugger | | with a scene, a pack, a recording or a board | shows the [Frame debugger](windows/Frame-Debugger.md) |
| Window > Console | Ctrl+Shift+C | always | shows the [Console](windows/Console.md) |
| Window > Packages | Ctrl+Shift+P | always | shows [Packages](windows/Packages.md) |
| Window > Reset layout | | with a project or a board | puts every panel back where the default layout has it, and closes the others |
| About | | always | opens [About](windows/About.md) |
| About (update ready) | | in place of About while an update is ready | opens About, where Restart to update puts it in |

Every key above also works with the menus closed ([Shortcuts](Shortcuts.md)).

## Where panels start

The default layout is a grid of 3 by 3 cells, and each panel's home a rectangle
of them. The left is for finding things, the middle for the picture, the right
for the details of what is selected, and the bottom for what runs over time.
Panels with the same home are tabs.

Drag a panel by its tab to dock it elsewhere or to let it float. Panels stay as
you left them in the next project and at the next start, as do the window's
size and place ([Settings](Settings.md)). Those that open with a scene still do.
A window whose screen is gone opens where it first did.
