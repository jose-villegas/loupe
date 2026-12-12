# Packages' recipes run by loupe-storyboard (STORYBOARD) offscreen
# (offscreen.cmake), on projects whose roots are the pinned autana's (AUTANA)
# launcher/demo, with checkouts made here in OUT from AUTANA's header that
# defines SCENE_ASSET_VERSION:
#
#   notice.yaml   a checkout one version older, whose build_pack.py fails if run
#   refresh.yaml  super/autana, a submodule at that older commit, whose
#                 upstream has moved it to the pin's version and a
#                 build_pack.py that runs the pin's: refused with a change
#                 in super, with one in super/autana, with super on no
#                 branch and with super diverged, then refreshed and opened
#
# Each run's output goes in OUT/<run>.log.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DGIT=git -DOUT=... -P tests/stories/packages/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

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
    set(sets "")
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

# refresh.yaml: autana-origin's first commit is older, its second the pin's;
# super-origin holds it as autana at the first, then moves it on.
set(autana_origin "${OUT}/autana-origin")
checkout_files("${autana_origin}" ${older} fail)
git("${autana_origin}" "init -q -b main" "add ." "commit -q -m older")
set(super_origin "${OUT}/super-origin")
file(MAKE_DIRECTORY "${super_origin}")
file(WRITE "${super_origin}/README" "holds autana\n")
git("${super_origin}" "init -q -b main" "submodule -q add ${autana_origin} autana" "add ." "commit -q -m older")
execute_process(COMMAND "${GIT}" -c protocol.file.allow=always clone -q --recurse-submodules "${super_origin}"
                        "${OUT}/super" RESULT_VARIABLE status)
if(NOT status EQUAL 0)
    message(FATAL_ERROR "cloning ${super_origin} failed")
endif()
# Refresh's submodule update fetches from a local path, which git allows only when told.
git("${OUT}/super" "config protocol.file.allow always")
checkout_files("${autana_origin}" ${reads} pin)
git("${autana_origin}" "add ." "commit -q -m current")
git("${super_origin}/autana" "pull -q origin main")
git("${super_origin}" "add autana" "commit -q -m current")
project(refresh super/autana)
set(refresh_sets "PROJECT=${project}" "CHECKOUT=autana" "SUPER=super" "SCENE=${SCENE}" "TREE=clean")
set(refused "SCREEN=start" "FORMATS=older")
file(APPEND "${OUT}/super/README" "a change\n")
story(refresh.yaml refresh_dirty ${refresh_sets} ${refused} "REFRESHED=super has changes Refresh would not keep: README$")
git("${OUT}/super" "checkout -q -- README")
file(APPEND "${OUT}/super/autana/${scene_header}" "// a change\n")
story(refresh.yaml refresh_dirty_checkout ${refresh_sets} ${refused} "TREE=changes"
      "REFRESHED=autana has changes Refresh would not keep: ${scene_header}$")
git("${OUT}/super/autana" "checkout -q -- ${scene_header}")
git("${OUT}/super" "checkout -q --detach")
story(refresh.yaml refresh_detached ${refresh_sets} ${refused} "REFRESHED=super is on no branch \\(a detached HEAD\\)$")
git("${OUT}/super" "checkout -q main")
git("${OUT}/super" "commit -q --allow-empty -m local")
story(refresh.yaml refresh_diverged ${refresh_sets} ${refused}
      "REFRESHED=super has commits its upstream does not: it has diverged from it$")
git("${OUT}/super" "reset -q --hard HEAD~1")
story(refresh.yaml refresh ${refresh_sets} "REFRESHED=^Refreshed autana: [0-9a-f]+ to [0-9a-f]+$" "SCREEN=scene"
      "FORMATS=match")
