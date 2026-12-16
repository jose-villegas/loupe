# open.yaml run by loupe-storyboard (STORYBOARD) offscreen (offscreen.cmake), its output in OUT.
#
#   cmake -DSTORYBOARD=... -DOUT=... -P tests/stories/source/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")
draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
execute_process(COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/open.yaml" -o "${OUT}"
                RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
message("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "open.yaml: exit ${status}")
endif()
fail_on_validation("${out}")
