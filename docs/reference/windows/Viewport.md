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
| Textures | shows the pack's textures on every renderer that has them, on by default and kept for this scene. Cutout masks, and pictures that stand in for geometry, stay on. The switch appears only for scenes with textures while the observer is off |
| Copy Shot | copies the rendered PNG with camera metadata in Free view or Scene |
| Copy Pose | copies the last successful shot's replay text |
| Scene | opens [Scene](Scene.md) to fly over the placed source meshes with an independent camera |
| Compare | asks what to show beside the scene, through the same camera ([Compare a scene with its source](../../editor/Compare-with-Source.md)) |
| Compare with source | the source files the scene's imports name |
| Path trace | traces lighting in Compare or Scene while moving on supported GPUs and refines a still view even during playback |
| Compare with... | another version of one, such as the author's original, placed by the objects both name |
| Stop comparing | the scene alone again |
| path | the scrub bar over a selected camera's path: the frame at the time picked |
| Open Packages | under a refusal for a checkout's pack formats: opens [Packages](Packages.md) on that checkout |
| Use bundled | beside Open Packages, when the open project runs another autana: puts it back on the one bundled with Loupe and opens the scene again |
| Fetch..., Trust and use it, Use it, Use bundled | under the question which autana the project uses, before any scene opens ([Packages](Packages.md#which-autana-a-project-uses)) |
| Also remove this line from loupe.project.toml | with either answer, takes the `autana` line out of the project's file |
| Open demo project | under a refusal for a scene's own files, such as one from another version of autana: asks for a folder and opens this Loupe's demos there ([Demo project](Demo-Project.md)) |
| Open a fresh copy | the same in a demo project, and where one was edited or could not be refreshed: puts this Loupe's demos beside it |
| Cancel | while a scene's pack builds and its files are read, or a source is read, alone or for Compare: ends it, and nothing opens; while a [demo's source is fetched](../../editor/Compare-with-Source.md): ends that, until Compare or Scene asks for it |
| Up | over a source mesh: the axis of the file that points up, kept for that file |
| Locate textures... | over a source mesh, while images are missing: picks the folder they are in, and reads the file again |

The handles, Free view, Scene and Compare show only for a `.scene.toml` while
the Frame debugger's observer is off. A drag of a handle is one undo step.

What did not open is said in red, the reason first, such as `Not found: Python
3.12 or newer (atrium.scene.toml)`; hovering it shows the full path and what to do.

If a texture cannot open, the scene stays plain and the [Console](Console.md)
says why. Reopen the scene to try the textures again.

| On the frame | Does |
|---|---|
| click | selects the object whose origin lies nearest, or a path's key near the click; on a source mesh, the object under the pointer |
| drag a handle | moves, turns or scales the object, or a key's eye or look_at |

The keys that fly the observer and Free view are in [Shortcuts](../Shortcuts.md).

## Copy Shot

In Free view or Scene, **Copy Shot** puts the rendered picture on the clipboard
as `image/png` (registered `PNG` on Windows), without the window controls.
Paste it first. Some apps accept only bitmaps or re-encode pasted images,
including chat uploads. If the metadata disappears, **Copy Pose** replaces the
clipboard with the last successful shot's pose, even after you move.
Shifted lenses, roll, vertical views and second views cannot be replayed.

For a Bistro shot rendered at 224×184, paste **Copy Pose** into `pose.txt` or extract it
from the original PNG with Pillow. With the matching pack available:

```sh
python -c 'from PIL import Image; print(Image.open("shot.png").info["AutanaPose"], end="")' > pose.txt
scene_viewer_render --scene bistro --quarter 1 --size 184x224 --camera-poses - -o replay.bmp < pose.txt
```

Skip the first command if you pasted the text.
The separate `Loupe` JSON gives the scene, pack, view, time and quarter.
Its `versions` field gives Loupe's commit and channel, the autana renderer
and tools commits and any local changes known at build time. The pack's
source and first 16 SHA-256 digits distinguish bakes of the same scene.
**Copy Pose** adds `versions` as a fourth line that the viewer ignores.
The pose uses the upright `render_size` before upscaling. The clipboard keeps
the full `png_size` (448×368 in this example).
For upright `size W H`, use `--quarter 0 --size WxH` or `--quarter 1 --size HxW`.
The default host allows at most 368×448 **before** rotation. For larger Scene
shots use a build that fits, or scale both dimensions by the same factor to
whole pixels in a copy of the `size` line and the corresponding `--size`.
Keep lens and pose unchanged. Replay matches the viewpoint; Scene's source
materials, selection and live edits can look different from the pack.

See also: [Edit a scene](../../editor/Edit-a-Scene.md), [Camera paths](../../editor/Camera-Paths.md).
