"""The demos' source files as Loupe fetches them (src/project/demo_source.hpp):
one archive a demo, on the release TAG of Loupe's repository.

A demo's copy holds its large source files as Git LFS pointers. Its archive is
named by what the copy lists, each file's SHA-256 and path, so a source that did
not change keeps its archive, and an older Loupe finds the one it was built with.
None is replaced or taken off.

usage: demo_sources.py names AUTANA
       demo_sources.py make AUTANA OUT [--rev REV]
       demo_sources.py publish AUTANA REPO COMMIT OUT
       demo_sources.py fetch AUTANA REPO DEMO OUT

names    prints each demo's archive name; needs no source file
make     writes the archives into OUT and checks them against the pointers; the
         LFS files must be in AUTANA's own store (git lfs fetch)
publish  makes those the release does not have, fetching only their LFS files,
         and uploads them; makes the release at COMMIT when there is none
fetch    downloads DEMO's archive into OUT unless it is there, checks it against
         the pointers and prints its path; needs no account and no LFS. Exits 3
         when the download failed, 1 when what came is not the source
"""

import argparse
import gzip
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import shutil
import subprocess
import sys
import tarfile
import tempfile

TAG = "demo-sources"
ROOT = "launcher/demo/"
POINTER = b"version https://git-lfs.github.com/spec/"
# How many hex digits of its list's SHA-256 name an archive, as demo_source.cpp's KEY_DIGITS.
KEY_DIGITS = 16
SUFFIX = ".tar.gz"
# An upload under way has this after its name: no Loupe asks for a name that ends so.
PART = ".part"
# What fetch exits with when the download failed (tests/doc_shots.cmake).
NOT_DOWNLOADED = 3
# Every source's credit and licence; a demo without it is not published.
LICENCE = "copyright.txt"
NOTES = """The source files of Loupe's demo scenes, which Loupe fetches for Compare with source.

Each archive holds one demo's files with their licence, and is named by them. An older Loupe still asks
for its own, so none is replaced or removed. Loupe itself is on the
[latest release](https://github.com/{repo}/releases/latest)."""


class Refused(Exception):
    """An archive that must not be published, or an answer that is not what was asked for."""


class NotDownloaded(Refused):
    """An archive that did not come: no network, or the release does not have it."""


def run(*command: str) -> bytes:
    done = subprocess.run(command, capture_output=True, check=False)
    if done.returncode != 0:
        raise Refused(f"{' '.join(command)}: exit {done.returncode}: {done.stderr.decode(errors='replace').strip()}")
    return done.stdout


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


class Demo:
    """One demo's source at a commit: each file's path in it, and the bytes git holds."""

    def __init__(self, name: str, blobs: dict[str, bytes]):
        self.name = name
        self.blobs = blobs

    @property
    def archive(self) -> str:
        lines = "".join(f"{sha256(data)}  {path}\n" for path, data in sorted(self.blobs.items(), key=by_bytes))
        return f"{self.name}-source-{sha256(lines.encode())[:KEY_DIGITS]}{SUFFIX}"

    def pointers(self) -> dict[str, tuple[str, int]]:
        """Each file's SHA-256 and size once fetched."""
        found = {}
        for path, data in self.blobs.items():
            if data.startswith(POINTER):
                fields = dict(line.split(" ", 1) for line in data.decode().splitlines())
                found[path] = (fields["oid"].removeprefix("sha256:"), int(fields["size"]))
            else:
                found[path] = (sha256(data), len(data))
        return found


def by_bytes(item: tuple[str, bytes]) -> bytes:
    return item[0].encode()


def demos(autana: Path, rev: str) -> list[Demo]:
    """The demos of the commit `rev` whose source has a file in Git LFS."""
    found: dict[str, dict[str, bytes]] = {}
    listed = run("git", "-C", str(autana), "ls-tree", "-r", "-z", "--name-only", rev, "--", ROOT).decode()
    for path in filter(None, listed.split("\0")):
        parts = PurePosixPath(path.removeprefix(ROOT)).parts
        if len(parts) > 2 and parts[1] == "source":
            found.setdefault(parts[0], {})["/".join(parts[2:])] = run("git", "-C", str(autana), "cat-file", "blob",
                                                                    f"{rev}:{path}")
    return [Demo(name, blobs) for name, blobs in sorted(found.items())
            if any(data.startswith(POINTER) for data in blobs.values())]


