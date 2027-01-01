# Timeline

Every scene and pack opens with Timeline under the Viewport and Inspector,
beside [Curves](Curves.md).
Closed, **Window > Timeline** brings it back. Even without a path or tracks, the
buttons and ruler play, step and scrub the scene. A pack has frames only;
open its `.scene.toml` to see the rows.

![A standalone Sponza pack with frame playback in Timeline](../../shots/timeline-pack.png)

Unless you set `--frames`, the scene runs for at least as long as its
longest director, even when the active camera stands still.
Selecting a camera path sets the ruler's length. With no path selected,
the ruler follows the path of the camera in the Viewport when it has one.

A long seek replays frames for about 10 ms of each window tick, at least
one frame, so the window stays responsive. The Viewport shows progress.
Click **Cancel** to stop on the current frame.

![The Timeline at 2 s, the clip track picked](../../shots/timeline.png)

| Control | Does |
|---|---|
| Director | chooses which director's tracks to show when there is a choice |
| Camera paths | in a scene with tracks too, returns to the camera rows |
| Previous frame, Next frame | steps back or forward by one frame and pauses |
| Play, Pause | plays or pauses the scene, and the selected track director where it does not play with the scene |
| Time | seconds along the selected path, director or scene; type to seek and pause |
| Key here | keys the picked track at Time from where the Inspector places its object, less the track's offset; K does it too |
| Save | saves the scene, its paths and its timelines, as Ctrl+S does |

| Part | Shows |
|---|---|
| `/ 3.000 s` | the timeline's length |
| ruler | click or drag to seek in seconds. It goes on past the last key of a `.keys.toml` path, for the next key ([Camera paths](../../editor/Camera-Paths.md)). A new seek replaces one in progress |
| playhead | the peach line at Time, across the ruler and rows |
| names | click a camera to see its path in the Viewport, or a track to open it in Curves |
| camera rows | a diamond for each key in a `.keys.toml` path; a bar for a read-only `.glb` clip. Click a diamond to edit its key in the Inspector |
| rows | one per track, a peach edge on the selected row: a gold diamond per key or a lilac block per clip; a click picks the track and the key under the mouse. The picked diamond is near-white |
| zoom slider | under the rows: the seconds the Timeline and Curves show; drag its ends or scroll on it |
| Saving | the scene is being saved |
| Applying the edit | autana is building the edited tracks; the engine plays the last ones it took until then |
| Not played | why the engine refused the shown director's edited tracks; it plays the last ones it took |

See also: [Timelines](../../editor/Timeline.md), [Curves](Curves.md).
