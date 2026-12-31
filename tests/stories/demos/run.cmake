# The demo project's recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), from a copy of it laid out as the downloads are, with no
# autana clone in reach: the packages this build carries (CARRIED) in PACKAGES
# and every demo's pack, built here by the pinned autana's (AUTANA) tool on
# PYTHON, in SAMPLES, both beside it, relative. Each copy of the demos is in a
# folder of its own in OUT:
#
#   copy.yaml, open.yaml  a copy made, then each demo opened, played and closed:
#                 the two pinned scenes keep git's bytes, and DEMOS_TEST --edited finds none edited
#   play.yaml     the copy made and each demo opened and played on a bare PATH
#                 (bare_path()); only where the pack tool is found at run time (not PINNED)
#   bistro.yaml, capybara.yaml  a copy edited, saved and opened again: camera and position keys
#   refreshed.yaml, edited.yaml  a copy from older demos: refreshed; left alone once edited, a fresh one put beside it
#   source.yaml   a copy with one scene more, whose source is fetched from a folder (serve.py) and compared with
#   blend.yaml    another such copy's scene of that source and a .blend: Scene and Compare show the first and name the second
#   older.yaml    a project whose scene has a setting this autana does not know
#   no_python.yaml  a copy with one scene edited, on a bare PATH; only when not PINNED
#
# Each run's output goes in OUT/<run>.log.
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

# The folder name a person is offered: a space in it is part of the test.
set(NAME "Autana demos")
set(DEMO launcher/demo)
set(SPONZA ${DEMO}/sponza/sponza.scene.toml)
draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
set(samples "${OUT}/bin/${SAMPLES}")
execute_process(COMMAND "${PYTHON}" "${AUTANA}/launcher/tools/r3d/build_pack.py" -o "${samples}"
                        "${AUTANA}/${SPONZA}" "${AUTANA}/${DEMO}/bistro/bistro.scene.toml"
                COMMAND_ERROR_IS_FATAL ANY)
block()
    set(OUT "${samples}/capybara_sponza")
    include("${CMAKE_CURRENT_LIST_DIR}/../../../cmake/walk_pack.cmake")
endblock()
file(COPY "${CARRIED}/" DESTINATION "${OUT}/bin/${PACKAGES}")
file(COPY "${STORYBOARD}" DESTINATION "${OUT}/bin")
get_filename_component(storyboard "${STORYBOARD}" NAME)
# Moving an object restores a checkpoint, and autana's restore loses the settle
# grid allocated after the checkpoint was saved: 2 KB each, its leak, not Loupe's.
file(WRITE "${OUT}/lsan.supp" "leak:render_settle_age\n")
set(ENV{LSAN_OPTIONS} "suppressions=${OUT}/lsan.supp:print_suppressions=0")

# Runs RECIPE as the run NAME with the further arguments' --set NAME=VALUE.
function(story recipe name)
    set(sets "")
    foreach(set IN LISTS ARGN)
        list(APPEND sets --set "${set}")
    endforeach()
    execute_process(
        COMMAND "${OUT}/bin/${storyboard}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}" -o "${OUT}/${name}-run" ${sets}
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${name}.log" "${out}")
    fail_on_validation("${out}")
    if(NOT status EQUAL 0)
        message("${out}")
        message(FATAL_ERROR "${recipe} as ${name} failed (exit ${status}); see ${OUT}/${name}.log")
    endif()
    message("${name}: passed")
endfunction()

# Fails unless the copy in FOLDER has exactly the edited files WANTED.
function(edited folder wanted)
    execute_process(COMMAND "${DEMOS_TEST}" --edited "${folder}" OUTPUT_VARIABLE files ERROR_VARIABLE err)
    string(STRIP "${files}" files)
    if(NOT files STREQUAL wanted)
        message(FATAL_ERROR "${folder}: edited are [${files}], not [${wanted}] ${err}")
    endif()
endfunction()

# Adds TEXT to the copy's file FILE in FOLDER, as a person's edit.
function(edit folder file text)
    file(APPEND "${folder}/${file}" "${text}")
endfunction()

# Make the copy look older by changing Sponza and its line in the list.
function(age folder)
    file(SHA256 "${folder}/${SPONZA}" now)
    file(WRITE "${folder}/${SPONZA}" "# older\n")
    file(SHA256 "${folder}/${SPONZA}" then)
    file(READ "${folder}/.loupe-demos" list)
    string(REPLACE "${now}" "${then}" list "${list}")
    file(WRITE "${folder}/.loupe-demos" "${list}")
endfunction()

# A copy made and every demo looked at: it holds git's own bytes after.
set(untouched "${OUT}/untouched/${NAME}")
story(copy.yaml copy "FOLDER=${untouched}" "NAME=${NAME}")
file(GLOB scenes "${untouched}/${DEMO}/*/*.scene.toml")
list(LENGTH scenes count)
if(NOT count EQUAL 3)
    message(FATAL_ERROR "expected three demos, got ${scenes}")
endif()
foreach(scene IN LISTS scenes)
    file(STRINGS "${scene}" objects REGEX "^name = ")
    list(GET objects 0 object)
    string(REGEX REPLACE "^name = \"([^\"]*)\".*" "\\1" object "${object}")
    file(RELATIVE_PATH scene "${untouched}/${DEMO}" "${scene}")
    get_filename_component(name "${scene}" DIRECTORY)
    story(open.yaml "open-${name}" "PROJECT=${untouched}/loupe.project.toml" "SCENE=${scene}" "OBJECT=${object}")
endforeach()
edited("${untouched}" "")
execute_process(COMMAND "${GIT}" -C "${AUTANA}" ls-tree -r --format=%\(objectname\) HEAD ${DEMO}/sponza ${DEMO}/bistro
                OUTPUT_VARIABLE blobs COMMAND_ERROR_IS_FATAL ANY)
execute_process(COMMAND "${GIT}" -C "${AUTANA}" ls-tree -r --name-only HEAD ${DEMO}/sponza ${DEMO}/bistro OUTPUT_VARIABLE files
                COMMAND_ERROR_IS_FATAL ANY)
# Whole paths: inside a repository git takes relative ones from its top.
string(REGEX REPLACE "([^\n]+)" "${untouched}/\\1" files "${files}")
file(WRITE "${OUT}/files.txt" "${files}")
execute_process(COMMAND "${GIT}" hash-object --no-filters --stdin-paths INPUT_FILE "${OUT}/files.txt"
                OUTPUT_VARIABLE copied COMMAND_ERROR_IS_FATAL ANY)
if(NOT copied STREQUAL blobs)
    message(FATAL_ERROR "the files of ${untouched} are not git's own bytes")
endif()

# A copy worked in.
set(worked "${OUT}/worked/${NAME}")
story(bistro.yaml bistro "FOLDER=${worked}" "NAME=${NAME}")
edited("${worked}" "${DEMO}/bistro/street.keys.toml")
story(capybara.yaml capybara "PROJECT=${worked}/loupe.project.toml")
edited("${worked}" "${DEMO}/bistro/street.keys.toml\n${DEMO}/capybara_sponza/stroll.keys.toml")

# A source fetched: no file of the copy counts as edited but the one serve.py edits.
set(fetched "${OUT}/fetched/${NAME}")
file(COPY "${untouched}" DESTINATION "${OUT}/fetched")
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/serve.py" attic "${fetched}" "${AUTANA}" "${OUT}/served"
                COMMAND_ERROR_IS_FATAL ANY)
