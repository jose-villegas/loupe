#include "packages/remote.hpp"

#include <algorithm>
#include <array>
#include <charconv>
#include <cstdlib>
#include <format>
#include <system_error>
#include <utility>

#include "log/log.hpp"
#include "paths.hpp"
#include "process.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;

namespace loupe::packages {

namespace {

constexpr std::string_view HEADS = "refs/heads/";
constexpr std::string_view TAGS = "refs/tags/";
constexpr std::string_view HEX = "0123456789abcdef";
// A commit's hash, by SHA-1 and by SHA-256, and as much of one as is shown.
constexpr size_t HASH = 40, LONG_HASH = 64, SHORT_HASH = 9;

std::string
variable(const char* name) {
    const char* value = std::getenv(name); // NOLINT(concurrency-mt-unsafe): Loupe sets none
    return value == nullptr ? "" : value;
}

std::string
base64(std::string_view bytes) {
    constexpr std::string_view DIGITS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    constexpr size_t GROUP = 3;                 // bytes to four digits
    constexpr unsigned BITS = 6, BYTE_BITS = 8; // of a digit, of a byte
    std::string out;
    for (size_t at = 0; at < bytes.size(); at += GROUP) {
        const std::string_view part = bytes.substr(at, GROUP);
        unsigned value = 0;
        for (size_t i = 0; i < GROUP; ++i) {
            value = value << BYTE_BITS | (i < part.size() ? static_cast<unsigned char>(part[i]) : 0U);
        }
        for (size_t digit = 0; digit <= GROUP; ++digit) {
            out += digit <= part.size() ? DIGITS[value >> BITS * (GROUP - digit) & (DIGITS.size() - 1)] : '=';
        }
    }
    return out;
}

// Whether `ssh`, a command or a program, takes OpenSSH's options, as Git tells
// it: PuTTY's do not, and a script that takes none is said to be simple.
bool
takes_options(std::string_view ssh) {
    const std::string variant = lowered(variable("GIT_SSH_VARIANT"));
    return variant.empty() || variant == "auto" ? lowered(ssh).find("plink") == std::string::npos : variant == "ssh";
}

// The ssh Git runs, never asking for a passphrase or whether to accept a key:
// the person's own command or program when they set one; empty to leave GIT_SSH theirs.
std::string
ssh_command(const fs::path& scratch) {
    std::string command = variable("GIT_SSH_COMMAND");
    if (command.empty()) {
        std::string none;
        command = git_in(scratch, {"config", "--get", "core.sshCommand"}, scratch / "ssh.log", &none).value_or("");
    }
    if (const std::string program = variable("GIT_SSH"); command.empty() && !program.empty()) {
        if (!takes_options(program)) {
            return {};
        }
        // A program's path becomes a word of the command, which a shell reads.
        for (const char c : program) {
            command += c == '\'' ? "'\\''" : std::string{c};
        }
        command = "'" + command + "'";
    }
    if (!takes_options(command)) {
        return command;
    }
    return (command.empty() ? "ssh" : command) + " -oBatchMode=yes";
}

Environment
environment(const Remote& remote) {
    Environment set = {
        // http and git:// bring code nobody can tell was not changed on its way; ext:: is a command.
        {"GIT_ALLOW_PROTOCOL", "https:ssh:file"},
        // Loupe has no terminal: a question there would wait for ever, unseen.
        {"GIT_TERMINAL_PROMPT", "0"},
        {"GIT_ASKPASS", ""},
        {"LC_ALL", "C"}, // git_refusal() reads English
        // A repository `scratch` happens to lie in has no say.
        {"GIT_CEILING_DIRECTORIES", utf8(remote.scratch.parent_path())},
    };
    if (!remote.ssh) {
        remote.ssh = ssh_command(remote.scratch);
    }
    if (!remote.ssh->empty()) {
        set["GIT_SSH_COMMAND"] = *remote.ssh;
    }
    if (!remote.address.login.empty()) {
        // Given as a header, Git never knows the password: it cannot say it,
        // nor hand it to the credential helper to keep.
        const std::string had = variable("GIT_CONFIG_COUNT");
        int count = 0;
        (void)std::from_chars(had.data(), had.data() + had.size(), count);
        // The header would go along to any host this one sends Git on to.
        for (const auto& [key, value] : {std::pair<std::string, std::string>{
                                             "extraHeader", "Authorization: Basic " + base64(remote.address.login)},
                                         {"followRedirects", "false"}}) {
            set[std::format("GIT_CONFIG_KEY_{}", count)] = std::format("http.{}.{}", remote.address.url, key);
            set[std::format("GIT_CONFIG_VALUE_{}", count)] = value;
            ++count;
        }
        set["GIT_CONFIG_COUNT"] = std::to_string(count);
    }
    return set;
}

bool
is_hex(std::string_view text) {
    return text.find_first_not_of(HEX) == std::string_view::npos;
}

// `ref` of `listing`: a branch, a tag, or a commit by its hash; none with `why` set.
std::optional<size_t>
named(Listing& listing, const GitAddress& address, std::string* why) {
    const std::string_view ref = address.ref;
    const auto called = [ref](RefKind kind, std::string_view prefix) {
        return [=](const Ref& each) {
            return each.kind == kind && (each.name == ref || std::string(prefix) + each.name == ref);
        };
    };
    auto found = std::ranges::find_if(listing.refs, called(RefKind::Branch, HEADS));
    if (found == listing.refs.end()) {
        found = std::ranges::find_if(listing.refs, called(RefKind::Tag, TAGS));
    }
    if (found != listing.refs.end()) {
        return static_cast<size_t>(found - listing.refs.begin());
    }
    if (ref.size() >= LEAST_HASH && is_hex(ref)) {
        std::string commit;
        if (ref.size() == HASH) {
            commit = ref;
        } else if (const auto at = std::ranges::find_if(
                       listing.refs, [ref](const Ref& each) { return each.commit.starts_with(ref); });
                   at != listing.refs.end()) {
            commit = at->commit;
        } else {
            *why = std::format("Give the whole hash of commit {}: a repository finds no other by a part of it.", ref);
            return std::nullopt;
        }
        listing.refs.push_back({.kind = RefKind::Commit, .name = commit, .commit = commit});
        return listing.refs.size() - 1;
    }
    *why = std::format("{} has no branch or tag \"{}\".", shown(std::string_view(address.url)), shown(ref));
    return std::nullopt;
}

// What `git ls-remote --symref` wrote: "ref: refs/heads/main\tHEAD", then "HASH\tNAME" each.
struct Raw {
    std::string head, head_commit;
    std::vector<Ref> branches, tags;

