// The package cache: not written yet; every call fails.
#include <filesystem>
#include <stop_token>
#include <string>

#include "packages/packages.hpp"

namespace loupe::packages {

Version
bundled() {
    return {"autana", ""};
}

std::filesystem::path
cache_root() {
    return {};
}

std::filesystem::path
cached(const Version& version) {
    return cache_root() / (version.package + "@" + version.commit);
}

std::filesystem::path
archive(const Version&) {
    return {};
}

bool
ensure_cached(const Version&, std::string* why, const std::stop_token&) {
    *why = "no package cache";
    return false;
}

bool
ensure_unpacked(const std::filesystem::path&, const std::filesystem::path&, std::string* why,
                const std::stop_token&) {
    *why = "no package cache";
    return false;
}

void
prune(const Version&) {}

void
prune_in(const std::filesystem::path&, const Version&) {}

} // namespace loupe::packages
