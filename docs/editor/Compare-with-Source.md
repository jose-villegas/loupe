# Compare a scene with its source

The scene as the board draws it, and beside it the mesh it was made from,
through the same camera. Playing, seeking and Free view move both.
In Free view, right-drag on either image to look around. Scroll over either
image to adjust flight speed.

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

The source starts under a single preview light. Turn on **Path trace** to
compare lighting as well.

| | |
|---|---|
| A skinned mesh | its source stands in its rest pose |
| Textures not where the file says | [open the file alone](Open-a-Source.md) and pick their folder once; comparing finds them there too |
| The observer | the source follows the scene's camera, not the observer: it hides while the observer is on |

## Path trace

Pause playback and turn on **Path trace** above Compare or in the
[Scene](../reference/windows/Scene.md) tab. Each view has its own switch.
While you move, Loupe shows the fast preview. Stop to let the reference
accumulate up to 64 samples per pixel. The counter restarts after a move,
resize or placement change.

**Scene** beside the count means the reference uses the scene's lights,
including lights marked for baking. **Studio** means the file has no light rig,
so Loupe supplies a sky and sun. Shadows, sky visibility and two diffuse bounces
are traced through the original textured triangles. An automatic denoiser
smooths indirect light across nearby surfaces with similar normals, leaving
texture detail and direct shadows intact. It fades as samples accumulate.
The engine's baked mesh and the source can differ in shape, material and
brightness.

Tracing loads a CPU copy of the sources and runs in the background. The first
sample can take longer on large meshes. Switch it off to release that copy.
No bake files, scene edits or hardware ray tracing support are required.