def make(demo: Demo, store: Path, out: Path) -> Path:
    """`demo`'s archive in `out`, its LFS files from `store`, checked; the same bytes for the same files."""
    out.mkdir(parents=True, exist_ok=True)
    made = out / demo.archive
    with made.open("wb") as raw, gzip.GzipFile(filename="", mode="wb", fileobj=raw, mtime=0) as compressed:
        with tarfile.open(mode="w", fileobj=compressed, format=tarfile.USTAR_FORMAT) as archive:
            for path, data in sorted(demo.blobs.items(), key=by_bytes):
                if data.startswith(POINTER):
                    oid = demo.pointers()[path][0]
                    held = store / oid[:2] / oid[2:4] / oid
                    if not held.is_file():
                        raise Refused(f"{demo.name}: {path} is not in {store}; git lfs fetch brings it")
                    data = held.read_bytes()
                entry = tarfile.TarInfo(path)
                entry.size = len(data)
                archive.addfile(entry, io.BytesIO(data))
    check(demo, made)
    return made


def check(demo: Demo, archive: Path) -> None:
    """Refuses `archive` unless the system's tar, which Loupe runs, unpacks just `demo`'s files, licence included."""
    if LICENCE not in demo.blobs:
        raise Refused(f"{demo.name}: its source has no {LICENCE}")
    with tempfile.TemporaryDirectory() as folder:
        # Inside its folder: a tar that is not Windows' own reads C: as a computer's name.
        shutil.copyfile(archive, Path(folder) / "archive")
        unpacked = Path(folder) / "files"
        unpacked.mkdir()
        done = subprocess.run(["tar", "-xf", "../archive"], cwd=unpacked, capture_output=True, check=False)
        if done.returncode != 0:
            raise Refused(f"{archive.name} does not unpack: {done.stderr.decode(errors='replace').strip()}")
        files = {path.relative_to(unpacked).as_posix(): path for path in unpacked.rglob("*") if not path.is_dir()}
        wanted = demo.pointers()
        if files.keys() != wanted.keys():
            raise Refused(f"{archive.name}: missing or added: {sorted(files.keys() ^ wanted.keys())}")
        for path, (digest, size) in wanted.items():
            data = files[path].read_bytes()
            if len(data) != size or sha256(data) != digest:
                raise Refused(f"{archive.name}: {path} is not the file its pointer names")


def store_of(autana: Path) -> Path:
    """Where `autana`'s clone keeps its LFS files."""
    common = run("git", "-C", str(autana), "rev-parse", "--path-format=absolute", "--git-common-dir").decode().strip()
    return Path(common) / "lfs" / "objects"


class Release:
    """The release TAG of `repo`, through gh."""

    def __init__(self, repo: str):
        self.repo = repo

    def assets(self) -> dict[str, dict] | None:
        """Its assets by name; none when there is no such release."""
        # Asked of the list of releases: a failed question is then never taken for no release.
        pages = json.loads(run("gh", "api", "--paginate", "--slurp", f"repos/{self.repo}/releases?per_page=100"))
        for release in (each for page in pages for each in page):
            if release["tag_name"] == TAG:
                listed = json.loads(run("gh", "api", "--paginate", "--slurp",
                                        f"repos/{self.repo}/releases/{release['id']}/assets?per_page=100"))
                return {asset["name"]: asset for page in listed for asset in page}
        return None

    def create(self, commit: str) -> None:
        run("gh", "release", "create", TAG, "--repo", self.repo, "--target", commit, "--prerelease", "--latest=false",
            "--title", "Demo sources", "--notes", NOTES.format(repo=self.repo))

    def upload(self, file: Path) -> None:
        run("gh", "release", "upload", TAG, str(file), "--repo", self.repo)

    def delete(self, asset: dict) -> None:
        run("gh", "api", "-X", "DELETE", f"repos/{self.repo}/releases/assets/{asset['id']}")

    def rename(self, asset: dict, name: str) -> None:
        """GitHub refuses a name another asset has."""
        run("gh", "api", "-X", "PATCH", f"repos/{self.repo}/releases/assets/{asset['id']}", "-f", f"name={name}")


