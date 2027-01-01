# Edit a scene

A `.scene.toml` opens as docked panels: the
[Outliner](../reference/windows/Outliner.md) and [Project](../reference/windows/Project.md)
on the left, the [Viewport](../reference/windows/Viewport.md) in the middle, the
[Inspector](../reference/windows/Inspector.md) on the right, and
[Timeline](../reference/windows/Timeline.md) below.

![Loupe editing the capybara scene: the Outliner, the Viewport with the
capybara's move handles, the Inspector and Timeline](../shots/editor.png)

## Move an object

1. Select it: a click on its name in the Outliner, or on the frame (its icon,
   or the object whose origin lies nearest the click).
2. Pick the handles: W moves, E rotates, R scales; **Local axes** turns them to
   the object's own axes.
3. Drag a handle, or a field in the Inspector. Each drag is one step of
   **Edit > Undo** (Ctrl+Z; Ctrl+Y or Ctrl+Shift+Z redoes).

Every key is in [Shortcuts](../reference/Shortcuts.md).

The undo stack is the project's. Closing a scene drops its moves, fields and
keys, saved or not. It keeps the [Outliner](../reference/windows/Outliner.md)'s
changes to objects: undoing one opens the scene it was made in. Which autana
the project uses is a [setting](../reference/windows/Packages.md), not an edit.

The frame shows the object where it is now on every frame sought or played;
each move of a drag draws one engine frame, from a checkpoint held just before
the shown frame.

```mermaid
flowchart LR
  H["Viewport handles"] --> U["the project's undo stack"]
  I["Inspector fields"] --> U
  P["Packages: Use for this project"] --> U
  U --> PF["loupe.project.toml: its autana"]
  U --> D["the scene and its paths as read,<br/>with the edits"]
  D -- "every frame" --> F["the shown frame:<br/>the object where it is now,<br/>an edited path's camera on it"]
  D -- "Ctrl+S" --> S["scene_edit.py set:<br/>the changed values only"]
  D -- "Ctrl+S" --> K["scene_edit.py set-keys:<br/>a changed path's keys"]
  S --> T[".scene.toml"]
  K --> KT[".keys.toml"]
  T --> B["bake.py list --missing:<br/>the bakes the save re-keys"]
  KT --> B
```

## What may move

An unbaked object, such as a skinned renderer or a camera without a path,
can be placed with its fields and handles. Baked renderers and lights are
locked because moving them changes the lighting the bake traces. The
Inspector gives the reason beneath the object's name.

![The baked meadow selected: the Inspector shows it locked](../shots/editor-baked.png)

Where a [timeline](Timeline.md) drives a field, the field and the picture show
the timeline's value at the shown time. The Inspector names the director and
the fields, and that field's handle is grey. A value typed there is no edit of
the scene: it waits, in the accent colour, for [Key here](Timeline.md), and is
dropped when the time moves or another object is selected. The other fields
edit as usual.

A [camera path](Camera-Paths.md) drives position and rotation. The Inspector
shows the camera's pose at the shown time, and both fields and their handles
are grey. To move or turn it, edit its **Path keys**.

An edit that autana could not open again is not taken, and the Inspector says
why: a scale of 0 or less, an uneven scale on a parent that draws, or one that
would shear a turned child.

## Save

**Edit > Save** (Ctrl+S) writes the moved values into the `.scene.toml` with that tool,
which keeps the file's comments and layout and changes only those values. Then
`third_party/autana/launcher/tools/bake/bake.py list --missing` names the bakes
the saved scene re-keys, in the Inspector; moving an unbaked object such as a
skinned renderer or a camera re-keys none. A save the tool refuses leaves the file as it was
and the change unsaved, and the Inspector names the file and says why; files
written before it stay written.

The save runs in the background, a bar in the Inspector and the Timeline after
half a second, and you can go on editing. What you change meanwhile stays
unsaved. Ctrl+S during a save asks for one more after it, with the newest
values, however often you press it; it does not run if the first one fails.
Closing the scene waits for the save, then [asks about any changes still
unsaved](../reference/windows/Saving.md).

A pack (`.apak`) has no
scene file, so it opens without the editor, and so does a scene whose pack tool
misses a program ([Render a scene](../render/Render-a-Scene.md)); the Inspector
names it.
