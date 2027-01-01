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
| fly | hold the right button to look round, fly with W, A, S, D, Q and E and scroll to adjust speed; release it to zoom with the wheel or frame the selection with F |
| pick an object | click it, or its name in the [Outliner](../reference/windows/Outliner.md); the [Inspector](../reference/windows/Inspector.md) says what it is made of |
| stand up a file that lies on its side | pick another axis under **Up** |
| find textures that are not where the file says | **Locate textures...**, shown while any is missing, then the folder they are in; they are found by name |

Loupe keeps the axis and the folder for each file. To see a source beside the
scene made from it, [compare the two](Compare-with-Source.md).

An orange dashed outline follows the visible edges of the picked object.

The meshes of the demo project's Bistro and Sponza, `bistro.obj` and
`sponza.obj`, open once Loupe has fetched them, which it does by itself when
[their scene opens](Compare-with-Source.md).

| Not read | Instead |
|---|---|
| `.blend` | export it from Blender as `.glb` or `.fbx` |
| a `.glb` or `.gltf` compressed with Draco or meshopt | export it without |
| a texture that is neither `.png`, `.jpg` nor a common `.dds` | its material shows its plain colour, and the [Console](../reference/windows/Console.md) names the file |
