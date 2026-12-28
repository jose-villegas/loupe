// Why something was not done, as a person is told it: one text, whose first
// line is short and has the reason, and is all a window shows. The lines after
// it are for its tooltip and the log.
#pragma once

#include <filesystem>
#include <string>
#include <string_view>
#include <system_error>

namespace loupe {

// What failed when a file or folder of Loupe's own could not be written, and when an archive's could not.
inline constexpr const char CANNOT_WRITE[] = "Loupe cannot write";
inline constexpr const char NOT_UNPACKED[] = "Not unpacked";

// "WHAT: REASON", then `at` whole: failure("Not unpacked", error, folder).
std::string failure(std::string_view what, std::string_view reason, const std::filesystem::path& at);
// The same with the system's reason, in short_reason()'s words.
std::string failure(std::string_view what, const std::error_code& error, const std::filesystem::path& at);
// The reason in what a program wrote before it failed: a full disk or no
// permission in short_reason()'s words, else `otherwise`, else the line it
// gives as its error, else its last.
std::string said_reason(std::string_view said, std::string_view otherwise = {});
// The same of what is in `log`; a full disk under it too, which takes no more of what the program says.
std::string logged_reason(const std::filesystem::path& log, std::string_view otherwise = {});
// `why` of `file`: its name after the reason, its path on the next line.
std::string failure_of(const std::filesystem::path& file, std::string why);

// `why`'s first line.
std::string headline(std::string_view why);
// The lines after it, the first few of many; empty for none.
std::string detail(std::string_view why);

} // namespace loupe
