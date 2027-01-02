# The authoring recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), each on files of its own in OUT: new_project makes a
# project from the start panel, dismiss closes the dialogs without acting,
# project_files uses the Project panel's menus, camera rebuilds a scene with
# two cameras, moved saves a moved prop by a rename, an addition and a copy, drop_mesh drops mesh/shape.obj on an empty scene, and drop_files
# drops it on the window from outside the project, then copies another in; drop_waits drops it
# on a project whose autana is still asked about; import_read picks imports
# whose reads are held. Each run's output goes in
# OUT/<recipe>.log; it fails when any run failed, after running them all.
#
#   cmake -DSTORYBOARD=... -DSAME_IMAGE=... -DPYTHON=... -DOUT=... -P tests/stories/authoring/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
# Drawing after a checkpoint is restored leaks in autana (tests/stories/demos/run.cmake).
file(WRITE "${OUT}/lsan.supp" "leak:render_settle_age\n")
set(ENV{LSAN_OPTIONS} "suppressions=${OUT}/lsan.supp:print_suppressions=0")
set(failed "")

# Runs RECIPE with the further arguments' --set NAME=VALUE.
function(story recipe)
    set(sets "")
    foreach(set IN LISTS ARGN)
        list(APPEND sets --set "${set}")
    endforeach()
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-run" ${sets}
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${recipe}.log" "${out}")
    fail_on_validation("${out}")
    if(status EQUAL 0)
        message("${recipe}: passed")
    else()
        message("${out}")
        message("${recipe}: FAILED (exit ${status}); see ${OUT}/${recipe}.log")
        set(failed "${failed};${recipe}" PARENT_SCOPE)
    endif()
endfunction()

# Fails unless FILE is there.
function(made file)
    if(NOT EXISTS "${file}")
        message(FATAL_ERROR "${file} was not made")
    endif()
endfunction()

# The name a person is offered: a space in it is part of the test.
story(new_project "LOCATION=${OUT}/made" "NAME=My project")
story(cornell "LOCATION=${OUT}/cornell" "PIECES=${CMAKE_CURRENT_LIST_DIR}/cornell")
foreach(view view-after-undo view-reopened)
    execute_process(COMMAND "${SAME_IMAGE}" "${OUT}/cornell-run/view-before-delete.png" "${OUT}/cornell-run/${view}.png"
                    RESULT_VARIABLE same)
    if(NOT same EQUAL 0)
        list(APPEND failed "cornell ${view}")
    endif()
endforeach()
file(WRITE "${OUT}/files/loupe.project.toml" "name = 'files'\nroots = ['files']\n")
file(WRITE "${OUT}/files/files/notes.txt" "kept\n")
story(dismiss "OUT=${OUT}/files")
if(EXISTS "${OUT}/files/new" OR EXISTS "${OUT}/files/demos")
    message(FATAL_ERROR "Dismissing a dialog made a project")
endif()
story(project_files "PROJECT=${OUT}/files/loupe.project.toml")
file(WRITE "${OUT}/drop/loupe.project.toml" "name = 'files'\nroots = ['files']\n")
file(COPY "${CMAKE_CURRENT_LIST_DIR}/mesh/shape.obj" "${CMAKE_CURRENT_LIST_DIR}/mesh/shape.mtl" DESTINATION "${OUT}/drop/files")
file(WRITE "${OUT}/drop/files/main.scene.toml" "[[objects]]\nname = 'camera'\nposition = [0.0, 1.0, 5.0]\n\n[objects.camera]\n")
story(drop_mesh "PROJECT=${OUT}/drop/loupe.project.toml")
file(GLOB scenes "${OUT}/drop/files/*.scene.toml")
if(NOT scenes STREQUAL "${OUT}/drop/files/main.scene.toml")
    message(FATAL_ERROR "Cancelled New Scene left: ${scenes}")
