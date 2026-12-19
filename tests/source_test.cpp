// A source mesh read whole: one shape written as .fbx, .obj, .glb and .gltf
// reads the same, a large one loses no triangle or row, a file that does not
// read says why, and two versions of one model are laid over each other.
#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <filesystem>
#include <format>
#include <optional>
#include <set>
#include <stop_token>
#include <string>
#include <vector>

#include "checks.hpp"
#include "paths.hpp"
#include "source/align.hpp"
#include "source/mesh_builder.hpp"
#include "source/source_mesh.hpp"
#include "tools.hpp"
#include "update/sha256.hpp"

namespace fs = std::filesystem;
using namespace loupe::source;
using loupe::test::Checks;

namespace {

constexpr Checks check{"source"};

// The shape every format writes: Panel, a red square of one polygon, 2 m wide
// and 10 m along x; and Wedge, an untouched triangle painted by an image. The
// .fbx holds it as 3ds Max saves one: +Z up, in centimetres.
constexpr const char* FBX = R"(; FBX 7.4.0 project file
FBXHeaderExtension:  {
	FBXVersion: 7400
}
GlobalSettings:  {
	Version: 1000
	Properties70:  {
		P: "UpAxis", "int", "Integer", "",2
		P: "UpAxisSign", "int", "Integer", "",1
		P: "FrontAxis", "int", "Integer", "",1
		P: "FrontAxisSign", "int", "Integer", "",-1
		P: "CoordAxis", "int", "Integer", "",0
		P: "CoordAxisSign", "int", "Integer", "",1
		P: "UnitScaleFactor", "double", "Number", "",1
	}
}
Objects:  {
	Geometry: 100, "Geometry::Panel", "Mesh" {
		Vertices: *12 {
			a: 0,0,0,100,0,0,100,0,100,0,0,100
		}
		PolygonVertexIndex: *4 {
			a: 0,1,2,-4
		}
	}
	Geometry: 101, "Geometry::Wedge", "Mesh" {
		Vertices: *9 {
			a: 0,-500,0,100,-500,0,0,-500,100
		}
		PolygonVertexIndex: *3 {
			a: 0,1,-3
		}
		LayerElementUV: 0 {
			Version: 101
			Name: "map"
			MappingInformationType: "ByPolygonVertex"
			ReferenceInformationType: "Direct"
			UV: *6 {
				a: 0,0,1,0,0,1
			}
		}
		Layer: 0 {
			Version: 100
			LayerElement:  {
				Type: "LayerElementUV"
				TypedIndex: 0
			}
		}
	}
	Model: 200, "Model::Panel", "Mesh" {
		Version: 232
		Properties70:  {
			P: "Lcl Translation", "Lcl Translation", "", "A",1000,0,0
			P: "Lcl Scaling", "Lcl Scaling", "", "A",2,2,2
		}
	}
	Model: 201, "Model::Wedge", "Mesh" {
		Version: 232
	}
	Material: 300, "Material::Red", "" {
		Version: 102
		ShadingModel: "lambert"
		Properties70:  {
			P: "DiffuseColor", "Color", "", "A",1,0,0
		}
	}
	Material: 301, "Material::Painted", "" {
		Version: 102
		ShadingModel: "lambert"
	}
	Texture: 400, "Texture::paint", "" {
		Type: "TextureVideoClip"
		Version: 202
		FileName: "C:\elsewhere\paint.png"
		RelativeFilename: "images\paint.png"
	}
}
Connections:  {
	C: "OO",200,0
	C: "OO",201,0
	C: "OO",100,200
	C: "OO",101,201
	C: "OO",300,200
	C: "OO",301,201
	C: "OP",400,301, "DiffuseColor"
}
)";

constexpr const char* OBJ = R"(mtllib shape.mtl
v 10 0 0
v 12 0 0
v 12 2 0
v 10 2 0
v 0 0 5
v 1 0 5
v 0 1 5
vt 0 0
vt 1 0
vt 0 1
o Panel
usemtl Red
f 1 2 3 4
o Wedge
usemtl Painted
f 5/1 6/2 7/3
)";

constexpr const char* MTL = "newmtl Red\nKd 1 0 0\nnewmtl Painted\nmap_Kd images/paint.png\n";

template <typename T>
void
append(std::string& bytes, std::initializer_list<T> values) {
    for (const T value : values) {
        const auto held = std::bit_cast<std::array<char, sizeof(T)>>(value);
        bytes.append(held.begin(), held.end());
    }
}

