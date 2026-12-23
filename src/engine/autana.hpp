// The one place Loupe includes autana's headers (tests/include_gate.cmake).
#pragma once

// C11's spelling of the assertion C++ calls static_assert, for autana's headers only.
#define _Static_assert static_assert // NOLINT(bugprone-reserved-identifier): C11 reserves it for this
extern "C" {
#include "anim/anim_track.h"
#include "anim/anim_tracks.h"
#include "asset/asset_store.h"
#include "core/tune.h"
#include "edit/director_edit.h"
#include "hash/name_hash64.h"
#include "render/record/frame_record_format.h"
#include "render/texture/r3d_texture.h"
#include "render_host.h"
#include "scene/animator/animator.h"
#include "scene/camera/camera.h"
#include "scene/director/director.h"
#include "scene/renderer/renderer.h"
#include "scene/scene.h"
#include "scene/transform/transform.h"
#include "scene_viewer.h"
#include "stream/stream_provider.h"
}
#undef _Static_assert
