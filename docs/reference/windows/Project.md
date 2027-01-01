# Project

The open project's files, each root a folder tree, each file with its kind's
icon. It docks under the Outliner.

![The Project panel filtered to the scene files but the stress ones](../../shots/project-filtered.png)

| Control | Does |
|---|---|
| Filter | keeps the files whose path under its root holds it; `a,b` keeps either, `-a` drops `a`. Every folder holding a file kept opens, and folds again once the filter is cleared |

| On a row | Does |
|---|---|
| click | selects the file; the Inspector shows it |
| double-click | opens a scene, a pack or a recording, the project staying open. On a `.probes.toml`, switches between the probes view and the previous view, or offers to open its scene in the [Inspector](Inspector.md#probe-settings) |
| hover a file | names its [kind](../Asset-Kinds.md), which its icon shows |
| hover the project's name | shows its `loupe.project.toml` |
| right-click | opens the row's menu; below the rows, the first root's |
| drop files or folders from the system's file manager | copies them into the folder, or the file's; below the rows, or elsewhere in the window, into the first root |

| Control | On | Does |
|---|---|---|
| New Scene | a folder | makes an empty scene there, opens it and edits its name |
| New Folder | a folder | makes a folder there and edits its name |
| Open | a file a double-click opens | opens it |
| Import | a mesh with no import, or whose last one failed | imports it, whatever it was before |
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
renamed; the menu's tooltip says so. **New Scene** [asks about those
changes](Saving.md) before making the scene. The keys
files it edits elsewhere are neither renamed nor deleted while it is open. A
folder that holds the project's own file or another root stays, and a scene with
baked lighting keeps its name.

## What comes in is imported

Any file can be dropped on the window, and is then selected in its folder. An
`.obj` brings the `.mtl` beside it and the textures that names, and an
`.import.toml` its mesh. Nothing is written over: a file whose name is taken is
numbered, and one that brings others gets a folder of its own. With no row under
it, one scene, pack, recording or mesh is opened, not copied.

Once its files have been still for a second, a mesh that came into the project is
imported by the [autana the project uses](Packages.md#which-autana-a-project-uses), whether it was dropped, saved there by another program or copied with
the system's file manager. It gets an `.import.toml` beside it
([Import settings](../Import-Settings.md)), and can then be dragged onto the
[Outliner](Outliner.md). It is imported again when it, its materials or its
import change, and the open scene shows the new mesh; one with changes not saved
shows it once it is saved. Undo then still takes back objects moved and saved
before, all at once, but not a camera path's or a timeline's keys.

While a drop is copied, a bar after the name of the folder it goes into fills by the
share copied, with the percentage beside it, or in it where there is no room; a
name too long for both is cut short meanwhile. A copy done in a moment shows none. **Cancel** after it stops the copy and leaves
nothing half copied: of several files dropped together, those already copied
stay, and a line under the files says how many. What could not be copied is said
there too, in red, the reason first, such as `Not copied: the disk is full
(terrain.raw)`; hovering it shows the full paths. Clicking a file clears both.

An icon or a bar after a mesh's name shows how its import stands, and hovering it says why.
An imported mesh has none.

| After a mesh's name | Is |
|---|---|
| `clock` | waiting to be imported; until you answer, when the [Viewport](Viewport.md) asks which autana the project uses |
| a moving bar | being imported |
| `circle-alert`, in red | failed, the reason first when hovered; it is tried again when its files change, or with Import |
| `circle-dashed` | not imported: no import names it: it was there when the project opened, or autana cannot read it as it is |

autana imports `.glb`, `.fbx` and `.obj`. Export a `.blend` or a `.gltf` as one
of these. Nothing is imported on its own in a project kept in memory around a
file opened alone, but what is dropped on it, nor ever in an autana checkout or
the demo project, whose meshes come with them.

Files of no kind show dimmed ([Asset kinds](../Asset-Kinds.md)); names starting
with a dot are left out. The panel follows the disk as files are added, renamed
or deleted. A folder shows while it is empty, but not while the filter keeps none of
its files.

See also: [Projects](../../editor/Projects.md).
