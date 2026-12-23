# Every scene the pinned autana ships, each .scene.toml in its launcher/demo,
# opened and flown by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake): fly.yaml on each file, project.yaml on the first from
# the demo project's Project panel, and open_ticks.yaml on water. Each run's output goes in
# OUT/<recipe>-<scene>.log, and a line per scene of what it measured in
# OUT/measured.txt with each scene's draw_ms ratio, and the runner's CPU; it
# fails when any run failed or a ratio is over its ceiling, after running them all.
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
# (first_frame_s), and its draw_ms over its reference's in the same run: the
# runner's speed cancels out there, while fps is capped by the present's pace
# and swings with the runner. Every scene's reference is REFERENCE, whose own
# is REFERENCE_OF_REFERENCE, the pair of heavy scenes whose ratios spread
# least. The references fly first and again last, the second time in reverse
# order, and each ratio is over the mean of their two flights: the reference's
# draw time at the middle of the run, so a runner that drifts steadily during
# the run cancels out for the two references, and for a scene the more the
# nearer the middle it flies. Pegged from 5 CI runs on Linux with lavapipe, the one place it runs:
# the worst first_frame_s times 1.5 (from 6 earlier runs), and the most
# draw_ms ratio times 1.05, the most that still fails a scene drawn 20% slower
# in every one of the 5. Every scene slowing alike leaves the ratios as they
# were: only MIN_FPS would see that. Building the pack is autana's build_pack.py, measured
# (pack_s) but not held. A scene with no row is run and measured, then fails:
# add its row from the measured.txt CI prints. The pegs are the single-flight
# ratios', kept on purpose when the references began flying twice: the means
# only take out drift, so the ceilings stay as loose as they were.
set(CEILINGS
    "bistro 1.85 0.906"
    "butterfly 0.79 0.726"
    "capybara 0.37 0.726"
    "herd 0.39 0.790"
    "sponza 1.68 1.235"
    "stress 3.12 2.037"
    "stress_ring 0.78 0.748"
    "water 0.37 0.700")
set(REFERENCE sponza)
set(REFERENCE_OF_REFERENCE bistro)
# Only a sanity floor: a scene drawing fewer frames a second than this has stalled.
set(MIN_FPS 5)

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(MAKE_DIRECTORY "${OUT}")
file(GLOB scenes RELATIVE "${AUTANA}/launcher/demo" "${AUTANA}/launcher/demo/*/*.scene.toml")
if(NOT scenes)
    message(FATAL_ERROR "no .scene.toml under ${AUTANA}/launcher/demo")
endif()
list(JOIN scenes " " listed)
message("scenes: ${listed}")

# Each CEILINGS row as first_frame_s_<scene> and ceiling_<scene>.
foreach(row IN LISTS CEILINGS)
    separate_arguments(row)
    list(GET row 0 name)
    list(GET row 1 first_frame_s_${name})
    list(GET row 2 ceiling_${name})
endforeach()

set(failed "")
# The CPU the runner drew on: draw_ms ratios differ from one CPU to another.
set(cpu "unknown")
find_program(LSCPU lscpu)
if(LSCPU)
    execute_process(COMMAND "${LSCPU}" OUTPUT_VARIABLE described ERROR_QUIET)
    if(described MATCHES "Model name: *([^\n]+)")
        set(cpu "${CMAKE_MATCH_1}")
    endif()
endif()
message("cpu: ${cpu}")
file(WRITE "${OUT}/measured.txt" "cpu ${cpu}\nrecipe scene PACK_S FIRST_FRAME FPS DRAW_MS MOVED_DIAG TURNED_RAD\n")
# Runs RECIPE on SCENE (its path under launcher/demo), given as the recipe takes
# it; an optional fourth argument names a second run of the same scene.
function(run recipe scene given)
    get_filename_component(scene_name "${scene}" NAME_WE)
    set(name "${scene_name}")
    if(ARGC GREATER 3)
        set(name "${scene_name}-${ARGV3}")
    endif()
    # Ungated with no row, so a scene with none is still measured.
    set(first_frame_s 1e9)
    if(DEFINED first_frame_s_${scene_name})
        set(first_frame_s "${first_frame_s_${scene_name}}")
    endif()
    set(log "${OUT}/${recipe}-${name}.log")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-${name}"
                --set "SCENE=${given}" --set "FIRST_FRAME_S=${first_frame_s}" --set "MIN_FPS=${MIN_FPS}"
                --set "EDITED_PROJECT=${OUT}/edited/loupe.project.toml"
                --set "CROSSING_S=${CROSSING_S}" --set "TURN_RAD_PER_PX=${TURN_RAD_PER_PX}"
                --set "TOLERANCE=${TOLERANCE}" --set "HOLD_TICKS=${HOLD_TICKS}" --set "DRAG_PX=${DRAG_PX}"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${log}" "${out}")
    # What it measured, from the values its steps kept: - for one not reached.
    set(row "${recipe} ${name}")
    foreach(kept IN ITEMS PACK_S FIRST_FRAME FPS DRAW_MS MOVED_DIAG TURNED_RAD)
        if(out MATCHES "loupe-storyboard: ${kept} = ([^ \n]+)")
            string(APPEND row " ${CMAKE_MATCH_1}")
            if(kept STREQUAL "DRAW_MS")
                set(draw_${name} "${CMAKE_MATCH_1}" PARENT_SCOPE)
            endif()
        else()
            string(APPEND row " -")
        endif()
    endforeach()
    file(APPEND "${OUT}/measured.txt" "${row}\n")
    if(NOT DEFINED ceiling_${scene_name})
        message("${row}: FAILED: no row in CEILINGS; add one from measured.txt")
        list(APPEND failed "${recipe} ${name}")
    elseif(status EQUAL 0 AND NOT out MATCHES "Validation Error")
        message("${row}: passed")
    else()
        string(REGEX MATCH "loupe-storyboard: [^\n]*: [^\n]*: [^0-9][^\n]*" why "${out}")
        message("${row}: FAILED (exit ${status}) ${why}; see ${log}")
        list(APPEND failed "${recipe} ${name}")
    endif()
    set(failed "${failed}" PARENT_SCOPE)
