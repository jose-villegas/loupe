// A git address in its parts (src/git_address.cpp): what is one, the ref after
// #, and that a password in it is nowhere but in its login.
#include <string>
#include <vector>

#include "checks.hpp"
#include "git_address.hpp"

using loupe::GitAddress;
using loupe::read_address;

namespace {

constexpr loupe::test::Checks check{"git_address_test"};

bool
what_is_an_address() {
    bool ok = true;
    for (const char* text : {"https://github.com/OWNER/autana.git", "ssh://git@host:22/a.git", "git@host:OWNER/a.git",
                             "host:a", "file:///C:/a.git", "ext::sh -c id", "HTTPS://host/a"}) {
        ok &= check(loupe::is_git_address(text), std::string(text) + " is one");
    }
    for (const char* text :
         {"C:\\autana", "C:/autana.git#main", "c:autana", "/srv/a:b", "../a:b", "\\\\server\\share", "autana", ""}) {
        ok &= check(!loupe::is_git_address(text), "\"" + std::string(text) + "\" is none");
    }
    return ok;
}

struct Parts {
    std::string text, url, ref, login;
};

bool
its_parts() {
    const std::vector<Parts> cases = {
        {.text = "https://host/a.git", .url = "https://host/a.git", .ref = "", .login = ""},
        {.text = "https://host/a.git#feature/one#2", .url = "https://host/a.git", .ref = "feature/one#2", .login = ""},
        {.text = "git@host:o/a.git#v1", .url = "git@host:o/a.git", .ref = "v1", .login = ""},
        {.text = "C:\\a.git#main", .url = "C:\\a.git", .ref = "main", .login = ""},
        {.text = "https://me:se%40cret@host:8443/a.git#x",
         .url = "https://host:8443/a.git",
         .ref = "x",
         .login = "me:se@cret"},
        {.text = "https://me:a#b@c@host/a.git", .url = "https://host/a.git", .ref = "", .login = "me:a#b@c"},
        {.text = "https://token@host/a.git", .url = "https://host/a.git", .ref = "", .login = ""},
        {.text = "HTTPS://me:pw@host/a.git", .url = "HTTPS://host/a.git", .ref = "", .login = "me:pw"},
        {.text = "ssh://git@host/a.git", .url = "ssh://git@host/a.git", .ref = "", .login = ""},
        {.text = "ssh://git:pw@host/a.git", .url = "ssh://git@host/a.git", .ref = "", .login = ""},
    };
    bool ok = true;
    for (const Parts& each : cases) {
        const GitAddress got = read_address(each.text);
        ok &= check(got.url == each.url && got.ref == each.ref && got.login == each.login,
                    each.text + " is " + got.url + " at \"" + got.ref + "\"");
        ok &= check(loupe::shown(got) == each.url + (each.ref.empty() ? "" : "#" + each.ref), "and shown so");
    }
    return ok;
}

// What can hold a password where Git takes none: it is shown and asked nowhere.
bool
what_can_be_a_password() {
    bool ok = true;
    for (const char* text :
         {"https://me:p/hunter2@host/a.git", "https://me:p#w/hunter2@host/a.git", "https://hunter2/@host/a.git",
          "me:hunter2@host/a.git", "https:/me:hunter2@host/a.git", "https::https://me:hunter2@host/a.git",
          "ssh://git:hunter2/x@host/a.git", "https://host/a.git?token=hunter2", "https://me:pw@host/a?hunter2",
          "https://host/a.git#main?hunter2", "https://me:p/w@host/a?hunter2"}) {
        const GitAddress got = read_address(text);
        const std::string all = got.url + " " + got.ref + " " + got.login + " " + loupe::shown(got);
        ok &= check(all.find("hunter2") == std::string::npos, std::string(text) + " is " + all);
    }
    return ok;
}

bool
where_it_is() {
    bool ok = check(loupe::host_of(read_address("https://me:pw@host:8443/a.git")) == "host", "https");
    ok &= check(loupe::host_of(read_address("ssh://git@[::1]:22/a.git")) == "[::1]", "an IPv6 host");
    ok &= check(loupe::host_of(read_address("git@host:o/a.git")) == "host", "as scp has it");
    ok &= check(loupe::host_of(read_address("file:///C:/a.git")).empty(), "a file has none");
    ok &= check(loupe::host_of(read_address("C:\\a.git")).empty(), "nor a path");
    ok &= check(loupe::same_repository(read_address("https://host/a.git"), read_address("https://host/a/#x")),
                "one repository, spelled twice");
    return check(!loupe::same_repository(read_address("https://host/a"), read_address("https://host/b")),
                 "and two that are two")
           && ok;
}

} // namespace

int
main() {
    bool ok = what_is_an_address();
    ok &= its_parts();
    ok &= what_can_be_a_password();
    ok &= where_it_is();
    return ok ? 0 : 1;
}
