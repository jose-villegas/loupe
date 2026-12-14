# Writes OUT/autana-<commit>.tar.gz with the checkout AUTANA_DIR's own
# `build_pack.py --export` on PYTHON, the commit as git (GIT) gives it, and
# removes any other autana-* archive there, so the folder holds the one the
# build compiles in. Run by the autana_package target
# (cmake/autana_package.cmake) on every build; the export leaves an unchanged
# archive as it is.
execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" rev-parse --short=9 HEAD OUTPUT_VARIABLE commit
                OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
set(archive "${OUT}/autana-${commit}.tar.gz")
file(GLOB others "${OUT}/autana-*")
list(REMOVE_ITEM others "${archive}")
if(others)
    file(REMOVE ${others})
endif()
execute_process(COMMAND "${PYTHON}" "${AUTANA_DIR}/launcher/tools/r3d/build_pack.py" --export "${archive}"
                COMMAND_ERROR_IS_FATAL ANY)
