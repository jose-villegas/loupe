# Render a scene

With `-o` or `--video`, Loupe writes the frames and exits, without a window:

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml --view meshlets --frames 60 -o sponza.bmp
```

The flags pick what is drawn and how much: `--object`, `--camera`, `--view`,
`--set`, `--frames` and `--dt`. Each is in [Command line](../reference/Command-Line.md),
with its default. They are autana's
`third_party/autana/launcher/tools/render/scene_viewer.sh` flags, and the
output is the same bytes.

A `.apak` opens as it is: its folder is the asset dir, its name the scene id.
A `.scene.toml` run first brings the scene's pack in `build/packs` up to date
with autana's `third_party/autana/launcher/tools/r3d/build_pack.py`; a build
with `-DLOUPE_PACK_TOOL=OFF` refuses one, and says so.
