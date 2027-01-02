# Viewport

The engine's frame at the largest whole zoom that fits, and over it the handles
on the selected object, a cube showing which way the camera looks, and a
selected camera's path. It docks in the middle of a project's window. For a source mesh
it shows Loupe's own picture of it instead ([Open a source mesh](../../editor/Open-a-Source.md)).

![The Viewport on the capybara scene: the move handles on the capybara](../../shots/viewport.png)

| Control | Does |
|---|---|
| Look (Q) | hides the handles; drag with the left button to pan |
| Move (W), Rotate (E), Scale (R) | which handles the selected object shows |
| Local axes | the globe switches between the object's axes and the world's. It lights up for world axes |
| Camera | follows the named camera. Move away to watch from outside; click its name to return at the current time |
| Cameras | the arrow beside the name lists the scene or pack's cameras and marks the one in use. Pick one to follow it. The arrow appears when there is a choice |
| Key this view | the Key button, or K, with a camera selected: puts the view on screen into its path at the time shown ([Camera paths](../../editor/Camera-Paths.md)). Greyed, with the reason on hover, for a camera with no path, a path from a `.glb`, or a view straight up or down |
| Debug view | draws the same frame again under a view from the loaded autana. Picking another view turns the observer off |
| observer | beside a view with a second camera, such as `cull`: pause and fly around the held frame |
| Marks | shows an icon for each camera, light and group over the picture, on by default and kept for this scene ([Marks](#marks)) |
| Show origin | adds the world's X, Y and Z axes, off by default and kept for this scene |
| Textures | shows the pack's textures on every renderer that has them, on by default and kept for this scene. Cutout masks, and pictures that stand in for geometry, stay on. The switch appears only for scenes with textures while the observer is off |
| Copy Shot | copies the rendered PNG with camera metadata |
| Copy Pose | copies the last successful shot's replay text |
| Scene | opens [Scene](Scene.md) to fly over the placed source meshes with an independent camera |
| Compare | asks what to show beside the scene, through the same camera ([Compare a scene with its source](../../editor/Compare-with-Source.md)) |
| Compare with source | the source files the scene's imports name |
| Path trace | traces lighting in Compare or Scene while moving on supported GPUs and refines a still view even during playback |
| Compare with... | another version of one, such as the author's original, placed by the objects both name |
| Stop comparing | the scene alone again |
| Open Packages | under a refusal for a checkout's pack formats: opens [Packages](Packages.md) on that checkout |
| Use bundled | beside Open Packages, when the open project runs another autana: puts it back on the one bundled with Loupe and opens the scene again |
| Fetch..., Trust and use it, Use it, Use bundled | under the question which autana the project uses, before any scene opens ([Packages](Packages.md#which-autana-a-project-uses)) |
| Also remove this line from loupe.project.toml | with either answer, takes the `autana` line out of the project's file |
| Open demo project | under a refusal for a scene's own files, such as one from another version of autana: asks for a folder and opens this Loupe's demos there ([Demo project](Demo-Project.md)) |
| Open a fresh copy | the same in a demo project, and where one was edited or could not be refreshed: puts this Loupe's demos beside it |
| Cancel | during a seek, stops on the frame reached. During a scene build or file read, stops the open. During a [demo source download](../../editor/Compare-with-Source.md), stops it until Compare or Scene asks again |
| Up | over a source mesh: the axis of the file that points up, kept for that file |
| Locate textures... | over a source mesh, while images are missing: picks the folder they are in, and reads the file again |

Hold the right button over the picture and use **W/A/S/D** to fly, **Q/E** to
descend or climb. Play leaves the camera button as it is.
Changing tools or debug views also leaves it alone.
Scrub a camera path in [Timeline](Timeline.md).

Reloading or rebuilding the scene keeps your viewpoint. If you fly up to an
animal far from the scene camera, it still moves in the steps that camera
gives it.

When an edit rebuilds the scene, Viewport keeps the last frame in place with an
spinning **Updating** mark. The replacement opens in the background and takes over at the
same playback time. If it cannot open, the frame is marked **Not updated** and
Viewport explains why.

Choosing a camera keeps the playback time, selection and edits. It changes
only the view. Loupe keeps that camera when it rebuilds the scene if the
camera still exists. `--camera NAME` starts in the same view.

**F** frames the selected object's origin with a radius of 5% of the scene's
diagonal. With nothing selected it frames the whole scene.

A pack (`.apak`) has the same camera controls. The toolbox, Scene and Compare
need a `.scene.toml` and the observer off. The toolbox sits to the left of the
picture or over its edge when space is tight. A handle drag is one undo step.

The view menu also works on recordings and live boards. **Scene** groups
`shaded` (the original picture), `wireframe`, `boxes`, `probes` and `curve-lod`.
**Drawing** holds the renderer's other views, including `cull`, `depth` and `tiles`.

![The debug view menu over Sponza](../../shots/debug-views.png)

What did not open is said in red, the reason first, such as `Not found: Python
3.12 or newer (atrium.scene.toml)`; hovering it shows the full path and what to do.

If a texture cannot open, the scene stays plain and the [Console](Console.md)
says why. Reopen the scene to try the textures again.

| On the frame | Does |
|---|---|
| click | selects an uncovered icon or path key near the pointer, or the object whose origin lies nearest; on a source mesh, selects the object under the pointer |
| click the small picture | looks through the selected camera ([What a camera sees](#what-a-camera-sees)) |
| drag a handle | moves, turns or scales the object, or a key's eye or look_at |

See [Shortcuts](../Shortcuts.md) for all the camera controls.

## Marks

Cameras, lights and groups have no mesh to see, so the Viewport and
[Scene](Scene.md) draw an icon where each stands. Click one to select it. The
selected object also shows its shape:

| Object | Shape |
|---|---|
| camera | what it sees, from its eye, with a triangle on the upper edge. It moves as the scene plays or you scrub |
| directional light | an arrow the way its rays go |
| group | its own axes |

The camera you look through has no icon. Objects at the same place have theirs
side by side. In both views, marks behind geometry are darker and do not take
clicks. Frames without depth show every mark as in front.

**Marks** and **Show origin** are the same switches in both views. Marks are
never in a copied shot, and Compare does not draw them.

## What a camera sees

Select a camera while you look from somewhere else, and the lower right corner
shows its view: at the time shown, with your unsaved edits, playing or still.
Click it to look through that camera.

It is drawn apart from the main picture and can come a moment later; an old
one is dimmed until then. It goes with **Marks**, in Compare, and where the
panel is too small for it. It is never in a copied shot.

![Sponza from outside its tour, with the tour's own view in the corner](../../shots/free-view.png)

## Wireframe

Pick `wireframe` to see triangle edges over the shaded picture. Fly closer to
see a mesh gain triangles as its level of detail changes. Hidden edges stay
hidden, and the lines fade where triangles are only a few pixels wide.

![Sponza under wireframe after flying closer](../../shots/wireframe.png)

## Copy Shot

In Viewport or Scene, **Copy Shot** puts the rendered picture on the clipboard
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
