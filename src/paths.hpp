// A path as UTF-8 text and back: the spelling of recent.txt, ImGui and SDL;
// the folder a path leads to; text from outside as a person may be shown it; a
// path's tag for a folder named after it, and a folder's; text lowered; a file
// read whole, read by line or written; a folder deleted; and why a file could
// not be read or written, in few words.
#pragma once

#include <cstdint>
#include <filesystem>
#include <string>
#include <string_view>
#include <system_error>
#include <vector>

namespace loupe {

std::string utf8(const std::filesystem::path& path);
// The same with forward slashes on every system, as a list of files spells it.
std::string slashed(const std::filesystem::path& path);
// `text` with each control character written as \\xNN, so a name cannot start a line of its own.
std::string shown(std::string_view text);
std::string shown(const std::filesystem::path& path);
// Whether `path` says where it is alone: absolute, or a Windows share's
// \\server\share, which this toolchain's is_absolute() denies.
bool is_whole(const std::filesystem::path& path);
// `path` absolute and lexically normal, a share's still a share's: libstdc++
// makes \\server\share the folder C:\server\share.
std::filesystem::path absolute_path(const std::filesystem::path& path);
// The folder `path` leads to: absolute, its links followed and, on Windows,
// spelled as the disk spells it; what is not there stays as spelled. It reads
// the disk, which a dead network path holds up.
std::filesystem::path real_path(const std::filesystem::path& path);
// Whether `a` and `b` lead to one folder however spelled; false when either is empty.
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
// The same of a C header in a folder nobody vouched for: a regular file alone,
// and at most its first megabyte, so it cannot hand Loupe an endless one.
std::vector<std::string> header_lines(const std::filesystem::path& file);
// Renames `from` to `to`, again for up to a second while that fails: on
// Windows, renaming what was written moments before now and then fails with
// access denied, and succeeds when tried again. False with `error` set when it cannot.
bool rename_retried(const std::filesystem::path& from, const std::filesystem::path& to, std::error_code& error);
// Deletes `folder` and all in it, tried again for up to a second as above: a
// read-only file too, as Git's objects are, and a link as a link, what it leads
// to left alone. False while anything of it stays.
bool remove_tree(const std::filesystem::path& folder);
// `text` as `file`, its folder made: written beside it, then renamed over it,
// so a reader finds the old file or the new, whole. False when it cannot be
// written, the old file then as it was; `error`, when given, says why.
bool write_text(const std::filesystem::path& file, std::string_view text, std::error_code* error = nullptr);
// `lines` as `file`, each ended by \n, as write_text() writes.
bool write_lines(const std::filesystem::path& file, const std::vector<std::string>& lines,
                 std::error_code* error = nullptr);
// `error` for a person: "the disk is full", "no permission", else the system's own text.
std::string short_reason(const std::error_code& error);
// Why the last call on a file failed, since clear_file_error(): what a stream that failed does not keep.
std::error_code file_error();
void clear_file_error();

} // namespace loupe
