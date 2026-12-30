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
| W, E, R | the [Viewport](windows/Viewport.md)'s handles | Move, Rotate, Scale |
| W, S | the observer, Free view, a source mesh, or holding right mouse in Scene | forward, back; in Scene hold Shift for five times the speed |
| A, D | the same | left, right |
| Q, E | the same | down, up |
| F | over Scene with the right button released | frame the selected object |
| K | the [Timeline](windows/Timeline.md) focused | Key here: keys the picked track at the shown time |

While the observer or Free view flies, W and E fly rather than pick a handle.

| Mouse | Where | Does |
|---|---|---|
| click | the frame | selects the nearest object, or a path's key; on a source mesh, the object under the pointer |
| right drag | the frame, flying | looks round |
| wheel | the observer, Free view or a source mesh | scales the speed, which starts at crossing the scene's box in 20 seconds |
| wheel | Scene | zoom, or adjust speed while holding the right button |
| middle drag | Scene | pan |
| drag | Scene | hold Alt and drag with the left button to orbit or the right button to zoom |
| double-click | a scene, pack or source mesh in the [Project](windows/Project.md) panel | opens it |
| right click | a [Console](windows/Console.md) line | Copy line |

The handles and fields take the gestures their widgets are built with:

| Gesture | Where | Does |
|---|---|---|
| drag a handle | the frame | moves, turns or scales; one undo step |
| Ctrl+click | a number field | types a value |
