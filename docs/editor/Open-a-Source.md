# Open a source mesh

A `.fbx`, `.obj`, `.glb` or `.gltf` opens as its author saved it: every object,
every triangle and its textures. No Blender, no import and no bake.

```bash
build/default/loupe BistroExterior.fbx
```

**File > Open...**, a double-click in the [Project](../reference/windows/Project.md)
panel and dropping the file on the window do the same. The file is read while
the window goes on, and **Cancel** ends it.

![A made-up courtyard open in Loupe: its objects in the Outliner, the fountain picked](../shots/source.png)

> [!NOTE]
> Loupe draws this view itself, on the graphics card, under one plain light.
> Compare shapes, positions and textures with it, not brightness: only a scene
> shows what the board draws.

| To | Do |
|---|---|
| fly | hold the right button to look around and use W/A/S/D and Q/E, Shift to boost, wheel to adjust speed |
| frame and inspect | F frames the selection, Alt+left-drag orbits, middle-drag pans and the wheel zooms, as in [Scene](../reference/windows/Scene.md) |
| pick an object | click it, or its name in the [Outliner](../reference/windows/Outliner.md); the [Inspector](../reference/windows/Inspector.md) says what it is made of |
| stand up a file that lies on its side | pick another axis under **Up** |
| find textures that are not where the file says | **Locate textures...**, shown while any is missing, then the folder they are in; they are found by name |

Loupe keeps the axis and the folder for each file. To see a source beside the
scene made from it, [compare the two](Compare-with-Source.md).

The bundled demo project contains Git LFS pointers for Bistro and Sponza.
A local build also looks in its pinned autana checkout. It reads a mesh
there only when its SHA-256 matches the pointer, and loads textures beside
that mesh. This leaves the demo copy unchanged. To fetch both meshes and
their textures from the Loupe repository root:

```bash
git -C third_party/autana lfs pull -I "launcher/demo/bistro/source/**,launcher/demo/sponza/source/**" -X ""
```

| Not read | Instead |
|---|---|
| `.blend` | export it from Blender as `.glb` or `.fbx` |
| a `.glb` or `.gltf` compressed with Draco or meshopt | export it without |
| a texture that is neither `.png`, `.jpg` nor a common `.dds` | its material shows its plain colour, and the [Console](../reference/windows/Console.md) names the file |
