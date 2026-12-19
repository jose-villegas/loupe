// Diffuse paths through the original geometry, with explicit shadow rays to the scene lights.
#include "draw/path_trace.hpp"

#include <algorithm>
#include <atomic>
#include <cmath>
#include <limits>
#include <numbers>
#include <thread>

#include "draw/denoise.hpp"

namespace loupe::draw {
namespace {

using Vec = vec3f_t;
constexpr float FAR_AWAY = std::numeric_limits<float>::max();
constexpr size_t LEAF = 6;
constexpr int BOUNCES = 2;
constexpr float SUN_RADIUS = 0.00465F; // angular radius in radians

Vec
product(Vec a, Vec b) {
    return {a.x * b.x, a.y * b.y, a.z * b.z};
}

float
square(float x) {
    return x * x;
}

// Each pixel has its own sequence, independent of which worker takes its row.
struct Noise {
    uint32_t seed;

    float
    uniform() {
        seed = seed * 747796405U + 2891336453U;
        const uint32_t word = ((seed >> ((seed >> 28U) + 4U)) ^ seed) * 277803737U;
        return static_cast<float>(((word >> 22U) ^ word) >> 8U) * 0x1p-24F;
    }

    Vec
    sphere() {
        const float z = 2 * uniform() - 1;
        const float radius = std::sqrt(std::max(0.0F, 1 - z * z));
        const float angle = 2 * std::numbers::pi_v<float> * uniform();
        return {radius * std::cos(angle), radius * std::sin(angle), z};
    }
};

struct Ray {
    Vec start, direction;
    float minimum;
};

struct Triangle {
    Vec a, ab, ac;
    uint32_t first, material;
    size_t part;

    float
    centre(int axis) const {
        const auto component = [axis](Vec p) { return axis == 0 ? p.x : axis == 1 ? p.y : p.z; };
        return component(a) * 3 + component(ab) + component(ac);
    }
};

struct Node {
    box3f_t box = box3f_empty();
    size_t first = 0, count = 0, skip = 0;
};

struct Hit {
    float distance;
    const Triangle* face = nullptr;
    Vec weights{}, colour{};
};

float
inverse(float value) {
    return value == 0 ? std::copysign(FAR_AWAY, value) : 1 / value;
}

bool
intersects(const box3f_t& box, const Ray& ray, Vec inv, float limit) {
    const Vec a = product(vec3f_sub(box.lo, ray.start), inv);
    const Vec b = product(vec3f_sub(box.hi, ray.start), inv);
    const float enter = std::max({ray.minimum, std::min(a.x, b.x), std::min(a.y, b.y), std::min(a.z, b.z)});
    const float leave = std::min({limit, std::max(a.x, b.x), std::max(a.y, b.y), std::max(a.z, b.z)});
    return enter <= leave;
}

bool
intersect(const Triangle& t, const Ray& ray, Hit& hit) {
    const Vec p = vec3f_cross(ray.direction, t.ac);
    const float det = vec3f_dot(t.ab, p);
    if (det == 0) {
        return false;
    }
    const Vec offset = vec3f_sub(ray.start, t.a);
    const float u = vec3f_dot(offset, p) / det;
    const Vec q = vec3f_cross(offset, t.ab);
    const float v = vec3f_dot(ray.direction, q) / det;
    const float distance = vec3f_dot(t.ac, q) / det;
    if (!(u >= 0 && v >= 0 && u + v <= 1 && distance > ray.minimum && distance < hit.distance)) {
        return false;
    }
    hit = {.distance = distance, .face = &t, .weights = {1 - u - v, u, v}};
    return true;
}

float
linear(float value) {
    return value <= 0.04045F ? value / 12.92F : std::pow((value + 0.055F) / 1.055F, 2.4F);
}

uint8_t
encode(float radiance, float white) {
    const float value = std::clamp(radiance / (1 + radiance * white), 0.0F, 1.0F);
    const float srgb = value <= 0.0031308F ? value * 12.92F : 1.055F * std::pow(value, 1 / 2.4F) - 0.055F;
    return static_cast<uint8_t>(std::lround(srgb * 255));
}

using Texel = std::array<float, 4>;

Texel
lookup(const SourcePicture& source, int index, vec2f_t uv) {
    if (index < 0 || !source.images.at(static_cast<size_t>(index))) {
        return {1, 1, 1, 1};
    }
    const auto& image = *source.images.at(static_cast<size_t>(index));
    const auto wrap = [](float coord, uint32_t size) {
        return std::min(static_cast<uint32_t>((coord - std::floor(coord)) * static_cast<float>(size)), size - 1);
    };
    const size_t start = (static_cast<size_t>(wrap(uv.y, image.height)) * image.width + wrap(uv.x, image.width)) * 4;
    const auto channel = [&](size_t i) { return static_cast<float>(image.bytes.at(start + i)) / 255; };
    return {channel(0), channel(1), channel(2), channel(3)};
}

struct Corners {
    const source::SourceVertex& a;
    const source::SourceVertex& b;
    const source::SourceVertex& c;
    Vec weights;

