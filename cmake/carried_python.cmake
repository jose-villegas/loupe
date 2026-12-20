# The Python the downloads carry beside the autana they carry, so its tools run
# with none installed: python-<id>.tar.gz in ${autana_packages}, written by
# cmake/carried_python.py from the interpreter and the wheels that
# cmake/carried_python.json pins by URL and SHA-256, fetched on the first build.
# The wheels are at the versions autana's own requirements.txt files pin.
# <id> changes with the pins and with how they are packed, so a Loupe never
# runs another's. cmake/package.cmake installs it; src/tools.cpp runs it.
set(carried_python_version "")
set(carried_python_id "")
file(GLOB carried_before "${autana_packages}/python-*")
if(LOUPE_CARRIED_PYTHON)
    if(NOT CMAKE_SYSTEM_PROCESSOR MATCHES "^(AMD64|x86_64)$")
        message(FATAL_ERROR "cmake/carried_python.json pins no Python for ${CMAKE_SYSTEM_PROCESSOR}: "
                            "configure with -DLOUPE_CARRIED_PYTHON=OFF, and Loupe finds one on PATH")
    endif()
    if(WIN32)
        set(system windows)
    else()
        set(system linux)
    endif()
    set(pins "${CMAKE_CURRENT_LIST_DIR}/carried_python.json")
    set(packer "${CMAKE_CURRENT_LIST_DIR}/carried_python.py")
    set_property(DIRECTORY APPEND PROPERTY CMAKE_CONFIGURE_DEPENDS "${pins}" "${packer}")
    file(READ "${pins}" pinned)
    string(JSON carried_python_version GET "${pinned}" version)
    file(READ "${packer}" packing)
    string(SHA256 carried_python_id "${pinned}${packing}")
    string(SUBSTRING "${carried_python_id}" 0 9 carried_python_id)
    set(archive "${autana_packages}/python-${carried_python_id}.tar.gz")
    list(REMOVE_ITEM carried_before "${archive}")
    add_custom_command(OUTPUT "${archive}"
        COMMAND "${Python3_EXECUTABLE}" "${packer}" "${archive}" "${pins}" "${system}" "${CMAKE_BINARY_DIR}/carried-python"
        DEPENDS "${packer}" "${pins}"
        COMMENT "Packing the Python the downloads carry" VERBATIM)
    add_custom_target(carried_python ALL DEPENDS "${archive}")
    add_dependencies(loupe_core carried_python)
endif()
if(carried_before)
    file(REMOVE ${carried_before})
endif()
set_property(SOURCE src/packages/cache.cpp APPEND PROPERTY COMPILE_DEFINITIONS
             "LOUPE_CARRIED_PYTHON_ID=\"${carried_python_id}\"")
set_property(SOURCE src/tools.cpp APPEND PROPERTY COMPILE_DEFINITIONS
             "LOUPE_CARRIED_PYTHON=\"${carried_python_version}\"")
