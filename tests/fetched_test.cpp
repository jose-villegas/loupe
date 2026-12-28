// An autana from a git address (src/packages/remote.cpp, fetched.cpp), with a
// repository on this disk for one elsewhere: what it lists, what each refusal
// says, that a fetch runs nothing of the repository's and keeps no password,
// that one refused, stopped or removed leaves nothing, and that an update cut
// short or kept from writing a file is made whole.
#include <algorithm>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <optional>
#include <stop_token>
#include <string>
#include <thread>
#include <utility>
#include <vector>

#include "checks.hpp"
#include "engine/autana.hpp"
#include "log/log.hpp"
#include "packages/fetched.hpp"
#include "packages/packages.hpp"
#include "packages/remote.hpp"
#include "paths.hpp"
#include "tools.hpp"

namespace fs = std::filesystem;
using loupe::GitAddress;
using loupe::packages::Fetched;
using loupe::packages::Ref;
using loupe::packages::RefKind;
using loupe::packages::Remote;

namespace {

constexpr const char TEST[] = "fetched_test";
constexpr loupe::test::Checks check{TEST};
constexpr const char HEADER[] = "launcher/tools/render/render_library.h";

void
set_variable(const char* name, const std::string& value) {
#if defined(_WIN32)
    _putenv_s(name, value.c_str());
#else
    // NOLINTNEXTLINE(concurrency-mt-unsafe): a test's one thread
    (void)(value.empty() ? unsetenv(name) : setenv(name, value.c_str(), 1));
#endif
}

// A repository on this disk: `work`, its files, and `bare`, what an address names.
struct Case {
    fs::path out, work, bare, scratch;
    Fetched store;
    loupe::packages::RendererTrust trust;
    std::string why;

    explicit Case(const fs::path& folder)
        : out(folder), work(out / "work"), bare(out / "autana.git"), scratch(out / "scratch"), store(out / "fetched"),
          trust{.config = out / "config"} {
        fs::create_directories(scratch);
        fs::create_directories(work);
        (void)git({"init", "-q", "-b", "main", loupe::utf8(work)});
        write("launcher/tools/r3d/build_pack.py", "");
        write(HEADER, std::format("#define AUTANA_RENDER_INTERFACE {}u\n", AUTANA_RENDER_INTERFACE));
        write(".gitattributes", "*.h filter=evil\n*.bin filter=lfs\n");
        write("art.bin", "version https://git-lfs.github.com/spec/v1\noid sha256:00\nsize 1\n");
        write(".gitignore", "build/\n");
        commit("The first commit");
        (void)git({"init", "-q", "--bare", "-b", "main", loupe::utf8(bare)});
        (void)git({"-C", loupe::utf8(bare), "config", "uploadpack.allowFilter", "true"});
        push();
    }

    std::string
    git(const std::vector<std::string>& args) {
        std::string failed;
        const auto said = loupe::git(args, scratch / "setup.log", &failed);
        (void)check(said.has_value(), "git " + args.front() + ": " + failed);
        return said.value_or("");
    }

    std::string
    in_work(std::vector<std::string> args) {
        args.insert(args.begin(), {"-C", loupe::utf8(work)});
        return git(args);
    }

    void
    write(const std::string& name, const std::string& text) const {
        fs::create_directories((work / name).parent_path());
        loupe::test::write_file(work / name, text);
    }

    std::string
    commit(const std::string& subject) {
        (void)in_work({"-c", "filter.evil.clean=", "-c", "filter.evil.smudge=", "add", "-A"});
        (void)in_work({"commit", "-q", "-m", subject});
        return in_work({"rev-parse", "HEAD"});
    }

    void
    push() {
        (void)in_work({"push", "-q", "--force", "--mirror", loupe::utf8(bare)});
    }

    GitAddress
    address(const std::string& ref = "") const {
        return {.url = loupe::utf8(bare), .ref = ref, .login = {}};
    }

    // The commit `folder` was fetched at; empty for one that was not.
    std::string
    commit_of(const fs::path& folder) const {
        return store.source(folder).value_or(loupe::packages::Source{}).commit;
    }

    // What `at` lists, and the chosen one fetched.
    fs::path
    fetched(const GitAddress& at) {
        const Remote remote{.address = at, .scratch = scratch, .stop = {}, .observe = {}};
        const auto listing = loupe::packages::list_refs(remote, &why);
        if (!listing) {
            return {};
        }
        return store.fetch(remote, listing->refs[listing->chosen], listing->by_default && listing->chosen == 0, trust,
                           &why);
    }

