# Delete file

Asks before a file or a folder goes. **Delete...** in the
[Project](Project.md) panel's right-click menus opens it.

![The dialog over the project, naming the scene to be deleted](../../shots/delete-file.png)

| Control | Does |
|---|---|
| Delete | moves it to the Recycle Bin, or the desktop's trash on Linux, from where it can be restored |
| Cancel | closes the dialog and changes nothing. × and Escape do the same |

What names the file, or one in the folder, is listed: the scenes that draw an
import or play a timeline, the imports of a mesh, and the timelines made from a
keys file. They will not find it. Textures are not looked up.

The open scene, and the folders it is in, are not deleted: open another first.

See also: [Projects](../../editor/Projects.md).
