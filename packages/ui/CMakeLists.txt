# Shared ImGui controls, style and fonts.
add_library(ui STATIC
    src/draw_failure.cpp
    src/expander.cpp
    src/filter_box.cpp
    src/flow.cpp
    src/fonts.cpp
    src/list.cpp
    src/message.cpp
    src/name_field.cpp
    src/spinner.cpp
    src/theme.cpp
    src/wait_notice.cpp)
target_include_directories(ui PUBLIC include PRIVATE "${CMAKE_CURRENT_BINARY_DIR}/generated")
target_link_libraries(ui PUBLIC imgui imguizmo implot icon_font_headers)

loupe_embed("${PROJECT_SOURCE_DIR}/assets/fonts/lucide.ttf" generated/ui/lucide.inc)
if(LOUPE_LATIN_MODERN)
    loupe_embed("${PROJECT_SOURCE_DIR}/assets/fonts/lmsans10-regular.otf" generated/ui/lmsans10_regular.inc)
    loupe_embed("${PROJECT_SOURCE_DIR}/assets/fonts/lmmono10-regular.otf" generated/ui/lmmono10_regular.inc)
endif()
set_property(SOURCE src/fonts.cpp APPEND PROPERTY COMPILE_DEFINITIONS "LOUPE_LATIN_MODERN=$<BOOL:${LOUPE_LATIN_MODERN}>")

if(BUILD_TESTING)
    add_executable(icons_test tests/icons_test.cpp)
    target_link_libraries(icons_test PRIVATE ui)
    target_include_directories(icons_test PRIVATE "${PROJECT_SOURCE_DIR}/tests")
    add_test(NAME icons COMMAND icons_test "${PROJECT_SOURCE_DIR}/third_party/IconFontCppHeaders/IconsLucide.h")
    add_executable(message_test tests/message_test.cpp)
    target_link_libraries(message_test PRIVATE ui)
    target_include_directories(message_test PRIVATE "${PROJECT_SOURCE_DIR}/tests")
    add_test(NAME message_mark COMMAND message_test)
endif()
