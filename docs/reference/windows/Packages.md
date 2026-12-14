# Packages

The copies of autana whose tools Loupe runs, and Refresh to bring one up to
date. **Window > Packages** or Ctrl+Shift+P shows and hides it. A scene
refused for its checkout's pack formats offers **Open Packages**, which opens
it on that checkout.

![Packages over the water sample: the bundled autana, its formats this Loupe's](../../shots/packages.png)

| Column | Is |
|---|---|
| Package | `autana` |
| Copy | `bundled`, the autana this Loupe is built against, or a checkout's folder |
| Commit | its commit and date, then `clean`, `changes` or `not git` |
| Formats | `match`, or each pack format it writes at another version than this Loupe reads |
| Used by | the open and recent projects whose tools run from it |

A click on a row selects it; Packages opens on the checkout a refusal named,
else the open project's. Under the list, the selected copy's folder and its
changed files:

| Control | Does |
|---|---|
| Refresh | brings the selected checkout up to its upstream, as below; the bundled autana has none |
| Use for this project | on a checkout's row: runs the open project's tools from it and writes it to `loupe.project.toml`, one undo step (an untitled project keeps it in memory); the open scene opens again over it unless it has unsaved changes |
| Use bundled for this project | on the row of the checkout the open project uses: removes `autana` from its `loupe.project.toml`, one undo step, so its tools are the bundled autana's again, and the scene opens again |

```mermaid
flowchart LR
    R[Refresh] --> X[the open scene closes,<br/>if it builds from it]
    X --> C{changes, no branch,<br/>no upstream?}
    C -- yes --> N[refused: says which] --> O
    C -- no --> F[fetch] --> D{diverged?}
    D -- yes --> N
    D -- no --> M[fast-forward] --> S[submodules updated] --> O[the scene opens again]
```

A checkout that is a submodule moves the repository holding it: its button
says **Refresh (moves FOLDER)**, and the refusals hold for both. A scene
opened while Refresh runs is refused until it ends, and while a scene's pack
builds, Refresh and Use for this project wait for it. The bundled autana moves
with Loupe, from [About](About.md): each Loupe carries its own as
`packages/autana-<commit>.tar.gz` and unpacks it on first use into
`%LOCALAPPDATA%\Loupe\packages\autana@<commit>` (`$XDG_DATA_HOME/loupe/packages`,
`~/.local/share/loupe/packages`, on Linux), never fetching it. A folder
removed or left half written is unpacked again. Each git line goes to the
[Console](Console.md).

See also: [Open a scene](../../editor/Open-a-Scene.md#a-checkout-of-another-autana).
