# Frame debugger

Which frame the Viewport shows, under which debug view. It docks under the
Viewport.

![The Frame debugger: Scenes, the view picker, Play and the frame steps](../../shots/frame-debugger.png)

| Control | Does |
|---|---|
| Scenes | closes the project and goes back to the [Start panel](Start-Panel.md) |
| view | draws the frame again under another of autana's debug views; `shaded` is the frame itself |
| observer | for a view that draws the frame from elsewhere, such as `cull`: pauses the timeline and flies a camera round the shown frame |
| Play, Pause | steps one frame per display refresh, or stops |
| Previous frame, Next frame | one frame back or on |
| frame | the timeline: drag or type to seek to a frame. It takes what the row leaves, so a narrow dock hides it |

A frame sought is the frame stepping straight there drew: the timeline seeks
through checkpoints the run keeps (`--checkpoint-mb`, [Command line](../Command-Line.md)).
The timeline is greyed while the observer is on.

See also: [Open a scene](../../editor/Open-a-Scene.md).
