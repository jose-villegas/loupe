# Saved frame record streams

Host recordings from autana's render_lab, at the autana pin they were made
with, for tests that need a scene Loupe's own packs cannot draw: a built mesh
whose curves or texturing go once a keyframe interval.

| File | Scene | Records it carries |
|---|---|---|
| `curves.framerec` | `stress-curve-cables` | a built mesh and its `CURVES`, each keyframe |
| `textured.framerec` | `stress-textured` | a built mesh and its `TEXTURING`, each keyframe |

Each is 70 frames of autana's render_lab host render, made from the autana
checkout with `--no-hud --frames 70 --record FILE --scene SCENE`. A pin that
changes the frame record format makes them again.
