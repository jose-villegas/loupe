# Release

`project(loupe VERSION ...)` in `CMakeLists.txt` is the one version. Bump it, merge,
then push the tag `v<version>` on that commit. `.github/workflows/build.yml`
runs the `release` workflow preset on Windows and Linux, unpacks each download
into an empty folder and renders every sample in it with nothing on `PATH`
(`tools/ci/package_smoke.sh`), and on Windows installs the setup silently,
renders every sample from the installed `loupe.exe`, uninstalls it and checks
that no file, shortcut or registry key is left (`tools/ci/installer_smoke.sh`).
It then attaches the downloads to the tag's
GitHub Release, and refuses a tag that names another version. Every pull
request and nightly run builds and smoke-tests the downloads the same way,
without publishing them. A tag `v<version>-rc.1` publishes a pre-release whose
files and `--version` still name `<version>`.

Windows setup checks the destination and any previous installation before
running the old uninstaller. Setup and `Uninstall.exe` wait up to four seconds
for Loupe to exit. If it is still running, `/S` returns 32 without a dialog.
`Uninstall.exe` checks before starting NSIS's `RemoveLoupe.exe` because the
standard NSIS uninstaller returns success when it launches its temporary copy.

A push to `main` or a direct dispatch of `build.yml` on `main` builds the
downloads with `-DLOUPE_CHANNEL=Main` and puts them on the `main-build`
pre-release (`tools/ci/publish_main.sh`). The tag moves to the built commit,
the files keep their names, and the notes list the pull requests since the
latest release. After a green nightly moves the autana pin on `main`, it
dispatches `build.yml` to republish `main-build` with that pin.

The demos' sources, which Loupe fetches for Compare, are on a pre-release of
their own, `demo-sources`. On `main`, the `Demo sources` job
(`tools/ci/demo_sources.py publish`) names each demo's archive by its files and
makes only those the release lacks, so Git LFS is read once for each change of
a source. It checks every file against its pointer before the upload, and gives
an archive its name only once GitHub has all of it. An archive is never replaced
or removed: an older Loupe still asks for its own.
