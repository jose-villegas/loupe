# Outliner

The open scene's objects, each under its parent. It docks left of the Viewport,
over the Project panel.

![The Outliner on the capybara scene, the capybara selected](../../shots/outliner.png)

| Row | Shows |
|---|---|
| name | a click selects the object, a double-click frames it in [Scene](Scene.md), the arrow folds its children |
| kind | after the name, dimmed: its components as autana's `scene_edit.py read` names them, and `baked` for a baked renderer |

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
needs its `.mtl` beside it, and faces that name a material. The import runs on
[Python](../../start/Download.md) with `numpy`, `scipy` and `pillow`.

An import with `[[variants]]` is drawn as its first. The demo project draws only
the meshes it came with: add your own to a project of your own. An object with
`bake = true` is neither copied nor renamed, as its baked lighting goes by its name.

An object's name is letters, digits and `_`, at most 31, not starting with a
digit. One that another object has is refused, and the panel says why.

Each of these is written to the scene's file at once, after any moves not saved
yet, and the scene opens again. Undo takes it back, one change at a time; moves
saved this way are one change of their own. While a camera path or a timeline has
changes not saved, Undo of one of these waits until you save them. A file edited in another program
since is left as it is, and the panel says so.

The selection is the window's one selection: an object picked here or in the
Viewport takes it from a file picked in the Project panel, and Escape clears
it. A pack (`.apak`) opens without the editor, so the Outliner says why it is
empty.

For a source mesh it lists the file's objects, in the file's order.

See also: [Edit a scene](../../editor/Edit-a-Scene.md), autana's
[scene files](../../../third_party/autana/docs/render/scene/Scene-Files.md) for the kinds.
