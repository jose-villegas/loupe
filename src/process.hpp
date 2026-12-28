// Other processes: the tools loupe waits on.
#pragma once

#include <cstdint>
#include <filesystem>
#include <functional>
#include <map>
#include <stop_token>
#include <string>
#include <string_view>
#include <vector>

#include "log/log.hpp"

namespace loupe {

// `args` as the null-ended argv posix_spawn, SDL and autana take: pointers
// into `args`, which must outlive it.
std::vector<char*> argv_of(const std::vector<std::string>& args);
// Variables by name, for a run to have over Loupe's own environment, of which
// it never gets those that name a git repository. On Windows a run, and what it
// starts, looks for no program in the current folder.
using Environment = std::map<std::string, std::string, std::less<>>;
// Whether a run goes on when Loupe ends before it, or ends with it, which Windows alone sees to.
enum class Lifetime : uint8_t { Own, WithLoupe };
// Runs `args` with no shell between, its output into `log` and, as it comes,
// Loupe's log, from the source `log`'s stem; true when it exits 0. A request
// on `stop` ends it, and it counts as failed. `exit_code`, when given, takes
// what it exited with, -1 for one that did not start or was ended. `observe`
// gets each line as log::Tail reads it, and can keep it out of Loupe's log.
// `environment` is never logged. `lifetime` is of the run and all it starts.
bool run_logged(const std::vector<std::string>& args, const std::filesystem::path& log,
                const std::stop_token& stop = {}, int* exit_code = nullptr, const log::Observe& observe = {},
                const Environment& environment = {}, Lifetime lifetime = Lifetime::Own);
// This process's number, and whether one of that number runs.
int64_t own_process();
bool process_runs(int64_t pid);
// The running loupe's own executable; empty when the system does not say.
std::filesystem::path exe_path();
// The system's own `name` (curl, tar): System32's on Windows, the first on
// PATH elsewhere; empty when there is none.
std::filesystem::path system_program(const std::string& name);
// Unpacks `archive` (.zip, .tar.gz) into the folder `into` with the system's
// tar, as run_logged() runs it into `log`; false when there is no tar or it fails.
bool untar(const std::filesystem::path& archive, const std::filesystem::path& into, const std::filesystem::path& log,
           const std::stop_token& stop = {});
// Every `name` (name.exe on Windows) in PATH's absolute folders, in PATH's order.
std::vector<std::filesystem::path> path_programs(const std::string& name);
// Starts `program` with `args` and returns without waiting; on Windows through
// the shell, so a program that asks for elevation gets its UAC prompt. False
// when it did not start.
bool start_unwaited(const std::filesystem::path& program, const std::vector<std::string>& args);

// Leaves this process's console, as Loupe, a GUI program, has none: a console
// program it starts after gets a console window of its own unless started
// without one. Its stdout and stderr still reach a pipe or file they were
// handed. Nothing elsewhere.
void leave_console();

// A child's exit code, held by its pid from while it runs. On Windows a child
// started without a console window (SDL's background process) reports 0
// whatever it exits with; this reads the code it gave. Elsewhere the reported
// code stands.
class ExitCode {
  public:
    explicit ExitCode(int64_t pid);
    ~ExitCode();
    ExitCode(const ExitCode&) = delete;
    ExitCode& operator=(const ExitCode&) = delete;
    ExitCode(ExitCode&&) = delete;
    ExitCode& operator=(ExitCode&&) = delete;
    // Once the child has ended: the code it gave, or `reported` where there is none to read.
    [[nodiscard]] int of(int reported) const;

  private:
    void* handle_ = nullptr;
};

} // namespace loupe
