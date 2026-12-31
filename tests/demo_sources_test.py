"""The demos' source archives (tools/ci/demo_sources.py), on a repository made
here and a release kept in memory: an archive's name is the one Loupe asks for,
one is made only when its source changed, checked before it goes up, never
replaces another, and a failed or half upload leaves none Loupe would take.

usage: demo_sources_test.py [AUTANA DEMO_SOURCE_TEST]

With both, the names are also compared with those DEMO_SOURCE_TEST --names
gives for the demos this build carries.
"""

import hashlib
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools" / "ci"))
sys.dont_write_bytecode = True  # no __pycache__ in the source tree
import demo_sources  # noqa: E402

MESH = b"v 0 0 0\n" * 5000


def git(repo: Path, *args: str) -> str:
    return subprocess.run(["git", "-C", str(repo), "-c", "user.name=t", "-c", "user.email=t@example.invalid",
                           "-c", "core.autocrlf=false", *args], check=True, capture_output=True).stdout.decode()


class FakeRelease:
    """A release in memory: `half` cuts each upload short, `breaks` fails it."""

    def __init__(self):
        self.held = None
        self.half = self.breaks = False
        self.uploads = 0

    def assets(self):
        return None if self.held is None else dict(self.held)

    def create(self, _commit):
        assert self.held is None
        self.held = {}

    def upload(self, file):
        self.uploads += 1
        data = file.read_bytes()[: 100 if self.half or self.breaks else None]
        assert file.name not in self.held
        self.held[file.name] = {"id": file.name, "name": file.name, "state": "starter" if self.breaks else "uploaded",
                                "digest": "sha256:" + hashlib.sha256(data).hexdigest()}
        if self.breaks:
            raise demo_sources.Refused("the connection ended")

    def delete(self, asset):
        del self.held[asset["id"]]

    def rename(self, asset, name):
        if name in self.held:
            raise demo_sources.Refused("already_exists")
        self.held[name] = {**self.held.pop(asset["id"]), "id": name, "name": name}


