# Every scene the pinned autana ships, each .scene.toml in its launcher/demo,
# opened and flown by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake): fly.yaml on the file, then project.yaml from the demo
# project's Project panel. Each run's output goes in OUT/<recipe>-<scene>.log;
# it fails when any run failed, after running them all.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DOUT=... -P tests/stories/scene/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

# The observer's spec, which every flight must keep. autana-73nya moves the
# crossing time into autana's fly_motion; this stays the one line to change.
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

# The ceilings, each overridable with -D: asking to open a scene to its first
# frame, a cold pack build included, and the fewest engine frames a second
# while it flies.
if(NOT DEFINED OPEN_S)
    set(OPEN_S 300)
endif()
if(NOT DEFINED MIN_FPS)
    set(MIN_FPS 1)
endif()

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(MAKE_DIRECTORY "${OUT}")
file(GLOB scenes RELATIVE "${AUTANA}/launcher/demo" "${AUTANA}/launcher/demo/*/*.scene.toml")
if(NOT scenes)
    message(FATAL_ERROR "no .scene.toml under ${AUTANA}/launcher/demo")
endif()
list(JOIN scenes " " listed)
message("scenes: ${listed}")

set(failed "")
# Runs RECIPE on SCENE, given as the recipe takes it.
function(run recipe scene given)
    get_filename_component(name "${scene}" NAME_WE)
    set(log "${OUT}/${recipe}-${name}.log")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-${name}"
                --set "SCENE=${given}" --set "OPEN_S=${OPEN_S}" --set "MIN_FPS=${MIN_FPS}"
                --set "CROSSING_S=${CROSSING_S}" --set "TURN_RAD_PER_PX=${TURN_RAD_PER_PX}"
                --set "TOLERANCE=${TOLERANCE}" --set "HOLD_TICKS=${HOLD_TICKS}" --set "DRAG_PX=${DRAG_PX}"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${log}" "${out}")
    # The values a step kept, for the measured table.
    string(REGEX MATCHALL "loupe-storyboard: [A-Z_]+ = [^ \n]+" kept "${out}")
    list(TRANSFORM kept REPLACE "loupe-storyboard: " "")
    list(JOIN kept " " kept)
    if(status EQUAL 0 AND NOT out MATCHES "Validation Error")
        message("${recipe} ${scene}: passed ${kept}")
    else()
        string(REGEX MATCH "loupe-storyboard: [^\n]*: [^\n]*: [^0-9][^\n]*" why "${out}")
        message("${recipe} ${scene}: FAILED (exit ${status}) ${why}; see ${log}")
        set(failed "${failed};${recipe} ${scene}" PARENT_SCOPE)
    endif()
endfunction()

foreach(scene IN LISTS scenes)
    run(fly "${scene}" "${AUTANA}/launcher/demo/${scene}")
    run(project "${scene}" "${scene}")
endforeach()
if(failed)
    message(FATAL_ERROR "failed:${failed}")
endif()
