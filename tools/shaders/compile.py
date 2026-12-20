#!/usr/bin/env python3
"""Compiles each GLSL shader in src/draw/shaders to the SPIR-V kept beside it.

Loupe is built from the compiled form, mesh.vert.inc beside mesh.vert, so
building it needs no shader compiler. Run this after editing a shader, with
glslang on PATH (Debian's and Ubuntu's glslang-tools):

    compile.py            writes every .inc
    compile.py --check    exit 1 naming each .inc that is not its shader's, the
                          shaders_current test; says SKIP without glslang
"""

from __future__ import annotations

import argparse
import shutil
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

SHADERS = Path(__file__).resolve().parents[2] / "src" / "draw" / "shaders"
STAGES = {".vert", ".frag", ".comp"}
COMPILERS = ("glslang", "glslangValidator")
# SPIR-V's third word names the compiler and its version, which two machines need not share.
GENERATOR = 2
WORDS_A_LINE = 8


def compiled(compiler: str, shader: Path) -> list[int]:
    with tempfile.TemporaryDirectory() as folder:
        out = Path(folder) / "out.spv"
        target = "vulkan1.2" if shader.suffix == ".comp" else "vulkan1.1"
        subprocess.run([compiler, "-V", "-g0", "--target-env", target, "-o", str(out), str(shader)],
                       check=True, stdout=subprocess.DEVNULL)
        data = out.read_bytes()
    words = list(struct.unpack(f"<{len(data) // 4}I", data))
    words[GENERATOR] = 0
    return words


def as_include(words: list[int]) -> str:
    rows = [words[i : i + WORDS_A_LINE] for i in range(0, len(words), WORDS_A_LINE)]
    return "".join(", ".join(f"0x{word:08x}" for word in row) + ",\n" for row in rows)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--check", action="store_true", help="compare instead of writing")
    args = parser.parse_args()
    compiler = next((found for name in COMPILERS if (found := shutil.which(name))), None)
    if compiler is None:
        print("SKIP: no glslang on PATH (Debian's and Ubuntu's glslang-tools)")
        return 0 if args.check else 1
    stale = []
    for shader in sorted(path for path in SHADERS.iterdir() if path.suffix in STAGES):
        kept = shader.with_name(shader.name + ".inc")
        text = as_include(compiled(compiler, shader))
        if not args.check:
            kept.write_text(text, encoding="utf-8", newline="\n")
        elif not kept.is_file() or kept.read_text(encoding="utf-8") != text:
            stale.append(kept.name)
    if stale:
        print(f"not what their shaders compile to: {', '.join(stale)}; run tools/shaders/compile.py")
    return 1 if stale else 0


if __name__ == "__main__":
    sys.exit(main())