    float
    blend(float x, float y, float z) const {
        return vec3f_dot(weights, {x, y, z});
    }

    float
    channel(int shift) const {
        const auto component = [shift](uint32_t rgba) { return static_cast<float>((rgba >> shift) & 255U) / 255; };
        return blend(component(a.colour), component(b.colour), component(c.colour));
    }
};

Corners
corners(const source::SourceMesh& mesh, const Hit& hit) {
    const auto vertex = [&](size_t i) -> const source::SourceVertex& {
        return mesh.vertices[mesh.indices[hit.face->first + i]];
    };
    return {.a = vertex(0), .b = vertex(1), .c = vertex(2), .weights = hit.weights};
}

bool
surface(const SourcePicture& source, Hit& hit, bool shadow) {
    const auto& material = source.mesh.materials[hit.face->material];
    if (shadow && !material.cut_out) {
        return true;
    }
    const Corners p = corners(source.mesh, hit);
    const vec2f_t uv{.x = p.blend(p.a.u, p.b.u, p.c.u), .y = p.blend(p.a.v, p.b.v, p.c.v)};
    const Texel texel = lookup(source, material.base_colour, uv);
    const auto& colour = material.colour;
    if (material.cut_out && texel[3] * colour[3] * p.channel(24) * lookup(source, material.opacity, uv)[0] < 0.5F) {
        return false;
    }
    hit.colour = {.x = linear(texel[0]) * colour[0] * p.channel(0),
                  .y = linear(texel[1]) * colour[1] * p.channel(8),
                  .z = linear(texel[2]) * colour[2] * p.channel(16)};
    return true;
}

Vec
normal(const Corners& p, const mat4f_t& world) {
    const Vec n = vec3f_add(vec3f_scale(p.a.normal, p.weights.x),
                            vec3f_add(vec3f_scale(p.b.normal, p.weights.y), vec3f_scale(p.c.normal, p.weights.z)));
    const auto axis = [&](size_t i) { return vec3f_dot(n, {world.m[i][0], world.m[i][1], world.m[i][2]}); };
    return vec3f_normalize({axis(0), axis(1), axis(2)});
}

// Preorder: a hit descends one node, a miss jumps over the complete subtree.
struct Tree {
    std::vector<Triangle> triangles;
    std::vector<Node> nodes;
    std::vector<MeshPart> parts;

