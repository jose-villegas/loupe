// One bottom-level structure per distinct source, instanced at the live placements.
// Only an instance change rebuilds the top level. Camera motion just resets the film.
#include "draw/ray_drawing.hpp"

#include <algorithm>
#include <array>
#include <map>
#include <utility>

namespace loupe::draw {
namespace {

constexpr uint32_t COMPUTE[] = {
#include "draw/shaders/reference.comp.inc"
};
constexpr VkBufferUsageFlags ADDRESS = VK_BUFFER_USAGE_SHADER_DEVICE_ADDRESS_BIT;
constexpr VkBufferUsageFlags INPUT = ADDRESS | VK_BUFFER_USAGE_ACCELERATION_STRUCTURE_BUILD_INPUT_READ_ONLY_BIT_KHR;
constexpr auto LOCAL = VK_MEMORY_PROPERTY_DEVICE_LOCAL_BIT;
constexpr auto STORAGE = VK_BUFFER_USAGE_STORAGE_BUFFER_BIT;
constexpr auto BOTTOM = VK_ACCELERATION_STRUCTURE_TYPE_BOTTOM_LEVEL_KHR;
constexpr auto TOP = VK_ACCELERATION_STRUCTURE_TYPE_TOP_LEVEL_KHR;
constexpr uint32_t GROUP = 8;
constexpr uint32_t MAX_OFFSET = 0xffffffU;

using Four = std::array<float, 4>;

struct Material {
    Four colour;
    std::array<uint32_t, 4> maps;
};

struct Lamp {
    Four power, position, toward, cone;
};

struct View {
    Four eye, forward, right, up, sky, ambient;
    float cx, cy;
    uint32_t count, pass, step, resolve;
};

static_assert(sizeof(View) == 120 && sizeof(Material) == 32 && sizeof(Lamp) == 64);
static_assert(sizeof(source::SourceVertex) == 9 * sizeof(uint32_t));

Four
four(vec3f_t v, float w = 0) {
    return {v.x, v.y, v.z, w};
}

VkDeviceAddress
address(const GpuBuffer& buffer) {
    VkBufferDeviceAddressInfo info{};
    info.sType = VK_STRUCTURE_TYPE_BUFFER_DEVICE_ADDRESS_INFO;
    info.buffer = buffer.handle;
    return vkGetBufferDeviceAddress(buffer.device, &info);
}

struct Structure {
    GpuBuffer storage;
    VkAccelerationStructureKHR handle = VK_NULL_HANDLE;
    VkDeviceAddress location = 0;
    VkAccelerationStructureGeometryKHR data{};
    VkAccelerationStructureBuildGeometryInfoKHR info{};
    VkAccelerationStructureBuildRangeInfoKHR range{};
    VkDeviceSize scratch_bytes = 0;
    bool pending = true;

    Structure() = default;
    Structure(const Structure&) = delete;
    Structure& operator=(const Structure&) = delete;
    Structure(Structure&&) = delete;
    Structure& operator=(Structure&&) = delete;

    ~Structure() {
        if (handle) {
            vkDestroyAccelerationStructureKHR(storage.device, handle, nullptr);
        }
    }

    bool allocate(const GpuDevice& gpu, const VkAccelerationStructureGeometryKHR& geometry, uint32_t count,
                  VkAccelerationStructureTypeKHR type);
    void record(VkCommandBuffer commands, VkDeviceAddress scratch);
};

bool
Structure::allocate(const GpuDevice& gpu, const VkAccelerationStructureGeometryKHR& geometry, uint32_t count,
                    VkAccelerationStructureTypeKHR type) {
    data = geometry;
    info.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_BUILD_GEOMETRY_INFO_KHR;
    info.type = type;
    info.flags = VK_BUILD_ACCELERATION_STRUCTURE_PREFER_FAST_TRACE_BIT_KHR;
    info.geometryCount = 1;
    info.pGeometries = &data;
    VkAccelerationStructureBuildSizesInfoKHR sizes{};
    sizes.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_BUILD_SIZES_INFO_KHR;
    vkGetAccelerationStructureBuildSizesKHR(gpu.device, VK_ACCELERATION_STRUCTURE_BUILD_TYPE_DEVICE_KHR, &info, &count,
                                            &sizes);
    storage = GpuBuffer(gpu, sizes.accelerationStructureSize,
                        ADDRESS | VK_BUFFER_USAGE_ACCELERATION_STRUCTURE_STORAGE_BIT_KHR, LOCAL);
    scratch_bytes = sizes.buildScratchSize;
    VkAccelerationStructureCreateInfoKHR create{};
    create.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_CREATE_INFO_KHR;
    create.type = type;
    create.buffer = storage.handle;
    create.size = storage.bytes;
    if (!storage.handle || vkCreateAccelerationStructureKHR(gpu.device, &create, nullptr, &handle) != VK_SUCCESS) {
        handle = VK_NULL_HANDLE;
        return false;
    }
    info.dstAccelerationStructure = handle;
    range.primitiveCount = count;
    VkAccelerationStructureDeviceAddressInfoKHR query{};
    query.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_DEVICE_ADDRESS_INFO_KHR;
    query.accelerationStructure = handle;
    location = vkGetAccelerationStructureDeviceAddressKHR(gpu.device, &query);
    return location != 0;
}

void
Structure::record(VkCommandBuffer commands, VkDeviceAddress scratch) {
    info.scratchData.deviceAddress = scratch;
    const auto* ranges = &range;
    vkCmdBuildAccelerationStructuresKHR(commands, 1, &info, &ranges);
    pending = false;
}

struct Geometry {
    Structure tree;
    uint32_t first = 0;