// The glTF's one buffer: Panel's corners and triangles, Wedge's corners and uv.
std::string
gltf_buffer() {
    std::string out;
    append<float>(out, {0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0});
    append<uint16_t>(out, {0, 1, 2, 0, 2, 3});
    append<float>(out, {0, 0, 5, 1, 0, 5, 0, 1, 5});
    append<float>(out, {0, 1, 1, 1, 0, 0});
    return out;
}

std::string
gltf_json(const std::string& buffer) {
    return R"({"asset":{"version":"2.0"},"scene":0,"scenes":[{"nodes":[0,1]}],
"nodes":[{"name":"Panel","mesh":0,"translation":[10,0,0],"scale":[2,2,2]},{"name":"Wedge","mesh":1}],
"meshes":[{"primitives":[{"attributes":{"POSITION":0},"indices":1,"material":0}]},
{"primitives":[{"attributes":{"POSITION":2,"TEXCOORD_0":3},"material":1}]}],
"materials":[{"name":"Red","pbrMetallicRoughness":{"baseColorFactor":[1,0,0,1]}},
{"name":"Painted","alphaMode":"MASK","pbrMetallicRoughness":{"baseColorTexture":{"index":0}}}],
"textures":[{"source":0}],"images":[{"uri":"images/paint.png"}],
"accessors":[{"bufferView":0,"componentType":5126,"count":4,"type":"VEC3","min":[0,0,0],"max":[1,1,0]},
{"bufferView":1,"componentType":5123,"count":6,"type":"SCALAR"},
{"bufferView":2,"componentType":5126,"count":3,"type":"VEC3","min":[0,0,5],"max":[1,1,5]},
{"bufferView":3,"componentType":5126,"count":3,"type":"VEC2"}],
"bufferViews":[{"buffer":0,"byteOffset":0,"byteLength":48},{"buffer":0,"byteOffset":48,"byteLength":12},
{"buffer":0,"byteOffset":60,"byteLength":36},{"buffer":0,"byteOffset":96,"byteLength":24}],
"buffers":[{)"
           + buffer + R"("byteLength":120}]})";
}

// The same JSON and buffer as one .glb.
std::string
glb() {
    constexpr uint32_t HEADER = 12;
    constexpr uint32_t CHUNK_HEADER = 8;
    std::string json = gltf_json("");
    json.resize((json.size() + 3) / 4 * 4, ' ');
    const std::string buffer = gltf_buffer();
    const auto json_size = static_cast<uint32_t>(json.size());
    const auto buffer_size = static_cast<uint32_t>(buffer.size());
    std::string out = "glTF";
    append<uint32_t>(out, {2, HEADER + (2 * CHUNK_HEADER) + json_size + buffer_size, json_size});
    out += "JSON" + json;
    append<uint32_t>(out, {buffer_size});
    out += std::string("BIN\0", 4) + buffer;
    return out;
}

bool
near(vec3f_t a, vec3f_t b) {
    constexpr float TOLERANCE = 1e-5F;
    const vec3f_t off = vec3f_sub(a, b);
    return vec3f_dot(off, off) < TOLERANCE * TOLERANCE;
}

const SourceVertex&
corner(const SourceMesh& mesh, size_t index) {
    return mesh.vertices[mesh.indices[index]];
}

// The shape as `file` holds it.
bool
reads_the_shape(const fs::path& file) {
    const std::string name = loupe::utf8(file.filename());
    std::string why;
    const auto mesh = read_source(file, &why);
    if (!mesh) {
        return check(false, std::format("{} reads: {}", name, why));
    }
    bool ok = check(mesh->objects.size() == 2 && mesh->objects[0].name == "Panel" && mesh->objects[1].name == "Wedge",
                    name + ": its two objects, by name");
    ok = check(mesh->row_of == std::vector<uint32_t>{0, 1, 2} && mesh->indices.size() == 9, name + ": its three rows")
         && ok;
    if (!ok || !check(mesh->ranges.size() == 2, name + ": a range an object")) {
        return false;
    }
    const SourceObject& panel = mesh->objects[0];
    const SourceObject& wedge = mesh->objects[1];
    ok = check(panel.first_row == 0 && panel.rows == 2 && wedge.first_row == 2 && wedge.rows == 1,
               name + ": each object's rows")
         && ok;
    ok =
        check(near(panel.box.lo, {10, 0, 0}) && near(panel.box.hi, {12, 2, 0}), name + ": Panel where it stands") && ok;
    ok = check(near(wedge.box.lo, {0, 0, 5}) && near(wedge.box.hi, {1, 1, 5}), name + ": Wedge where it stands") && ok;
    ok = check(std::ranges::all_of(mesh->vertices, [](const SourceVertex& v) { return near(v.normal, {0, 0, 1}); }),
               name + ": every normal out of the face")
         && ok;
    ok = check(mesh->vertices.size() == 7, name + ": equal corners are one vertex") && ok;
    const size_t last = mesh->ranges[1].first_index;
    ok = check(corner(*mesh, last).v == 1.0F && corner(*mesh, last + 1).u == 1.0F && corner(*mesh, last + 2).v == 0.0F,
               name + ": v grows down the image")
         && ok;
    const SourceMaterial& red = mesh->materials[mesh->ranges[0].material];
    const SourceMaterial& painted = mesh->materials[mesh->ranges[1].material];
    ok = check(red.name == "Red" && red.colour == std::array{1.0F, 0.0F, 0.0F, 1.0F} && !red.cut_out,
               name + ": Red's colour")
         && ok;
    ok = check(painted.name == "Painted" && painted.cut_out && painted.base_colour == 0 && mesh->images.size() == 1,
               name + ": Painted's image")
         && ok;
    return check(mesh->images[0].file == file.parent_path() / "images" / "paint.png" && mesh->images_missing == 0,
                 name + ": the image beside it is found")
           && ok;
}

bool
every_format(const fs::path& out) {
    fs::create_directories(out / "images");
    loupe::test::write_file(out / "images" / "paint.png", "not read here");
    loupe::test::write_file(out / "shape.fbx", FBX);
    loupe::test::write_file(out / "shape.obj", OBJ);
    loupe::test::write_file(out / "shape.mtl", MTL);
    loupe::test::write_file(out / "shape.GLB", glb());
    loupe::test::write_file(out / "shape.gltf", gltf_json(R"("uri":"shape.bin",)"));
    loupe::test::write_file(out / "shape.bin", gltf_buffer());
    bool ok = true;
    for (const char* const name : {"shape.fbx", "shape.obj", "shape.GLB", "shape.gltf"}) {
        ok = reads_the_shape(out / name) && ok;
    }
    fs::remove(out / "images" / "paint.png");
    std::string why;
    const auto unpainted = read_source(out / "shape.obj", &why);
    return check(unpainted && unpainted->images_missing == 1, "an image gone is counted, the mesh still read") && ok;
}

// A `g` line starts an object too, rows follow the file where a range does not,
// and a file with neither line is one object of its name.
bool
obj_rows(const fs::path& out) {
    const std::string corners = "v 0 0 0\nv 1 0 0\nv 0 1 0\n";
    loupe::test::write_file(out / "rows.obj",
                            corners
                                + "o A\nusemtl one\nf 1 2 3\nusemtl two\nf 1 2 3\nusemtl one\nf 1 2 3\n"
                                  "g B\nf 1 2 3\no C\ng D\nf 1 2 3\n");
    loupe::test::write_file(out / "bare.obj", corners + "f -3 -2 -1\n");
    std::string why;
    const auto mesh = read_source(out / "rows.obj", &why);
    if (!mesh) {
        return check(false, "rows.obj reads: " + why);
    }
    if (!check(mesh->objects.size() == 3, "o and g lines each start an object")) {
        return false;
    }
    bool ok = check(mesh->objects[0].name == "A" && mesh->objects[1].name == "B" && mesh->objects[2].name == "D",
                    "the later of an o and a g line names it");
    ok = check(mesh->row_of == std::vector<uint32_t>{0, 2, 1, 3, 4}, "a material's range keeps each triangle's row")
         && ok;
    loupe::test::write_file(out / "grey.mtl", "newmtl grey\nKd 0.5 0.5 0.5\n");
    loupe::test::write_file(out / "grey.obj", "mtllib grey.mtl\n" + corners + "usemtl grey\nf 1 2 3\n");
    const auto grey = read_source(out / "grey.obj", &why);
    const float linear = grey ? grey->materials[grey->ranges[0].material].colour[0] : 0.0F;
    ok = check(linear > 0.213F && linear < 0.215F, "a .mtl's plain colour is sRGB, read as linear") && ok;
    const auto bare = read_source(out / "bare.obj", &why);
    return check(bare && bare->objects.size() == 1 && bare->objects[0].name == "bare",
                 "a file with no object line is one, named after it")
           && ok;
}

// Whether every triangle faces +z, by its corners' order and by their normals.
bool
faces_up(const SourceMesh& mesh) {
    for (size_t i = 0; i < mesh.indices.size(); i += 3) {
        const vec3f_t a = corner(mesh, i).position;
        const vec3f_t face =
            vec3f_cross(vec3f_sub(corner(mesh, i + 1).position, a), vec3f_sub(corner(mesh, i + 2).position, a));
        if (!near(vec3f_normalize(face), {0, 0, 1}) || !near(corner(mesh, i).normal, {0, 0, 1})) {
            return false;
        }
    }
    return true;
}

// A .mtl's whole path, its opacity image, and colours on the corners.
bool
obj_paint(const fs::path& out) {
    fs::create_directories(out / "elsewhere");
    const fs::path whole = fs::absolute(out / "elsewhere" / "whole.png").lexically_normal();
    loupe::test::write_file(whole, "not read here");
    loupe::test::write_file(out / "hole.png", "not read here");
    loupe::test::write_file(out / "painted.mtl", "newmtl leaf\nmap_Kd " + loupe::utf8(whole) + "\nmap_d hole.png\n");
    loupe::test::write_file(out / "painted.obj", "mtllib painted.mtl\nv 0 0 0 1 0 0\nv 1 0 0 0 1 0\nv 0 1 0 0 0 1\n"
                                                 "usemtl leaf\nf 1 2 3\n");
    std::string why;
    const auto mesh = read_source(out / "painted.obj", &why);
    if (!mesh || mesh->images.size() != 2) {
        return check(false, "painted.obj reads, with its two images " + why);
    }
    bool ok = check(mesh->images[0].file == whole && mesh->images_missing == 0, "a whole path in a .mtl is kept");
    ok = check(mesh->materials[0].opacity == 1 && mesh->materials[0].cut_out, "map_d cuts the material out") && ok;
    return check(corner(*mesh, 0).colour == 0xFF0000FFU && corner(*mesh, 1).colour == 0xFF00FF00U
                     && corner(*mesh, 2).colour == 0xFFFF0000U,
                 "a .obj's painted corners keep their colours")
           && ok;
}

// Names in Latin-1, as tools that know no UTF-8 save them, find their files and show as letters.
bool
latin_names(const fs::path& out) {
    loupe::test::write_file(out / loupe::from_utf8("b\xC3\xA4ume.png"), "not read here");
    loupe::test::write_file(out / loupe::from_utf8("b\xC3\xA4ume.mtl"), "newmtl leaf\nmap_Kd b\xE4ume.png\n");
    loupe::test::write_file(out / "latin.obj", "mtllib b\xE4ume.mtl\nv 0 0 0\nv 1 0 0\nv 0 1 0\no B\xE4um\n"
                                               "usemtl leaf\nf 1 2 3\n");
    loupe::test::write_file(
        out / "latin.gltf",
        R"({"asset":{"version":"2.0"},"nodes":[{"mesh":0}],"meshes":[{"primitives":[{)"
        R"("attributes":{"POSITION":0}}]}],"images":[{"uri":"b%E4ume.png"}],)"
        R"("accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3"}],)"
        R"("bufferViews":[{"buffer":0,"byteLength":36}],"buffers":[{"uri":"parts.bin","byteLength":180}]})");
    bool ok = true;
    for (const char* const name : {"latin.obj", "latin.gltf"}) {
        std::string why;
        const auto mesh = read_source(out / name, &why);
        ok = check(mesh && mesh->images.size() == 1 && mesh->images_missing == 0,
                   std::format("{} reads, and its image is found {}", name, why))
             && ok;
        if (mesh && name == std::string("latin.obj")) {
            ok = check(mesh->objects[0].name == "B\xC3\xA4um", "its object's name is shown in UTF-8") && ok;
        }
    }
    return check(as_utf8("B\xC3\xA4um") == "B\xC3\xA4um"
                     && as_utf8("\xC0\xAF\xED\xA0\x80") == "\xC3\x80\xC2\xAF\xC3\xAD\xC2\xA0\xC2\x80",
                 "UTF-8 stays; what only looks like it does not pass")
           && ok;
}

// A mirrored object faces the way its author saw it.
bool
fbx_mirror(const fs::path& out) {
    std::string mirrored = FBX;
    const std::string scale = R"("A",2,2,2)";
    mirrored.replace(mirrored.find(scale), scale.size(), R"("A",-2,2,2)");
    loupe::test::write_file(out / "mirrored.fbx", mirrored);
    std::string why;
    const auto mesh = read_source(out / "mirrored.fbx", &why);
    return check(mesh && near(mesh->objects[0].box.lo, {8, 0, 0}) && faces_up(*mesh),
                 "a mirrored .fbx object still faces out " + why);
}

// What the shape leaves out: a strip, a fan, a mirrored and a skinned node,
// painted corners, a second uv and images inside the file.
bool
gltf_parts(const fs::path& out) {
    std::string buffer;
    append<float>(buffer, {0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0});                 // the strip
    append<float>(buffer, {0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0});                 // the fan
    append<float>(buffer, {1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0});                 // the strip's colours
    append<float>(buffer, {0.25F, 0.5F, 0.25F, 0.5F, 0.25F, 0.5F, 0.25F, 0.5F}); // the fan's second uv
    append<uint8_t>(buffer, {1, 2, 3, 4});                                       // an image
    loupe::test::write_file(out / "parts.bin", buffer);
    loupe::test::write_file(out / "parts.gltf", R"({"asset":{"version":"2.0"},"scene":0,"scenes":[{"nodes":[0,1,2,3]}],
"nodes":[{"name":"Strip","mesh":0},{"name":"Fan","mesh":1},{"name":"Mirrored","mesh":0,"scale":[-1,1,1]},
{"name":"Skinned","mesh":0,"skin":0,"translation":[9,0,0]}],"skins":[{"joints":[0]}],
"meshes":[{"primitives":[{"mode":5,"attributes":{"POSITION":0,"COLOR_0":2},"material":0}]},
{"primitives":[{"mode":6,"attributes":{"POSITION":1,"TEXCOORD_1":3},"material":1}]}],
"materials":[{"pbrMetallicRoughness":{"baseColorTexture":{"index":0}}},
{"pbrMetallicRoughness":{"baseColorTexture":{"index":1,"texCoord":1}}}],
"textures":[{"source":0},{"source":1}],
"images":[{"bufferView":4,"mimeType":"image/png"},{"uri":"data:image/png;base64,BQYHCA=="}],
"accessors":[{"bufferView":0,"componentType":5126,"count":4,"type":"VEC3","min":[0,0,0],"max":[1,1,0]},
{"bufferView":1,"componentType":5126,"count":4,"type":"VEC3","min":[0,0,0],"max":[1,1,0]},
{"bufferView":2,"componentType":5126,"count":4,"type":"VEC3"},
{"bufferView":3,"componentType":5126,"count":4,"type":"VEC2"}],
"bufferViews":[{"buffer":0,"byteOffset":0,"byteLength":48},{"buffer":0,"byteOffset":48,"byteLength":48},
{"buffer":0,"byteOffset":96,"byteLength":48},{"buffer":0,"byteOffset":144,"byteLength":32},
{"buffer":0,"byteOffset":176,"byteLength":4}],"buffers":[{"uri":"parts.bin","byteLength":180}]})");
    std::string why;
    const auto mesh = read_source(out / "parts.gltf", &why);
    if (!mesh || mesh->objects.size() != 4 || mesh->row_of.size() != 8 || mesh->images.size() != 2) {
        return check(false, "parts.gltf reads: " + why);
    }
    bool ok = check(faces_up(*mesh), "a strip, a fan and a mirrored node face the way they were wound");
    ok = check(near(mesh->objects[1].box.hi, {1, 1, 0}) && near(mesh->objects[2].box.lo, {-1, 0, 0}),
               "a fan covers its square, a mirrored node its mirror image")
         && ok;
    ok = check(near(mesh->objects[3].box.lo, {0, 0, 0}), "a skinned node stays in its bind pose") && ok;
    const size_t fan = mesh->ranges[1].first_index;
    ok = check(corner(*mesh, 0).colour == 0xFF0000FFU && corner(*mesh, fan).colour == WHITE,
               "painted corners keep their colour, the rest are white")
         && ok;
    ok = check(corner(*mesh, fan).u == 0.25F && corner(*mesh, fan).v == 0.5F, "an image's own uv set is used") && ok;
    const auto holds = [&](size_t image, std::initializer_list<unsigned char> bytes) {
        return std::ranges::equal(mesh->images[image].bytes, bytes, {}, {},
                                  [](unsigned char b) { return std::byte{b}; });
    };
    return check(holds(0, {1, 2, 3, 4}) && holds(1, {5, 6, 7, 8}) && mesh->images_missing == 0,
                 "the images inside the file are read")
           && ok;
}

