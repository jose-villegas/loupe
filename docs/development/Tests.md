# Tests

The preset's test step (`ctest --preset default`) builds the packs it opens with `third_party/autana/launcher/tools/r3d/build_pack.py`, then runs:

| Test | Checks |
|---|---|
| `parity_*` | `loupe` on the scene's `.apak` and its `.scene.toml` writes the same bytes as autana's scene viewer for the same arguments; the `.scene.toml` on the pinned tools in a source build, on those found at run time with `-DLOUPE_PINNED_TOOLS=OFF` |
| `tools` | a Python version meets autana's minimum; a project naming no checkout, an untitled one, one inside another checkout and one whose root is a checkout, runs the bundled autana in the package cache, which misses no tool; with `-DLOUPE_PINNED_TOOLS=OFF`, packs are kept in the per-user cache folder (`LOCALAPPDATA` and `XDG_CACHE_HOME` point into the build tree for the tests), and the Python found runs a checkout's tool |
| `package_cache` | the build carries its autana's archive; it unpacks on first use, marked `done` before it is renamed into place, is kept while the archive is the same, and is unpacked again once removed, with no `done` mark, or a `done` naming another archive; two unpackings at once both end with it whole and leave nothing beside it |
| `scene_toml_missing`, `compare_missing` | with `-DLOUPE_PINNED_TOOLS=OFF`, on a `PATH` that holds nothing, a `.scene.toml` exits 1 and `--compare` exits 2, naming the Python (and git) missing and how to get them |
| `wrong_version_refused` | a pack of another format version exits 1 with autana's reason |
| `reopen_*` | a scene opened again after another closed, in one process, draws what it drew opened first; a pack of the same name from another folder is read afresh, so the window switches scenes in one process |
| `path_flags` | `--frame`, `--compare`, `--b-args` and `--record` parse only with what they need, a `.framerec` only in the window, and B takes `--b-args`' flags in place of A's |
| `path_timing` | a path is timed as [Frames and compares](../render/Frames-and-Compares.md) describes |
| `frame`, `frame_compare`, `frame_compare_head` | `--frame`'s PNG, alone and for both sides against a folder and against `HEAD`, holds the pixels a straight run to that frame writes; under other `--b-args`, B's differs from A's |
| `compare_same`, `compare_view` | a compare video's difference is nothing on every frame against the same pack, and something under another `--view`; skipped without ffmpeg, numpy or Pillow |
| `frame_past_end`, `compare_bad_rev`, `compare_no_scene` | exit 2 with the reason |
| `run_logged` | a tool loupe runs, from a folder named outside any one Windows code page, gets its arguments and paths intact and its output lands in the log and Loupe's (on Windows, through the UTF-8 code page manifest, `src/windows/utf8.manifest`) |
| `log` | the log keeps its latest lines in order and hands the Console only those after the last it took; only Loupe's own lines and stderr's echo to stderr; its file holds the lines from before it opened, the last run's set aside; a level is read from a program's words; a growing file is read by whole lines; what stderr gets while captured reaches the log |
| `library` | the recent scenes and projects, each list kept most recent first, each once, at most 10; the ready-made pack of a scene file, its own or its folder's |
| `demos` | the demos copied are the archive's files byte for byte, line ends included, and list no edit; a changed, a removed and an added file are each seen; a folder holding other files, or a file, is refused and left alone; an older copy is refreshed, or left whole when it was edited or cannot be moved; a copy stopped leaves nothing |
| `source_mesh` | one shape written as `.fbx`, `.obj`, `.glb` and `.gltf` reads with the same objects, rows, boxes, normals and image; 2.2 million triangles and one object of 70,000 are all kept, each once under its own row; a broken, empty, unfetched or cancelled file is refused, saying why; a copy scaled and moved gives its scale and shift back, with a name over 63 letters shortened as Blender shortens it, and strangers are refused |
| `source_view` | `.dds` images keep their blocks and mips and unpack to the same colours; a broken, oversized or unknown image is refused; missing ones are found by name in another folder; the Up axis and that folder are kept file by file; each axis stands up without mirroring |
| `mesh_view` | the GPU counts the 2.16 million triangles it is given; the nearest surface shows, a cut-out's hole shows what is behind it, a pixel names its triangle's row in the file, and a tint and the highlight colour only what they should, with a `.dds` as it is and unpacked; under the validation layer, skipped without lavapipe |
| `source_open` | a source mesh opened in the window, flown, picked by its pixel and by its name and stood on another axis, and a `.blend` refused, saying what to export; skipped without lavapipe |
| `shaders_current` | each shader's compiled form beside it is what it compiles to (`tools/shaders/compile.py`); skipped without glslang |
| `demo_project` | the demo project in the window, laid out as the downloads are ([Recipes](Recipes.md#the-demo-project)); skipped without lavapipe |
| `project` | a `loupe.project.toml` reads its roots relative to it, one outside its folder, and its checkout; an unknown key, a missing root or checkout, a wrong type, a file that does not parse are refused, naming what; every kind from its file name; a scan lists every file root by root, by folder then name, a source the imports that name it, and an import the scenes whose mesh or skinned renderers name it; an untitled project is kept in the settings folder by its folder, writing nothing beside the file, and one kept by its path as spelled before moves to the folder's id with its edits; Save Project As rewrites its roots; a project's checkout runs autana's tools |
| `import_settings` | `import_edit.py read`'s JSON as tables of rows in the file's order, an inline table and each item of an array of tables one of its own, each value as TOML writes it; an invalid file keeps its rows and its refusal; JSON of another shape is refused; the import a source shows, of none, one or several; the real tool on bistro's import, and on a copy made invalid |
| `project_watch` | the watch on a project's roots hears a file added in a subfolder, renamed (both names), deleted, added in a folder made after the watch began and under a second root; a burst comes once the roots are quiet |
| `seek` | a seek back through a checkpoint draws the bytes stepping straight there drew |
| `thinning_*` | under a checkpoint budget the checkpoints stay within it, their interval doubles, and seeks still draw the straight bytes |
| `observe` | under `cull`, each observer move draws one frame and the same pose draws the same bytes; turned off, or left by a seek either way, a view pick or closing (the image `-o` writes), the frames are the straight run's |
| `observer_steer` | the observer starts at the speed that crosses the scene's box in 20 seconds; W, A, S, D, Q and E are its axes unless a text field has the keys, a right drag looks only when it began over the frame, and the wheel counts only over it |
| `view_switch` | a debug view picked mid-run, and kept through a seek back, draws what it drew when picked from the start |
| `window_smoke`, `window_start` | the window opens, on a scene and on the start panel, and draws 10 ticks offscreen on Mesa's lavapipe under the Khronos validation layer, with no validation error; skipped where either is missing |
| `window_sample` | with `-DLOUPE_PINNED_TOOLS=OFF`, a copy of loupe laid out as the downloads are opens sponza's `.scene.toml` on a `PATH` with no Python, on the ready-made pack beside it, drawing 10 ticks offscreen as `window_smoke` does; a copy of sponza with an edit is refused, naming the Python missing; skipped where lavapipe or the validation layer is missing |
| `doc_shots_current` | every picture of the window in `docs/shots` holds the pixels the recipes in `tests/stories/doc_shots` draw offscreen on lavapipe, their steps passing (the Console's shows the line a scene's opening logs), each channel within one level (lavapipe compiles for the CPU it runs on), and none is left that no recipe draws; skipped without lavapipe, and with autana at any commit but the pinned one (the nightly's `main`), whose scenes can draw other pixels |
| `recipe` | a recipe reads as its steps, each with its line, its `loupe.*` key and its name; a recipe that is no list of maps, or a step that is not one `loupe.*` key and a name (a misspelt key, another key, none, two), is refused at its line |
| `version` | `--version` names the project version, Loupe's commit, the configured channel and the autana commit |
| `update` | SHA-256 on the standard's examples; GitHub's saved release answers give each system's download; which offers are newer; the setting; a check stages only a verified newer download and a local build never asks; a running copy, beside its samples and in `bin/`, is swapped for a staged one and says so at its next start; About's updater passes through checking and downloading to ready, up to date or failed with the reason, runs one check at a time, shows a build staged before as ready, and Restart to update swaps a copy and starts its new build, with every start faked; two copies installed in two folders, sharing a settings folder, neither clear nor apply each other's staged build, a folder spelled in capitals on Windows is the same copy, and an update recorded in the shared `update/` by an older build settles only in the copy it updated (portable, set aside or named in the journal, or the installed one, its setup still staged, never a portable copy's record), which clears what that build left there |
| `build_id` | `--version`'s line for each channel, and a copy counts as installed only with the setup's uninstaller beside it |
| `editor_docs` | one undo stack, and whether anything is unsaved; only unbaked renderers place, each other object with the tool's reason; a placement's matrix turns as autana's `quatf_from_euler` and comes back from it, and a sheared, mirrored or zero-scale one is refused; the handles' matrices round trip and put a point where autana's pinhole does; a save sets only the fields that moved; the read's JSON parses, anything else is refused; the Outliner's tree by parent; a failed place is tried again the next frame |
| `place` | a placed object draws there on the shown frame at once and on frames sought or stepped to after; after the first, each place draws one engine frame; placed back, the shown frame and every frame are the straight run's; an unknown name is refused |
| `scene_save` | on a copy of the capybara scene, moving and scaling the capybara adds only its two lines and the read sees them; a baked renderer is refused, saying why, with the file unchanged and the change still unsaved |
| `stream` | a run's `--record`, opened as a `.framerec`, draws every frame with each keyframe's CHECK the same, and seeks back draw the bytes stepping forward drew; fed live in pieces its count grows to every frame and draws them alike; a part saved from a keyframe to a stop opens and draws alike; bytes that are no stream are refused |
| `board_link` | against a stand-in for `autana record`, every stream byte arrives in order, its output goes to the log, console lines reach its input, Stop ends it, and one that hangs is let go within its bound; `autana devices --json` parses into free, held and remote boards |
| `camera_paths` | the curve matches `camera_keys.py`'s numbers, open and looped; key edits keep a loop closed, times in order and each key's id; adds and deletes follow their rules; a path that would not build, or holds more keys than a clip counts, is a fault; set-keys gets each kept key by its table in the file |
| `path_tour`, `path_lion` | on the Sponza pack, the camera stands where the curve puts it at every frame; flown on an edited path, the shown and later frames follow it while frames it does not reach stay the clip's; landed, every frame is the clip's again |
| `icons` | every icon `IconsLucide.h` names is in every face `load_fonts()` builds, so the pinned font and header agree; every asset kind's icon is one of them; a window's title starts with its icon and has the ID its name alone has |
| `path_editor` | a key drag is one undo step and holds save; adds pick the new key; deletes refuse the first key and a two-key path; each camera flies and lands apart, once per change; the scrub's frame for a time |
| `path_save` | on a copy of the tour's keys with comments added, a moved eye, an added and a deleted key change only their own lines and the comments stay; a path that would not build is refused with the file unchanged; a delete undone after a save saves again with each comment above its key |
| `manual_complete` | every window (`name::` in `src/window/icons.hpp`), menu bar item, control, key, mouse gesture, asset kind, setting, settings-folder file, project key, flag, About state, build option and recipe step the source has, a page in `docs/reference/windows` or a row in its reference table ([Reference](../reference/README.md)), and no page or row for one it no longer has; a control whose label comes from data, such as a file's name, carries `// manual: data` on its line or the comment line above; each window page with a picture from `docs/shots`; every reference page in the index and every link reaching a file. `tools/docs/manual_gate.py` reads them from the source, after checking its own scanners on a snippet of each shape |
| `include_gate` | only `src/engine/autana.hpp` includes autana's engine headers; autana's packages, below the engine, are open to every file |

CI runs them on Linux and Windows at the autana pin on every pull request.
The nightly resolves autana's `main` once and tests that commit on both
systems. It redraws the doc pictures on Linux. A green run on Loupe's `main`
commits any changed pictures only when it moves the pin to the tested commit.
One issue stays open while the nightly build fails.

The pictures of the window in these docs, `docs/shots`, are drawn by Loupe
itself: each recipe in `tests/stories/doc_shots` opens its scene, clicks and
types its way to the state it shows, and keeps the window, or one panel of it
([Recipes](Recipes.md)). A change that alters one redraws them all, on Linux
with lavapipe as CI does (WSL on Windows):

```bash
cmake --build build/default --target doc_shots
```

When `doc_shots_current` fails, CI uploads the pictures it drew with the
renders, so they can be committed from there too. Another Mesa can draw other
pixels, so a runner image that updates it means one redraw.
