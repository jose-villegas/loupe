# Packages' recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), on projects whose roots are the pinned autana's (AUTANA)
# launcher/demo, with checkouts made here in OUT from AUTANA's header that
# defines SCENE_ASSET_VERSION:
#
#   notice.yaml   a checkout one version older, whose build_pack.py fails if run
#   trust.yaml    the autana a project's file names: asked about in the
#                 viewport, trusted and used, at both storyboard scales
#   line.yaml     the same for one trusted before, its line removed from the file
#   add.yaml      Add... refusing what is no autana, taking one, and Remove
#   fetch.yaml, fetch_update.yaml, fetch_remove.yaml  an address a project's
#                 file names, fetched, updated and removed in three runs of one
#                 Loupe, its repository on this disk
#   building.yaml a scene asked for during a build that fails
#   refresh.yaml  super/autana, a submodule at that older commit, whose
#                 upstream has moved it to the pin's version and a
#                 build_pack.py that runs the pin's: refused with a change
#                 in super, with one in super/autana, with super on no
#                 branch and with super diverged, then refreshed and opened,
#                 each run on a fixture of its own; and on plain, a clone
#                 with no superproject, refreshed and opened
#   bundled.yaml  a project naming no checkout, inside that older checkout:
#                 the scene opens on the bundled autana, from the package cache
#   use_bundled.yaml  a project on the older checkout: Use bundled, on the
#                 refusal's notice, chooses it and opens the scene
#   use_bundled_row.yaml  the same with Use for this project on the bundled row
#   interface.yaml  a project on a checkout one renderer interface older
#   reopen.yaml   a checkout at the pin's version: its scene stays open
#                 through a Refresh that is refused
#   ../project/choose.yaml  the same checkout swapped by Use for this project
#                 for plain, which a recent project names, then for the
#                 bundled autana and plain again; no project file changes
#   ../project/use_scene.yaml  current chosen with a scene open: kept while
#                 it has unsaved changes, opened again once saved
#
# Each run's output goes in OUT/<run>.log.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DGIT=git -DOUT=... -P tests/stories/packages/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")
include("${CMAKE_CURRENT_LIST_DIR}/../renderer.cmake")

set(SCENE water/water.scene.toml)

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
file(GLOB_RECURSE headers RELATIVE "${AUTANA}" "${AUTANA}/launcher/main/*.h")
foreach(header IN LISTS headers)
    file(READ "${AUTANA}/${header}" text)
    if(text MATCHES "#define[ \t]+SCENE_ASSET_VERSION[ \t]+([0-9]+)")
        set(reads "${CMAKE_MATCH_1}")
        set(scene_header "${header}")
        set(scene_text "${text}")
    endif()
endforeach()
if(NOT DEFINED reads)
    message(FATAL_ERROR "no header under ${AUTANA}/launcher/main defines SCENE_ASSET_VERSION")
endif()
math(EXPR older "${reads} - 1")
file(REAL_PATH "${AUTANA}/launcher/tools/r3d/build_pack.py" pin_build_pack)

# Git in REPO with the words of each further argument; fails the run when it does.
function(git repo)
    foreach(step IN LISTS ARGN)
        separate_arguments(step)
        execute_process(COMMAND "${GIT}" -C "${repo}" -c user.name=loupe -c user.email=loupe@localhost
                                -c commit.gpgsign=false -c protocol.file.allow=always ${step}
                        RESULT_VARIABLE status OUTPUT_QUIET ERROR_VARIABLE err)
        if(NOT status EQUAL 0)
            message(FATAL_ERROR "git ${step} in ${repo} failed: ${err}")
        endif()
    endforeach()
endfunction()

# Writes into the folder DIR AUTANA's scene header at VERSION and a
# build_pack.py: one that fails (fail) or runs the pin's (pin).
function(checkout_files dir version build)
    renderer("${dir}")
    string(REGEX REPLACE "(#define[ \t]+SCENE_ASSET_VERSION[ \t]+)[0-9]+" "\\1${version}" text "${scene_text}")
    file(WRITE "${dir}/${scene_header}" "${text}")
    if(build STREQUAL "fail")
        file(WRITE "${dir}/launcher/tools/r3d/build_pack.py" "import sys\nsys.exit('a stale build_pack.py ran')\n")
    else()
        file(WRITE "${dir}/launcher/tools/r3d/build_pack.py"
             "import runpy, sys\nsys.argv[0] = r'${pin_build_pack}'\nrunpy.run_path(sys.argv[0], run_name='__main__')\n")
    endif()
endfunction()

