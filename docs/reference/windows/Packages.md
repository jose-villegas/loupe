# Packages

The copies of autana Loupe knows, which one the open project uses, Add... to
bring one in from a folder or a git address, and Refresh and Update to move one
forward. **Window > Packages** shows it, Ctrl+Shift+P shows and hides it.

![Packages with its three kinds of row: the autana bundled with Loupe, one added by the user and one a project's file names, over Add...'s field](../../shots/packages.png)

| Column | Is |
|---|---|
| autana | `bundled`, the autana this Loupe is built against, or a folder's name |
| Comes from | `bundled with Loupe`, `added by you`, the git address Loupe fetched it from, or `named by project X`, whose `loupe.project.toml` names it; both when both |
| Commit | the last commit, its date, its branch with `clean` or `changes`, and its subject; `not-git` outside a clone; `Needs trust` until you trust the folder, as Loupe runs no git there before, except in one it fetched itself; empty for one it cannot use. A fetched tag is `tag NAME`. The bundled autana has the commit it was built from, its date and its subject |
| Formats | `match`, differences from what the loaded renderer reads, or why this Loupe cannot use it |
| Used by | the open and recent projects that run this copy |

Loupe looks for autanas nowhere else: a row is the bundled one, one you added
or had fetched, or one a project's file names. A click selects it, and shows its
folder and changed files:

| Control | Does |
|---|---|
| Add... | shows a field for an autana's folder on this disk, or its [git address](#fetch-an-autana) |
| Folder or git address, Browse... | either, typed or pasted; or a folder, picked |
| Add | puts a folder in the list, or asks what is at an address. What is neither is refused, saying what is missing |
| Branch or tag, Fetch | what an address offers, and bringing the picked one in |
| Remove | on a row you added: takes it off the list, forgets that you trusted it, and puts the projects using it back on the bundled autana. The folder stays on disk; one Loupe fetched is deleted |
| Delete it all, Keep it | what Remove asks when a folder Loupe fetched holds changes, files or commits of yours |
| Use for this project | makes the row the open project's autana, on the bundled row too; the scene opens again unless it has unsaved changes |
| Remove the line from the file | on the folder the open project's `loupe.project.toml` names: takes its `autana` line out, leaving the rest of the file as it was |
| Trust this checkout | lets this folder's build scripts run and its native code load into Loupe, including after updates |
| Refresh | brings a trusted checkout up to its upstream, as below; the bundled autana has none |
| Update | on a fetched branch: brings what its newest commit adds and says which commit it is. A copy with changes of yours is not moved. A fetched tag or commit stays where it is |
| Update to …, Not now | moves the copy to the commit Update found, whose code then runs with your permissions if you trust the copy; or leaves it |

## Fetch an autana

Any address `git clone` takes over https, over ssh or from this disk will do:
`https://HOST/OWNER/autana.git`, `git@HOST:OWNER/autana.git`,
`file:///srv/autana.git`, or the path of a repository. `#` and a branch, a tag
or a commit after it picks that one; without it the repository's default branch
is picked. Give a commit no branch or tag stands at by its whole hash.

Loupe asks Git what is there and shows its branches and tags. **Fetch** brings
the picked one's files at that one commit, without history, submodules or Git
LFS files, none of which a renderer needs: about 125 MB for autana. An autana this
Loupe cannot load is refused before that, where the host can send a part of a
repository, as GitHub does. **Cancel** stops at any time and leaves nothing
behind. Nothing of it runs until you trust it.

It needs Git on `PATH`, and signs in as Git does: with your credential helper,
which may open a window of its own, or your SSH agent. Loupe never asks for a
password itself, so an SSH key with a passphrase has to be in the agent, and a
host SSH has not met has to be accepted in a terminal first. `http://` and
`git://` are not taken: anyone on the way could change the code. A password in
an https address (`https://NAME:PASSWORD@HOST/...`) goes to Git for that fetch
alone, and to that host alone. Loupe keeps, shows and logs the address without
it, so a later Update signs in with your credential helper. An address with an
`@` behind its host, where an unescaped `/` in a password puts it, or with a
`?`, is refused unasked: write `/` as `%2F` and `@` as `%40`. A branch or tag
with an `@` in its name is picked from the list instead. A repository that
names its commits by SHA-256 cannot be fetched.

What did not work is said in red, the reason first, such as `Nothing answers at
github.com`, `Loupe cannot write: the disk is full` or `Not found: git`;
hovering it shows what to do and the full paths.

A fetch or an Update that cannot write or delete every file it has to, as on a
full disk or with a file open in another program, is refused, naming the file.
The copy goes back to the commit it was at. Where that file stops this too,
Loupe says so, and finishes the next time it looks at the copy, as it does
with an Update that ended with Loupe. A file you changed in between is never
overwritten: Loupe names it and waits until you have moved or deleted it.

To import meshes with a fetched autana's own `mesh_import.py` in a terminal, run
`git submodule update --init third_party/upstream/meshoptimizer` in its folder
first.

Fetched autanas are in `fetched` beside the unpacked ones (below), each in a
folder named `REPOSITORY@BRANCH`.

## Which autana a project uses

That is your choice, and you can change it here at any time. Loupe keeps it in your
[settings](../Settings.md), with the folders you added and trusted, and never
writes it to the project's file. A project you have chosen nothing for runs
the bundled autana.

A project's file may name a folder, as older versions of Loupe wrote it, or a
git address. Loupe does not follow either by itself: the
[Viewport](Viewport.md) says what the file names and what trusting it means,
and asks. It contacts an address only once you press **Fetch...**, and asks
about the folder it was fetched into after that. It asks the same about a
folder you chose and have not trusted. Until you answer, no scene opens, no
mesh is imported and nothing in the folder runs. A link or junction is trusted for the folder it
leads to, which the question names; led elsewhere later, it asks again.

| Answer | Does |
|---|---|
| Fetch... | for an address: shows what is there, in Packages |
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
place stops the build without switching renderers. A build that fails is said in
red, such as `Renderer not built: the disk is full`; hovering it shows more, and the
[Console](Console.md) has all of it.
The package cache keeps the
result by checkout, commit and changes under `launcher` and `third_party`,
including nested checkouts. A new build removes older, unused builds of
uncommitted changes. A failed build leaves the previous choice in place.

“Not compatible with this Loupe version” means the checkout lacks the host
library, its interface is outside Loupe's range, or the two disagree on a
shared type. Update the side named in the row. A pack can still need another
autana even when the version numbers match.

## Refresh

If Refresh closes the scene, Loupe [asks about unsaved changes](Saving.md) first.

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
