# Runs TEST, a program that opens loupe's window hidden, offscreen
# (offscreen.cmake) under the validation layer; one error fails it. DATA holds
# its recent list, not the user's.
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
draw_offscreen("${DATA}" TRUE)
execute_process(COMMAND "${TEST}" RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
message("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "${TEST} on $ENV{VK_DRIVER_FILES}: exit ${status}")
endif()
fail_on_validation("${out}")
