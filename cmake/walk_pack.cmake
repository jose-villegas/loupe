# Build the editable walk with the same locked meshes as the firmware.
cmake_minimum_required(VERSION 3.25)
file(GLOB archive "${CARRIED}/autana-demos-*.tar.gz")
file(SHA256 "${archive}" sha)
set(signature "${archive}:${sha}")
if(EXISTS "${OUT}/built-for" AND EXISTS "${OUT}/sponza.apak")
    file(READ "${OUT}/built-for" built)
    if(built STREQUAL signature)
        return()
    endif()
endif()
set(stage "${OUT}.inputs")
file(REMOVE_RECURSE "${stage}")
file(ARCHIVE_EXTRACT INPUT "${archive}" DESTINATION "${stage}")
file(WRITE "${stage}/launcher/bakes.lock" "# Use the pack tool's lock.\n")
execute_process(COMMAND "${PYTHON}" "${AUTANA}/launcher/tools/r3d/build_pack.py" -o "${OUT}"
                        "${stage}/launcher/demo/capybara_sponza/sponza.scene.toml"
                COMMAND_ERROR_IS_FATAL ANY)
file(WRITE "${OUT}/built-for" "${signature}")
