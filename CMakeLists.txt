cmake_minimum_required(VERSION 3.25...3.31)
# The one version: --version, About, the release's file names and its tag (v0.2.1).
project(loupe VERSION 0.2.1 LANGUAGES C CXX)

set(AUTANA_DIR "${CMAKE_CURRENT_SOURCE_DIR}/third_party/autana" CACHE PATH
    "The autana checkout Loupe builds against; the submodule by default")
if(NOT EXISTS "${AUTANA_DIR}/launcher/tools/render/CMakeLists.txt")
    message(FATAL_ERROR "No autana at ${AUTANA_DIR}: run `git submodule update --init` or pass -DAUTANA_DIR=<path>")
endif()
# The pack tool builds a .scene.toml's pack with autana's build_pack.py. Pinned
# (ON), a source build runs the pinned checkout's on the Python and git found
# here, keeping packs in the build folder; OFF, as the downloads are, loupe
# finds the checkout around the scene, and Python and git on PATH, when it
# runs (src/tools.cpp).
option(LOUPE_PINNED_TOOLS "Run the pinned checkout's pack tool on this build's Python and git; OFF finds them at run time" ON)
# The release's samples: the demo project's ready-made packs (cmake/package.cmake).
option(LOUPE_SAMPLES "Install the three demo scenes' ready-made packs" OFF)
# The downloads' own Python, which the build fetches (cmake/carried_python.cmake).
option(LOUPE_CARRIED_PYTHON "Carry a Python for autana's tools, so none need be installed" OFF)
# loupe-storyboard, which runs a recipe through the real window: Dear ImGui's
# test engine drives it (third_party/CMakeLists.txt). Off, as its licence is not
# the GPL's; the development presets turn it on, the downloads never do.
option(LOUPE_STORYBOARD "Build loupe-storyboard, with Dear ImGui's test engine" OFF)
# The panels' typefaces, Latin Modern Sans and Mono (assets/fonts, GUST Font
# License), built into the binary; off, ImGui's own font draws both roles.
option(LOUPE_LATIN_MODERN "Draw the panels in Latin Modern Sans and Mono; OFF for ImGui's own font" ON)
# Where this build's updates come from (src/version.hpp); the release workflow
# sets it for the downloads, and a local build stays None.
set(LOUPE_CHANNEL None CACHE STRING "The channel this build is for: None, Releases or Main")
set(channels None Releases Main)
set_property(CACHE LOUPE_CHANNEL PROPERTY STRINGS ${channels})
if(NOT LOUPE_CHANNEL IN_LIST channels)
    message(FATAL_ERROR "LOUPE_CHANNEL is ${LOUPE_CHANNEL}, not one of ${channels}")
endif()
file(STRINGS "${AUTANA_DIR}/scripts/lib/python-min-version" python_min LIMIT_COUNT 1)
# Every build writes the autana it carries (cmake/autana_package.cmake) with Python.
find_package(Python3 ${python_min} REQUIRED COMPONENTS Interpreter)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
# Loupe has no modules; the scan adds gcc-only flags clang-tidy refuses.
set(CMAKE_CXX_SCAN_FOR_MODULES OFF)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_C_STANDARD 11)
set(CMAKE_C_EXTENSIONS OFF)
if(MINGW)
    # One file that runs anywhere, not whichever libstdc++ is first on PATH.
    add_link_options(-static)
elseif(CMAKE_CXX_COMPILER_ID STREQUAL "GNU" AND NOT AUTANA_CPP_SANITIZE)
    # GCC's runtime inside too, so a Linux loupe needs only the C library;
    # the sanitizers keep theirs shared.
    add_link_options(-static-libstdc++ -static-libgcc)
endif()

# autana's C++ rules: sanitizers (AUTANA_CPP_SANITIZE) before its subdirectory,
# so they cover its C too; flags and clang-tidy (AUTANA_CPP_CLANG_TIDY) after it,
# on Loupe's own C++. SYSTEM: autana's headers answer to autana's warnings.
include("${AUTANA_DIR}/scripts/cpp/standards.cmake")
autana_cpp_sanitize()
add_subdirectory("${AUTANA_DIR}/launcher/tools/render" autana SYSTEM)
add_subdirectory(third_party)
autana_cpp_checks()

