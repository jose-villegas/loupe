# Viewport

The engine's frame at the largest whole zoom that fits, and over it the handles
on the selected object, a cube showing which way the camera looks, and a
selected camera's path. It docks in the middle of a project's window. For a source mesh
it shows Loupe's own picture of it instead ([Open a source mesh](../../editor/Open-a-Source.md)).

![The Viewport on the capybara scene: the move handles on the capybara](../../shots/viewport.png)

| Control | Does |
|---|---|
| Move (W), Rotate (E), Scale (R) | which handles the selected object shows |
| Local axes | the handles along the object's own axes; off, the world's |
| Free view | flies the active camera by hand, so a path can be seen from outside |
| Scene | opens [Scene](Scene.md) to fly over the placed source meshes with an independent camera |
| Compare | asks what to show beside the scene, through the same camera ([Compare a scene with its source](../../editor/Compare-with-Source.md)) |
| Compare with source | the source files the scene's imports name |
| Compare with... | another version of one, such as the author's original, placed by the objects both name |
| Stop comparing | the scene alone again |
| path | the scrub bar over a selected camera's path: the frame at the time picked |
| Open Packages | under a refusal for a checkout's pack formats: opens [Packages](Packages.md) on that checkout |
| Use bundled | beside Open Packages, when the open project names a checkout: removes `autana` from its `loupe.project.toml`, one undo step, and opens the scene again on the autana bundled with Loupe |
| Open demo project | under a refusal for a scene's own files, such as one from another version of autana: asks for a folder and opens this Loupe's demos there ([Demo project](Demo-Project.md)) |
| Open a fresh copy | the same in a demo project, and where one was edited or could not be refreshed: puts this Loupe's demos beside it |
| Cancel | while a scene's pack builds, or a source mesh is read: ends it, and nothing opens |
| Up | over a source mesh: the axis of the file that points up, kept for that file |
| Locate textures... | over a source mesh, while images are missing: picks the folder they are in, and reads the file again |

The handles, Free view and Compare show only for a `.scene.toml`, and not while the
Frame debugger's observer is on. A drag of a handle is one undo step.

| On the frame | Does |
|---|---|
| click | selects the object whose origin lies nearest, or a path's key near the click; on a source mesh, the object under the pointer |
| drag a handle | moves, turns or scales the object, or a key's eye or look_at |

The keys that fly the observer and Free view are in [Shortcuts](../Shortcuts.md).

See also: [Edit a scene](../../editor/Edit-a-Scene.md), [Camera paths](../../editor/Camera-Paths.md).
