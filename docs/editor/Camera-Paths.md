# Camera paths

A camera whose director plays a `.keys.toml` timeline shows that path when
selected: the curve the camera flies, each key's eye and look_at joined, and a
handle on the picked point (a click near a point picks it). The Inspector
lists the keys and edits the picked key's time, eye and look_at; **+** puts
one on the curve at the shown frame's time, and **-** removes the picked
one. A path that loops keeps its ends together. Click or drag the
[Timeline](../reference/windows/Timeline.md) ruler to seek along it.
To see the path from outside, hold the right button over the picture and
press S to fly back. Click the camera name to return.

To key what you see, fly to a view and press **Key** in the Viewport, or K.
The view goes into the key at the time shown, or into a new key there. You stay
where you flew. Flying alone changes nothing, and the observer's view is not keyed.

To go on past the last key, click the ruler beyond it or type a later Time, fly
and press K. The new key ends the path. On a path that loops it goes before the
closing key, which moves later.

To ride along Sponza's tour, open the arrow beside the camera name in
the Viewport, choose **tour** and press **Play** in Timeline. Pick a
different object to hide the path while you ride. **Copy Shot** uses the
view on screen, including unsaved edits to the path. **Copy Pose** copies
the pose from that shot.

![Sponza's camera list, with the current camera ticked](../shots/cameras.png)

While a path differs from the one the pack was built with, the camera flies
the edited path on every frame, and lands back on its clip when the path is
the pack's again. Save writes each changed path with `scene_edit.py set-keys`,
which keeps the file's comments and each kept key's lines, then runs the bake
check. A path from a `.glb` clip is shown, not edited.

The [Inspector](../reference/windows/Inspector.md) and
[Viewport](../reference/windows/Viewport.md) pages list each control.

| | |
|---|---|
| ![Sponza's tour selected: its curve and keys over the frame](../shots/path-keys.png) | ![Key 3 picked: the handle on its eye, its fields in the Inspector](../shots/key-picked.png) |
| The tour selected: its curve, each key's eye joined to its look_at, the Timeline and the Inspector's keys | Key 3 picked: the handle on its eye, its row and its time, eye and look_at in the Inspector |
| ![The tour seen from outside](../shots/free-view.png) | ![Key 3's eye moved: the curve bends to it](../shots/key-moved.png) |
| The path after flying back | Key 3's eye moved: the curve bends to it, and the change is unsaved |
| ![Through the tour at 18 s, the path as packed](../shots/tour-before.png) | ![Through the tour at 18 s, key 3 moved](../shots/tour-after.png) |
| Through the tour at 18 s, on the path the pack was built with | The same frame with key 3's eye moved: the camera flies the edited path |
