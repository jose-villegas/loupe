# Asset kinds

The kinds of file the [Project](windows/Project.md) panel names, each read from
the file's name alone, its case ignored; no file is opened to tell. The icon is
[Lucide](../../assets/fonts/LUCIDE-LICENSE.txt)'s. Each format is autana's, and its page
there holds its keys.

| Kind | Files | Icon | In Loupe | Format |
|---|---|---|---|---|
| scene | `.scene.toml` | ![](../icons/clapperboard.svg) | double-click opens it; its pack is built first | [Scene files](../../third_party/autana/docs/render/scene/Scene-Files.md) |
| import | `.import.toml` | ![](../icons/file-input.svg) | the Inspector shows its [settings](Import-Settings.md) and the scenes that use it | [Mesh import](../../third_party/autana/docs/render/offline/Mesh-Import.md) |
| source | `.fbx`, `.obj`, `.glb`, `.gltf`, `.blend` | ![](../icons/box.svg) | double-click [opens it](../editor/Open-a-Source.md), all but a `.blend`; the Inspector shows the settings of the import that names it | [Mesh import](../../third_party/autana/docs/render/offline/Mesh-Import.md) |
| texture | `.textures.toml`, `.png`, `.jpg` | ![](../icons/image.svg) | listed | [Image entries](../../third_party/autana/docs/assets/Image-Entries.md) |
| animation | `.anim.toml` | ![](../icons/spline.svg) | listed in lilac | [Animation tracks](../../third_party/autana/docs/render/animation/Animation-Tracks.md) |
| keys | `.keys.toml` | ![](../icons/spline.svg) | listed in gold; edit a camera's keys from the scene ([Camera paths](../editor/Camera-Paths.md)) | [Animation tracks](../../third_party/autana/docs/render/animation/Animation-Tracks.md) |
| probes | `.probes.toml` | ![](../icons/lightbulb.svg) | [edit the settings](windows/Inspector.md#probe-settings) and see the baked light grid | [SH probes](../../third_party/autana/docs/render/offline/SH-Probes.md) |
| pack | `.apak` | ![](../icons/package.svg) | double-click opens it, without the editor | [Building packs](../../third_party/autana/docs/assets/Building-Packs.md) |
| recording | `.framerec` | ![](../icons/circle-dot.svg) | listed | [Frame record format](../../third_party/autana/docs/tools/Frame-Record-Format.md) |
| other | any other file | ![](../icons/file.svg) | shown dimmed, without a kind, never opened | |

Files and folders whose names start with a dot are left out.
