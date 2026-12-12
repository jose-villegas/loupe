# Packages

The copies of autana whose tools Loupe runs, and Refresh to bring one up to
date. **Window > Packages** or Ctrl+Shift+P shows and hides it. A scene
refused for its checkout's pack formats offers **Open Packages**, which opens
it on that checkout.

| Column | Is |
|---|---|
| Package | `autana` |
| Copy | `bundled`, the autana this Loupe is built against, or a checkout's folder |
| Commit | its commit and date, then `clean`, `changes` or `not git` |
| Formats | `match`, or each pack format it writes at another version than this Loupe reads |
| Used by | the open and recent projects whose tools run from it |

Under the list, the selected copy's folder, its changed files, and Refresh:

```mermaid
flowchart LR
    R[Refresh] --> C{changes, no branch,<br/>no upstream?}
    C -- yes --> N[refused: says which]
    C -- no --> F[fetch] --> D{diverged?}
    D -- yes --> N
    D -- no --> M[fast-forward] --> S[submodules updated] --> O[the refused scene opens]
```

A checkout that is a submodule moves the repository holding it: its button
says **Refresh (moves FOLDER)**, and the refusals hold for both. The bundled
autana moves with Loupe, from [About](About.md). Each git line goes to the
[Console](Console.md).

See also: [Open a scene](../../editor/Open-a-Scene.md#a-checkout-of-another-autana).
