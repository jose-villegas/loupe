// ImZoomSlider's template uses ImVec2's operators, which imgui.h declares only so.
#define IMGUI_DEFINE_MATH_OPERATORS
#include "window/timeline_editor.hpp"

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <format>
#include <memory>
#include <span>
#include <utility>

#include "editor/doc.hpp"
#include "editor/placement.hpp"
#include "editor/scene_tool.hpp"
#include "engine/engine_frame.hpp"
#include "imgui.h"
#include "imgui_internal.h"
#include "implot.h"
#include "log/log.hpp"
#include "window/editor.hpp"
#include "window/flow.hpp"
#include "window/key_colours.hpp"
#include "window/panels.hpp"
#include "window/wait_notice.hpp"
// After imgui.h, whose types their headers use without including it.
#include "ImCurveEdit.h"
#include "ImZoomSlider.h"

namespace loupe::window {

namespace {

using editor::Track;

// The Curves graph's height, and a tangent handle's reach as a share of the
// time to the key's nearer neighbour.
constexpr float CURVES_MIN_HEIGHT = 120.0F;
// The speed match's, under it, its title and axes in it.
constexpr float SPEED_MIN_HEIGHT = 180.0F;
// The lines of text the Curves panel is tall: its ruler and a graph to drag keys on.
constexpr float CURVES_LINES = 14.0F;
constexpr float HANDLE_REACH = 0.3F;
// A handle never reaches past its key in time: tangents stay finite.
constexpr float HANDLE_MIN_MS = 1.0F;
// The sampled curve drawn over the graph: this many points across it.
constexpr int CURVE_SAMPLES = 160;
// The keys' times are seconds, the graph's and the director's milliseconds.
constexpr auto MS_PER_S = static_cast<float>(editor::MS_PER_S);
// Each component's colour on the graph: x, y, z, w.
constexpr std::array<ImU32, 4> COMPONENT_COLOURS = {IM_COL32(230, 90, 90, 255), IM_COL32(110, 200, 110, 255),
                                                    IM_COL32(100, 150, 240, 255), IM_COL32(220, 220, 220, 255)};
constexpr ImU32 HANDLE_COLOUR = IM_COL32(240, 200, 80, 255);
constexpr ImU32 BLOCK_COLOUR = IM_COL32(90, 130, 200, 255);
constexpr ImU32 HIDDEN = IM_COL32(0, 0, 0, 0);
constexpr std::array<const char*, 4> COMPONENT_NAMES = {"x", "y", "z", "w"};

const editor::Timeline*
shown_timeline(const Editor& editor) {
    const auto found = editor.work.docs.timelines.find(editor.timeline.director);
    return found == editor.work.docs.timelines.end() ? nullptr : &found->second;
}

editor::Timeline*
shown_timeline(Editor& editor) {
    // NOLINTNEXTLINE(cppcoreguidelines-pro-type-const-cast): the const lookup's, on an editor that is not const
    return const_cast<editor::Timeline*>(shown_timeline(std::as_const(editor)));
}

// The selected track's place in `tracks`; none when no track by that name is there.
std::optional<size_t>
selected_index(const Editor& editor, const std::vector<Track>& tracks) {
    const auto found =
        std::ranges::find_if(tracks, [&](const Track& track) { return track.name() == editor.timeline.track; });
    return found == tracks.end() ? std::nullopt : std::optional<size_t>(found - tracks.begin());
}

// The value a track of placement field `member` keys from `pose`; none for another field.
std::optional<editor::Value>
field_of(const std::string& member, const transformf_t& pose) {
    if (member == "position") {
        return editor::Value{pose.position.x, pose.position.y, pose.position.z, 0.0F};
    }
    if (member == "rotation") {
        return editor::Value{pose.rotation.x, pose.rotation.y, pose.rotation.z, pose.rotation.w};
    }
    if (member == "scale") {
        return editor::Value{pose.scale.x, pose.scale.y, pose.scale.z, 0.0F};
    }
    return std::nullopt;
}

// The identity pose with placement field `member` at `value`.
transformf_t
with_field(const std::string& member, const editor::Value& value) {
    transformf_t pose = transformf_identity();
    if (member == "position") {
        transformf_set_position(&pose, vec3f_t{value[0], value[1], value[2]});
    } else if (member == "rotation") {
        transformf_set_rotation(&pose, quatf_t{value[0], value[1], value[2], value[3]});
    } else if (member == "scale") {
        pose.scale = vec3f_t{value[0], value[1], value[2]};
    }
    return pose;
}

// The largest component's difference of `a` from `b` over `width`; a
// rotation's from either sign of `b`, the same turn.
float
difference(const editor::Value& a, const editor::Value& b, size_t width, bool rotation) {
    float plus = 0.0F;
    float minus = 0.0F;
    for (size_t c = 0; c < width; c++) {
        plus = std::max(plus, std::abs(a[c] - b[c]));
        minus = std::max(minus, std::abs(a[c] + b[c]));
    }
    return rotation ? std::min(plus, minus) : plus;
}

std::vector<double>
components(const editor::Value& value, size_t width) {
    return {value.begin(), value.begin() + static_cast<std::ptrdiff_t>(width)};
}

// The seconds between the ruler's labelled ticks: the first of these at
// least MIN_TICK_PX apart at the view's scale.
constexpr std::array<float, 12> TICK_STEPS_S = {0.01F, 0.02F, 0.05F, 0.1F,  0.2F,  0.5F,
                                                1.0F,  2.0F,  5.0F,  10.0F, 30.0F, 60.0F};
constexpr float MIN_TICK_PX = 64.0F;
// The names column both panels keep left of their time axis, in font sizes.
constexpr float NAMES_EM = 16.0F;
// The most an edit's wait takes of its line, in font sizes.
constexpr float EDIT_WAIT_EM = 14.0F;
// A key's diamond's half size, and how near a click picks one, in pixels.
constexpr float DIAMOND_PX = 5.0F;
constexpr ImU32 RULER_COLOUR = IM_COL32(45, 45, 52, 255);
constexpr ImU32 TICK_COLOUR = IM_COL32(150, 150, 160, 255);
constexpr ImU32 ROW_COLOUR = IM_COL32(38, 38, 44, 255);
constexpr ImU32 SELECTED_ROW_COLOUR = IM_COL32(50, 70, 105, 255);

float
names_width() {
    return ImGui::GetFontSize() * NAMES_EM;
}

// The edit's time axis placed in the current window, asked at a line's start:
// right of the names column, up to where a scrollbar would stand, one there or
// not, so the Timeline and Curves, tabs of one dock, put a second on the same
// pixel. Its seconds are kept, unless none were set or they fall outside
// [0, duration_s], then the whole timeline.
TimeAxis
place_axis(TimelineEdit& edit, float duration_s) {
    const float end = std::max(duration_s, editor::TIME_STEP_S);
    if (edit.hi_s <= edit.lo_s || edit.lo_s < 0.0F || edit.hi_s > end) {
        edit.lo_s = 0.0F;
        edit.hi_s = end;
    }
    const ImGuiStyle& style = ImGui::GetStyle();
    const float right = ImGui::GetWindowPos().x + ImGui::GetWindowWidth() - style.WindowPadding.x - style.ScrollbarSize;
    const float left = ImGui::GetCursorScreenPos().x + names_width();
    return {.x0 = left, .x1 = std::max(right, left + 1.0F), .lo_s = edit.lo_s, .hi_s = edit.hi_s};
}

// The ruler: a labelled tick every step that keeps them MIN_TICK_PX apart, a
// short one between; a press or drag on it holds the director at that time.
// True while it is held, `*t_s` the time under the mouse.
bool
draw_ruler(const TimeAxis& axis, float height, float* t_s) {
    const ImVec2 at = ImGui::GetCursorScreenPos();
    ImGui::SetCursorScreenPos({axis.x0, at.y});
    ImGui::InvisibleButton("ruler", {axis.x1 - axis.x0, height});
    ImDrawList* draw_list = ImGui::GetWindowDrawList();
    draw_list->AddRectFilled({axis.x0, at.y}, {axis.x1, at.y + height}, RULER_COLOUR);
    const float px_per_s = (axis.x1 - axis.x0) / (axis.hi_s - axis.lo_s);
    const auto fits = [px_per_s](float step) { return step * px_per_s >= MIN_TICK_PX; };
    const auto found = std::ranges::find_if(TICK_STEPS_S, fits);
    const float step = found == TICK_STEPS_S.end() ? TICK_STEPS_S.back() : *found;
    const int decimals = step < 0.1F ? 2 : step < 1.0F ? 1 : 0;
    for (auto i = static_cast<int64_t>(std::floor(axis.lo_s / step)); static_cast<float>(i) * step <= axis.hi_s; i++) {
        const float t = static_cast<float>(i) * step;
        const float x = axis.x(t);
        if (x >= axis.x0) {
            draw_list->AddLine({x, at.y + (height * 0.45F)}, {x, at.y + height}, TICK_COLOUR);
            const std::string label = std::format("{:.{}f}", t, decimals);
            draw_list->AddText({x + 3.0F, at.y}, TICK_COLOUR, label.c_str());
        }
        if (const float half = axis.x(t + (step * 0.5F)); half >= axis.x0 && half <= axis.x1) {
            draw_list->AddLine({half, at.y + (height * 0.75F)}, {half, at.y + height}, TICK_COLOUR);
        }
    }
    const bool held = ImGui::IsItemActive();
    if (held) {
        *t_s = std::clamp(axis.t(ImGui::GetIO().MousePos.x), axis.lo_s, axis.hi_s);
    }
    return held;
}

// A clip track's blocks on its row, each up to the next, its clip named,
// recorded into `drawn` when given.
void
draw_clip_blocks(const Track& track, const TimeAxis& axis, ImRect row, TimelineDrawn* drawn) {
    ImDrawList* draw_list = ImGui::GetWindowDrawList();
    const float mid = (row.Min.y + row.Max.y) * 0.5F;
    for (size_t i = 0; i < track.blocks.size(); i++) {
        const float end_s = i + 1 < track.blocks.size() ? track.blocks[i + 1].t : axis.hi_s;
        const ImVec2 lo(std::max(axis.x(track.blocks[i].t), axis.x0), row.Min.y + 2.0F);
        const ImVec2 hi(std::min(axis.x(end_s), axis.x1) - 1.0F, row.Max.y - 2.0F);
        if (hi.x > lo.x) {
            draw_list->AddRectFilled(lo, hi, BLOCK_COLOUR, 3.0F);
            // A name longer than its block ends with it.
            draw_list->PushClipRect(lo, hi, true);
            draw_list->AddText({lo.x + 4.0F, mid - (ImGui::GetTextLineHeight() * 0.5F)}, KEY_COLOUR,
                               track.blocks[i].clip.c_str());
            draw_list->PopClipRect();
            if (drawn != nullptr) {
                drawn->blocks.push_back({.x0 = lo.x, .x1 = hi.x, .clip = track.blocks[i].clip});
            }
        }
    }
}

// A track's marks on its row: its clip blocks, and a diamond per key inside
// the view. The selected row gives `drawn`: the diamonds are recorded there,
// and key `picked`'s is in the highlight.
void
draw_marks(const Track& track, const TimeAxis& axis, ImRect row, size_t picked, TimelineDrawn* drawn) {
    draw_clip_blocks(track, axis, row, drawn);
    ImDrawList* draw_list = ImGui::GetWindowDrawList();
    const float mid = (row.Min.y + row.Max.y) * 0.5F;
    for (size_t i = 0; i < track.keys.size(); i++) {
        const float x = axis.x(track.keys[i].t);
        if (x < axis.x0 || x > axis.x1) {
            continue;
        }
        const bool is_picked = drawn != nullptr && i == picked;
        if (drawn != nullptr) {
            drawn->key_x.push_back(x);
        }
        const ImU32 colour = is_picked ? PICKED_KEY_COLOUR : KEY_COLOUR;
        draw_list->AddQuadFilled({x, mid - DIAMOND_PX}, {x + DIAMOND_PX, mid}, {x, mid + DIAMOND_PX},
                                 {x - DIAMOND_PX, mid}, colour);
    }
}

// The selected track on ImCurveEdit: per component, its keys (x in ms) and,
// for the selected key, its in and out handles: a handle's slope is the
// key's tangent, autana's per-second slope. The curve's own line is drawn
// over the graph by draw_curve, as autana samples it, so ImCurveEdit draws
// only the points.
class KeyCurves final : public ImCurveEdit::Delegate {
  public:
    KeyCurves(Editor& editor, Track track, size_t key, const TimeAxis& axis)
        : editor_(editor), track_(std::move(track)), key_(key), axis_(axis) {
        build();
    }

