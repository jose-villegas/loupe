// A path as UTF-8 text and back: the spelling of recent.txt, ImGui and SDL;
// a path's tag for a folder named after it, and a folder's; text lowered; and a file read
// whole, read by line or written by line.
#pragma once

#include <cstdint>
#include <filesystem>
#include <string>
#include <string_view>
#include <system_error>
#include <vector>

namespace loupe {

std::string utf8(const std::filesystem::path& path);
// Whether `a` and `b` name one folder however spelled; false when either is empty.
bool same_folder(const std::filesystem::path& a, const std::filesystem::path& b);
// `text`'s 64-bit FNV-1a (autana's name_hash64) as 16 hex digits: one folder per path, wherever two share a name.
std::string path_tag(std::string_view text);
// Whether `name` is a path_tag: 16 hex digits.
bool is_path_tag(std::string_view name);
// `text` with its ASCII letters lowered.
std::string lowered(std::string_view text);
// `file` as its file system tells it from others: lexically normal and, on
// Windows, lowered, as its files differ by their letters, not their case.
std::string told_apart(const std::filesystem::path& file);
// `folder`'s path_tag: absolute, lexically normal and, on Windows, lowered, so
// one folder has one tag however it was spelled.
std::string folder_tag(const std::filesystem::path& folder);
std::filesystem::path from_utf8(std::string_view text);
// The whole of `file` as bytes; empty when it cannot be read.
std::string read_text(const std::filesystem::path& file);
// `file`'s size and the time it was last written, as finely as its system
// keeps it, in a text that changes with either, as when an older file is copied
// over a newer; "none" when it cannot be read.
std::string file_stamp(const std::filesystem::path& file);
// `file`'s lines without their line ends, \n or \r\n; none when it cannot be read.
std::vector<std::string> read_lines(const std::filesystem::path& file);
// Renames `from` to `to`, again for up to a second while that fails: on
// Windows, renaming what was written moments before now and then fails with
// access denied, and succeeds when tried again. False with `error` set when it cannot.
bool rename_retried(const std::filesystem::path& from, const std::filesystem::path& to, std::error_code& error);
// `lines` as `file`, each ended by \n, its folder made: written beside it,
// then renamed over it, so a reader finds the old file or the new, whole.
// False when it cannot be written.
bool write_lines(const std::filesystem::path& file, const std::vector<std::string>& lines);

} // namespace loupe
