# What `cpack` puts in a download. Windows: a portable zip, loupe.exe beside
# scenes/, packages/ (the autana, the demo scenes and the Python it carries) and LICENSE,
# and the same files in an installer (NSIS) that adds shortcuts and opens .apak
# files in Loupe. Linux: a tarball in the prefix layout, bin/loupe and share/
# with its samples, packages, .desktop file and icon, to copy into ~/.local or
# /usr/local or run where it lands. LOUPE_SAMPLES adds every Loupe demo
# scene's pack.
# A Main build's files are named main in place of the version, so the rolling
# release's links stay the same from one push to the next.

set(CPACK_PACKAGE_VENDOR "jose-villegas")
if(WIN32)
    set(bin_dir .)
    set(scenes_dir scenes)
    set(firmware_dir firmware)
    set(packages_dir packages)
    set(doc_dir .)
    # loupe.exe's icon, for Explorer, its shortcuts and its .apak files.
    target_sources(loupe PRIVATE assets/loupe.rc)
    set(CPACK_GENERATOR ZIP NSIS)
    set(CPACK_SYSTEM_NAME windows)
    # The downloads' name endings (cpack_generator.cmake), which an update looks for.
    set(CPACK_LOUPE_PORTABLE windows-portable)
    set(CPACK_LOUPE_SETUP windows-setup)
    set_property(SOURCE src/update/update.cpp APPEND PROPERTY COMPILE_DEFINITIONS
                 "LOUPE_PORTABLE_SUFFIX=\"-${CPACK_LOUPE_PORTABLE}.zip\""
                 "LOUPE_SETUP_SUFFIX=\"-${CPACK_LOUPE_SETUP}.exe\"")
    set(CPACK_PROJECT_CONFIG_FILE "${CMAKE_CURRENT_LIST_DIR}/cpack_generator.cmake")
    # One key and one folder for every version, so a new one replaces the old.
    set(CPACK_PACKAGE_INSTALL_DIRECTORY Loupe)
    set(CPACK_PACKAGE_INSTALL_REGISTRY_KEY Loupe)
    # CPack's .onInit would run the previous (possibly unguarded) uninstaller
    # before the destination is known. preinstall.nsh runs it after both checks.
    set(CPACK_NSIS_ENABLE_UNINSTALL_BEFORE_INSTALL OFF)
    # Beside loupe.exe in an installed copy only: how a build knows it was installed.
    set(CPACK_NSIS_UNINSTALL_NAME Uninstall)
    set_property(SOURCE src/version.cpp APPEND PROPERTY COMPILE_DEFINITIONS
                 "LOUPE_UNINSTALLER=\"${CPACK_NSIS_UNINSTALL_NAME}.exe\"")
    set(CPACK_NSIS_INSTALL_ROOT "$PROGRAMFILES64")
    set(CPACK_NSIS_PACKAGE_NAME Loupe)
    set(CPACK_NSIS_DISPLAY_NAME Loupe)
    set(CPACK_NSIS_URL_INFO_ABOUT "https://github.com/${LOUPE_REPO}")
    set(CPACK_NSIS_MUI_ICON "${CMAKE_CURRENT_SOURCE_DIR}/assets/loupe.ico")
    set(CPACK_NSIS_MUI_UNIICON "${CMAKE_CURRENT_SOURCE_DIR}/assets/loupe.ico")
    set(CPACK_NSIS_INSTALLED_ICON_NAME loupe.exe)
    set(CPACK_NSIS_MANIFEST_DPI_AWARE ON)
    set(CPACK_RESOURCE_FILE_LICENSE "${CMAKE_CURRENT_SOURCE_DIR}/LICENSE")
    # The Start menu entry; loupe.exe sits at the install root, not in bin/.
    set(CPACK_PACKAGE_EXECUTABLES loupe Loupe)
    set(CPACK_NSIS_EXECUTABLES_DIRECTORY .)
    # The shortcuts and the .apak association; NSIS wants backslashes.
    foreach(step guard preinstall install uninstall)
        set(${step}_nsh "${CMAKE_CURRENT_LIST_DIR}/nsis/${step}.nsh")
        cmake_path(NATIVE_PATH ${step}_nsh ${step}_nsh)
    endforeach()
    # install.nsh reads the setup's options with FileFunc's GetOptions.
    set(CPACK_NSIS_DEFINES "!include FileFunc.nsh\n!include \"${guard_nsh}\"")
    set(CPACK_NSIS_EXTRA_PREINSTALL_COMMANDS "!include \"${preinstall_nsh}\"")
    set(CPACK_NSIS_EXTRA_INSTALL_COMMANDS "!include \"${install_nsh}\"")
    set(CPACK_NSIS_EXTRA_UNINSTALL_COMMANDS "!include \"${uninstall_nsh}\"")
    # CPack removes Software\<vendor>\Loupe after the commands above, and
    # never the vendor's key; this hook runs after it.
    set(CPACK_NSIS_DELETE_ICONS_EXTRA "DeleteRegKey /ifempty SHCTX \"Software\\${CPACK_PACKAGE_VENDOR}\"")
