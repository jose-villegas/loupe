# Timelines

A director whose `.keys.toml` is in track form (a `[[tracks]]` list) opens in
the Timeline, docked across the window's width with Curves under it. Each track
binds one field of a role's object (`prop.position`) and holds keys, or clip
blocks for an animator. A camera-form keys file is a [camera path](Camera-Paths.md).

The Timeline's time field, or a click or drag on its ruler, holds the
director paused at that time, so the frame shows the scene there; Play lets
it run on as the frames play. Each track is a row, a diamond at each key; a
name or a click on the row picks the track Curves shows.

The zoom slider under the rows sets the seconds both panels show, so a key
in Curves sits under its diamond.

Curves draws the picked track's curve as autana plays it: step, linear, or
cubic Hermite over each key's tangents, with the track's offset taken off. A
key drags in time and value; the picked key's two handles set its in and out
tangents, freeing the track's auto tangents where they were. Its fields edit
the same numbers. A double-click adds a key on the curve.

Key here keys the picked track at the shown time from where the Inspector
places its object, less the track's offset; K does it too. The object must be
the selected one. A keys file is in glTF's frame, which the pack mirrors in z
into autana's, so the key is the placement mirrored: a z of -1 keys as 1.

Once an edit ends, the director plays the tracks as a pack would hold them,
with no rebuild. Every edit is undone with Ctrl+Z. Save writes each changed
timeline and keeps the file's comments and each kept row's lines.

```mermaid
sequenceDiagram
    participant C as Curves or Key here
    participant E as Edit stack
    participant S as scene_edit.py
    participant F as Frames
    C->>E: SetTracks, when the edit ends
    E->>S: trck: the tracks' TRCK entry
    S->>F: set_tracks: the director plays it
    Note over F: set again after every checkpoint restore
    E->>S: set-tracks, on Save: the keys file
```

A name track, whose keys are names rather than numbers, shows on its row and
is written back as the file has it; edit its keys in the file.

For a position track, and for a clip track beside one, a plot shows the
object's speed along its path over time, each block's start marked on it.

| | |
|---|---|
| ![The timeline fixture at 0.75 s: the Timeline and Curves across the window, on one time axis](../shots/timeline-editor.png) | ![Curves on the prop's position, its middle key picked](../shots/curves.png) |
| The timeline fixture at 0.75 s: its three tracks, the prop's position picked | Curves: x, y and z, the middle key picked with its tangent handles |

The [Timeline](../reference/windows/Timeline.md) and
[Curves](../reference/windows/Curves.md) pages list each control.