class Published(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.repo = Path(folder.name) / "autana"
        self.out = Path(folder.name) / "out"
        self.repo.mkdir()
        git(self.repo, "init", "-q")
        self.write("attic/source/copyright.txt", b"Free to use.\n")
        self.write("attic/source/maps/wood.png", b"wood", lfs=True)
        self.write("plain/source/plain.obj", MESH)
        self.commit(MESH)
        self.release = FakeRelease()
        self.fetched = []

    def write(self, path, data, lfs=False):
        file = self.repo / demo_sources.ROOT / path
        file.parent.mkdir(parents=True, exist_ok=True)
        if lfs:
            oid = hashlib.sha256(data).hexdigest()
            held = demo_sources.store_of(self.repo) / oid[:2] / oid[2:4] / oid
            held.parent.mkdir(parents=True, exist_ok=True)
            held.write_bytes(data)
            data = f"version https://git-lfs.github.com/spec/v1\noid sha256:{oid}\nsize {len(data)}\n".encode()
        file.write_bytes(data)

    def commit(self, mesh):
        self.write("attic/source/attic.obj", mesh, lfs=True)
        git(self.repo, "add", "-A")
        git(self.repo, "commit", "-q", "-m", "demos")

    def publish(self):
        return demo_sources.publish(self.repo, self.release, "c0ffee", self.out,
                                    lambda _autana, lacking: self.fetched.append([demo.name for demo in lacking]))

    def refused(self, reason):
        with self.assertRaisesRegex(demo_sources.Refused, reason):
            self.publish()

    def test_once_per_source(self):
        first = self.publish()
        self.assertEqual(len(first), 1, "a demo without LFS files has no archive")
        self.assertRegex(first[0], r"^attic-source-[0-9a-f]{16}\.tar\.gz$")
        self.assertEqual(list(self.release.held), first)
        self.assertEqual(self.publish(), [])
        self.assertEqual((self.release.uploads, len(self.fetched)), (1, 1), "an unchanged source costs no LFS and no upload")
        self.commit(MESH + b"# new\n")
        second = self.publish()
        self.assertNotEqual(second, first)
        self.assertEqual(set(self.release.held), {*first, *second}, "the older one stays")

    def test_same_bytes(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        store = demo_sources.store_of(self.repo)
        made = [demo_sources.make(demo, store, self.out / each).read_bytes() for each in ("a", "b")]
        self.assertEqual(*made)

    def test_failed_uploads_leave_nothing(self):
        for fault, reason in (("half", "did not arrive whole"), ("breaks", "connection ended")):
            setattr(self.release, fault, True)
            self.refused(reason)
            self.assertEqual(self.release.held, {})
            setattr(self.release, fault, False)
        self.assertEqual(len(self.publish()), 1, "the next run puts it up")

    def test_a_run_that_was_killed(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        part = demo.archive + demo_sources.PART
        self.release.held = {part: {"id": part, "name": part, "state": "starter", "digest": None}}
        self.assertEqual(self.publish(), [demo.archive])
        self.assertEqual(list(self.release.held), [demo.archive], "its half upload is gone")

    def test_never_replaced(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        there = {"id": demo.archive, "name": demo.archive, "state": "uploaded", "digest": "another's"}
        self.release.held = {demo.archive: there}
        self.assertEqual(self.publish(), [])
        self.assertEqual(self.release.held, {demo.archive: there})
        # One that came while this run was making its own.
        archive = demo_sources.make(demo, demo_sources.store_of(self.repo), self.out)
        with self.assertRaisesRegex(demo_sources.Refused, "already_exists"):
            demo_sources.upload(self.release, archive)
        self.assertEqual(self.release.held, {demo.archive: there})

    def test_bad_sources_are_not_made(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        oid = demo.pointers()["attic.obj"][0]
        held = demo_sources.store_of(self.repo) / oid[:2] / oid[2:4] / oid
        held.write_bytes(MESH[:-1] + b"!")
        self.refused("attic.obj is not the file its pointer names")
        held.unlink()
        self.refused("attic.obj is not in")
        held.write_bytes(MESH)
        git(self.repo, "rm", "-q", demo_sources.ROOT + "attic/source/copyright.txt")
        git(self.repo, "commit", "-q", "-m", "no licence")
        self.refused("no copyright.txt")
        self.assertIsNone(self.release.held, "nothing was made or uploaded")

    def test_fetched_once_and_checked(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        data = demo_sources.make(demo, demo_sources.store_of(self.repo), self.out).read_bytes()
        kept = self.out / "kept"
        asked = []

        def get(sent):
            return lambda url, file: (asked.append(url), file.write_bytes(sent))

        with self.assertRaisesRegex(demo_sources.Refused, "does not unpack"):
            demo_sources.fetch(demo, "a/b", kept, get(data[:-200]))
        self.assertFalse((kept / demo.archive).exists(), "one cut short is not kept")
        for _ in range(2):
            self.assertEqual(demo_sources.fetch(demo, "a/b", kept, get(data)).read_bytes(), data)
        self.assertEqual(asked, [f"https://github.com/a/b/releases/download/{demo_sources.TAG}/{demo.archive}"] * 2,
                         "the one kept is not asked for again")

    def test_checked_after_packing(self):
        demo, = demo_sources.demos(self.repo, "HEAD")
        archive = demo_sources.make(demo, demo_sources.store_of(self.repo), self.out)
        fewer = demo_sources.Demo("attic", {**demo.blobs, "more.obj": b"v"})
        with self.assertRaisesRegex(demo_sources.Refused, "missing or added: .'more.obj'"):
            demo_sources.check(fewer, archive)
        archive.write_bytes(archive.read_bytes()[:-200])
        with self.assertRaisesRegex(demo_sources.Refused, "does not unpack"):
            demo_sources.check(demo, archive)


class Names(unittest.TestCase):
    autana = asked = None

    def test_the_ones_loupe_asks_for(self):
        if self.autana is None:
            self.skipTest("no AUTANA given")
        said = subprocess.run([self.asked, "--names"], check=True, capture_output=True).stdout.decode().split()
        made = [demo.archive for demo in demo_sources.demos(Path(self.autana), "HEAD")]
        self.assertGreater(len(made), 0)
        self.assertEqual(said, [demo_sources.TAG, *made])


if __name__ == "__main__":
    if len(sys.argv) > 2:
        Names.autana, Names.asked = sys.argv[1:3]
        del sys.argv[1:3]
    unittest.main()
