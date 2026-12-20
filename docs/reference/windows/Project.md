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
| right-click | opens the row's menu; below the rows, the first root's |

| Control | On | Does |
|---|---|---|
| New Scene... | a folder | makes an empty scene there and opens it ([Project files](Project-Files.md)) |
| New Folder... | a folder | makes a folder there |
| Open | a file a double-click opens | opens it |
| Rename... | a file or a folder, but a root and the project's own file | renames it where it is |
| Delete... | the same | moves it to the system's trash |
| Show in file manager | any | shows the folder, or the file's, in the system's file manager |

Files of no kind show dimmed ([Asset kinds](../Asset-Kinds.md)); names starting
with a dot are left out. The panel follows the disk as files are added, renamed
or deleted. A folder shows while it is empty, but not while the filter keeps none of
its files.

See also: [Projects](../../editor/Projects.md).
