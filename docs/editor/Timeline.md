# Timelines

Use **Window > Timeline** to play, pause or step a scene or pack. Type a
time in seconds or drag the ruler to seek. On a long seek you can pick
another time or click **Cancel** in the Viewport.

To try Timeline and Curves, choose **Open demo project** on the start panel, open
the copy, then click **Capybara in Sponza** in the Viewport.

1. In **Timeline**, click **capybara.position** and set **Time** to `5.5`.
   The big capybara has just reached its full gallop, the camera beside it. The
   **capybara.clip** row shows where it goes from idle through a walk to a
   gallop, and back.
2. Open **Curves** beside Timeline and set **Key** to `3` (the fourth key).
   Change the middle **Value** field, Y, from `0` to `25` to lift the capybara.
3. Once **Applying the edit** has gone, press **Play** to see the change.
   Press **Ctrl+Z** to undo or **Ctrl+S** to save it in the project's
   `capybara_sponza/run.keys.toml`.

To see the camera's path, set **Director** to **Camera paths**, or select
**camera** in the Outliner.

The regular Sponza and Bistro demos use [camera paths](Camera-Paths.md).
Pick a camera row in Timeline to see its path, then a diamond to edit that
key in the Inspector. Selecting a row leaves the Viewport on its current
camera. The ruler seeks to a frame on the path's current lap.

A director whose `.keys.toml` is in track form (a `[[tracks]]` list) opens in
the Timeline, docked under the Viewport and Inspector, Curves a
tab beside it. Each track
binds one field of a role's object (`prop.position`) and holds keys, or clip
blocks for an animator. A camera-form keys file is a [camera path](Camera-Paths.md).

The scene has one time. Seeking, stepping or playing under any director takes
every director with `play = true` there, each on its own lap. One without it
stays where you seek it until you press **Play** under it. Use **Director** to
switch between timelines and camera paths. A click on a track's name or row
picks the track Curves shows.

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
| ![A capybara halfway through its walk: Timeline below the frame](../shots/timeline-editor.png) | ![The same with Curves in front: the capybara's position, its key at 3 s picked](../shots/curves-editor.png) |
| The Timeline at 2 s: a block per clip, and the position walked over, a diamond per key | Curves: x, y and z, the key at 3 s picked with its tangent handles |

The [Timeline](../reference/windows/Timeline.md) and
[Curves](../reference/windows/Curves.md) pages list each control.
