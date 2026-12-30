# Source, Compare and Scene run by loupe-storyboard (STORYBOARD) offscreen (offscreen.cmake), its output in OUT.
#
#   cmake -DSTORYBOARD=... -DPACKS=... -DOUT=... -DPYTHON=... -DTOOLS=... -P tests/stories/source/run.cmake
#
# PACKS is the packs fixture's folder, whose water.apak opens with no pack to build.
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")
draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
# A project of a source with triangles enough that what is opened next is asked
# for before they are read, of the clips scene, whose pack is made when it opens,
# and of the packs fixture's ready ones.
string(REPEAT "f 1 2 3\n" 2000000 rows)
file(WRITE "${OUT}/slow/long.obj" "v 0 0 0\nv 1 0 0\nv 0 1 0\n${rows}")
file(WRITE "${OUT}/slow/loupe.project.toml"
     "name = \"slow\"\nroots = [\".\", \"${CMAKE_CURRENT_LIST_DIR}/../timeline/clips\", \"${PACKS}\"]\n")
set(broken "${OUT}/broken/sponza.apak")
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/../textures/broken_texture.py" "${TOOLS}" "${PACKS}/sponza.apak"
                        "${broken}" COMMAND_ERROR_IS_FATAL ANY)
foreach(path open compare scene shot lighting tools narrow pack views path playback rows cameras debugger ../textures/textures)
    get_filename_component(recipe "${path}" NAME)
    execute_process(COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${path}.yaml" -o "${OUT}/${recipe}"
                            --set "SLOW_PROJECT=${OUT}/slow/loupe.project.toml"
                            --set "PACKS=${PACKS}" --set "BROKEN=${broken}"
                    RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    message("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "${recipe}.yaml: exit ${status}")
    endif()
    fail_on_validation("${out}")
    if(recipe STREQUAL "rows")
        execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/layout.py" "${OUT}/rows"
                        COMMAND_ERROR_IS_FATAL ANY)
    endif()
    if(recipe STREQUAL "textures")
        string(REGEX MATCHALL "cannot turn textures on for [^\n]+asset [^\n]+" errors "${out}")
        list(LENGTH errors count)
        if(NOT count EQUAL 2)
            message(FATAL_ERROR "expected one texture refusal on open and one on click, got ${count}")
        endif()
        foreach(shot opened retried)
            execute_process(COMMAND "${CMAKE_COMMAND}" -E compare_files "${OUT}/textures/plain.png"
                                    "${OUT}/textures/${shot}.png" COMMAND_ERROR_IS_FATAL ANY)
        endforeach()
    endif()
endforeach()
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/shot.py" "${OUT}/shot" "${TOOLS}"
                COMMAND_ERROR_IS_FATAL ANY)
