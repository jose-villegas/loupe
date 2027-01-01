# Inspector

The selection's details: an object's placement and a camera's path, or a file's
name, kind and path. It docks right of the Viewport.

![The Inspector on the capybara: its placement, and nothing unsaved](../../shots/inspector.png)

| Control | Does |
|---|---|
| position, rotation, scale | the object's placement, rotation in degrees; drag or Ctrl+click to type. Greyed for an object that may not move |
| t (s), eye, look_at | an open key of a camera's path: its time and its two points |
| Import | for a source picked in the Project panel that several imports name: which import's settings show |

| Part | Shows |
|---|---|
| name and components | the object's path in the scene, then each component with its [Outliner icon](Outliner.md) |
| Baked lighting: locked | a baked renderer, which may not move. Every object that may not move says why beneath |
| `run's timeline drives position` | the fields a director drives, by its name. They show its value at the shown time; one typed waits in the accent colour for [Key here](Timeline.md) |
| `tour's camera path drives position, rotation` | the camera's pose at the shown time. Change it with Path keys |
| Not taken | why the last edit was not: autana could not have opened the scene with it |
| Path | a camera on a `.keys.toml` path: one row per key with its time. A click opens the key as a panel with its fields and picks it; another closes it. Several stay open at once. The picked key is the bright one, which the Viewport's handle moves and - removes; changing a field of another open key picks that one. The eye and look_at choice says which point the handle moves. A path from a `.glb` clip is shown, not edited; a keys file that did not read says so |
| Path keys | the list's header, with the count; a click folds the list away, and back, for the next run too. At its foot, + adds a key on the curve at the shown frame's time, or after the last key from the path's end; - removes the picked key. A greyed one says why on hover |
| unsaved | `Unsaved changes (Ctrl+S saves)` or `No unsaved changes` |
| status | what the last save did, or the file it did not write and why |
| Saving | the scene is being saved; an edit made meanwhile stays unsaved |
| bake check | a list of the bakes the last save re-keys |

A file picked in the Project panel shows instead its icon, name and kind, its
path under its root (the whole path on hover), and for an import or a source
the [import settings](../Import-Settings.md).

An object of a source mesh shows its name, triangles, size and materials; with
none picked, the file's counts.

## Probe settings

Pick a `.probes.toml` in [Project](Project.md) to see its scene and the
settings for the next bake. Grey values in the editable fields are autana's defaults.
Clear a field to use its default again.

![Sponza's probe settings](../../shots/probes.png)

| Control | Does |
|---|---|
| Open scene | opens the scene beside the settings file so you can edit the values |
| value | hover a field for what it sets and the default it takes when cleared |
| Show probes | shows the baked light grid in the Viewport |
| Hide probes | returns to the view you left |

**spacing** requests a grid cell width in the source mesh's units. `automatic`
starts at 32 times the camera's near distance. The baker widens cells if needed
to cover the camera region, or the mesh bounds, in at most 1,024 cells.
**directions** sets how many directions each probe samples, and **spp** how
many independent light paths it traces per direction.
Press Enter to finish a change, Ctrl+Z to undo and Ctrl+S to save.

![A change to directions leaves the grid out of date](../../shots/probes-edited.png)

Saving keeps the file's comments. The picture still uses the old grid.
Bake the probes again in autana and reopen the scene to see the new grid.

![Sponza in the probes view](../../shots/probes-view.png)

See also: [Edit a scene](../../editor/Edit-a-Scene.md), [Camera paths](../../editor/Camera-Paths.md).
