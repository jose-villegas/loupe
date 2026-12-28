// A git address as a person types it or a project's file has it: what Git is
// given, the branch, tag or commit written after it with #, and a password in
// it kept apart, so that no log, file or window ever has it.
#pragma once

#include <string>
#include <string_view>

namespace loupe {

struct GitAddress {
    std::string url;   // as Git takes it, with no password in it
    std::string ref;   // what followed #; empty for the default branch
    std::string login; // the NAME:PASSWORD an https address held: for Git's own use, never written or shown
    // Why Git is not asked: what may be a password is where none belongs, and is left out of `url`. Empty for none.
    std::string refused = {};

    bool operator==(const GitAddress&) const = default;
};

// Whether `text` is an address as Git reads one, SCHEME://, HOST:PATH or
// HELPER::, and no path; the letter of a Windows drive is no host.
bool is_git_address(std::string_view text);
// `text`, an address or the path of a repository, in its parts. An https
// address loses its name too, which can be a token: Git's credential helper
// knows who asks. One with an @ past its host, where a / in a password puts it,
// or with a ? is refused; a file:// address and a path can have both.
GitAddress read_address(std::string_view text);
// `address` as a person may be shown it: URL, or URL#REF.
std::string shown(const GitAddress& address);
// The machine `address` is on; empty for a path or a file:// address.
std::string host_of(const GitAddress& address);
// Whether both name one repository, with or without a closing / or .git.
bool same_repository(const GitAddress& a, const GitAddress& b);

} // namespace loupe
