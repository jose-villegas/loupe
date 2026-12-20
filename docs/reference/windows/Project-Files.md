# Project files

Asks for a name, or whether to delete, for an item of the
[Project](Project.md) panel's right-click menus.

![The dialog naming a new scene, over the project it goes in](../../shots/project-files.png)

| Control | Does |
|---|---|
| Name | the new scene's, folder's or file's name, without the ending a file keeps, such as `.scene.toml`; Enter does what the button does |
| Cancel | closes the dialog and changes nothing |

The button beside Cancel is named after the task:

| Task | Does |
|---|---|
| New Scene | makes a scene with a camera and no mesh, and opens it |
| New Folder | makes an empty folder |
| Rename | renames the file or folder where it is |
| Delete | moves it to the Recycle Bin, or the desktop's trash on Linux, from where it can be restored |

Nothing is written over: a name already there is refused, as is a scene's name
autana does not take (letters, digits and `_`, at most 31, not starting with a
digit). The open scene, and the folders it is in, are neither renamed nor
deleted.

A file others name, such as an import a scene draws, is listed with them: they
will not find it by its old name.

See also: [Projects](../../editor/Projects.md).
