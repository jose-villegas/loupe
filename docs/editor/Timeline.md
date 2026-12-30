# Timelines

To try both panels, choose **Open demo project** on the start panel, open
the copy, then click **Capybara in Sponza** in the Viewport.

1. In **Timeline**, click **capybara.position** and set **Time** to `3`.
   The capybara is halfway across the atrium. The **capybara.clip** row
   shows where it switches from idle to walking and back.
2. Open **Curves** beside Timeline and set **Key** to `2` (the third key).
   Change the middle **Value** field, Y, from `0` to `25` to lift the capybara.
3. Once **Applying the edit** has gone, scrub the ruler to see the change.
   Press **Ctrl+Z** to undo or **Ctrl+S** to save it in the project's
   `capybara_sponza/stroll.keys.toml`.

The regular Sponza and Bistro demos use camera paths. Their camera keys
open in the Inspector, and the Timeline and Curves tabs stay hidden.

A director whose `.keys.toml` is in track form (a `[[tracks]]` list) opens in
the Timeline, docked under the Viewport across the window's width, Curves a
tab beside it. Each track
binds one field of a role's object (`prop.position`) and holds keys, or clip
blocks for an animator. A camera-form keys file is a [camera path](Camera-Paths.md).

The Timeline's time field, or a click or drag on its ruler, holds the
director paused at that time, so the frame shows the scene there. **Play**
starts both the director and the scene from that time. Each track is a row, a diamond at each key; a
name or a click on the row picks the track Curves shows.

The zoom slider under the rows sets the seconds both panels show, and a
second stands at the same place in both. Curves has the ruler too, so either
tab scrubs.

Curves draws the picked track's curve as autana plays it: step, linear, or
cubic Hermite over each key's tangents, with the track's offset taken off. A
key drags in time and value; the picked key's two handles set its in and out
tangents, freeing the track's auto tangents where they were. Its fields edit
the same numbers. A double-click adds a key on the curve.

Key here keys the picked track at the shown time from where the Inspector
places its object, less the track's offset; K does it too. The object must be
the selected one. A keys file is in glTF's frame, which the pack mirrors in z
into autana's, so the key is the placement mirrored: a z of -1 keys as 1.

Once an edit ends, autana builds its tracks in the background; a bar shows in
both panels after half a second. The director then plays them as a pack would
hold them. The edit stays on screen meanwhile, and a newer one replaces it. Every edit is undone with Ctrl+Z. Save writes each changed
timeline and keeps the file's comments and each kept row's lines.

```mermaid
sequenceDiagram
    participant C as Curves or Key here
    participant E as Edit stack
    participant S as scene_edit.py
    participant F as Frames
    C->>E: SetTracks, when the edit ends
    E->>S: trck, in the background: the tracks' TRCK entry
    Note over S: a newer edit or a Save ends it, and it starts again
    S->>F: set_tracks: the director plays it
    Note over F: set again after every checkpoint restore
    E->>S: set-tracks, on Save, in the background: the keys file
```

A name track, whose keys are names rather than numbers, shows on its row and
is written back as the file has it; edit its keys in the file.

For a position track, and for a clip track beside one, a plot shows the
object's speed along its path over time, each block's start marked on it.

| | |
|---|---|
| ![A capybara halfway through its walk: the Timeline across the window under the whole frame](../shots/timeline-editor.png) | ![The same with Curves in front: the capybara's position, its key at 3 s picked](../shots/curves-editor.png) |
| The Timeline at 2 s: a block per clip, and the position walked over, a diamond per key | Curves: x, y and z, the key at 3 s picked with its tangent handles |

The [Timeline](../reference/windows/Timeline.md) and
[Curves](../reference/windows/Curves.md) pages list each control.
