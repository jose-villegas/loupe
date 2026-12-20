# Writes OUT/autana-<commit>.tar.gz with the checkout AUTANA_DIR's own
# `build_pack.py --export` on PYTHON, the commit as git (GIT) gives it, and
# OUT/autana-demos-<commit>.tar.gz, Loupe's three editable demos, and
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
# Remove this backport when the pin includes autana #1853. Other checkouts
# (including the nightly) keep their own exporter and FFmpeg version.
set(exported "${OUT}/exported.tar.gz")
if(commit STREQUAL "6981b0bc1")
    execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/export_6981b0bc1.py" "${AUTANA_DIR}" "${exported}"
                    COMMAND_ERROR_IS_FATAL ANY)
else()
    execute_process(COMMAND "${PYTHON}" "${AUTANA_DIR}/launcher/tools/r3d/build_pack.py" --export "${exported}"
                    COMMAND_ERROR_IS_FATAL ANY)
endif()
# With IMPORTER, the folder of the mesh importer's built libraries, they and their sources go in too.
if(IMPORTER)
    execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/add_importer.py" "${exported}"
                            "${AUTANA_DIR}/third_party/upstream" "${IMPORTER}" "${exported}.new"
                    COMMAND_ERROR_IS_FATAL ANY)
    file(RENAME "${exported}.new" "${exported}")
endif()
file(COPY_FILE "${exported}" "${archive}" ONLY_IF_DIFFERENT)
file(REMOVE "${exported}")
# Read the git blobs so an LFS checkout and a pointer checkout ship identical demos.
execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" -c filter.lfs.smudge= -c filter.lfs.process=
                        -c filter.lfs.required=false -c core.autocrlf=false -c core.eol=lf
                        archive --format=tar -o "${OUT}/inputs.tar" HEAD launcher/demo/bistro launcher/demo/sponza
                        launcher/demo/capybara/capybara.blend launcher/demo/capybara/capybara.import.toml
                COMMAND_ERROR_IS_FATAL ANY)
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/demo_archive.py" "${OUT}/inputs.tar" "${demos}.new"
                COMMAND_ERROR_IS_FATAL ANY)
file(REMOVE "${OUT}/inputs.tar")
file(COPY_FILE "${demos}.new" "${demos}" ONLY_IF_DIFFERENT)
file(REMOVE "${demos}.new")
