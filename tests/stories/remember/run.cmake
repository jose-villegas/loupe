# What a project and a scene remember from one run to the next, by
# loupe-storyboard (STORYBOARD) offscreen (offscreen.cmake) with one --state
# file, its output in OUT.
#
#   cmake -DSTORYBOARD=... -DPACKS=... -DTOOLS=... -DOUT=... -P tests/stories/remember/run.cmake
#
# PACKS is the packs fixture's folder, whose sponza.apak has textures.
cmake_minimum_required(VERSION 3.25)
include("${CMAKE_CURRENT_LIST_DIR}/../../offscreen.cmake")
draw_offscreen("${OUT}/data" FALSE)
set(ENV{XDG_CACHE_HOME} "${OUT}/cache")
file(REMOVE_RECURSE "${OUT}")
set(source "${CMAKE_CURRENT_LIST_DIR}/../source")
set(project "${OUT}/project")
set(scene "${project}/left.scene.toml")
file(COPY "${source}/tour.anim.toml" "${source}/tour.keys.toml" DESTINATION "${project}")
file(WRITE "${project}/loupe.project.toml" "name = \"left\"\nroots = [\".\", \"${PACKS}\"]\n")
cmake_path(GET PACKS FILENAME packs_root)
file(READ "${source}/props.scene.toml" props)
file(RELATIVE_PATH tools_root "${project}" "${TOOLS}/../..")
string(REPLACE "../../../third_party/autana" "${tools_root}" props "${props}")
set(text "${props}
[[objects]]
name = \"second\"
position = [0.0, 1.0, -6.0]
[objects.camera]
half_fov_short_tan = 0.5
near_z = 0.05
background = 0x9CC0E6
")
file(WRITE "${scene}" "${text}")

# Runs the recipe `name`, what it remembers in `state`, or nothing with none; `said` is then its output.
function(run name state)
    set(remembers "")
    if(state)
        set(remembers --state "${state}")
    endif()
    execute_process(COMMAND "${STORYBOARD}" --recipe "${CMAKE_CURRENT_LIST_DIR}/${name}.yaml" -o "${OUT}/${name}"
                            ${remembers} --set "PROJECT=${project}/loupe.project.toml" --set "SCENE=${scene}"
                            --set "PACKS_ROOT=${packs_root}" ${ARGN}
                    RESULT_VARIABLE status OUTPUT_VARIABLE out ERROR_VARIABLE out)
    message("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "${name}.yaml: exit ${status}")
    endif()
    fail_on_validation("${out}")
    set(said "${out}" PARENT_SCOPE)
endfunction()

set(state "${OUT}/state.json")
set(left "${OUT}/left.json")
run(leave "${state}")
file(COPY_FILE "${state}" "${left}")
set(kept "")
foreach(name EYE SCENE_Z)
    if(NOT said MATCHES "${name} = ([^\n(]+) \\(")
        message(FATAL_ERROR "leave.yaml did not say ${name}")
    endif()
    list(APPEND kept --set "${name}=${CMAKE_MATCH_1}")
endforeach()
run(back "${state}" ${kept}) # renames the scene at its end
file(REMOVE "${project}/moved.scene.toml")
file(WRITE "${scene}" "${text}")

# A run without --state starts from the defaults.
run(no_scene "" --set "WHY=A scripted run")
file(COPY_FILE "${left}" "${state}")
run(camera_wins "${state}")
string(REGEX REPLACE "\n\\[\\[objects\\]\\]\nname = \"second\".*" "\n" text "${text}")
string(REPLACE "\"near\"" "\"by\"" text "${text}")
file(WRITE "${scene}" "${text}")
file(COPY_FILE "${left}" "${state}")
run(gone "${state}")
file(REMOVE "${scene}")
file(COPY_FILE "${left}" "${state}")
run(no_scene "${state}" --set "WHY=Its scene is gone")
