#include "git_address.hpp"

#include <charconv>
#include <optional>
#include <utility>

#include "paths.hpp"

namespace loupe {

namespace {

constexpr std::string_view SCHEME_END = "://";
constexpr std::string_view REPOSITORY_SUFFIX = ".git";

// Where the part between a SCHEME:// address's slashes starts, NAME:PASSWORD@HOST:PORT, and where it ends.
struct Authority {
    size_t first = 0, last = 0;
};

std::optional<Authority>
authority_of(std::string_view text) {
    const size_t at = text.find(SCHEME_END);
    if (at == std::string_view::npos || at != text.find(':')) {
        return std::nullopt;
    }
    const size_t first = at + SCHEME_END.size();
    return Authority{.first = first, .last = std::min(text.find('/', first), text.size())};
}

// Takes out of `address`, not split at its # yet, whose host starts at `host`, what may be a password.
void
refuse_secrets(GitAddress& address, size_t host) {
    std::string& url = address.url;
    if (!is_git_address(url) || lowered(url).starts_with("file://")) {
        return;
    }
    // HOST:PATH has its account before the colon.
    const size_t past = authority_of(url) ? host : url.find(':');
    if (const size_t at = url.rfind('@'); at != std::string::npos && at > past) {
        url.replace(host, at - host, "...");
        address.refused = "An @ after the host can be the end of a password. In a password, write / as %2F and @ as "
                          "%40; to fetch a branch or tag with an @ in it, leave it out and pick it from the list.";
    }
    if (const size_t query = url.find('?'); query != std::string::npos) {
        url.replace(query + 1, std::string::npos, "...");
        address.refused = "An address with a ? is not taken: what follows it can be a password.";
    }
}

// `text` with each %XX the byte it stands for.
std::string
percent_decoded(std::string_view text) {
    constexpr int HEX = 16;
    constexpr size_t LENGTH = 3; // %XX
    std::string out;
    for (size_t at = 0; at < text.size(); ++at) {
        unsigned char byte = 0;
        const std::string_view digits = text.substr(at, LENGTH);
        if (digits.size() == LENGTH && digits.front() == '%'
            && std::from_chars(digits.data() + 1, digits.data() + LENGTH, byte, HEX).ptr == digits.data() + LENGTH) {
            out += static_cast<char>(byte);
            at += LENGTH - 1;
        } else {
            out += text[at];
        }
    }
    return out;
}

} // namespace

bool
is_git_address(std::string_view text) {
    const size_t colon = text.find(':');
    // A single letter is a Windows drive, to Git too.
    return colon != std::string_view::npos && colon > 1
           && text.substr(0, colon).find_first_of("/\\") == std::string_view::npos;
}

GitAddress
read_address(std::string_view text) {
    GitAddress address{.url = std::string(text), .ref = {}, .login = {}};
    size_t host = 0;
    if (const auto authority = authority_of(text)) {
        host = authority->first;
        const std::string_view all = text.substr(authority->first, authority->last - authority->first);
        if (const size_t at = all.rfind('@'); at != std::string_view::npos) {
            const std::string_view who = all.substr(0, at);
            const size_t colon = who.find(':');
            const bool web = lowered(text.substr(0, authority->first)).starts_with("http");
            if (web && colon != std::string_view::npos) {
                address.login = percent_decoded(who.substr(0, colon)) + ":" + percent_decoded(who.substr(colon + 1));
            }
            // SSH's name says which account the key is for; a password it would never take.
            const std::string kept = web ? "" : std::string(who.substr(0, colon)) + "@";
            address.url.replace(host, at + 1, kept);
            host += kept.size();
        }
    }
    refuse_secrets(address, host);
    if (!address.refused.empty()) {
        address.login.clear();
        return address;
    }
    if (const size_t hash = address.url.find('#', host); hash != std::string::npos) {
        address.ref = address.url.substr(hash + 1);
        address.url.erase(hash);
    }
    return address;
}

std::string
shown(const GitAddress& address) {
    return shown(std::string_view(address.ref.empty() ? address.url : address.url + "#" + address.ref));
}

std::string
host_of(const GitAddress& address) {
    const std::string_view url = address.url;
    std::string_view host;
    if (const auto authority = authority_of(url)) {
        host = url.substr(authority->first, authority->last - authority->first);
    } else if (is_git_address(url)) {
        host = url.substr(0, url.find(':'));
    }
    host = host.substr(host.rfind('@') + 1);
    // An IPv6 address has colons of its own, in brackets.
    const size_t bracket = host.find(']');
    return std::string(host.substr(0, bracket != std::string_view::npos ? bracket + 1 : host.find(':')));
}

bool
same_repository(const GitAddress& a, const GitAddress& b) {
    const auto bare = [](std::string_view url) {
        url = url.substr(0, url.find_last_not_of("/\\") + 1);
        return url.ends_with(REPOSITORY_SUFFIX) ? url.substr(0, url.size() - REPOSITORY_SUFFIX.size()) : url;
    };
    return bare(a.url) == bare(b.url);
}

} // namespace loupe
