// Other processes: the tools loupe waits on.
#pragma once

#include <filesystem>
#include <stop_token>
#include <string>
#include <vector>

namespace loupe {

// Runs `args` with no shell between, its output into `log` and, as it comes,
// Loupe's log, from the source `log`'s stem; true when it exits 0. A request
// on `stop` ends it, and it counts as failed.
bool run_logged(const std::vector<std::string>& args, const std::filesystem::path& log,
                const std::stop_token& stop = {});
// The running loupe's own executable; empty when the system does not say.
std::filesystem::path exe_path();
// The system's own `name` (curl, tar): System32's on Windows, the first on
// PATH elsewhere; empty when there is none.
std::filesystem::path system_program(const std::string& name);
// Every `name` (name.exe on Windows) in PATH's absolute folders, in PATH's order.
std::vector<std::filesystem::path> path_programs(const std::string& name);
// Starts `program` with `args` and returns without waiting; on Windows through
// the shell, so a program that asks for elevation gets its UAC prompt. False
// when it did not start.
bool start_unwaited(const std::filesystem::path& program, const std::vector<std::string>& args);

} // namespace loupe
