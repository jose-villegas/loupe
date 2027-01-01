cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(MAKE_DIRECTORY "${OUT}/project" "${OUT}/home")
file(WRITE "${OUT}/project/blocked" "")
set(ENV{HOME} "${OUT}/home")
set(ENV{XDG_CONFIG_HOME} "${OUT}/home")
set(ENV{XDG_CACHE_HOME} "${OUT}/cache")
set(failure_location ".")
if(EXISTS "/proc/self/cwd")
    # Keep the fixture in the test's folder and its path short in the picture.
    set(failure_location "/proc/self/cwd")
endif()
execute_process(
    COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/dialogs.yaml" -o "${OUT}/shots"
            --set "FAILURE_LOCATION=${failure_location}"
    WORKING_DIRECTORY "${OUT}/project"
    RESULT_VARIABLE status OUTPUT_VARIABLE log ERROR_VARIABLE log)
message("${log}")
fail_on_validation("${log}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "dialog recipe failed: ${status}")
endif()
