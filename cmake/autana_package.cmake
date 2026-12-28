# The autana Loupe carries, written into ${CMAKE_BINARY_DIR}/carried as
# autana-<commit>.tar.gz by its own build_pack.py --export
# (the files its tools read, which run unpacked with no git), and its demo
# scenes beside it as autana-demos-<commit>.tar.gz, on every build:
# cmake/write_autana_package.cmake names it for the pin's commit as it stands
# then. cmake/package.cmake installs it; src/packages/cache.cpp finds it
# there, or here in a build that was never installed.
if(NOT GIT_EXECUTABLE)
    message(FATAL_ERROR "git is needed to list the files of the autana Loupe carries (${AUTANA_DIR})")
endif()
set(autana_packages "${CMAKE_BINARY_DIR}/carried")
# The libraries autana's mesh importer compiles on its first run (its
# r3d/meshopt.py, r3d/lod/levels.py and fbx/ufbx_scene.py), built here with
# their flags and carried too, so importing a mesh needs no compiler. Outside
# this build's own flags: Python loads them, which a sanitized one would stop.
set(upstream "${AUTANA_DIR}/third_party/upstream")
set(importer "")
set(importer_libraries "")
set(tools "${AUTANA_DIR}/launcher/tools")
if(EXISTS "${upstream}/meshoptimizer/src/meshoptimizer.h" AND EXISTS "${upstream}/meshoptimizer/demo/clusterlod.h"
   AND EXISTS "${upstream}/ufbx/ufbx.c" AND EXISTS "${tools}/r3d/lod/clusterlod.cpp" AND EXISTS "${tools}/fbx/ufbx_glue.c")
    set(importer "${CMAKE_BINARY_DIR}/importer")
    if(WIN32)
        # With no date, nor a base address taken from its path.
        set(importer_flags -static -Wl,--no-insert-timestamp -Wl,--disable-auto-image-base)
    else()
        set(importer_flags -fPIC -static-libgcc)
        set(importer_cxx_flags -static-libstdc++)
    endif()
    # The same sources give the same archive in every build: one of another is unpacked again.
    list(APPEND importer_flags "-ffile-prefix-map=${AUTANA_DIR}=.")
    # Builds FILE, a path under autana without its suffix, from the sources and flags after it with COMPILER.
    function(importer_library file compiler)
        set(library "${importer}/${file}${CMAKE_SHARED_LIBRARY_SUFFIX}")
        cmake_path(GET library PARENT_PATH folder)
        file(MAKE_DIRECTORY "${folder}")
        file(GLOB read CONFIGURE_DEPENDS "${upstream}/meshoptimizer/src/*" "${upstream}/ufbx/ufbx.[ch]")
        set(sources "${ARGN}")
        list(FILTER sources EXCLUDE REGEX "^-")
        add_custom_command(OUTPUT "${library}"
            COMMAND "${compiler}" -O2 -shared -s ${importer_flags} -o "${library}" ${ARGN}
            DEPENDS ${sources} ${read} "${upstream}/meshoptimizer/demo/clusterlod.h"
            COMMENT "Building the mesh importer's ${file}" VERBATIM)
        set(importer_libraries ${importer_libraries} "${library}" PARENT_SCOPE)
    endfunction()
    file(GLOB meshoptimizer CONFIGURE_DEPENDS "${upstream}/meshoptimizer/src/*.cpp")
    if(WIN32)
        set(meshopt_flags "-DMESHOPTIMIZER_API=__declspec(dllexport)")
    endif()
    importer_library(launcher/tools/r3d/.cache/meshopt "${CMAKE_CXX_COMPILER}" ${importer_cxx_flags} ${meshopt_flags}
                     ${meshoptimizer})
    importer_library(launcher/tools/r3d/.cache/clusterlod "${CMAKE_CXX_COMPILER}" ${importer_cxx_flags}
                     "-I${upstream}/meshoptimizer/src" "-I${upstream}/meshoptimizer/demo" ${meshoptimizer}
                     "${tools}/r3d/lod/clusterlod.cpp")
    importer_library(launcher/tools/fbx/.cache/ufbx_glue "${CMAKE_C_COMPILER}" "-I${upstream}/ufbx"
                     "${tools}/fbx/ufbx_glue.c" -lm)
else()
    set(missing "The mesh importer's sources are missing: run `git -C ${AUTANA_DIR} submodule update --init \
third_party/upstream/meshoptimizer third_party/upstream/ufbx`")
    if(LOUPE_SAMPLES)
        message(FATAL_ERROR "${missing}")
    endif()
    message(STATUS "${missing}. This Loupe imports no mesh without them")
endif()
add_custom_target(autana_package ALL
    COMMAND "${CMAKE_COMMAND}" "-DGIT=${GIT_EXECUTABLE}" "-DPYTHON=${Python3_EXECUTABLE}"
            "-DAUTANA_DIR=${AUTANA_DIR}" "-DOUT=${autana_packages}" "-DIMPORTER=${importer}"
            "-DRENDERER=$<TARGET_FILE:autana_render>"
            -P "${PROJECT_SOURCE_DIR}/cmake/write_autana_package.cmake"
    DEPENDS ${importer_libraries}
    VERBATIM)
add_dependencies(loupe_core autana_package)
# A source build unpacks into its own tree, so it never touches the cache of
# an installed Loupe; the downloads use the per-user one (cache_root()).
if(LOUPE_PINNED_TOOLS)
    set(package_cache "${CMAKE_BINARY_DIR}/packages-cache")
else()
    set(package_cache "")
endif()
set_property(SOURCE src/packages/cache.cpp APPEND PROPERTY COMPILE_DEFINITIONS
             "LOUPE_PACKAGES_BUILT=\"${autana_packages}\"" "LOUPE_PACKAGE_CACHE=\"${package_cache}\"")
