set(demo "${AUTANA_DIR}/launcher/demo")
set(sponza_toml "${demo}/sponza/sponza.scene.toml")
find_program(SH NAMES sh REQUIRED)
# The tests build their packs with autana's build_pack.py, on the Python found here.
find_package(Python3 ${python_min} REQUIRED COMPONENTS Interpreter)

# The packs the tests open, built once: most open a .apak; those on the scene
# file itself (parity_scene_toml, scene_toml_*, compare_*) have loupe build it.
set(packs "${CMAKE_CURRENT_BINARY_DIR}/packs")
set(sponza "${packs}/sponza.apak")
# Sponza's flight: the scene's first camera stands still, so tests that fly
# its path name this one, as autana's app and viewer test do.
set(sponza_camera camera)
set(water "${packs}/water.apak")
set(clips_toml "${CMAKE_CURRENT_SOURCE_DIR}/stories/timeline/clips/clips.scene.toml")
add_test(NAME packs COMMAND "${Python3_EXECUTABLE}" "${AUTANA_DIR}/launcher/tools/r3d/build_pack.py" -o "${packs}"
                            "${sponza_toml}" "${demo}/water/water.scene.toml"
                            "${CMAKE_CURRENT_SOURCE_DIR}/flight/flight.scene.toml" "${clips_toml}")
set_tests_properties(packs PROPERTIES FIXTURES_SETUP packs)

# A test on the packs, one at a time: each run draws the same scene.
function(on_packs test)
    set_tests_properties(${test} PROPERTIES FIXTURES_REQUIRED packs RESOURCE_LOCK sponza)
endfunction()

# The include path loupe_core compiles with, in order, for the gate to resolve includes against.
file(GENERATE OUTPUT "${CMAKE_BINARY_DIR}/include_dirs.txt"
     CONTENT "$<JOIN:$<TARGET_PROPERTY:loupe_core,INCLUDE_DIRECTORIES>,\n>\n")
add_test(NAME include_gate COMMAND "${CMAKE_COMMAND}" "-DSOURCE_DIR=${PROJECT_SOURCE_DIR}" "-DAUTANA_DIR=${AUTANA_DIR}"
         "-DINCLUDE_DIRS=${CMAKE_BINARY_DIR}/include_dirs.txt" -P "${CMAKE_CURRENT_SOURCE_DIR}/include_gate.cmake")
# Every window, menu item, control, key, asset kind, setting and flag the source
# has, a page or row in docs/, and no row for one it no longer has.
add_test(NAME manual_complete COMMAND "${Python3_EXECUTABLE}" "${PROJECT_SOURCE_DIR}/tools/docs/manual_gate.py"
                                      "${PROJECT_SOURCE_DIR}")

