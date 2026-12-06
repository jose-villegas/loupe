# Project

The open project's files, each root a folder tree, each file with its kind's
icon. It docks under the Outliner.

![The Project panel filtered to the scene files but the stress ones](../../shots/project-filtered.png)

| Control | Does |
|---|---|
| Filter | keeps the files whose path under its root holds it; `a,b` keeps either, `-a` drops `a`. Every folder holding a file kept opens |

| On a row | Does |
|---|---|
| click | selects the file; the Inspector shows it |
| double-click | opens a scene, a pack or a recording, the project staying open |
| hover the project's name | shows its `loupe.project.toml` |

Files of no kind show dimmed ([Asset kinds](../Asset-Kinds.md)); names starting
with a dot are left out. The panel follows the disk as files are added, renamed
or deleted.

See also: [Projects](../../editor/Projects.md).
