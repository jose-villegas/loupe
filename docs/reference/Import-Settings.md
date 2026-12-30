# Import settings

What the [Inspector](windows/Inspector.md) shows for a mesh import
(`.import.toml`) picked in the [Project](windows/Project.md) panel, or for the
source (`.obj`, `.glb`, `.gltf`, `.blend`) an import reads. The settings come
from autana's `import_edit.py read`, and they are read-only.

| ![bistro.import.toml selected: its rows and the scene that uses it](../shots/import-settings.png) | ![bistro.obj selected: the settings of the import that names it](../shots/import-source.png) |
|---|---|
| An import: its last tables, and Used by | Its source: the same import, from the top |

| Part | Shows |
|---|---|
| Import | for a source: the import whose `[source].path` names it, as a list when several do; the Inspector says so when none does |
| validity | `valid` in green, or in red the reason autana's import checks refuse the file, such as an unknown key; the rows still show |
| tables | each table in the file's order under its name, one row per key the file sets, its value as the file writes it. An inline table is a table of its own (`geometry.simplify`), and each `[[variants]]` one, `variants[0]` first |
| Used by | the scenes whose mesh or skinned renderers name the import, each a link that opens it |

A value too long for the panel ends in an ellipsis. Hovering shows it whole,
with its line in the file, and a click copies it. Only the keys the file sets
show, not the defaults of those it leaves out. Each selection reads the file
once, and again after any change under the project's roots. A bar stands in for
the rows while it is read, and the window goes on.

What each key means is autana's: [Mesh import](../../third_party/autana/docs/render/offline/Mesh-Import.md).