    size_t
    GetCurveCount() override {
        return curves_.size();
    }

    ImCurveEdit::CurveType
    GetCurveType(size_t /*curve*/) const override {
        return ImCurveEdit::CurveLinear;
    }

    ImVec2&
    GetMin() override {
        return min_;
    }

    ImVec2&
    GetMax() override {
        return max_;
    }

    size_t
    GetPointCount(size_t curve) override {
        return curves_[curve].size();
    }

    uint32_t
    GetCurveColor(size_t /*curve*/) override {
        return HIDDEN;
    }

    ImVec2*
    GetPoints(size_t curve) override {
        return curves_[curve].data();
    }

    // ImCurveEdit's signature: a curve and its point.
    int
    EditPoint(size_t curve, int point, ImVec2 value) override { // NOLINT(bugprone-easily-swappable-parameters)
        const size_t component = curve / 2;
        auto& keys = track_.keys;
        if (curve % 2 == 0) {
            const auto index = static_cast<size_t>(point);
            keys[index].t = moved_time(keys, index, value.x / MS_PER_S);
            keys[index].v[component] = value.y;
            key_ = index;
        } else {
            track_ = editor::with_free_tangents(track_);
            editor::TrackKey& key = track_.keys[key_];
            const bool out = point == 1;
            float reach_ms = value.x - (key.t * MS_PER_S);
            reach_ms = out ? std::max(reach_ms, HANDLE_MIN_MS) : std::min(reach_ms, -HANDLE_MIN_MS);
            const float slope = (value.y - key.v[component]) / (reach_ms / MS_PER_S);
            (out ? key.out : key.in)[component] = slope;
        }
        send();
        build();
        return point;
    }

