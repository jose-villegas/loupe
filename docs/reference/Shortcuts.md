# Shortcuts

Every key Loupe binds; the bindings are fixed. While a text field, such as a
filter or a typed value, has the keys, Escape leaves the field. Ctrl+Shift+C,
Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z and the letters do nothing outside it; Ctrl+S
is read whatever has the keys.

| Keys | Where | Does |
|---|---|---|
| Ctrl+Z | a project open | undo |
| Ctrl+Y, Ctrl+Shift+Z | a project open | redo |
| Ctrl+S | a `.scene.toml` open | save |
| Enter | [Saving](windows/Saving.md) asks about changes | save and continue |
| Escape | a dialog | dismiss it like ×; while typing, leave the field first |
| Ctrl+Shift+C | anywhere | shows or hides the [Console](windows/Console.md) |
| Ctrl+Shift+P | anywhere | shows or hides [Packages](windows/Packages.md) |
| Escape | a project open | clears the selection: the object, the picked key, or the file |
| F2 | the [Outliner](windows/Outliner.md) or the [Project](windows/Project.md) panel focused | edits the selected object's or file's name |
| Tab | a name being edited in its row | gives it, as Enter or a click elsewhere does |
| Q, W, E, R | a scene open, right button up | Look, Move, Rotate, Scale in the [Viewport](windows/Viewport.md) |
| W, S | hold the right button over a scene, pack, source mesh, Scene or the observer | forward, back; hold Shift for five times the speed |
| A, D | the same | left, right |
| Q, E | the same | down, up |
| F | over the picture with the right button up | frame the selection, or the whole scene or mesh when nothing is selected |
| K | the [Timeline](windows/Timeline.md) focused | Key here: keys the picked track at the shown time |
| K | the [Viewport](windows/Viewport.md), or the Timeline's camera rows, focused | keys the view on screen into the selected camera's path |

| Mouse | Where | Does |
|---|---|---|
| click | the frame | selects the object whose icon is under the pointer, else the nearest, or a path's key; on a source mesh, the object under the pointer |
| right drag | the picture, including either side of Compare | look round |
| wheel | the picture | zoom, or adjust flight speed while holding the right button |
| middle drag | the picture | pan |
| drag | the picture | hold Alt and drag with the left button to orbit or the right button to zoom |
| drag, release | Look in the Viewport | drag to pan; release without dragging to pick |
| double-click | a scene, pack or source mesh in the [Project](windows/Project.md) panel | opens it |
| right click | a [Console](windows/Console.md) line | Copy line |

The handles and fields take the gestures their widgets are built with:

| Gesture | Where | Does |
|---|---|---|
| drag a handle | the frame | moves, turns or scales; one undo step |
| Ctrl+click | a number field | types a value |
