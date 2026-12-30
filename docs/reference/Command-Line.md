# Command line

```text
loupe [FILE] [flags]
loupe SCENE [flags] --frame N -o out.png
loupe SCENE.scene.toml [flags] --compare REV|DIR [--b-args "FLAGS"] (--video out.mp4 | --frame N -o out.png)
loupe --version
```

FILE is a scene (`.apak` or `.scene.toml`), a `loupe.project.toml` or, in the
window alone, a [source mesh](../editor/Open-a-Source.md). Without
`-o`, `--video` or `--frame`, it opens in the window; without FILE, the window
opens on the [Start panel](windows/Start-Panel.md). Every flag but `--version`
takes one value.

| Flag | Default | Does | Used with |
|---|---|---|---|
| `--object NAME` | every renderer | draws only this renderer and its children; repeatable | any |
| `--camera NAME` | the scene's first | the camera to look through | any |
| `--view NAME` | `shaded` | a debug view; an unknown name lists them | any |
| `--textured NAME` | plain | draws the named renderer and its parts with their baked textures | `-o`, `--video`, `--compare` |
| `--set owner.name=value` | | a tunable; repeatable | any |
| `--frames N` | 30; extended to cover the longest director in the window, or the camera path with `--frame`, `--compare` | how many frames | any |
| `--dt MS` | 16; the scene's own with `--frame`, `--compare` | milliseconds between frames | any |
| `-o out.bmp` | | writes the last frame and exits, without a window; with `--frame`, `out.png` | a scene |
| `--video out.avi` | | writes every frame and exits; with `--compare`, `out.mp4` | a scene |
| `--frame N` | | frame N of the camera path, to `-o out.png` | a scene |
| `--compare REV\|DIR` | | A \| B against the scene's pack built at git revision REV or in checkout DIR | a `.scene.toml` |
| `--b-args "FLAGS"` | A's | side B's own `--object`, `--textured`, `--camera`, `--view` and `--set` | `--compare` |
| `--record out.framerec` | | also writes the stream of the frames drawn ([View a board](../board/View-a-Board.md)) | a scene |
| `--checkpoint-mb MB` | 1024 | the window's checkpoint memory; past it, every other checkpoint goes | the window |
| `--ticks N` | | closes the window after N ticks, for scripted runs | the window |
| `--version` | | prints the build's version, commit, channel, whether it is installed or portable, and autana commit, and exits | alone |

A flag that does not fit the others, a value out of range and an unknown flag
exit 2 and print the usage; a scene that does not render or a window that fails
exits 1. `--frames`, `--ticks` and `--checkpoint-mb` count from 1, `--frame`
from 0. The flags from `--object` to `--video` are autana's
`scene_viewer.sh` flags, and the output is the same bytes.

See also: [Render a scene](../render/Render-a-Scene.md), [Frames and compares](../render/Frames-and-Compares.md).
