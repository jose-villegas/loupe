# Start panel

What the window shows with no project open: at start without a file, and after
**File > Close Project** or the Frame debugger's **Scenes**.

![The start panel: Open..., Open Project... and the scene lists](../../shots/start-panel.png)

| Control | Does |
|---|---|
| Open... | picks a `.scene.toml` or `.apak` (`.apak` only in a build without the pack tool) to open, in a project around its folder ([Projects](../../editor/Projects.md#untitled-projects)) |
| Open Project... | picks a `loupe.project.toml` to open |

| List | Holds |
|---|---|
| Samples | the packs in `scenes/` beside `loupe` on Windows, `../share/loupe/scenes/` on Linux |
| Recent | the last 10 scenes opened, most recent first |
| Recent projects | the last 10 projects opened, by name |

A click on a row opens it; hovering shows its file. A file that does not open
says why above the lists. The lists are kept in the settings folder
([Settings](../Settings.md)).

See also: [Open a scene](../../editor/Open-a-Scene.md), [Projects](../../editor/Projects.md).