// A .gltf of one triangle list whose accessor holds `accessor`, with `more` beside it.
std::string
bare_gltf(const std::string& accessor, const std::string& more = "") {
    return R"({"asset":{"version":"2.0"},)" + more
           + R"("nodes":[{"mesh":0}],"meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],"accessors":[{)"
             R"("componentType":5126,"type":"VEC3",)"
           + accessor + "}]}";
}

bool
demo_pointer(const fs::path& out) {
    if (!loupe::pinned_tools()) {
        return true;
    }
    const fs::path demo = out / "demo-copy";
    const fs::path relative = "launcher/demo/stress/prop.obj";
    const fs::path original = loupe::autana_dir() / relative;
    const fs::path file = demo / relative;
    fs::create_directories(file.parent_path());
    loupe::test::write_file(demo / ".loupe-demos", "demo\n");
    const auto pointer = [&](const std::string& hash) {
        loupe::test::write_file(file,
                                std::format("version https://git-lfs.github.com/spec/v1\noid sha256:{}\nsize {}\n",
                                            hash, fs::file_size(original)));
    };
    std::string why;
    pointer(loupe::update::sha256_file(original));
    const auto before = loupe::update::sha256_file(file);
    const bool ok = check(read_source(file, &why).has_value() && loupe::update::sha256_file(file) == before,
                          "the demo reads its matching local mesh without changing the pointer");
    std::stop_source stop;
    stop.request_stop();
    const bool cancelled = check(!read_source(file, &why, stop.get_token()) && why == "cancelled",
                                 "a cancelled demo read stops during mesh verification");
    pointer(std::string(before.size(), '0'));
    return check(!read_source(file, &why), "a different mesh at the same path is refused") && cancelled && ok;
}