# A project named NAME on the checkout CHECKOUT, relative to OUT; sets `project` to its file.
function(project name checkout)
    set(file "${OUT}/${name}-project/loupe.project.toml")
    file(WRITE "${file}" "name = '${name}'\nroots = ['${AUTANA}/launcher/demo']\nautana = '../${checkout}'\n")
    set(project "${file}" PARENT_SCOPE)
endfunction()

# Runs RECIPE as the run NAME with the further arguments' --set NAME=VALUE.
function(story recipe name)
    if(NOT name STREQUAL "use_scene" AND NOT name MATCHES "^trust|^add|^fetch")
        if(NOT name STREQUAL "line")
            chosen("${OUT}/${name}-run/config" "${project}")
        endif()
        file(WRITE "${OUT}/${name}-run/config/trusted-renderers.txt"
             "${OUT}/older_autana\n${OUT}/older_interface\n${OUT}/current\n${OUT}/plain\n${OUT}/${name}/super/autana\n")
        if(NOT name STREQUAL "parent")
            file(APPEND "${OUT}/${name}-run/config/trusted-renderers.txt" "${OUT}/${name}/super\n")
        endif()
    endif()
    set(sets "")
    if(name STREQUAL "trust_large")
        list(APPEND sets --scale 1.5)
    endif()
    foreach(set IN LISTS ARGN)
        list(APPEND sets --set "${set}")
    endforeach()
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${recipe}" -o "${OUT}/${name}-run" ${sets}
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${name}.log" "${out}")
    message("${out}")
    fail_on_validation("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "${recipe} as ${name} failed (exit ${status}); see ${OUT}/${name}.log")
    endif()
endfunction()

# notice.yaml
checkout_files("${OUT}/older_autana" ${older} fail)
git("${OUT}/older_autana" "init -q" "add ." "commit -q -m older")
project(notice older_autana)
story(notice.yaml notice "PROJECT=${project}" "CHECKOUT=older_autana" "SCENE=${SCENE}")

# bundled.yaml: a project naming no checkout, its file inside older_autana.
file(WRITE "${OUT}/older_autana/bundled-project/loupe.project.toml"
     "name = 'bundled'\nroots = ['${AUTANA}/launcher/demo']\n")
story(bundled.yaml bundled "PROJECT=${OUT}/older_autana/bundled-project/loupe.project.toml"
      "CHECKOUT=older_autana" "SCENE=${SCENE}")

# use_bundled.yaml and use_bundled_row.yaml on older_autana: the choice goes
# to the settings, and the project file stays as it was.
foreach(run IN ITEMS use_bundled use_bundled_row)
    project(${run} older_autana)
    story(${run}.yaml ${run} "PROJECT=${project}" "CHECKOUT=older_autana" "SCENE=${SCENE}")
    expect_choice("${OUT}/${run}-run/config" "${project}" "")
    file(READ "${project}" kept)
    if(NOT kept MATCHES "autana = '../older_autana'\n$")
        message(FATAL_ERROR "${run}: Loupe wrote ${project}:\n${kept}")
    endif()
endforeach()

# interface.yaml
checkout_files("${OUT}/older_interface" ${reads} fail)
set(library_header "${OUT}/older_interface/launcher/tools/render/render_library.h")
file(READ "${library_header}" text)
if(NOT text MATCHES "#define AUTANA_RENDER_INTERFACE ([0-9]+)")
    message(FATAL_ERROR "${library_header} defines no AUTANA_RENDER_INTERFACE")
endif()
set(interface "${CMAKE_MATCH_1}")
math(EXPR older_interface "${interface} - 1")
string(REPLACE "${CMAKE_MATCH_0}" "#define AUTANA_RENDER_INTERFACE ${older_interface}" text "${text}")
file(WRITE "${library_header}" "${text}")
git("${OUT}/older_interface" "init -q" "add ." "commit -q -m older")
project(interface older_interface)
story(interface.yaml interface "PROJECT=${project}" "CHECKOUT=older_interface" "SCENE=${SCENE}"
      "OLDER=${older_interface}" "READS=${interface}")

# refresh.yaml, each run on a fixture of its own in OUT/NAME, so one run's
# Refresh never changes another's: autana-origin's first commit is older,
# its second the pin's; super-origin holds it as autana at the first, then
# moves it on; super is its clone, at the first, and project a project on
# super/autana. Sets `project` and `super`.
function(superproject name)
    set(dir "${OUT}/${name}")
    checkout_files("${dir}/autana-origin" ${older} fail)
    git("${dir}/autana-origin" "init -q -b main" "add ." "commit -q -m older")
    file(WRITE "${dir}/super-origin/README" "holds autana\n")
    git("${dir}/super-origin" "init -q -b main" "submodule -q add ${dir}/autana-origin autana" "add ."
        "commit -q -m older")
    execute_process(COMMAND "${GIT}" -c protocol.file.allow=always clone -q --recurse-submodules
                            "${dir}/super-origin" "${dir}/super" RESULT_VARIABLE status)
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "cloning ${dir}/super-origin failed")
    endif()
    # Refresh's submodule update fetches from a local path, which git allows only when told.
    git("${dir}/super" "config protocol.file.allow always")
    checkout_files("${dir}/autana-origin" ${reads} pin)
    git("${dir}/autana-origin" "add ." "commit -q -m current")
    git("${dir}/super-origin/autana" "pull -q origin main")
    git("${dir}/super-origin" "add autana" "commit -q -m current")
    file(WRITE "${dir}/project/loupe.project.toml"
         "name = '${name}'\nroots = ['${AUTANA}/launcher/demo']\nautana = '../super/autana'\n")
    set(project "${dir}/project/loupe.project.toml" PARENT_SCOPE)
    set(super "${dir}/super" PARENT_SCOPE)