    bool allocate(const GpuDevice& gpu, const RaySource& source, const MeshPart& part);
};

bool
Geometry::allocate(const GpuDevice& gpu, const RaySource& source, const MeshPart& part) {
    // append() keeps every source's index range contiguous, even when a mesh
    // is placed several times. The shader adds its first triangle to the local ID.
    uint32_t begin = UINT32_MAX, end = 0, total = 0;
    bool opaque = true;
    for (const auto& range : source.mesh.ranges) {
        if (range.object >= part.first_object && range.object - part.first_object < part.objects) {
            begin = std::min(begin, range.first_index);
            end = std::max(end, range.first_index + range.index_count);
            total += range.index_count;
            opaque &= !source.mesh.materials.at(range.material).cut_out;
        }
    }
    first = begin / 3;
    if (!total || end - begin != total || first > MAX_OFFSET) {
        return false;
    }
    VkAccelerationStructureGeometryKHR geometry{};
    geometry.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_GEOMETRY_KHR;
    geometry.geometryType = VK_GEOMETRY_TYPE_TRIANGLES_KHR;
    if (opaque) {
        geometry.flags = VK_GEOMETRY_OPAQUE_BIT_KHR;
    }
    auto& data = geometry.geometry.triangles;
    data.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_GEOMETRY_TRIANGLES_DATA_KHR;
    data.vertexFormat = VK_FORMAT_R32G32B32_SFLOAT;
    data.vertexData.deviceAddress = address(source.vertices);
    data.vertexStride = sizeof(source::SourceVertex);
    data.maxVertex = static_cast<uint32_t>(source.vertices.bytes / data.vertexStride - 1);
    data.indexType = VK_INDEX_TYPE_UINT32;
    data.indexData.deviceAddress = address(source.indices) + sizeof(uint32_t) * begin;
    return tree.allocate(gpu, geometry, total / 3, BOTTOM);
}

bool
same_instance(const MeshPart& a, const MeshPart& b) {
    return a.selected == b.selected && same_geometry(a, b);
}

constexpr std::array TYPES{VK_DESCRIPTOR_TYPE_ACCELERATION_STRUCTURE_KHR,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_BUFFER,
                           VK_DESCRIPTOR_TYPE_STORAGE_IMAGE,
                           VK_DESCRIPTOR_TYPE_COMBINED_IMAGE_SAMPLER};

void
barrier(VkCommandBuffer commands) {
    VkMemoryBarrier memory{};
    memory.sType = VK_STRUCTURE_TYPE_MEMORY_BARRIER;
    memory.srcAccessMask = VK_ACCESS_MEMORY_WRITE_BIT;
    memory.dstAccessMask = VK_ACCESS_MEMORY_READ_BIT | VK_ACCESS_MEMORY_WRITE_BIT;
    vkCmdPipelineBarrier(commands, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, 0, 1,
                         &memory, 0, nullptr, 0, nullptr);
}

} // namespace

struct RayDrawing::State {
    GpuDevice gpu;
    RaySource source;
    VkPhysicalDeviceLimits limits{};
    VkDeviceSize alignment = 0;
    std::map<std::pair<uint32_t, uint32_t>, Geometry> geometry;
    std::unique_ptr<Structure> scene;
    std::vector<MeshPart> parts;
    GpuBuffer faces, materials, lights, film;
    GpuBuffer input, scratch;
    std::vector<VkAccelerationStructureInstanceKHR> instances;
    VkImage target = VK_NULL_HANDLE;
    VkDescriptorSetLayout sets = VK_NULL_HANDLE;
    VkDescriptorPool pool = VK_NULL_HANDLE;
    VkDescriptorSet set = VK_NULL_HANDLE;
    VkPipelineLayout layout = VK_NULL_HANDLE;
    VkPipeline pipeline = VK_NULL_HANDLE;

