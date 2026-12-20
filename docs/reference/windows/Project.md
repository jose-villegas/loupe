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
| New Scene | a folder | makes an empty scene there, opens it and edits its name |
| New Folder | a folder | makes a folder there and edits its name |
| Open | a file a double-click opens | opens it |
| Rename | a file or a folder, but a root and the project's own file | edits its name in its row; F2 does so for the selected file |
| Delete... | the same | moves it to the system's trash, asking first ([Delete file](Delete-File.md)) |
| Show in file manager | any | shows the folder, or the file's, in the system's file manager |

![A new scene's name edited in its row, the scene already open](../../shots/new-scene.png)

A name is edited in its row, without the ending a file keeps, such as
`.scene.toml`. Enter, or a click elsewhere, gives it; Escape leaves it as it
was. A name already there is refused, as is a scene's name autana does not take
(letters, digits and `_`, at most 31, not starting with a digit); the reason
shows under the row. What names the file, and will not find it under its new
name, shows there too: the scenes that draw an import or play a timeline, the
imports of a mesh, and the timelines made from a keys file. Textures are not
looked up.

The open scene can be renamed, as can the folders it is in: it opens again under
its new name and keeps its Undo. While it has changes not saved, it is not
renamed and no new scene takes its place; the menu's tooltip says so. The keys
files it edits elsewhere are neither renamed nor deleted while it is open. A
folder that holds the project's own file or another root stays, and a scene with
baked lighting keeps its name.

Files of no kind show dimmed ([Asset kinds](../Asset-Kinds.md)); names starting
with a dot are left out. The panel follows the disk as files are added, renamed
or deleted. A folder shows while it is empty, but not while the filter keeps none of
its files.

See also: [Projects](../../editor/Projects.md).
