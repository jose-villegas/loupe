# Frame debugger

Which frame the [Viewport](Viewport.md) shows. It docks under the
Viewport across the window's width, a tab beside the [Timeline](Timeline.md)
and [Curves](Curves.md) when the scene has them.

![The Frame debugger: Scenes, Play and the frame steps](../../shots/frame-debugger.png)

| Control | Does |
|---|---|
| Scenes | closes the project and goes back to the [Start panel](Start-Panel.md) |
| Play, Pause | steps one frame per display refresh, stopping at the run's last frame, or stops |
| Previous frame, Next frame | one frame back or on |
| Record, Stop recording | a live board: writes its frames to a `.framerec` from the next key frame, or stops ([View a board](../../board/View-a-Board.md)) |
| Freeze board, Unfreeze board | a live board: holds the board on its frame, or lets it run again |
| Step board | a frozen board: one frame on |
| frame | the timeline: drag or type to seek to a frame. It takes what the row leaves, so a narrow dock hides it |

## Seeking

A live board has no timeline: its newest frame shows.

A frame sought is the frame stepping straight there drew: the timeline seeks
through checkpoints the run keeps (`--checkpoint-mb`, [Command line](../Command-Line.md)).
The timeline is greyed while the observer is on.

See also: [Open a scene](../../editor/Open-a-Scene.md), [Boards](../Boards.md).