bool
refusals(const fs::path& out) {
    loupe::test::write_file(out / "corner.obj", "v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 9\n");
    loupe::test::write_file(out / "empty.obj", "v 0 0 0\n");
    loupe::test::write_file(out / "pointer.obj", "version https://git-lfs.github.com/spec/v1\noid sha256:0\nsize 1\n");
    loupe::test::write_file(out / "noise.fbx", "not a model");
    loupe::test::write_file(out / "short.glb", glb().substr(0, 400));
    // Counts whose size in floats wraps round, or passes what memory can name.
    loupe::test::write_file(out / "wraps.gltf", bare_gltf(R"("count":6148914691236517206)"));
    loupe::test::write_file(out / "huge.gltf", bare_gltf(R"("count":4611686018427387904)"));
    loupe::test::write_file(
        out / "sparse.gltf",
        bare_gltf(R"("count":3,"sparse":{"count":4611686018427387905,"indices":{"bufferView":0,"componentType":5125},)"
                  R"("values":{"bufferView":0}})",
                  R"("buffers":[{"uri":"parts.bin","byteLength":180}],"bufferViews":[{"buffer":0,"byteLength":48}],)"));
    loupe::test::write_file(out / "packed.gltf",
                            bare_gltf(R"("count":3)", R"("extensionsRequired":["KHR_draco_mesh_compression"],)"));
    bool ok = check(reads("a/B.FBX") && !reads("a.blend") && !reads("a"), "reads() goes by the extension");
    const auto refused = [&](const char* name, const std::string& reason, const std::stop_token& stop = {}) {
        std::string why;
        const bool read = read_source(out / name, &why, stop).has_value();
        ok = check(!read && why.starts_with(name) && why.find(reason) != std::string::npos
                       && why.find('\n') == std::string::npos,
                   std::format("{} is refused: {}", name, why))
             && ok;
    };
    refused("corner.obj", "a face is not one it can read");
    refused("empty.obj", "no triangles");
    refused("pointer.obj", "git lfs pull");
    refused("absent.obj", "cannot be opened");
    refused("absent.gltf", "cannot be opened");
    refused("noise.fbx", ":");
    refused("short.glb", ":");
    for (const char* const name : {"wraps.gltf", "huge.gltf", "sparse.gltf"}) {
        refused(name, "more than 4294967295");
    }
    refused("packed.gltf", "compressed (KHR_draco_mesh_compression)");
    refused("scene.blend", "not a .fbx, .obj, .glb or .gltf");
    const std::stop_token stopped = [] {
        const std::stop_source stop;
        stop.request_stop();
        return stop.get_token();
    }();
    for (const char* const name : {"shape.fbx", "shape.obj", "shape.gltf"}) {
        refused(name, "cancelled", stopped);
    }
    return ok;
}

