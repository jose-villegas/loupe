# Saving

Loupe shows a warning before closing a scene with unsaved changes. This includes opening
another scene or project, restarting to update, and refreshing the autana
the scene uses.

![Saving asks whether to save changes to capybara.scene.toml](../../shots/saving.png)

| Control | Does |
|---|---|
| Save | saves the changes, then continues with what you asked. Enter does the same |
| Don't save | continues without saving the changes |
| Cancel | keeps the scene open with your changes. × and Escape do the same |

If a save is running, Loupe waits for it. A bar shows its progress. **Cancel**
keeps the scene open and lets the save finish. If you changed something during
the save, Loupe asks about those changes before closing. If the save fails,
the scene stays open and the dialog shows an error with the reason. You can try **Save** again.

See also: [Edit a scene](../../editor/Edit-a-Scene.md#save).