# Everything but the command line. The renderer is loaded at runtime.
# Its usage requirements stay private, and only src/engine/autana.hpp
# includes autana's engine headers (tests/include_gate.cmake). autana's math
# and kinematics packages, below the engine, are public: src/engine/pose.hpp's
# poses cross into the window. The library owns the host and allocation hooks.
add_library(loupe_core OBJECT
    src/board/boards.cpp
    src/editor/camera_path.cpp
    src/editor/tracks.cpp
    src/editor/doc.cpp
    src/editor/file_edit.cpp
    src/editor/placement.cpp
    src/editor/scene_text.cpp
    src/editor/scene_tool.cpp
    src/engine/engine_frame.cpp
    src/engine/frames.cpp
    src/engine/picture_depth.cpp
    src/engine/renderer.cpp
    src/engine/second_view.cpp
    src/engine/path_curve.cpp
    src/git_address.cpp
    src/library.cpp
    src/log/log.cpp
    src/options.cpp
    src/pack.cpp
    src/packages/autanas.cpp
    src/packages/cache.cpp
    src/packages/changes.cpp
    src/packages/fetched.cpp
    src/packages/packages.cpp
    src/packages/remote.cpp
    src/packages/render_build.cpp
    src/failure.cpp
    src/paths.cpp
    src/process.cpp
    src/project/authoring.cpp
    src/project/demo_source.cpp
    src/project/demos.cpp
    src/project/file_ops.cpp
    src/project/import_queue.cpp
    src/project/import_read.cpp
    src/project/project.cpp
    src/project/lighting.cpp
    src/project/mesh_bake.cpp
    src/project/new_import.cpp
    src/project/take_in.cpp
    src/project/toml_file.cpp
    src/project/watcher.cpp
    src/record/live_meter.cpp
    src/record/stream_saver.cpp
    src/scratch.cpp
    src/source/align.cpp
    src/source/fbx_reader.cpp
    src/source/gltf_reader.cpp
    src/source/obj_reader.cpp
    src/source/source_mesh.cpp
    src/source/texels.cpp
    src/source/view_settings.cpp
    src/tools.cpp
    src/update/sha256.cpp
    src/update/update.cpp
    src/version.cpp)
target_include_directories(loupe_core PUBLIC src)
# Read the commits on each build, so they follow Loupe and the submodule.
find_package(Git QUIET)
set(commits "${CMAKE_BINARY_DIR}/generated/commits.inc")
add_custom_target(generated BYPRODUCTS "${commits}"
    COMMAND "${CMAKE_COMMAND}" "-DGIT=${GIT_EXECUTABLE}" "-DSOURCE_DIR=${PROJECT_SOURCE_DIR}"
            "-DAUTANA_DIR=${AUTANA_DIR}" "-DOUT=${commits}" -P "${PROJECT_SOURCE_DIR}/cmake/commits.cmake"
    VERBATIM)
add_dependencies(loupe_core generated)
target_include_directories(loupe_core PRIVATE "${CMAKE_BINARY_DIR}/generated")
set_property(SOURCE src/version.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_VERSION=\"${PROJECT_VERSION}\""
             "LOUPE_CHANNEL=${LOUPE_CHANNEL}")
# Where updates come from: the repository's releases, and the rolling
# pre-release every push to main replaces (build.yml's publish job; tests/CMakeLists.txt checks they agree).
set(LOUPE_REPO jose-villegas/loupe)
set(LOUPE_MAIN_TAG main-build)
set_property(SOURCE src/update/update.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_REPO=\"${LOUPE_REPO}\""
             "LOUPE_MAIN_TAG=\"${LOUPE_MAIN_TAG}\"")
if(WIN32)
    # Every executable that links loupe_core, tests too, runs with UTF-8 as its code page.
    enable_language(RC)
    target_sources(loupe_core PRIVATE src/windows/utf8.rc)
endif()
target_include_directories(loupe_core SYSTEM PRIVATE $<TARGET_PROPERTY:autana_render,INCLUDE_DIRECTORIES>)
target_compile_definitions(loupe_core PRIVATE $<TARGET_PROPERTY:autana_render,COMPILE_DEFINITIONS>)
target_link_libraries(loupe_core PRIVATE hash ${CMAKE_DL_LIBS})
foreach(package math kinematics image)
    if(NOT TARGET ${package})
        message(FATAL_ERROR "autana at ${AUTANA_DIR} has no ${package} package target")
    endif()
endforeach()
target_link_libraries(loupe_core PUBLIC math kinematics)
target_link_libraries(loupe_core PUBLIC nlohmann_json::nlohmann_json mbedtls_sha)
target_link_libraries(loupe_core PRIVATE ufbx fast_obj cgltf stb_image bcdec)
target_link_libraries(loupe_core PRIVATE tomlplusplus image)
# The pinned pack tool's own programs, and where it keeps packs; --compare
# also checks out revisions with git and lays the sides out with autana's
# render_compare.py, and the editor saves through autana's scene_edit.py.
# Only src/tools.cpp runs them, and finds them itself when they are not set here.
if(LOUPE_PINNED_TOOLS)
    find_package(Git REQUIRED)
    set_property(SOURCE src/tools.cpp APPEND PROPERTY COMPILE_DEFINITIONS LOUPE_PINNED_TOOLS=1
                 "LOUPE_AUTANA_DIR=\"${AUTANA_DIR}\"" "LOUPE_PYTHON=\"${Python3_EXECUTABLE}\""
                 "LOUPE_GIT=\"${GIT_EXECUTABLE}\"" "LOUPE_PACK_CACHE=\"${CMAKE_BINARY_DIR}/packs\"")