// One triangle of a made-up strip, its corners its own.
std::array<SourceVertex, 3>
strip_triangle(uint32_t row) {
    const auto x = static_cast<float>(row);
    std::array<SourceVertex, 3> out{};
    out[0].position = {.x = x, .y = 0.0F, .z = 0.0F};
    out[1].position = {.x = x, .y = 1.0F, .z = 0.0F};
    out[2].position = {.x = x, .y = 0.0F, .z = 1.0F};
    return out;
}

// Whether the ranges follow each other over every triangle, and each triangle
// is the one strip_triangle() made for its row.
bool
each_row_once(const SourceMesh& mesh) {
    std::vector<bool> seen(mesh.row_of.size());
    uint32_t next = 0;
    for (const SourceRange& range : mesh.ranges) {
        if (range.first_index != next) {
            return false;
        }
        next += range.index_count;
        const SourceObject& object = mesh.objects[range.object];
        for (uint32_t i = range.first_index; i < next; i += 3) {
            const uint32_t row = mesh.row_of[i / 3];
            const uint32_t local = row - object.first_row;
            if (seen[row] || local >= object.rows || corner(mesh, i).position.x != static_cast<float>(local)) {
                return false;
            }
            seen[row] = true;
        }
    }
    return next == mesh.indices.size() && std::ranges::find(seen, false) == seen.end();
}