endif()
file(WRITE "${OUT}/camera/main.scene.toml" "
[[objects]]
name = 'camera'
position = [0.0, 1.0, 5.0]
[objects.camera]

[[objects]]
name = 'side'
position = [3.0, 1.0, 5.0]
[objects.camera]

[[objects]]
name = 'shape'
[objects.mesh_renderer]
mesh = '${CMAKE_CURRENT_LIST_DIR}/../../../third_party/autana/launcher/demo/stress/prop.import.toml'
")
file(MAKE_DIRECTORY "${OUT}/rebuild" "${OUT}/bad-project")
file(COPY "${OUT}/camera/main.scene.toml" DESTINATION "${OUT}/rebuild")
story(camera "SCENE=${OUT}/camera/main.scene.toml")
file(WRITE "${OUT}/bad-project/loupe.project.toml" "roots = [\n")
set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/../scene/held_build")
story(rebuild "SCENE=${OUT}/rebuild/main.scene.toml" "BAD_PROJECT=${OUT}/bad-project/loupe.project.toml")
unset(ENV{PYTHONPATH})
file(WRITE "${OUT}/moved/main.scene.toml" "
[[objects]]
name = 'camera'
position = [0.0, 1.0, 7.0]
[objects.camera]

[[objects]]
name = 'near'
position = [-0.5, 0.0, 0.5]
rotation = [0.0, 30.0, 0.0]
[objects.mesh_renderer]
mesh = '${CMAKE_CURRENT_LIST_DIR}/../../../third_party/autana/launcher/demo/stress/prop.import.toml'
")
story(moved "SCENE=${OUT}/moved/main.scene.toml")
# What is drawn before a save, then after it.
foreach(pair "moved updating" "moved renamed" "again added" "turned copied" "again turn-undone"
             "moved again-undone" "first move-undone" "move-undone refused")
    string(REPLACE " " ";" pair "${pair}")
    list(GET pair 0 before)
    list(GET pair 1 after)
    execute_process(COMMAND "${SAME_IMAGE}" "${OUT}/moved-run/${before}.png" "${OUT}/moved-run/${after}.png"
                    RESULT_VARIABLE same)
    if(NOT same EQUAL 0)
        message("moved: FAILED: ${after}.png is not ${before}.png")
        list(APPEND failed "moved ${after}")
    endif()
endforeach()
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/outline.py" "${OUT}/moved-run/scene-moved.png"
                        "${OUT}/moved-run/scene-renamed.png" RESULT_VARIABLE same)
if(NOT same EQUAL 0)
    message("moved: FAILED: the renamed prop stands elsewhere in Scene")
    list(APPEND failed "moved in Scene")
endif()
file(WRITE "${OUT}/in/loupe.project.toml" "name = 'files'\nroots = ['files']\n")
file(WRITE "${OUT}/in/files/props/notes.txt" "kept\n")
file(WRITE "${OUT}/in/files/main.scene.toml" "[[objects]]\nname = 'camera'\nposition = [0.0, 1.0, 5.0]\n\n[objects.camera]\n")
file(COPY "${CMAKE_CURRENT_LIST_DIR}/mesh/shape.obj" "${CMAKE_CURRENT_LIST_DIR}/mesh/shape.mtl" DESTINATION "${OUT}/outside")
file(WRITE "${OUT}/outside/blue.mtl" "newmtl clay\nKd 0.1 0.2 0.9\n")
file(WRITE "${OUT}/outside/broken.obj" "v 0 0 0\nusemtl clay\nf 1 2 3\n")
file(WRITE "${OUT}/outside/model.blend" "none Loupe reads\n")
story(drop_files "PROJECT=${OUT}/in/loupe.project.toml" "OUTSIDE=${OUT}/outside" "FILES=${OUT}/in/files")
# An autana that is there and says so if its importer runs.
file(WRITE "${OUT}/asked/other/launcher/tools/r3d/build_pack.py" "")
file(WRITE "${OUT}/asked/other/launcher/tools/r3d/mesh_import.py" "open(r'${OUT}/asked/ran', 'w')\n")
file(WRITE "${OUT}/asked/loupe.project.toml" "name = 'files'\nroots = ['files']\nautana = 'other'\n")
file(WRITE "${OUT}/asked/files/main.scene.toml" "[[objects]]\nname = 'camera'\nposition = [0.0, 1.0, 5.0]\n\n[objects.camera]\n")
file(WRITE "${OUT}/asked/files/props/notes.txt" "kept\n")
story(drop_waits "PROJECT=${OUT}/asked/loupe.project.toml" "OUTSIDE=${OUT}/outside")
file(WRITE "${OUT}/read/loupe.project.toml" "name = 'files'\nroots = ['files']\n")
file(WRITE "${OUT}/read/files/one.import.toml" "[source]\npath = 'one.obj'\n")
file(WRITE "${OUT}/read/files/two.import.toml" "[source]\npath = 'two.obj'\n")
file(WRITE "${OUT}/read/changed.toml" "[source]\npath = 'changed.obj'\n")
set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/held_read")
story(import_read "PROJECT=${OUT}/read/loupe.project.toml" "FILES=${OUT}/read/files" "CHANGED=${OUT}/read/changed.toml")
unset(ENV{PYTHONPATH})
if(failed)
    message(FATAL_ERROR "authoring recipes failed: ${failed}")
endif()
made("${OUT}/made/My project/loupe.project.toml")
made("${OUT}/made/My project/yard.scene.toml")
made("${OUT}/cornell/Cornell box/room.mtl")
made("${OUT}/cornell/Cornell box/cube.mtl")
made("${OUT}/cornell/Cornell box/box.scene.toml")
made("${OUT}/files/files/rooms/first.scene.toml")
made("${OUT}/files/files/props")
made("${OUT}/files/files/notes.txt")
made("${OUT}/drop/files/shape.bundle")
made("${OUT}/in/files/props/shape.mtl")
made("${OUT}/in/files/props/shape.bundle")
made("${OUT}/in/files/other.bundle")
made("${OUT}/in/files/model.blend")
made("${OUT}/asked/files/props/shape.bundle")
if(EXISTS "${OUT}/asked/ran")
    message(FATAL_ERROR "drop_waits: the autana nobody chose ran its importer")
endif()
