# Start panel

What the window shows with no project open: at start without a file, and after
**File > Close Project** or the Frame debugger's **Scenes**.

![The start panel: New Project..., Open Project..., Open demo project and the recent projects, then Open... and the recent files](../../shots/start-panel.png)

| Control | Does |
|---|---|
| New Project... | asks for a name and a folder, makes a project there with an empty scene and opens it ([New project](New-Project.md)) |
| Open demo project | asks for a folder, copies autana's demo scenes there and opens them to edit ([Demo project](Demo-Project.md)) |
| Open Project... | picks a `loupe.project.toml` to open |
| Open... | picks a `.scene.toml` or `.apak` to open, in a project around its folder ([Projects](../../editor/Projects.md#untitled-projects)) |
| Open Packages | under a refusal for a checkout's pack formats: opens [Packages](Packages.md) on that checkout |
| List boards, List again | asks the board pool which boards are here and who holds each ([View a board](../../board/View-a-Board.md)) |
| View | shows that board live, in place of a scene; greyed while a command holds it |
| not here | the boards the pool saw here before, or that a lapsed lock names |

| List | Holds |
|---|---|
| Recent projects | the last 10 projects opened, by name |
| Recent files | the last 10 scenes and recordings opened, most recent first |

A click on a row opens it; hovering shows its file. A file that does not open
says why above the lists, in red, and hovering that shows more. The lists are kept in the settings folder
([Settings](../Settings.md)).

See also: [Open a scene](../../editor/Open-a-Scene.md), [Projects](../../editor/Projects.md), [View a board](../../board/View-a-Board.md), [Boards](../Boards.md).