else()
    set_property(SOURCE src/tools.cpp APPEND PROPERTY COMPILE_DEFINITIONS LOUPE_PINNED_TOOLS=0)
endif()
# The Python the bundled autana asks for, known before its archive is unpacked.
set_property(SOURCE src/tools.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_BUNDLED_PYTHON_MIN=\"${python_min}\"")
# Every pack the pinned autana's firmware carries, which a board's recording
# names, built with Loupe rather than when Record is pressed
# (cmake/firmware_packs.cmake) and installed beside the samples
# (cmake/package.cmake). Built wherever Python is, so a release carries them.
set(firmware_packs "")
if((LOUPE_PINNED_TOOLS OR LOUPE_SAMPLES) AND GIT_EXECUTABLE)
    set(firmware_packs "${CMAKE_BINARY_DIR}/firmware")
    add_custom_target(firmware_packs ALL
        COMMAND "${CMAKE_COMMAND}" "-DGIT=${GIT_EXECUTABLE}" "-DAUTANA_DIR=${AUTANA_DIR}"
                "-DPYTHON=${Python3_EXECUTABLE}" "-DOUT=${firmware_packs}"
                -P "${PROJECT_SOURCE_DIR}/cmake/firmware_packs.cmake"
        VERBATIM)
endif()
set_property(SOURCE src/pack.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_FIRMWARE_BUILT=\"${firmware_packs}\"")
# The autana Loupe carries: the files of the pin its tools read, as one archive
# named for its commit (its build_pack.py --export), which loupe unpacks
# into its package cache (src/packages/cache.cpp) and installs beside the
# samples (cmake/package.cmake). Written on every build, as the pin can move.
include(cmake/autana_package.cmake)
include(cmake/carried_python.cmake)

# A source mesh drawn on a Vulkan device its caller opened: no window, SDL or
# ImGui, which this library's includes do not reach.
add_library(loupe_draw STATIC src/draw/depth_copy.cpp src/draw/gpu_device.cpp src/draw/gpu_memory.cpp src/draw/mesh_drawing.cpp
                              src/draw/path_trace.cpp src/draw/denoise.cpp src/draw/ray_drawing.cpp)
target_link_libraries(loupe_draw PUBLIC loupe_core volk::volk)
# Tracing on the CPU takes ten times as long unoptimized: a minute a sample on Bistro.
if(NOT CMAKE_BUILD_TYPE)
    set_source_files_properties(src/draw/path_trace.cpp src/draw/denoise.cpp PROPERTIES COMPILE_OPTIONS -O2)
endif()

# The window: SDL3, Vulkan through volk, Dear ImGui (third_party/CMakeLists.txt).
# Only runs that write no file open it, so those need no GPU.
add_library(loupe_window OBJECT
    src/window/asset_inspector.cpp
    src/window/console.cpp
    src/window/demo_project.cpp
    src/window/dock_panels.cpp
    src/window/editor.cpp
    src/window/files.cpp
    src/window/flow.cpp
    src/window/fonts.cpp
    src/window/frame_texture.cpp
    src/window/gpu.cpp
    src/window/imports.cpp
    src/window/new_project.cpp
    src/window/mesh_view.cpp
    src/window/name_field.cpp
    src/window/compare_view.cpp
    src/window/progressive.cpp
    src/window/observer.cpp
    src/window/add_autana.cpp
    src/window/arrangement.cpp
    src/window/autana_choice.cpp
    src/window/autana_question.cpp
    src/window/fetched_row.cpp
    src/window/packages_panel.cpp
    src/window/outliner.cpp
    src/window/outliner_menu.cpp
    src/window/panels.cpp
    src/window/expander.cpp
    src/window/list.cpp
    src/window/path_editor.cpp
    src/window/theme.cpp
    src/window/timeline_editor.cpp
    src/window/source_fetch.cpp
    src/window/source_view.cpp
    src/window/camera_view.cpp
    src/window/scene_marks.cpp
    src/window/scene_view.cpp
    src/window/left.cpp
    src/window/shot.cpp
    src/window/store.cpp
    src/window/view_flight.cpp
    src/window/wait_notice.cpp
    src/window/board_link.cpp
    src/window/wide_pipe.cpp
    src/window/window_place.cpp
    src/window/project_menu.cpp
    src/window/project_panel.cpp
    src/window/run_window.cpp)
