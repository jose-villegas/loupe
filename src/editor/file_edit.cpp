#include "editor/file_edit.hpp"

#include <format>
#include <fstream>
#include <system_error>
#include <utility>

#include "log/log.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe::editor {

bool
write_text(const fs::path& file, const std::string& text, std::string* why) {
    const fs::path temp = fs::path(file) += ".tmp";
    std::error_code error;
    bool written = false;
    {
        std::ofstream out(temp, std::ios::binary | std::ios::trunc);
        out << text;
        out.flush();
        written = out.good();
    }
    if (!written || !rename_retried(temp, file, error)) {
        fs::remove(temp, error);
        *why = std::format("cannot write {}", utf8(file));
        return false;
    }
    return true;
}

// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): before, then after, as every Edit's
SetFileText::SetFileText(fs::path file, std::string before, std::string after)
    : file_(std::move(file)), before_(std::move(before)), after_(std::move(after)), made_(after_) {}

void
SetFileText::apply(Docs& /*docs*/) {
    set(before_, after_);
}

void
SetFileText::undo(Docs& /*docs*/) {
    set(after_, before_);
}

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): from, then to.
SetFileText::saved(const std::string& from, const std::string& to) {
    if (after_ == from) {
        after_ = to;
    }
}

std::unique_ptr<Edit>
SetFileText::take_saves() {
    if (after_ == made_) {
        return nullptr;
    }
    return std::make_unique<SetFileText>(file_, made_, std::exchange(after_, made_));
}

void
SetFileText::moved(const project::Renamed& renamed) {
    file_ = project::moved(file_, renamed);
}

void
// NOLINTNEXTLINE(bugprone-easily-swappable-parameters): from, then to.
SetFileText::set(const std::string& from, const std::string& to) const {
    const std::string held = read_text(file_);
    if (held == to) {
        return;
    }
    if (held != from) {
        log::warn(std::format("{} was changed elsewhere: it is left as it is", utf8(file_)));
        return;
    }
    std::string why;
    if (!write_text(file_, to, &why)) {
        log::error(why);
    }
}

} // namespace loupe::editor