endfunction()

set(refused "SCREEN=start" "FORMATS=older")

superproject(parent)
story(parent.yaml parent "PROJECT=${project}")

superproject(refresh_dirty)
file(APPEND "${super}/README" "a change\n")
story(refresh.yaml refresh_dirty "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}" ${refused}
      "TREE=clean" "REFRESHED=super has changes Refresh would not keep: README$")

superproject(refresh_dirty_checkout)
file(APPEND "${super}/autana/${scene_header}" "// a change\n")
story(refresh.yaml refresh_dirty_checkout "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}"
      ${refused} "TREE=changes" "REFRESHED=autana has changes Refresh would not keep: ${scene_header}$")

superproject(refresh_detached)
git("${super}" "checkout -q --detach")
story(refresh.yaml refresh_detached "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}" ${refused}
      "TREE=clean" "REFRESHED=super is on no branch \\(a detached HEAD\\)$")

superproject(refresh_diverged)
git("${super}" "commit -q --allow-empty -m local")
story(refresh.yaml refresh_diverged "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}" ${refused}
      "TREE=clean" "REFRESHED=super has commits its upstream does not: it has diverged from it$")

superproject(refresh)
story(refresh.yaml refresh "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}" "TREE=clean"
      "REFRESHED=^Refreshed autana: [0-9a-f]+ to [0-9a-f]+$" "SCREEN=scene" "FORMATS=match")

# refresh.yaml on plain, a clone of plain-origin (no superproject) at its
# older commit, whose origin has moved on to the pin's version.
checkout_files("${OUT}/plain-origin" ${older} fail)
git("${OUT}/plain-origin" "init -q -b main" "add ." "commit -q -m older")
execute_process(COMMAND "${GIT}" clone -q "${OUT}/plain-origin" "${OUT}/plain" RESULT_VARIABLE status)
if(NOT status EQUAL 0)
    message(FATAL_ERROR "cloning ${OUT}/plain-origin failed")
endif()
checkout_files("${OUT}/plain-origin" ${reads} pin)
git("${OUT}/plain-origin" "add ." "commit -q -m current")
project(refresh_plain plain)
story(refresh.yaml refresh_plain "PROJECT=${project}" "CHECKOUT=plain" "SUPER=plain" "SCENE=${SCENE}" "TREE=clean"
      "REFRESHED=^Refreshed plain: [0-9a-f]+ to [0-9a-f]+$" "SCREEN=scene" "FORMATS=match")

# Leave time to open a scene and follow the notice back to Packages.
checkout_files("${OUT}/broken" ${reads} pin)
file(APPEND "${OUT}/broken/launcher/tools/render/CMakeLists.txt"
     "execute_process(COMMAND \"${CMAKE_COMMAND}\" -E sleep 5)\nmessage(FATAL_ERROR \"broken renderer\")\n")
git("${OUT}/broken" "init -q" "add ." "commit -q -m broken")
project(building broken)
story(building.yaml trust_broken "PROJECT=${project}" "SCENE=${SCENE}")

# reopen.yaml on current, a checkout at the pin's version whose branch follows
# no upstream: its scene opens, Refresh closes it, is refused, and opens it again.
checkout_files("${OUT}/current" ${reads} pin)
# Two ordered Ninja steps: keep a measured build on screen between them.
file(APPEND "${OUT}/current/launcher/tools/render/CMakeLists.txt"
     "add_custom_target(first COMMAND \"${CMAKE_COMMAND}\" -E sleep 1)\n"
     "add_custom_target(second COMMAND \"${CMAKE_COMMAND}\" -E sleep 2)\n"
     "add_dependencies(second first)\nadd_dependencies(autana_render second)\n")