    void build(const source::SourceMesh& mesh, const std::stop_token& stop);
    void split(size_t first, size_t count, const std::stop_token& stop);
    Hit trace(const SourcePicture& source, const Ray& ray, float limit = FAR_AWAY) const;
};

void
Tree::build(const source::SourceMesh& mesh, const std::stop_token& stop) {
    for (size_t i = 0; i < parts.size(); ++i) {
        const MeshPart& part = parts[i];
        const auto point = [&](size_t index) {
            return mat4f_apply(&part.to_world, mesh.vertices[mesh.indices[index]].position);
        };
        for (const auto& range : mesh.ranges) {
            if (range.object < part.first_object || range.object - part.first_object >= part.objects) {
                continue;
            }
            for (uint32_t j = range.first_index; j < range.first_index + range.index_count; j += 3) {
                if (stop.stop_requested()) {
                    return;
                }
                const Vec a = point(j);
                triangles.push_back({.a = a,
                                     .ab = vec3f_sub(point(j + 1), a),
                                     .ac = vec3f_sub(point(j + 2), a),
                                     .first = j,
                                     .material = range.material,
                                     .part = i});
            }
        }
    }
    if (!triangles.empty()) {
        split(0, triangles.size(), stop);
    }
}

void
Tree::split(size_t first, size_t count, const std::stop_token& stop) {
    if (stop.stop_requested()) {
        return;
    }
    const size_t here = nodes.size();
    Node node;
    auto range = std::span(triangles).subspan(first, count);
    for (const Triangle& triangle : range) {
        if (stop.stop_requested()) {
            return;
        }
        node.box = box3f_extend(node.box, triangle.a);
        node.box = box3f_extend(node.box, vec3f_add(triangle.a, triangle.ab));
        node.box = box3f_extend(node.box, vec3f_add(triangle.a, triangle.ac));
    }
    nodes.emplace_back();
    if (count <= LEAF) {
        node.first = first;
        node.count = count;
    } else {
        const Vec side = vec3f_sub(node.box.hi, node.box.lo);
        const int axis = side.x > std::max(side.y, side.z) ? 0 : side.y > side.z ? 1 : 2;
        const size_t half = count / 2;
        std::ranges::nth_element(range, range.begin() + static_cast<std::ptrdiff_t>(half), {},
                                 [axis](const Triangle& t) { return t.centre(axis); });
        split(first, half, stop);
        split(first + half, count - half, stop);
    }
    node.skip = nodes.size();
    nodes[here] = node;
}

Hit
Tree::trace(const SourcePicture& source, const Ray& ray, float limit) const {
    const Vec inv{inverse(ray.direction.x), inverse(ray.direction.y), inverse(ray.direction.z)};
    Hit best{.distance = limit};
    for (size_t i = 0; i < nodes.size();) {
        const Node& node = nodes[i];
        if (!intersects(node.box, ray, inv, best.distance)) {
            i = node.skip;
            continue;
        }
        ++i;
        for (size_t j = node.first; j < node.first + node.count; ++j) {
            Hit candidate{.distance = best.distance};
            if (intersect(triangles[j], ray, candidate) && surface(source, candidate, limit != FAR_AWAY)) {
                best = candidate;
                if (limit != FAR_AWAY) {
                    return best;
                }
            }
        }
    }
    return best;
}

struct Illumination {
    Vec toward;
    float distance, weight;
};

Illumination
shine(const project::Light& light, Vec position, Noise& noise) {
    using Kind = project::Light::Kind;
    if (light.kind == Kind::Sun) {
        const Vec toward = vec3f_normalize(vec3f_add(light.toward, vec3f_scale(noise.sphere(), SUN_RADIUS)));
        return {.toward = toward, .distance = FAR_AWAY / 2, .weight = 1};
    }
    const Vec offset = vec3f_sub(light.position, position);
    const float distance = vec3f_length(offset);
    if (distance <= 0 || distance >= light.range) {
        return {};
    }
    const Vec toward = vec3f_scale(offset, 1 / distance);
    float weight = square((1 - square(square(distance / light.range))) / distance);
    if (light.kind == Kind::Spot) {
        const float cosine = vec3f_dot(toward, light.toward);
        weight *= square(std::clamp((cosine - light.outer) / (light.inner - light.outer), 0.0F, 1.0F));
    }
    return {.toward = toward, .distance = distance, .weight = weight};
}

struct Pixel {
    Vec direct{}, indirect{}, albedo{}, incident{};

    // Keep incoming light even at a black texel. Dividing shaded colour by
    // albedo would lose it there and darken the neighbours in the filter.
    void
    bounce(Vec incoming, Vec surface) {
        incident = vec3f_add(incident, incoming);
        indirect = vec3f_add(indirect, product(incoming, surface));
    }