    State(const GpuDevice& device, const RaySource& mesh) : gpu(device), source(mesh) {}

    ~State();
    State(const State&) = delete;
    State& operator=(const State&) = delete;
    State(State&&) = delete;
    State& operator=(State&&) = delete;

    bool setup();
    bool make_sets(uint32_t images);
    bool make_pipeline();
    bool place(std::span<const MeshPart> placed);
    bool allocate_scene();
    void build(VkCommandBuffer commands);
    void bind(const GpuImage& image) const;
};

RayDrawing::State::~State() {
    (void)vkDeviceWaitIdle(gpu.device);
    vkDestroyPipeline(gpu.device, pipeline, nullptr);
    vkDestroyPipelineLayout(gpu.device, layout, nullptr);
    vkDestroyDescriptorPool(gpu.device, pool, nullptr);
    vkDestroyDescriptorSetLayout(gpu.device, sets, nullptr);
}

bool
RayDrawing::State::setup() {
    VkPhysicalDeviceAccelerationStructurePropertiesKHR acceleration{};
    acceleration.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_ACCELERATION_STRUCTURE_PROPERTIES_KHR;
    VkPhysicalDeviceProperties2 properties{};
    properties.sType = VK_STRUCTURE_TYPE_PHYSICAL_DEVICE_PROPERTIES_2;
    properties.pNext = &acceleration;
    vkGetPhysicalDeviceProperties2(gpu.physical, &properties);
    alignment = acceleration.minAccelerationStructureScratchOffsetAlignment;
    limits = properties.properties.limits;
    const auto images = static_cast<uint32_t>(source.images.size() + 1);
    if (images > std::min({limits.maxPerStageDescriptorSamplers, limits.maxPerStageDescriptorSampledImages,
                           limits.maxDescriptorSetSamplers, limits.maxDescriptorSetSampledImages})
        || images + TYPES.size() > limits.maxPerStageResources || limits.maxPerStageDescriptorStorageBuffers < 6
        || source.vertices.bytes > limits.maxStorageBufferRange
        || source.indices.bytes > limits.maxStorageBufferRange) {
        return false;
    }
    std::vector<uint32_t> ids(source.indices.bytes / (3 * sizeof(uint32_t)));
    for (const auto& range : source.mesh.ranges) {
        std::ranges::fill(std::span(ids).subspan(range.first_index / 3, range.index_count / 3), range.material);
    }
    std::vector<Material> data;
    data.reserve(source.mesh.materials.size());
    for (const auto& m : source.mesh.materials) {
        data.push_back({.colour = m.colour,
                        .maps = {static_cast<uint32_t>(m.base_colour + 1), static_cast<uint32_t>(m.opacity + 1),
                                 m.cut_out ? 1U : 0U, 0}});
    }
    faces = upload(gpu, std::as_bytes(std::span(ids)), STORAGE);
    materials = upload(gpu, std::as_bytes(std::span(data)), STORAGE);
    lights = GpuBuffer(gpu, MAX_LIGHTS * sizeof(Lamp), STORAGE | VK_BUFFER_USAGE_TRANSFER_DST_BIT, LOCAL);
    return faces.handle && materials.handle && lights.handle && make_sets(images) && make_pipeline();
}

bool
RayDrawing::State::make_sets(uint32_t images) {
    std::array<VkDescriptorSetLayoutBinding, TYPES.size()> bindings{};
    for (uint32_t i = 0; i < TYPES.size(); ++i) {
        bindings.at(i) = {.binding = i,
                          .descriptorType = TYPES.at(i),
                          .descriptorCount = 1,
                          .stageFlags = VK_SHADER_STAGE_COMPUTE_BIT,
                          .pImmutableSamplers = nullptr};
    }
    bindings.back().descriptorCount = images;
    VkDescriptorSetLayoutCreateInfo info{};
    info.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_SET_LAYOUT_CREATE_INFO;
    info.bindingCount = bindings.size();
    info.pBindings = bindings.data();
    const std::array<VkDescriptorPoolSize, 4> sizes{{{.type = TYPES[0], .descriptorCount = 1},
                                                     {.type = TYPES[1], .descriptorCount = 6},
                                                     {.type = TYPES[7], .descriptorCount = 1},
                                                     {.type = TYPES[8], .descriptorCount = images}}};
    VkDescriptorPoolCreateInfo room{};
    room.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_POOL_CREATE_INFO;
    room.maxSets = 1;
    room.poolSizeCount = sizes.size();
    room.pPoolSizes = sizes.data();
    if (vkCreateDescriptorSetLayout(gpu.device, &info, nullptr, &sets) != VK_SUCCESS
        || vkCreateDescriptorPool(gpu.device, &room, nullptr, &pool) != VK_SUCCESS) {
        return false;
    }
    VkDescriptorSetAllocateInfo alloc{};
    alloc.sType = VK_STRUCTURE_TYPE_DESCRIPTOR_SET_ALLOCATE_INFO;
    alloc.descriptorPool = pool;
    alloc.descriptorSetCount = 1;
    alloc.pSetLayouts = &sets;
    return vkAllocateDescriptorSets(gpu.device, &alloc, &set) == VK_SUCCESS;
}

bool
RayDrawing::State::make_pipeline() {
    const VkPushConstantRange push{.stageFlags = VK_SHADER_STAGE_COMPUTE_BIT, .offset = 0, .size = sizeof(View)};
    VkPipelineLayoutCreateInfo info{};
    info.sType = VK_STRUCTURE_TYPE_PIPELINE_LAYOUT_CREATE_INFO;
    info.setLayoutCount = 1;
    info.pSetLayouts = &sets;
    info.pushConstantRangeCount = 1;
    info.pPushConstantRanges = &push;
    VkShaderModuleCreateInfo shader{};
    shader.sType = VK_STRUCTURE_TYPE_SHADER_MODULE_CREATE_INFO;
    shader.codeSize = sizeof(COMPUTE);
    shader.pCode = COMPUTE;
    VkShaderModule module = VK_NULL_HANDLE;
    if (vkCreatePipelineLayout(gpu.device, &info, nullptr, &layout) != VK_SUCCESS
        || vkCreateShaderModule(gpu.device, &shader, nullptr, &module) != VK_SUCCESS) {
        return false;
    }
    VkComputePipelineCreateInfo create{};
    create.sType = VK_STRUCTURE_TYPE_COMPUTE_PIPELINE_CREATE_INFO;
    create.stage.sType = VK_STRUCTURE_TYPE_PIPELINE_SHADER_STAGE_CREATE_INFO;
    create.stage.stage = VK_SHADER_STAGE_COMPUTE_BIT;
    create.stage.module = module;
    create.stage.pName = "main";
    create.layout = layout;
    const auto result = vkCreateComputePipelines(gpu.device, VK_NULL_HANDLE, 1, &create, nullptr, &pipeline);
    vkDestroyShaderModule(gpu.device, module, nullptr);
    return result == VK_SUCCESS;
}

bool
RayDrawing::State::place(std::span<const MeshPart> placed) {
    instances.clear();
    instances.reserve(placed.size());
    VkDeviceSize required = 0;
    for (const MeshPart& part : placed) {
        auto& model = geometry[{part.first_object, part.objects}];
        if (!model.tree.handle && !model.allocate(gpu, source, part)) {
            return false;
        }
        required = std::max(required, model.tree.scratch_bytes);
        VkAccelerationStructureInstanceKHR instance{};
        for (size_t row = 0; row < 3; ++row) {
            std::ranges::copy(part.to_world.m[row], instance.transform.matrix[row]);
        }
        instance.instanceCustomIndex = model.first & MAX_OFFSET;
        instance.mask = 255;
        instance.instanceShaderBindingTableRecordOffset = part.selected ? 1 : 0;
        instance.accelerationStructureReference = model.tree.location;
        instances.push_back(instance);
    }
    if (parts.size() != placed.size() && !allocate_scene()) {
        return false;
    }
    required = std::max(required, scene->scratch_bytes) + alignment;
    if (required > scratch.bytes) {
        if (scratch.handle) {
            (void)vkDeviceWaitIdle(gpu.device);
        }
        scratch = GpuBuffer(gpu, required, ADDRESS | STORAGE, LOCAL);
    }
    scene->pending = true;
    parts.assign(placed.begin(), placed.end());
    return scratch.handle != VK_NULL_HANDLE;
}

bool
RayDrawing::State::allocate_scene() {
    if (scene) {
        (void)vkDeviceWaitIdle(gpu.device);
    }
    input = GpuBuffer(gpu, instances.size() * sizeof(VkAccelerationStructureInstanceKHR),
                      INPUT | VK_BUFFER_USAGE_TRANSFER_DST_BIT, LOCAL);
    if (!input.handle) {
        return false;
    }
    VkAccelerationStructureGeometryKHR top{};
    top.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_GEOMETRY_KHR;
    top.geometryType = VK_GEOMETRY_TYPE_INSTANCES_KHR;
    top.geometry.instances.sType = VK_STRUCTURE_TYPE_ACCELERATION_STRUCTURE_GEOMETRY_INSTANCES_DATA_KHR;
    top.geometry.instances.data.deviceAddress = address(input);
    scene = std::make_unique<Structure>();
    return scene->allocate(gpu, top, static_cast<uint32_t>(instances.size()), TOP);
}

// Keep instance and scratch buffers alive across submissions. Transforms only
// require a queued copy and top-level rebuild, with no host wait or rebind.
void
RayDrawing::State::build(VkCommandBuffer commands) {
    if (!scene->pending) {
        return;
    }
    constexpr size_t UPDATE_LIMIT = 65536;
    const auto bytes = std::as_bytes(std::span(instances));
    for (size_t offset = 0; offset < bytes.size(); offset += UPDATE_LIMIT) {
        vkCmdUpdateBuffer(commands, input.handle, offset, std::min(bytes.size() - offset, UPDATE_LIMIT),
                          bytes.data() + offset);
    }
    const auto workspace = (address(scratch) + alignment - 1) & ~(alignment - 1);
    for (auto& [key, model] : geometry) {
        if (model.tree.pending) {
            model.tree.record(commands, workspace);
            barrier(commands);
        }
    }
    barrier(commands);
    scene->record(commands, workspace);
}

void
RayDrawing::State::bind(const GpuImage& image) const {
    VkWriteDescriptorSetAccelerationStructureKHR acceleration{};
    acceleration.sType = VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET_ACCELERATION_STRUCTURE_KHR;
    acceleration.accelerationStructureCount = 1;
    acceleration.pAccelerationStructures = &scene->handle;
    std::array<VkWriteDescriptorSet, TYPES.size()> writes{};
    for (uint32_t i = 0; i < TYPES.size(); ++i) {
        auto& write = writes.at(i);
        write.sType = VK_STRUCTURE_TYPE_WRITE_DESCRIPTOR_SET;
        write.dstSet = set;
        write.dstBinding = i;
        write.descriptorCount = 1;
        write.descriptorType = TYPES.at(i);
    }
    writes.front().pNext = &acceleration;
    const std::array buffers{&source.vertices, &source.indices, &faces, &materials, &lights, &film};
    std::array<VkDescriptorBufferInfo, 6> infos{};
    for (size_t i = 0; i < buffers.size(); ++i) {
        infos.at(i) = {.buffer = buffers.at(i)->handle, .offset = 0, .range = VK_WHOLE_SIZE};
        writes.at(i + 1).pBufferInfo = &infos.at(i);
    }
    const VkDescriptorImageInfo out{
        .sampler = VK_NULL_HANDLE, .imageView = image.view, .imageLayout = VK_IMAGE_LAYOUT_GENERAL};
    writes[7].pImageInfo = &out;
    std::vector<VkDescriptorImageInfo> textures{{.sampler = source.sampler,
                                                 .imageView = source.white,
                                                 .imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL}};
    for (const auto& texture : source.images) {
        textures.push_back({.sampler = source.sampler,
                            .imageView = texture.view ? texture.view : source.white,
                            .imageLayout = VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL});
    }
    writes.back().descriptorCount = static_cast<uint32_t>(textures.size());
    writes.back().pImageInfo = textures.data();
    vkUpdateDescriptorSets(gpu.device, writes.size(), writes.data(), 0, nullptr);
}

RayDrawing::RayDrawing(std::unique_ptr<State> state) : state_(std::move(state)) {}

RayDrawing::~RayDrawing() = default;

std::unique_ptr<RayDrawing>
RayDrawing::make(const GpuDevice& gpu, const RaySource& source) {
    auto state = std::make_unique<State>(gpu, source);
    return state->setup() ? std::unique_ptr<RayDrawing>(new RayDrawing(std::move(state))) : nullptr;
}

void
RayDrawing::drop_target() {
    state_->film = {};
    state_->target = VK_NULL_HANDLE;
}

bool
RayDrawing::prepare(std::span<const MeshPart> parts, const GpuImage& target) {
    auto& s = *state_;
    const bool changed = !std::ranges::equal(s.parts, parts, same_instance);
    const bool rebind = !s.target || s.parts.size() != parts.size();
    if (parts.empty() || (changed && !s.place(parts))) {
        return false;
    }
    if (!s.target) {
        const VkDeviceSize bytes =
            sizeof(Four) * 4 * static_cast<VkDeviceSize>(target.shape.width) * target.shape.height;
        if (bytes > s.limits.maxStorageBufferRange) {
            return false;
        }
        s.film = GpuBuffer(s.gpu, bytes, STORAGE, LOCAL);
        if (!s.film.handle) {
            return false;
        }
    }
    if (rebind) {
        s.bind(target);
        s.target = target.handle;
    }
    return true;
}

void
RayDrawing::record(VkCommandBuffer commands, const ViewCamera& camera, const project::Lighting& rig, int sample,
                   bool moving) const {
    auto& s = *state_;
    std::vector<Lamp> lamps;
    for (const auto& light : rig.lights) {
        if (light.placed) {
            lamps.push_back({.power = four(light.power, static_cast<float>(light.kind)),
                             .position = four(light.position, light.range),
                             .toward = four(light.toward),
                             .cone = {light.inner, light.outer, 0, 0}});
        }
    }
    View view{.eye = four(camera.eye, camera.near_z),
              .forward = four(camera.forward),
              .right = four(camera.right, camera.fx),
              .up = four(camera.up, camera.fy),
              .sky = four(rig.sky, rig.white),
              .ambient = four(rig.ambient, rig.indirect),
              .cx = camera.cx,
              .cy = camera.cy,
              .count = static_cast<uint32_t>(lamps.size()),
              .pass = static_cast<uint32_t>(sample),
              .step = moving ? 2U : 1U,
              .resolve = 0};
    barrier(commands);
    s.build(commands);
    if (!lamps.empty()) {
        vkCmdUpdateBuffer(commands, s.lights.handle, 0, sizeof(Lamp) * lamps.size(), lamps.data());
    }
    image_barrier(commands, s.target,
                  {.layout = {VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL, VK_IMAGE_LAYOUT_GENERAL},
                   .access = {VK_ACCESS_MEMORY_WRITE_BIT | VK_ACCESS_SHADER_READ_BIT, VK_ACCESS_SHADER_WRITE_BIT},
                   .stage = {VK_PIPELINE_STAGE_ALL_COMMANDS_BIT, VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT}});
    vkCmdBindPipeline(commands, VK_PIPELINE_BIND_POINT_COMPUTE, s.pipeline);
    vkCmdBindDescriptorSets(commands, VK_PIPELINE_BIND_POINT_COMPUTE, s.layout, 0, 1, &s.set, 0, nullptr);
    const auto groups = [&](int pixels) {
        const auto side = GROUP * view.step;
        return (static_cast<uint32_t>(pixels) + side - 1) / side;
    };
    for (view.resolve = 0; view.resolve < 2; ++view.resolve) {
        barrier(commands);
        vkCmdPushConstants(commands, s.layout, VK_SHADER_STAGE_COMPUTE_BIT, 0, sizeof(view), &view);
        vkCmdDispatch(commands, groups(camera.width), groups(camera.height), 1);
    }
    image_barrier(commands, s.target,
                  {.layout = {VK_IMAGE_LAYOUT_GENERAL, VK_IMAGE_LAYOUT_SHADER_READ_ONLY_OPTIMAL},
                   .access = {VK_ACCESS_SHADER_WRITE_BIT, VK_ACCESS_SHADER_READ_BIT},
                   .stage = {VK_PIPELINE_STAGE_COMPUTE_SHADER_BIT, VK_PIPELINE_STAGE_FRAGMENT_SHADER_BIT}});
}

} // namespace loupe::draw
