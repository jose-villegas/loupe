# Open a scene

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml
```

Run without a scene, the window opens on the
[Start panel](../reference/windows/Start-Panel.md): the sample packs, the last
scenes and projects opened, and Open... for any other. A scene picked there
opens in a [project](Projects.md) around its folder, with the scene's own
defaults. The Frame debugger's **Scenes** goes back to the panel.

## Step through the frames

The [Frame debugger](../reference/windows/Frame-Debugger.md) drives the
[Viewport](../reference/windows/Viewport.md):

1. **Play** steps one frame per display refresh.
2. The arrows and the timeline seek; a frame sought is the frame stepping
   straight there drew.
3. The view picker draws the same frame again under another debug view.

## Look from elsewhere

A view that draws the frame a second time from elsewhere, such as `cull`,
shows an **observer** checkbox. While it is on, the timeline pauses and the
shown frame is drawn again from a camera you fly, the frame's own camera left
where its path put it. W, A, S, D, Q and E fly it, a right drag looks round,
and the wheel scales the speed ([Shortcuts](../reference/Shortcuts.md)).

autana's `fly_motion` flies it. Each move costs one engine frame, from a
checkpoint held just before the shown frame. Unticked, or with another view
picked, the frame is the straight run's again.

## Console

**Window > Console** (Ctrl+Shift+C) shows what Loupe and the tools it runs
said, warnings in yellow and errors in red; its filter and buttons are in
[Console](../reference/windows/Console.md). Every line also goes to `loupe.log`
in the [settings folder](../reference/Settings.md).

![The Console filtered to the line a scene's opening logs](../shots/console.png)

On Windows `loupe` opens no console window. Run from a terminal, its errors,
usage and `--version` still print there, after the prompt, since the terminal
does not wait for a window program.
