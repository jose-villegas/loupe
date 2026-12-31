# Console

What Loupe and the programs it runs said: its own lines, the engine's output,
the tools it starts (`build_pack.py`, `bake.py`, `git`), the update check, and
anything written to stderr. **Window > Console** shows it, Ctrl+Shift+C shows and
hides it; it docks under the Viewport, or floats over the start panel.

![The Console filtered to the line a scene's opening logs](../../shots/console.png)

| Control | Does |
|---|---|
| Clear | empties the panel; the log file keeps every line |
| Copy | puts the lines shown on the clipboard |
| Time | shows each line's time of day |
| Filter | keeps the lines whose text or source holds it; `a,b` keeps either, `-a` drops `a` |
| Copy line | a line's right-click menu: that line on the clipboard |

Warnings are yellow, errors red. At the bottom the panel follows new lines;
scrolled up, it stays put. It keeps the last 10,000 lines; `loupe.log` keeps
them all ([Settings](../Settings.md)).

See also: [Open a scene](../../editor/Open-a-Scene.md#console).
