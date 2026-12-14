# Start panel

What the window shows with no project open: at start without a file, and after
**File > Close Project** or the Frame debugger's **Scenes**.

![The start panel: Open..., Open Project... and the scene lists](../../shots/start-panel.png)

| Control | Does |
|---|---|
| Open... | picks a `.scene.toml` or `.apak` to open, in a project around its folder ([Projects](../../editor/Projects.md#untitled-projects)) |
| Open Project... | picks a `loupe.project.toml` to open |
| Open Packages | under a refusal for a checkout's pack formats: opens [Packages](Packages.md) on that checkout |
| Use bundled | beside Open Packages, when the open project names a checkout: removes `autana` from its `loupe.project.toml`, one undo step, and opens the scene again on the autana bundled with Loupe |
| List boards, List again | asks the board pool which boards are here and who holds each ([View a board](../../board/View-a-Board.md)) |
| View | shows that board live, in place of a scene; greyed while a command holds it |
| not here | the boards the pool saw here before, or that a lapsed lock names |

| List | Holds |
|---|---|
| Samples | the packs in `scenes/` beside `loupe` on Windows, `../share/loupe/scenes/` on Linux |
| Recent | the last 10 scenes and recordings opened, most recent first |
| Recent projects | the last 10 projects opened, by name |

A click on a row opens it; hovering shows its file. A file that does not open
says why above the lists. The lists are kept in the settings folder
([Settings](../Settings.md)).

See also: [Open a scene](../../editor/Open-a-Scene.md), [Projects](../../editor/Projects.md), [View a board](../../board/View-a-Board.md), [Boards](../Boards.md).
