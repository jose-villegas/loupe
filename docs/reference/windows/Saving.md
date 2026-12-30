# Saving

Opens when the project, its scene or Loupe is closed, or another scene opened,
while the open scene is being saved. It closes once the save is done. A change made since that save
was asked for is not in it, and goes with the scene.

![The dialog over the project: the save was refused, and why](../../shots/saving.png)

| Control | Does |
|---|---|
| Keep open | drops the close; a save under way goes on |
| Close without saving | after a save that failed: closes, dropping what was not saved |

While the save runs a bar shows in place of the reason. It has no Cancel: autana
takes back a change the scene refuses, and stopped halfway it could not.

See also: [Edit a scene](../../editor/Edit-a-Scene.md#save).
