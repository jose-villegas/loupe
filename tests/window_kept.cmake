# The window as a person runs it (LOUPE without --ticks), offscreen
# (offscreen.cmake), its settings folder in OUT and ended as by a close: it
# opens as large as the run before left it, at its own size where the place
# remembered is on no screen, and starts from a damaged file. PATH is empty:
# it finds no autana to list boards with.
include("${CMAKE_CURRENT_LIST_DIR}/offscreen.cmake")
draw_offscreen("${OUT}" FALSE)
find_program(TIMEOUT timeout)
if(NOT TIMEOUT)
    message("SKIP: needs timeout")
    return()
endif()
file(REMOVE_RECURSE "${OUT}")
bare_path("${OUT}/bin")
set(state "${OUT}/autana/loupe/state.json")
set(log "${OUT}/autana/loupe/loupe.log")

# Runs it for a few seconds; `size` is then the window's as it remembers it, and `said` its log's lines on the file.
function(run_window)
    execute_process(COMMAND "${TIMEOUT}" --preserve-status -s TERM -k 60 5 "${LOUPE}" RESULT_VARIABLE status
                    OUTPUT_VARIABLE out ERROR_VARIABLE out)
    message("${out}")
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "loupe: exit ${status}")
    endif()
    file(READ "${state}" kept)
    string(JSON width GET "${kept}" kept loupe window area width)
    string(JSON height GET "${kept}" kept loupe window area height)
    file(STRINGS "${log}" said REGEX "state\\.json")
    set(size "${width}x${height}" PARENT_SCOPE)
    set(said "${said}" PARENT_SCOPE)
endfunction()

# Fails unless the window had `wanted` as its size, and its log `lines` lines on the file.
function(expect what wanted lines)
    list(LENGTH said found)
    if(NOT size STREQUAL wanted OR NOT found EQUAL lines)
        message(FATAL_ERROR "${what}: ${size}, wanted ${wanted}; ${found} lines, wanted ${lines}: ${said}")
    endif()
    message("${what}: ${size}")
endfunction()

# The state with the window's area as given, its check as Loupe writes it.
function(remember x width height)
    execute_process(COMMAND "${STORE_TEST}" place "${state}" ${x} ${width} ${height} RESULT_VARIABLE status)
    if(NOT status EQUAL 0)
        message(FATAL_ERROR "store_test place: exit ${status}")
    endif()
endfunction()

run_window()
expect("the first run" 1280x800 1)
remember(10 900 640)
run_window()
expect("a remembered place" 900x640 0)
run_window()
expect("the run after it" 900x640 0)
remember(90000 900 640)
run_window()
expect("a place on no screen" 1280x800 0)
remember(10 900 640)
file(READ "${state}" kept)
string(REPLACE "640" "641" kept "${kept}")
file(WRITE "${state}" "${kept}")
run_window()
expect("a damaged file" 1280x800 1)
