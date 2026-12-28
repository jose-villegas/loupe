# Build

You need GCC (MinGW-w64 on Windows), CMake 3.25 or newer and the Python
autana's pack tool runs on (`third_party/autana/scripts/lib/python-min-version`);
without the tests, `-DLOUPE_PINNED_TOOLS=OFF -DBUILD_TESTING=OFF` builds a Loupe
that needs no Python to build, and finds one when it opens a `.scene.toml`.
On Linux, also the packages in `tools/ci/linux-packages.txt`, which
`tools/ci/install-linux-packages.sh` installs. The window draws through Vulkan,
loaded when it opens, so the build needs no Vulkan SDK.

```bash
git clone --recurse-submodules https://github.com/jose-villegas/loupe
cd loupe
pip install -r tools/ci/requirements.txt
cmake --workflow --preset default
```

The clone's `--recurse-submodules` also fetches what autana's mesh importer is
built from. A Loupe built without it imports no mesh, and configuring says what to run.

`cmake --preset default -DAUTANA_DIR=<path>` configures against another autana checkout instead of the submodule.

| Option | Default | Does |
|---|---|---|
| `LOUPE_PINNED_TOOLS` | `ON` | builds a `.scene.toml`'s pack with the pinned checkout's `build_pack.py`, on the Python and git found while configuring; `OFF`, as the downloads are, finds the checkout, Python and git when it runs ([Render a scene](../render/Render-a-Scene.md)). Python is needed to build while this or `LOUPE_SAMPLES` is `ON` |
| `LOUPE_CARRIED_PYTHON` | `OFF` | carries a Python with the packages autana's tools import, which the bundled autana runs on (`cmake/carried_python.json` pins what it is made of, fetched on the first build); the `release` preset turns it on. It takes `LOUPE_PINNED_TOOLS` `OFF` |
| `LOUPE_SAMPLES` | `OFF` | installs ready-made packs for Sponza, Bistro and Capybara in Sponza; the `release` preset turns it on |
| `LOUPE_STORYBOARD` | `OFF` | builds `loupe-storyboard` with Dear ImGui's test engine ([Recipes](../development/Recipes.md)); the development presets turn it on, the downloads never do |
| `LOUPE_LATIN_MODERN` | `ON` | draws the panels in Latin Modern Sans and Mono; `OFF`, in ImGui's own font |
| `LOUPE_CHANNEL` | `None` | where the build's updates come from: `Releases`, each tagged release; `Main`, the rolling build of main; `None`, a local build, which never updates |
