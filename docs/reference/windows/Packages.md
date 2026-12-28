# Packages

The copies of autana Loupe knows, which one the open project uses, and Refresh
to bring one up to date. **Window > Packages** or Ctrl+Shift+P shows and hides it.

![Packages with its three kinds of row: the autana bundled with Loupe, one added by the user and one a project's file names, over Add...'s field](../../shots/packages.png)

| Column | Is |
|---|---|
| autana | `bundled`, the autana this Loupe is built against, or a folder's name |
| Comes from | `bundled with Loupe`, `added by you`, or `named by project X`, whose `loupe.project.toml` names the folder; both when both |
| Commit | the last commit, its date, its branch with `clean` or `changes`, and its subject; `not-git` outside a clone; `Needs trust` until you trust the folder, as Loupe runs no git there before; empty for one it cannot use. The bundled autana has its commit alone |
| Formats | `match`, differences from what the loaded renderer reads, or why this Loupe cannot use it |
| Used by | the open and recent projects that run this copy |

Loupe looks for autanas nowhere else: a row is the bundled one, one you added
or one a project's file names. A click selects it, and shows its folder and
changed files:

| Control | Does |
|---|---|
| Add... | shows a field for an autana's folder on this disk |
| Folder, Browse... | the folder, typed, pasted or picked |
| Add | puts it in the list. A folder that is no autana is refused, saying what is missing. A git address is not taken yet: clone it, then add the folder |
| Remove | on a row you added: takes it off the list, forgets that you trusted it, and puts the projects using it back on the bundled autana. The folder stays on disk |
| Use for this project | makes the row the open project's autana, on the bundled row too; the scene opens again unless it has unsaved changes |
| Remove the line from the file | on the folder the open project's `loupe.project.toml` names: takes its `autana` line out, leaving the rest of the file as it was |
| Trust this checkout | lets this folder's build scripts run and its native code load into Loupe, including after updates |
| Refresh | brings a trusted checkout up to its upstream, as below; the bundled autana has none |

## Which autana a project uses

That is your choice, and you can change it here at any time. Loupe keeps it in your
[settings](../Settings.md), with the folders you added and trusted, and never
writes it to the project's file. A project you have chosen nothing for runs
the bundled autana.

A project's file may name a folder, as older versions of Loupe wrote it. Loupe
does not follow it by itself: the [Viewport](Viewport.md) says which folder the
file names and what trusting it means, and asks. It asks the same about a
folder you chose and have not trusted. Until you answer, no scene opens, no
mesh is imported and nothing in the folder runs. A link or junction is trusted for the folder it
leads to, which the question names; led elsewhere later, it asks again.

| Answer | Does |
|---|---|
| Trust and use it | trusts the folder, prepares its renderer and makes it your choice; **Use it** when you trusted it before |
| Use bundled | makes the bundled autana your choice |
| Also remove this line from loupe.project.toml | with either, takes the line out of the file |

## Prepare a renderer

The bundled renderer needs no compiler. To use a development checkout, put
Git, GCC and G++ (MinGW-w64 on Windows), CMake and Ninja on `PATH`. On
Windows a checkout whose path has letters outside ASCII needs CMake 4.2 or
newer. Only trust folders whose code you would run yourself.

**Use for this project** asks for your trust first where a folder needs it, then
prepares the renderer. Packages shows a moving bar during configuration, which then fills with the build steps Ninja reports. A waiting scene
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

## Refresh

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
