# Recipes

`loupe-storyboard` runs a recipe on the real window: Dear ImGui's test engine
gives each step to the panels as a person's clicks, keys and typing, so what
it shows is what that input does. It is built with `-DLOUPE_STORYBOARD=ON`, as
the `default` preset is, and never for the downloads (the README's License).
The pictures of the window in these docs are drawn this way ([Tests](Tests.md)).
The window stays hidden, so a run never shows on the desktop or takes the
focus, and it keeps its settings and recordings under `-o/config`, not yours.

```bash
build/default/loupe-storyboard --recipe tests/stories/doc_shots/sponza.yaml -o shots --scale 1.5
```

| Flag | Default | Does |
|---|---|---|
| `--recipe RECIPE.yaml` | | the recipe to run; required |
| `-o DIR` | `.` | where its pictures go |
| `--scale S` | 1 | the panels' scale |
| `--set NAME=VALUE` | | `${NAME}` in the recipe's steps; repeatable |
| `--state FILE` | | the window [remembers](../reference/Settings.md#the-settings-folder) in FILE from run to run, as yours does; without it each run starts from the defaults |
| `--lock-token TOKEN` | | the board hold a live view records inside, as the command holding the board gives it |
| `--console none\|keep` | `keep` | `none` gives up the storyboard's console first, as Loupe has none |

A recipe is a YAML list of steps. Each step is a map of one `loupe.` key,
its value the step's arguments, an optional `name` and an optional `check`;
any other map is refused at its line before the run starts. A step that fails
stops the run at its line, saying what the window showed, and
`loupe-storyboard` exits 1. A step that passes prints its line, its name and
how long it took. `${NAME}` in a step takes the value of `--set NAME=VALUE`.

```yaml
- name: The Sponza scene
  loupe.open: ../../../third_party/autana/launcher/demo/sponza/sponza.scene.toml --dt 100
- loupe.click: //Outliner/tour
- loupe.input: {ref: "//Inspector/eye/$$0", value: "500"}
- loupe.screenshot: {out: key-moved.png, crop: Viewport}
```

| Step | Does |
|---|---|
| `loupe.open: FILE [flags]` | opens a scene or a `loupe.project.toml` as `loupe FILE [flags]` would, the step held until a scene's pack has built; FILE relative to the recipe |
| `loupe.update_copy: DIR` | About shows the update of the copy whose settings folder is DIR, relative to the recipe, as a main build of a fixed commit; it is never checked or applied. `tests/stories/update` holds a staged build |
| `loupe.dialog_preview: {type: success, text: TEXT}` | opens a storyboard-only dialog to show an icon and message; `type` is `success` or `information` |
| `loupe.demo_sources: {from: DIR, share: S, waited_s: T}` | a demo's source comes from DIR, relative to the recipe, in place of GitHub: `release.json` is the release's answer, the archive is beside it, and no `release.json` is as offline. A download stops at the share S (all of it when left out) until a later step raises it. With T the bar always says it waited T seconds, for a picture that is the same each time. Without this step a run downloads nothing |
| `loupe.click: ITEM` | clicks an item: `//Window/label`, ImGui's id path, such as `//Outliner/tour`; `//Window` alone clicks a docked panel's tab. A row a long list draws only in sight is scrolled to first, as with `check`, `uncheck` and `double_click` |
| `loupe.double_click: ITEM` | double-clicks an item, as the Project panel opens a scene |
| `loupe.right_click: ITEM` | right-clicks an item, which opens its menu: the next step's `//$FOCUSED/Rename` clicks one of its items |
| `loupe.drag_item: {from: ITEM, to: ITEM}` | drags one item onto another |
| `loupe.drop_files: {files: [FILE, ...], to: ITEM}` | drops files on an item, as from the system's file manager |
| `loupe.close_window: ~` | asks to close the window; the recipe keeps running to check the answer |
| `loupe.copy_file: {from: FILE, to: FILE}` | copies a file as another program would, over one there |
| `loupe.visible: ITEM` | checks that the whole item fits inside its panel without scrolling to it |
| `loupe.absent: ITEM` | checks that the window did not draw this item |
| `loupe.layout: [ITEM, ...]` | records each item's rectangle the first time and checks it has not moved or resized every later time |
| `loupe.check: ITEM`, `loupe.uncheck: ITEM` | sets a checkbox, clicking it only when it is not so already |
| `loupe.input: {ref: ITEM, value: TEXT}` | Ctrl+clicks a field or slider and types TEXT, then Enter; a three-number field's first is `ITEM/$$0` |
| `loupe.key: CHORD` | presses a key or chord in ImGui's key names, such as `Escape` or `ctrl+z` |
| `loupe.hold: {key: KEY, ticks: N}` | holds a key for N ticks; `fly: PANEL` holds the right mouse button over that panel, with optional `side` as in `drag`. Motion measures the camera from the 4th tick to the last. For `fly: Scene`, compare `scene_eye_z` before and after the hold |
| `loupe.drag: {panel: PANEL, button: BUTTON, by: [DX, DY]}` | presses `left`, `right` or `middle` in the middle of PANEL and moves DX, DY pixels before letting go; `side: left` or `side: right` starts in the middle of that half, `side: right-edge` or `side: top-edge` on that splitter; `wheel: N` scrolls there with the button down |
| `loupe.wait: N` | lets N ticks pass |
| `loupe.wait: {until: CHECKS, timeout_s: S}` | waits until the checks hold, failing after S s by the clock; a tick that runs past S s, such as one that builds a scene's pack, is judged by what it ended with first |
| `loupe.wait: {while: CHECKS, for_s: S}` | waits S s by the clock, failing on the first tick a check does not hold, the tick that runs past S s included |
| `loupe.autana: ARGS` or `{args: ARGS, until: REGEX, timeout_s: S}` | runs `autana ARGS`, the pinned autana (`third_party/autana`) that the board list and Record also run, never one on PATH, inside `--lock-token`'s lock when given; with `until`, again each second until what it printed matches, for S s (60 when left out). ARGS split at spaces, or a list of words. Its output goes to `autana-N.log` under `-o`, and a run that does not exit 0 fails the step |
| `loupe.send: LINE` | sends LINE to the live board's console, as Freeze board sends `FREEZE`; fails without a live board |
| `loupe.pick: FILE` | answers the next file dialog, such as the one Compare with... opens, with FILE, relative to the recipe; the dialog is not shown |
| `loupe.include: FILE` | the steps of the recipe FILE, relative to this one, in its place |
| `loupe.keep: {NAME: FIELD}` | prints each `loupe.FIELD` and makes it `${NAME}` in the steps after. A list uses spaces between items, as in `eq` |
| `loupe.clipboard: TEXT` | fails unless the clipboard contains TEXT, as the Console's Copy leaves it |
| `loupe.clipboard: {png: FILE}` | writes the clipboard's original `image/png` bytes under the output directory |
| `loupe.clipboard: {text_out: FILE}` | writes the SDL clipboard's UTF-8 bytes under the output directory |
| `loupe.clipboard: {toml: FILE, key: KEY}` | fails unless the clipboard holds exactly the value at KEY (`variants[0].triangles`) of the TOML file FILE, relative to the recipe, as a click on its Inspector row copies it; a file that changes needs no edit to the recipe |
| `loupe.screenshot: OUT.png` or `{out: OUT.png, crop: PANEL}` | moves the mouse off the window, lets 4 ticks settle, and writes the window, or the panel PANEL names, under `-o` |

`loupe.hold` and `loupe.drag` accept `capture: OUT.png` to save a picture
before releasing the input, cropped to the named panel when there is one.

Every tick stands for 1/30 s, whatever the machine, so a held key moves as far
anywhere.

## Checks

A `check` is a list of comparisons over what the window shows, checked once
the step has drawn; `loupe.wait` takes the same list. Each is one
`loupe.FIELD` (its value unused, `~`) and one of `eq ne lt le gt ge match near`:

```yaml
- name: The live view's first frame
  loupe.wait: {until: [{loupe.phase: ~, eq: Shown}], timeout_s: 60}
  check: [{loupe.screen: ~, eq: live}, {loupe.refusal: ~, eq: ""}]
```

| Field | Is |
|---|---|
| `screen` | `start`, `scene`, `empty` (a scene that draws no mesh yet), `live` or `source` |
| `refusal` | what the start panel says did not open, empty when nothing |
| `panels` | the panels on screen, those behind another tab included, in the Window menu's order, joined by a space |
| `packages` | while [Packages](../reference/windows/Packages.md) is open, each row as `autana COPY COMMIT FORMATS TREE`, joined by a space |
| `packages_selected` | its selected row, the same way |
| `packages_status` | the renderer notice above the rows: trust needed, build progress or a failure |
| `packages_busy` | whether its rows are being read or a renderer opens, which holds Refresh and Update |
| `packages_from` | where the selected row comes from, as its column says it |
| `packages_head` | the selected row's `BRANCH: SUBJECT` of its last commit, the subject alone on no branch |
| `packages_add` | why Packages' Add refused what was typed; empty when it did not |
| `packages_refs` | the branches and tags Add offers of a git address, the picked one first |
| `packages_notice` | what Update found, or what Remove asks, of a fetched row; empty for nothing |
| `autana_question` | what the Viewport asks about the open project's autana; empty when nothing |
| `refreshed` | what Packages' last Refresh did: `Refreshed`, or why not |
| `project_checkout` | the checkout the open project's tools run from: `bundled`, or its folder's name; empty with no project |
| `tool_checkout` | the folder the tools run from: the bundled autana's, `PACKAGE@COMMIT` in the package cache, or the project's checkout |
| `packages_use` | what Packages' selected row offers the open project: `use` (Use for this project), `in use`, or empty with no project |
| `project_selected` | the name of the file selected in the Project panel; empty with none |
| `project_file` | the open project's `loupe.project.toml`; empty with none, or one kept in memory |
| `demos` | what became of a demo project as it opened: `current`, `refreshed`, `edited` or `failed`; empty for another project |
| `demos_edited` | for `edited`, the files that were, by path under the project |
| `imports` | the meshes an import was asked of, or that came into the project: each file's name and `waiting`, `importing`, `imported`, `failed` or `refused` |
| `import_read` | the import the Inspector shows for the selected file: its name and `reading`, `read` or `failed`; empty for a file without one |
| `probes` | the Inspector's probe settings: `reading`, a refusal, or the scene name, spacing, directions, spp and grid status; empty for another selection |
| `debug_view` | the name of the frame's debug view |
| `ready_made` | whether the scene opened from an existing sample or matching firmware pack |
| `eye` | where the camera the shown frame drew through stands, `[x, y, z]` |
| `scene_opens` | the scenes the window has opened, so a scene opened again counts twice |
| `unsaved` | whether the open scene's editor holds changes not saved, those being saved included |
| `scene_saving` | whether the open scene is being saved, or a save waits |
| `quit` | whether Loupe would now exit or restart |
| `save_status` | what the Inspector says of the last save, such as `Saved sponza.scene.toml` |
| `outliner_why` | why the Outliner says a change or an undo was not made; empty when none was refused |
| `opening` | whether a scene is opening: its pack building, or its files being read |
| `ticks` | the ticks the window has drawn |
| `boards` | the boards listed, their serials joined by a space |
| `busy` | each listed board a command holds: its serial, who holds it and when the pool expects it free |
| `phase` | where a live view's wait stands: `Starting`, `Autana`, `Linked`, `Reading`, `Shown`, `Ended` or `Refused` |
| `frames` | the live stream's frames so far; a saved recording's, for one opened |
| `frame_age_s` | seconds since the live stream's last new frame |
| `saving` | Record's state: `off`, `waiting` or `saving` |
| `saved_frames` | the frames Record has written |
| `recording` | the file Record writes, under `-o/config/recordings` |
| `recording_bytes` | its size |
| `listed_s` | the last board listing's wall time, in seconds |
| `ready_s` | View pressed to the board's reservation readied |
| `autana_s`, `linked_s`, `reading_s`, `shown_s` | from `autana record`'s start: its first line, the board's `FRAMEREC_BEGIN`, the first stream byte, the first frame |
| `view_to_frame_s` | View pressed to the first frame |
| `fps` | the live frames drawn per second, over `LiveMeter::RATE_SPAN`; for a scene or a saved recording, the engine frames drawn |
| `latency_ms` | the live frames' waits to their draw, each from the arrival of the first byte of the read that completed it: a percentile of the latest ones, as `LiveMeter` sets |
| `stall_limit_s` | how long the newest live frame may age: 1 s plus the largest frame's bytes at the rate they arrived in `LiveMeter::RATE_SPAN` up to the newest frame |
| `stalled` | `true` once the newest live frame is older than `stall_limit_s` |
| `since_press` | the live frames since a line was last sent to the board, by its controls or `loupe.send` |
| `drawn` | one past the index of the frame shown; decreases on a backward seek |
| `checks_same`, `checks_differ` | of those, how many drew the same as the CHECK the stream holds, and how many differ |
| `pack_s` | a scene's: building its pack, autana's `build_pack.py` for a `.scene.toml` |
| `first_frame_s` | a scene's: from its pack built to its first frame in the viewport |
| `fly_speed` | the speed of the flown camera or observer in scene units per second; 0 while following the scene camera |
| `camera` | the camera the Viewport looks through, or was flown from |
| `textures` | whether the scene shows its textures |
| `tool`, `local_axes` | the selected tool's name and whether the handles use local axes |
| `marks`, `origin` | whether the icons over the picture and the lines through the origin are switched on |
| `toolbox_over_picture` | whether the toolbox overlaps the Viewport picture |
| `camera_view` | the camera whose view the Viewport's corner shows, at the time shown; empty while none does or its picture is late |
| `camera_view_ms` | how long that picture took to draw, off the window's thread |
| `shot_status` | the result of Copy Shot or Copy Pose |
| `draw_ms` | a scene's: the wall ms autana took to draw each of its latest 30 engine frames, averaged. The present's pace caps `fps`, not this |
| `frame_current` | whether the viewport shows the engine's latest frame: none drawn since it was last uploaded |
| `frame_visible` | a scene's: the share of the image's height inside the Viewport, 1 when none of it is scrolled away |
| `source_objects`, `source_triangles` | a source mesh's, as read |
| `source_images_missing` | its images that are not where the file says |
| `source_up` | the axis its Up menu stands it on, such as `+Y` |
| `source_selected` | the selected object's name; empty with none |
| `compare` | the name of the reference beside the scene; empty with none |
| `compare_why` | why the last reference asked for did not come; empty when it did |
| `source_fetch` | what the bar of a demo's source being fetched says, such as `Fetching Bistro's source 40%`; empty while none shows |
| `compare_parts` | the scene objects the reference draws |
| `scene_left_out`, `compare_left_out` | the line in Scene or Compare that names the sources not shown; empty with none |
| `scene_ready` | Scene is open and has drawn its sources |
| `scene_samples`, `compare_samples` | accumulated samples per pixel in that reference, zero while showing the preview |
| `held_samples` | samples just before the last `loupe.hold` released its key, in Scene for `fly: Scene` and Compare otherwise |
| `scene_eye_z` | the Scene camera's world Z coordinate |
| `scene_selected` | the editor's selected object, empty when none is selected |
| `compare_matched` | the names another version was placed by; 0 for the scene's own sources |
| `track` | the [Timeline](../reference/windows/Timeline.md)'s selected track, `role[/path].field` |
| `track_keys` | its keys, or a clip track's blocks |
| `director_ms`, `director_playing` | the shown director's time, and whether it plays |
| `key_ms`, `key_v` | the selected key's time, and its value as the keys file holds it |
| `curve_v` | the selected track's curve at `director_ms`, its offset on, as the Inspector shows a placement |
| `playhead_ms`, `key_marks_ms` | the times the Timeline ruler reads at the playhead and the selected camera or track's visible diamonds, in ms |
| `block_marks_ms`, `block_clips` | the selected row's blocks: each start and end read through the ruler, and the clip names (`.glb` for a camera clip) |
| `curve_key_ms`, `curve_playhead_ms` | the times Curves' ruler reads where it drew the picked key and its playhead; none when Curves is not shown |
| `track_error` | the largest difference of the engine's pose of that field from `curve_v`, a rotation's from either sign |
| `not_played` | why the engine refused the shown director's edited tracks; empty when it did not |
| `moved_diag` | how far the camera the frame is drawn through moved over the last `loupe.hold`'s measure, or the last `loupe.drag` and the 4 ticks after it, over the scene box's corner-to-corner length |
| `turned_rad` | how far it turned over the same: its heading's change about the world's up plus its pitch's |
| `crossing_s` | the seconds the last hold's pace would take to cross the scene's box: its measured seconds over `moved_diag` |
| `turn_rad_per_px` | the last drag's `turned_rad` over the pixels it moved |

A number compares as a number; text by `eq`, `ne` and `match`, a regular
expression found anywhere in it. `near: [WANTED, TOLERANCE]` holds a number
within TOLERANCE times WANTED of WANTED. With a list for WANTED, each element is within TOLERANCE
times WANTED's largest of its own. A value not known yet fails every check.

## Every scene, opened and flown

`tests/stories/scene/run.cmake` runs `fly.yaml` on every `.scene.toml` in
the pinned autana's `launcher/demo`, `project.yaml` on the first, and
`open_ticks.yaml` and `open_reads.yaml` on an edited Water, offscreen as the
doc pictures are. ctest's `scene_fly` runs it, so a pin move runs it on
every scene that autana ships. The reference scenes the draw times are
compared with fly first and again last, the second time in reverse order, and
each ratio is over the mean of their two flights: the reference's draw time at
the middle of the run, so a runner's steady drift cancels out for the
references, and for a scene the more the nearer the middle it flies. It writes the runner's CPU and a line per run of what
it measured to `OUT/measured.txt`:

```bash
cmake -DSTORYBOARD=build/default/loupe-storyboard -DAUTANA=third_party/autana -DOUT=build/scene_fly -P tests/stories/scene/run.cmake
```

| Recipe | Steps |
|---|---|
| `fly.yaml` | opens the scene with nothing refused, holds the right button with each fly key (W, S, D, A, E, Q) for 2 s and drags to look, each moving the camera as the observer's spec says |
| `project.yaml` | opens the demo project and the scene from its Project panel, with nothing refused |
| `open_ticks.yaml` | with the pack's build held, the window ticks on, Cancel ends the open, and opened again the scene shows |
| `open_reads.yaml` | the same with the editor's read of the scene held past its build |

The observer's spec and each scene's ceilings are variables at the top of
`run.cmake`. The spec is pinned there, not read from the flight, so a flight
at the wrong speed fails:

| Variable | Holds |
|---|---|
| `CROSSING_S` | a flight starts at the speed that crosses the scene's box in this many seconds: `crossing_s` |
| `TURN_RAD_PER_PX` | a drag turns the camera this many radians a pixel: `turn_rad_per_px` |
| `TOLERANCE` | the share of each a flight may be off by |
| `CEILINGS` | a row per scene: its name, the most `first_frame_s`, and the most its `draw_ms` may be over its reference's in the same run, pegged on Linux CI; a scene with no row fails |
| `REFERENCE`, `REFERENCE_OF_REFERENCE` | the scene every other scene's `draw_ms` is held against, and the one it is: the runner's speed cancels out in the ratio, while `fps` is capped by the present's pace. Every scene slowing alike leaves the ratios as they were, so this is no absolute guard |
| `MIN_FPS` | a floor below which a scene has stalled |

## A checkout of an older autana

`tests/stories/checkout/run.cmake` makes a project on the pinned autana's
`launcher/demo` whose checkout defines `SCENE_ASSET_VERSION` one lower, then
one higher, and has `stale.yaml` open a scene from its Project panel. ctest's
`stale_checkout` runs it: each time the scene is refused, naming the checkout,
both versions and what to do, before that checkout's `build_pack.py` runs.

```bash
cmake -DSTORYBOARD=build/default/loupe-storyboard -DAUTANA=third_party/autana -DGIT=git -DOUT=build/stale_checkout -P tests/stories/checkout/run.cmake
```

## Packages

`tests/stories/packages/run.cmake` makes the checkouts and ctest's `packages`
runs it. `notice.yaml` opens Packages from a stale checkout's refusal.
`use_bundled.yaml` fixes that refusal with Use bundled, `use_bundled_row.yaml`
with Use for this project on the bundled row. `interface.yaml` does so from
a checkout one renderer interface older. `trust.yaml` and `line.yaml`
answer the Viewport's question about the autana a project's file names, and
`add.yaml` adds one, uses it and removes it. `bundled.yaml` opens a scene whose
project, inside a stale checkout, names none: it builds with the bundled
autana. `refresh.yaml` refreshes a submodule checkout whose superproject's
upstream has moved it on: refused while the superproject has a change, then
refreshed, and the scene opens. `../project/choose.yaml` moves a project
between two checkouts and the bundled autana with no scene open; its file
stays as it was.

```bash
cmake -DSTORYBOARD=build/default/loupe-storyboard -DAUTANA=third_party/autana -DGIT=git -DOUT=build/packages -P tests/stories/packages/run.cmake
```

## The demo project

`tests/stories/demos/run.cmake` lays a copy of the storyboard out as the
downloads are, with no autana clone in reach, and ctest's `demo_project` runs
it:

| Recipe | Steps |
|---|---|
| `copy.yaml`, `open.yaml` | Open demo project copies the three demos; each opens on its ready-made pack, plays and closes. The copy preserves the pinned Sponza and Bistro files and lists no edit |
| `bistro.yaml` | copies, opens Bistro, moves its camera path's first key, saves, closes and opens the project again: the camera starts at the moved key |
| `capybara.yaml` | opens Capybara in Sponza, scrubs the run, which takes the camera along, edits a position key in Curves, saves and verifies it after reopening |
| `refreshed.yaml` | a copy of older demos is refreshed as it opens |
| `retired.yaml` | a recent scene dropped during refresh leads to the current scene choices |
| `edited.yaml` | one edited since is left alone, and Open a fresh copy puts another beside it |
| `source.yaml` | a scene opens while its source is fetched: the bar's Cancel ends it; offline, Compare says so; asked for early, Compare waits and opens by itself; the fetch edits no file of the copy |
| `blend.yaml` | a scene of that source and a `.blend` with no `.glb`: the source is fetched and drawn in Scene and Compare, a line names the `.blend`, and its object can still be selected and framed |
| `older.yaml` | a project whose scene has a setting this autana does not know is refused in plain words, with Open demo project under it |
| `play.yaml` | with `-DLOUPE_PINNED_TOOLS=OFF`, with no Python, git or download tool on `PATH`: the demos are copied, and each opens and plays |
| `no_python.yaml` | on that `PATH`, an unedited demo opens, an edited one names the Python missing |

## A board's live view

`tests/stories/board/` drives a board as a hand test would, so it runs
inside a command's hold on the board, such as a script's, given with
`--lock-token`, and with the board's development firmware built from the
autana Loupe pins. `run.sh` runs `live.yaml` on every scene the board's
render_lab lists, then `switch.yaml` from the first scene to the second:

```bash
tests/stories/board/run.sh build/default/loupe-storyboard <serial> TOKEN board
```

| Recipe | Steps |
|---|---|
| `live.yaml` | lists the boards, views one live, records, freezes it (the frames stop), steps it (one frame), resumes it, stops the recording, goes back to the scenes once the stream has drained, then reopens the recording, draws every frame and seeks back |
| `switch.yaml` | records across a scene switch sent through the live view's console, leaves the board frozen and sees it live again, then reopens the recording and draws every frame |

Each speed has a ceiling, a variable at the top of `run.sh` that the
environment can override:

| Ceiling | Holds |
|---|---|
| `LIST_S` | `listed_s`, the board listing's wall time |
| `FIRST_FRAME_S` | `view_to_frame_s`, View pressed to the first frame |
| `MIN_FPS` | the least `fps` the live view may draw |
| `LATENCY_MS` | `latency_ms`, a frame's wait from its bytes to its draw |

`--console none` gives up the storyboard's console first, as Loupe, a GUI
program, has none. On Windows the board's `autana record` would then open a
console window of its own unless Loupe starts it without one.