// More triangles and corners than 16 bits count, in one object and in many.
bool
nothing_lost() {
    constexpr uint32_t OBJECTS = 48;
    constexpr uint32_t ROWS = 45000;
    constexpr uint32_t BIG = 70000;
    constexpr uint32_t MATERIALS = 3;
    MeshBuilder builder;
    for (uint32_t i = 0; i < MATERIALS; i++) {
        builder.add_material({.name = std::to_string(i)});
    }
    for (uint32_t object = 0; object < OBJECTS; object++) {
        builder.begin_object(std::format("part {}", object));
        for (uint32_t row = 0; row < ROWS; row++) {
            builder.triangle(row % MATERIALS, strip_triangle(row));
        }
    }
    builder.begin_object("big");
    for (uint32_t row = 0; row < BIG; row++) {
        builder.triangle(0, strip_triangle(row));
    }
    std::string why;
    const auto mesh = builder.finish(&why);
    constexpr uint32_t TOTAL = (OBJECTS * ROWS) + BIG;
    if (!mesh) {
        return check(false, "a large mesh builds: " + why);
    }
    if (!check(mesh->row_of.size() == TOTAL && mesh->indices.size() == size_t{TOTAL} * 3,
               std::format("{} triangles are all kept", TOTAL))) {
        return false;
    }
    const SourceObject& big = mesh->objects.back();
    bool ok = check(mesh->objects.size() == OBJECTS + 1 && big.rows == BIG && big.first_row == OBJECTS * ROWS,
                    "70,000 triangles stay one object");
    ok = check(mesh->ranges.size() == (OBJECTS * MATERIALS) + 1 && mesh->ranges.back().index_count == BIG * 3,
               "and one range")
         && ok;
    return check(each_row_once(*mesh), "every triangle is in a range, under its own row, once") && ok;
}

