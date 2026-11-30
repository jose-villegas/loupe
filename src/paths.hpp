// A path as UTF-8 text and back: the spelling of recent.txt, ImGui and SDL;
// a path's tag for a folder named after it; text lowered; and a file read
// whole, read by line or written by line.
#pragma once

#include <cstdint>
#include <filesystem>
#include <string>
#include <string_view>
#include <vector>

namespace loupe {

std::string utf8(const std::filesystem::path& path);
// `text`'s 64-bit FNV-1a (autana's name_hash64) as 16 hex digits: one folder per path, wherever two share a name.
std::string path_tag(std::string_view text);
// `text` with its ASCII letters lowered.
std::string lowered(std::string_view text);
std::filesystem::path from_utf8(std::string_view text);
// The whole of `file` as bytes; empty when it cannot be read.
std::string read_text(const std::filesystem::path& file);
// `file`'s lines without their line ends, \n or \r\n; none when it cannot be read.
std::vector<std::string> read_lines(const std::filesystem::path& file);
// `lines` as `file`, each ended by \n, its folder made: written beside it,
// then renamed over it, so a reader finds the old file or the new, whole.
// False when it cannot be written.
bool write_lines(const std::filesystem::path& file, const std::vector<std::string>& lines);

} // namespace loupe