    void
    miss(Guide& guide, Vec sky, int depth, Vec surface) {
        if (depth == 0) {
            direct = vec3f_add(direct, sky);
            guide = {};
        } else {
            bounce(sky, surface);
        }
    }
};

Vec
offset_origin(const Hit& hit, const Ray& ray) {
    // Step a few local floating-point units off the triangle's plane.
    // Distant objects must not change nearby shadow detail.
    const Triangle& face = *hit.face;
    const Vec point =
        vec3f_add(face.a, vec3f_add(vec3f_scale(face.ab, hit.weights.y), vec3f_scale(face.ac, hit.weights.z)));
    Vec plane = vec3f_normalize(vec3f_cross(face.ab, face.ac));
    if (vec3f_dot(plane, ray.direction) > 0) {
        plane = vec3f_scale(plane, -1);
    }
    constexpr float OFFSET = 8 * std::numeric_limits<float>::epsilon();
    const float scale = std::max({1.0F, std::abs(point.x), std::abs(point.y), std::abs(point.z)});
    return vec3f_add(point, vec3f_scale(plane, scale * OFFSET));
}

void
update_guide(Guide& guide, Vec n, float depth, bool first) {
    if (first) {
        guide = {.normal = n, .depth = depth};
    } else if (std::abs(depth - guide.depth) > depth * 0.05F || vec3f_dot(n, guide.normal) < 0.8F) {
        guide = {};
    }
}

struct Scene {
    const Tree& tree;
    const SourcePicture& source;
    const project::Lighting& rig;

