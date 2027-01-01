# Download

Each [release](https://github.com/jose-villegas/loupe/releases) has three
downloads, unsigned, so Windows SmartScreen warns on their first run. Each holds
Sponza, Bistro and Capybara in Sponza, to edit and as ready-made packs: the start panel's
**Open demo project** copies them to a folder you pick
([the demo project](../editor/Projects.md#the-demo-project)).

Nothing else needs installing but a Vulkan driver, for the window. Each download
carries the autana tools that build scenes and import
[meshes of your own](../reference/windows/Project.md#what-comes-in-is-imported), and the
Python they run on, which is Loupe's alone: it is not put on `PATH`, and one
installed here is left as it is ([Render a scene](../render/Render-a-Scene.md)).
A mesh whose import sets `alpha_mask`, `walls` or `bodies` needs Mitsuba, which is
not carried, and autana makes none on Windows.

| Download | Holds | To run it |
|---|---|---|
| `loupe-<version>-windows-portable.zip` | `loupe.exe`, `scenes/`, `packages/` (the autana, its Python and the demo scenes it carries), `LICENSE` and the licences of what it is built with | unzip anywhere and run `loupe.exe` |
| `loupe-<version>-windows-setup.exe` | the same files, installed into Program Files with a Start menu entry and a desktop shortcut; `.apak` files then open in Loupe | run it; uninstall from Windows' installed apps, which removes the shortcuts and the `.apak` association too |
| `loupe-<version>-linux-x86_64.tar.gz` | `bin/loupe`, and in `share/` the samples, the autana, its Python and the demo scenes it carries, `applications/loupe.desktop` and the icon | run `bin/loupe` where it lands, or copy `bin/` and `share/` into `~/.local` to list Loupe among the desktop's applications |

The Linux build is made on Ubuntu 24.04 with GCC's runtime linked in, so it
needs only glibc 2.39 or newer, X11 or Wayland, and a Vulkan driver.

The [main build](https://github.com/jose-villegas/loupe/releases/tag/main-build)
pre-release holds the downloads built from Loupe's `main` with its autana
pin. A green nightly can move that pin to the autana commit it tested and
republish the downloads. The files use `main` in place of the version
(`loupe-main-windows-portable.zip`), so the links stay the same.

About, on the window's menu bar, or `loupe --version`, names the build:

```text
loupe 0.2.1 (1a2b3c4d5, main build, portable), autana 262e7d0ab
```

| Part | Says |
|---|---|
| `0.2.1` | the version |
| `1a2b3c4d5` | Loupe's commit |
| `main build` | the channel it was built for: `release` from a version tag, `main build` from `main`, `local build` from anywhere else (`-DLOUPE_CHANNEL=None`, the default) |
| `portable` | `installed` for the setup's copy, else `portable` |
| `262e7d0ab` | the autana commit it was built against |

## Updates

A downloaded Loupe keeps itself current. About's **Updates** picks what it
follows; each copy starts on its own channel, and a local build never updates.

| Updates | Takes |
|---|---|
| Off | nothing |
| Official releases | the latest release, when its version is higher than this copy's |
| Main builds | the main build, when it is of another commit than this copy |

Each time the window opens, and when About's **Check now** is pressed, Loupe
asks GitHub in the background. A newer build is downloaded, checked against
GitHub's SHA-256 digest of the file and kept in Loupe's settings folder
(`%APPDATA%\autana\loupe` or `~/.local/share/autana/loupe`), each copy's apart
by the folder it is installed in, so a portable copy and an installed one never
clear each other's.

About shows where it stands: checking, up to date, downloading, ready or failed
with its reason. While a build is ready, the menu bar's item reads
**About (update ready)**, and About's **Restart to update** closes Loupe,
then puts it in and starts it:

| Copy | Restart to update |
|---|---|
| Portable | its files are replaced, the running `loupe` renamed aside until the next start, and the new `loupe` started |
| Installed | the new setup runs silently, asking Windows for permission once, and starts Loupe when done |

A build never restarted for stays ready; closing the window leaves this copy as
it is. The next start's About says what it was updated to, or that the update
did not go in. Loupe downloads and unpacks with the system's own `curl` and
`tar`, nothing ever pops up, and every step is logged to the Console and
`loupe.log` in the settings folder.

![About with a main build ready: Check now and Restart to update](../shots/about.png)

Runs with `-o`, `--video` or `--ticks` never update.
About's controls and states are in [About](../reference/windows/About.md).
