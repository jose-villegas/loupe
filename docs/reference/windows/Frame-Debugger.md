# Frame debugger

Choose **Window > Frame debugger** to go to a frame by number. It opens
under the [Viewport](Viewport.md) and Inspector. For scenes and packs it
shares the frame and playback with [Timeline](Timeline.md).
Recordings and live boards open it automatically.

![The Frame debugger open under the capybara scene](../../shots/debugger-open.png)

![The Frame debugger: Play, frame steps and frame number](../../shots/frame-debugger.png)

| Control | Does |
|---|---|
| Play, Pause | steps one frame per display refresh, stopping at the run's last frame, or stops |
| Previous frame, Next frame | one frame back or on |
| Record, Stop recording | a live board: writes its frames to a `.framerec` from the next key frame, or stops ([View a board](../../board/View-a-Board.md)) |
| Freeze board, Unfreeze board | a live board: holds the board on its frame, or lets it run again |
| Step board | a frozen board: one frame on |
| frame | drag to seek, or Ctrl+click and type a frame number |

## Seeking

On a paused recording or a frozen board, "Generated from the last drawn
frame" marks a frame warped from the one before, which draws no meshes.

A live board shows its newest frame. **File > Close Project** ends the
link and goes back to the [Start panel](Start-Panel.md).

Seeking in a scene replays from a saved checkpoint
(`--checkpoint-mb`, [Command line](../Command-Line.md)).
On a long seek, click **Cancel** in the Viewport to stop on the frame reached.
The observer disables playback and seeking.

See also: [Open a scene](../../editor/Open-a-Scene.md), [Boards](../Boards.md).
