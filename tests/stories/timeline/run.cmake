# The timeline recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), each on its own copy in OUT of its scene, so a save writes
# the copy: scrub, edit_key and key_here on autana's (AUTANA) timeline fixture,
# clips on clips/ here. The copy's mesh is the scene's, by its absolute path. Each run's output
# goes in OUT/<recipe>.log; it fails when any run failed, after running them all.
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
foreach(recipe IN ITEMS scrub replay edit_key key_here clips)
    set(from "${FIXTURE}")
    set(name "timeline.scene.toml")
    if(recipe STREQUAL "clips")
        set(from "${CMAKE_CURRENT_LIST_DIR}/clips")
        set(name "clips.scene.toml")
    endif()
    set(copy "${OUT}/${recipe}")
    file(COPY "${from}/" DESTINATION "${copy}")
    file(READ "${copy}/${name}" scene)
    string(REPLACE "../../../../third_party/autana" "${AUTANA}" scene "${scene}")
    string(REGEX REPLACE "mesh = \"(\\.[^\"]+)\"" "mesh = \"${from}/\\1\"" scene "${scene}")
    file(WRITE "${copy}/${name}" "${scene}")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-run"
                --set "SCENE=${copy}/${name}" --set "TOLERANCE=${TOLERANCE}"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${recipe}.log" "${out}")
    fail_on_validation("${out}")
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