git("${OUT}/current" "init -q" "add ." "commit -q -m current")
project(trust current)
story(trust.yaml trust "PROJECT=${project}" "SCENE=${SCENE}")
expect_choice("${OUT}/trust-run/config" "${project}" "${OUT}/current")
# A cached renderer would skip the second scale's progress check.
git("${OUT}/current" "commit -q --allow-empty -m second-scale")
story(trust.yaml trust_large "PROJECT=${project}" "SCENE=${SCENE}")
# line.yaml: the line alone goes, a comment stays.
project(line current)
file(APPEND "${project}" "# a comment\n")
story(line.yaml line "PROJECT=${project}" "SCENE=${SCENE}")
file(READ "${project}" kept)
if(NOT kept STREQUAL "name = 'line'\nroots = ['${AUTANA}/launcher/demo']\n# a comment\n")
    message(FATAL_ERROR "line: ${project} holds:\n${kept}")
endif()
expect_choice("${OUT}/line-run/config" "${project}" "${OUT}/current")
# add.yaml: a project naming current, and plain added; Remove leaves its folder.
project(add current)
story(add.yaml add "PROJECT=${project}" "FOLDER=${OUT}/plain" "NONE=${OUT}/add-project")
if(NOT EXISTS "${OUT}/plain/launcher/tools/r3d/build_pack.py")
    message(FATAL_ERROR "add: Remove deleted ${OUT}/plain")
endif()
file(READ "${OUT}/add-run/config/autana.json" kept)
file(READ "${OUT}/add-run/config/trusted-renderers.txt" trusted)
if(kept MATCHES "plain" OR trusted MATCHES "plain")
    message(FATAL_ERROR "add: Remove left ${OUT}/plain in the settings:\n${kept}\n${trusted}")
endif()
# fetch.yaml and the two after it on remote.git, whose project names it.
checkout_files("${OUT}/remote" ${reads} pin)
git("${OUT}/remote" "init -q -b main" "add ." "commit -q -m current" "tag v1" "init -q --bare -b main ${OUT}/remote.git"
    "push -q --mirror ${OUT}/remote.git")
set(project "${OUT}/fetch-project/loupe.project.toml")
file(WRITE "${project}" "name = 'fetch'\nroots = ['${AUTANA}/launcher/demo']\nautana = 'file://${OUT}/remote.git#main'\n")
story(fetch.yaml fetch "PROJECT=${project}")
expect_choice("${OUT}/fetch-run/config" "${project}" "${OUT}/fetch-run/config/fetched/remote@main")
git("${OUT}/remote" "commit -q --allow-empty -m newer" "push -q --mirror ${OUT}/remote.git")
story(fetch_update.yaml fetch "PROJECT=${project}")
file(WRITE "${OUT}/fetch-run/config/fetched/remote@main/own.txt" "mine\n")
story(fetch_remove.yaml fetch "PROJECT=${project}")
file(GLOB left "${OUT}/fetch-run/config/fetched/*")
file(READ "${OUT}/fetch-run/config/trusted-renderers.txt" trusted)
if(left OR trusted MATCHES "remote@main")
    message(FATAL_ERROR "fetch: Remove left ${left}\n${trusted}")
endif()
project(reopen current)
story(reopen.yaml reopen "PROJECT=${project}" "CHECKOUT=current" "SCENE=${SCENE}")

# ../project/choose.yaml on current, with plain named by a recent project.
project(choose_plain plain)
file(WRITE "${OUT}/choose-run/config/projects.txt" "${project}\n")
project(choose current)
file(READ "${project}" before)
story(../project/choose.yaml choose "PROJECT=${project}" "CHECKOUT=current" "OTHER=plain")
file(READ "${project}" after)
if(NOT after STREQUAL before)
    message(FATAL_ERROR "choose: Loupe wrote ${project}:\n${after}")
endif()
expect_choice("${OUT}/choose-run/config" "${project}" "${OUT}/plain")

# ../project/use_scene.yaml on the pin's scene as an untitled project, with
# current, which writes this Loupe's formats, listed by a recent project.
project(use_scene_other current)
file(WRITE "${OUT}/use_scene-run/config/projects.txt" "${project}\n")
story(../project/use_scene.yaml use_scene "SCENE=${AUTANA}/launcher/demo/${SCENE}" "OTHER=current")
