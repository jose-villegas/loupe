# Give a fixture checkout a known reader independent of its pack writer.
function(renderer dir)
    set(target "${dir}/launcher/tools/render")
    file(COPY "${AUTANA}/launcher/tools/render/render_library.h" DESTINATION "${target}")
    file(WRITE "${target}/CMakeLists.txt"
        "cmake_minimum_required(VERSION 3.21)\nproject(reader C)\n"
        "add_custom_target(autana_render COMMAND \"${CMAKE_COMMAND}\" -E copy \"${RENDERER}\" .)\n")
endfunction()

# The settings folder CONFIG as after the user chose, for the project file
# PROJECT, the folder its autana line names.
function(chosen config project)
    file(READ "${project}" text)
    if(NOT text MATCHES "autana = '([^']+)'")
        return()
    endif()
    cmake_path(GET project PARENT_PATH base)
    cmake_path(ABSOLUTE_PATH CMAKE_MATCH_1 BASE_DIRECTORY "${base}" NORMALIZE OUTPUT_VARIABLE folder)
    file(WRITE "${config}/autana.json" "{\"added\": [\"${folder}\"], \"projects\": {\"${project}\": \"${folder}\"}}\n")
endfunction()

# Fails unless the settings folder CONFIG keeps FOLDER, empty for the bundled
# autana, as the choice for PROJECT.
function(expect_choice config project folder)
    file(READ "${config}/autana.json" kept)
    cmake_path(NATIVE_PATH project NORMALIZE key)
    if(NOT folder STREQUAL "")
        cmake_path(NATIVE_PATH folder NORMALIZE folder)
    endif()
    string(JSON count LENGTH "${kept}" projects)
    math(EXPR last "${count} - 1")
    foreach(at RANGE ${last})
        string(JSON name MEMBER "${kept}" projects ${at})
        string(JSON value GET "${kept}" projects "${name}")
        cmake_path(NATIVE_PATH name NORMALIZE name)
        if(name STREQUAL key AND value STREQUAL folder)
            return()
        endif()
    endforeach()
    message(FATAL_ERROR "${config}/autana.json does not keep \"${folder}\" for ${project}:\n${kept}")
endfunction()