story(source.yaml source "PROJECT=${fetched}/loupe.project.toml" "SERVED=${OUT}/served")
edited("${fetched}" "${DEMO}/bistro/street.keys.toml")

# Beside a .blend it is fetched too, for a copy whose source is not kept yet.
set(blend "${OUT}/blend/${NAME}")
file(COPY "${untouched}" DESTINATION "${OUT}/blend")
execute_process(COMMAND "${PYTHON}" "${CMAKE_CURRENT_LIST_DIR}/serve.py" attic "${blend}" "${AUTANA}" "${OUT}/blend-served"
                COMMAND_ERROR_IS_FATAL ANY)
story(blend.yaml blend "PROJECT=${blend}/loupe.project.toml" "SERVED=${OUT}/blend-served")

# Copies of older demos, with and without an edit.
file(COPY "${untouched}" DESTINATION "${OUT}/refreshed")
age("${OUT}/refreshed/${NAME}")
story(refreshed.yaml refreshed "PROJECT=${OUT}/refreshed/${NAME}/loupe.project.toml" "SCENE=sponza/sponza.scene.toml")
edited("${OUT}/refreshed/${NAME}" "")

# A recent scene from the old collection disappears during a clean refresh.
set(retired "${OUT}/retired/${NAME}")
file(COPY "${untouched}" DESTINATION "${OUT}/retired")
set(old "${DEMO}/water/water.scene.toml")
file(MAKE_DIRECTORY "${retired}/${DEMO}/water")
file(WRITE "${retired}/${old}" "# retired\n")
file(SHA256 "${retired}/${old}" digest)
file(APPEND "${retired}/.loupe-demos" "${digest}  ${old}\n")
story(retired.yaml retired "FILE=${retired}/${old}")
edited("${retired}" "")

set(mine "${OUT}/edited/${NAME}")
file(COPY "${untouched}" DESTINATION "${OUT}/edited")
age("${mine}")
edit("${mine}" ${DEMO}/bistro/bistro.scene.toml "# mine\n")
story(edited.yaml edited "PROJECT=${mine}/loupe.project.toml" "EDITED=${DEMO}/bistro/bistro.scene.toml" "NAME=${NAME}")
edited("${mine}" "${DEMO}/bistro/bistro.scene.toml")
edited("${mine} (2)" "")

# A project of another autana's scenes.
file(COPY "${AUTANA}/${DEMO}/water" DESTINATION "${OUT}/older/scenes")
file(READ "${OUT}/older/scenes/water/water.scene.toml" scene)
file(WRITE "${OUT}/older/scenes/water/water.scene.toml" "a_setting_gone_since = 1\n${scene}")
file(WRITE "${OUT}/older/loupe.project.toml" "name = 'older'\nroots = ['scenes']\n")
story(older.yaml older "PROJECT=${OUT}/older/loupe.project.toml" "SCENE=water/water.scene.toml"
      "NAMED=water.scene.toml" "FOLDER=${OUT}/from-older/${NAME}" "NAME=${NAME}")

if(NOT PINNED)
    set(no_python "${OUT}/no-python/${NAME}")
    file(COPY "${untouched}" DESTINATION "${OUT}/no-python")
    edit("${no_python}" ${SPONZA} "# mine\n")
    bare_path("${OUT}/path")
    set(bare "${OUT}/bare/${NAME}")
    story(copy.yaml bare "FOLDER=${bare}" "NAME=${NAME}")
    foreach(scene IN LISTS scenes)
        file(RELATIVE_PATH scene "${untouched}/${DEMO}" "${scene}")
        get_filename_component(name "${scene}" DIRECTORY)
        story(play.yaml "bare-${name}" "PROJECT=${bare}/loupe.project.toml" "SCENE=${scene}")
    endforeach()
    story(no_python.yaml no_python "PROJECT=${no_python}/loupe.project.toml" "SCENE=sponza/sponza.scene.toml"
          "OTHER=bistro/bistro.scene.toml")
endif()