SourceObject
box(std::string name, vec3f_t lo, float size) {
    return {.name = std::move(name), .box = {lo, vec3f_add(lo, {size, size, size})}};
}

bool
alignment() {
    constexpr float SCALE = 0.625F;
    const vec3f_t shift{100.0F, -20.0F, 3.0F};
    // Blender's own name for it, from its importer's rule run in Python.
    const std::string longest = "BistroExterior_Paris_Building_01_paris_building_01_bottom_4825_window";
    bool ok = check(short_name(longest) == "BistroExterior_Paris_Building_01_paris_building_01_bott_dbca4d0",
                    "a long name is shortened as Blender shortens it: " + short_name(longest));
    ok = check(short_name(std::string(63, 'a')) == std::string(63, 'a'), "63 letters stay") && ok;

    const std::vector<SourceObject> original{box("a", {0, 0, 0}, 4), box(longest, {900, 10, 30}, 8),
                                             box("c", {50, 70, 800}, 2), box("only here", {5, 5, 5}, 1)};
    std::vector<SourceObject> reduced;
    for (const SourceObject& object : std::span(original).first(3)) {
        const auto placed = [&](vec3f_t p) { return vec3f_add(vec3f_scale(p, SCALE), shift); };
        reduced.push_back({.name = short_name(object.name), .box = {placed(object.box.lo), placed(object.box.hi)}});
    }
    std::string why;
    const auto found = align_by_name({.from = original, .to = reduced}, &why);
    ok = check(found && found->matched == 3 && std::abs(found->scale - SCALE) < 1e-6F
                   && vec3f_length(vec3f_sub(found->shift, shift)) < 1e-3F && found->worst_error < 1e-3F,
               "a copy scaled and moved gives its scale and shift back " + why)
         && ok;
    const auto one = align_by_name({.from = std::span(original).first(1), .to = std::span(reduced).first(1)}, &why);
    ok = check(one && std::abs(one->scale - SCALE) < 1e-6F, "one object is enough, by its size") && ok;

    const auto refused = [&](const std::vector<SourceObject>& other, const char* reason, const char* what) {
        std::string said;
        const bool found_one = align_by_name({.from = original, .to = other}, &said).has_value();
        ok = check(!found_one && said.find(reason) != std::string::npos, std::format("{}: {}", what, said)) && ok;
    };
    refused({box("x", {0, 0, 0}, 1), box("y", {1, 0, 0}, 1)}, "0 of 2", "strangers are refused");
    refused({box("a", {0, 0, 0}, 1), box("x", {0, 0, 0}, 1), box("y", {1, 0, 0}, 1)}, "1 of 3",
            "one name in three is too few");
    std::vector<SourceObject> moved = reduced;
    moved[1].box = box("", {300, 0, 0}, 5).box;
    refused(moved, "do not line up", "the same names elsewhere are refused");

    const Alignment placing{.scale = SCALE, .shift = shift};
    const mat4f_t matrix = to_matrix(placing);
    const vec3f_t point{3.0F, -7.0F, 11.0F};
    ok =
        check(vec3f_length(vec3f_sub(mat4f_apply(&matrix, point), vec3f_add(vec3f_scale(point, SCALE), shift))) < 1e-4F,
              "the alignment's matrix scales, then shifts")
        && ok;
    return ok;
}

