# Opens the window on SCENE, a .scene.toml, with nothing on PATH, from a copy
# of LOUPE laid out as the downloads are, its sample SAMPLE in SAMPLES (beside
# it, relative): the pack tool is missing, so the window says so and opens the
# sample instead, drawing TICKS ticks offscreen (offscreen.cmake).
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
draw_offscreen("${OUT}/data" TRUE)
file(REMOVE_RECURSE "${OUT}")
get_filename_component(name "${LOUPE}" NAME)
get_filename_component(sample "${SAMPLE}" NAME)
file(COPY "${LOUPE}" DESTINATION "${OUT}/bin")
file(COPY "${SAMPLE}" DESTINATION "${OUT}/bin/${SAMPLES}")
set(ENV{PATH} "")
execute_process(COMMAND "${OUT}/bin/${name}" "${SCENE}" --ticks "${TICKS}" RESULT_VARIABLE status
                OUTPUT_VARIABLE out ERROR_VARIABLE out)
message("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "loupe ${SCENE} --ticks ${TICKS} on an empty PATH: exit ${status}")
endif()
if(NOT out MATCHES "Python [0-9.]+ or newer on PATH")
    message(FATAL_ERROR "loupe ${SCENE} did not say what it misses")
endif()
if(NOT out MATCHES "opened the sample [^\n]*${sample} instead")
    message(FATAL_ERROR "loupe ${SCENE} did not open the sample ${sample} in its place")
endif()
fail_on_validation("${out}")
