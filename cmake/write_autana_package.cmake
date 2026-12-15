# Writes OUT/autana-<commit>.tar.gz with the checkout AUTANA_DIR's own
# `build_pack.py --export` on PYTHON, the commit as git (GIT) gives it, and
# OUT/autana-demos-<commit>.tar.gz, its launcher/demo as committed, and
# removes any other autana-* archive there, so the folder holds the ones the
# build compiles in. Run by the autana_package target
# (cmake/autana_package.cmake) on every build; an unchanged archive is left as
# it is.
execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" rev-parse --short=9 HEAD OUTPUT_VARIABLE commit
                OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
set(archive "${OUT}/autana-${commit}.tar.gz")
set(demos "${OUT}/autana-demos-${commit}.tar.gz")
file(GLOB others "${OUT}/autana-*")
list(REMOVE_ITEM others "${archive}" "${demos}")
if(others)
    file(REMOVE ${others})
endif()
execute_process(COMMAND "${PYTHON}" "${AUTANA_DIR}/launcher/tools/r3d/build_pack.py" --export "${archive}"
                COMMAND_ERROR_IS_FATAL ANY)
# The files as git holds them, on any machine: source art stays its Git LFS
# pointer (1.3 MB of demos instead of 168), where one has it or not, and no
# line end is converted.
execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" -c filter.lfs.smudge= -c filter.lfs.process=
                        -c filter.lfs.required=false -c core.autocrlf=false -c core.eol=lf
                        archive --format=tar.gz -o "${demos}.new" HEAD launcher/demo
                COMMAND_ERROR_IS_FATAL ANY)
file(COPY_FILE "${demos}.new" "${demos}" ONLY_IF_DIFFERENT)
file(REMOVE "${demos}.new")
