# Outliner

The open scene's objects, each under its parent. It docks left of the Viewport,
over the Project panel.

![The Outliner on the capybara scene, the capybara selected](../../shots/outliner.png)

Click a row to select the object, double-click to frame it in [Scene](Scene.md).
The arrow folds its children. Hover over an icon for its meaning or a shortened
name for the whole name.

Before the name, look for a Camera, Light, Mesh or Rig, in that
order. A folder takes their place if none applies. Other components go on
the right, with a stamp for a baked mesh. The [Inspector](Inspector.md)
shows the same icons beside the component names.

| Icon | Meaning | Component in the scene file |
|---|---|---|
| ![](../../icons/video.svg) | Camera | `camera` |
| ![](../../icons/sun.svg) | Light | `light` |
| ![](../../icons/box.svg) | Mesh | `mesh_renderer` |
| ![](../../icons/paw-print.svg) | Rig | `skinned_renderer` |
| ![](../../icons/folder.svg) | Group | None of the four above |
| ![](../../icons/clapperboard.svg) | Path for a camera path, Timeline otherwise | `director` |
| ![](../../icons/activity.svg) | Animation | `animator` |
| ![](../../icons/link.svg) | Follow | `position_constraint` |
| ![](../../icons/target.svg) | Aim | `aim_constraint` |
| ![](../../icons/rotate-cw.svg) | Hinge | `hinge` |
| ![](../../icons/component.svg) | Another component | Its name on hover |
| ![](../../icons/stamp.svg) | Baked | `bake = true` |

**Search** matches object names, component names and the words on the icons'
tooltips, ignoring case. As in [Project](Project.md), separate alternatives
with commas and start an exclusion with `-`. A matching child keeps its
parents in view. A row being renamed stays visible until the edit ends.

![Filtering the Outliner leaves the capybara in view](../../shots/outliner-filter.png)

| Control | Where | Does |
|---|---|---|
| Duplicate | an object's right-click menu | adds a copy right after it, with the same parent, its name numbered |
| Rename | the same | edits its name in its row, as F2 does for the selected object. Enter, or a click elsewhere, gives it, everywhere the scene names it; Escape leaves it as it was |
| Delete | the same | takes it out, with every object under it. One that a director, a track or a constraint names stays, as does a scene's last object, and the panel says why |
| Add Camera | the menu below the rows | adds a camera at the scene's origin |
| Add Light | the same | adds a directional light; greyed until a baked or skinned mesh is in the scene, as autana refuses a light no mesh reads |

Drag a mesh from the [Project](Project.md) panel onto the Outliner to add it: an
`.import.toml`, or a `.glb`, `.fbx` or `.obj`, which gets an import beside it
when it has none. Say who made the mesh in that import's `credit`. An `.obj`
needs its `.mtl` beside it, and faces that name a material.

An import with `[[variants]]` is drawn as its first. The demo project's
scenes take no more meshes: add them to a project of your own. An object with
`bake = true` is neither copied nor renamed, as its baked lighting goes by its name.

An object's name is letters, digits and `_`, at most 31, not starting with a
digit. One that another object has is refused, and the panel says why.
In a hand-edited scene without meshes, rows with missing or repeated names
stay visible. Give them unique names in the file before editing them here.

Each of these is written to the scene's file at once, after any moves not saved
yet, and the scene opens again. Undo takes it back, one change at a time; moves
saved this way are one change of their own. While a camera path or a timeline has
changes not saved, Undo of one of these waits until you save them, and during
a save until it is done; the panel says so. A file edited in another program
since is left as it is, and the panel says so.

The selection is the window's one selection: an object picked here or in the
Viewport takes it from a file picked in the Project panel, and Escape clears
it. A pack (`.apak`) opens without the editor, so the Outliner says why it is
empty.

For a source mesh it lists the file's objects, in the file's order.

See also: [Edit a scene](../../editor/Edit-a-Scene.md), autana's
[scene files](../../../third_party/autana/docs/render/scene/Scene-Files.md) for the kinds.
