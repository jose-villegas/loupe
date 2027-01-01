# New project

Names a project and makes it. **New Project...** on the
[start panel](Start-Panel.md) and in the File menu opens it.

![The dialog over the start panel: the project's name, the folder it goes in and what Create makes](../../shots/new-project.png)

| Control | Does |
|---|---|
| Name | the project's name, and that of its folder |
| Location | the folder the project's folder goes in: `Loupe` in your Documents, unless changed |
| Browse... | picks that folder |
| Create | makes the folder with its `loupe.project.toml` and a scene, `main.scene.toml`, and opens it |
| Cancel | closes the dialog and makes nothing |

× and Escape also cancel. While typing, Escape leaves the field first.

If creation fails, the dialog shows an error with the reason.
A folder that holds a project already is refused and left as it is. One that
holds only assets becomes a project with them in it; when there is a scene
among them, no `main.scene.toml` is added. **Create** [asks about unsaved
changes](Saving.md) before making the project.

The first scene can be renamed in the [Project](Project.md) panel whenever you
like. It holds a camera and no mesh: the [Outliner](Outliner.md) lists the
camera, and the Viewport says the scene is empty. Drag a mesh from the Project
panel onto the Outliner to draw one.

See also: [Projects](../../editor/Projects.md), [Project](Project.md).
