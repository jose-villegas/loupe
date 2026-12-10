#include "window/wide_pipe.hpp"

#include <SDL3/SDL.h>

#if defined(_WIN32)
#include <windows.h>
#endif

namespace loupe::window {

#if defined(_WIN32)

namespace {

HANDLE
handle_of(void* userdata) { return static_cast<HANDLE>(userdata); }

bool
close_handle(void* userdata) {
    return CloseHandle(handle_of(userdata)) != 0;
}

// A read of the parent's end, which never waits (PIPE_NOWAIT): an empty
// pipe is NOT_READY, one every writer has closed is EOF.
size_t
read_end(void* userdata, void* bytes, size_t size, SDL_IOStatus* status) {
    DWORD got = 0;
    const DWORD want = size > MAXDWORD ? MAXDWORD : static_cast<DWORD>(size);
    if (ReadFile(handle_of(userdata), bytes, want, &got, nullptr) != 0) {
        return got;
    }
    const DWORD error = GetLastError();
    *status = error == ERROR_NO_DATA       ? SDL_IO_STATUS_NOT_READY
              : error == ERROR_BROKEN_PIPE ? SDL_IO_STATUS_EOF
                                           : SDL_IO_STATUS_ERROR;
    return 0;
}

// `handle` as an SDL stream that closes it, reading it when `read`; with
// the handle in its properties, as SDL's process redirection reads it.
SDL_IOStream*
stream_of(HANDLE handle, bool read) {
    SDL_IOStreamInterface calls;
    SDL_INIT_INTERFACE(&calls);
    calls.close = close_handle;
    if (read) {
        calls.read = read_end;
    }
    SDL_IOStream* stream = SDL_OpenIO(&calls, handle);
    if (stream == nullptr) {
        CloseHandle(handle);
        return nullptr;
    }
    SDL_SetPointerProperty(SDL_GetIOProperties(stream), SDL_PROP_IOSTREAM_WINDOWS_HANDLE_POINTER, handle);
    return stream;
}

} // namespace

std::optional<WidePipe>
wide_pipe(size_t bytes) {
    HANDLE read = INVALID_HANDLE_VALUE;
    HANDLE write = INVALID_HANDLE_VALUE;
    const DWORD size = bytes > MAXDWORD ? MAXDWORD : static_cast<DWORD>(bytes);
    // Neither end inherited: SDL hands the child its own copy of the write end.
    if (CreatePipe(&read, &write, nullptr, size) == 0) {
        return std::nullopt;
    }
    DWORD no_wait = PIPE_NOWAIT;
    if (SetNamedPipeHandleState(read, &no_wait, nullptr, nullptr) == 0) {
        CloseHandle(read);
        CloseHandle(write);
        return std::nullopt;
    }
    WidePipe pipe{.read = stream_of(read, true), .write = stream_of(write, false)};
    if (pipe.read == nullptr || pipe.write == nullptr) {
        SDL_CloseIO(pipe.read);
        SDL_CloseIO(pipe.write);
        return std::nullopt;
    }
    return pipe;
}

#else

std::optional<WidePipe>
wide_pipe(size_t) {
    return std::nullopt;
}

#endif

} // namespace loupe::window