    void
    AddPoint(size_t curve, ImVec2 value) override {
        if (curve % 2 != 0) {
            return;
        }
        const float t = editor::rounded(std::max(0.0F, value.x / MS_PER_S), editor::TIME_STEP_S);
        editor::Value v = editor::Curve(track_).at(t);
        v[curve / 2] = value.y;
        track_ = editor::with_key_at(track_, t, v, &key_);
        send();
        // A double-click is the whole edit: no EndEdit follows it.
        editor_.timeline.drag.end(editor_.work);
        build();
    }

    void
    EndEdit() override {
        editor_.timeline.drag.end(editor_.work);
    }

    size_t
    key() const {
        return key_;
    }

    const Track&
    track() const {
        return track_;
    }

  private:
    // Where key `index` lands dragged to `t`: on the millisecond and strictly
    // between its neighbours, else where it was. The first key stays at 0,
    // where keys_file.py wants a key track to start.
    static float
    moved_time(const std::vector<editor::TrackKey>& keys,
               size_t index, // NOLINT(bugprone-easily-swappable-parameters): a key's place, then its dragged time
               float t) {
        const float on_ms = editor::rounded(t, editor::TIME_STEP_S);
        const bool after_last = index == 0 || on_ms > keys[index - 1].t;
        const bool before_next = index + 1 == keys.size() || on_ms < keys[index + 1].t;
        return index > 0 && after_last && before_next ? on_ms : keys[index].t;
    }

    void
    send() {
        std::vector<Track> now = editor_.timeline.drag.shown(editor_.work, editor_.timeline.director);
        if (const std::optional<size_t> at = selected_index(editor_, now)) {
            now[*at] = track_;
            editor_.timeline.drag.set(editor_.work, editor_.timeline.director, std::move(now));
        }
        editor_.timeline.key = static_cast<int>(key_);
    }

    void
    build() {
        const auto& keys = track_.keys;
        curves_.assign(static_cast<size_t>(track_.width) * 2, {});
        if (keys.empty()) {
            return;
        }
        float lo_v = keys.front().v[0];
        float hi_v = lo_v;
        for (size_t c = 0; c < track_.width; c++) {
            for (const editor::TrackKey& key : keys) {
                curves_[c * 2].emplace_back(key.t * MS_PER_S, key.v[c]);
                lo_v = std::min(lo_v, key.v[c]);
                hi_v = std::max(hi_v, key.v[c]);
            }
        }
        if (track_.interp == editor::Interp::Cubic && key_ < keys.size()) {
            add_handles();
        }
        const float pad = std::max(0.5F, (hi_v - lo_v) * 0.15F);
        // The Timeline's seconds; ImCurveEdit counts its last x in.
        min_ = {axis_.lo_s * MS_PER_S, lo_v - pad};
        max_ = {(axis_.hi_s * MS_PER_S) - 1.0F, hi_v + pad};
    }