    void
    read(std::string_view line) {
        constexpr std::string_view SYMREF = "ref: ";
        constexpr std::string_view PEELED = "^{}"; // the commit an annotated tag stands at
        const size_t tab = line.find('\t');
        if (tab == std::string_view::npos) {
            return;
        }
        const std::string_view value = line.substr(0, tab);
        std::string_view name = line.substr(tab + 1);
        if (name == "HEAD") {
            (value.starts_with(SYMREF) ? head : head_commit) =
                value.starts_with(SYMREF) ? value.substr(SYMREF.size()) : value;
        } else if (value.empty() || !is_hex(value)) {
            return;
        } else if (name.starts_with(HEADS)) {
            branches.push_back({.kind = RefKind::Branch,
                                .name = std::string(name.substr(HEADS.size())),
                                .commit = std::string(value)});
        } else if (name.starts_with(TAGS)) {
            const bool peeled = name.ends_with(PEELED);
            name = name.substr(TAGS.size(), name.size() - TAGS.size() - (peeled ? PEELED.size() : 0));
            const auto same = std::ranges::find(tags, name, &Ref::name);
            if (same == tags.end()) {
                tags.push_back({.kind = RefKind::Tag, .name = std::string(name), .commit = std::string(value)});
            } else if (peeled) {
                same->commit = value;
            }
        }
    }
};

template <typename Take>
void
each_line(std::string_view text, Take take) {
    while (!text.empty()) {
        const size_t end = std::min(text.find_first_of("\r\n"), text.size());
        take(text.substr(0, end));
        text.remove_prefix(std::min(end + 1, text.size()));
    }
}

// The first line of `said` in which Git gives a reason.
std::string
reason(std::string_view said) {
    std::string first;
    each_line(said, [&first](std::string_view line) {
        for (const std::string_view start : {"fatal: ", "error: ", "ERROR: "}) {
            if (first.empty() && line.starts_with(start)) {
                first = line.substr(start.size());
            }
        }
    });
    return first;
}

} // namespace

fs::path
Remote::log() const {
    return scratch / "remote.log";
}

std::optional<std::string>
Remote::run(const std::vector<std::string>& args, std::string* why) const {
    if (const std::string missing = missing_git(); !missing.empty()) {
        *why = "Fetching an autana needs " + missing + ".";
        return std::nullopt;
    }
    std::error_code error;
    fs::create_directories(scratch, error);
    fs::remove(log(), error);
    std::vector<std::string> line = {"-C", utf8(scratch)};
    line.insert(line.end(), args.begin(), args.end());
    std::string failed;
    const bool data =
        std::ranges::any_of(args, [](std::string_view arg) { return arg == "ls-remote" || arg == "cat-file"; });
    std::optional<std::string> said = git(
        line, log(), &failed, stop, environment(*this),
        [this, data](std::string_view text) {
            if (observe) {
                observe(text);
            }
            return data;
        },
        Lifetime::WithLoupe);
    if (stop.stop_requested()) {
        *why = "Stopped.";
        return std::nullopt;
    }
    if (!said) {
        const std::string text = read_text(log());
        if (data) {
            each_line(text, loupe::log::error);
        }
        *why = git_refusal(address, text);
    }
    return said;
}

std::optional<Listing>
list_refs(const Remote& remote, std::string* why) {
    if (remote.address.url.starts_with('-')) {
        *why = "An address cannot start with -.";
        return std::nullopt;
    }
    if (!remote.address.refused.empty()) {
        *why = remote.address.refused;
        return std::nullopt;
    }
    const auto said = remote.run({"ls-remote", "--symref", "--sort=-version:refname", "--", remote.address.url, "HEAD",
                                  std::string(HEADS) + "*", std::string(TAGS) + "*"},
                                 why);
    if (!said) {
        return std::nullopt;
    }
    Raw raw;
    each_line(*said, [&raw](std::string_view line) { raw.read(line); });
    if (raw.branches.empty() && raw.tags.empty()) {
        *why = std::format("{} is empty: it has no branch and no tag.", shown(std::string_view(remote.address.url)));
        return std::nullopt;
    }
    if ((raw.branches.empty() ? raw.tags : raw.branches).front().commit.size() == LONG_HASH) {
        *why = std::format("{} names its commits by SHA-256, which Loupe cannot fetch yet.",
                           shown(std::string_view(remote.address.url)));
        return std::nullopt;
    }
    std::ranges::sort(raw.branches, {}, &Ref::name);
    auto head =
        std::ranges::find_if(raw.branches, [&](const Ref& each) { return std::string(HEADS) + each.name == raw.head; });
    if (head == raw.branches.end() && !raw.head_commit.empty()) {
        head = std::ranges::find(raw.branches, raw.head_commit, &Ref::commit);
    }
    Listing listing;
    listing.by_default = head != raw.branches.end();
    if (listing.by_default) {
        std::rotate(raw.branches.begin(), head, head + 1);
    }
    listing.refs = std::move(raw.branches);
    listing.refs.insert(listing.refs.end(), raw.tags.begin(), raw.tags.end());
    if (!remote.address.ref.empty()) {
        const auto at = named(listing, remote.address, why);
        if (!at) {
            return std::nullopt;
        }
        listing.chosen = *at;
    }
    return listing;
}

std::string
short_hash(const std::string& commit) {
    return commit.substr(0, SHORT_HASH);
}

std::string
full_name(const Ref& ref) {
    return ref.kind == RefKind::Branch ? std::string(HEADS) + ref.name
           : ref.kind == RefKind::Tag  ? std::string(TAGS) + ref.name
                                       : ref.name;
}

std::string
git_refusal(const GitAddress& address, std::string_view said) {
    const std::string at = shown(std::string_view(address.url));
    const std::string host = host_of(address).empty() ? at : shown(std::string_view(host_of(address)));
    const auto says = [said](std::initializer_list<std::string_view> any) {
        return std::ranges::any_of(any, [said](std::string_view each) { return said.find(each) != said.npos; });
    };
    if (constexpr std::string_view TRANSPORT = "transport '"; says({"' not allowed"}) && says({TRANSPORT})) {
        const std::string_view name = said.substr(said.find(TRANSPORT) + TRANSPORT.size());
        return std::format("Loupe fetches over https, over ssh and from this disk, not {}.",
                           shown(name.substr(0, name.find('\''))));
    }
    if (says({"Host key verification failed"})) {
        return std::format("SSH does not know {} yet: connect to it once in a terminal and accept its key.", host);
    }
    if (says({"Could not resolve", "Failed to connect", "Could not connect", "connect to host", "timed out",
              "Network is unreachable"})) {
        return std::format("Nothing answers at {}: check the address, and that this computer is online.", host);
    }
    if (says({"returned error: 30"})) {
        return std::format("{} sends Git on to another address, where Loupe does not take your password: give that "
                           "address.",
                           at);
    }
    if (says({"couldn't find remote ref", "not our ref"})) {
        return std::format("What was asked for is not there any more at {}.", at);
    }
    if (says({"Permission denied", "Authentication failed", "could not read Username", "could not read Password",
              "returned error: 401", "returned error: 403"})) {
        return std::format("{} did not let Loupe in, or is not there: sign in to it with Git first, or give your SSH "
                           "agent the key.",
                           at);
    }
    if (says({"does not appear to be a git repository", "Repository not found", "' not found"})) {
        return std::format("{} {}, or none open to you.", NO_REPOSITORY, at);
    }
    const std::string first = reason(said);
    return first.empty() ? std::format("Git could not read {}; the Console has what it said.", at)
                         : std::format("Git could not read {}: {}", at, shown(std::string_view(first)));
}

} // namespace loupe::packages
