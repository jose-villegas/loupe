# Writes OUT, the format versions the autana at AUTANA_DIR reads: each
# `#define NAME_VERSION N` in a header under its launcher/main, as a
# {"NAME_VERSION", N} row. src/tools.cpp holds a checkout's own against these
# before its build_pack.py writes a pack, reading the checkout's headers the
# same way. NAME_AT_VERSION is where a version sits in an entry, not a
# version. Run on every build (CMakeLists.txt), and rewritten only when a row
# changed.
file(GLOB_RECURSE headers "${AUTANA_DIR}/launcher/main/*.h")
set(rows "")
foreach(header IN LISTS headers)
    file(STRINGS "${header}" defines REGEX "^#define[ \t]+[A-Z0-9_]+_VERSION[ \t]+[0-9]+U?([ \t]|$)")
    foreach(define IN LISTS defines)
        string(REGEX MATCH "^#define[ \t]+([A-Z0-9_]+_VERSION)[ \t]+([0-9]+)" define "${define}")
        set(name "${CMAKE_MATCH_1}")
        set(version "${CMAKE_MATCH_2}")
        if(NOT name MATCHES "_AT_VERSION$")
            list(APPEND rows "{\"${name}\", ${version}},")
        endif()
    endforeach()
endforeach()
if(NOT rows)
    message(FATAL_ERROR "no #define NAME_VERSION N in a header under ${AUTANA_DIR}/launcher/main")
endif()
list(SORT rows)
list(JOIN rows "\n" text)
file(CONFIGURE OUTPUT "${OUT}" CONTENT "${text}\n" @ONLY)