    // The picked key's in and out handles, each component's curve after its keys':
    // HANDLE_REACH of the way to its nearer neighbour, along its tangent.
    void
    add_handles() {
        const auto& keys = track_.keys;
        const editor::TrackKey& key = keys[key_];
        const float before = key_ > 0 ? key.t - keys[key_ - 1].t : 0.0F;
        const float after = key_ + 1 < keys.size() ? keys[key_ + 1].t - key.t : 0.0F;
        const float nearer = std::min(before > 0.0F ? before : after, after > 0.0F ? after : before);
        const float reach = std::max(nearer, editor::TIME_STEP_S) * HANDLE_REACH;
        const std::vector<editor::Value> autos = editor::auto_tangents(track_);
        const editor::Value& in = track_.tangents ? key.in : autos[key_];
        const editor::Value& out = track_.tangents ? key.out : autos[key_];
        for (size_t c = 0; c < track_.width; c++) {
            curves_[(c * 2) + 1].emplace_back((key.t - reach) * MS_PER_S, key.v[c] - (in[c] * reach));
            curves_[(c * 2) + 1].emplace_back((key.t + reach) * MS_PER_S, key.v[c] + (out[c] * reach));
        }
    }

    Editor& editor_;
    Track track_;
    size_t key_;
    TimeAxis axis_;
    std::vector<std::vector<ImVec2>> curves_;
    ImVec2 min_, max_;
};

// The track's curve as autana samples it, the selected key's handle lines
// and the playhead, over the graph ImCurveEdit drew at `origin` with `size`
// and `curves`' range; where it drew the key and the playhead into `drawn`.
void
draw_curve(KeyCurves& curves, ImVec2 origin, ImVec2 size, float playhead_s, CurvesDrawn& drawn) {
    const Track& track = curves.track();
    const ImVec2 min = curves.GetMin();
    const ImVec2 max = curves.GetMax();
    // ImCurveEdit's own range: its last frame counted in, +1 on x.
    const ImVec2 range(max.x - min.x + 1.0F, max.y - min.y);
    const auto screen = [&](float x_ms, float y) {
        return ImVec2(origin.x + ((x_ms - min.x) / range.x * size.x),
                      origin.y + size.y - ((y - min.y) / range.y * size.y));
    };
    const editor::Curve curve(track);
    std::array<std::array<ImVec2, CURVE_SAMPLES + 1>, std::tuple_size_v<editor::Value>> lines{};
    for (size_t i = 0; i <= CURVE_SAMPLES; i++) {
        const float x = min.x + (range.x * static_cast<float>(i) / CURVE_SAMPLES);
        const editor::Value v = curve.at(x / MS_PER_S);
        for (size_t c = 0; c < track.width; c++) {
            lines[c][i] = screen(x, v[c]);
        }
    }
    ImDrawList* draw_list = ImGui::GetForegroundDrawList();
    // Over the graph, and inside the window: the foreground list draws over every window, its tab bar too.
    ImRect clip(origin, ImVec2(origin.x + size.x, origin.y + size.y));
    clip.ClipWith(ImGui::GetCurrentWindow()->InnerClipRect);
    draw_list->PushClipRect(clip.Min, clip.Max, false);
    const float playhead_x = screen(playhead_s * MS_PER_S, min.y).x;
    draw_list->AddLine({playhead_x, origin.y}, {playhead_x, origin.y + size.y}, NOW_COLOUR, 1.0F);
    for (size_t c = 0; c < track.width; c++) {
        draw_list->AddPolyline(lines[c].data(), static_cast<int>(lines[c].size()), COMPONENT_COLOURS[c], 2.0F,
                               ImDrawFlags_None);
        const size_t handles = (c * 2) + 1;
        if (curves.GetPointCount(handles) == 2) {
            const ImVec2* points = curves.GetPoints(handles);
            const editor::TrackKey& key = track.keys[curves.key()];
            const ImVec2 at = screen(key.t * MS_PER_S, key.v[c]);
            draw_list->AddLine(screen(points[0].x, points[0].y), at, HANDLE_COLOUR, 1.0F);
            draw_list->AddLine(at, screen(points[1].x, points[1].y), HANDLE_COLOUR, 1.0F);
        }
    }
    draw_list->PopClipRect();
    drawn.playhead_x = playhead_x;
    if (curves.key() < track.keys.size()) {
        drawn.key_x = screen(track.keys[curves.key()].t * MS_PER_S, min.y).x;
    }
}

// The save's wait, else the last edit's to play, in the room left on the last item's line, so nothing moves.
void
draw_edit_wait(const Editor& editor) {
    const BackgroundJob<BuiltTracks>& building = editor.timeline.building;
    WaitNotice notice;
    if (editor.saving.running()) {
        notice = save_notice(editor);
    } else if (building.running() && !building.landed()) {
        notice = wait_notice("Applying the edit", building.elapsed_s());
    }
    if (notice.text.empty()) {
        return;
    }
    ImGui::SameLine();
    const float room = std::max(ImGui::GetContentRegionAvail().x, 1.0F);
    draw_wait_notice(notice, false, std::min(room, ImGui::GetFontSize() * EDIT_WAIT_EM));
}

// The selected key's index, time and value fields, and its tangents for a
// track that keeps them; a change moves the track's edit.
void
draw_key_fields(Editor& editor, Track track) {
    TimelineEdit& edit = editor.timeline;
    ImGui::SetNextItemWidth(ImGui::GetFontSize() * 5.0F);
    if (ImGui::InputInt("Key", &edit.key)) {
        edit.key = std::clamp(edit.key, 0, static_cast<int>(track.keys.size()) - 1);
    }
    draw_edit_wait(editor);
    edit.key = std::clamp(edit.key, 0, std::max(0, static_cast<int>(track.keys.size()) - 1));
    if (track.keys.empty()) {
        return;
    }
    const auto index = static_cast<size_t>(edit.key);
    ImGui::TextDisabled("at %.3f s", static_cast<double>(track.keys[index].t));
    const std::array<const char*, 3> labels = {"Value", "In", "Out"};
    const float column = field_column(labels);
    // A field of `target` changed: the edit moves to `target`; its release ends the edit.
    const auto edited = [&](bool changed, const Track& target) {
        if (changed) {
            std::vector<Track> now = editor.timeline.drag.shown(editor.work, edit.director);
            if (const std::optional<size_t> at = selected_index(editor, now)) {
                now[*at] = target;
                editor.timeline.drag.set(editor.work, edit.director, std::move(now));
            }
        }
        if (ImGui::IsItemDeactivatedAfterEdit()) {
            editor.timeline.drag.end(editor.work);
        }
    };
    const auto values = [](const Track& target, editor::Value& value) {
        return std::span<float>(value.data(), target.width);
    };
    edited(field_row("Value", column, values(track, track.keys[index].v), 0.01F, "%.3f"), track);
    if (track.interp == editor::Interp::Cubic) {
        // A tangent typed frees them all, at the auto ones they played with.
        Track free = editor::with_free_tangents(track);
        edited(field_row("In", column, values(free, free.keys[index].in), 0.01F, "%.3f"), free);
        edited(field_row("Out", column, values(free, free.keys[index].out), 0.01F, "%.3f"), free);
    }
}

// The object's path speed over time, from the track's position curve, and
// each block's span: the speed a block's clip plays at to match its stretch,
// on the panel's time axis.
void
draw_speed_match(const TimeAxis& axis, const Track& position, const Track* blocks) {
    const float height = std::max(SPEED_MIN_HEIGHT, ImGui::GetContentRegionAvail().y);
    ImGui::SetCursorScreenPos({axis.x0, ImGui::GetCursorScreenPos().y});
    if (position.keys.size() < 2 || !ImPlot::BeginPlot("Speed match", ImVec2(axis.x1 - axis.x0, height))) {
        return;
    }
    const editor::Curve curve(position);
    const float step = position.keys.back().t / CURVE_SAMPLES;
    std::array<float, CURVE_SAMPLES> times{}, speeds{};
    editor::Value last = curve.at(0.0F);
    for (size_t i = 0; i < CURVE_SAMPLES; i++) {
        times[i] = step * static_cast<float>(i + 1);
        const editor::Value now = curve.at(times[i]);
        speeds[i] = vec3f_length(vec3f_t{now[0] - last[0], now[1] - last[1], now[2] - last[2]}) / step;
        last = now;
    }
    ImPlot::SetupAxes("s", "m/s");
    ImPlot::SetupAxisLimits(ImAxis_X1, static_cast<double>(axis.lo_s), static_cast<double>(axis.hi_s),
                            ImPlotCond_Always);
    ImPlot::PlotLine("path speed", times.data(), speeds.data(), static_cast<int>(times.size()));
    if (blocks != nullptr) {
        for (const editor::ClipBlock& block : blocks->blocks) {
            const auto at = static_cast<double>(block.t);
            ImPlot::PlotInfLines(block.clip.c_str(), &at, 1);
        }
    }
    ImPlot::EndPlot();
}

// A clip track's blocks, and the speed match against its object's position track, when it has one.
void
draw_blocks(const TimeAxis& axis, const Track& track, const std::vector<Track>& tracks) {
    ImGui::Columns(2, "blocks", false);
    ImGui::SetColumnOffset(1, axis.x0 - ImGui::GetWindowPos().x);
    for (const editor::ClipBlock& block : track.blocks) {
        ImGui::BulletText("%.3f s  %s  x%.2f", static_cast<double>(block.t), block.clip.c_str(),
                          static_cast<double>(block.speed.value_or(1.0F)));
    }
    ImGui::NextColumn();
    const auto position = std::ranges::find_if(tracks, [&](const Track& other) {
        return other.track == track.track && other.path == track.path && other.member() == "position";
    });
    if (position != tracks.end()) {
        draw_speed_match(axis, *position, &track);
    }
    ImGui::Columns(1);
}

// With more than one track-form director, which one the Timeline shows.
void
pick_director(Editor& editor, const Frames& frames) {
    TimelineEdit& edit = editor.timeline;
    if (editor.work.docs.timelines.size() < 2 || !ImGui::BeginCombo("Director", edit.director.c_str())) {
        return;
    }
    for (const auto& [director, other] : editor.work.docs.timelines) {
        // manual: data, the scene's directors
        if (ImGui::Selectable(director.c_str(), director == edit.director) && director != edit.director) {
            editor.timeline.drag.end(editor.work);
            // Its own time, and nothing of the other's picked.
            const std::optional<Frames::DirectorClock> clock = frames.director_clock(director);
            edit.director = director;
            edit.time_s = clock ? static_cast<float>(clock->t_ms) / MS_PER_S : 0.0F;
            edit.track.clear();
            edit.key = 0;
        }
    }
    ImGui::EndCombo();
}

// Holds the shown director at the time field's time, on the millisecond and within its length.
void
seek_to(Editor& editor, Frames& frames, Timeline& playback, float seconds, float duration_s) {
    playback.playing = false;
    TimelineEdit& edit = editor.timeline;
    edit.time_s = std::clamp(editor::rounded(seconds, editor::TIME_STEP_S), 0.0F, duration_s);
    (void)frames.seek_director(edit.director, static_cast<uint32_t>(std::lround(edit.time_s * MS_PER_S)));
}

// The frame run can end independently of the director. Give it room to
// advance again without losing the time picked on either ruler.
bool
resume_director(Frames& frames, const std::string& director) {
    if (frames.index() >= frames.count()) {
        const auto clock = frames.director_clock(director);
        if (!clock || !frames.seek(frames.first_seekable()) || !frames.seek_director(director, clock->t_ms)) {
            return false;
        }
    }
    return frames.play_director(director);
}

// Play or Pause, the time field, Key here and Save, the wait for an edit to play, and the last refusal to.
void
draw_transport(Editor& editor, Frames& frames, Timeline& playback, const std::optional<Frames::DirectorClock>& clock) {
    const TimelineEdit& edit = editor.timeline;
    const bool playing = playback.playing && clock && clock->playing;
    const float duration_s = clock ? static_cast<float>(clock->duration_ms) / MS_PER_S : 0.0F;
    if (ImGui::Button(playing ? "Pause" : "Play")) {
        if (playing && clock) {
            playback.playing = false;
            (void)frames.seek_director(edit.director, clock->t_ms);
        } else {
            playback.playing = resume_director(frames, edit.director);
        }
    }
    ImGui::SameLine();
    ImGui::SetNextItemWidth(ImGui::GetFontSize() * 7.0F);
    if (float typed = edit.time_s; ImGui::InputFloat("Time", &typed, 0.05F, 0.5F, "%.3f")) {
        seek_to(editor, frames, playback, typed, duration_s);
    }
    ImGui::SameLine();
    ImGui::TextDisabled("/ %.3f s", static_cast<double>(duration_s));
    ImGui::SameLine();
    const bool key = ImGui::Button("Key here")
                     || (!ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_K, false)
                         && ImGui::IsWindowFocused(ImGuiFocusedFlags_RootAndChildWindows));
    ImGui::SetItemTooltip("Key the selected track at this time from the object as the Inspector places it (K)");
    if (std::string why; key && !key_here(editor, &why)) {
        editor.status = "Not keyed: " + why;
    }
    ImGui::SameLine();
    if (ImGui::Button("Save")) {
        apply(editor, EditAsk{.save = true, .as_step = false});
    }
    draw_edit_wait(editor);
    if (const auto refused = edit.refused.find(edit.director); refused != edit.refused.end()) {
        ImGui::TextColored(ImVec4(1.0F, 0.45F, 0.4F, 1.0F), "Not played: %s", refused->second.c_str());
    }
}

// The key of `track` drawn nearest `x`, within DIAMOND_PX; none when none is.
std::optional<size_t>
key_near(const Track& track, const TimeAxis& axis, float x) {
    std::optional<size_t> nearest;
    float best = DIAMOND_PX;
    for (size_t i = 0; i < track.keys.size(); i++) {
        const float off = std::abs(axis.x(track.keys[i].t) - x);
        if (off <= best) {
            best = off;
            nearest = i;
        }
    }
    return nearest;
}

// One track's row: its name in the names column, which picks it for Curves,
// and its marks across the time axis, where a click picks it and the key at
// the mouse.
void
draw_track_row(Editor& editor, size_t index, const TimeAxis& axis, float y) {
    TimelineEdit& edit = editor.timeline;
    const Track& track = editor.timeline.drag.shown(editor.work, edit.director)[index];
    const std::string name = track.name();
    const bool selected = name == edit.track;
    const float height = ImGui::GetFrameHeight();
    ImGui::SetCursorScreenPos({axis.x0 - names_width(), y});
    // manual: data, the timeline's tracks
    if (ImGui::Selectable(name.c_str(), selected, ImGuiSelectableFlags_None,
                          {names_width() - ImGui::GetStyle().ItemSpacing.x, height})) {
        edit.track = name;
        edit.key = 0;
    }
    ImGui::SetCursorScreenPos({axis.x0, y});
    const ImRect row({axis.x0, y}, {axis.x1, y + height});
    ImGui::GetWindowDrawList()->AddRectFilled(row.Min, row.Max, selected ? SELECTED_ROW_COLOUR : ROW_COLOUR);
    ImGui::PushID(static_cast<int>(index));
    const bool clicked = ImGui::InvisibleButton("keys", row.GetSize());
    ImGui::PopID();
    if (clicked) {
        const std::optional<size_t> key = key_near(track, axis, ImGui::GetIO().MousePos.x);
        edit.key = key ? static_cast<int>(*key) : 0;
        edit.track = name;
    }
    draw_marks(track, axis, row, static_cast<size_t>(edit.key), selected ? &edit.drawn : nullptr);
}

// The ruler, a row per track and the playhead over them at the time field's
// time: a press or drag on the ruler moves it and holds the director there.
// Under them ImZoomSlider sets the seconds both panels show.
void
draw_track_rows(Editor& editor, Frames& frames, Timeline& playback, const std::optional<Frames::DirectorClock>& clock) {
    TimelineEdit& edit = editor.timeline;
    const size_t count = editor.timeline.drag.shown(editor.work, edit.director).size();
    const float duration_s = clock ? static_cast<float>(clock->duration_ms) / MS_PER_S : 0.0F;
    const ImVec2 origin = ImGui::GetCursorScreenPos();
    const TimeAxis axis = place_axis(edit, duration_s);
    edit.drawn.axis = axis;
    const float height = ImGui::GetFrameHeight();
    ImGui::TextDisabled("s");
    ImGui::SetCursorScreenPos(origin);
    if (float t_s = 0.0F; draw_ruler(axis, height, &t_s)) {
        seek_to(editor, frames, playback, t_s, duration_s);
    }
    for (size_t i = 0; i < count; i++) {
        draw_track_row(editor, i, axis, origin.y + (height * static_cast<float>(i + 1)));
    }
    const float bottom = origin.y + (height * static_cast<float>(count + 1));
    if (const float x = axis.x(edit.time_s); x >= axis.x0 && x <= axis.x1) {
        ImDrawList* draw_list = ImGui::GetWindowDrawList();
        draw_list->AddLine({x, origin.y}, {x, bottom}, NOW_COLOUR, 2.0F);
        draw_list->AddTriangleFilled({x - DIAMOND_PX, origin.y}, {x + DIAMOND_PX, origin.y},
                                     {x, origin.y + DIAMOND_PX * 1.5F}, NOW_COLOUR);
        edit.drawn.playhead_x = x;
    }
    ImGui::SetCursorScreenPos({axis.x0, bottom + ImGui::GetStyle().ItemSpacing.y});
    ImZoomSlider::ImZoomSlider(0.0F, std::max(duration_s, editor::TIME_STEP_S), edit.lo_s, edit.hi_s);
}

// What this frame drew into `seen`, read back through its panel's ruler from where
// it was drawn rather than from the times it was drawn for.
void
observe_drawn(const TimelineEdit& edit, Observed& seen) {
    const TimelineDrawn& drawn = edit.drawn;
    const auto ms = [](const TimeAxis& axis, float x) { return static_cast<double>(axis.t(x) * MS_PER_S); };
    if (drawn.playhead_x) {
        seen.playhead_ms = ms(drawn.axis, *drawn.playhead_x);
    }
    for (const float x : drawn.key_x) {
        seen.key_marks_ms.push_back(ms(drawn.axis, x));
    }
    for (const DrawnBlock& block : drawn.blocks) {
        seen.block_marks_ms.push_back(ms(drawn.axis, block.x0));
        seen.block_marks_ms.push_back(ms(drawn.axis, block.x1));
        seen.block_clips.push_back(block.clip);
    }
    if (drawn.curves.key_x) {
        seen.curve_key_ms = ms(drawn.curves.axis, *drawn.curves.key_x);
    }
    if (drawn.curves.playhead_x) {
        seen.curve_playhead_ms = ms(drawn.curves.axis, *drawn.curves.playhead_x);
    }
}

// Gives the engine the tracks built, once they are, unless their build was
// cancelled. False when they are refused, by trck or the engine.
bool
play_built(TimelineEdit& edit, Frames& frames) {
    std::optional<BuiltTracks> built = edit.building.take();
    if (!built || edit.building.cancelled()) {
        return true;
    }
    const std::string& director = edit.asked.director;
    // Tried once per change: a refusal stays on screen until the tracks change again.
    edit.sent[director] = edit.asked.tracks;
    if (built->trck && frames.set_tracks(director, std::move(*built->trck), &built->why)) {
        edit.refused.erase(director);
        return true;
    }
    const std::string& why = edit.refused[director] = built->why.empty() ? "the Console says why" : built->why;
    log::error(std::format("{}'s timeline does not play: {}", director, why));
    return false;
}

} // namespace

