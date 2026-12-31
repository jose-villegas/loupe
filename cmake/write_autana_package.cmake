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
get_filename_component(extension "${RENDERER}" LAST_EXT)
set(renderer "${OUT}/autana-render-${commit}${extension}")
file(GLOB others "${OUT}/autana-*")
list(REMOVE_ITEM others "${archive}" "${demos}" "${renderer}")
if(others)
    file(REMOVE ${others})
endif()
set(exported "${OUT}/exported.tar.gz")
execute_process(COMMAND "${PYTHON}" "${AUTANA_DIR}/launcher/tools/r3d/build_pack.py" --export "${exported}"
                COMMAND_ERROR_IS_FATAL ANY)
# With IMPORTER, the folder of the mesh importer's built libraries, they and their sources go in too.
if(IMPORTER)
    execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/add_importer.py" "${exported}"
                            "${AUTANA_DIR}/third_party/upstream" "${IMPORTER}" "${exported}.new"
                    COMMAND_ERROR_IS_FATAL ANY)
    file(RENAME "${exported}.new" "${exported}")
endif()
file(REMOVE "${OUT}/autana_render${extension}")
file(COPY_FILE "${RENDERER}" "${renderer}" ONLY_IF_DIFFERENT)
file(COPY_FILE "${exported}" "${archive}" ONLY_IF_DIFFERENT)
file(REMOVE "${exported}")
# Read the git blobs so an LFS checkout and a pointer checkout ship identical demos.
execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" -c filter.lfs.smudge= -c filter.lfs.process=
                        -c filter.lfs.required=false -c core.autocrlf=false -c core.eol=lf
                        archive --format=tar -o "${OUT}/inputs.tar" HEAD launcher/demo/bistro launcher/demo/sponza
                        launcher/demo/capybara/capybara.blend launcher/demo/capybara/capybara.import.toml
                        launcher/demo/capybara/copyright.txt
                COMMAND_ERROR_IS_FATAL ANY)
# The capybara's locked export, from the bake cache or autana's release.
execute_process(COMMAND "${PYTHON}" "${AUTANA_DIR}/launcher/tools/bake/bake.py" path capybara.glb
                OUTPUT_VARIABLE export OUTPUT_STRIP_TRAILING_WHITESPACE COMMAND_ERROR_IS_FATAL ANY)
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/demo_archive.py" "${OUT}/inputs.tar" "${export}" "${demos}.new"
                COMMAND_ERROR_IS_FATAL ANY)
file(REMOVE "${OUT}/inputs.tar")
file(COPY_FILE "${demos}.new" "${demos}" ONLY_IF_DIFFERENT)
file(REMOVE "${demos}.new")
