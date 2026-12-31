# Compare a scene with its source

The scene as the board draws it, and beside it the mesh it was made from,
through the same camera. Playing, seeking and flying move both.
Hold the right button over either image to look around, fly with W/A/S/D
and Q/E, and scroll to adjust flight speed.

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

The source of a demo scene is large, so Loupe does not carry it: it fetches it
in the background when the scene opens, once (Bistro 32 MB, Sponza 80 MB). A bar
beside **Compare** shows how far it is, and its **Cancel** ends it. The scene can
be used meanwhile.

![Bistro open while its source is fetched: a bar at 40% with Cancel](../shots/compare-fetching.png)

| | |
|---|---|
| **Compare with source** before it is there | shows the bar, then the source by itself |
| Offline, or a download that failed | the scene works as ever; Compare says why there is no source, and tries again each time you ask |
| Later scenes and Loupe updates | use the one kept; it is fetched again only when the demo's source changes |

It is kept beside Loupe's [packages](../reference/windows/Packages.md), not in
your demo project, whose files stay as they are.

The source starts under a single preview light. Turn on **Path trace** to
compare lighting as well.

| | |
|---|---|
| A skinned mesh | its source stands in its rest pose |
| A `.blend` | Loupe cannot read it, and draws the `.glb` of the same name beside it. Without one, a line above the pictures names the `.blend` and the rest is shown; a scene of nothing else is refused |
| Textures not where the file says | [open the file alone](Open-a-Source.md) and pick their folder once; comparing finds them there too |
| The observer | the source follows the scene's camera, not the observer: it hides while the observer is on |

## Path trace

![Bistro's cafe, as the board draws it and beside it the original, path traced](../shots/compare-bistro.png)

Turn on **Path trace** above Compare or in the
[Scene](../reference/windows/Scene.md) tab. Each view has its own switch.
The label beside it shows which renderer is active:

- **GPU** uses Vulkan ray queries. During movement it traces
  one bounce at half width and height. When the view settles, it switches
  to full resolution and two bounces.
- **CPU** is the fallback when the device lacks ray queries or the scene
  exceeds its limits. It shows the raster preview during movement and traces
  in the background once the view settles.

Each view accumulates up to 64 samples per pixel, even during playback.
The counter restarts when the camera, an object's placement, a light or
the image size changes.

**Scene** beside the count means the reference uses the scene's lights,
including lights marked for baking. **Studio** means the file has no light rig,
so Loupe supplies a sky and sun. Shadows, sky visibility and two diffuse bounces
are traced through the original textured triangles. An automatic denoiser
smooths indirect light across nearby surfaces with similar normals, leaving
texture detail and direct shadows intact. It fades as samples accumulate.
The engine's baked mesh and the source can differ in shape, material and
brightness.

The GPU reuses the loaded mesh and textures. The CPU loads its own copy.
The first sample can take longer while Loupe prepares the scene. Switch off
tracing to release its extra memory. Neither mode edits the scene or needs a bake.