void
open_timelines(Editor& editor, std::map<std::string, editor::Timeline> timelines) {
    const std::vector<editor::DirectorSource>& directors = editor.work.docs.scene.directors;
    const auto first = std::ranges::find_if(
        directors, [&](const editor::DirectorSource& source) { return timelines.contains(source.director); });
    if (first != directors.end()) {
        editor.timeline.director = first->director;
    }
    for (auto& [director, timeline] : timelines) {
        editor.timeline.sent[director] = timeline.tracks;
        editor.work.docs.timelines[director] = std::move(timeline);
    }
}

bool
key_here(Editor& editor, std::string* why) {
    TimelineEdit& edit = editor.timeline;
    editor::Timeline* timeline = shown_timeline(editor);
    const std::optional<size_t> at = timeline != nullptr ? selected_index(editor, timeline->tracks) : std::nullopt;
    if (!at) {
        *why = "select a track to key";
        return false;
    }
    const Track& track = timeline->tracks[*at];
    const std::string object = timeline->object_of(track);
    const editor::Object* placed = editor.work.docs.scene.find(object);
    if (placed == nullptr || object != editor.selected) {
        *why = std::format("select {} to key its {}", object.empty() ? track.track : object, track.field);
        return false;
    }
    // The Inspector places in autana's frame; a keys file is in glTF's (engine/engine_frame.hpp).
    const std::optional<editor::Value> local =
        field_of(track.member(), engine_frame(editor::to_transform(placed->local)));
    if (!local || !track.editable()) {
        *why = std::format("Key here keys a placement; {} is not one", track.field);
        return false;
    }
    std::vector<Track> now = timeline->tracks;
    size_t index = 0;
    now[*at] = editor::with_key_at(track, edit.time_s, editor::without_offset(track, *local), &index);
    editor.work.push(std::make_unique<editor::SetTracks>(timeline->director, timeline->tracks, std::move(now)));
    edit.key = static_cast<int>(index);
    return true;
}