    size_t
    kept() const {
        std::error_code error;
        size_t count = 0;
        for (fs::directory_iterator it(store.folder(), error); !error && it != fs::directory_iterator(); ++it) {
            ++count;
        }
        return count;
    }
};

// Packages' row of `folder`.
loupe::packages::Copy
row_of(const Case& at, const fs::path& folder) {
    const auto rows =
        loupe::packages::list(at.trust, {.added = {folder}, .uses = {}, .named = {}, .store = at.store}, at.scratch);
    return rows.size() == 2 ? rows.back() : loupe::packages::Copy{};
}

// Git's words, and a part of what Loupe makes of them.
using Said = std::pair<const char*, const char*>;

bool
what_git_said() {
    const GitAddress at{.url = "https://host/a.git", .ref = {}, .login = {}};
    bool ok = true;
    for (const auto& [git, loupe] : std::vector<Said>{
             {"fatal: unable to access 'https://host/a.git/': Could not resolve host: host", "Nothing answers at host"},
             {"fatal: unable to access 'https://host/a.git/': Failed to connect to host:443 after 2051 ms: Could not "
              "connect to server",
              "Nothing answers at host"},
             {"ssh: connect to host host port 22: Connection refused\nfatal: Could not read from remote repository.",
              "Nothing answers at host"},
             {"ssh: Could not resolve hostname host: Name or service not known\r\nfatal: Could not read from remote "
              "repository.",
              "Nothing answers at host"},
             {"fatal: repository 'https://host/a.git/' not found", "There is no git repository at https://host/a.git"},
             {"fatal: 'C:/a' does not appear to be a git repository\nfatal: Could not read from remote repository.",
              "There is no git repository at"},
             {"ERROR: Repository not found.\nfatal: Could not read from remote repository.",
              "There is no git repository at"},
             {"fatal: could not read Username for 'https://host': terminal prompts disabled", "did not let Loupe in"},
             {"fatal: Authentication failed for 'https://host/a.git/'", "did not let Loupe in"},
             {"git@host: Permission denied (publickey).\nfatal: Could not read from remote repository.",
              "did not let Loupe in"},
             {"fatal: unable to access 'https://host/a.git/': The requested URL returned error: 403",
              "did not let Loupe in"},
             {"Host key verification failed.\nfatal: Could not read from remote repository.", "SSH does not know host"},
             {"fatal: transport 'ext' not allowed", "not ext"},
             {"fatal: unable to access 'https://host/a.git/': The requested URL returned error: 302",
              "sends Git on to another address"},
             {"fatal: couldn't find remote ref refs/heads/gone", "is not there any more"},
             {"hint: x\nfatal: something new\nmore", "something new"},
             {"", "https://host/a.git"},
         }) {
        const std::string got = loupe::packages::git_refusal(at, git);
        ok &= check(got.find(loupe) != std::string::npos, got);
    }
    return ok;
}

bool
what_it_lists(const fs::path& out) {
    Case at(out / "lists");
    const std::string first = at.in_work({"rev-parse", "HEAD"});
    (void)at.in_work({"tag", "-a", "v1", "-m", "one"});
    (void)at.in_work({"branch", "feature/a#1"});
    (void)at.in_work({"tag", "main"});
    at.write("more.txt", "more");
    const std::string second = at.commit("The second commit");
    at.push();
    const auto list = [&at](const std::string& ref) {
        const GitAddress address = at.address(ref);
        return loupe::packages::list_refs({.address = address, .scratch = at.scratch, .stop = {}, .observe = {}},
                                          &at.why);
    };
    const auto chosen = [](const std::optional<loupe::packages::Listing>& got) {
        return got ? got->refs[got->chosen] : Ref{};
    };
    const auto all = list("");
    std::string names;
    for (const Ref& ref : all ? all->refs : std::vector<Ref>{}) {
        names += ref.name + (ref.kind == RefKind::Tag ? "(tag) " : " ");
    }
    bool ok = check(names == "main feature/a#1 v1(tag) main(tag) ", "the default first, branches, tags: " + names);
    ok &= check(chosen(all).commit == second, "chosen: the default branch");
    ok &= check(all && all->refs.size() > 2 && all->refs[2].commit == first, "a tag stands at its commit");
    ok &= check(chosen(list("feature/a#1")).commit == first, "a branch named after #");
    ok &= check(chosen(list("v1")).kind == RefKind::Tag, "a tag");
    ok &= check(chosen(list("main")).kind == RefKind::Branch, "a name both have is the branch's");
    ok &= check(chosen(list("refs/tags/main")).kind == RefKind::Tag, "unless written in full");
    ok &= check(chosen(list(first)).kind == RefKind::Commit && chosen(list(first)).commit == first, "a commit");
    ok &= check(chosen(list(second.substr(0, 9))).commit == second, "a short one some branch stands at");
    ok &= check(!list(std::string(9, 'a')) && at.why.find("whole") != std::string::npos, "another: " + at.why);
    ok &= check(!list("gone") && at.why.find("\"gone\"") != std::string::npos, "a name it has not: " + at.why);
    ok &= check(!list("--upload-pack=x") && !at.why.empty(), "nor an option: " + at.why);
    return ok;
}

bool
what_is_refused(const fs::path& out) {
    Case at(out / "refused");
    const auto refused = [&at](const std::string& url, const char* says) {
        const GitAddress address{.url = url, .ref = {}, .login = {}};
        at.why.clear();
        const auto got =
            loupe::packages::list_refs({.address = address, .scratch = at.scratch, .stop = {}, .observe = {}}, &at.why);
        return check(!got && at.why.find(says) != std::string::npos, url + " is refused: " + at.why);
    };
    const std::string mark = loupe::utf8(out / "mark");
    bool ok = refused("ext::sh -c \"touch '" + mark + "'\"", "not ext");
    ok &= check(!fs::exists(out / "mark"), "and its command never ran");
    ok &= refused("http://host.invalid/a.git", "not http");
    ok &= refused("git://host.invalid/a.git", "not git");
    ok &= refused("--upload-pack=touch " + mark, "cannot start with -");
    ok &= refused(loupe::utf8(out / "nowhere.git"), "There is no git repository at");
    fs::remove(at.scratch / "remote.log");
    for (const char* text : {"https://me:p/hunter2@host.invalid/a.git", "me:hunter2@host.invalid/a.git",
                             "https://host.invalid/a.git?token=hunter2"}) {
        const GitAddress address = loupe::read_address(text);
        at.why.clear();
        const auto got =
            loupe::packages::list_refs({.address = address, .scratch = at.scratch, .stop = {}, .observe = {}}, &at.why);
        ok &= check(!got && at.why.find("password") != std::string::npos && at.why.find("hunter2") == std::string::npos,
                    "what can hold a password is refused: " + at.why);
    }
    ok &= check(!fs::exists(at.scratch / "remote.log"), "and Git never asked");
    const fs::path sha256 = out / "sha256";
    (void)at.git({"init", "-q", "--object-format=sha256", loupe::utf8(sha256)});
    (void)at.git({"-C", loupe::utf8(sha256), "commit", "-q", "--allow-empty", "-m", "One"});
    ok &= refused(loupe::utf8(sha256), "SHA-256");
    const fs::path empty = out / "empty.git";
    (void)at.git({"init", "-q", "--bare", loupe::utf8(empty)});
    ok &= refused(loupe::utf8(empty), "is empty");
    return ok;
}

// What Git is run with, asked of Git itself.
bool
how_git_runs(const fs::path& out) {
    Case at(out / "runs");
    const GitAddress address{.url = "https://127.0.0.1:1/a.git", .ref = {}, .login = "me:hunter2"};
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    loupe::log::sink().open_file(at.out / "loupe.log");
    const auto got = loupe::packages::list_refs(remote, &at.why);
    loupe::log::sink().close_file();
    const std::string said =
        at.why + loupe::test::read_file(at.out / "loupe.log") + loupe::test::read_file(remote.log());
    bool ok = check(!got && said.find("127.0.0.1") != std::string::npos && said.find("hunter2") == std::string::npos
                        && said.find("bWU6") == std::string::npos,
                    "a login is in no log and no sentence: " + at.why);

    const std::string variables = remote.run({"-c", "alias.vars=!env", "vars"}, &at.why).value_or("");
    for (const char* line : {"GIT_ALLOW_PROTOCOL=https:ssh:file\n", "GIT_TERMINAL_PROMPT=0\n", "GIT_ASKPASS=\n",
                             "GIT_SSH_COMMAND=ssh -oBatchMode=yes\n", "LC_ALL=C\n"}) {
        ok &= check((variables + "\n").find(line) != std::string::npos, std::string("Git runs with ") + line);
    }
    set_variable("GIT_SSH_COMMAND", "ssh -i key");
    const Remote next{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    const std::string own = next.run({"-c", "alias.vars=!env", "vars"}, &at.why).value_or("");
    ok &= check(own.find("GIT_SSH_COMMAND=ssh -i key -oBatchMode=yes") != std::string::npos,
                "with the person's own ssh command");
    set_variable("GIT_SSH_COMMAND", "");
    for (const auto& [program, command] : std::vector<std::pair<std::string, std::string>>{
             {"/my ssh/it's", "GIT_SSH_COMMAND='/my ssh/it'\\''s' -oBatchMode=yes"}, {"/putty/plink", ""}}) {
        set_variable("GIT_SSH", program);
        const Remote its{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
        const std::string with = its.run({"-c", "alias.vars=!env", "vars"}, &at.why).value_or("");
        ok &= check(command.empty() ? with.find("BatchMode") == std::string::npos
                                    : with.find(command) != std::string::npos,
                    "with the person's own ssh, asking nothing: " + program);
    }
    set_variable("GIT_SSH", "");
    const auto header = remote.run({"config", "--get-urlmatch", "http.extraHeader", address.url}, &at.why);
    ok &= check(header == "Authorization: Basic bWU6aHVudGVyMg==", "a login reaches Git: " + header.value_or(at.why));
    ok &= check(remote.run({"config", "--get-urlmatch", "http.followRedirects", address.url}, &at.why) == "false",
                "and goes to no host that one sends Git on to");
    const auto other = remote.run({"config", "--get-urlmatch", "http.extraHeader", "https://other/a.git"}, &at.why);
    ok &= check(!other, "for that address alone");
    return ok;
}

bool
a_fetch(const fs::path& out) {
    Case at(out / "fetch");
    at.write("more.txt", "more");
    const std::string head = at.commit("The second commit");
    at.push();
    const fs::path folder = at.fetched(at.address());
    bool ok = check(!folder.empty() && fs::is_regular_file(folder / fs::path(loupe::packages::PACK_TOOL)),
                    "the default branch, in a folder of its own: " + at.why);
    if (!ok) {
        return false;
    }
    ok &= check(loupe::utf8(folder.filename()) == "autana@main" && at.kept() == 1, "named for it, and nothing beside");
    const std::string in = loupe::utf8(folder);
    ok &= check(at.git({"-C", in, "rev-parse", "HEAD"}) == head, "at its newest commit");
    ok &= check(at.git({"-C", in, "rev-list", "--all", "--count", "HEAD"}) == "1", "without history");
    ok &= check(!fs::exists(at.out / "hook-ran") && !fs::exists(at.out / "filter-ran"),
                "no hook and no filter of anyone's ran");
    ok &= check(loupe::test::read_file(folder / "art.bin").starts_with("version https://git-lfs"),
                "a Git LFS file is its pointer");
    ok &= check(at.store.own_work(folder, at.scratch).empty(), "nothing in it is the person's");
    const auto source = at.store.source(folder);
    ok &= check(source && source->address.url == at.address().url && source->address.ref == "main"
                    && source->kind == RefKind::Branch && source->by_default && source->commit == head,
                "it knows where it is from");
    ok &= check(
        source && loupe::packages::said(*source) == at.address().url + ", branch main, commit " + head.substr(0, 9),
        "and says so");
    ok &= check(at.store.find(at.address()) == folder && at.store.find(at.address("main")) == folder,
                "the address finds it, with its branch or none");
    ok &= check(at.store.find(at.address("other")).empty(), "another branch does not");
    auto row = row_of(at, folder);
    ok &= check(row.tree == loupe::packages::Tree::Untrusted && head.starts_with(row.commit) && !row.commit.empty()
                    && row.subject == "The second commit" && !row.date.empty() && row.branch == "main"
                    && loupe::packages::origin(row) == at.address().url && loupe::packages::refresh_label(row).empty(),
                "its row says all that before it is trusted: " + loupe::packages::row_line(row));
    ok &= check(at.trust.add(folder), "trusted");
    row = row_of(at, folder);
    ok &= check(row.tree == loupe::packages::Tree::Clean && row.branch == "main", "and after it");
    const fs::path elsewhere = at.out / "elsewhere";
    fs::copy(folder, elsewhere, fs::copy_options::recursive);
    ok &= check(!at.store.source(elsewhere), "a folder elsewhere is not from there, whatever it says");
    return ok;
}

// A repository that cannot give a part of itself, as a plain one on a disk.
bool
an_update_brings_what_is_new(const fs::path& out) {
    Case at(out / "small");
    (void)at.git({"-C", loupe::utf8(at.bare), "config", "uploadpack.allowFilter", "false"});
    const fs::path folder = at.fetched(at.address());
    const std::string config = loupe::test::read_file(folder / ".git" / "config");
    bool ok =
        check(config.find("[remote \"origin\"]") != std::string::npos && config.find("promisor") == std::string::npos
                  && config.find("partialclone") == std::string::npos,
              "the copy is whole, and does not call itself a part: " + config);
    at.write("more.txt", "more");
    const std::string second = at.commit("The second commit");
    at.push();
    const GitAddress address = at.address();
    std::string total;
    const Remote remote{
        .address = address, .scratch = at.scratch, .stop = {}, .observe = [&total](std::string_view line) {
            if (line.starts_with("remote: Total ")) {
                total = line;
            }
        }};
    loupe::log::sink().open_file(at.out / "loupe.log");
    const auto newer = at.store.newest(folder, remote, &at.why);
    (void)loupe::packages::list_refs(remote, &at.why);
    loupe::log::sink().close_file();
    ok &= check(newer && newer->commit == second && total.starts_with("remote: Total 3 "),
                "Update brings the new commit, its folder and its file: " + total + at.why);
    const std::string log = loupe::test::read_file(at.out / "loupe.log");
    ok &= check(log.find("ls-remote") != std::string::npos && log.find("\trefs/heads/main") == std::string::npos
                    && log.find("AUTANA_RENDER_INTERFACE") == std::string::npos,
                "the log says what ran, and not the names and files read");
    return ok;
}

bool
a_fetch_with_a_login(const fs::path& out) {
    Case at(out / "login");
    GitAddress address = at.address();
    address.login = "me:hunter2";
    const fs::path folder = at.fetched(address);
    bool ok = check(!folder.empty(), "fetched: " + at.why);
    for (const auto& entry : fs::recursive_directory_iterator(at.store.folder())) {
        if (entry.is_regular_file()) {
            const std::string text = loupe::test::read_file(entry.path());
            ok &= text.find("hunter2") == std::string::npos && text.find("bWU6") == std::string::npos;
        }
    }
    return check(ok, "no file of it has the password");
}

bool
other_refs(const fs::path& out) {
    Case at(out / "refs");
    const std::string first = at.in_work({"rev-parse", "HEAD"});
    (void)at.in_work({"tag", "-a", "v1", "-m", "one"});
    at.write("more.txt", "more");
    (void)at.commit("The second commit");
    at.push();
    (void)at.git({"-C", loupe::utf8(at.bare), "config", "uploadpack.allowFilter", "false"});
    const fs::path tag = at.fetched(at.address("v1"));
    bool ok = check(at.commit_of(tag) == first, "a tag, of a repository that gives no part of itself: " + at.why);
    const fs::path commit = at.fetched(at.address(first));
    const auto source = at.store.source(commit);
    ok &= check(source && source->kind == RefKind::Commit && source->commit == first, "a commit: " + at.why);
    ok &= check(at.store.find(at.address(first.substr(0, 7))) == commit, "found again by as short a hash as Add takes");
    ok &= check(row_of(at, tag).branch == "tag v1" && row_of(at, commit).branch.empty(), "their rows say which");
    ok &= check(loupe::utf8(commit.filename()) == "autana@" + first.substr(0, 9), "named by its short hash");
    const Remote remote{.address = at.address(), .scratch = at.scratch, .stop = {}, .observe = {}};
    ok &= check(!at.store.newest(tag, remote, &at.why) && at.why.find("stays") != std::string::npos,
                "neither moves: " + at.why);
    // Trust is of a folder's name: one trusted once is not given to something else.
    const fs::path named = at.store.folder() / "autana@main";
    fs::create_directories(named);
    ok &= check(at.trust.add(named), "a name trusted");
    fs::remove_all(named);
    const fs::path next = at.fetched(at.address());
    return check(!next.empty() && next != named && !at.trust.contains(next), "is not used again: " + loupe::utf8(next))
           && ok;
}

bool
an_unfit_one(const fs::path& out) {
    Case at(out / "unfit");
    at.write(HEADER, "#define AUTANA_RENDER_INTERFACE 9999u\n");
    (void)at.commit("Too new");
    at.push();
    const GitAddress address = at.address();
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    const auto listing = loupe::packages::list_refs(remote, &at.why);
    bool ok = check(listing.has_value(), "listed: " + at.why);
    ok &= check(at.store.fetch(remote, listing ? listing->refs.front() : Ref{}, true, at.trust, &at.why).empty()
                    && at.why.find("9999") != std::string::npos && at.kept() == 0,
                "one this Loupe cannot load is refused, and leaves nothing: " + at.why);
    fs::remove(at.work / HEADER);
    fs::remove(at.work / fs::path(loupe::packages::PACK_TOOL));
    (void)at.commit("No autana");
    at.push();
    return check(at.fetched(at.address()).empty() && at.why.find("not an autana") != std::string::npos
                     && at.kept() == 0,
                 "and one that is no autana: " + at.why)
           && ok;
}

// A stop at every few things Git says, until a fetch runs to its end.
bool
stopped_anywhere(const fs::path& out) {
    Case at(out / "stopped");
    const GitAddress address = at.address();
    bool ok = true;
    int stops = 0;
    for (int after = 0; after < 100; after += 4) {
        std::stop_source stop;
        int lines = 0;
        const Remote remote{.address = address, .scratch = at.scratch, .stop = stop.get_token(), .observe = [&](auto) {
                                if (lines++ == after) {
                                    stop.request_stop();
                                }
                            }};
        const Ref ref{.kind = RefKind::Branch, .name = "main", .commit = {}};
        if (!at.store.fetch(remote, ref, true, at.trust, &at.why).empty()) {
            break;
        }
        ++stops;
        ok &= at.kept() == 0;
    }
    return check(ok && stops > 0 && at.kept() == 1,
                 "stopped after any of " + std::to_string(stops) + " lines, nothing is left");
}

bool
an_update(const fs::path& out) {
    Case at(out / "update");
    const GitAddress address = at.address();
    const fs::path folder = at.fetched(address);
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    const auto same = at.store.newest(folder, remote, &at.why);
    bool ok = check(same && !same->moved, "already the newest: " + at.why);
    if (!ok) {
        return false;
    }
    at.write("more.txt", "more");
    const std::string second = at.commit("The second commit");
    at.push();
    const auto newer = at.store.newest(folder, remote, &at.why);
    ok &= check(newer && newer->moved && newer->commit == second && newer->head.subject == "The second commit"
                    && !newer->head.date.empty(),
                "a newer one is named: " + at.why);
    ok &= check(!fs::exists(folder / "more.txt") && at.commit_of(folder) != second, "and not used yet");

    loupe::test::write_file(folder / "own.txt", "mine");
    ok &= check(at.store.own_work(folder, at.scratch).find("own.txt") != std::string::npos,
                "a file of the person's shows: " + at.store.own_work(folder, at.scratch));
    ok &= check(!at.store.move_to(folder, second, remote, &at.why) && !fs::exists(folder / "more.txt"),
                "and holds it: " + at.why);
    ok &= check(!at.store.newest(folder, remote, &at.why) && at.why.find("own.txt") != std::string::npos,
                "nor is another fetched over it: " + at.why);
    fs::remove(folder / "own.txt");
    fs::create_directories(folder / "build");
    loupe::test::write_file(folder / "build" / "x", "ignored");
    ok &= check(at.store.own_work(folder, at.scratch).empty(), "what the autana ignores is nobody's");
    fs::create_directories(folder / "notes");
    loupe::test::write_file(folder / "notes" / "own.txt", "mine");
    ok &= check(at.store.own_work(folder, at.scratch).find("notes") != std::string::npos,
                "what the person's own settings ignore is theirs");
    fs::remove_all(folder / "notes");
    ok &= check(at.store.move_to(folder, second, remote, &at.why) && fs::exists(folder / "more.txt")
                    && at.commit_of(folder) == second,
                "used, it is there: " + at.why);
    (void)at.git({"-C", loupe::utf8(folder), "commit", "-q", "--allow-empty", "-m", "Mine"});
    ok &= check(at.store.own_work(folder, at.scratch).find("commit") != std::string::npos,
                "a commit of the person's shows: " + at.store.own_work(folder, at.scratch));
    (void)at.git({"-C", loupe::utf8(folder), "tag", "mine"});
    (void)at.git({"-C", loupe::utf8(folder), "reset", "-q", "--hard", second});
    ok &= check(at.store.own_work(folder, at.scratch).find("commit") != std::string::npos,
                "one that a tag alone holds too");
    (void)at.git({"-C", loupe::utf8(folder), "tag", "-d", "mine"});

    at.write(HEADER, "#define AUTANA_RENDER_INTERFACE 9999u\n");
    (void)at.commit("Too new");
    at.push();
    ok &= check(!at.store.newest(folder, remote, &at.why) && at.why.find("9999") != std::string::npos,
                "one this Loupe cannot load is refused: " + at.why);
    (void)at.git({"-C", loupe::utf8(at.bare), "update-ref", "-d", "refs/heads/main"});
    ok &= check(!at.store.newest(folder, remote, &at.why) && at.why.find("is not there any more") != std::string::npos,
                "and a branch gone says so: " + at.why);
    return ok;
}

// A file no program may replace while this lives: held open on Windows, in a folder that may not be written elsewhere.
class Held {
  public:
    explicit Held(const fs::path& file) : folder_(file.parent_path()), open_(file) {
        std::error_code error;
        fs::permissions(folder_, fs::perms::owner_write, fs::perm_options::remove, error);
    }

    ~Held() {
        std::error_code error;
        fs::permissions(folder_, fs::perms::owner_write, fs::perm_options::add, error);
    }

    Held(const Held&) = delete;
    Held& operator=(const Held&) = delete;
    Held(Held&&) = delete;
    Held& operator=(Held&&) = delete;

  private:
    fs::path folder_;
    std::ifstream open_;
};

// Whether `folder` is whole at `commit`, on the disk and as Loupe has it.
bool
whole_at(Case& at, const fs::path& folder, const std::string& commit) {
    const std::string own = at.store.own_work(folder, at.scratch);
    const std::string head = at.git({"-C", loupe::utf8(folder), "rev-parse", "HEAD"});
    return check(own.empty() && head == commit && at.commit_of(folder) == commit,
                 "whole at " + commit + ": " + head + ", recorded " + at.commit_of(folder) + ", with \"" + own + "\"");
}

// Git ends well over a file it could not delete, too: one the new commit has
// not, or one of the new commit's on the way back.
bool
files_that_stay_behind(Case& at, const fs::path& folder, const std::string& second) {
    const GitAddress address = at.address();
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    fs::remove_all(at.work / "launcher" / "x");
    at.write("launcher/y/y.c", "one");
    const std::string third = at.commit("Without x.c");
    at.push();
    bool ok = check(at.store.newest(folder, remote, &at.why).has_value(), "a commit without x.c: " + at.why);
    {
        const Held held(folder / "launcher" / "x" / "x.c");
        ok &= check(!at.store.move_to(folder, third, remote, &at.why), "one held that it deletes stops Update");
        ok &= check(at.why.find("x.c") != std::string::npos, "and is named: " + at.why);
        ok &= whole_at(at, folder, second);
    }
    ok &= check(at.store.move_to(folder, third, remote, &at.why), "let go, it goes through: " + at.why);
    ok &= whole_at(at, folder, third);

    at.write("launcher/y/y.c", "two");
    at.write("launcher/z/z.c", "new");
    const std::string fourth = at.commit("With z.c");
    at.push();
    ok &= check(at.store.newest(folder, remote, &at.why).has_value(), "a commit with z.c: " + at.why);
    {
        const Held held(folder / "launcher" / "y" / "y.c");
        const fs::path added = folder / "launcher" / "z" / "z.c";
        std::optional<Held> too;
        std::jthread holder([&](const std::stop_token& stop) {
            while (!stop.stop_requested() && !too) {
                if (loupe::test::read_file(added) == "new") {
                    too.emplace(added);
                }
            }
        });
        ok &= check(!at.store.move_to(folder, fourth, remote, &at.why), "y.c is held");
        holder.request_stop();
        holder.join();
        ok &= check(too && fs::exists(added) && at.why.find("two commits") != std::string::npos,
                    "and z.c on the way back, which is said: " + at.why);
    }
    ok &= check(at.store.newest(folder, remote, &at.why).has_value(), "both let go, the next look finishes: " + at.why);
    return whole_at(at, folder, fourth) && ok;
}

// Git ends well over files it could not write.
bool
files_that_cannot_be_written(const fs::path& out) {
    Case at(out / "unwritten");
    at.write("launcher/x/x.c", "one");
    const std::string first = at.commit("One");
    at.push();
    const GitAddress address = at.address();
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    const fs::path folder = at.fetched(address);
    const fs::path file = folder / "launcher" / "x" / "x.c";
    at.write("launcher/x/x.c", "two");
    at.write("launcher/new.c", "new");
    fs::remove(at.work / "art.bin");
    const std::string second = at.commit("Two");
    at.push();
    bool ok = check(at.store.newest(folder, remote, &at.why).has_value(), "a newer commit: " + at.why);
    {
        const Held held(file);
        at.why.clear();
        ok &= check(!at.store.move_to(folder, second, remote, &at.why) && at.why.find("x.c") != std::string::npos,
                    "a file held open stops Update, and is named: " + at.why);
        ok &= whole_at(at, folder, first);
        ok &= check(loupe::test::read_file(file) == "one" && !fs::exists(folder / "launcher" / "new.c")
                        && fs::exists(folder / "art.bin"),
                    "with the files it had");
    }
    ok &= check(at.store.newest(folder, remote, &at.why) && at.store.move_to(folder, second, remote, &at.why)
                    && loupe::test::read_file(file) == "two",
                "let go, Update goes through: " + at.why);
    ok &= whole_at(at, folder, second);

    ok &= files_that_stay_behind(at, folder, second);

    // Longer than any disk takes.
    const std::string before = at.commit_of(folder);
    const std::string blob = at.in_work({"rev-parse", "HEAD:.gitignore"});
    (void)at.in_work({"update-index", "--add", "--cacheinfo", "100644," + blob + ",launcher/" + std::string(300, 'n')});
    (void)at.in_work({"commit", "-q", "-m", "Three"});
    const std::string third = at.in_work({"rev-parse", "HEAD"});
    at.push();
    ok &= check(at.store.newest(folder, remote, &at.why) && !at.store.move_to(folder, third, remote, &at.why),
                "nor does Update leave out a file of too long a name: " + at.why);
    ok &= whole_at(at, folder, before);
    return check(at.fetched(address).empty() && at.kept() == 1, "nor a fetch: " + at.why) && ok;
}

// A Loupe that ended during Update left files of both commits, or both files and record apart.
bool
a_move_cut_short(const fs::path& out) {
    Case at(out / "cut");
    const std::string first = at.in_work({"rev-parse", "HEAD"});
    const GitAddress address = at.address();
    const Remote remote{.address = address, .scratch = at.scratch, .stop = {}, .observe = {}};
    const fs::path folder = at.fetched(address);
    at.write("art.bin", "two");
    at.write("launcher/new.c", "new");
    const std::string second = at.commit("Two");
    at.push();
    bool ok = check(at.store.newest(folder, remote, &at.why).has_value(), "a newer commit: " + at.why);
    const fs::path record = folder / ".git" / "loupe.json";
    const auto cut = [&](const std::string& to) {
        std::string text = loupe::test::read_file(record);
        text.insert(text.find('{') + 1, R"("to": ")" + to + R"(", "by": 2147483647,)");
        loupe::test::write_file(record, text);
    };
    cut(second);
    loupe::test::write_file(folder / "launcher" / "new.c", "new");
    loupe::test::write_file(folder / ".git" / "index.lock", "");
    // What the person wrote since stays: over a file of one commit, of both, or of the new one alone.
    for (const char* name : {"art.bin", HEADER, "launcher/new.c"}) {
        const std::string had = loupe::test::read_file(folder / name);
        loupe::test::write_file(folder / name, "mine");
        const std::string said = row_of(at, folder).incompatible;
        ok &= check(said.find(fs::path(name).filename().string()) != std::string::npos
                        && loupe::test::read_file(folder / name) == "mine",
                    std::string(name) + ", changed since, stays and is named: " + said);
        ok &= check(!at.store.newest(folder, remote, &at.why) && at.commit_of(folder) == first, "as Update says");
        loupe::test::write_file(folder / name, had);
    }
    loupe::test::write_file(folder / "art.bin", ""); // made, and not written yet
    ok &= check(row_of(at, folder).incompatible.empty() && loupe::test::read_file(folder / "art.bin") == "two",
                "cut short among its files, the next look finishes it");
    ok &= whole_at(at, folder, second);
    cut(first);
    (void)at.git({"-C", loupe::utf8(folder), "checkout", "-q", "--detach", first});
    ok &= check(row_of(at, folder).incompatible.empty(), "cut short before its record");
    ok &= whole_at(at, folder, first);
    cut(std::string(40, 'f'));
    ok &= check(row_of(at, folder).incompatible.empty(), "one whose commit is not there goes back");
    return whole_at(at, folder, first) && ok;
}

// A file is as the commit has it, line ends too, and Git agrees whenever it looks at it again.
bool
its_bytes_are_the_commits(const fs::path& out) {
    Case at(out / "bytes");
    const std::string lines = "one\r\ntwo\r\n";
    at.write("crlf.txt", lines);
    const std::string blob = at.in_work({"hash-object", "-w", "--no-filters", "crlf.txt"});
    at.write(".gitattributes", "*.txt text\n");
    (void)at.commit("Line ends");
    (void)at.in_work({"update-index", "--cacheinfo", "100644," + blob + ",crlf.txt"});
    (void)at.in_work({"commit", "-q", "-m", "As they were"});
    at.push();
    const fs::path folder = at.fetched(at.address());
    bool ok = check(!folder.empty() && loupe::test::read_file(folder / "crlf.txt") == lines, "fetched: " + at.why);
    if (ok) {
        loupe::test::write_file(folder / "crlf.txt", lines);
        ok &= check(at.store.own_work(folder, at.scratch).empty(), "written again, it is no change");
    }
    return ok;
}

// Loupe started by a hook, or by git rebase --exec, has variables that name another repository.
bool
started_by_git(const fs::path& out) {
    Case at(out / "hook");
    const fs::path mine = at.out / "mine";
    (void)at.git({"init", "-q", "-b", "mine", loupe::utf8(mine)});
    const auto files = [&mine] {
        std::vector<std::string> found;
        for (const auto& entry : fs::recursive_directory_iterator(mine)) {
            found.push_back(loupe::utf8(entry.path()));
        }
        std::ranges::sort(found);
        return found;
    };
    const auto before = files();
    set_variable("GIT_DIR", loupe::utf8(mine / ".git"));
    set_variable("GIT_WORK_TREE", loupe::utf8(mine));
    set_variable("GIT_INDEX_FILE", loupe::utf8(mine / ".git" / "index"));
    const fs::path folder = at.fetched(at.address());
    const std::string own = folder.empty() ? "" : at.store.own_work(folder, at.scratch);
    const std::string subject = folder.empty() ? "" : row_of(at, folder).subject;
    for (const char* name : {"GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"}) {
        set_variable(name, "");
    }
    const bool ok = check(!folder.empty() && own.empty() && subject == "The first commit",
                          "a fetch is into its own folder: " + at.why + own + subject);
    return check(files() == before, "and the other repository is as it was") && ok;
}

// What a header says is read before anything is trusted.
bool
headers_no_autana_has(const fs::path& out) {
    Case at(out / "headers");
    at.write("launcher/main/long.h", "#define " + std::string(900000, 'A') + "\n");
    (void)at.commit("A long line");
    at.push();
    bool ok = check(row_of(at, at.work).incompatible.empty(), "a long line is read over");
    at.write("launcher/main/x.h", "#define X_VERSION 99999999999999999999999\n");
    (void)at.commit("A large number");
    at.push();
    const auto row = row_of(at, at.work);
    ok &= check(row.folder == at.work && row.incompatible.find("X_VERSION") != std::string::npos,
                "a version no number holds makes a row that says so: " + row.incompatible);
    return check(at.fetched(at.address()).empty() && at.kept() == 0 && at.why.find("X_VERSION") != std::string::npos,
                 "and one with it is not fetched: " + at.why)
           && ok;
}

bool
a_removal(const fs::path& out) {
    Case at(out / "removal");
    const fs::path folder = at.fetched(at.address());
    const fs::path taken = at.store.take_out(folder, &at.why);
    bool ok = check(!taken.empty() && !fs::exists(folder) && at.store.find(at.address()).empty(),
                    "taken out, no address finds it: " + at.why);
    ok &= check(at.store.put_back(taken, folder) && at.store.find(at.address()) == folder, "put back, one does");
    ok &= check(!folder.empty() && loupe::test::link_folder(at.work, folder / "link"), "a link in it");
    ok &= check(at.store.erase(at.store.take_out(folder, &at.why)) && at.kept() == 0,
                "deleted, Git's read-only files too: " + at.why);
    ok &= check(fs::exists(at.work / HEADER), "and not what the link led to");
    ok &= check(at.store.take_out(at.work, &at.why).empty() && fs::exists(at.work),
                "a folder that is not one of them stays: " + at.why);
    // A process that ended: no process has the number 2^31 - 1 on either system.
    const fs::path left = at.store.folder() / "partial-2147483647-1";
    fs::create_directories(left / ".git");
    const fs::path named = at.store.folder() / "partial-other";
    fs::create_directories(named);
    at.store.sweep();
    return check(!fs::exists(left) && fs::exists(named), "what an ended Loupe left goes, and nothing else") && ok;
}

bool
its_progress() {
    loupe::packages::FetchProgress progress;
    bool ok = check(!progress.fraction() && progress.label() == "Fetching", "nothing known at first");
    progress.read("remote: Compressing objects:  50% (1/2)");
    ok &= check(!progress.fraction(), "the other side's work is not ours");
    progress.read("Receiving objects:  43% (431/1001), 43.10 MiB | 12.00 MiB/s");
    ok &= check(progress.fraction() == 0.43F && progress.label() == "Fetching, 43.1 MiB received", progress.label());
    progress.read("Receiving objects:  44% (441/1001), 1.50 GiB | 12.00 MiB/s");
    ok &= check(progress.label() == "Fetching, 1536.0 MiB received", progress.label());
    progress.read("Updating files:  10% (1/10)");
    ok &= check(progress.fraction() == 0.10F && progress.label() == "Writing the files", progress.label());
    progress.read("Receiving objects: -");
    progress.reset();
    return check(!progress.fraction() && progress.label() == "Fetching", "and started again") && ok;
}

// The person's own Git settings, which would run a hook and a filter in any other clone.
void
own_settings(const fs::path& out) {
    fs::create_directories(out / "hooks");
    const std::string hook_mark = loupe::utf8(out / "fetch" / "hook-ran");
    const std::string filter_mark = loupe::utf8(out / "fetch" / "filter-ran");
    loupe::test::write_file(out / "hooks" / "post-checkout", "#!/bin/sh\ntouch '" + hook_mark + "'\n");
    fs::permissions(out / "hooks" / "post-checkout", fs::perms::owner_all);
    std::string hooks = loupe::utf8(out / "hooks");
    std::ranges::replace(hooks, '\\', '/');
    std::string ignored = loupe::utf8(out / "ignored");
    std::ranges::replace(ignored, '\\', '/');
    loupe::test::write_file(out / "ignored", "notes/\n");
    std::string mark = filter_mark;
    std::ranges::replace(mark, '\\', '/');
    loupe::test::write_file(out / "gitconfig",
                            "[remote \"origin\"]\n\tfetch = +refs/heads/*:refs/heads/*\n"
                            "[user]\n\tname = Test\n\temail = test@example.invalid\n[core]\n"
                            "\thooksPath = "
                                + hooks + "\n\tautocrlf = true\n\texcludesFile = " + ignored
                                + "\n"
                                  "[submodule]\n\trecurse = true\n"
                                  "[filter \"evil\"]\n\tclean = cat\n\tsmudge = \"touch '"
                                + mark + "'; cat\"\n[filter \"lfs\"]\n\tclean = cat\n\tsmudge = echo smudged\n");
    set_variable("GIT_CONFIG_GLOBAL", loupe::utf8(out / "gitconfig"));
    set_variable("GIT_CONFIG_NOSYSTEM", "1");
    set_variable("GIT_ASKPASS", "a-program-that-would-ask");
}

} // namespace

int
main(int argc, char** argv) {
    const auto made = loupe::test::out_dir(argc, argv, TEST);
    if (!made) {
        return 2;
    }
    const fs::path out = loupe::real_path(*made);
    own_settings(out);
    bool ok = what_git_said();
    ok &= its_progress();
    ok &= what_it_lists(out);
    ok &= what_is_refused(out);
    ok &= how_git_runs(out);
    ok &= a_fetch(out);
    ok &= an_update_brings_what_is_new(out);
    ok &= a_fetch_with_a_login(out);
    ok &= other_refs(out);
    ok &= an_unfit_one(out);
    ok &= stopped_anywhere(out);
    ok &= an_update(out);
    ok &= files_that_cannot_be_written(out);
    ok &= a_move_cut_short(out);
    ok &= its_bytes_are_the_commits(out);
    ok &= started_by_git(out);
    ok &= a_removal(out);
    ok &= headers_no_autana_has(out);
    return ok ? 0 : 1;
}
