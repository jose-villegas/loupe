# stale.yaml run by loupe-storyboard (STORYBOARD) offscreen (offscreen.cmake)
# on a project whose roots are the pinned autana's (AUTANA) launcher/demo and
# whose checkout is one made here in OUT: a git repository holding AUTANA's
# header that defines SCENE_ASSET_VERSION, at one version less, and a
# build_pack.py that fails saying it ran. The run's output goes in OUT/stale.log.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DGIT=git -DOUT=... -P tests/stories/checkout/run.cmake
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")

set(SCENE water/water.scene.toml)

draw_offscreen("${OUT}/data" FALSE)
file(REMOVE_RECURSE "${OUT}")
set(old "${OUT}/old_autana")
set(reads "")
file(GLOB_RECURSE headers RELATIVE "${AUTANA}" "${AUTANA}/launcher/main/*.h")
foreach(header IN LISTS headers)
    file(READ "${AUTANA}/${header}" text)
    if(text MATCHES "#define[ \t]+SCENE_ASSET_VERSION[ \t]+([0-9]+)")
        set(reads "${CMAKE_MATCH_1}")
        math(EXPR writes "${reads} - 1")
        string(REGEX REPLACE "(#define[ \t]+SCENE_ASSET_VERSION[ \t]+)[0-9]+" "\\1${writes}" text "${text}")
        file(WRITE "${old}/${header}" "${text}")
    endif()
endforeach()
if(reads STREQUAL "")
    message(FATAL_ERROR "no header under ${AUTANA}/launcher/main defines SCENE_ASSET_VERSION")
endif()
file(WRITE "${old}/launcher/tools/r3d/build_pack.py"
     "import sys\nsys.exit('the older checkout\\'s build_pack.py ran')\n")
# Git with ARGN in the older checkout.
function(in_old)
    execute_process(COMMAND "${GIT}" -C "${old}" ${ARGN} RESULT_VARIABLE status)
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "git ${ARGN} in ${old} failed")
    endif()
endfunction()
in_old(init -q)
in_old(add .)
in_old(-c user.name=loupe -c user.email=loupe@localhost -c commit.gpgsign=false commit -q -m older)
file(WRITE "${OUT}/loupe.project.toml" "name = 'older checkout'\nroots = ['${AUTANA}/launcher/demo']\nautana = 'old_autana'\n")

execute_process(
    COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/stale.yaml" -o "${OUT}/stale"
            --set "PROJECT=${OUT}/loupe.project.toml" --set "SCENE=${SCENE}" --set "READS=${reads}"
            --set "WRITES=${writes}"
    RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
file(WRITE "${OUT}/stale.log" "${out}")
message("${out}")
fail_on_validation("${out}")
if(NOT status EQUAL 0)
    message(FATAL_ERROR "stale.yaml failed (exit ${status}); see ${OUT}/stale.log")
endif()
