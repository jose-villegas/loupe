# Loupe

Loupe is the desktop editor for [autana](https://github.com/jose-villegas/autana),
an engine for ESP32-S3 boards. It runs autana's own drawing code, so what you
see is what the board draws.

**[Download for Windows or Linux](https://github.com/jose-villegas/loupe/releases)**

![Loupe editing the capybara scene: the Outliner, the Viewport with the
capybara's move handles, the Inspector and the Timeline](docs/shots/editor.png)

- **Edit scenes:** move objects, shape camera paths and animations, and save.
- **Look inside a frame:** wireframe, overdraw, depth and more.
- **Watch a real board:** see its frames live and record them.
- **Render without a window:** make pictures and videos from the command line.

| | | |
|---|---|---|
| ![Sponza's tour selected: its curve and keys over the frame](docs/shots/path-keys.png) | ![A key of the capybara's walk picked in Curves](docs/shots/curves-editor.png) | ![Sponza's light probes as spheres, their settings in the Inspector](docs/shots/probes-view.png) |
| Shape a camera's path | Animate with curves | See and tune light probes |
| ![Sponza under the wireframe view](docs/shots/wireframe.png) | ![Bistro's cafe, as the board draws it and beside it the original, path traced](docs/shots/compare-bistro.png) | ![Bistro open in the demo project, its street locked in the Inspector](docs/shots/demo-bistro.png) |
| Look inside a frame | Compare with the original | Open a demo scene |

## Quick start

Download `loupe-<version>-windows-portable.zip` from the
[latest release](https://github.com/jose-villegas/loupe/releases), unzip it and
run `loupe.exe`: **Open demo project** on the start panel opens autana's
demo scenes to edit.
A setup and a Linux tarball sit beside it ([Download](docs/start/Download.md)).

To build it instead ([Build](docs/start/Build.md)):

```bash
git clone --recurse-submodules https://github.com/jose-villegas/loupe
cd loupe
pip install -r tools/ci/requirements.txt
cmake --workflow --preset default
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml
```

## Documentation

| Folder | Covers |
|---|---|
| [Getting started](docs/start/README.md) | the downloads, updates, and building from source |
| [The editor](docs/editor/README.md) | opening a scene, moving its objects, editing camera paths |
| [A board](docs/board/README.md) | the live view of a board, recording its frames, replaying a recording |
| [Rendering from the command line](docs/render/README.md) | frames, videos, A \| B compares |
| [Reference](docs/reference/README.md) | every window, menu, shortcut, asset kind, setting and flag, and a board's live view |
| [Developing Loupe](docs/development/README.md) | the architecture, the tests, recipes, the standards, releases |

## License

GPL-3.0, as autana. A build with `-DLOUPE_STORYBOARD=ON`, as the `default`
preset is, links [Dear ImGui Test Engine](https://github.com/ocornut/imgui_test_engine),
under its own licence, into every program it builds, `loupe` too; the downloads
are built without it (the `release` preset).
The panels' typefaces, Latin Modern Sans and Mono, are under the
[GUST Font License](assets/fonts/GUST-FONT-LICENSE.txt).
The icons are [Lucide](https://lucide.dev)'s, under the
[ISC License](assets/fonts/LUCIDE-LICENSE.txt), named through
[IconFontCppHeaders](https://github.com/juliettef/IconFontCppHeaders)
(zlib, [its licence](third_party/IconFontCppHeaders/licence.txt)).
Source meshes are read by [ufbx](https://github.com/ufbx/ufbx) (MIT or public domain,
[its licence](third_party/ufbx/LICENSE)), [fast_obj](https://github.com/thisistherk/fast_obj)
(MIT, [its licence](third_party/fast_obj/LICENSE)) and [cgltf](https://github.com/jkuhlmann/cgltf)
(MIT, [its licence](third_party/cgltf/LICENSE)), and their images by
[stb_image](https://github.com/nothings/stb) (MIT or public domain,
[its licence](third_party/stb/LICENSE)) and [bcdec](https://github.com/iOrange/bcdec)
(MIT or public domain, [its licence](third_party/bcdec/LICENSE)).
