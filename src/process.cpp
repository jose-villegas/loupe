#include "process.hpp"

#include <algorithm>
#include <array>
#include <chrono>
#include <cstddef>
#include <cstdlib>
#include <format>
#include <map>
#include <optional>
#include <string>
#include <string_view>
#include <system_error>
#include <vector>

#if defined(_WIN32)
#ifndef NOMINMAX
#define NOMINMAX
#endif
#include <windows.h>
// After windows.h, which it needs.
#include <shellapi.h>
#else
#include <cerrno>
#include <csignal>
#include <thread>

#include <fcntl.h>
#include <spawn.h>
#include <sys/wait.h>
#include <unistd.h>
extern char** environ;
#endif

#include "log/log.hpp"
#include "paths.hpp"

namespace fs = std::filesystem;

namespace loupe {

namespace {

// What Git hands a hook, or a command of its own, to name the repository it
// ran in: a program Loupe starts is told which one it is for by its folder.
constexpr std::array<std::string_view, 14> REPOSITORY_VARIABLES = {
    "GIT_DIR",          "GIT_WORK_TREE",
    "GIT_COMMON_DIR",   "GIT_INDEX_FILE",
    "GIT_NAMESPACE",    "GIT_PREFIX",
    "GIT_SHALLOW_FILE", "GIT_OBJECT_DIRECTORY",
    "GIT_GRAFT_FILE",   "GIT_ALTERNATE_OBJECT_DIRECTORIES",
    "GIT_ATTR_SOURCE",  "GIT_QUARANTINE_PATH",
    "GIT_DEFAULT_HASH", "GIT_IMPLICIT_WORK_TREE"};

#if defined(_WIN32)
// One argument as the C runtime splits a command line back into argv; one
// with no space, tab or quote as it is, since some programs read their
// command line raw (an NSIS setup takes /S only unquoted).
std::string
argv_quoted(const std::string& arg) {
    if (!arg.empty() && arg.find_first_of(" \t\n\v\"") == std::string::npos) {
        return arg;
    }
    std::string out = "\"";
    size_t slashes = 0;
    for (const char c : arg) {
        if (c == '\\') {
            slashes++;
            continue;
        }
        out.append(c == '"' ? 2 * slashes + 1 : slashes, '\\');
        slashes = 0;
        out += c;
    }
    out.append(2 * slashes, '\\');
    return out + "\"";
}

// `args` as one command line, quoted for the C runtime.
std::string
command_line(const std::vector<std::string>& args) {
    std::string line;
    for (const std::string& arg : args) {
        line += (line.empty() ? "" : " ") + argv_quoted(arg);
    }
    return line;
}

// Keeps Windows from looking for a program named without its folder in the
// current one first, in a run and in what that starts: Loupe may have been
// started in a project's folder that somebody else made.
constexpr const wchar_t ON_PATH_ALONE[] = L"NoDefaultCurrentDirectoryInExePath";

// This process's variables without REPOSITORY_VARIABLES, with ON_PATH_ALONE and
// with `over` over them, as CreateProcess takes them: NAME=VALUE each, in the order of their names.
std::wstring
environment_block(const Environment& over) {
    const auto before = [](const std::wstring& a, const std::wstring& b) {
        return CompareStringOrdinal(a.c_str(), -1, b.c_str(), -1, TRUE) == CSTR_LESS_THAN;
    };
    std::map<std::wstring, std::wstring, decltype(before)> all(before);
    wchar_t* const ours = GetEnvironmentStringsW();
    for (const wchar_t* at = ours; at != nullptr && *at != L'\0';) {
        const std::wstring_view each = at;
        // cmd's own start with an equals sign: "=C:=C:\\folder".
        const size_t equals = each.find(L'=', 1);
        if (equals != std::wstring_view::npos) {
            all.emplace(each.substr(0, equals), each.substr(equals + 1));
        }
        at += each.size() + 1;
    }
    FreeEnvironmentStringsW(ours);
    for (const std::string_view name : REPOSITORY_VARIABLES) {
        all.erase(from_utf8(name).wstring());
    }
    all.insert_or_assign(ON_PATH_ALONE, L"1");
    for (const auto& [name, value] : over) {
        all.insert_or_assign(from_utf8(name).wstring(), from_utf8(value).wstring());
    }
    std::wstring block;
    for (const auto& [name, value] : all) {
        block.append(name).append(1, L'=').append(value).append(1, L'\0');
    }
    return block + L'\0';
}

// How often a waiting run_logged() reads its program's output into the log.
constexpr DWORD OUTPUT_POLL_MS = 50;

// Whether `handle` is one a child can be given: open, and inheritable.
bool
inheritable(HANDLE handle) {
    DWORD flags = 0;
    return handle != nullptr && handle != INVALID_HANDLE_VALUE && GetHandleInformation(handle, &flags) != 0
           && (flags & HANDLE_FLAG_INHERIT) != 0;
}

// Whether every process in `job` is to end once no program holds `job`, as when Loupe ends in any way.
bool
end_with_loupe(HANDLE job, bool end) {
    JOBOBJECT_EXTENDED_LIMIT_INFORMATION limits = {};
    limits.BasicLimitInformation.LimitFlags = end ? JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE : 0;
    return SetInformationJobObject(job, JobObjectExtendedLimitInformation, &limits, sizeof limits) != 0;
}

// Starts `args` with `startup`'s standard handles and no other: a run started
// at the same time on another thread must not inherit this one's log and hold
// it open after this one ends. The process, or none.
std::optional<PROCESS_INFORMATION>
start(const std::vector<std::string>& args, STARTUPINFOA& startup, HANDLE job, const Environment& environment) {
    std::vector<HANDLE> handles;
    for (const HANDLE handle : {startup.hStdInput, startup.hStdOutput, startup.hStdError}) {
        if (inheritable(handle) && std::ranges::find(handles, handle) == handles.end()) {
            handles.push_back(handle);
        }
    }
    SIZE_T size = 0;
    InitializeProcThreadAttributeList(nullptr, 1, 0, &size);
    std::vector<std::byte> storage(size);
    auto* const attributes = reinterpret_cast<LPPROC_THREAD_ATTRIBUTE_LIST>(storage.data());
    if (!InitializeProcThreadAttributeList(attributes, 1, 0, &size)) {
        return std::nullopt;
    }
    STARTUPINFOEXA extended = {};
    extended.StartupInfo = startup;
    extended.StartupInfo.cb = sizeof extended;
    extended.lpAttributeList = attributes;
    PROCESS_INFORMATION process = {};
    std::string line = command_line(args);
    std::wstring variables = environment_block(environment);
    // Loupe is a GUI program: a console program it starts would get a console window of its own.
    const bool started =
        UpdateProcThreadAttribute(attributes, 0, PROC_THREAD_ATTRIBUTE_HANDLE_LIST, static_cast<void*>(handles.data()),
                                  handles.size() * sizeof(HANDLE), nullptr, nullptr)
        && CreateProcessA(args[0].c_str(), line.data(), nullptr, nullptr, TRUE,
                          CREATE_NO_WINDOW | EXTENDED_STARTUPINFO_PRESENT | CREATE_SUSPENDED
                              | CREATE_UNICODE_ENVIRONMENT,
                          variables.data(), nullptr, &extended.StartupInfo, &process);
    DeleteProcThreadAttributeList(attributes);
    if (!started) {
        return std::nullopt;
    }
    // CMake must join the job before it can create a compiler or Ninja.
    if (!AssignProcessToJobObject(job, process.hProcess) || ResumeThread(process.hThread) == DWORD(-1)) {
        TerminateProcess(process.hProcess, 1);
        CloseHandle(process.hThread);
        CloseHandle(process.hProcess);
        return std::nullopt;
    }
    CloseHandle(process.hThread);
    return process;
}
#else
// This process's variables without REPOSITORY_VARIABLES and with `over` over them, NAME=VALUE each.
std::vector<std::string>
environment_lines(const Environment& over) {
    std::vector<std::string> lines;
    for (char* const* at = environ; *at != nullptr; ++at) {
        const std::string_view each = *at;
        const std::string_view name = each.substr(0, each.find('='));
        if (!over.contains(name) && std::ranges::find(REPOSITORY_VARIABLES, name) == REPOSITORY_VARIABLES.end()) {
            lines.emplace_back(each);
        }
    }
    for (const auto& [name, value] : over) {
        lines.emplace_back(name).append("=").append(value);
    }
    return lines;
}

// How often a waiting run_logged() looks for a stop request and reads its program's output into the log.
constexpr auto STOP_POLL = std::chrono::milliseconds(50);
#endif

// Says in Loupe's log how long `args` took and how it ended, so a slow call shows in the Console.
bool
timed(const std::vector<std::string>& args, std::chrono::steady_clock::time_point began, bool ok) {
    const double seconds = std::chrono::duration<double>(std::chrono::steady_clock::now() - began).count();
    std::string line;
    for (const std::string& arg : args) {
        line += (line.empty() ? "" : " ") + arg;
    }
    log::info(std::format("{:.2f} s, {}: {}", seconds, ok ? "done" : "failed", line));
    return ok;
}

} // namespace

std::vector<char*>
argv_of(const std::vector<std::string>& args) {
    std::vector<char*> argv;
    argv.reserve(args.size() + 1);
    for (const std::string& arg : args) {
        argv.push_back(const_cast<char*>(arg.c_str()));
    }
    argv.push_back(nullptr);
    return argv;
}

bool
run_logged(const std::vector<std::string>& args, const fs::path& log, const std::stop_token& stop, int* exit_code,
           const log::Observe& observe, const Environment& environment, Lifetime lifetime) {
    const auto began = std::chrono::steady_clock::now();
    int code = -1;
    // NOLINTNEXTLINE(misc-const-correctness): set where the program ends, below.
    int& ended = exit_code != nullptr ? *exit_code : code;
    ended = -1;
#if defined(_WIN32)
    SECURITY_ATTRIBUTES inherit = {sizeof inherit, nullptr, TRUE};
    const HANDLE file = CreateFileA(utf8(log).c_str(), GENERIC_WRITE, FILE_SHARE_READ, &inherit, CREATE_ALWAYS,
                                    FILE_ATTRIBUTE_NORMAL, nullptr);
    if (file == INVALID_HANDLE_VALUE) {
        return false;
    }
    log::Tail output(log, utf8(log.stem()));
    STARTUPINFOA startup = {};
    startup.dwFlags = STARTF_USESTDHANDLES;
    startup.hStdInput = GetStdHandle(STD_INPUT_HANDLE);
    startup.hStdOutput = file;
    startup.hStdError = file;
    DWORD status = 1;
    const HANDLE job = CreateJobObjectW(nullptr, nullptr);
    if (job == nullptr) {
        CloseHandle(file);
        return false;
    }
    const bool with_loupe = lifetime == Lifetime::WithLoupe && end_with_loupe(job, true);
    if (const std::optional<PROCESS_INFORMATION> process = start(args, startup, job, environment)) {
        {
            const std::stop_callback end(stop, [job] { TerminateJobObject(job, 1); });
            while (WaitForSingleObject(process->hProcess, OUTPUT_POLL_MS) == WAIT_TIMEOUT) {
                output.poll(false, observe);
            }
        }
        if (GetExitCodeProcess(process->hProcess, &status) != 0 && !stop.stop_requested()) {
            ended = static_cast<int>(status);
        }
        CloseHandle(process->hProcess);
    }
    if (with_loupe) {
        (void)end_with_loupe(job, false); // what the program left running on purpose stays
    }
    CloseHandle(job);
    CloseHandle(file);
    output.poll(true, observe);
    return timed(args, began, ended == 0);
#else
    (void)lifetime;
    std::vector<char*> argv = argv_of(args);
    const std::vector<std::string> variables = environment_lines(environment);
    std::vector<char*> envp = argv_of(variables);
    posix_spawn_file_actions_t actions;
    posix_spawn_file_actions_init(&actions);
    posix_spawn_file_actions_addopen(&actions, 1, log.c_str(), O_WRONLY | O_CREAT | O_TRUNC, 0644);
    posix_spawn_file_actions_adddup2(&actions, 1, 2);
    pid_t pid = 0;
    int status = 0;
    posix_spawnattr_t group;
    if (posix_spawnattr_init(&group) != 0) {
        posix_spawn_file_actions_destroy(&actions);
        return timed(args, began, false);
    }
    // Interactive tools keep the terminal and Ctrl+C. Only a cancellable job
    // needs a group of its own, without a controlling terminal.
    const bool started = (!stop.stop_possible() || posix_spawnattr_setflags(&group, POSIX_SPAWN_SETSID) == 0)
                         && posix_spawn(&pid, args[0].c_str(), &actions, &group, argv.data(), envp.data()) == 0;
    posix_spawnattr_destroy(&group);
    posix_spawn_file_actions_destroy(&actions);
    if (!started) {
        return timed(args, began, false);
    }
    // Polled, not killed from the stopping thread: a pid already waited for may be another process's.
    log::Tail output(log, utf8(log.stem()));
    pid_t waited = 0;
    while ((waited = waitpid(pid, &status, WNOHANG)) == 0) {
        if (stop.stop_requested()) {
            // Ninja puts each command in its own group and forwards interrupts.
            kill(-pid, SIGINT);
            std::this_thread::sleep_for(STOP_POLL);
            kill(-pid, SIGKILL);
            waited = waitpid(pid, &status, 0);
            break;
        }
        output.poll(false, observe);
        std::this_thread::sleep_for(STOP_POLL);
    }
    output.poll(true, observe);
    if (waited == pid && WIFEXITED(status)) {
        ended = WEXITSTATUS(status);
    }
    return timed(args, began, ended == 0);
#endif
}

int64_t
own_process() {
#if defined(_WIN32)
    return GetCurrentProcessId();
#else
    return getpid();
#endif
}

bool
process_runs(int64_t pid) {
#if defined(_WIN32)
    const HANDLE process = OpenProcess(SYNCHRONIZE, FALSE, static_cast<DWORD>(pid));
    if (process == nullptr) {
        return GetLastError() == ERROR_ACCESS_DENIED;
    }
    const bool runs = WaitForSingleObject(process, 0) == WAIT_TIMEOUT;
    CloseHandle(process);
    return runs;
#else
    return kill(static_cast<pid_t>(pid), 0) == 0 || errno == EPERM;
#endif
}

fs::path
exe_path() {
#if defined(_WIN32)
    std::wstring path(MAX_PATH, L'\0');
    for (;;) {
        const DWORD length = GetModuleFileNameW(nullptr, path.data(), static_cast<DWORD>(path.size()));
        if (length == 0) {
            return {};
        }
        if (length < path.size()) {
            path.resize(length);
            return path;
        }
        path.resize(path.size() * 2);
    }
#else
    std::error_code error;
    const fs::path path = fs::read_symlink("/proc/self/exe", error);
    return error ? fs::path() : path;
#endif
}

fs::path
system_program(const std::string& name) {
#if defined(_WIN32)
    std::wstring dir(MAX_PATH, L'\0');
    const UINT length = GetSystemDirectoryW(dir.data(), static_cast<UINT>(dir.size()));
    if (length == 0 || length >= dir.size()) {
        return {};
    }
    dir.resize(length);
    const fs::path program = fs::path(dir) / (name + ".exe");
#else
    const std::vector<fs::path> found = path_programs(name);
    const fs::path program = found.empty() ? fs::path() : found.front();
#endif
    std::error_code missing;
    return fs::is_regular_file(program, missing) ? program : fs::path();
}

bool
untar(const fs::path& archive, const fs::path& into, const fs::path& log, const std::stop_token& stop) {
    const fs::path tar = system_program("tar");
    return !tar.empty() && run_logged({utf8(tar), "-xf", utf8(archive), "-C", utf8(into)}, log, stop);
}

std::vector<fs::path>
path_programs(const std::string& name) {
#if defined(_WIN32)
    const wchar_t* path = _wgetenv(L"PATH");
    const std::wstring_view all = path != nullptr ? path : L"";
    constexpr wchar_t SEPARATOR = L';';
    const std::string file = name + ".exe";
#else
    const char* path = std::getenv("PATH");
    const std::string_view all = path != nullptr ? path : "";
    constexpr char SEPARATOR = ':';
    const std::string& file = name;
#endif
    std::vector<fs::path> found;
    std::error_code error;
    for (auto rest = all; !rest.empty();) {
        const size_t end = rest.find(SEPARATOR);
        const fs::path dir(rest.substr(0, end));
        const fs::path candidate = dir / file;
        // A relative entry (`.`) would run a program from whatever folder loupe was started in.
        if (dir.is_absolute() && fs::is_regular_file(candidate, error)) {
            found.push_back(candidate);
        }
        rest = end == decltype(rest)::npos ? decltype(rest)() : rest.substr(end + 1);
    }
    return found;
}

bool
start_unwaited(const fs::path& program, const std::vector<std::string>& args) {
#if defined(_WIN32)
    const std::wstring parameters = from_utf8(command_line(args)).wstring();
    const std::wstring file = program.wstring();
    SHELLEXECUTEINFOW info = {};
    info.cbSize = sizeof info;
    info.fMask = SEE_MASK_NOASYNC | SEE_MASK_FLAG_NO_UI;
    info.lpFile = file.c_str();
    info.lpParameters = parameters.c_str();
    info.nShow = SW_SHOWNORMAL;
    return ShellExecuteExW(&info) != FALSE;
#else
    std::vector<std::string> line = {program.string()};
    line.insert(line.end(), args.begin(), args.end());
    std::vector<char*> argv = argv_of(line);
    pid_t pid = 0;
    return posix_spawn(&pid, line[0].c_str(), nullptr, nullptr, argv.data(), environ) == 0;
#endif
}

namespace {

// A handle on process `pid`, from which its exit code can be read once it
// ends; none where there is no such handle.
void*
open_child(int64_t pid) {
#if defined(_WIN32)
    return OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, static_cast<DWORD>(pid));
#else
    (void)pid;
    return nullptr;
#endif
}

void
close_child(void* handle) {
#if defined(_WIN32)
    CloseHandle(handle);
#else
    (void)handle;
#endif
}

// The exit code `handle`'s process gave; none while it runs or when it cannot be read.
std::optional<int>
child_code(void* handle) {
#if defined(_WIN32)
    DWORD code = 0;
    if (!GetExitCodeProcess(handle, &code) || code == STILL_ACTIVE) {
        return std::nullopt;
    }
    return static_cast<int>(code);
#else
    (void)handle;
    return std::nullopt;
#endif
}

} // namespace

void
leave_console() {
#if defined(_WIN32)
    FreeConsole();
#endif
}

ExitCode::ExitCode(int64_t pid) : handle_(open_child(pid)) {}

ExitCode::~ExitCode() {
    if (handle_ != nullptr) {
        close_child(handle_);
    }
}

int
ExitCode::of(int reported) const {
    return handle_ == nullptr ? reported : child_code(handle_).value_or(reported);
}

} // namespace loupe
