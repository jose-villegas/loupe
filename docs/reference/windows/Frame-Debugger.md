# Frame debugger

Which frame the Viewport shows, under which debug view. It docks under the
Viewport across the window's width, a tab beside the [Timeline](Timeline.md)
and [Curves](Curves.md) when the scene has them.

![The Frame debugger: Scenes, the view picker, Play and the frame steps](../../shots/frame-debugger.png)

| Control | Does |
|---|---|
| Scenes | closes the project and goes back to the [Start panel](Start-Panel.md) |
| view | draws the frame again under another of autana's debug views, and turns the observer off; `shaded` is the frame itself. The list is the loaded autana's own, and Free view flies under any of them |
| observer | for a view that draws the frame from elsewhere, such as `cull`: pauses the timeline and flies a camera round the shown frame |
| Play, Pause | steps one frame per display refresh, stopping at the run's last frame, or stops |
| Previous frame, Next frame | one frame back or on |
| Record, Stop recording | a live board: writes its frames to a `.framerec` from the next key frame, or stops ([View a board](../../board/View-a-Board.md)) |
| Freeze board, Unfreeze board | a live board: holds the board on its frame, or lets it run again |
| Step board | a frozen board: one frame on |
| frame | the timeline: drag or type to seek to a frame. It takes what the row leaves, so a narrow dock hides it |

## Wireframe

`wireframe` draws the edges of the triangles on screen over the shaded frame,
textures included. They are the triangles the frame drew, at the levels of
detail picked for where the camera stands, so with
[Free view](Viewport.md) on, flying nearer shows a mesh gain triangles.

![Sponza under wireframe, flown to with Free view](../../shots/wireframe.png)

An edge hidden behind another surface has no line, and the lines fade where
triangles are only a few pixels wide.

## Seeking

A live board has no timeline: its newest frame shows.

A frame sought is the frame stepping straight there drew: the timeline seeks
through checkpoints the run keeps (`--checkpoint-mb`, [Command line](../Command-Line.md)).
The timeline is greyed while the observer is on.

See also: [Open a scene](../../editor/Open-a-Scene.md), [Boards](../Boards.md).
