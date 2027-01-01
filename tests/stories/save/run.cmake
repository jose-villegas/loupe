# The save recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), each on its own copy in OUT of autana's (AUTANA) timeline
# fixture with a second director, its saves held (held_save/sitecustomize.py),
# which notes each call: what a recipe cannot see of them is checked here. Each
# run's output goes in OUT/<recipe>.log; it fails when any run failed, after
# running them all.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DOUT=... -P tests/stories/save/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

set(FIXTURE "${AUTANA}/launcher/test/fixtures/timeline")
# The most a pose or a curve sample may be off by: float sampling, not taste.
set(TOLERANCE 0.001)

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(WRITE "${OUT}/rules/refuse.txt" "\nheld_save: refused")
file(WRITE "${OUT}/rules/allow.txt" "nothing is called so")
set(ENV{PYTHONPATH} "${CMAKE_CURRENT_LIST_DIR}/held_save")

# The calls each recipe is to make, in order, as one expression: a save's
# begin and end with the x it writes, and a bake check.
set(SET "[^\n]*prop.transform.position=")
set(calls_edits "begin set${SET}1,[^\n]*\nend set${SET}1,[^\n]*\n(bake[^\n]*\n)?begin set${SET}2,[^\n]*\nend set${SET}2,[^\n]*\nbake[^\n]*\n")
set(calls_queue "begin set${SET}1,[^\n]*\nend set${SET}1,[^\n]*\nbegin set${SET}3,[^\n]*\nend set${SET}3,[^\n]*\nbake[^\n]*\n")
set(calls_refused "begin set${SET}1,[^\n]*\nrefuse[^\n]*\nbegin set${SET}2,[^\n]*\nrefuse[^\n]*\nbegin set${SET}2,[^\n]*\nrefuse[^\n]*\nbegin set${SET}2,[^\n]*\nrefuse[^\n]*\n")
set(calls_closing "begin set${SET}1,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?begin set${SET}2,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?")
set(calls_leaves "${calls_closing}")
set(calls_during "${calls_closing}")
set(calls_quit_save "begin set${SET}1,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?")
set(calls_switch_save "${calls_quit_save}")
set(calls_steps "begin set${SET}1,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?begin set${SET}1.5,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?begin set${SET}2,[^\n]*\nend set[^\n]*\n(bake[^\n]*\n)?")
set(calls_builds "begin trck[^\n]*\nbegin set-tracks[^\n]*\nend set-tracks[^\n]*\n(bake[^\n]*\n)?begin trck[^\n]*\n(bake[^\n]*\n)?end trck[^\n]*\n(bake[^\n]*\n)?")
set(calls_directors "begin trck[^\n]*\nrefuse trck[^\n]*\nbegin trck[^\n]*\nend trck[^\n]*\n")

set(failed "")
foreach(recipe IN ITEMS quit_save quit_discard quit_cancel switch_save switch_discard switch_cancel project_cancel clean during
                        edits queue refused closing leaves steps builds directors)
    set(copy "${OUT}/${recipe}")
    file(COPY "${FIXTURE}/" DESTINATION "${copy}")
    file(READ "${copy}/timeline.scene.toml" scene)
    string(REGEX REPLACE "mesh = \"(\\.[^\"]+)\"" "mesh = \"${FIXTURE}/\\1\"" scene "${scene}")
    string(APPEND scene "\n[[objects]]\nname = \"second\"\n[objects.director]\ntimeline = \"grow\"\nbind = { prop = \"prop\" }\n")
    if(NOT recipe MATCHES "^(builds|directors)$")
        # These move the prop, so no timeline drives its position.
        string(REPLACE "bind = { prop = \"prop\", camera" "bind = { prop = \"second\", camera" scene "${scene}")
    endif()
    file(WRITE "${copy}/timeline.scene.toml" "${scene}")
    file(WRITE "${copy}/other.scene.toml" "[[objects]]\nname = \"camera\"\n[objects.camera]\n")
    file(READ "${copy}/path.anim.toml" clip)
    string(REPLACE "path" "grow" clip "${clip}")
    file(WRITE "${copy}/grow.anim.toml" "${clip}")
    file(WRITE "${copy}/grow.keys.toml" "animation = \"grow\"\n\n[[tracks]]\ntrack = \"prop\"\nfield = \"scale\"\ninterp = \"linear\"\nkeys = [{ t = 0, v = [1, 1, 1] }, { t = 3, v = [1, 1, 1] }]\n")
    file(MAKE_DIRECTORY "${OUT}/${recipe}-held")
    set(ENV{LOUPE_HELD} "${OUT}/${recipe}-held")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}.yaml" -o "${OUT}/${recipe}-run"
                --set "SCENE=${copy}/timeline.scene.toml" --set "TOLERANCE=${TOLERANCE}"
                --set "OTHER=${copy}/other.scene.toml"
                --set "HELD=${OUT}/${recipe}-held" --set "RULES=${OUT}/rules"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${recipe}.log" "${out}")
    fail_on_validation("${out}")
    set(calls "")
    if(EXISTS "${OUT}/${recipe}-held/calls.txt")
        file(READ "${OUT}/${recipe}-held/calls.txt" calls)
    endif()
    if(recipe STREQUAL "directors" AND out MATCHES "loupe-storyboard: DONE = [^\n]*held_save: refused")
        set(status 0)
    endif()
    file(READ "${copy}/timeline.scene.toml" left)
    string(REGEX MATCHALL "\"prop[^\"]*\"\n" named "${left}")
    list(LENGTH named named)
    if(NOT status EQUAL 0)
        string(REGEX MATCH "loupe-storyboard: [^\n]*: [^\n]*: [^0-9][^\n]*" why "${out}")
        message("${recipe}: FAILED (exit ${status}) ${why}; see ${OUT}/${recipe}.log")
        list(APPEND failed "${recipe}")
    elseif(NOT calls MATCHES "^${calls_${recipe}}$")
        message("${recipe}: FAILED: its calls are not those wanted:\n${calls}")
        list(APPEND failed "${recipe}")
    elseif(EXISTS "${OUT}/${recipe}-held/Another")
        message("${recipe}: FAILED: Cancel created the project")
        list(APPEND failed "${recipe}")
    elseif((recipe MATCHES "^(steps|clean|refused|.*_discard|.*_cancel)$" AND NOT left STREQUAL scene)
           OR (recipe MATCHES "_save$" AND NOT left MATCHES "position = \\[1[.,]")
           OR (recipe STREQUAL "during" AND NOT left MATCHES "position = \\[2[.,]")
           OR (recipe STREQUAL "leaves" AND NOT named EQUAL 2))
        message("${recipe}: FAILED: the scene was left as:\n${left}")
        list(APPEND failed "${recipe}")
    else()
        message("${recipe}: passed")
    endif()
endforeach()
if(failed)
    message(FATAL_ERROR "save recipes failed: ${failed}")
endif()
