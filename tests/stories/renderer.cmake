# Give a fixture checkout a known reader independent of its pack writer.
function(renderer dir)
    set(target "${dir}/launcher/tools/render")
    file(COPY "${AUTANA}/launcher/tools/render/render_library.h" DESTINATION "${target}")
    file(WRITE "${target}/CMakeLists.txt"
        "cmake_minimum_required(VERSION 3.21)\nproject(reader C)\n"
        "add_custom_target(autana_render COMMAND \"${CMAKE_COMMAND}\" -E copy \"${RENDERER}\" .)\n")
endfunction()
