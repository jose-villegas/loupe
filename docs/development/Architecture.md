# Architecture

```mermaid
flowchart LR
  cli["loupe"] --> window["loupe_window<br/>SDL3 · Vulkan (volk)<br/>panels · editor · source view"]
  cli --> path["loupe_path<br/>--frame · --compare"]
  cli --> core
  window --> draw["loupe_draw<br/>Vulkan (volk) · source mesh drawing"]
  window --> ui["ui<br/>Dear ImGui · ImGuizmo · ImPlot"]
  draw --> core
  path --> core
  core["loupe_core<br/>Frames · documents · undo · options · pack · tools · library<br/>project · demos · watcher (toml++) · import read<br/>source meshes (ufbx · fast_obj · cgltf)"]
  core -- "autana_render_library" --> autana["autana_render<br/>bundled or trusted checkout"]
  core -- "pack tool" --> tools["git · build_pack.py · render_compare.py<br/>scene_edit.py · import_edit.py read · bake.py list"]
```

| Package | Provides |
|---|---|
| [`ui`](../../packages/ui/README.md) | Shared controls, dialogs, fonts, icons and theme. Asset colours, component icons and window IDs belong to `src/window`. |

The [architecture explorer](https://jose-villegas.github.io/loupe/) draws every module
and include from the sources, rebuilt on each push to `main`.

## A project's renderer

The scene and stream providers live in a shared library, not in Loupe.
The bundled `autana-render-<commit>.dll` (on Linux, `.so`) sits beside the
tools archive in `packages/`. Both names carry the autana commit so a window
open during an update cannot load a different revision's renderer.

`src/packages/render_build.cpp` builds a trusted checkout's own target.
`src/engine/renderer.cpp` checks the exported C table's interface, signatures, sizes
and field offsets before any call. Its format rows travel with the reader.
`src/engine/autana.hpp` is the only engine include.

The worker passes a library handle with the built pack. Only the drawing
thread switches dispatch, between runs. Checkpoints, tunables, the frame
watch and its allocator wrapping belong to the module. Closing the scene
finishes the watch before the last handle can unload the library.

## A source mesh

`read_source()` in `src/source/source_mesh.hpp` reads a `.fbx`, `.obj`, `.glb` or
`.gltf` whole, with no GPU and no engine. One reader per library fills one
`MeshBuilder`, so every format ends as the same `SourceMesh`.

```mermaid
flowchart LR
  fbx[".fbx"] -- ufbx --> builder["MeshBuilder<br/>equal corners become one vertex"]
  obj[".obj"] -- fast_obj --> builder
  gltf[".glb · .gltf"] -- cgltf --> builder
  builder --> mesh["SourceMesh<br/>a range per object and material<br/>each triangle's row in the file"]
  mesh --> align["align_by_name()<br/>lays one version over another"]
  mesh --> texels["read_images()<br/>.dds as it is · .png and .jpg by stb_image"]
  mesh --> view["MeshDrawing<br/>the GPU's copy, drawn through a camera"]
  texels --> view
  view --> shown["the Viewport's picture"]
  view --> rows["each pixel's triangle"] --> picked["the object clicked"]
```

`MeshDrawing` in `src/draw` needs a Vulkan device and a camera, and nothing of
the window, SDL or ImGui; it keeps the mesh's objects and rows, the GPU its
vertices and images. `MeshView` in `src/window/mesh_view.hpp` gives it its
turn ahead of ImGui's pass and shows its image. It never stands in for autana,
which draws whatever shows what the board does.

Its two shaders are GLSL in `src/draw/shaders`, each kept
with its compiled form: `tools/shaders/compile.py` writes it after an edit, and
the `shaders_current` test holds the two together.

`CompareView` in `src/window/compare_view.hpp` stands one beside the engine's
frame. It takes the camera from `Frames::view_camera()` and each object's place
from `Frames::world()`, so the two cannot drift apart, and draws again only when
the engine has.

## A demo project refreshed

A demo project opens by `refresh_demos()` in `src/project/demos.cpp`. The
person's folder moves only once the new copy is whole, and goes only once the
new one is in its place. Should a rename back fail, the window says where the
old copy is.

```mermaid
flowchart LR
  differ{"this Loupe's demos<br/>differ from the copy's?"} -- no --> current([open it])
  differ -- yes --> made["make a new copy beside it"]
  made --> edited{"any file edited?"}
  edited -- yes --> kept([remove the new copy:<br/>open the edited one, offer a fresh one])
  edited -- no --> aside["rename the copy aside"]
  aside -- "cannot: in use" --> kept2([remove the new copy:<br/>open the old one, say why])
  aside --> again{"edited while it moved?"}
  again -- yes --> undo["rename it back"] --> kept
  again -- no --> place["rename the new one into its place"]
  place -- cannot --> back["rename the old one back"] --> kept2
  place --> gone([remove the old one,<br/>open the new one])
```
