# Compare a scene with its source

The scene as the board draws it, and beside it the mesh it was made from,
through the same camera. Playing, seeking and Free view move both.

![Two bumpy balls, as the board draws them and as their source file has them](../shots/compare.png)

Open a `.scene.toml`, then **Compare** in the
[Viewport](../reference/windows/Viewport.md):

| Pick | To see beside it | How it is placed |
|---|---|---|
| **Compare with source** | the source file of every import the scene draws | exactly, each where its object stands |
| **Compare with...** | another version of one, such as the author's original | by the objects both name: the scale and shift that fit them best |
| **Stop comparing** | the scene alone | |

The [Console](../reference/windows/Console.md) says how it was placed, such as
`placed by 1227 shared names, size x62.5`. A file that shares too few names, or
whose objects do not line up, is refused: Loupe does not guess.

> [!NOTE]
> Loupe draws the source under one plain light of its own, while the scene's
> light is baked. Compare shapes, positions and textures, not brightness.

| | |
|---|---|
| A skinned mesh | its source stands in its rest pose |
| Textures not where the file says | [open the file alone](Open-a-Source.md) and pick their folder once; comparing finds them there too |
| The observer | the source follows the scene's camera, not the observer: it hides while the observer is on |
