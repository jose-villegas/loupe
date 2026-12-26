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
add_custom_target(autana_package ALL
    COMMAND "${CMAKE_COMMAND}" "-DGIT=${GIT_EXECUTABLE}" "-DPYTHON=${Python3_EXECUTABLE}"
            "-DAUTANA_DIR=${AUTANA_DIR}" "-DOUT=${autana_packages}"
            "-DRENDERER=$<TARGET_FILE:autana_render>"
            -P "${PROJECT_SOURCE_DIR}/cmake/write_autana_package.cmake"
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
