# Architecture

```mermaid
flowchart LR
  cli["loupe"] --> window["loupe_window<br/>SDL3 · Vulkan (volk) · Dear ImGui · ImGuizmo · ImPlot<br/>panels · editor"]
  cli --> path["loupe_path<br/>--frame · --compare"]
  cli --> core
  window --> core
  path --> core
  core["loupe_core<br/>Frames · documents · undo · options · pack · tools · library<br/>project · demos · watcher (toml++) · import read"]
  core -- "render_host_*" --> autana["autana::scene_provider<br/>third_party/autana"]
  core -- "pack tool" --> tools["git · build_pack.py · render_compare.py<br/>scene_edit.py · import_edit.py read · bake.py list"]
```

The [architecture explorer](https://jose-villegas.github.io/loupe/) draws every module
and include from the sources, rebuilt on each push to `main`.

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