target_link_libraries(loupe_window PUBLIC loupe_core loupe_draw imgui imguizmo implot icon_font_headers)
# Builds FILE into the binary: generated/INC holds its bytes as "0x..," for an array's braces.
function(loupe_embed file inc)
    set_property(DIRECTORY APPEND PROPERTY CMAKE_CONFIGURE_DEPENDS "${file}")
    file(READ "${file}" bytes HEX)
    string(REGEX REPLACE "(..)" "0x\\1," bytes "${bytes}")
    file(CONFIGURE OUTPUT "${CMAKE_BINARY_DIR}/generated/${inc}" CONTENT "${bytes}\n")
endfunction()
# The window's icon, the app logo, as the bytes of its PNG.
loupe_embed("${CMAKE_CURRENT_SOURCE_DIR}/assets/loupe.png" window/icon_png.inc)
# The panels' faces, with Lucide's icons merged into each (src/window/fonts.cpp).
loupe_embed("${CMAKE_CURRENT_SOURCE_DIR}/assets/fonts/lucide.ttf" window/lucide.inc)
if(LOUPE_LATIN_MODERN)
    loupe_embed("${CMAKE_CURRENT_SOURCE_DIR}/assets/fonts/lmsans10-regular.otf" window/lmsans10_regular.inc)
    loupe_embed("${CMAKE_CURRENT_SOURCE_DIR}/assets/fonts/lmmono10-regular.otf" window/lmmono10_regular.inc)
    set_property(SOURCE src/window/fonts.cpp APPEND PROPERTY COMPILE_DEFINITIONS LOUPE_LATIN_MODERN=1)
else()
    set_property(SOURCE src/window/fonts.cpp APPEND PROPERTY COMPILE_DEFINITIONS LOUPE_LATIN_MODERN=0)
endif()
target_include_directories(loupe_window PRIVATE "${CMAKE_BINARY_DIR}/generated")

# A camera path's frame, and the A | B compare; PNGs through SDL.
add_library(loupe_path OBJECT src/path/path.cpp)
target_link_libraries(loupe_path PUBLIC loupe_core SDL3::SDL3-static)

add_executable(loupe src/main.cpp)
if(TARGET firmware_packs)
    add_dependencies(loupe firmware_packs)
endif()
target_link_libraries(loupe PRIVATE loupe_core loupe_path loupe_window)
# A GUI program on Windows, so no console window opens beside it; started from
# a terminal, it writes there (log::attach_terminal). loupe-storyboard and the
# tests stay console programs.
set_target_properties(loupe PROPERTIES WIN32_EXECUTABLE ON)

# loupe-storyboard: a recipe's loupe.* steps, run on the real window through
# the test engine (src/storyboard/).
if(LOUPE_STORYBOARD)
    add_library(loupe_recipe OBJECT src/storyboard/recipe.cpp src/storyboard/check.cpp)
    target_link_libraries(loupe_recipe PUBLIC nlohmann_json::nlohmann_json math kinematics PRIVATE yaml-cpp::yaml-cpp)
    target_include_directories(loupe_recipe PUBLIC src)
    add_executable(loupe-storyboard src/storyboard/main.cpp src/storyboard/runner.cpp)
    target_link_libraries(loupe-storyboard PRIVATE loupe_core loupe_window loupe_recipe yaml-cpp::yaml-cpp)
endif()

# docs/shots, the docs' pictures of the window, drawn again by the recipes in
# tests/stories/doc_shots offscreen (tests/doc_shots.cmake); the
# doc_shots_current test checks them. The recipes open .scene.toml files.
if(LOUPE_STORYBOARD AND LOUPE_PINNED_TOOLS)
    add_custom_target(doc_shots
                      COMMAND "${CMAKE_COMMAND}" "-DSTORYBOARD=$<TARGET_FILE:loupe-storyboard>"
                              "-DRECIPES=${PROJECT_SOURCE_DIR}/tests/stories/doc_shots"
                              "-DDOCS=${PROJECT_SOURCE_DIR}/docs/shots" "-DOUT=${CMAKE_BINARY_DIR}/doc_shots"
                              "-DSOURCE=${PROJECT_SOURCE_DIR}" "-DAUTANA=${AUTANA_DIR}" "-DPYTHON=${Python3_EXECUTABLE}"
                              "-DREPO=${LOUPE_REPO}" -P "${PROJECT_SOURCE_DIR}/tests/doc_shots.cmake"
                      DEPENDS loupe-storyboard USES_TERMINAL VERBATIM)
endif()

include(cmake/package.cmake)

include(CTest)
if(BUILD_TESTING)
    add_subdirectory(tests)
endif()