endfunction()

# The references first and last, the rest between.
set(references "")
foreach(scene IN LISTS scenes)
    get_filename_component(name "${scene}" NAME_WE)
    if(name STREQUAL REFERENCE OR name STREQUAL REFERENCE_OF_REFERENCE)
        list(APPEND references "${scene}")
    endif()
endforeach()
set(others ${scenes})
if(references)
    list(REMOVE_ITEM others ${references})
endif()
foreach(scene IN LISTS references others)
    run(fly "${scene}" "${AUTANA}/launcher/demo/${scene}")
endforeach()
# Again in reverse, so each reference's two flights sit as far either side of the middle.
set(again ${references})
list(REVERSE again)
foreach(scene IN LISTS again)
    run(fly "${scene}" "${AUTANA}/launcher/demo/${scene}" again)
endforeach()
# A decimal VALUE in thousandths, as an integer: CMake's math is integer only.
function(milli value out)
    if(NOT value MATCHES "^([0-9]+)(\\.([0-9]*))?$")
        message(FATAL_ERROR "not a decimal: ${value}")
    endif()
    set(whole "${CMAKE_MATCH_1}")
    string(SUBSTRING "${CMAKE_MATCH_3}000" 0 3 thousandths)
    math(EXPR value "${whole} * 1000 + 1${thousandths} - 1000")
    set(${out} ${value} PARENT_SCOPE)
endfunction()

# Each reference's draw_ms in thousandths: the mean of its first and last
# flights, or the one it has when the other drew nothing.
file(APPEND "${OUT}/measured.txt" "reference FIRST_DRAW_MS LAST_DRAW_MS\n")
foreach(scene IN LISTS references)
    get_filename_component(name "${scene}" NAME_WE)
    set(first_drawn "-")
    set(last_drawn "-")
    if(DEFINED draw_${name})
        set(first_drawn "${draw_${name}}")
        milli("${first_drawn}" first_milli)
    endif()
    if(DEFINED draw_${name}-again)
        set(last_drawn "${draw_${name}-again}")
        milli("${last_drawn}" last_milli)
    endif()
    file(APPEND "${OUT}/measured.txt" "${name} ${first_drawn} ${last_drawn}\n")
    message("${name}: draw_ms first ${first_drawn}, last ${last_drawn}")
    if(DEFINED first_milli AND DEFINED last_milli)
        math(EXPR mean_${name} "(${first_milli} + ${last_milli}) / 2")
    elseif(DEFINED first_milli)
        set(mean_${name} ${first_milli})
    elseif(DEFINED last_milli)
        set(mean_${name} ${last_milli})
    endif()
    unset(first_milli)
    unset(last_milli)
endforeach()

# Each flown scene's draw_ms over its reference's, in thousandths, against its ceiling.
file(APPEND "${OUT}/measured.txt" "scene REFERENCE DRAW_RATIO CEILING\n")
foreach(scene IN LISTS scenes)
    get_filename_component(name "${scene}" NAME_WE)
    set(reference "${REFERENCE}")
    if(name STREQUAL REFERENCE)
        set(reference "${REFERENCE_OF_REFERENCE}")
    endif()
    if(NOT DEFINED draw_${name} OR NOT DEFINED ceiling_${name})
        continue() # its flight failed or it has no row, already said
    endif()
    if(NOT DEFINED mean_${reference})
        message("${name}: FAILED: its reference ${reference} drew no frames to measure against")
        list(APPEND failed "ratio ${scene}")
        continue()
    endif()
    milli("${draw_${name}}" drawn)
    set(against ${mean_${reference}})
    if(DEFINED mean_${name})
        set(drawn ${mean_${name}}) # a reference measured against the other: both means
    endif()
    milli("${ceiling_${name}}" ceiling)
    math(EXPR ratio "${drawn} * 1000 / ${against}")
    file(APPEND "${OUT}/measured.txt" "${name} ${reference} ${ratio} ${ceiling}\n")
    if(ratio GREATER ceiling)
        message("${name}: FAILED: draw_ms ${drawn}/1000 is ${ratio}/1000 of ${reference}'s ${against}/1000, over ${ceiling}/1000")
        list(APPEND failed "ratio ${scene}")
    else()
        message("${name}: draw_ms ${ratio}/1000 of ${reference}'s, within ${ceiling}/1000")
    endif()
endforeach()

list(GET scenes 0 first)
run(project "${first}" "${first}")
# Keep the cancellation test on the build path even when Water has a ready-made pack.
file(COPY "${AUTANA}/launcher/demo/water" DESTINATION "${OUT}/edited/launcher/demo")
file(COPY "${AUTANA}/launcher/bakes.lock" DESTINATION "${OUT}/edited/launcher")
file(APPEND "${OUT}/edited/launcher/demo/water/water.scene.toml" "\n# Local edit\n")
file(WRITE "${OUT}/edited/loupe.project.toml" "name = 'Edited water'\nroots = ['launcher/demo']\n")
# held_build/sitecustomize.py holds its pack build, so Cancel meets one that is still running.
set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/held_build")
run(open_ticks water/water.scene.toml water/water.scene.toml)
if(failed)
    message(FATAL_ERROR "failed:${failed}")
endif()
