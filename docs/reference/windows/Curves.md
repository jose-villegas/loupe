# Curves

The picked Timeline track's curve and keys, on the Timeline's time axis: a
key stands where its diamond does, and the Timeline's zoom slider zooms it; its
values always fit the graph. It docks as a tab beside the
[Timeline](Timeline.md). In a scene with tracks, **Window > Curves**
brings it back. For camera paths, edit the keys in the [Inspector](Inspector.md).

![Curves on a capybara's position, its key at 3 s picked](../../shots/curves.png)

| Control | Does |
|---|---|
| Key | the picked key, by its place in the track |
| Value | the picked key's value, one field per component |
| In, Out | a cubic track's tangents at the picked key, per second; typing one frees the track's tangents |

| Part | Shows |
|---|---|
| ruler | seconds over the graph: a click or drag holds the director at that time |
| graph | x in red, y in green, z in blue, as autana samples them, the offset taken off: drag a key in time and value, drag the picked key's handles for its in and out tangents, double-click to add a key; the wheel zooms the values |
| `at 1.500 s` | the picked key's time |
| Applying the edit | as in the [Timeline](Timeline.md) |
| Speed match | a scroll below the graph, or beside a clip track's blocks: a position track's speed along its path over time, and each clip block's start |
| clip blocks | a clip track's blocks: start, clip and speed |

See also: [Timelines](../../editor/Timeline.md), [Timeline](Timeline.md).
