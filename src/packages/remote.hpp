// Git on an address nobody has vouched for: how it is run, what a repository
// elsewhere lists, and what went wrong in a sentence. Git alone decides what
// an address is; it takes https, ssh and this disk's own repositories.
#pragma once

#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <optional>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "git_address.hpp"

namespace loupe::packages {

enum class RefKind : uint8_t { Branch, Tag, Commit };

// What can be fetched of a repository: a branch or tag as it is called there,
// or a commit by its whole hash.
struct Ref {
    RefKind kind = RefKind::Branch;
    std::string name;
    std::string commit; // the one it stands at
};

struct Listing {
    std::vector<Ref> refs;  // the default branch first, the other branches, the tags, then a commit asked for
    size_t chosen = 0;      // the one the address names, else the default branch
    bool by_default = true; // the first is the default branch; false when the repository names none
};

// Git's runs on one address. Its folder is `scratch`, or a -C of the run's
// own. Nothing Git does can ask in a terminal; the credential helper and the
// SSH agent answer for the person, the helper in a window of its own if it must.
struct Remote {
    const GitAddress& address;
    std::filesystem::path scratch;
    std::stop_token stop;
    std::function<void(std::string_view)> observe; // each line Git says, its progress too
    mutable std::optional<std::string> ssh = {};   // the ssh command, asked of the person's settings once

    // What Git said to `args`, its last newlines dropped, and not in Loupe's
    // log for one that reads names or a file; none, with `why` a sentence, when it failed or was stopped.
    std::optional<std::string> run(const std::vector<std::string>& args, std::string* why) const;
    // All Git said in the last run, its errors too.
    std::filesystem::path log() const;
};

// The branches and tags of `remote`; none, with `why` set, when there is no
// such repository, it refuses, or it has nothing by the address's name.
std::optional<Listing> list_refs(const Remote& remote, std::string* why);

// The shortest part of a commit's hash an address can name it by.
inline constexpr size_t LEAST_HASH = 7;
// `commit` as it is shown.
std::string short_hash(const std::string& commit);
// How git_refusal() starts for an address with no repository at it.
inline constexpr std::string_view NO_REPOSITORY = "There is no git repository at";
// `ref` as Git has it in full: refs/heads/NAME, refs/tags/NAME, or a commit's hash.
std::string full_name(const Ref& ref);
// What Git's own words `said` mean for `address`, in a sentence.
std::string git_refusal(const GitAddress& address, std::string_view said);

} // namespace loupe::packages
