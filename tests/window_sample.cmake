# Opens the window on SCENE, a .scene.toml, with no Python on PATH, from a copy
# of LOUPE laid out as the downloads are: its ready-made pack SAMPLE in SAMPLES
# and the packages this build carries (CARRIED) in PACKAGES, both beside it,
# relative. SCENE is as Loupe ships it, so the window opens that
# pack, drawing TICKS ticks offscreen (offscreen.cmake). A copy of SCENE's
# folder with an edit must be built: it is refused for the Python missing, or,
# with CARRIED_PYTHON, for its baked lighting, which only an autana checkout
# makes, before any Python runs; package_smoke.sh runs the one carried.
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
file(REMOVE_RECURSE "${OUT}")
draw_offscreen("${OUT}/data" TRUE)
get_filename_component(name "${LOUPE}" NAME)
get_filename_component(sample "${SAMPLE}" NAME)
file(COPY "${LOUPE}" DESTINATION "${OUT}/bin")
file(COPY "${SAMPLE}" DESTINATION "${OUT}/bin/${SAMPLES}")
file(COPY "${CARRIED}/" DESTINATION "${OUT}/bin/${PACKAGES}")
bare_path("${OUT}/path")
execute_process(COMMAND "${OUT}/bin/${name}" "${SCENE}" --ticks "${TICKS}" RESULT_VARIABLE status
                OUTPUT_VARIABLE out ERROR_VARIABLE out)
message("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "loupe ${SCENE} --ticks ${TICKS} with no Python: exit ${status}")
endif()
if(NOT out MATCHES "opening its ready-made pack")
    message(FATAL_ERROR "loupe ${SCENE} did not open its ready-made pack ${sample}")
endif()
get_filename_component(folder "${SCENE}" DIRECTORY)
get_filename_component(scene "${SCENE}" NAME)
get_filename_component(demo "${folder}" NAME)
file(COPY "${folder}" DESTINATION "${OUT}/edited")
file(APPEND "${OUT}/edited/${demo}/${scene}" "# an edit\n")
execute_process(COMMAND "${OUT}/bin/${name}" "${OUT}/edited/${demo}/${scene}" --ticks "${TICKS}"
                RESULT_VARIABLE status OUTPUT_VARIABLE edited ERROR_VARIABLE edited)
message("${edited}")
if(CARRIED_PYTHON)
    set(wanted "has bake = true, and lighting is baked only for scenes in an autana checkout")
else()
    set(wanted "Python [0-9.]+ or newer on PATH")
endif()
if(status EQUAL 0 OR NOT edited MATCHES "${wanted}")
    message(FATAL_ERROR "loupe on the edited ${scene}: exit ${status}, and it must say: ${wanted}")
endif()
fail_on_validation("${edited}")
fail_on_validation("${out}")
