# Open a scene

```bash
build/default/loupe third_party/autana/launcher/demo/sponza/sponza.scene.toml
```

Run without a scene, the window opens on the
[Start panel](../reference/windows/Start-Panel.md): autana's demo scenes
to edit ([the demo project](Projects.md#the-demo-project)) or only to view, the
last scenes, recordings and projects opened, and Open... for any other. A scene
picked there opens in a [project](Projects.md) around its folder, with the
scene's own defaults. The Frame debugger's **Scenes** goes back to the panel,
ending a live board first ([View a board](../board/View-a-Board.md)).

A `.scene.toml`'s pack builds while the window goes on: the Viewport says how
long it has run, and **Cancel** ends the build. A scene asked for meanwhile
takes its place. A demo scene nobody edited needs no build: it opens on the
pack the download ships. Packages' Refresh and Use for this project, and undo, wait for
the build to end.

## Files of another autana

A scene can hold a setting this Loupe's autana does not know, because another
version wrote it or an edit broke it. Loupe then says the files are not in the
form it reads, with the file and the setting, and **Open demo project** opens
this Loupe's own demos instead.

## A checkout of another autana

A `.scene.toml` opens through the pack its project's autana builds: the
bundled one, unless the project names a checkout
([Settings](../reference/Settings.md)), which this Loupe must read. Before
that checkout's `build_pack.py` runs, each `#define NAME_VERSION N` in its
`launcher/main` headers is held against this Loupe's autana's. A difference
refuses the scene, naming the checkout, its commit and date, and each format:

```text
~/autana (autana 5fb257517 of 2026-11-02) writes packs in formats this Loupe does not read:
  - ANIM_TRACKS_VERSION 3, where this Loupe reads 4
  - LCOL_VERSION 1, where this Loupe reads 2
  - SCENE_ASSET_VERSION 5, where this Loupe reads 9
update that checkout, or use the autana bundled with Loupe (23ed258ee): remove the project's autana
```

A checkout newer on every format says instead to update Loupe from
[About](../reference/windows/About.md), or, in a source build, to move its
`third_party/autana` up. A format only one side defines is not compared, nor
is an entry that carries no version.

Under the refusal, **Open Packages** opens [Packages](../reference/windows/Packages.md)
on that checkout, where Refresh brings it up to its upstream and opens the
scene again. **Use bundled** removes the checkout from the project instead,
and the scene opens on the autana bundled with Loupe.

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
