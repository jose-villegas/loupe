# Demo project

Where a copy of autana's demo scenes goes, and what makes it. The start panel's
**Open demo project** opens it, as do the Viewport's buttons under a refusal
([Viewport](Viewport.md)).

![The dialog over the start panel, the folder it offers](../../shots/demo-project.png)

| Control | Does |
|---|---|
| Folder | the folder the demos go in, new or empty: `Loupe/Autana demos` in your Documents when nothing is there yet |
| Browse... | picks a folder to put an `Autana demos` folder in, or a copy made before |
| Copy and open | copies the demos, writes their `loupe.project.toml` and opens it |
| Open | in place of Copy and open, for a folder that holds a copy already |
| Cancel | closes the dialog; a copy under way stops and leaves nothing |

× and Escape also cancel. While typing, Escape leaves the field first.

A folder holding other files is refused and left as it is. The error appears
above the form, as it does for a copy that failed, such as `Not copied: the disk
is full`; hovering the message shows the full path.

After opening the project, choose a scene in the Viewport.

| Control | Does |
|---|---|
| Capybara in Sponza | opens two capybaras' run to [edit in Timeline and Curves](../../editor/Timeline.md) |
| Sponza | opens the atrium with its camera paths |
| Bistro | opens the street scene with its camera path |

See also: [The demo project](../../editor/Projects.md#the-demo-project).
