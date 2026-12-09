// A child's stdout through a pipe wider than SDL3's own. On Windows SDL makes
// it with CreatePipe's default size, a few KB, so a reader that waits between
// empty reads takes at most that much a wait and the child's writes queue
// behind it. Elsewhere the system's pipe is already wide (64 KB on Linux).
#pragma once

#include <cstddef>
#include <optional>

struct SDL_IOStream;

namespace loupe::window {

// The bytes a wide pipe holds: a board's stream for a second and more.
constexpr size_t WIDE_PIPE_BYTES = size_t{1024} * 1024;

// Its two ends as SDL streams: `write` for SDL_PROP_PROCESS_CREATE_STDOUT_POINTER
// (closed once the child holds its own copy), `read` for the parent, which
// reads it without waiting, as SDL's own pipe: 0 and SDL_IO_STATUS_NOT_READY
// while empty, SDL_IO_STATUS_EOF once every writer has closed.
struct WidePipe {
    SDL_IOStream* read = nullptr;
    SDL_IOStream* write = nullptr;
};

// A pipe holding `bytes`; none where SDL's own is wide enough, or when it
// cannot be made, and the caller then lets SDL make the pipe.
std::optional<WidePipe> wide_pipe(size_t bytes = WIDE_PIPE_BYTES);

} // namespace loupe::window
