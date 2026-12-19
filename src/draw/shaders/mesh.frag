// A source mesh's pixel: its material under one plain light, or its triangle's
// tint, and beside the picture the triangle itself.
#version 450

const uint CUT_OUT = 1u;
const uint TINTED = 2u;
const uint MARKED = 4u;
const vec3 MARK = vec3(1.0, 0.35, 0.02); // the selection's orange, linear
const float MARK_SHARE = 0.55;
const float AMBIENT = 0.35;

layout(push_constant) uniform Draw {
    mat4 to_clip;
    vec4 to_light;
    vec4 colour;
    uint first_triangle;
    uint flags;
    uint instance_id;
} draw;

layout(set = 0, binding = 0) uniform sampler2D base_colour;
layout(set = 0, binding = 1) uniform sampler2D opacity;
layout(set = 1, binding = 0) readonly buffer Tints { uint tint[]; }; // RGBA8, sRGB, one a drawn triangle

layout(location = 0) in vec3 normal;
layout(location = 1) in vec2 uv;
layout(location = 2) in vec4 colour;

layout(location = 0) out vec4 picture;
layout(location = 1) out uint triangle; // the drawn triangle + 1; 0 is the background

vec3 to_srgb(vec3 linear) {
    return mix(1.055 * pow(linear, vec3(1.0 / 2.4)) - 0.055, linear * 12.92, lessThanEqual(linear, vec3(0.0031308)));
}

vec3 to_linear(vec3 srgb) {
    return mix(pow((srgb + 0.055) / 1.055, vec3(2.4)), srgb / 12.92, lessThanEqual(srgb, vec3(0.04045)));
}

void main() {
    uint drawn = draw.first_triangle + uint(gl_PrimitiveID);
    vec4 surface = texture(base_colour, uv) * colour;
    float open = surface.a * texture(opacity, uv).r;
    if ((draw.flags & CUT_OUT) != 0u && open < 0.5) {
        discard;
    }
    vec3 lit = (draw.flags & TINTED) != 0u ? to_linear(unpackUnorm4x8(tint[drawn]).rgb) : surface.rgb;
    if ((draw.flags & MARKED) != 0u) {
        lit = mix(lit, MARK, MARK_SHARE);
    }
    float facing = 0.5 + 0.5 * dot(normalize(normal), draw.to_light.xyz);
    picture = vec4(to_srgb(clamp(lit * mix(AMBIENT, 1.0, facing), 0.0, 1.0)), 1.0);
    triangle = draw.instance_id != 0u ? draw.instance_id : drawn + 1u;
}
