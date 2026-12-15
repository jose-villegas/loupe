# Curves

The picked Timeline track's curve and keys, on the Timeline's time axis: a
key sits under its diamond, and the Timeline's zoom slider zooms it; its
values always fit the graph. It docks under the Timeline, for a scene with a
track-form director only.

![Curves on the prop's position, its middle key picked](../../shots/curves.png)

| Control | Does |
|---|---|
| Key | the picked key, by its place in the track |
| Value | the picked key's value, one field per component |
| In, Out | a cubic track's tangents at the picked key, per second; typing one frees the track's tangents |

| Part | Shows |
|---|---|
| graph | each component's curve in its colour, as autana samples it, the offset taken off: drag a key in time and value, drag the picked key's handles for its in and out tangents, double-click to add a key; the wheel zooms the values |
| `at 1.500 s` | the picked key's time |
| Speed match | a position track's speed along its path over time, and each clip block's start |
| clip blocks | a clip track's blocks: start, clip and speed |

See also: [Timelines](../../editor/Timeline.md), [Timeline](Timeline.md).
