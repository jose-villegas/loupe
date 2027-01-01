# Saved frame record streams

Host recordings from autana's render_lab, for tests that need a scene
Loupe's own packs cannot draw: a built mesh whose curves or texturing go
once a keyframe interval.

| File | Scene | Records it carries |
|---|---|---|
| `curves.framerec` | `stress-curve-cables` | a built mesh and its `CURVES`, each keyframe |
| `textured.framerec` | `stress-textured` | a built mesh and its `TEXTURING`, each keyframe |
| `board-foliage-near.framerec` | `stress-foliage-near` | a board's own stream, as a live view reads it: built meshes and their `TEXTURING` |

`textured` was made at autana 5b0270746 and `curves` at autana 2ca5402dc, whose
curve raster draws them differently, each with render_lab's host render, the binary
`launcher/main/apps/render_lab/tools/render_host_build.py` builds, run as
`--no-hud --frames 70 --record FILE -o FILE.bmp --scene SCENE`: 70 frames,
a keyframe every 30. A pin that changes the frame record format makes them
again the same way, or converts them where the change allows; `stream_test`
takes the keyframe interval as 30.

`generated.framerec` is `stress-foliage-near` at autana 5ddb4e082, run as above
with `--dt 33 --tune render_lab.framegen=1`: every other frame but a keyframe's
turn is a generated one.

`board-foliage-near.framerec` came from a board running a development build
of autana 5b0270746, as `autana record --seconds 10 -o FILE` with render_lab
on the scene: 335 frames, a keyframe every 30. `stream_test` plays it live.

All three were written in frame record 6 and converted to 8. Version 7 adds one
byte a texture material: whether it always draws, set for a cutout. Version 8
adds each mesh's limit for merged texture tints: none here, as built meshes
have no tints.
