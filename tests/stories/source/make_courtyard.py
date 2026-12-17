#!/usr/bin/env python3
"""Writes courtyard.gltf beside this file: the made-up source the recipes open.

A paved yard between two walls, with eight columns, a fountain and a lattice
fence whose holes are cut out of its image. The mesh and the images are inside
the file. Run it again after editing it; the same code writes the same bytes.
"""

from __future__ import annotations

import base64
import json
import math
import struct
import zlib
from pathlib import Path

OUT = Path(__file__).with_name("courtyard.gltf")
COLUMN_SIDES = 16
FLOAT, UINT = 5126, 5125


def png(size: int, texel) -> bytes:
    """A size x size RGBA image, texel(x, y) its colours."""
    rows = b"".join(b"\0" + b"".join(bytes(texel(x, y)) for x in range(size)) for y in range(size))
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b""))


def paving(x: int, y: int) -> tuple[int, int, int, int]:
    seam = x % 16 == 0 or y % 16 == 0
    shade = 110 if seam else 170 + 14 * ((x // 16 + y // 16) % 2)
    return shade, shade - 8, shade - 24, 255


def lattice(x: int, y: int) -> tuple[int, int, int, int]:
    bar = (x + y) % 16 < 5 or (x - y) % 16 < 5
    return (96, 62, 34, 255) if bar else (96, 62, 34, 0)


def quad(corners: list, normal: tuple, repeat: tuple = (1.0, 1.0)) -> list:
    u, v = repeat
    uvs = [(0, v), (u, v), (u, 0), (0, 0)]
    made = [(*corners[i], *normal, *uvs[i]) for i in range(4)]
    return [made[i] for i in (0, 1, 2, 0, 2, 3)]


# A box's faces but its floor: each corner as (x, y, z) of 0 for lo, 1 for hi, and the face's normal.
BOX_FACES = [(((0, 0, 1), (1, 0, 1), (1, 1, 1), (0, 1, 1)), (0, 0, 1)),
             (((1, 0, 0), (0, 0, 0), (0, 1, 0), (1, 1, 0)), (0, 0, -1)),
             (((1, 0, 1), (1, 0, 0), (1, 1, 0), (1, 1, 1)), (1, 0, 0)),
             (((0, 0, 0), (0, 0, 1), (0, 1, 1), (0, 1, 0)), (-1, 0, 0)),
             (((0, 1, 1), (1, 1, 1), (1, 1, 0), (0, 1, 0)), (0, 1, 0))]


def box(lo: tuple, hi: tuple) -> list:
    corner = lambda picks: tuple((lo, hi)[pick][axis] for axis, pick in enumerate(picks))  # noqa: E731
    return [made for picks, normal in BOX_FACES for made in quad([corner(c) for c in picks], normal)]


def column(x: float, z: float, radius: float, y0: float, y1: float) -> list:
    corners = []
    for side in range(COLUMN_SIDES):
        a, b = (2 * math.pi * (side + step) / COLUMN_SIDES for step in (0, 1))
        (ca, sa), (cb, sb) = (math.cos(a), math.sin(a)), (math.cos(b), math.sin(b))
        at = lambda c, s, y: (x + radius * c, y, z + radius * s)  # noqa: E731
        ring = [(*at(cb, sb, y0), cb, 0, sb, 0, 1), (*at(ca, sa, y0), ca, 0, sa, 1, 1),
                (*at(ca, sa, y1), ca, 0, sa, 1, 0), (*at(cb, sb, y1), cb, 0, sb, 0, 0)]
        corners += [ring[i] for i in (0, 1, 2, 0, 2, 3)]
        corners += [(x, y1, z, 0, 1, 0, 0, 0), (*at(cb, sb, y1), 0, 1, 0, 0, 0), (*at(ca, sa, y1), 0, 1, 0, 0, 0)]
    return corners


def main() -> None:
    stone, plaster, wood, ground = range(4)
    objects = [("Ground", ground, quad([(-6, 0, 6), (6, 0, 6), (6, 0, -6), (-6, 0, -6)], (0, 1, 0), (3, 3))),
               ("Wall_Back", plaster, box((-6, 0, -6.4), (6, 4, -6))),
               ("Wall_Left", plaster, box((-6.4, 0, -6.4), (-6, 4, 6)))]
    for i in range(8):
        along = -4.5 + 3 * (i % 4)
        x, z = (along, -4.5) if i < 4 else (-4.5, along + 3)
        objects.append((f"Column_{i + 1}", stone, column(x, z, 0.3, 0, 3) + box((x - 0.42, 3, z - 0.42), (x + 0.42, 3.3, z + 0.42))))
    objects.append(("Fountain", stone, column(1.5, 1, 1.4, 0, 0.5) + column(1.5, 1, 0.25, 0.5, 1.6) + column(1.5, 1, 0.6, 1.6, 1.75)))
    objects.append(("Fence", wood, quad([(5.8, 0, 6), (5.8, 0, -6), (5.8, 1.6, -6), (5.8, 1.6, 6)], (-1, 0, 0), (8, 1))))

    data, views, accessors, meshes, nodes = b"", [], [], [], []
    def add_view(blob: bytes, **more) -> int:
        nonlocal data
        data += b"\0" * (-len(data) % 4)
        views.append({"buffer": 0, "byteOffset": len(data), "byteLength": len(blob), **more})
        data += blob
        return len(views) - 1
    for name, material, corners in objects:
        corners = [tuple(round(float(value), 4) for value in corner) for corner in corners]
        order = list(dict.fromkeys(corners))
        at = {corner: i for i, corner in enumerate(order)}
        vertices = add_view(b"".join(struct.pack("<8f", *corner) for corner in order), byteStride=32)
        indices = add_view(b"".join(struct.pack("<I", at[corner]) for corner in corners))
        xyz = list(zip(*order))[:3]
        first = len(accessors)
        accessors.append({"bufferView": vertices, "componentType": FLOAT, "count": len(order), "type": "VEC3",
                          "min": [min(axis) for axis in xyz], "max": [max(axis) for axis in xyz]})
        accessors.append({"bufferView": vertices, "byteOffset": 12, "componentType": FLOAT, "count": len(order), "type": "VEC3"})
        accessors.append({"bufferView": vertices, "byteOffset": 24, "componentType": FLOAT, "count": len(order), "type": "VEC2"})
        accessors.append({"bufferView": indices, "componentType": UINT, "count": len(corners), "type": "SCALAR"})
        meshes.append({"name": name, "primitives": [{"attributes": {"POSITION": first, "NORMAL": first + 1, "TEXCOORD_0": first + 2},
                                                     "indices": first + 3, "material": material}]})
        nodes.append({"name": name, "mesh": len(meshes) - 1})
    images = [{"bufferView": add_view(png(64, texel)), "mimeType": "image/png"} for texel in (paving, lattice)]
    flat = lambda name, colour: {"name": name, "pbrMetallicRoughness": {"baseColorFactor": [*colour, 1]}}  # noqa: E731
    image = lambda name, i, **more: {"name": name, "pbrMetallicRoughness": {"baseColorTexture": {"index": i}}, **more}  # noqa: E731
    document = {
        "asset": {"version": "2.0", "generator": "make_courtyard.py"}, "scene": 0,
        "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": meshes,
        "materials": [flat("stone", (0.55, 0.53, 0.5)), flat("plaster", (0.72, 0.42, 0.26)),
                      image("lattice", 1, alphaMode="MASK", doubleSided=True), image("paving", 0)],
        "textures": [{"source": 0}, {"source": 1}], "images": images, "accessors": accessors, "bufferViews": views,
        "buffers": [{"byteLength": len(data), "uri": "data:application/octet-stream;base64," + base64.b64encode(data).decode()}]}
    OUT.write_text(json.dumps(document, separators=(",", ":")) + "\n", encoding="utf-8", newline="\n")
    print(f"{OUT.name}: {len(objects)} objects, {sum(len(corners) for *_, corners in objects) // 3} triangles")


if __name__ == "__main__":
    main()
