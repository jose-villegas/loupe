# Writes OUT, the commits a build compiles: Loupe's (SOURCE_DIR) as
# LOUPE_COMMIT and autana's (AUTANA_DIR) as LOUPE_AUTANA_COMMIT, from git (GIT),
# each "unknown" without one, and the date and subject of autana's, empty
# without. Run on every build (CMakeLists.txt), and
# rewritten only when a commit changed.
foreach(name IN ITEMS SOURCE_DIR AUTANA_DIR)
    set(${name}_commit unknown)
    if(GIT)
        execute_process(COMMAND "${GIT}" -C "${${name}}" rev-parse --short=9 HEAD OUTPUT_VARIABLE head
                        OUTPUT_STRIP_TRAILING_WHITESPACE RESULT_VARIABLE status ERROR_QUIET)
        if(status EQUAL 0)
            set(${name}_commit "${head}")
        endif()
    endif()
endforeach()
set(dirty nullptr)
if(NOT AUTANA_DIR_commit STREQUAL "unknown")
    execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" status --porcelain --ignore-submodules=none
                    OUTPUT_VARIABLE changes RESULT_VARIABLE status ERROR_QUIET)
    if(status EQUAL 0)
        if(changes STREQUAL "")
            set(dirty false)
        else()
            set(dirty true)
        endif()
    endif()
endif()
foreach(part IN ITEMS date:%cs subject:%s)
    string(REPLACE ":" ";" part "${part}")
    list(GET part 0 name)
    list(GET part 1 format)
    set(${name} "")
    if(GIT)
        execute_process(COMMAND "${GIT}" -C "${AUTANA_DIR}" log -1 --no-show-signature --encoding=UTF-8
                                "--format=${format}"
                        OUTPUT_VARIABLE ${name} OUTPUT_STRIP_TRAILING_WHITESPACE ENCODING UTF8 ERROR_QUIET)
    endif()
endforeach()
# A raw string, as a subject can hold quotes and backslashes.
file(CONFIGURE OUTPUT "${OUT}" CONTENT "#define LOUPE_COMMIT \"@SOURCE_DIR_commit@\"
#define LOUPE_AUTANA_COMMIT \"@AUTANA_DIR_commit@\"
#define LOUPE_AUTANA_DIRTY @dirty@
#define LOUPE_AUTANA_DATE \"@date@\"
#define LOUPE_AUTANA_SUBJECT R\"subject(@subject@)subject\"
" @ONLY)