// One mesh behind another: what the second's indices, rows, objects,
// materials and images name stays its own.
bool
appended() {
    const auto one_triangle = [](const char* name, int image) {
        SourceMesh mesh;
        mesh.vertices.resize(3);
        mesh.indices = {0, 1, 2};
        mesh.row_of = {0};
        mesh.ranges = {{.first_index = 0, .index_count = 3, .object = 0, .material = 0}};
        mesh.objects = {{.name = name, .first_row = 0, .rows = 1}};
        SourceMaterial material;
        material.base_colour = image;
        mesh.materials = {material};
        mesh.images.resize(image == SourceMaterial::NO_IMAGE ? 0 : 1);
        return mesh;
    };
    SourceMesh all = one_triangle("first", 0);
    append(all, one_triangle("second", 0));
    append(all, one_triangle("plain", SourceMaterial::NO_IMAGE));
    const SourceRange& second = all.ranges.at(1);
    bool ok = check(all.vertices.size() == 9 && all.indices.at(3) == 3 && all.indices.at(8) == 8,
                    "the second's indices name its own vertices");
    ok = check(second.first_index == 3 && second.object == 1 && second.material == 1,
               "its range names its own object and material")
         && ok;
    ok = check(all.row_of.at(1) == 1 && all.objects.at(1).first_row == 1 && all.objects.at(1).name == "second",
               "its object keeps its name and its own row")
         && ok;
    ok =
        check(all.materials.at(1).base_colour == 1 && all.images.size() == 2, "its material names its own image") && ok;
    ok = check(all.materials.at(2).base_colour == SourceMaterial::NO_IMAGE, "a material with no image still has none")
         && ok;
    return ok;
}

// Dropping the geometry frees its memory and keeps the tables that name rows and objects.
bool
geometry_dropped(const fs::path& out) {
    std::string why;
    std::optional<SourceMesh> mesh = read_source(out / "shape.obj", &why);
    if (!mesh) {
        return check(false, "the shape reads: " + why);
    }
    mesh->images.push_back({.file = "paint.png", .bytes = std::vector<std::byte>(4)});
    const size_t rows = mesh->row_of.size();
    const size_t objects = mesh->objects.size();
    loupe::source::drop_geometry(*mesh);
    return check(mesh->vertices.capacity() == 0 && mesh->indices.capacity() == 0
                     && mesh->images.back().bytes.capacity() == 0,
                 "vertices, indices and image bytes are freed")
           && check(mesh->row_of.size() == rows && mesh->objects.size() == objects && !mesh->materials.empty(),
                    "rows, objects and materials stay");
}

} // namespace

int
main(int argc, char** argv) {
    const auto out = loupe::test::out_dir(argc, argv, "source_test");
    if (!out) {
        return 2;
    }
    bool ok = every_format(*out);
    ok = obj_rows(*out) && ok;
    ok = obj_paint(*out) && ok;
    ok = fbx_mirror(*out) && ok;
    ok = gltf_parts(*out) && ok;
    ok = latin_names(*out) && ok;
    ok = refusals(*out) && ok;
    ok = demo_pointer(*out) && ok;
    ok = nothing_lost() && ok;
    ok = alignment() && ok;
    ok = appended() && ok;
    ok = geometry_dropped(*out) && ok;
    return ok ? 0 : 1;
}
