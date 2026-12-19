# Scene

Open a `.scene.toml` and click **Scene** in the [Viewport](Viewport.md),
or double-click an [Outliner](Outliner.md) row to frame that object.
Scene opens as a tab beside Viewport. Drag the tab to another dock to see both.

![Scene with the nearer of two copies of one mesh selected](../../shots/scene.png)

Click a mesh to select that copy in the Outliner and Inspector. Escape clears
the selection. Double-clicking an object keeps your viewing direction and
adjusts the flight speed to its size. For lights and cameras, Scene frames
the area around their origin.

Hold the **right mouse button** over the picture to look around and fly.
Use W/A/S/D to move, Q/E to descend or climb, and Shift for five times
the speed. Scroll while flying to change the speed shown in the corner.
Release the button to stop. Framing keeps your speed adjustment.

Scroll without a button to zoom. Middle-drag to pan, Alt+left-drag to
orbit around the point in the middle of the view, or Alt+right-drag to zoom.
Press **F** over the picture to frame the selection and set the orbit centre.
Flying leaves the scene camera and its path alone. Switch to Viewport for
handles, Free view and Compare.

Scene draws the original meshes and textures on the GPU at their current
placements. Animated meshes appear in their source pose. Use Viewport to
judge the engine's frame. Packs, recordings and live boards lack the source
references needed to open Scene.
