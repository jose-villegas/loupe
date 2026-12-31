# Runs every recipe in RECIPES with loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), its pictures into OUT. That is the one way the pictures in
# DOCS are drawn, so the same Mesa draws the same pixels on any machine.
# Without CHECK, they then replace DOCS' pictures: the doc_shots target. With
# CHECK, each must hold the same pixels as its copy in DOCS (SAME_IMAGE), and
# DOCS must hold no picture no recipe draws: the doc_shots_current test.
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
set(regenerate "cmake --build <build> --target doc_shots, on Linux with lavapipe (docs/development/Tests.md)")
# The panels at a 150% desktop's scale, so the text stays readable where a page shows the picture smaller.
set(SCALE 1.5)
# The pictures are of autana's scenes as the pinned commit draws them; another
# autana (the nightly's main, or -DAUTANA_DIR) can draw other pixels.
execute_process(COMMAND git -C "${SOURCE}" rev-parse HEAD:third_party/autana OUTPUT_VARIABLE pinned
                OUTPUT_STRIP_TRAILING_WHITESPACE ERROR_QUIET)
execute_process(COMMAND git -C "${AUTANA}" rev-parse HEAD OUTPUT_VARIABLE checked_out OUTPUT_STRIP_TRAILING_WHITESPACE
                ERROR_QUIET)
if(CHECK AND NOT pinned STREQUAL checked_out)
    message("SKIP: autana is at ${checked_out}, not the pinned ${pinned}")
    return()
endif()
find_lavapipe(icd)
if(NOT CHECK AND NOT icd)
    message(FATAL_ERROR "the doc shots draw with Mesa's lavapipe, which is Linux's: run ${regenerate}")
endif()
draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
# compare_bistro.yaml's path trace on the CPU: the 64 samples a window takes are four minutes of it.
set(ENV{LOUPE_TRACE_SAMPLES} 16)
# The Timeline on a standalone pack, with no scene files beside it.
execute_process(COMMAND "${PYTHON}" "${AUTANA}/launcher/tools/r3d/build_pack.py" -o "${OUT}/packs"
                        "${AUTANA}/launcher/demo/sponza/sponza.scene.toml" COMMAND_ERROR_IS_FATAL ANY)
# packages.yaml's two autanas, as far as Loupe reads one it does not trust, and its project.
file(GLOB_RECURSE headers RELATIVE "${AUTANA}" "${AUTANA}/launcher/main/*.h")
foreach(name IN ITEMS autana-next autana-lighting)
    foreach(header IN LISTS headers ITEMS launcher/tools/render/render_library.h launcher/tools/r3d/build_pack.py)
        cmake_path(GET header PARENT_PATH folder)
        file(COPY "${AUTANA}/${header}" DESTINATION "${OUT}/${name}/${folder}")
    endforeach()
endforeach()
file(WRITE "${OUT}/street/assets/README" "a folder of assets\n")
file(WRITE "${OUT}/street/loupe.project.toml" "name = 'Street'\nroots = ['assets']\nautana = '../autana-lighting'\n")
# demo_project.yaml's download of a source, which stops part way.
execute_process(COMMAND "${PYTHON}" "${RECIPES}/../demos/serve.py" named "${AUTANA}" "${OUT}/sources"
                COMMAND_ERROR_IS_FATAL ANY)
# The same Sponza bake with two defaults written out. Only this copy is edited.
file(COPY "${AUTANA}/launcher/demo/sponza" DESTINATION "${OUT}/probes/launcher/demo")
file(COPY "${AUTANA}/launcher/bakes.lock" DESTINATION "${OUT}/probes/launcher")
file(APPEND "${OUT}/probes/launcher/demo/sponza/sponza.probes.toml" "\ndirections = 512\nspp = 4\n")
file(WRITE "${OUT}/probes/loupe.project.toml" "name = 'Sponza'\nroots = ['launcher/demo']\n")
# compare_bistro.yaml's Bistro, its source in place of the pointers. The archive
# is on REPO's release and stays beside OUT, so one download serves each run.
# When it does not download, that recipe is left out and its picture stays as it is.
set(not_drawn "")
execute_process(COMMAND "${PYTHON}" "${SOURCE}/tools/ci/demo_sources.py" fetch "${AUTANA}" "${REPO}" bistro "${OUT}_archives"
                RESULT_VARIABLE status OUTPUT_VARIABLE archive ERROR_VARIABLE no_source OUTPUT_STRIP_TRAILING_WHITESPACE
                ERROR_STRIP_TRAILING_WHITESPACE)
