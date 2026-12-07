# Saved frame record streams

Host recordings from autana's render_lab, for tests that need a scene
Loupe's own packs cannot draw: a built mesh whose curves or texturing go
once a keyframe interval.

| File | Scene | Records it carries |
|---|---|---|
| `curves.framerec` | `stress-curve-cables` | a built mesh and its `CURVES`, each keyframe |
| `textured.framerec` | `stress-textured` | a built mesh and its `TEXTURING`, each keyframe |

Each was made at autana 79a3aa263 with render_lab's host render, the binary
`launcher/main/apps/render_lab/tools/render_host_build.py` builds, run as
`--no-hud --frames 70 --record FILE -o FILE.bmp --scene SCENE`: 70 frames,
a keyframe every 30. A pin that changes the frame record format makes them
again the same way; `stream_test` takes the keyframe interval as 30.