def upload(release: Release, archive: Path) -> None:
    """`archive` on `release`: under a name no Loupe asks for until GitHub has all of it."""
    part = archive.with_name(archive.name + PART)
    archive.replace(part)
    try:
        release.upload(part)
        sent = (release.assets() or {}).get(part.name)
        digest = "sha256:" + sha256(part.read_bytes())
        if sent is None or sent.get("state") != "uploaded" or sent.get("digest") != digest:
            raise Refused(f"{part.name} did not arrive whole: GitHub has {sent}, not {digest}")
        release.rename(sent, archive.name)
    except Refused:
        sent = (release.assets() or {}).get(part.name)
        if sent is not None:
            release.delete(sent)
        raise


def publish(autana: Path, release: Release, commit: str, out: Path, fetch) -> list[str]:
    """Puts the archives `release` lacks on it, their LFS files got by `fetch`; their names."""
    assets = release.assets()
    lacking = [demo for demo in demos(autana, "HEAD") if demo.archive not in (assets or {})]
    if not lacking:
        return []
    fetch(autana, lacking)
    # All made and checked before the first goes up.
    made = [make(demo, store_of(autana), out) for demo in lacking]
    if assets is None:
        release.create(commit)
    for archive in made:
        left = (assets or {}).get(archive.name + PART)
        if left is not None:  # an upload that ended part way
            release.delete(left)
        upload(release, archive)
    return [archive.name for archive in made]


def fetch_lfs(autana: Path, lacking: list[Demo]) -> None:
    # autana's .lfsconfig leaves them out of every fetch: -X "" takes that back.
    include = ",".join(f"{ROOT}{demo.name}/source/**" for demo in lacking)
    run("git", "-C", str(autana), "lfs", "fetch", "-I", include, "-X", "", "origin", "HEAD")


def download(url: str, file: Path) -> None:
    try:
        run("curl", "-fsSL", "--retry", "3", "--connect-timeout", "20", "--max-time", "300", "-o", str(file), url)
    except (Refused, FileNotFoundError) as failed:
        raise NotDownloaded(str(failed)) from failed


def fetch(demo: Demo, repo: str, out: Path, get=download) -> Path:
    """`demo`'s archive in `out`, got by `get` from `repo`'s release once and checked before it takes its name."""
    archive = out / demo.archive
    if not archive.is_file():
        out.mkdir(parents=True, exist_ok=True)
        part = out / (demo.archive + PART)
        get(f"https://github.com/{repo}/releases/download/{TAG}/{demo.archive}", part)
        check(demo, part)
        part.replace(archive)
    return archive


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    names = commands.add_parser("names")
    names.add_argument("autana", type=Path)
    making = commands.add_parser("make")
    making.add_argument("autana", type=Path)
    making.add_argument("out", type=Path)
    making.add_argument("--rev", default="HEAD")
    publishing = commands.add_parser("publish")
    publishing.add_argument("autana", type=Path)
    publishing.add_argument("repo")
    publishing.add_argument("commit")
    publishing.add_argument("out", type=Path)
    fetching = commands.add_parser("fetch")
    fetching.add_argument("autana", type=Path)
    fetching.add_argument("repo")
    fetching.add_argument("demo")
    fetching.add_argument("out", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "names":
            for demo in demos(args.autana, "HEAD"):
                print(demo.archive)
        elif args.command == "make":
            for demo in demos(args.autana, args.rev):
                made = make(demo, store_of(args.autana), args.out)
                print(f"{made.name}: {len(demo.blobs)} files, {made.stat().st_size} bytes")
        elif args.command == "fetch":
            wanted = next((demo for demo in demos(args.autana, "HEAD") if demo.name == args.demo), None)
            if wanted is None:
                raise Refused(f"{args.autana} has no demo {args.demo} with a source in Git LFS")
            print(fetch(wanted, args.repo, args.out).as_posix())
        else:
            done = publish(args.autana, Release(args.repo), args.commit, args.out, fetch_lfs)
            print("\n".join(f"published {name}" for name in done) or f"{TAG} has every demo's source")
    except Refused as refused:
        print(f"demo_sources: {refused}", file=sys.stderr)
        return NOT_DOWNLOADED if isinstance(refused, NotDownloaded) else 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
