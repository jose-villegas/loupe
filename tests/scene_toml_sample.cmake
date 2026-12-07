# A download's loupe on SCENE, a .scene.toml, on a PATH that holds nothing:
# LOUPE copied into OUT with SAMPLE installed where a download keeps its
# samples (SAMPLES_FROM_EXE, from its executable's folder), it renders that
# sample instead and says REASON, a regex: what the pack tool misses.
file(REMOVE_RECURSE "${OUT}")
get_filename_component(name "${LOUPE}" NAME)
set(exe "${OUT}/bin/${name}")
file(COPY "${LOUPE}" DESTINATION "${OUT}/bin")
file(COPY "${SAMPLE}" DESTINATION "${OUT}/bin/${SAMPLES_FROM_EXE}")
set(ENV{PATH} "")
execute_process(COMMAND "${exe}" "${SCENE}" -o "${OUT}/out.bmp" WORKING_DIRECTORY "${OUT}" RESULT_VARIABLE status
                ERROR_VARIABLE err)
message("${err}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "loupe ${SCENE}: exit ${status}, not the sample's render")
endif()
if(NOT err MATCHES "${REASON}")
    message(FATAL_ERROR "loupe ${SCENE} did not say: ${REASON}")
endif()
get_filename_component(sample "${SAMPLE}" NAME)
if(NOT err MATCHES "opened the sample [^\n]*${sample}")
    message(FATAL_ERROR "loupe ${SCENE} did not say it opened the sample ${sample}")
endif()
file(READ "${OUT}/out.bmp" head LIMIT 2)
if(NOT head STREQUAL "BM")
    message(FATAL_ERROR "${OUT}/out.bmp is not a BMP")
endif()
