# Runs TEST with ARGS, a program that draws on the GPU (loupe's window hidden,
# or a device of its own), offscreen (offscreen.cmake) under the validation
# layer; one error fails it. DATA, made here, holds its recent list, not the
# user's, and what it writes.
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
draw_offscreen("${DATA}" TRUE)
file(MAKE_DIRECTORY "${DATA}")
execute_process(COMMAND "${TEST}" ${ARGS} RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
message("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "${TEST} on $ENV{VK_DRIVER_FILES}: exit ${status}")
endif()
fail_on_validation("${out}")
