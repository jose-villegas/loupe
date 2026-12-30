# Timeline

A track-form director's tracks over time. It docks across the window's width
under the Viewport, a tab beside the [Frame debugger](Frame-Debugger.md) and
[Curves](Curves.md), for a scene with such a director only.

![The Timeline at 2 s, the clip track picked](../../shots/timeline.png)

| Control | Does |
|---|---|
| Director | with more than one track-form director: which one shows |
| Play, Pause | starts or pauses both the selected director and scene playback |
| Time | holds the director paused at this time, in seconds, on the millisecond |
| Key here | keys the picked track at Time from where the Inspector places its object, less the track's offset; K does it too |
| Save | saves the scene, its paths and its timelines, as Ctrl+S does |

| Part | Shows |
|---|---|
| `/ 3.000 s` | the timeline's length |
| ruler | seconds over the rows: a click or drag holds the director at that time |
| playhead | the peach line at Time, across the ruler and rows |
| names | one per track, left of its row: a click picks the track Curves shows |
| rows | one per track, a peach edge on the selected row: a gold diamond per key or a lilac block per clip; a click picks the track and the key under the mouse. The picked diamond is near-white |
| zoom slider | under the rows: the seconds the Timeline and Curves show; drag its ends or scroll on it |
| Saving | the scene is being saved |
| Applying the edit | autana is building the edited tracks; the engine plays the last ones it took until then |
| Not played | why the engine refused the shown director's edited tracks; it plays the last ones it took |

See also: [Timelines](../../editor/Timeline.md), [Curves](Curves.md).
