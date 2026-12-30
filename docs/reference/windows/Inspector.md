# Inspector

The selection's details: an object's placement and a camera's path, or a file's
name, kind and path. It docks right of the Viewport.

![The Inspector on the capybara: its placement, and nothing unsaved](../../shots/inspector.png)

| Control | Does |
|---|---|
| position, rotation, scale | the object's placement, rotation in degrees; drag or Ctrl+click to type. Greyed for an object that may not move |
| t (s), eye, look_at | the picked key of a camera's path: its time and its two points |
| Add key at … s | adds a key on the curve at the shown frame's time |
| Delete key | removes the picked key; greyed, with the reason on hover, with no key picked, for the first key, or on a two-key path |
| Import | for a source picked in the Project panel that several imports name: which import's settings show |

| Part | Shows |
|---|---|
| name and components | the object's path in the scene, then each component with its [Outliner icon](Outliner.md) |
| Baked lighting: locked | a baked renderer, which may not move. Every object that may not move says why beneath |
| Path | a camera on a `.keys.toml` path: one row per key, `key 3: t = 12.000 s`; a click picks it. The eye and look_at choice says which point the Viewport's handle moves. A path from a `.glb` clip is shown, not edited; a keys file that did not read says so |
| unsaved | `Unsaved changes (Ctrl+S saves)` or `No unsaved changes` |
| status | what the last save did, or the file it did not write and why |
| Saving | the scene is being saved; an edit made meanwhile stays unsaved |
| bake check | the bakes the last save re-keys |

A file picked in the Project panel shows instead its icon, name and kind, its
path under its root (the whole path on hover), and for an import or a source
the [import settings](../Import-Settings.md).

An object of a source mesh shows its name, triangles, size and materials; with
none picked, the file's counts.

See also: [Edit a scene](../../editor/Edit-a-Scene.md), [Camera paths](../../editor/Camera-Paths.md).
