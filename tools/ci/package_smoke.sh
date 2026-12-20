#!/bin/sh
# Unpacks a download (cpack's .zip or .tar.gz) into an empty folder, or takes a
# folder it was installed into, and renders every sample in it with -o, on a
# PATH that holds nothing: no compiler runtime, no Python, only what the
# download and the system carry. An unpacked archive's loupe says it is portable.
# Then its pack tool: sponza's .scene.toml from the demo scenes the download
# carries, laid out as a demo project lays them, renders with the autana it
# carries, unpacked into the package cache, on the runner's Python; on the
# empty PATH, -o refuses it, naming the missing Python. Last, a scene drawing a
# mesh of its own renders with Python alone on PATH: the importer's libraries
# came built.
#
# usage: tools/ci/package_smoke.sh ARCHIVE|FOLDER OUT_DIR
set -eu

out=$2
rm -rf "$out"
mkdir -p "$out/renders" "$out/empty-path"
if [ -d "$1" ]; then
    root=$1
else
    root=$out/unpacked
    archive=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
    mkdir "$root"
    (cd "$root" && cmake -E tar xf "$archive")
fi

loupe=$(find "$root" -type f \( -name loupe -o -name loupe.exe \))
[ -n "$loupe" ] || { echo "package_smoke: no loupe in $1" >&2; exit 1; }
samples=$(find "$root" -type f -path '*/scenes/*.apak' | sort)
[ "$(echo "$samples" | wc -l)" -eq 3 ] || { echo "package_smoke: expected three samples in $1" >&2; exit 1; }
# The autana it carries, whose tools build a .scene.toml's pack.
[ -n "$(find "$root" -type f -path '*/packages/autana-*.tar.gz' ! -name 'autana-demos-*')" ] ||
    { echo "package_smoke: no autana package in $1" >&2; exit 1; }
# The demo scenes a demo project copies.
demos=$(find "$root" -type f -path '*/packages/autana-demos-*.tar.gz')
[ -n "$demos" ] || { echo "package_smoke: no demo scenes in $1" >&2; exit 1; }
# The firmware's own packs, beside the samples, so a board's stream waits for none.
[ -n "$(find "$root" -type f -path '*/firmware/built-for')" ] ||
    { echo "package_smoke: no firmware packs in $1" >&2; exit 1; }

# On Linux, the C library is the only shared library loupe links; SDL loads
# the display's own at run time.
if [ "$(uname -s)" = Linux ] && ldd "$loupe" >"$out/ldd.txt" 2>&1; then
    if grep -vE 'linux-vdso|ld-linux|lib(c|m|dl|pthread|rt)\.so' "$out/ldd.txt"; then
        echo "package_smoke: loupe links more than the C library, above" >&2
        exit 1
    fi
fi
version=$(env PATH="$out/empty-path" "$loupe" --version)
echo "$version"
if [ ! -d "$1" ]; then
    case "$version" in *", portable), "*) ;; *) echo "package_smoke: an unpacked $1 is not portable" >&2; exit 1 ;; esac
fi
for sample in $samples; do
    image="$out/renders/$(basename "$(dirname "$sample")")-$(basename "$sample" .apak).bmp"
    env PATH="$out/empty-path" "$loupe" "$sample" -o "$image"
    [ "$(head -c 2 "$image")" = BM ] || { echo "package_smoke: $image is not a BMP" >&2; exit 1; }
    echo "package_smoke: $(basename "$sample") rendered"
done

mkdir "$out/demos"
demos=$(cd "$(dirname "$demos")" && pwd)/$(basename "$demos")
(cd "$out/demos" && cmake -E tar xf "$demos" && echo "# marks autana's layout" >launcher/bakes.lock)
scene=$(cd "$out/demos/launcher/demo/sponza" && pwd)/sponza.scene.toml
if command -v cygpath >/dev/null 2>&1; then
    scene=$(cygpath -m "$scene")
fi
image="$out/renders/sponza.scene.bmp"
"$loupe" "$scene" -o "$image"
[ "$(head -c 2 "$image")" = BM ] || { echo "package_smoke: $image is not a BMP" >&2; exit 1; }
echo "package_smoke: sponza.scene.toml rendered"
image="$out/renders/sponza.scene-missing.bmp"
if env PATH="$out/empty-path" "$loupe" "$scene" -o "$image" 2>"$out/missing.txt"; then
    echo "package_smoke: with no Python, loupe rendered $scene" >&2
    exit 1
fi
if ! grep -q "Python [0-9.]* or newer on PATH" "$out/missing.txt" || [ -e "$image" ]; then
    cat "$out/missing.txt" >&2
    echo "package_smoke: with no Python, loupe did not say so, or wrote an image" >&2
    exit 1
fi
echo "package_smoke: with no Python, sponza.scene.toml refused, naming it"

mkdir "$out/own"
cp "$(dirname "$0")/../../tests/stories/authoring/mesh/"shape.* "$out/own"
printf '[source]\npath = "shape.obj"\ncredit = "Loupe"\n\n[output]\nname = "shape"\n' >"$out/own/shape.import.toml"
printf '[[objects]]\nname = "camera"\nposition = [0.0, 1.0, 5.0]\n\n[objects.camera]\n\n' >"$out/own/own.scene.toml"
printf '[[objects]]\nname = "shape"\n\n[objects.mesh_renderer]\nmesh = "shape.import.toml"\n' >>"$out/own/own.scene.toml"
scene=$(cd "$out/own" && pwd)/own.scene.toml
if command -v cygpath >/dev/null 2>&1; then
    scene=$(cygpath -m "$scene")
fi
image="$out/renders/own.scene.bmp"
python_only=$(dirname "$(command -v python3 || command -v python)")
for compiler in cc c++ gcc g++ clang; do
    [ ! -e "$python_only/$compiler" ] && [ ! -e "$python_only/$compiler.exe" ] ||
        { echo "package_smoke: $compiler is beside Python in $python_only, so this would not show it is not needed" >&2; exit 1; }
done
env PATH="$python_only" "$loupe" "$scene" -o "$image"
[ "$(head -c 2 "$image")" = BM ] || { echo "package_smoke: $image is not a BMP" >&2; exit 1; }
echo "package_smoke: a scene's own mesh imported and rendered"
