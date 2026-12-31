# Menus

The window's menu bar, on the start panel and over a project alike. Before a
command closes a scene, Loupe [asks about unsaved changes](windows/Saving.md).

![The Window menu with Frame debugger beside Timeline and Curves](../shots/window-menu.png)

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
| Window > Timeline | | always | brings [Timeline](windows/Timeline.md) to the front |
| Window > Curves | | always | brings [Curves](windows/Curves.md) to the front |
| Window > Frame debugger | | always | opens the [Frame debugger](windows/Frame-Debugger.md) or brings it to the front |
| Window > Console | Ctrl+Shift+C | always; ticked while shown | shows or hides the [Console](windows/Console.md) |
| Window > Packages | Ctrl+Shift+P | always; ticked while shown | shows or hides [Packages](windows/Packages.md) |
| About | | always | opens [About](windows/About.md) |
| About (update ready) | | in place of About while an update is ready | opens About, where Restart to update puts it in |

Every key above also works with the menus closed ([Shortcuts](Shortcuts.md)).
