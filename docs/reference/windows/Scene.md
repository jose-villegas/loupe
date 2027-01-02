# Scene

Open a `.scene.toml` and click **Scene** in the [Viewport](Viewport.md),
choose **Window > Scene**, or double-click an [Outliner](Outliner.md) row to
frame that object.
Scene opens as a tab beside Viewport, where you last flew it. Drag the tab to another dock to see both.
**Cancel** ends a long read of the sources; click **Scene** to read them again.

![Scene with the nearer of two copies of one mesh selected](../../shots/scene.png)

- **Select:** Click a mesh to select that copy in the Outliner and Inspector,
  or an icon to select a camera, light or group.
  An orange dashed outline follows the selected mesh's visible edges.
  Escape clears the selection.
- **Look**, **Move**, **Rotate**, **Scale** (Q/W/E/R), **Local axes**:
  the [Viewport's tools](Viewport.md), shared with Scene. Drag a handle
  over either picture to move the selection in both. One drag takes one undo.
- **Frame:** Double-click an Outliner row, or release the right button and
  press **F** over Scene to frame the selection. Framing sets the orbit centre
  and scales flight speed to the object, keeping your viewing direction and
  wheel adjustment. For lights and cameras, Scene frames the area around their origin.
- **Fly:** Hold the right button to look around. W/A/S/D move, Q/E descend
  or climb, and Shift gives five times the speed. Scroll to adjust the speed
  shown in the corner. Release the button to stop.
- **Inspect:** Scroll to zoom, middle-drag to pan, Alt+left-drag to orbit
  or Alt+right-drag to zoom.
- **Copy Shot:** Copy the displayed picture with its own camera and pixel size, without selection marks.
  See [replaying a shot](Viewport.md#copy-shot) for the pose and size limits.
- **Marks**, **Show origin:** The Viewport's own switches for
  [the icons and the world's axes](Viewport.md#marks).
- **Path trace:** [Refine the lighting](../../editor/Compare-with-Source.md#path-trace)
  while flying on supported GPUs. Copy Shot includes the current result and its sample count.

The cube in the corner shows which way you look.

Flying leaves the scene camera and its path alone. Switch to Viewport for
the scene camera and Compare.

Scene draws the original meshes and textures on the GPU at their current
placements. Animated meshes appear in their source pose. Use Viewport to
judge the engine's frame. Packs, recordings and live boards lack the source
references needed to open Scene.

Loupe cannot read a `.blend`, and draws the `.glb` of the same name beside it.
Without one, a line above the picture names the `.blend`, and framing its
object shows the area around its origin.
