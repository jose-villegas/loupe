# View a board

A board running a development build of autana streams each frame's render input
over USB: its views, meshes, poses and settings, and a crc of each keyframe's
picture ([Frame-Record-Format](../../third_party/autana/docs/tools/Frame-Record-Format.md)).

Loupe draws those frames again with autana's own renderer, so a board's frame
takes the debug views and the observer as a scene's does.

A board with frame generation on also streams generated frames, warped from
the last drawn one; the [Frame debugger](../reference/windows/Frame-Debugger.md)
marks them.

```mermaid
flowchart LR
  board["board<br/>FRAMEREC stream"] -- USB --> rec["autana -b BOARD record"]
  rec -- "stdout" --> loupe["Loupe window<br/>draws the newest frame"]
  loupe -- "stdin: FREEZE · STEP · RESUME" --> rec
  loupe -- "while Record is on" --> file["recordings/BOARD-TIME.framerec"]
  file -- "Open... · recent · command line" --> replay["Loupe replays it"]
```

## From the window

Every line the window shows here is in [Boards](../reference/Boards.md), and each
control in [Frame debugger](../reference/windows/Frame-Debugger.md).

On the start panel, **List boards** runs `autana devices --json` and lists the
boards plugged in here; the others the board pool knows wait under "not here".

**View** on a free board starts `autana -b BOARD record` and shows its stream
live. Each tick draws the next frame to arrive; past 16 waiting, it jumps to the
newest, so the view keeps up with the board.

| Control | Sends to the board |
|---|---|
| Freeze board | `FREEZE`: the board's frame loop stops where it is |
| Step board | `STEP`: one more frame, while frozen; that frame waits for room on the board rather than being dropped |
| Unfreeze board | `RESUME`: the frame loop runs again |

Record, beside them, saves the frames from the board's next keyframe on into a
new file, and Stop recording ends that file before the next frame; the view
stays live either way.

Closing the Frame debugger leaves the board live. **Window > Frame debugger**
brings back its controls. **File > Close Project** ends the link and shows
the board draining until autana ends. It gives the board 30 s. Quitting
waits up to 35 s, then ends autana's process.

## Where recordings are kept

Each recording is written as it arrives to
`recordings/<board>-<yyyymmdd>-<hhmmss>.framerec` in the
[settings folder](../reference/Settings.md), `<board>` the serial without its
colons; a second one in the same second takes `-2`, `-3`, and so on.

A recording joins the recent list when it ends with a frame in it.
`logs/<board>.log` holds `autana record`'s output for that board's last live view.

## From the command line

`autana record` writes the same stream to a file, and a run of Loupe records
the frames it draws itself:

```bash
autana -b BOARD record -o board.framerec
autana -b BOARD record -o ten.framerec --seconds 10
loupe scene.apak --frames 120 --video out.avi --record run.framerec
```

Without `--seconds`, `autana record` reads its input: `FREEZE`, `STEP` or
`RESUME` typed there drives the board as the window's controls do. It stops
when its input ends (Ctrl+Z then Enter on Windows, Ctrl+D on Linux).

With `--seconds`, it reads no input and stops after them.

Loupe's `--record` goes beside `-o` or `--video` only; a windowed run,
`--frame` and `--compare` refuse it.

## Replay a recording

A `.framerec` opens like a scene file: on the command line, from Open..., or
from recent. It opens in the window only: `-o` and `--video` refuse one, since
they draw a scene.

```bash
loupe board.framerec
```

The stream names its packs by name and crc. Loupe draws it with the packs a
development firmware of its pinned autana (`third_party/autana`) carries.

The build makes them with `build_pack.py` whenever the pin moves, and an
install carries them beside the samples, so neither a recording nor a replay
waits. A source build without them builds them into the pack cache, once per pin.

A download pins no autana checkout, so viewing and recording a board take a
source build: a download lists no boards. It replays a recording with the
packs it carries, those of its own pin, and refuses one whose packs differ.

A pack missing from the firmware packs, or whose crc differs from the board's,
refuses the stream and names the pack: the board runs another build. Flash it
from a checkout of the pinned commit with `autana flash dev`.
