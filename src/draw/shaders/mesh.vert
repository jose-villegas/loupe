// A source mesh's triangle corner: to the view's clip space, and what its pixels need.
#version 450

layout(push_constant) uniform Draw {
    mat4 to_clip;
    vec4 to_light; // in the mesh's own space, unit length
    vec4 colour;   // the material's, linear
    uint first_triangle;
    uint flags;
} draw;

layout(location = 0) in vec3 position;
layout(location = 1) in vec3 normal;
layout(location = 2) in vec2 uv;
layout(location = 3) in vec4 colour;

layout(location = 0) out vec3 out_normal;
layout(location = 1) out vec2 out_uv;
layout(location = 2) out vec4 out_colour;

void main() {
    gl_Position = draw.to_clip * vec4(position, 1.0);
    out_normal = normal;
    out_uv = uv;
    out_colour = colour * draw.colour;
}
