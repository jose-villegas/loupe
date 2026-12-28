// A folder nothing may be written in, for the tests of what is said then.
#pragma once

#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <string>
#include <system_error>

namespace loupe::test {

// Makes `folder`, in which nobody may make a file or a folder until this goes.
class NoWrite {
  public:
    explicit NoWrite(std::filesystem::path folder) : folder_(std::move(folder)) {
        std::filesystem::create_directories(folder_);
        set(false);
    }

    ~NoWrite() { set(true); }

    NoWrite(const NoWrite&) = delete;
    NoWrite& operator=(const NoWrite&) = delete;
    NoWrite(NoWrite&&) = delete;
    NoWrite& operator=(NoWrite&&) = delete;

    // Whether the system keeps to it, for a file and for a folder: root writes
    // anywhere, and an administrator of Windows may make a folder all the same.
    [[nodiscard]] bool
    holds() const {
        const std::filesystem::path file = folder_ / "file", folder = folder_ / "folder";
        std::error_code error;
        const bool written = std::ofstream(file).is_open();
        const bool made = std::filesystem::create_directory(folder, error);
        std::filesystem::remove(file, error);
        std::filesystem::remove(folder, error);
        return !written && !made;
    }

  private:
    void
    set(bool allowed) const {
#if defined(_WIN32)
        // Everyone, by its number: its name is in the system's language.
        std::filesystem::path native = folder_;
        const std::string line = "icacls \"" + native.make_preferred().string() + "\" "
                                 + (allowed ? "/remove:d *S-1-1-0" : "/deny *S-1-1-0:(WD,AD)") + " >NUL";
        (void)std::system(line.c_str()); // NOLINT(concurrency-mt-unsafe): a test's one thread
#else
        namespace fs = std::filesystem;
        std::error_code error;
        fs::permissions(folder_, fs::perms::owner_write, allowed ? fs::perm_options::add : fs::perm_options::remove,
                        error);
#endif
    }

    std::filesystem::path folder_;
};

} // namespace loupe::test
