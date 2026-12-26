// The loader must reject incompatible tables before dispatching any calls.
#include "engine/autana.hpp"
#include "engine/renderer.hpp"

#include <cstdio>
#include <vector>

int
main() {
    std::string why;
    const auto bundled = loupe::bundled_renderer(&why);
    if (!bundled) {
        std::fprintf(stderr, "%s\n", why.c_str());
        return 1;
    }
    render_library_t table = loupe::engine();
    const auto refused = [&table](const char* reason) {
        const auto error = loupe::incompatibility(table);
        return error.find("not compatible with this Loupe version") != std::string::npos
               && error.find(reason) != std::string::npos;
    };
    ++table.interface_number;
    if (!refused("update Loupe")) {
        return 1;
    }
    --table.interface_number;
    std::vector<size_t> layout(std::begin(render_layout), std::end(render_layout));
    table.layout = layout.data();
    ++layout.front();
    if (!refused("layout")) {
        return 1;
    }
    --layout.front();
    ++layout.back();
    return refused("layout") ? 0 : 1;
}