bool
sync_timelines(Editor& editor, Frames& frames, const std::filesystem::path& folder) {
    TimelineEdit& edit = editor.timeline;
    const std::map<std::string, editor::Timeline>& timelines = editor.work.docs.timelines;
    if (edit.building.running()) {
        const auto now = timelines.find(edit.asked.director);
        if (now == timelines.end() || now->second.tracks != edit.asked.tracks) {
            edit.building.cancel();
        }
    }
    const bool ok = play_built(edit, frames);
    if (edit.building.running() || edit.drag.open() || saving(editor)) {
        return ok;
    }
    const auto changed = std::ranges::find_if(
        timelines, [&](const auto& entry) { return edit.sent[entry.first] != entry.second.tracks; });
    if (changed != timelines.end()) {
        edit.asked = changed->second;
        edit.building.start([timeline = edit.asked, folder](const std::stop_token& stop) {
            BuiltTracks built;
            built.trck = editor::timeline_trck(timeline, folder, &built.why, stop);
            return built;
        });
    }
    return ok;
}

void
follow_clock(TimelineEdit& edit, const Frames& frames) {
    if (const std::optional<Frames::DirectorClock> clock = frames.director_clock(edit.director);
        clock && clock->playing) {
        edit.time_s = static_cast<float>(clock->t_ms) / MS_PER_S;
    }
}

