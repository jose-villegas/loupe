# Every scene the pinned autana ships, each .scene.toml in its launcher/demo,
# opened and flown by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake): fly.yaml on each file, and project.yaml on the first from
# the demo project's Project panel. Each run's output goes in
# OUT/<recipe>-<scene>.log, and a line per scene of what it measured in
# OUT/measured.txt; it fails when any run failed, after running them all.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DOUT=... -P tests/stories/scene/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

# The observer's spec, which every flight must keep, pinned here rather than
# read from the flight: a check against the flight's own speed would pass
# whatever speed it flew at. autana-73nya moves the crossing time into autana's
# fly_motion; this stays the one line to change.
# A flight starts at the speed that crosses the scene's box, corner to corner,
# in CROSSING_S; with no acceleration, a key held any time moves at it.
set(CROSSING_S 20)
# A drag turns the camera this many radians a pixel (FLY_MOTION_RADIANS_PER_PIXEL).
set(TURN_RAD_PER_PX 0.004)
# The share of each a flight may be off by.
set(TOLERANCE 0.01)
# How long each fly key is held (2 s at 30 ticks a second), and how far the look drags.
set(HOLD_TICKS 60)
set(DRAG_PX 100)

# Each scene's ceilings: the seconds from its pack built to its first frame
# (first_frame_s), and the fewest engine frames a second while it flies (fps).
# Pegged from 5 CI runs (Linux, lavapipe): the worst first_frame_s times 1.25
# and the worst fps times 0.75, as one runner was a third slower than another.
# Building the pack is autana's build_pack.py, measured (pack_s) but not held.
# A scene with no row is held to the loosest row, and said so.
set(CEILINGS
    "bistro 1.30 23"
    "butterfly 0.65 24"
    "capybara 0.30 24"
    "herd 0.35 24"
    "sponza 1.25 23"
    "stress 2.10 16"
    "stress_ring 0.65 24"
    "water 0.30 24")

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(MAKE_DIRECTORY "${OUT}")
file(GLOB scenes RELATIVE "${AUTANA}/launcher/demo" "${AUTANA}/launcher/demo/*/*.scene.toml")
if(NOT scenes)
    message(FATAL_ERROR "no .scene.toml under ${AUTANA}/launcher/demo")
endif()
list(JOIN scenes " " listed)
message("scenes: ${listed}")

# The loosest row, for a scene with none.
set(loosest_frame 0)
set(loosest_fps 0)
foreach(row IN LISTS CEILINGS)
    separate_arguments(row)
    list(GET row 1 frame)
    list(GET row 2 fps)
    if(frame GREATER loosest_frame)
        set(loosest_frame ${frame})
    endif()
    if(loosest_fps EQUAL 0 OR fps LESS loosest_fps)
        set(loosest_fps ${fps})
    endif()
endforeach()

set(failed "")
file(WRITE "${OUT}/measured.txt" "recipe scene PACK_S FIRST_FRAME FPS MOVED_DIAG TURNED_RAD\n")
# Runs RECIPE on SCENE (its path under launcher/demo), given as the recipe takes it.
function(run recipe scene given)
    get_filename_component(name "${scene}" NAME_WE)
    set(first_frame_s ${loosest_frame})
    set(min_fps ${loosest_fps})
    set(pegged FALSE)
    foreach(row IN LISTS CEILINGS)
        separate_arguments(row)
        list(GET row 0 named)
        if(named STREQUAL name)
            list(GET row 1 first_frame_s)
            list(GET row 2 min_fps)
            set(pegged TRUE)
        endif()
    endforeach()
    if(NOT pegged)
        message("${recipe} ${scene}: no row in CEILINGS, held to the loosest: ${first_frame_s} s, ${min_fps} fps")
    endif()
    set(log "${OUT}/${recipe}-${name}.log")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-${name}"
                --set "SCENE=${given}" --set "FIRST_FRAME_S=${first_frame_s}" --set "MIN_FPS=${min_fps}"
                --set "CROSSING_S=${CROSSING_S}" --set "TURN_RAD_PER_PX=${TURN_RAD_PER_PX}"
                --set "TOLERANCE=${TOLERANCE}" --set "HOLD_TICKS=${HOLD_TICKS}" --set "DRAG_PX=${DRAG_PX}"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${log}" "${out}")
    # What it measured, from the values its steps kept: - for one not reached.
    set(row "${recipe} ${name}")
    foreach(kept IN ITEMS PACK_S FIRST_FRAME FPS MOVED_DIAG TURNED_RAD)
        if(out MATCHES "loupe-storyboard: ${kept} = ([^ \n]+)")
            string(APPEND row " ${CMAKE_MATCH_1}")
        else()
            string(APPEND row " -")
        endif()
    endforeach()
    file(APPEND "${OUT}/measured.txt" "${row}\n")
    if(status EQUAL 0 AND NOT out MATCHES "Validation Error")
        message("${row}: passed")
    else()
        string(REGEX MATCH "loupe-storyboard: [^\n]*: [^\n]*: [^0-9][^\n]*" why "${out}")
        message("${row}: FAILED (exit ${status}) ${why}; see ${log}")
        set(failed "${failed};${recipe} ${scene}" PARENT_SCOPE)
    endif()
endfunction()

foreach(scene IN LISTS scenes)
    run(fly "${scene}" "${AUTANA}/launcher/demo/${scene}")
endforeach()
list(GET scenes 0 first)
run(project "${first}" "${first}")
if(failed)
    message(FATAL_ERROR "failed:${failed}")
endif()
