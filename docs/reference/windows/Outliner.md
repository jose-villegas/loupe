# Outliner

The open scene's objects, each under its parent. It docks left of the Viewport,
over the Project panel.

![The Outliner on the capybara scene, the capybara selected](../../shots/outliner.png)

| Row | Shows |
|---|---|
| name | a click selects the object, a double-click frames it in [Scene](Scene.md), the arrow folds its children |
| kind | after the name, dimmed: its components as autana's `scene_edit.py read` names them, and `baked` for a baked renderer |

The selection is the window's one selection: an object picked here or in the
Viewport takes it from a file picked in the Project panel, and Escape clears
it. A pack (`.apak`) opens without the editor, so the Outliner says why it is
empty.

For a source mesh it lists the file's objects, in the file's order.

See also: [Edit a scene](../../editor/Edit-a-Scene.md), autana's
[scene files](../../../third_party/autana/docs/render/scene/Scene-Files.md) for the kinds.