add_executable(renderer_test renderer_test.cpp)
target_link_libraries(renderer_test PRIVATE loupe_core)
target_include_directories(renderer_test SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
add_test(NAME renderer COMMAND renderer_test)
add_test(NAME renderer_no_compiler COMMAND renderer_test "${AUTANA_DIR}" "${CMAKE_CURRENT_BINARY_DIR}/no-compiler")
set_tests_properties(renderer_no_compiler PROPERTIES ENVIRONMENT "PATH=")
add_test(NAME renderer_checkout COMMAND renderer_test "${AUTANA_DIR}" "${sponza}"
         "${CMAKE_CURRENT_BINARY_DIR}/renderer.bmp")
on_packs(renderer_checkout)
add_executable(renderer_jobs_test renderer_jobs_test.cpp)
target_link_libraries(renderer_jobs_test PRIVATE loupe_core)
set(renderer_jobs untrusted nested submodule lfs cancel broken)
if(NOT WIN32 OR CMAKE_VERSION VERSION_GREATER_EQUAL 4.2)
    list(APPEND renderer_jobs letters) # MinGW's linker needs CMake's short object names
endif()
if(WIN32)
    list(APPEND renderer_jobs planted) # which looks for programs in the current folder first
endif()
foreach(job IN LISTS renderer_jobs)
    add_test(NAME renderer_${job} COMMAND "${CMAKE_COMMAND}" "-DJOB=${job}"
             "-DTEST=$<TARGET_FILE:renderer_jobs_test>" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/renderer-${job}"
             "-DGIT=${GIT_EXECUTABLE}" "-DPYTHON=${Python3_EXECUTABLE}" "-DAUTANA=${AUTANA_DIR}"
             "-DLIBRARY=$<TARGET_FILE:autana_render>" -P "${CMAKE_CURRENT_SOURCE_DIR}/renderer_jobs.cmake")
endforeach()

# loupe on SCENE and autana's scene_viewer.sh on sponza's .scene.toml, same arguments; ARGS are |-separated.
function(parity name scene args)
    add_test(NAME parity_${name} COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DSH=${SH}"
             "-DAUTANA_DIR=${AUTANA_DIR}" "-DVIEWER_SCENE=${sponza_toml}" "-DSCENE=${scene}" "-DARGS=${args}"
             "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/parity_${name}" -P "${CMAKE_CURRENT_SOURCE_DIR}/parity.cmake")
    on_packs(parity_${name})
endfunction()
parity(defaults "${sponza}" "")
parity(textured "${sponza}" "--textured|atrium_fitted_full|--frames|3|--video")
parity(every_flag "${sponza}"
       "--object|atrium_fitted_full|--camera|tour|--view|meshlets|--set|render.batched=0|--frames|4|--dt|50|--video")

# loupe on ARGS (|-separated, run in the test's own folder) exits EXIT, saying
# REASON (a regex) on stderr; with EMPTY_PATH after them, on a PATH that holds nothing.
function(refused name args exit reason)
    set(empty_path OFF)
    if("EMPTY_PATH" IN_LIST ARGN)
        set(empty_path ON)
    endif()
    add_test(NAME ${name} COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DARGS=${args}" "-DEXIT=${exit}"
             "-DREASON=${reason}" "-DEMPTY_PATH=${empty_path}" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/${name}"
             -P "${CMAKE_CURRENT_SOURCE_DIR}/refused.cmake")
    on_packs(${name})
endfunction()
# The scene file renders as the viewer renders it: on the pinned checkout's
# tools in a source build, on the ones found at run time in the downloads.
parity(scene_toml "${sponza_toml}" "")
refused(textured_missing "${sponza}|--textured|camera|-o|out.bmp" 1 "renderer 'camera' has no textures")
if(NOT LOUPE_PINNED_TOOLS AND NOT LOUPE_CARRIED_PYTHON)
    string(REPLACE "." "\." python_min_regex "${python_min}")
    # With no Python on PATH: refused, saying what is missing and how to get it.
    refused(scene_toml_missing "${sponza_toml}|-o|out.bmp" 1 "Python ${python_min_regex} or newer on PATH" EMPTY_PATH)
endif()

# A pack of the next format version, refused with autana's own reason, read from its source.
file(STRINGS "${AUTANA_DIR}/launcher/main/asset/asset_pack.h" version REGEX "#define ASSET_PACK_VERSION ")
string(REGEX REPLACE ".*ASSET_PACK_VERSION +([0-9]+)U?.*" "\\1" version "${version}")
math(EXPR next_version "${version} + 1")
file(STRINGS "${AUTANA_DIR}/launcher/main/asset/asset_pack.c" reason REGEX "case ASSET_ERR_VERSION: return")
string(REGEX REPLACE ".*return \"([^\"]+)\".*" "\\1" reason "${reason}")
set(next_pack "${CMAKE_CURRENT_BINARY_DIR}/next_version/sponza.apak")
add_test(NAME next_version_pack COMMAND "${Python3_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/set_pack_version.py"
                                        "${sponza}" "${next_version}" "${next_pack}")
set_tests_properties(next_version_pack PROPERTIES FIXTURES_REQUIRED packs FIXTURES_SETUP next_version)
refused(wrong_version_refused "${next_pack}|-o|out.bmp" 1 "sponza.apak: ${reason}")
set_tests_properties(wrong_version_refused PROPERTIES FIXTURES_REQUIRED "packs;next_version")

# --frame and --compare (src/path): one frame of the camera path, alone or for
# both sides, is what a straight run to it writes; a compare video's difference
# is nothing against the same pack and something under other flags.
add_executable(same_image same_image.cpp)
target_link_libraries(same_image PRIVATE SDL3::SDL3-static)
add_test(NAME same_image_limits COMMAND "${Python3_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/same_image_test.py"
         "$<TARGET_FILE:same_image>" "${CMAKE_CURRENT_BINARY_DIR}/same_image_limits")
add_executable(path_timing_test path_timing_test.cpp)
target_link_libraries(path_timing_test PRIVATE loupe_core loupe_path)
add_test(NAME path_timing COMMAND path_timing_test)
# --frame FRAME on SCENE at --dt 50 under ARGS, with COMPARE and B_ARGS when given (tests/path_frame.cmake).
function(path_frame name scene args compare b_args)
    add_test(NAME ${name} COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>"
             "-DSAME_IMAGE=$<TARGET_FILE:same_image>" "-DSCENE=${scene}" "-DPACK=${sponza}" "-DARGS=${args}"
             -DFRAME=3 -DDT=50 "-DCOMPARE=${compare}" "-DB_ARGS=${b_args}" "-DGIT=${GIT_EXECUTABLE}"
             "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/${name}" -P "${CMAKE_CURRENT_SOURCE_DIR}/path_frame.cmake")
    on_packs(${name})
endfunction()
path_frame(frame "${sponza}" "--camera|${sponza_camera}|--view|meshlets" "" "")
refused(frame_past_end "${sponza}|--frames|3|--dt|50|--frame|3|-o|f.png" 2 "the path has frames 0 to 2 at --dt 50, not 3")
if(LOUPE_PINNED_TOOLS)
    # The scene's own checkout: a folder, and its HEAD checked out as a worktree.
    get_filename_component(autana_dir "${AUTANA_DIR}" ABSOLUTE)
    path_frame(frame_compare "${sponza_toml}" "--camera|${sponza_camera}" "${autana_dir}"
               "--camera ${sponza_camera} --view meshlets --object atrium_fitted_full")
    # A's --set must not reach B: B's frame is a fresh run's under its own flags.
    path_frame(frame_compare_set "${sponza_toml}" "--camera|${sponza_camera}|--set|render.cull=0" "${autana_dir}"
               "--camera ${sponza_camera} --view shaded")
    # HEAD's worktree clones its submodules, from the network.
    path_frame(frame_compare_head "${sponza_toml}" "--camera|${sponza_camera}" HEAD "")
    # --frames 3 at --dt 100 (tests/path_video.cmake).
    function(path_video name b_args expect)
        add_test(NAME ${name} COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DPYTHON=${Python3_EXECUTABLE}"
                 "-DSCENE=${sponza_toml}" "-DCOMPARE=${autana_dir}" "-DB_ARGS=${b_args}" -DFRAMES=3 -DDT=100
                 "-DEXPECT=${expect}" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/${name}"
                 -P "${CMAKE_CURRENT_SOURCE_DIR}/path_video.cmake")
        on_packs(${name})
        set_tests_properties(${name} PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
    endfunction()
    path_video(compare_same "" same)
    path_video(compare_view "--view meshlets" differ)
    path_video(compare_textures "--textured atrium_fitted_full" differ)
    refused(compare_bad_rev "${sponza_toml}|--camera|${sponza_camera}|--compare|no-such-rev|--frame|1|-o|f.png" 2
            "not a revision or directory: no-such-rev")
    # A folder that is no checkout of the scene: this test's own.
    refused(compare_no_scene "${sponza_toml}|--camera|${sponza_camera}|--compare|.|--frame|1|-o|f.png" 2 ". has no launcher/demo/sponza/sponza.scene.toml")
else()
    refused(compare_missing "${sponza_toml}|--compare|HEAD|--video|v.mp4" 2 "git on PATH" EMPTY_PATH)
endif()

# A frame record stream: a host run's --record opened as a .framerec and fed live.
add_executable(stream_test stream_test.cpp)
target_link_libraries(stream_test PRIVATE loupe_core)
add_test(NAME stream COMMAND stream_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/stream"
                            "${CMAKE_CURRENT_SOURCE_DIR}/recordings")
if(TARGET firmware_packs)
    add_dependencies(stream_test firmware_packs)
endif()
on_packs(stream)

# A board's recording against a fake autana record, and the board list's parse.
add_executable(fake_record fake_record.cpp)
add_executable(board_link_test board_link_test.cpp)
target_link_libraries(board_link_test PRIVATE loupe_core loupe_window)
add_test(NAME board_link COMMAND board_link_test "$<TARGET_FILE:fake_record>" "${CMAKE_CURRENT_BINARY_DIR}/board_link")

add_executable(seek_test seek_test.cpp)
target_link_libraries(seek_test PRIVATE loupe_core)
add_test(NAME seek COMMAND seek_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/seek.bmp" ${sponza_camera})
on_packs(seek)

# The mean of the latest values, Frames::draw_ms()'s window.
add_executable(latest_mean_test latest_mean_test.cpp)
target_link_libraries(latest_mean_test PRIVATE loupe_core)
add_test(NAME latest_mean COMMAND latest_mean_test)

# The observer: Frames::observe on the cull view, and its start speed and ImGui steering.
add_executable(observe_test observe_test.cpp)
target_link_libraries(observe_test PRIVATE loupe_core)
add_test(NAME observe COMMAND observe_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/observe.bmp" ${sponza_camera})
on_packs(observe)
add_executable(observer_test observer_test.cpp)
target_link_libraries(observer_test PRIVATE loupe_core loupe_window)
add_test(NAME observer_steer COMMAND observer_test)

# The live meter's rate, latency and marks on made-up times.
add_executable(live_meter_test live_meter_test.cpp)
target_link_libraries(live_meter_test PRIVATE loupe_core)
add_test(NAME live_meter COMMAND live_meter_test)

# A wait's bar keeps its size and its words' place as it becomes measurable.
add_executable(wait_notice_test wait_notice_test.cpp)
target_link_libraries(wait_notice_test PRIVATE loupe_core loupe_window)
add_test(NAME wait_notice COMMAND wait_notice_test)

add_executable(theme_test theme_test.cpp)
target_link_libraries(theme_test PRIVATE loupe_core loupe_window)
add_test(NAME theme COMMAND theme_test)
add_executable(failure_test failure_test.cpp)
target_link_libraries(failure_test PRIVATE loupe_core loupe_window)
add_test(NAME failure COMMAND failure_test)
# Packages' listing state, with no window.
add_executable(package_cache_test package_cache_test.cpp)
target_link_libraries(package_cache_test PRIVATE loupe_core)
add_test(NAME package_cache COMMAND package_cache_test "${CMAKE_CURRENT_BINARY_DIR}/package_cache")

# An autana from a git address, a repository on this disk standing in for one elsewhere.
add_executable(git_address_test git_address_test.cpp)
target_link_libraries(git_address_test PRIVATE loupe_core)
add_test(NAME git_address COMMAND git_address_test)
add_executable(fetched_test fetched_test.cpp)
target_link_libraries(fetched_test PRIVATE loupe_core)
target_include_directories(fetched_test SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
add_test(NAME fetched COMMAND fetched_test "${CMAKE_CURRENT_BINARY_DIR}/fetched")
add_executable(add_autana_test add_autana_test.cpp)
target_link_libraries(add_autana_test PRIVATE loupe_core loupe_window)
target_include_directories(add_autana_test SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
add_test(NAME add_autana COMMAND add_autana_test "${CMAKE_CURRENT_BINARY_DIR}/add_autana")
add_executable(autanas_test autanas_test.cpp)
target_link_libraries(autanas_test PRIVATE loupe_core)
add_test(NAME autanas COMMAND autanas_test "${CMAKE_CURRENT_BINARY_DIR}/autanas")
add_executable(autana_choice_test autana_choice_test.cpp)
target_link_libraries(autana_choice_test PRIVATE loupe_core loupe_window)
target_include_directories(autana_choice_test SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
add_test(NAME autana_choice COMMAND autana_choice_test "${CMAKE_CURRENT_BINARY_DIR}/autana_choice")
# A project's meshes are made by the autana it chose, trusted, and by no other.
add_executable(imports_test imports_test.cpp)
target_link_libraries(imports_test PRIVATE loupe_core loupe_window)
target_include_directories(imports_test SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
add_test(NAME imports COMMAND imports_test "${CMAKE_CURRENT_BINARY_DIR}/imports")
add_executable(packages_panel_test packages_panel_test.cpp)
target_link_libraries(packages_panel_test PRIVATE loupe_core loupe_window)
add_test(NAME packages_panel COMMAND packages_panel_test)
# The window's background job: taken once landed, cancelled, replaced.
add_executable(background_job_test background_job_test.cpp)
target_link_libraries(background_job_test PRIVATE loupe_core loupe_window)
add_test(NAME background_job COMMAND background_job_test)

# The panels drawn headless at several widths fit them, and are kept as BMPs to look at.
add_executable(panel_fit_test panel_fit_test.cpp)
target_link_libraries(panel_fit_test PRIVATE loupe_core loupe_window)
add_test(NAME panel_fit COMMAND panel_fit_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/panel_fit")
on_packs(panel_fit)

# A flown camera's frame history: whole for a path played, none kept over a jump.
add_executable(flight_test flight_test.cpp)
target_link_libraries(flight_test PRIVATE loupe_core)
add_test(NAME flight COMMAND flight_test "${packs}/flight.apak" "${CMAKE_CURRENT_BINARY_DIR}/flight.bmp")
on_packs(flight)

add_executable(whole_path_test whole_path_test.cpp)
target_link_libraries(whole_path_test PRIVATE loupe_core)
add_test(NAME whole_path COMMAND whole_path_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/whole_path.bmp"
                                   ${sponza_camera})
on_packs(whole_path)

add_executable(thinning_test thinning_test.cpp)
target_link_libraries(thinning_test PRIVATE loupe_core)
# Budgets of 1.5, 3.5 and 4.5 checkpoints: by the test's last frame they thin three, two and one times.
foreach(budget IN ITEMS "3;3" "7;2" "9;1")
    list(GET budget 0 halves)
    list(GET budget 1 thinnings)
    add_test(NAME thinning_${halves} COMMAND thinning_test "${sponza}"
             "${CMAKE_CURRENT_BINARY_DIR}/thinning_${halves}.bmp" ${halves} ${thinnings} ${sponza_camera})
    on_packs(thinning_${halves})
endforeach()

add_executable(view_test view_test.cpp)
target_link_libraries(view_test PRIVATE loupe_core)
add_test(NAME view_switch COMMAND "${CMAKE_COMMAND}" "-DVIEW_TEST=$<TARGET_FILE:view_test>" "-DSCENE=${sponza}"
         "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/view_switch" -P "${CMAKE_CURRENT_SOURCE_DIR}/view_test.cmake")
on_packs(view_switch)

# A scene opened again after another closed, in one process, draws what it
# drew opened first, both ways round; and a pack of the same name from another
# folder, here the next-version pack, is read afresh and refused, leaving the
# next opening unharmed.
add_executable(reopen_test reopen_test.cpp)
target_link_libraries(reopen_test PRIVATE loupe_core)
foreach(order IN ITEMS "sponza;water" "water;sponza")
    list(GET order 0 first)
    list(GET order 1 second)
    add_test(NAME reopen_${first} COMMAND reopen_test "${CMAKE_CURRENT_BINARY_DIR}/reopen_${first}" "${${first}}"
                                          "${${second}}" "${${first}}")
    on_packs(reopen_${first})
endforeach()
add_test(NAME reopen_same_name COMMAND reopen_test "${CMAKE_CURRENT_BINARY_DIR}/reopen_same_name" "${sponza}"
                                       --refused "${next_pack}" "${sponza}")
set_tests_properties(reopen_same_name PROPERTIES FIXTURES_REQUIRED "packs;next_version" RESOURCE_LOCK sponza)

# The pack a scene goes in, its own or its folder's, as build_pack.py --pack-of says.
add_executable(pack_test pack_test.cpp)
target_link_libraries(pack_test PRIVATE loupe_core)
add_test(NAME pack_of COMMAND pack_test "${AUTANA_DIR}" "${CMAKE_CURRENT_BINARY_DIR}/pack_of")
# --frame, --compare and --b-args parse only with what they need.
add_executable(options_test options_test.cpp)
target_link_libraries(options_test PRIVATE loupe_core)
add_test(NAME path_flags COMMAND options_test)
# A tool loupe runs gets its arguments and paths intact, its output in the log.
add_executable(process_test process_test.cpp)
target_link_libraries(process_test PRIVATE loupe_core)
add_test(NAME run_logged COMMAND process_test "${CMAKE_CURRENT_BINARY_DIR}/run_logged")
# The pack tool's programs: the pinned ones, or found at run time by a download.
add_executable(tools_test tools_test.cpp)
target_link_libraries(tools_test PRIVATE loupe_core)
# It imports meshes too, where the importer was built (cmake/autana_package.cmake).
set(importer_meshes "")
if(importer_libraries)
    set(importer_meshes "${CMAKE_CURRENT_SOURCE_DIR}/stories/authoring/mesh")
endif()
add_test(NAME tools COMMAND tools_test "${CMAKE_CURRENT_BINARY_DIR}/tools" "${AUTANA_DIR}" ${importer_meshes})

# The editor: its documents, undo and matrices; Frames::place on the sponza
# pack; and a save through autana's scene_edit.py on a copy of the capybara
# scene, so the test never writes autana's own files.
add_executable(editor_test editor_test.cpp)
target_link_libraries(editor_test PRIVATE loupe_core loupe_window)
add_test(NAME editor_docs COMMAND editor_test)
add_executable(name_field_test name_field_test.cpp)
target_link_libraries(name_field_test PRIVATE loupe_core loupe_window)
add_test(NAME name_field COMMAND name_field_test)
# Camera paths: the curve against autana's camera_keys.py, the key edits, and
# scene_edit.py's path arguments and parses.
add_executable(camera_path_test camera_path_test.cpp)
target_link_libraries(camera_path_test PRIVATE loupe_core)
add_test(NAME camera_paths COMMAND camera_path_test)
# Track-form timelines: the curve as autana samples it, auto tangents, Key
# here's key, read-tracks' parse and SetTracks' undo.
add_executable(tracks_test tracks_test.cpp)
target_link_libraries(tracks_test PRIVATE loupe_core)
add_test(NAME tracks COMMAND tracks_test)
add_executable(outliner_test outliner_test.cpp)
target_link_libraries(outliner_test PRIVATE loupe_core loupe_window)
add_test(NAME outliner COMMAND outliner_test)
# Every panel closes, opens again at home, and is in the Window menu.
add_executable(dock_panels_test dock_panels_test.cpp)
target_link_libraries(dock_panels_test PRIVATE loupe_core loupe_window)
add_test(NAME dock_panels COMMAND dock_panels_test)
# What Loupe remembers between runs, and where its window opens.
add_executable(store_test store_test.cpp)
target_link_libraries(store_test PRIVATE loupe_core loupe_window)
add_test(NAME store COMMAND store_test "${CMAKE_CURRENT_BINARY_DIR}/store")
add_executable(left_test left_test.cpp)
target_link_libraries(left_test PRIVATE loupe_core loupe_window)
add_test(NAME left COMMAND left_test "${CMAKE_CURRENT_BINARY_DIR}/left")
add_executable(window_place_test window_place_test.cpp)
target_link_libraries(window_place_test PRIVATE loupe_core loupe_window)
add_test(NAME window_place COMMAND window_place_test)
add_test(NAME window_kept COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DSTORE_TEST=$<TARGET_FILE:store_test>"
                                  "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/window_kept" -P "${CMAKE_CURRENT_SOURCE_DIR}/window_kept.cmake")
set_tests_properties(window_kept PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")

add_executable(window_icons_test window_icons_test.cpp)
target_link_libraries(window_icons_test PRIVATE loupe_window)
add_test(NAME window_icons COMMAND window_icons_test)
add_executable(centring_test centring_test.cpp)
target_link_libraries(centring_test PRIVATE loupe_core loupe_window)
add_test(NAME centring COMMAND centring_test)
# The Inspector's list: open, folded, long and empty.
add_executable(list_test list_test.cpp)
target_link_libraries(list_test PRIVATE loupe_core loupe_window)
add_test(NAME list COMMAND list_test)
add_executable(path_editor_test path_editor_test.cpp)
target_link_libraries(path_editor_test PRIVATE loupe_core loupe_window)
add_test(NAME path_editor COMMAND path_editor_test)
add_executable(second_view_test second_view_test.cpp)
target_link_libraries(second_view_test PRIVATE loupe_core)
add_test(NAME second_view COMMAND second_view_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/second_view.bmp" lion tour)
add_test(NAME second_view_director COMMAND second_view_test "${packs}/flight.apak"
                                                              "${CMAKE_CURRENT_BINARY_DIR}/second_view_director.bmp" prop_0 camera)
add_test(NAME second_view_tracks COMMAND second_view_test "${packs}/clips.apak"
         "${CMAKE_CURRENT_BINARY_DIR}/second_view_tracks.bmp" capybara camera "${clips_toml}")
on_packs(second_view)
on_packs(second_view_tracks)
on_packs(second_view_director)
add_executable(place_test place_test.cpp)
target_link_libraries(place_test PRIVATE loupe_core)
add_test(NAME place COMMAND place_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/place.bmp" ${sponza_camera})
on_packs(place)
if(LOUPE_PINNED_TOOLS)
    set(capybara_copy "${CMAKE_CURRENT_BINARY_DIR}/scene_save/capybara")
    add_test(NAME scene_save_copy COMMAND "${CMAKE_COMMAND}" -E copy_directory "${demo}/capybara" "${capybara_copy}")
    set_tests_properties(scene_save_copy PROPERTIES FIXTURES_SETUP scene_save_copy)
    add_executable(scene_save_test scene_save_test.cpp)
    target_link_libraries(scene_save_test PRIVATE loupe_core loupe_window)
    add_test(NAME scene_save COMMAND scene_save_test "${capybara_copy}/capybara.scene.toml")
    set_tests_properties(scene_save PROPERTIES FIXTURES_REQUIRED scene_save_copy)
    # On a copy of tests/moved: each edit's picture against the saved scene's opened again, and the handles dragged.
    foreach(edits IN ITEMS moved handles)
        add_executable(${edits}_test ${edits}_test.cpp)
        target_link_libraries(${edits}_test PRIVATE loupe_core loupe_window)
        add_test(NAME ${edits} COMMAND ${edits}_test "${CMAKE_CURRENT_SOURCE_DIR}/moved"
                                       "${CMAKE_CURRENT_BINARY_DIR}/${edits}_scene" "${demo}")
    endforeach()
    # What the editor opens a scene with, in one run of scene_edit.py.
    add_executable(scene_read_test scene_read_test.cpp)
    target_link_libraries(scene_read_test PRIVATE loupe_core)
    add_test(NAME scene_read COMMAND scene_read_test "${demo}/sponza/sponza.scene.toml")
    set(tour_copy "${CMAKE_CURRENT_BINARY_DIR}/path_save/tour.keys.toml")
    add_test(NAME path_save_copy COMMAND "${CMAKE_COMMAND}" -E copy "${demo}/sponza/tour.keys.toml" "${tour_copy}")
    set_tests_properties(path_save_copy PROPERTIES FIXTURES_SETUP path_save_copy)
    add_executable(path_save_test path_save_test.cpp)
    target_link_libraries(path_save_test PRIVATE loupe_core)
    add_test(NAME path_save COMMAND path_save_test "${tour_copy}")
    set_tests_properties(path_save PROPERTIES FIXTURES_REQUIRED path_save_copy)
endif()

# The log's ring, sink, file, tails and stderr capture, and the Console's lines.
add_executable(log_test log_test.cpp)
target_link_libraries(log_test PRIVATE loupe_core loupe_window)
add_test(NAME log COMMAND log_test "${CMAKE_CURRENT_BINARY_DIR}/log")

add_executable(library_test library_test.cpp)
target_link_libraries(library_test PRIVATE loupe_core)
add_test(NAME library COMMAND library_test "${CMAKE_CURRENT_BINARY_DIR}/library")

# Projects: the file, the scan, untitled projects and the checkout; and the
# watch on the roots, on the system's own file events.
add_executable(scene_text_test scene_text_test.cpp)
target_link_libraries(scene_text_test PRIVATE loupe_core)
add_test(NAME scene_text COMMAND scene_text_test)
add_executable(project_test project_test.cpp)
target_link_libraries(project_test PRIVATE loupe_core)
add_test(NAME project COMMAND project_test "${CMAKE_CURRENT_BINARY_DIR}/project")
# What comes into a project: files dropped on it, and which sources are imported when.
add_executable(take_in_test take_in_test.cpp)
target_link_libraries(take_in_test PRIVATE loupe_core)
add_test(NAME project_take_in COMMAND take_in_test "${CMAKE_CURRENT_BINARY_DIR}/take_in")
add_executable(import_queue_test import_queue_test.cpp)
target_link_libraries(import_queue_test PRIVATE loupe_core)
add_test(NAME import_queue COMMAND import_queue_test "${CMAKE_CURRENT_BINARY_DIR}/import_queue")

# Demo projects: the copy, its edits, and its refresh.
add_executable(demos_test demos_test.cpp)
target_link_libraries(demos_test PRIVATE loupe_core)
add_test(NAME demos COMMAND demos_test "${CMAKE_CURRENT_BINARY_DIR}/demos")

# A demo's source fetched, checked and compared with, from a folder standing in for GitHub.
add_executable(demo_source_test demo_source_test.cpp)
target_link_libraries(demo_source_test PRIVATE loupe_core loupe_window)
add_test(NAME demo_source COMMAND demo_source_test "${CMAKE_CURRENT_BINARY_DIR}/demo_source")
# A fetch that hangs fails here rather than holding the run.
set_tests_properties(demo_source PROPERTIES TIMEOUT 120)
# What makes and publishes those archives (tools/ci/demo_sources.py), named as the test above asks for them.
add_test(NAME demo_archives COMMAND "${Python3_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/demo_sources_test.py"
                                    "${AUTANA_DIR}" $<TARGET_FILE:demo_source_test>)

add_executable(import_test import_test.cpp)
target_link_libraries(import_test PRIVATE loupe_core)
add_test(NAME import_settings COMMAND import_test "${CMAKE_CURRENT_BINARY_DIR}/import")

# A source mesh read whole, from each format, and two versions of one laid over each other.
add_executable(source_test source_test.cpp)
target_link_libraries(source_test PRIVATE loupe_core)
add_test(NAME source_mesh COMMAND source_test "${CMAKE_CURRENT_BINARY_DIR}/source")
# Its images and the view settings kept for it.
add_executable(source_view_test source_view_test.cpp)
target_link_libraries(source_view_test PRIVATE loupe_core)
add_test(NAME source_view COMMAND source_view_test "${CMAKE_CURRENT_BINARY_DIR}/source_view")

add_executable(watcher_test watcher_test.cpp)
target_link_libraries(watcher_test PRIVATE loupe_core)
add_test(NAME project_watch COMMAND watcher_test "${CMAKE_CURRENT_BINARY_DIR}/project_watch")
# A watch that hangs fails here rather than holding the run.
set_tests_properties(project_watch PROPERTIES TIMEOUT 120)

# The window drawn offscreen for a few ticks, on SCENE or on the start panel
# without one: on Linux CI, Mesa's lavapipe.
set(window_ticks 10)
function(window_smoke name scene)
    add_test(NAME ${name} COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DSCENE=${scene}"
             "-DTICKS=${window_ticks}" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/${name}"
             -P "${CMAKE_CURRENT_SOURCE_DIR}/window_smoke.cmake")
    on_packs(${name})
    set_tests_properties(${name} PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endfunction()
window_smoke(window_smoke "${sponza}")
window_smoke(window_start "")
# A source mesh drawn on a device of its own, the drawing library alone: 2.16
# million triangles counted by the GPU.
add_executable(path_trace_test path_trace_test.cpp)
target_link_libraries(path_trace_test PRIVATE loupe_draw)
add_test(NAME path_trace COMMAND path_trace_test "${AUTANA_DIR}/launcher/demo/bistro/bistro.scene.toml")

add_executable(mesh_drawing_test mesh_drawing_test.cpp)
target_link_libraries(mesh_drawing_test PRIVATE loupe_draw)
add_test(NAME mesh_drawing COMMAND "${CMAKE_COMMAND}" "-DTEST=$<TARGET_FILE:mesh_drawing_test>"
                                   "-DDATA=${CMAKE_CURRENT_BINARY_DIR}/mesh_drawing" -P "${CMAKE_CURRENT_SOURCE_DIR}/window_test.cmake")
set_tests_properties(mesh_drawing PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
# A source mesh shown in the window and picked.
add_executable(mesh_view_test mesh_view_test.cpp)
target_link_libraries(mesh_view_test PRIVATE loupe_core loupe_window)
add_test(NAME mesh_view COMMAND "${CMAKE_COMMAND}" "-DTEST=$<TARGET_FILE:mesh_view_test>"
                                "-DDATA=${CMAKE_CURRENT_BINARY_DIR}/mesh_view" -P "${CMAKE_CURRENT_SOURCE_DIR}/window_test.cmake")
set_tests_properties(mesh_view PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
# A scene beside its own source and beside the original it was copied from: the skylines agree.
add_executable(compare_view_test compare_view_test.cpp)
target_link_libraries(compare_view_test PRIVATE loupe_core loupe_window)
add_test(NAME compare_source
         COMMAND "${CMAKE_COMMAND}" "-DTEST=$<TARGET_FILE:compare_view_test>" "-DDATA=${CMAKE_CURRENT_BINARY_DIR}/compare_view"
                 "-DARGS=${CMAKE_CURRENT_SOURCE_DIR}/stories/source/props.scene.toml;${demo}/stress/prop.obj;${CMAKE_CURRENT_SOURCE_DIR}/stories/source/courtyard.gltf;${CMAKE_CURRENT_BINARY_DIR}/compare_view/last.bmp"
                 -P "${CMAKE_CURRENT_SOURCE_DIR}/window_test.cmake")
set_tests_properties(compare_source PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
# The shaders' compiled form, kept beside them, is what they compile to.
add_test(NAME shaders_current COMMAND "${Python3_EXECUTABLE}" "${PROJECT_SOURCE_DIR}/tools/shaders/compile.py" --check)
set_tests_properties(shaders_current PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
if(NOT LOUPE_PINNED_TOOLS)
    # A demo's .scene.toml with no Python on PATH: the window opens the ready-made
    # pack installed beside loupe while the scene is as shipped (run_window.cpp),
    # and once it is edited names the Python missing, or, with one carried, refuses its bakes.
    add_test(NAME window_sample
             COMMAND "${CMAKE_COMMAND}" "-DLOUPE=$<TARGET_FILE:loupe>" "-DSCENE=${sponza_toml}" "-DSAMPLE=${sponza}"
                     "-DSAMPLES=${samples_from_exe}" "-DTICKS=${window_ticks}"
                     "-DCARRIED=${autana_packages}" "-DPACKAGES=${packages_from_exe}"
                     "-DCARRIED_PYTHON=${LOUPE_CARRIED_PYTHON}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/window_sample" -P "${CMAKE_CURRENT_SOURCE_DIR}/window_sample.cmake")
    on_packs(window_sample)
    set_tests_properties(window_sample PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()

# The docs' pictures of the window, docs/shots: each recipe in
# stories/doc_shots run offscreen, each picture must hold the pixels committed
# (doc_shots.cmake). The recipes open .scene.toml files.
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_test(NAME doc_shots_current
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>"
                     "-DSAME_IMAGE=$<TARGET_FILE:same_image>" "-DRECIPES=${CMAKE_CURRENT_SOURCE_DIR}/stories/doc_shots"
                     "-DDOCS=${PROJECT_SOURCE_DIR}/docs/shots" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/doc_shots" -DCHECK=ON
                     "-DSOURCE=${PROJECT_SOURCE_DIR}" "-DAUTANA=${AUTANA_DIR}" "-DPYTHON=${Python3_EXECUTABLE}"
                     "-DREPO=${LOUPE_REPO}" -P "${CMAKE_CURRENT_SOURCE_DIR}/doc_shots.cmake")
    on_packs(doc_shots_current)
    set_tests_properties(doc_shots_current PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# Every scene the pinned autana ships opened, the first from the demo project
# too, and its camera flown by hand at the observer's speed
# (stories/scene/run.cmake).
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_test(NAME scene_fly
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DAUTANA=${AUTANA_DIR}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/scene_fly" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/scene/run.cmake")
    on_packs(scene_fly)
    set_tests_properties(scene_fly PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# A source mesh opened, flown, picked and stood on another axis; a scene
# opened over a long read is water.apak from the packs fixture, built once for
# every test that opens it (stories/source/run.cmake).
if(LOUPE_STORYBOARD)
    add_test(NAME source_open
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DPACKS=${packs}"
                     "-DPYTHON=${Python3_EXECUTABLE}" "-DTOOLS=${AUTANA_DIR}/launcher/tools"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/source_open" "-DPINNED=${LOUPE_PINNED_TOOLS}"
                     -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/source/run.cmake")
    on_packs(source_open)
    set_tests_properties(source_open PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# What a project and a scene remember from one run to the next (stories/remember/run.cmake).
if(LOUPE_STORYBOARD)
    add_test(NAME remember
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DPACKS=${packs}"
                     "-DTOOLS=${AUTANA_DIR}/launcher/tools" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/remember"
                     -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/remember/run.cmake")
    on_packs(remember)
    set_tests_properties(remember PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# autana's timeline fixture scrubbed, a key edited and saved, and a key set
# where the prop was moved, through the Timeline and Curves, a clip track's
# blocks drawn, and the window live while an edit's tracks are built
# (stories/timeline/run.cmake).
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_test(NAME timeline
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DAUTANA=${AUTANA_DIR}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/timeline" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/timeline/run.cmake")
    on_packs(timeline)
    set_tests_properties(timeline PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# Saves held, and refused, on the same fixture: an edit, more saves, a close and
# an undo meanwhile (stories/save/run.cmake).
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_test(NAME save
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DAUTANA=${AUTANA_DIR}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/save" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/save/run.cmake")
    on_packs(save)
    set_tests_properties(save PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# A project made from the start panel, the Project panel's right-click menus,
# a mesh dropped on the Outliner, and files dropped on the window from outside
# and copied in by another program (stories/authoring/run.cmake).
if(LOUPE_STORYBOARD)
    add_test(NAME authoring
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>"
                     "-DSAME_IMAGE=$<TARGET_FILE:same_image>" "-DPYTHON=${Python3_EXECUTABLE}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/authoring" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/authoring/run.cmake")
    set_tests_properties(authoring PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()

# Icons and dismissal on the real dialogs (stories/dialogs/run.cmake).
if(LOUPE_STORYBOARD)
    add_test(NAME dialogs
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/dialogs" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/dialogs/run.cmake")
    set_tests_properties(dialogs PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# The demo project, from a copy of the storyboard laid out as the downloads
# are: copied, opened, edited, refreshed (stories/demos/run.cmake).
if(LOUPE_STORYBOARD)
    add_test(NAME demo_project
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>"
                     "-DDEMOS_TEST=$<TARGET_FILE:demos_test>" "-DAUTANA=${AUTANA_DIR}" "-DPYTHON=${Python3_EXECUTABLE}"
                     "-DGIT=${GIT_EXECUTABLE}" "-DCARRIED=${autana_packages}" "-DSAMPLES=${samples_from_exe}"
                     "-DPACKAGES=${packages_from_exe}" "-DPINNED=${LOUPE_PINNED_TOOLS}"
                     "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/demo_project" -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/demos/run.cmake")
    on_packs(demo_project)
    set_tests_properties(demo_project PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# A scene of a project whose autana checkout writes an older scene format,
# refused before that checkout's build_pack.py runs (stories/checkout/run.cmake).
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_test(NAME stale_checkout
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DAUTANA=${AUTANA_DIR}"
                     "-DGIT=${GIT_EXECUTABLE}" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/stale_checkout" "-DRENDERER=$<TARGET_FILE:autana_render>"
                     -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/checkout/run.cmake")
    set_tests_properties(stale_checkout PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
    # Window > Packages: the refusal's Open Packages, and Refresh moving a superproject.
    add_test(NAME packages
             COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>" "-DAUTANA=${AUTANA_DIR}"
                     "-DGIT=${GIT_EXECUTABLE}" "-DOUT=${CMAKE_CURRENT_BINARY_DIR}/packages" "-DRENDERER=$<TARGET_FILE:autana_render>"
                     -P "${CMAKE_CURRENT_SOURCE_DIR}/stories/packages/run.cmake")
    set_tests_properties(packages PROPERTIES SKIP_REGULAR_EXPRESSION "SKIP:")
endif()
# A recipe's steps as read: its maps, their lines, which are Loupe's.
if(LOUPE_STORYBOARD)
    add_executable(recipe_test recipe_test.cpp)
    target_link_libraries(recipe_test PRIVATE loupe_core loupe_recipe)
    add_test(NAME recipe COMMAND recipe_test)
    # A recipe's scroll down a panel to a row ends, at 1.5x too (storyboard/scroll_walk.hpp).
    add_executable(scroll_walk_test scroll_walk_test.cpp)
    target_link_libraries(scroll_walk_test PRIVATE loupe_core)
    add_test(NAME scroll_walk COMMAND scroll_walk_test)
endif()

# A build's id, and the uninstaller that marks an installed copy (cmake/package.cmake).
add_executable(build_id_test build_id_test.cpp)
target_link_libraries(build_id_test PRIVATE loupe_core)
set(uninstaller "")
if(WIN32)
    set(uninstaller "${CPACK_NSIS_UNINSTALL_NAME}.exe")
endif()
add_test(NAME build_id COMMAND build_id_test "${CMAKE_CURRENT_BINARY_DIR}/build_id" ${uninstaller})

# --version names the project version, Loupe's commit, the configured channel,
# portable (the build folder has no uninstaller), and the autana commit compiled.
set(channel_words_None "local build")
set(channel_words_Releases release)
set(channel_words_Main "main build")
add_test(NAME version COMMAND loupe --version)
set_tests_properties(version PROPERTIES PASS_REGULAR_EXPRESSION
    "^loupe ${PROJECT_VERSION} \\([0-9a-f]+, ${channel_words_${LOUPE_CHANNEL}}, portable\\), autana [0-9a-f]+\n$")

# Self-update: the digest, the JSON reader, the offers in saved releases, the
# setting, staging, and a running copy swapped for a staged one.
add_executable(update_test update_test.cpp)
target_link_libraries(update_test PRIVATE loupe_core)
add_test(NAME update COMMAND update_test "${CMAKE_CURRENT_SOURCE_DIR}/update" "${CMAKE_CURRENT_BINARY_DIR}/update")
add_test(NAME stalled_download COMMAND "${Python3_EXECUTABLE}" "${CMAKE_CURRENT_SOURCE_DIR}/stalled_download_test.py"
                                       $<TARGET_FILE:update_test> "${CMAKE_CURRENT_BINARY_DIR}/stalled_download")
set_tests_properties(stalled_download PROPERTIES TIMEOUT 200)
# The main build's tag is the one build.yml publishes.
file(READ "${PROJECT_SOURCE_DIR}/.github/workflows/build.yml" build_yml)
string(FIND "${build_yml}" "publish_main.sh ${LOUPE_MAIN_TAG} " published)
if(published EQUAL -1)
    message(FATAL_ERROR "build.yml does not publish the main build as ${LOUPE_MAIN_TAG} (LOUPE_MAIN_TAG)")
endif()

if(LOUPE_PINNED_TOOLS)
    add_executable(path_test path_test.cpp)
    target_link_libraries(path_test PRIVATE loupe_core)
    foreach(camera IN ITEMS tour lion)
        add_test(NAME path_${camera} COMMAND path_test "${sponza}" "${CMAKE_CURRENT_BINARY_DIR}/path_${camera}.bmp"
                                             "${demo}/sponza/${camera}.keys.toml" ${camera})
        on_packs(path_${camera})
    endforeach()
endif()

# A download keeps packs and unpacked packages in per-user folders
# (pack_cache(), packages::cache_root()); its tests keep theirs in the build
# tree, as LOCALAPPDATA, XDG_CACHE_HOME and XDG_DATA_HOME point there.
if(NOT LOUPE_PINNED_TOOLS)
    set(user_cache "${CMAKE_CURRENT_BINARY_DIR}/user_cache")
    get_property(all_tests DIRECTORY PROPERTY TESTS)
    set_property(TEST ${all_tests} APPEND PROPERTY ENVIRONMENT "LOCALAPPDATA=${user_cache}"
                 "XDG_CACHE_HOME=${user_cache}" "XDG_DATA_HOME=${user_cache}")
endif()
