# Open a scene

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml
```

![Sponza opens with Move selected and the Viewport following the camera](../shots/sponza-open.png)

Run without a scene, the window opens on the
[Start panel](../reference/windows/Start-Panel.md): autana's demo scenes
as [a project to edit](Projects.md#the-demo-project), the projects opened last,
then Open... and the last files for a single scene, pack or recording. A file
picked there opens in a [project](Projects.md) around its folder, as you last
left it. **File > Close Project** goes back to the panel,
ending a live board first ([View a board](../board/View-a-Board.md)).

A `.scene.toml`'s pack builds, and its objects, camera paths and timelines are
read beside it, while the window goes on: the Viewport says how long that has
run, and **Cancel** ends it. A scene asked for meanwhile takes its place. A demo
scene nobody edited needs no build, only the read: it opens on the pack the
download ships. Packages' Refresh and Use for this project wait for both to end.

## As you left it

A project opens with the scene last open in it, its folders folded as they
were. A scene opens at its start, seen as you left it:

- through the camera you chose, or from where you had flown. The camera's
  button is then unlit, and one click returns to it
- with its debug view, Textures, Marks, Show origin and selected object
- and [Scene](../reference/windows/Scene.md) where you last flew it

A camera no longer in the scene gives the scene's own, and `--camera` goes
before both. None of this is in the project's files: it is in
[the settings folder](../reference/Settings.md#the-settings-folder).

## Files of another autana

A scene can hold a setting this Loupe's autana does not know, because another
version wrote it or an edit broke it. Loupe then says the files are not in the
form it reads, with the file and the setting, and **Open demo project** opens
this Loupe's own demos instead.

## A checkout of another autana

A `.scene.toml` opens through the pack its project's autana builds: the
bundled one, unless you chose another in
[Packages](../reference/windows/Packages.md#which-autana-a-project-uses). Where
the project's file names a folder, or you have not trusted the one you chose,
the Viewport asks first. Loupe then builds and loads that autana's renderer
without rebuilding the editor.

Before building the pack, Loupe compares the checkout's format versions
with its renderer's. When opening a `.apak`, the renderer itself decides
whether it can read the contents. If it refuses, try the autana that wrote
the pack.

Under the refusal, **Open Packages** opens [Packages](../reference/windows/Packages.md)
on that checkout, where Refresh brings it up to its upstream and opens the
scene again. **Use bundled** puts the project back on the autana bundled with Loupe
instead, and the scene opens on that.

## Step through the frames

Use [Timeline](../reference/windows/Timeline.md) below the
[Viewport](../reference/windows/Viewport.md):

1. **Play** steps one frame per display refresh.
2. Step with the arrows or drag the ruler to seek in seconds. To go to a
   frame by number, choose **Window > [Frame debugger](../reference/windows/Frame-Debugger.md)**.
3. The Viewport's view menu draws the same frame again under another debug view, such as
   [`wireframe`](../reference/windows/Viewport.md#wireframe).

## Look from elsewhere

Hold the right button over the picture to look around. Fly with W/A/S/D,
descend with Q and climb with E. Click the camera name to return. You can
watch playback from either position, even in a pack opened on its own.

A view that draws the frame a second time from elsewhere, such as `cull`,
shows an **observer** checkbox. While it is on, the timeline pauses and the
shown frame is drawn again from a camera you fly, the frame's own camera left
where its path put it; its keys are in [Shortcuts](../reference/Shortcuts.md).
Unticked, or with another view picked, the frame is the straight run's again.

## Console

**Window > Console** (Ctrl+Shift+C) shows what Loupe and the tools it runs
said; its filter and buttons are in
[Console](../reference/windows/Console.md). Every line also goes to `loupe.log`
in the [settings folder](../reference/Settings.md).

![The Console filtered to the line a scene's opening logs](../shots/console.png)

On Windows `loupe` opens no console window. Run from a terminal, its errors,
usage and `--version` still print there, after the prompt, since the terminal
does not wait for a window program.
