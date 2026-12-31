# The timeline recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), each on its own copy in OUT of its scene, so a save writes
# the copy: clips on clips/ here, the others on autana's (AUTANA) timeline
# fixture, edit_waits with its builds held, probes with reads and saves held. The
# copy's mesh is the scene's, by its absolute path. Each run's output goes in
# OUT/<recipe>.log; it fails when any run failed, after running them all.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DOUT=... -P tests/stories/timeline/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

set(FIXTURE "${AUTANA}/launcher/test/fixtures/timeline")
# The most a pose, a curve sample or a key may be off by: float sampling, not taste.
set(TOLERANCE 0.001)

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
set(failed "")
foreach(recipe IN ITEMS scrub replay edit_key key_here clips mixed one_time one_time_end flight probes edit_waits)
    set(from "${FIXTURE}")
    set(name "timeline.scene.toml")
    if(recipe STREQUAL "clips")
        set(from "${CMAKE_CURRENT_LIST_DIR}/clips")
        set(name "clips.scene.toml")
    endif()
    if(recipe STREQUAL "edit_waits")
        set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/held_trck")
    endif()
    set(copy "${OUT}/${recipe}")
    file(COPY "${from}/" DESTINATION "${copy}")
    if(recipe MATCHES "^(mixed|one_time|one_time_end)$")
        set(source "${CMAKE_CURRENT_LIST_DIR}/../source")
        file(COPY "${source}/tour.keys.toml" "${source}/tour.anim.toml" DESTINATION "${copy}")
        file(APPEND "${copy}/${name}" [=[

[[objects]]
name = "tour"
[objects.camera]
half_fov_short_tan = 0.5
near_z = 0.05
[objects.director]
timeline = "tour"
wrap = "loop"
play = true
bind = { camera = "tour" }
]=])
    endif()
    if(recipe STREQUAL "flight")
        file(APPEND "${copy}/path.keys.toml" [=[

[[tracks]]
track = "camera"
field = "position"
interp = "linear"
keys = [{ t = 0, v = [0, 1, 10] }, { t = 3, v = [3, 1, 10] }]
]=])
    endif()
    file(READ "${copy}/${name}" scene)
    if(recipe STREQUAL "one_time")
        string(REPLACE "timeline = \"path\"" "timeline = \"path\"\nwrap = \"loop\"\nplay = true" scene "${scene}")
    elseif(recipe STREQUAL "one_time_end")
        string(REPLACE "timeline = \"path\"" "timeline = \"path\"\nplay = true" scene "${scene}")
    endif()
    string(REPLACE "../../../../third_party/autana" "${AUTANA}" scene "${scene}")
    string(REGEX REPLACE "mesh = \"(\\.[^\"]+)\"" "mesh = \"${from}/\\1\"" scene "${scene}")
    file(WRITE "${copy}/${name}" "${scene}")
    if(recipe STREQUAL "probes")
        file(WRITE "${OUT}/timeline.probes.toml" "# samples\nspacing = 2 # units\ndirections = 128\n")
        set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/held_probes")
    endif()
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-run"
                --set "SCENE=${copy}/${name}" --set "TOLERANCE=${TOLERANCE}" --set "SETTINGS=${OUT}/timeline.probes.toml"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${recipe}.log" "${out}")
    fail_on_validation("${out}")
    if(recipe STREQUAL "probes" AND status EQUAL 0)
        file(READ "${copy}/timeline.probes.toml" settings)
        if(NOT settings STREQUAL "# samples\nspacing = 1.5 # units\ndirections = 256\n")
            message(FATAL_ERROR "Unexpected probe settings after undo and save: ${settings}")
        endif()
    endif()
    if(status EQUAL 0)
        message("${recipe}: passed")
    else()
        string(REGEX MATCH "loupe-storyboard: [^\n]*: [^\n]*: [^0-9][^\n]*" why "${out}")
        message("${recipe}: FAILED (exit ${status}) ${why}; see ${OUT}/${recipe}.log")
        list(APPEND failed "${recipe}")
    endif()
endforeach()
if(failed)
    message(FATAL_ERROR "timeline recipes failed: ${failed}")
endif()
