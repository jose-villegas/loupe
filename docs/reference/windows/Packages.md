# Packages

The copies of autana whose tools and renderer Loupe runs, and Refresh to bring one up to
date. **Window > Packages** or Ctrl+Shift+P shows and hides it. A scene
refused for its checkout's pack formats offers **Open Packages**, which opens
it on that checkout.

![Packages over the water sample: the bundled autana, its formats this Loupe's](../../shots/packages.png)

| Column | Is |
|---|---|
| Package | `autana` |
| Copy | `bundled`, the autana this Loupe is built against, or a checkout's folder |
| Commit | `Needs trust` until you trust the checkout; `Building...` while Loupe prepares its renderer; then its commit and date, with `clean`, `changes` or `not-git` |
| Formats | `match`, differences from what the loaded renderer reads, or an incompatible interface and which side to update |
| Used by | open and recent projects that name this copy, even before you trust it |

A click on a row selects it; Packages opens on the checkout a refusal named,
else the open project's. Under the list, the selected copy's folder and its
changed files:

| Control | Does |
|---|---|
| Refresh | brings a trusted checkout up to its upstream, as below; the bundled autana has none |
| Use for this project | prepares the checkout's renderer, then switches the tools and writes the choice to `loupe.project.toml`, one undo step (an untitled project keeps it in memory); the scene opens again unless it has unsaved changes |
| Trust this checkout | lets this folder's build scripts run and its native code load into Loupe, including after updates; saved in your settings (`trusted-renderers.txt`), never in the project |
| Use bundled for this project | on the row of the checkout the open project uses: removes `autana` from its `loupe.project.toml`, one undo step, so its tools are the bundled autana's again, and the scene opens again |

The bundled renderer needs no compiler. To use a development checkout, put
Git, GCC and G++ (MinGW-w64 on Windows), CMake and Ninja on `PATH`. Only
trust folders whose code you would run yourself.

For a checkout that needs your trust, choose **Use for this project**, check
the folder and choose **Trust this checkout**. Packages shows a moving bar during
configuration, which then fills with the build steps Ninja reports. A waiting scene
shows the same progress and offers **Open Packages**. **Cancel** in either
place stops the build without switching renderers. Packages explains failures;
see the [Console](Console.md) for details.
The package cache keeps the
result by checkout, commit and changes under `launcher` and `third_party`,
including nested checkouts. A new build removes older, unused builds of
uncommitted changes. A failed build leaves the previous choice in place.

“Not compatible with this Loupe version” means the checkout lacks the host
library, its interface is outside Loupe's range, or the two disagree on a
shared type. Update the side named in the row. A pack can still need another
autana even when the version numbers match.

```mermaid
flowchart LR
    R[Refresh] --> X[the open scene closes,<br/>if it builds from it]
    X --> C{changes, no git-lfs,<br/>no branch, no upstream?}
    C -- yes --> N[refused: says which] --> O
    C -- no --> F[fetch] --> D{diverged?}
    D -- yes --> N
    D -- no --> M[fast-forward] --> S[submodules updated] --> O[the scene opens again]
```

A checkout that is a submodule moves the repository holding it: its button
says **Refresh (moves FOLDER)**, and the refusals hold for both. Refresh asks
you to trust that folder separately because Git can run its hooks. A scene
opened while Refresh runs is refused until it ends, and while a scene's pack
builds, Refresh and Use for this project wait for it. autana keeps its large
files in Git LFS, so Refresh also needs `git-lfs` on `PATH` and moves nothing
without it; building a checkout's renderer does not. The bundled autana moves
with Loupe, from [About](About.md): each Loupe carries its own as
`packages/autana-<commit>.tar.gz` and unpacks it on first use into
`%LOCALAPPDATA%\Loupe\packages\autana@<commit>` (`$XDG_DATA_HOME/loupe/packages`,
`~/.local/share/loupe/packages`, on Linux), never fetching it. A removed
folder is unpacked again. Each git line goes to the
[Console](Console.md).

See also: [Open a scene](../../editor/Open-a-Scene.md#a-checkout-of-another-autana).
