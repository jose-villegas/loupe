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
| W, S | the observer, Free view or a source mesh | forward, back |
| A, D | the observer, Free view or a source mesh | left, right |
| Q, E | the observer, Free view or a source mesh | down, up |
| K | the [Timeline](windows/Timeline.md) focused | Key here: keys the picked track at the shown time |

While the observer or Free view flies, W and E fly rather than pick a handle.

| Mouse | Where | Does |
|---|---|---|
| click | the frame | selects the nearest object, or a path's key; on a source mesh, the object under the pointer |
| right drag | the frame, flying | looks round |
| wheel | the frame, flying | scales the speed, which starts at crossing the scene's box in 20 seconds |
| double-click | a scene, pack or source mesh in the [Project](windows/Project.md) panel | opens it |
| right click | a [Console](windows/Console.md) line | Copy line |

The handles and fields take the gestures their widgets are built with:

| Gesture | Where | Does |
|---|---|---|
| drag a handle | the frame | moves, turns or scales; one undo step |
| Ctrl+click | a number field | types a value |
