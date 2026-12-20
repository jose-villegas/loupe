# The authoring recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), each on files of its own in OUT: new_project makes a
# project from the start panel, project_files uses the Project panel's menus.
# No autana tool runs: neither scene draws a mesh. Each run's output goes in
# OUT/<recipe>.log; it fails when any run failed, after running them all.
#
#   cmake -DSTORYBOARD=... -DOUT=... -P tests/stories/authoring/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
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
file(WRITE "${OUT}/files/loupe.project.toml" "name = 'files'\nroots = ['files']\n")
file(WRITE "${OUT}/files/files/notes.txt" "kept\n")
story(project_files "PROJECT=${OUT}/files/loupe.project.toml")
if(failed)
    message(FATAL_ERROR "authoring recipes failed: ${failed}")
endif()
made("${OUT}/made/My project/loupe.project.toml")
made("${OUT}/made/My project/main.scene.toml")
made("${OUT}/files/files/levels/first.scene.toml")
made("${OUT}/files/files/props")
made("${OUT}/files/files/notes.txt")