file(GLOB recipes "${RECIPES}/*.yaml")
if(status EQUAL 0)
    file(COPY "${AUTANA}/launcher/demo/bistro" DESTINATION "${OUT}/original/launcher/demo")
    file(COPY "${AUTANA}/launcher/bakes.lock" DESTINATION "${OUT}/original/launcher")
    file(ARCHIVE_EXTRACT INPUT "${archive}" DESTINATION "${OUT}/original/launcher/demo/bistro/source")
    file(WRITE "${OUT}/original/loupe.project.toml" "name = 'Bistro'\nroots = ['launcher/demo']\n")
elseif(status EQUAL 3)
    set(not_drawn compare-bistro.png)
    list(REMOVE_ITEM recipes "${RECIPES}/compare_bistro.yaml")
    message("${not_drawn} is not drawn: Bistro's source did not download: ${no_source}")
else()
    message(FATAL_ERROR "no source for compare_bistro.yaml: ${no_source}")
endif()
foreach(recipe IN LISTS recipes)
    execute_process(COMMAND "${STORYBOARD}" --recipe "${recipe}" -o "${OUT}/shots" --scale ${SCALE}
                            --set "OUT=${OUT}"
                    RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    message("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "loupe-storyboard --recipe ${recipe} on ${icd}: exit ${status}")
    endif()
    fail_on_validation("${out}")
endforeach()
file(GLOB drawn RELATIVE "${OUT}/shots" "${OUT}/shots/*.png")
file(GLOB kept RELATIVE "${DOCS}" "${DOCS}/*.png")

if(NOT CHECK)
    # Copied over first, then only the pictures no shot draws removed: a failed copy loses none.
    list(TRANSFORM drawn PREPEND "${OUT}/shots/" OUTPUT_VARIABLE pictures)
    file(COPY ${pictures} DESTINATION "${DOCS}")
    foreach(name IN LISTS kept)
        if(NOT name IN_LIST drawn AND NOT name IN_LIST not_drawn)
            file(REMOVE "${DOCS}/${name}")
        endif()
    endforeach()
    list(JOIN drawn ", " drawn)
    message("drew ${drawn} into ${DOCS}")
    return()
endif()

# lavapipe compiles for the runner's CPU. A few pixels on antialiased control
# edges can differ by nine levels. Keep the tighter limit everywhere else.
set(LAVAPIPE_LEVELS 3)
set(LAVAPIPE_PIXELS 8)
set(stale "")
foreach(name IN LISTS drawn)
    if(NOT name IN_LIST kept)
        list(APPEND stale "${name} (missing)")
        continue()
    endif()
    execute_process(COMMAND "${SAME_IMAGE}" --within ${LAVAPIPE_LEVELS} --pixels ${LAVAPIPE_PIXELS}
                            "${DOCS}/${name}" "${OUT}/shots/${name}"
                    RESULT_VARIABLE same)
    if(NOT same EQUAL 0)
        list(APPEND stale "${name}")
    endif()
endforeach()
foreach(name IN LISTS kept)
    if(NOT name IN_LIST drawn AND NOT name IN_LIST not_drawn)
        list(APPEND stale "${name} (no recipe draws it)")
    endif()
endforeach()
if(stale)
    list(JOIN stale ", " stale)
    message(FATAL_ERROR "${DOCS} is not what the recipes draw: ${stale}. Redraw them with ${regenerate}; "
                        "CI uploads the pictures it drew (${OUT}/shots) when this fails.")
endif()
if(not_drawn)
    message("SKIP: every other picture is current, but ${not_drawn} is not checked: ${no_source}")
endif()
