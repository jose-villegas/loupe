#include "scratch.hpp"

#include <format>
#include <random>
#include <system_error>

namespace fs = std::filesystem;

namespace loupe {

namespace {

// The system's temporary folder; empty for none.
fs::path
temporary() {
    std::error_code error;
    return fs::temp_directory_path(error);
}

} // namespace

Scratch::Scratch(std::string_view prefix) : Scratch(temporary(), prefix) {
    if (path_.empty() && !error_) {
        (void)fs::temp_directory_path(error_);
    }
}

Scratch::Scratch(const fs::path& parent, std::string_view prefix) {
    const fs::path folder = parent / std::format("{}{:08x}", prefix, std::random_device{}());
    if (!parent.empty() && fs::create_directory(folder, error_)) {
        path_ = folder;
    }
}

Scratch::~Scratch() {
    std::error_code ignored;
    if (!path_.empty() && !kept_) {
        fs::remove_all(path_, ignored);
    }
}

} // namespace loupe