float
curves_height() {
    return ImGui::GetFontSize() * CURVES_LINES;
}

void
draw_timeline(Editor& editor, Frames& frames, Timeline& playback) {
    editor.timeline.drawn.forget_timeline();
    if (shown_timeline(editor) == nullptr) {
        hint("The scene has no track-form timeline");
        return;
    }
    pick_director(editor, frames);
    const std::optional<Frames::DirectorClock> clock = frames.director_clock(editor.timeline.director);
    draw_transport(editor, frames, playback, clock);
    draw_track_rows(editor, frames, playback, clock);
}

void
draw_curves(Editor& editor, Frames& frames, Timeline& playback) {
    editor.timeline.drawn.curves = {};
    const editor::Timeline* timeline = shown_timeline(editor);
    if (timeline == nullptr) {
        return;
    }
    const std::vector<Track>& tracks = editor.timeline.drag.shown(editor.work, editor.timeline.director);
    const std::optional<size_t> at = selected_index(editor, tracks);
    if (!at) {
        hint("Select a track in the Timeline");
        return;
    }
    const Track& track = tracks[*at];
    if (!track.editable() || track.is_blocks()) {
        ImGui::TextUnformatted(track.name().c_str());
        ImGui::SameLine();
        ImGui::TextDisabled("%s", timeline->object_of(track).c_str());
    }
    if (!track.editable()) {
        hint("A name track: edit its keys in its keys file");
        return;
    }
    const std::optional<Frames::DirectorClock> clock = frames.director_clock(editor.timeline.director);
    const float duration_s = clock ? static_cast<float>(clock->duration_ms) / MS_PER_S : 0.0F;
    const TimeAxis axis = place_axis(editor.timeline, duration_s);
    editor.timeline.drawn.curves.axis = axis;
    if (track.is_blocks()) {
        draw_blocks(axis, track, tracks);
        return;
    }
    // Its own copy: the fields' and the graph's edits may replace `tracks`, so what follows reads it.
    KeyCurves curves(editor, track, static_cast<size_t>(std::max(0, editor.timeline.key)), axis);
    // The fields left of the time axis, its ruler and the graph on it, where the Timeline's rows have them.
    ImGui::Columns(2, "curves", false);
    ImGui::SetColumnOffset(1, axis.x0 - ImGui::GetWindowPos().x);
    ImGui::TextUnformatted(curves.track().name().c_str());
    ImGui::TextDisabled("%s", timeline->object_of(curves.track()).c_str());
    for (size_t c = 0; c < curves.track().width; c++) {
        if (c > 0) {
            ImGui::SameLine();
        }
        ImGui::TextColored(ImGui::ColorConvertU32ToFloat4(COMPONENT_COLOURS[c]), "%s", COMPONENT_NAMES[c]);
    }
    draw_key_fields(editor, curves.track());
    ImGui::NextColumn();
    if (float t_s = 0.0F; draw_ruler(axis, ImGui::GetFrameHeight(), &t_s)) {
        seek_to(editor, frames, playback, t_s, duration_s);
    }
    const bool position = curves.track().member() == "position";
    // All the height the panel has, the speed match a scroll below.
    const ImVec2 size(axis.x1 - axis.x0, std::max(CURVES_MIN_HEIGHT, ImGui::GetContentRegionAvail().y));
    const ImVec2 origin(axis.x0, ImGui::GetCursorScreenPos().y);
    ImGui::SetCursorScreenPos(origin);
    ImCurveEdit::Edit(curves, size, ImGui::GetID("graph"));
    draw_curve(curves, origin, size, editor.timeline.time_s, editor.timeline.drawn.curves);
    if (position) {
        draw_speed_match(axis, curves.track(), nullptr);
    }
    ImGui::Columns(1);
}