else()
    include(GNUInstallDirs)
    set(bin_dir "${CMAKE_INSTALL_BINDIR}")
    set(scenes_dir "${CMAKE_INSTALL_DATADIR}/loupe/scenes")
    set(firmware_dir "${CMAKE_INSTALL_DATADIR}/loupe/firmware")
    set(packages_dir "${CMAKE_INSTALL_DATADIR}/loupe/packages")
    set(doc_dir "${CMAKE_INSTALL_DOCDIR}")
    install(FILES assets/loupe.desktop DESTINATION "${CMAKE_INSTALL_DATADIR}/applications")
    install(FILES assets/loupe.png DESTINATION "${CMAKE_INSTALL_DATADIR}/icons/hicolor/256x256/apps")
    set(CPACK_GENERATOR TGZ)
    set(CPACK_SYSTEM_NAME "linux-${CMAKE_SYSTEM_PROCESSOR}")
    set_property(SOURCE src/update/update.cpp APPEND PROPERTY COMPILE_DEFINITIONS
                 "LOUPE_PORTABLE_SUFFIX=\"-${CPACK_SYSTEM_NAME}.tar.gz\"")
endif()
install(TARGETS loupe RUNTIME DESTINATION "${bin_dir}")
install(FILES LICENSE DESTINATION "${doc_dir}")
# The panels' typefaces, when built in, ship with their licence.
if(LOUPE_LATIN_MODERN)
    install(FILES assets/fonts/GUST-FONT-LICENSE.txt DESTINATION "${doc_dir}")
endif()
# The source readers' licences ask to travel with the program (third_party/CMakeLists.txt).
foreach(library ufbx fast_obj cgltf stb bcdec)
    string(TOUPPER "${library}" named)
    install(FILES "third_party/${library}/LICENSE" DESTINATION "${doc_dir}" RENAME "${named}-LICENSE.txt")
endforeach()
# The mesh importer's libraries hold meshoptimizer (cmake/autana_package.cmake).
if(importer_libraries)
    install(FILES "${upstream}/meshoptimizer/LICENSE.md" DESTINATION "${doc_dir}" RENAME MESHOPTIMIZER-LICENSE.txt)
endif()
# loupe finds the samples where this installs them (samples_dir(), src/library.hpp).
file(RELATIVE_PATH samples_from_exe "/prefix/${bin_dir}" "/prefix/${scenes_dir}")
# A live board's stream finds the firmware's packs where this installs them, stamped with their commit.
file(RELATIVE_PATH firmware_from_exe "/prefix/${bin_dir}" "/prefix/${firmware_dir}")
set_property(SOURCE src/library.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_SAMPLES_DIR=\"${samples_from_exe}\""
             "LOUPE_FIRMWARE_DIR=\"${firmware_from_exe}\"")
# The autana loupe carries (cmake/autana_package.cmake), and the Python its tools run on, found where this installs them.
file(RELATIVE_PATH packages_from_exe "/prefix/${bin_dir}" "/prefix/${packages_dir}")
set_property(SOURCE src/packages/cache.cpp APPEND PROPERTY COMPILE_DEFINITIONS
             "LOUPE_PACKAGES_DIR=\"${packages_from_exe}\"")
install(DIRECTORY "${autana_packages}/" DESTINATION "${packages_dir}" FILES_MATCHING PATTERN "autana-*" PATTERN "python-*")
if(firmware_packs)
    # Board recordings may name any firmware asset. These stay separate
    # from the three scenes in the editable project and sample directory.
    install(DIRECTORY "${firmware_packs}/" DESTINATION "${firmware_dir}" FILES_MATCHING PATTERN "*.apak" PATTERN built-for)
    # The atrium's locked renderer includes its scene id. Keep the two sponza.apak
    # files in separate folders, just as their editable scenes are.
    set(walk "${CMAKE_BINARY_DIR}/scenes/capybara_sponza")
    add_custom_target(walk_pack ALL
        COMMAND "${CMAKE_COMMAND}" "-DAUTANA=${AUTANA_DIR}" "-DPYTHON=${Python3_EXECUTABLE}"
                "-DCARRIED=${autana_packages}" "-DOUT=${walk}" -P "${PROJECT_SOURCE_DIR}/cmake/walk_pack.cmake"
        VERBATIM)
    add_dependencies(walk_pack autana_package)
    add_dependencies(loupe walk_pack)
    if(TARGET loupe-storyboard)
        add_dependencies(loupe-storyboard walk_pack)
    endif()
    # Pinned builds can use firmware packs for the other two scenes.
    install(FILES "${walk}/sponza.apak" "${CMAKE_CURRENT_SOURCE_DIR}/demos/capybara_sponza/copyright.txt"
            DESTINATION "${scenes_dir}/capybara_sponza")
    if(LOUPE_SAMPLES)
        install(FILES "${firmware_packs}/bistro.apak" "${firmware_packs}/sponza.apak" DESTINATION "${scenes_dir}")
    endif()
endif()

set(CPACK_PACKAGE_DESCRIPTION_SUMMARY "A frame debugger for the autana engine")
set(CPACK_STRIP_FILES ON)
# Writes the values above into CPackConfig.cmake as they are: the
# backslashes and quotes of the NSIS lines survive.
set(CPACK_VERBATIM_VARIABLES ON)
# loupe-<version>-<system name>; cpack_generator.cmake names the Windows ones.
if(LOUPE_CHANNEL STREQUAL "Main")
    set(CPACK_LOUPE_FILE_VERSION main)
else()
    set(CPACK_LOUPE_FILE_VERSION "${PROJECT_VERSION}")
endif()
set(CPACK_PACKAGE_FILE_NAME "loupe-${CPACK_LOUPE_FILE_VERSION}-${CPACK_SYSTEM_NAME}")
include(CPack)