    Vec direct(Vec start, Vec n, Noise& noise) const;
    void accumulate(Ray ray, Noise& noise, Pixel& pixel, Guide& guide, bool first) const;
};

Vec
Scene::direct(Vec start, // NOLINT(bugprone-easily-swappable-parameters): position followed by surface normal
              Vec n, Noise& noise) const {
    Vec result = rig.ambient;
    for (const auto& light : rig.lights) {
        if (!light.placed) {
            continue;
        }
        const auto sample = shine(light, start, noise);
        const float cosine = vec3f_dot(n, sample.toward);
        const Ray shadow{.start = start, .direction = sample.toward, .minimum = 0};
        if (cosine > 0 && sample.weight > 0 && !tree.trace(source, shadow, sample.distance).face) {
            result = vec3f_add(result, vec3f_scale(light.power, cosine * sample.weight));
        }
    }
    return result;
}

void
Scene::accumulate(Ray ray, Noise& noise, Pixel& pixel, Guide& guide, bool first) const {
    Vec through{1, 1, 1}, surface{};
    for (int depth = 0; depth <= BOUNCES; ++depth) {
        const Hit hit = tree.trace(source, ray);
        if (!hit.face) {
            pixel.miss(guide, product(through, rig.sky), depth, surface);
            return;
        }
        const MeshPart& part = tree.parts[hit.face->part];
        Vec n = normal(corners(source.mesh, hit), part.to_world);
        if (vec3f_dot(n, ray.direction) > 0) {
            n = vec3f_scale(n, -1);
        }
        const Vec start = offset_origin(hit, ray);
        Vec colour = hit.colour;
        if (depth == 0 && part.selected) {
            colour = vec3f_add(vec3f_scale(colour, 0.45F), vec3f_scale({1, 0.35F, 0.02F}, 0.55F));
        }
        const Vec light = direct(start, n, noise);
        if (depth == 0) {
            surface = colour;
            pixel.direct = vec3f_add(pixel.direct, product(colour, light));
            pixel.albedo = vec3f_add(pixel.albedo, colour);
            update_guide(guide, n, hit.distance, first);
        } else {
            through = product(through, depth == 1 ? vec3f_scale(colour, rig.indirect) : colour);
            pixel.bounce(product(through, light), surface);
        }
        // A uniform sphere translated along the normal gives a cosine-weighted hemisphere.
        ray = {.start = start, .direction = vec3f_normalize(vec3f_add(n, noise.sphere())), .minimum = 0};
    }
}

Ray
primary(const ViewCamera& c, vec2f_t pixel) {
    const Vec right = vec3f_scale(c.right, (pixel.x - c.cx) / c.fx);
    const Vec up = vec3f_scale(c.up, (c.cy - pixel.y) / c.fy);
    return {.start = c.eye, .direction = vec3f_add(c.forward, vec3f_add(right, up)), .minimum = c.near_z};
}

bool
same_geometry(const MeshPart& a, const MeshPart& b) {
    if (a.first_object != b.first_object || a.objects != b.objects) {
        return false;
    }
    for (size_t row = 0; row < 4; ++row) {
        if (!std::ranges::equal(a.to_world.m[row], b.to_world.m[row])) {
            return false;
        }
    }
    return true;
}

template <typename Work>
void
parallel_rows(int height, const std::stop_token& stop, Work work) {
    std::atomic<int> next = 0;
    const auto rows = [&] {
        for (int y = next++; y < height && !stop.stop_requested(); y = next++) {
            work(y);
        }
    };
    constexpr unsigned MAX_THREADS = 8;
    const unsigned count = std::clamp(std::thread::hardware_concurrency() / 2, 1U, MAX_THREADS);
    std::vector<std::jthread> workers;
    for (unsigned i = 1; i < count; ++i) {
        workers.emplace_back(rows);
    }
    rows();
}

} // namespace

struct PathTrace::State {
    SourcePicture source;
    Tree tree;
    std::vector<Pixel> film;
    std::vector<Vec> light, scratch;
    std::vector<Guide> guides;
    int samples = 0;
};

PathTrace::PathTrace(SourcePicture source) : state_(std::make_unique<State>()) { state_->source = std::move(source); }

PathTrace::~PathTrace() = default;

void
PathTrace::reset(std::vector<MeshPart> parts, const std::stop_token& stop) {
    State& s = *state_;
    s.samples = 0;
    s.film.clear();
    if (std::ranges::equal(s.tree.parts, parts, same_geometry)) {
        s.tree.parts = std::move(parts);
        return;
    }
    Tree next;
    next.parts = std::move(parts);
    next.build(s.source.mesh, stop);
    if (!stop.stop_requested()) {
        s.tree = std::move(next);
    }
}

int
PathTrace::samples() const {
    return state_->samples;
}

std::vector<uint8_t>
PathTrace::sample(const ViewCamera& camera, const project::Lighting& rig, const std::stop_token& stop) {
    State& s = *state_;
    const Scene scene{.tree = s.tree, .source = s.source, .rig = rig};
    s.film.resize(static_cast<size_t>(camera.width) * camera.height);
    std::vector<uint8_t> pixels(s.film.size() * 4);
    s.light.resize(s.film.size());
    s.scratch.resize(s.film.size());
    s.guides.resize(s.film.size());
    // Each horizontal pass needs only the row just traced. Once those rows
    // have joined, filter vertically as each output row is encoded.
    const Denoise horizontal{.guides = s.guides,
                             .input = s.light,
                             .output = s.scratch,
                             .width = camera.width,
                             .height = camera.height,
                             .horizontal = true,
                             .tolerance = std::min(0.1F, 4 / camera.fx)};
    parallel_rows(camera.height, stop, [&](int y) {
        for (int x = 0; x < camera.width; ++x) {
            if (stop.stop_requested()) {
                return;
            }
            const size_t i = static_cast<size_t>(y) * camera.width + x;
            Noise noise{.seed = static_cast<uint32_t>(i + s.film.size() * s.samples)};
            const Ray ray = primary(
                camera, {.x = static_cast<float>(x) + noise.uniform(), .y = static_cast<float>(y) + noise.uniform()});
            scene.accumulate(ray, noise, s.film[i], s.guides[i], s.samples == 0);
            s.light[i] = s.film[i].incident;
        }
        horizontal.row(y);
    });
    const float count = static_cast<float>(s.samples + 1);
    const Denoise vertical{.guides = s.guides,
                           .input = s.scratch,
                           .output = s.light,
                           .width = camera.width,
                           .height = camera.height,
                           .horizontal = false,
                           .tolerance = std::min(0.1F, 4 / camera.fy)};
    const float blend = 1 / (1 + (count - 1) / 16);
    parallel_rows(camera.height, stop, [&](int y) {
        vertical.row(y);
        for (int x = 0; x < camera.width; ++x) {
            const size_t i = static_cast<size_t>(y) * camera.width + x;
            const Pixel& p = s.film[i];
            const Vec filtered =
                s.guides[i].depth == 0 ? p.indirect : product(p.albedo, vec3f_scale(s.light[i], 1 / count));
            const Vec indirect = vec3f_add(vec3f_scale(filtered, blend), vec3f_scale(p.indirect, 1 - blend));
            const Vec rgb = vec3f_scale(vec3f_add(p.direct, indirect), 1 / count);
            pixels[i * 4] = encode(rgb.x, rig.white);
            pixels[i * 4 + 1] = encode(rgb.y, rig.white);
            pixels[i * 4 + 2] = encode(rgb.z, rig.white);
            pixels[i * 4 + 3] = 255;
        }
    });
    if (stop.stop_requested()) {
        s.samples = 0;
        s.film.clear();
        return {};
    }
    ++s.samples;
    return pixels;
}

} // namespace loupe::draw