void
observe_timeline(const Editor& editor, const Frames& frames, Observed& seen) {
    const editor::Timeline* timeline = shown_timeline(editor);
    if (timeline == nullptr) {
        return;
    }
    if (const std::optional<Frames::DirectorClock> clock = frames.director_clock(editor.timeline.director)) {
        seen.director_ms = static_cast<int>(clock->t_ms);
        seen.director_playing = clock->playing;
    }
    observe_drawn(editor.timeline, seen);
    if (const auto refused = editor.timeline.refused.find(editor.timeline.director);
        refused != editor.timeline.refused.end()) {
        seen.not_played = refused->second;
    }
    const std::vector<Track>& tracks = editor.timeline.drag.shown(editor.work, editor.timeline.director);
    const std::optional<size_t> at = selected_index(editor, tracks);
    if (!at) {
        return;
    }
    const Track& track = tracks[*at];
    seen.track = track.name();
    seen.track_keys = static_cast<int>(track.is_blocks() ? track.blocks.size() : track.keys.size());
    if (track.is_blocks() || track.keys.empty() || !track.editable()) {
        return;
    }
    const auto key = static_cast<size_t>(std::clamp(editor.timeline.key, 0, seen.track_keys - 1));
    seen.key_ms = static_cast<int>(std::lround(track.keys[key].t * MS_PER_S));
    seen.key_v = components(track.keys[key].v, track.width);
    const std::string member = track.member();
    const editor::Value authored =
        editor::with_offset(track, editor::Curve(track).at(static_cast<float>(seen.director_ms) / MS_PER_S));
    // In autana's frame, as the Inspector and the engine's pose are.
    const std::optional<editor::Value> curve = field_of(member, engine_frame(with_field(member, authored)));
    if (!curve) {
        return;
    }
    seen.curve_v = components(*curve, track.width);
    if (const std::optional<transformf_t> pose = frames.local_pose(timeline->object_of(track))) {
        if (const std::optional<editor::Value> local = field_of(member, *pose)) {
            seen.track_error = difference(*local, *curve, track.width, member == "rotation");
        }
    }
}

} // namespace loupe::window
