# Boards

What the window shows for a board: the list on the start panel, the lines
while a live view starts, the live view itself, and a recording replayed. How to
view, record and replay a board is in [View a board](../board/View-a-Board.md).

![A board's recording replayed at frame 100: the Frame debugger's counts and timeline](../shots/board-replay.png)

## The board list

The start panel's Boards section ([Start panel](windows/Start-Panel.md)).
**List boards** asks the board pool; the last listing shows at once on the
next start, from `boards.json` ([Settings](Settings.md)).

| Part | Shows |
|---|---|
| Asking the board pool | the first listing on its way; Refreshing boards for the next |
| a row | View, then the board's serial, its port and who has it |
| none | the pool knows no board |
| not here (N) | folded: boards the pool saw here before, or that a lapsed lock names |
| Preparing the live view | View pressed: the board being reserved for it |

| After the port | The board is |
|---|---|
| nothing | free |
| (reserved), (reserved: NOTE) | reserved by a person with `autana lock hand`, and their note; View takes it over if it is yours, and fails with autana's reason if it is another's |
| (held), or who holds it | held by a command until it ends, such as `held by recorder: autana lock run, free ~HH:MM`; View is greyed, its hover says the same |

## Starting the live view

One line, in a moving bar while it waits, says how far View has got, and after
three seconds how long it has taken:

| Line | Means |
|---|---|
| Starting the live view on BOARD | `autana record` is starting |
| autana: LINE | autana's latest line, such as its packs being built |
| BOARD is live, first frame next | the stream has begun |
| Reading BOARD's stream, N bytes | bytes are arriving; the first whole frame shows next |
| autana record ended (exit N) before any frame | autana gave up; its last line and its log follow |
| The stream was refused: WHY | a pack the stream names is missing or differs from Loupe's: the board runs another build ([View a board](../board/View-a-Board.md#replay-a-recording)) |

## The live view

The [Viewport](windows/Viewport.md) draws the board's newest frame, and the
[Frame debugger](windows/Frame-Debugger.md) holds the board's controls in
place of the timeline.

| Line | Means |
|---|---|
| Live: BOARD | the board's frames are showing as they arrive |
| Live: BOARD · recording NAME | and Record is saving them to NAME, in `recordings/` ([Settings](Settings.md)) |
| BOARD: the link ended | autana's link to the board has ended |
| N frames, M dropped | the frames received, and how many of them came right after a frame the board dropped |
| Waiting for a keyframe to record | Record pressed: the file starts at a keyframe |
| Refused: WHY | the board's stream was refused, and why |
| The link ended (exit N): LINE | autana's exit code and last line |

Record, Freeze board, Unfreeze board and Step board are on the
[Frame debugger](windows/Frame-Debugger.md) page; all of them grey once the
link has ended. Scenes ends the link first, and the window waits while the
board drains ([View a board](../board/View-a-Board.md#from-the-window)).

Loupe also measures the live view's pace: its frames a second, each frame's
wait from its bytes to its draw, and the newest frame's age. The window does
not show them; recipes read them ([Recipes](../development/Recipes.md)).

## A recording replayed

A `.framerec` opens like a scene, from Open..., the recent list, the Project
panel or the command line ([Command line](Command-Line.md)). Its frames step
and seek on the Frame debugger's timeline, under the counts line, and take the
debug views and the observer as a scene's do, as in the picture above.

Which recordings a download replays, and which a source build does, is in
[View a board](../board/View-a-Board.md#replay-a-recording).

See also: [View a board](../board/View-a-Board.md).
