# Shortcuts

Every key Loupe binds; the bindings are fixed. While a text field, such as a
filter or a typed value, has the keys, Escape, Ctrl+Shift+C, Ctrl+Z, Ctrl+Y,
Ctrl+Shift+Z and the letters do nothing; Ctrl+S is read whatever has it.

| Keys | Where | Does |
|---|---|---|
| Ctrl+Z | a project open | undo |
| Ctrl+Y, Ctrl+Shift+Z | a project open | redo |
| Ctrl+S | a `.scene.toml` open | save |
| Ctrl+Shift+C | anywhere | shows or hides the [Console](windows/Console.md) |
| Ctrl+Shift+P | anywhere | shows or hides [Packages](windows/Packages.md) |
| Escape | a project open | clears the selection: the object, the picked key, or the file |
| W, E, R | the [Viewport](windows/Viewport.md)'s handles | Move, Rotate, Scale |
| W, S | the observer, Free view, or holding right mouse in Scene or a source mesh | forward, back; hold Shift for five times the speed in Scene or a source mesh |
| A, D | the same | left, right |
| Q, E | the same | down, up |
| F | over Scene or a source mesh | frame the selected object |
| K | the [Timeline](windows/Timeline.md) focused | Key here: keys the picked track at the shown time |

While the observer or Free view flies, W and E fly rather than pick a handle.

| Mouse | Where | Does |
|---|---|---|
| click | the frame | selects the nearest object, or a path's key; on a source mesh, the object under the pointer |
| right drag | the frame, flying | looks round |
| wheel | the observer or Free view | scales the speed, which starts at crossing the scene's box in 20 seconds |
| wheel | Scene or a source mesh | zoom, or adjust speed while holding the right button |
| middle drag | Scene or a source mesh | pan |
| drag | Scene or a source mesh | hold Alt and drag with the left button to orbit or the right button to zoom |
| double-click | a scene, pack or source mesh in the [Project](windows/Project.md) panel | opens it |
| right click | a [Console](windows/Console.md) line | Copy line |

The handles and fields take the gestures their widgets are built with:

| Gesture | Where | Does |
|---|---|---|
| drag a handle | the frame | moves, turns or scales; one undo step |
| Ctrl+click | a number field | types a value |
