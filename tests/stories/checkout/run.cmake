# stale.yaml run by loupe-storyboard (STORYBOARD) offscreen (offscreen.cmake)
# twice, each on a project whose roots are the pinned autana's (AUTANA)
# launcher/demo and whose checkout is one made here in OUT: a git repository
# holding AUTANA's header that defines SCENE_ASSET_VERSION, at one version
# less (older_autana) or more (newer_autana), and a build_pack.py that fails
# saying it ran. Each run's output goes in OUT/<checkout>.log.
#
#   cmake -DSTORYBOARD=... -DAUTANA=third_party/autana -DGIT=git -DOUT=... -P tests/stories/checkout/run.cmake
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

# Makes the checkout OUT/NAME, its scene format at WRITES, and a project on it
# in OUT/NAME-project, then runs stale.yaml expecting ADVICE.
function(run name writes advice)
    set(checkout "${OUT}/${name}")
    string(REGEX REPLACE "(#define[ \t]+SCENE_ASSET_VERSION[ \t]+)[0-9]+" "\\1${writes}" text "${scene_text}")
    file(WRITE "${checkout}/${scene_header}" "${text}")
    file(WRITE "${checkout}/launcher/tools/r3d/build_pack.py" "import sys\nsys.exit('${name}\\'s build_pack.py ran')\n")
    foreach(step IN ITEMS "init -q" "add ." "-c user.name=loupe -c user.email=loupe@localhost -c commit.gpgsign=false commit -q -m ${name}")
        separate_arguments(step)
        execute_process(COMMAND "${GIT}" -C "${checkout}" ${step} RESULT_VARIABLE status)
        if(NOT status EQUAL 0)
            message(FATAL_ERROR "git ${step} in ${checkout} failed")
        endif()
    endforeach()
    set(project "${OUT}/${name}-project/loupe.project.toml")
    file(WRITE "${project}" "name = '${name}'\nroots = ['${AUTANA}/launcher/demo']\nautana = '../${name}'\n")
    execute_process(
        COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/stale.yaml" -o "${OUT}/${name}-run"
                --set "PROJECT=${project}" --set "CHECKOUT=${name}" --set "SCENE=${SCENE}" --set "READS=${reads}"
                --set "WRITES=${writes}" --set "ADVICE=${advice}"
        RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    file(WRITE "${OUT}/${name}.log" "${out}")
    message("${out}")
    fail_on_validation("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "stale.yaml on ${name} failed (exit ${status}); see ${OUT}/${name}.log")
    endif()
endfunction()

math(EXPR older "${reads} - 1")
math(EXPR newer "${reads} + 1")
run(older_autana ${older}
    "update that checkout, or use the autana bundled with Loupe \\([0-9a-f]+\\): remove the project's autana$")
# A source build, the one that runs recipes, moves its pin; a download updates.
run(newer_autana ${newer}
    "move the autana this Loupe is built against \\(.+\\) up to that checkout, or use the autana bundled with Loupe \\([0-9a-f]+\\): remove the project's autana$")
