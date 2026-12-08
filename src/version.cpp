#include "version.hpp"

#include <algorithm>
#include <cstddef>
#include <cstdint>

#include "commits.inc"
#include "options.hpp"

namespace loupe {

namespace {

const char*
channel_name(Channel channel) {
    switch (channel) {
        case Channel::Releases: return "release";
        case Channel::Main: return "main build";
        case Channel::None: break;
    }
    return "local build";
}

// An installed copy: the installer's uninstaller beside loupe.
bool
installed_in(const std::filesystem::path& exe_dir) {
#ifdef LOUPE_UNINSTALLER
    std::error_code error;
    return !exe_dir.empty() && std::filesystem::is_regular_file(exe_dir / LOUPE_UNINSTALLER, error);
#else
    (void)exe_dir;
    return false;
#endif
}

} // namespace

BuildId
build_id(const std::filesystem::path& exe_dir) {
    return {.version = LOUPE_VERSION,
            .commit = LOUPE_COMMIT,
            .autana_commit = LOUPE_AUTANA_COMMIT,
            .built_for = Channel::LOUPE_CHANNEL,
            .installed = installed_in(exe_dir)};
}

std::string
version_line(const BuildId& id) {
    return "loupe " + id.version + " (" + id.commit + ", " + channel_name(id.built_for) + ", "
           + (id.installed ? "installed" : "portable") + "), autana " + id.autana_commit;
}

std::optional<std::vector<long long>>
version_parts(const std::string& version) {
    std::vector<long long> parts;
    size_t start = 0;
    while (start <= version.size()) {
        const size_t dot = std::min(version.find('.', start), version.size());
        long long part = 0;
        if (!parse_count(version.substr(start, dot - start), 0, INT32_MAX, &part)) {
            return std::nullopt;
        }
        parts.push_back(part);
        start = dot + 1;
    }
    return parts;
}

} // namespace loupe
