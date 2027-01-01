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
#include "ui/flow.hpp"
#include "ui/icons.hpp"
#include "ui/theme.hpp"
#include "ui/wait_notice.hpp"
#include "window/editor.hpp"
#include "window/panels.hpp"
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
constexpr float HANDLE_REACH = 0.3F;
// A handle never reaches past its key in time: tangents stay finite.
constexpr float HANDLE_MIN_MS = 1.0F;
// The sampled curve drawn over the graph: this many points across it.
constexpr int CURVE_SAMPLES = 160;
// The keys' times are seconds, the graph's and the director's milliseconds.
constexpr auto MS_PER_S = static_cast<float>(editor::MS_PER_S);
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
constexpr float NAMES_EM = 15.0F;
// The most an edit's wait takes of its line, in font sizes.
constexpr float EDIT_WAIT_EM = 14.0F;
// A key's diamond's half size, and how near a click picks one, in pixels.
constexpr float DIAMOND_PX = 5.0F;

float
names_width() {
    return ImGui::GetFontSize() * NAMES_EM;
}

// Always reserve the scrollbar's width so Timeline and Curves line up.
TimeAxis
place_axis(float lo_s, float hi_s) {
    const ImGuiStyle& style = ImGui::GetStyle();
    const float right = ImGui::GetWindowPos().x + ImGui::GetWindowWidth() - style.WindowPadding.x - style.ScrollbarSize;
    const float left = ImGui::GetCursorScreenPos().x + names_width();
    return {.x0 = left, .x1 = std::max(right, left + 1.0F), .lo_s = lo_s, .hi_s = hi_s};
}

TimeAxis
place_axis(TimelineEdit& edit, float duration_s) {
    const float end = std::max(duration_s, editor::TIME_STEP_S);
    if (edit.hi_s <= edit.lo_s || edit.lo_s < 0.0F || edit.hi_s > end) {
        edit.lo_s = 0.0F;
        edit.hi_s = end;
    }
    return place_axis(edit.lo_s, edit.hi_s);
}

// A labelled tick each step, a short one between. While held, return the time under the mouse.
bool
draw_ruler(const TimeAxis& axis, float height, float* t_s) {
    const ImVec2 at = ImGui::GetCursorScreenPos();
    ImGui::SetCursorScreenPos({axis.x0, at.y});
    ImGui::InvisibleButton("ruler", {axis.x1 - axis.x0, height});
    ImDrawList* draw_list = ImGui::GetWindowDrawList();
    const ImU32 tick = ImGui::GetColorU32(ImGuiCol_TextDisabled);
    const float px_per_s = (axis.x1 - axis.x0) / (axis.hi_s - axis.lo_s);
    const auto fits = [px_per_s](float step) { return step * px_per_s >= MIN_TICK_PX; };
    const auto found = std::ranges::find_if(TICK_STEPS_S, fits);
    const float step = found == TICK_STEPS_S.end() ? std::ceil(MIN_TICK_PX / px_per_s / 60) * 60 : *found;
    const int decimals = step < 0.1F ? 2 : step < 1.0F ? 1 : 0;
    for (auto i = static_cast<int64_t>(std::floor(axis.lo_s / step)); static_cast<float>(i) * step <= axis.hi_s; i++) {
        const float t = static_cast<float>(i) * step;
        const float x = axis.x(t);
        if (x >= axis.x0) {
            draw_list->AddLine({x, at.y + (height * 0.65F)}, {x, at.y + height}, tick);
            const std::string label = std::format("{:.{}f}", t, decimals);
            const float width = ImGui::CalcTextSize(label.c_str()).x;
            const float left = std::max(axis.x0, std::min(x - width / 2, axis.x1 - width));
            draw_list->AddText({left, at.y}, tick, label.c_str());
        }
        if (const float half = axis.x(t + (step * 0.5F)); half >= axis.x0 && half <= axis.x1) {
            draw_list->AddLine({half, at.y + (height * 0.75F)}, {half, at.y + height}, tick);
        }
    }
    const bool held = ImGui::IsItemActive();
    if (held) {
        *t_s = std::clamp(axis.t(ImGui::GetIO().MousePos.x), axis.lo_s, axis.hi_s);
    }
    return held;
}

// Clip the block's name to the part of it in view.
void
draw_block(ImRect row, float start, float end, const std::string& name, TimelineDrawn* drawn) {
    const ImVec2 lo(std::max(start, row.Min.x), row.Min.y + 2.0F);
    const ImVec2 hi(std::min(end, row.Max.x) - 1.0F, row.Max.y - 2.0F);
    if (hi.x <= lo.x) {
        return;
    }
    ImDrawList* draw = ImGui::GetWindowDrawList();
    draw->AddRectFilled(lo, hi, ui::BLOCK_COLOUR, ImGui::GetStyle().FrameRounding);
    draw->PushClipRect(lo, hi, true);
    draw->AddText({lo.x + ImGui::GetStyle().FramePadding.x, row.GetCenter().y - ImGui::GetTextLineHeight() / 2},
                  ui::BLOCK_TEXT, name.c_str());
    draw->PopClipRect();
    if (drawn) {
        drawn->blocks.push_back({.x0 = lo.x, .x1 = hi.x, .clip = name});
    }
}

void
key_diamond(ImDrawList& draw, ImVec2 at, bool picked) {
    const auto [x, y] = at;
    draw.AddQuadFilled({x, y - DIAMOND_PX}, {x + DIAMOND_PX, y}, {x, y + DIAMOND_PX}, {x - DIAMOND_PX, y},
                       picked ? ui::PICKED_KEY_COLOUR : ui::KEY_COLOUR);
}

void
draw_clip_blocks(const Track& track, const TimeAxis& axis, ImRect row, TimelineDrawn* drawn) {
    for (size_t i = 0; i < track.blocks.size(); i++) {
        const float end_s = i + 1 < track.blocks.size() ? track.blocks[i + 1].t : axis.hi_s;
        draw_block(row, axis.x(track.blocks[i].t), axis.x(end_s), track.blocks[i].clip, drawn);
    }
}

// Diamonds for the visible keys of a camera or a track. Record the selected row's marks.
template <class Keys>
void
draw_keys(const Keys& keys, const TimeAxis& axis, ImRect row, std::optional<size_t> picked, TimelineDrawn* drawn) {
    ImDrawList* draw_list = ImGui::GetWindowDrawList();
    const float mid = (row.Min.y + row.Max.y) * 0.5F;
    for (size_t i = 0; i < keys.size(); i++) {
        const float x = axis.x(keys[i].t);
        if (x < axis.x0 || x > axis.x1) {
            continue;
        }
        const bool is_picked = drawn != nullptr && i == picked;
        if (drawn != nullptr) {
            drawn->key_x.push_back(x);
        }
        key_diamond(*draw_list, {x, mid}, is_picked);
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
        return ui::HIDDEN;
    }

    unsigned int
    GetBackgroundColor() override {
        return ui::ROW_COLOUR;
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
    draw_list->AddLine({playhead_x, origin.y}, {playhead_x, origin.y + size.y}, ui::NOW_COLOUR, ui::playhead_width());
    for (size_t c = 0; c < track.width; c++) {
        draw_list->AddPolyline(lines[c].data(), static_cast<int>(lines[c].size()), ui::COMPONENT_COLOURS[c], 2.0F,
                               ImDrawFlags_None);
        const size_t handles = (c * 2) + 1;
        if (curves.GetPointCount(handles) == 2) {
            const ImVec2* points = curves.GetPoints(handles);
            const editor::TrackKey& key = track.keys[curves.key()];
            const ImVec2 at = screen(key.t * MS_PER_S, key.v[c]);
            draw_list->AddLine(screen(points[0].x, points[0].y), at, ui::KEY_COLOUR, 1.0F);
            draw_list->AddLine(at, screen(points[1].x, points[1].y), ui::KEY_COLOUR, 1.0F);
        }
    }
    drawn.playhead_x = playhead_x;
    if (curves.key() < track.keys.size()) {
        const auto& key = track.keys[curves.key()];
        drawn.key_x = screen(key.t * MS_PER_S, min.y).x;
        for (size_t c = 0; c < track.width; c++) {
            key_diamond(*draw_list, screen(key.t * MS_PER_S, key.v[c]), true);
        }
    }
    draw_list->PopClipRect();
}

// The save's wait, else the last edit's to play, in the room left on the last item's line, so nothing moves.
void
draw_edit_wait(const Editor& editor, float right) {
    const BackgroundJob<BuiltTracks>& building = editor.timeline.building;
    ui::WaitNotice notice;
    if (editor.saving.running()) {
        notice = save_notice(editor);
    } else if (building.running() && !building.landed()) {
        notice = ui::wait_notice("Applying the edit", building.elapsed_s());
    }
    if (notice.text.empty()) {
        return;
    }
    ImGui::SameLine();
    const float room =
        std::max(1.0F, std::min(ImGui::GetContentRegionAvail().x, right - ImGui::GetCursorScreenPos().x));
    ui::draw_wait_notice(notice, false, std::min(room, ImGui::GetFontSize() * EDIT_WAIT_EM));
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
    draw_edit_wait(editor, edit.drawn.curves.axis.x0 - ImGui::GetStyle().ItemSpacing.x);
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
    ImPlot::SetupLegend(ImPlotLocation_NorthEast, ImPlotLegendFlags_Horizontal);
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

// Choose a track director or the scene's camera paths.
void
pick_director(Editor& editor, const Frames& frames) {
    TimelineEdit& edit = editor.timeline;
    const auto& timelines = editor.work.docs.timelines;
    if (timelines.empty() || (timelines.size() == 1 && edit.cameras.empty())) {
        return;
    }
    ImGui::SetNextItemWidth(names_width());
    if (!ImGui::BeginCombo("Director", edit.director.empty() ? "Camera paths" : edit.director.c_str())) {
        return;
    }
    if (!edit.cameras.empty() && ImGui::Selectable("Camera paths", edit.director.empty())) {
        edit.drag.end(editor.work);
        edit.director.clear();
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
            edit.hi_s = 0;
        }
    }
    ImGui::EndCombo();
}

// The scene file's director shown; none for the camera rows.
const editor::DirectorSource*
shown_source(const Editor& editor) {
    const auto& directors = editor.work.docs.scene.directors;
    const auto found = std::ranges::find(directors, editor.timeline.director, &editor::DirectorSource::director);
    return found == directors.end() ? nullptr : &*found;
}

// The scene's play of a timeline `duration_s` long: on the lap now shown, or on the first.
Play
scene_play(const Frames& frames, float duration_s, bool this_lap) {
    return {.shown_ms = this_lap ? frames.time_ms(frames.index() - 1) : 0,
            .dt_ms = frames.dt_ms(),
            .duration_s = duration_s,
            .frames = frames.count()};
}

// The frame `seconds` along `play`, of those that can be shown.
int
scene_frame(const Frames& frames, float seconds, const Play& play) {
    const int first = frames.first_seekable();
    return std::clamp(frame_at(seconds, play), first, std::max(first, frames.count() - 1));
}

// Takes the scene, so every director that plays with it, to the shown one's `seconds`. A director
// that does not play with the scene is held there, on the millisecond and within its length.
void
seek_to(Editor& editor, Frames& frames, Timeline& playback, float seconds, float duration_s) {
    playback.playing = false;
    playback.seek_to.reset();
    TimelineEdit& edit = editor.timeline;
    const editor::DirectorSource* source = shown_source(editor);
    const bool plays = source != nullptr && source->plays;
    if (std::ranges::any_of(editor.work.docs.scene.directors, &editor::DirectorSource::plays)) {
        playback.seek(scene_frame(frames, seconds, scene_play(frames, duration_s, plays && source->loops)));
    }
    if (plays) {
        return;
    }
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

// The buttons and time field share a line with the ruler.
struct Transport {
    bool toggle = false;
    int step = 0;
    std::optional<float> time;
};

// A timeline's length, and the latest time it can be taken to.
struct Reach {
    float duration, latest;
};

Transport
transport(const TimeAxis& axis, bool playing, float seconds, Reach reach, bool first, bool last) {
    Transport ask;
    const ImVec2 origin = ImGui::GetCursorScreenPos();
    const float gap = ImGui::GetStyle().FramePadding.y;
    ImGui::BeginDisabled(first);
    if (ui::tool_button("Previous frame", ui::icon::STEP_BACK)) {
        ask.step = -1;
    }
    ImGui::EndDisabled();
    ImGui::SameLine(0, gap);
    ask.toggle = playing ? ui::tool_button("Pause", ui::icon::PAUSE) : ui::tool_button("Play", ui::icon::PLAY);
    ImGui::SameLine(0, gap);
    ImGui::BeginDisabled(last);
    if (ui::tool_button("Next frame", ui::icon::STEP_FORWARD)) {
        ask.step = 1;
    }
    ImGui::EndDisabled();
    ImGui::SameLine();
    ImGui::SetNextItemWidth(ImGui::GetFontSize() * 4.5F);
    if (ImGui::InputFloat("###Time", &seconds, 0, 0, "%.3f")) {
        ask.time = std::clamp(seconds, 0.0F, reach.latest);
    }
    ImGui::SetItemTooltip("Time");
    ImGui::SameLine(0, gap);
    ImGui::TextDisabled("/ %.3f s", static_cast<double>(reach.duration));
    ImGui::SetCursorScreenPos(origin);
    if (float t = 0; draw_ruler(axis, ImGui::GetFrameHeight(), &t)) {
        ask.time = t;
    }
    return ask;
}

// Whether a director stands at its end, or on the frame before it, which seeking to its end shows.
bool
at_end(const Frames::DirectorClock& clock, uint32_t dt_ms) {
    return clock.t_ms + dt_ms >= clock.duration_ms;
}

// Plays or pauses the scene, from its first frame when the shown director has `ended`.
void
toggle_scene(const Frames& frames, Timeline& playback, bool ended) {
    playback.toggle(frames);
    if (playback.playing && ended) {
        playback.seek_to = frames.first_seekable();
    }
}

void
draw_transport(Editor& editor, Frames& frames, Timeline& playback, const std::optional<Frames::DirectorClock>& clock) {
    TimelineEdit& edit = editor.timeline;
    const editor::DirectorSource* source = shown_source(editor);
    const bool plays = source != nullptr && source->plays;
    edit.frame_s = plays ? static_cast<float>(frames.dt_ms()) / MS_PER_S : 0.0F;
    const bool playing = playback.playing && clock && clock->playing;
    const float duration_s = clock ? static_cast<float>(clock->duration_ms) / MS_PER_S : 0.0F;
    const Transport ask =
        transport(edit.drawn.axis, playing, edit.time_s, {.duration = duration_s, .latest = duration_s},
                  edit.time_s <= 0, edit.time_s >= duration_s);
    if (ask.toggle && plays) {
        toggle_scene(frames, playback, !source->loops && clock && at_end(*clock, frames.dt_ms()));
    } else if (ask.toggle) {
        playback.seek_to.reset();
        if (playing && clock) {
            playback.playing = false;
            (void)frames.seek_director(edit.director, clock->t_ms);
        } else {
            playback.playing = resume_director(frames, edit.director);
        }
    }
    if (ask.time || ask.step != 0) {
        const float step = static_cast<float>(ask.step) * static_cast<float>(frames.dt_ms()) / MS_PER_S;
        seek_to(editor, frames, playback, ask.time.value_or(edit.time_s + step), duration_s);
    }
}

void
draw_track_actions(Editor& editor) {
    const TimelineEdit& edit = editor.timeline;
    const bool key = ImGui::Button("Key here")
                     || (!ImGui::GetIO().WantTextInput && ImGui::IsKeyPressed(ImGuiKey_K, false)
                         && ImGui::IsWindowFocused(ImGuiFocusedFlags_RootAndChildWindows));
    ImGui::SetItemTooltip("Key the selected track at this time with the value the Inspector shows (K)");
    if (std::string why; key && !key_here(editor, &why)) {
        editor.status = "Not keyed: " + why;
    }
    ImGui::SameLine();
    if (ImGui::Button("Save")) {
        apply(editor, EditAsk{.save = true, .as_step = false});
    }
    draw_edit_wait(editor, edit.drawn.axis.x0 - ImGui::GetStyle().ItemSpacing.x);
}

// The key drawn nearest `x`, within DIAMOND_PX.
template <class Keys>
std::optional<size_t>
key_near(const Keys& keys, const TimeAxis& axis, float x) {
    std::optional<size_t> nearest;
    float best = DIAMOND_PX;
    for (size_t i = 0; i < keys.size(); i++) {
        const float off = std::abs(axis.x(keys[i].t) - x);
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
    if (ui::selectable_row(name.c_str(), selected, {names_width() - ImGui::GetStyle().ItemSpacing.x, height})) {
        edit.track = name;
        edit.key = 0;
    }
    ImGui::SetCursorScreenPos({axis.x0, y});
    const ImRect row({axis.x0, y}, {axis.x1, y + height});
    ImGui::GetWindowDrawList()->AddRectFilled(row.Min, row.Max, selected ? ui::SELECTED_ROW_COLOUR : ui::ROW_COLOUR);
    ImGui::PushID(static_cast<int>(index));
    const bool clicked = ImGui::InvisibleButton("keys", row.GetSize());
    ImGui::PopID();
    if (clicked) {
        const std::optional<size_t> key = key_near(track.keys, axis, ImGui::GetIO().MousePos.x);
        edit.key = key ? static_cast<int>(*key) : 0;
        edit.track = name;
    }
    TimelineDrawn* drawn = selected ? &edit.drawn : nullptr;
    draw_clip_blocks(track, axis, row, drawn);
    draw_keys(track.keys, axis, row, static_cast<size_t>(edit.key), drawn);
}

void
draw_playhead(TimelineDrawn& drawn, float time_s, ImVec2 origin, float bottom) {
    const TimeAxis& axis = drawn.axis;
    const float top = origin.y + ImGui::GetFrameHeight() * 0.65F;
    if (const float x = axis.x(time_s); x >= axis.x0 && x <= axis.x1) {
        ImDrawList* draw = ImGui::GetWindowDrawList();
        draw->AddLine({x, top}, {x, bottom}, ui::NOW_COLOUR, ui::playhead_width());
        draw->AddTriangleFilled({x - DIAMOND_PX, top}, {x + DIAMOND_PX, top}, {x, top + DIAMOND_PX * 1.5F},
                                ui::NOW_COLOUR);
        drawn.playhead_x = x;
    }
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
    draw_transport(editor, frames, playback, clock);
    float bottom = origin.y + height + ImGui::GetStyle().ItemSpacing.y;
    for (size_t i = 0; i < count; i++) {
        draw_track_row(editor, i, axis, bottom);
        bottom += height;
    }
    draw_playhead(edit.drawn, edit.time_s, origin, bottom);
    const float actions = bottom + ImGui::GetStyle().ItemSpacing.y;
    ImGui::SetCursorScreenPos({origin.x, actions});
    draw_track_actions(editor);
    ImGui::SetCursorScreenPos({axis.x0, actions});
    ImGui::PushStyleColor(ImGuiCol_SliderGrab, ui::ZOOM_GRIP);
    ImGui::PushStyleColor(ImGuiCol_SliderGrabActive, ui::ZOOM_ACTIVE);
    ImZoomSlider::ImZoomSlider(0.0F, std::max(duration_s, editor::TIME_STEP_S), edit.lo_s, edit.hi_s);
    ImGui::PopStyleColor(2);
    ImGui::SetCursorScreenPos({origin.x, actions});
    ImGui::Dummy({0, height});
    if (const auto refused = edit.refused.find(edit.director); refused != edit.refused.end()) {
        ImGui::TextColored(ui::ERROR_COLOUR, "Not played: %s", refused->second.c_str());
    }
}

// A selected camera sets the ruler's length. Picking its row never changes which lens draws the scene.
void
follow_camera(Editor& editor, const Frames& frames) {
    TimelineEdit& edit = editor.timeline;
    if (edit.cameras.empty()) {
        return;
    }
    const auto selected = std::ranges::find(edit.cameras, editor.selected, &CameraRow::camera);
    if (selected != edit.cameras.end()) {
        if (editor.selected != edit.last_selected) {
            edit.director.clear();
        }
        edit.camera = selected->camera;
    } else {
        const auto active = std::ranges::find(edit.cameras, frames.active_camera(), &CameraRow::camera);
        edit.camera = active == edit.cameras.end() ? edit.cameras.front().camera : active->camera;
    }
    edit.last_selected = editor.selected;
}

using CameraKeys = std::vector<editor::CameraKey>;

const CameraKeys*
camera_keys(const Editor& editor, const std::string& camera) {
    return editor.work.docs.paths.contains(camera) ? &editor.path.drag.shown(editor.work, camera) : nullptr;
}

float
camera_length(const Frames& frames, const CameraRow& row, const CameraKeys* keys) {
    if (keys) {
        return editor::path_end(*keys);
    }
    const auto clock = frames.director_clock(row.director);
    return static_cast<float>(clock ? clock->duration_ms : frames.time_ms(frames.count() - 1)) / MS_PER_S;
}

void
draw_camera_row(Editor& editor, const Frames& frames, const CameraRow& row, float y) {
    TimelineEdit& edit = editor.timeline;
    const TimeAxis& axis = edit.drawn.axis;
    const float height = ImGui::GetTextLineHeightWithSpacing();
    const bool selected = row.camera == edit.camera;
    const CameraKeys* keys = camera_keys(editor, row.camera);
    const auto name = std::format("{} {} path###{} path", ui::icon::CAMERA, ui::label_of(row.camera), row.camera);
    ImGui::SetCursorScreenPos({axis.x0 - names_width(), y});
    // manual: data, the scene's camera names
    if (ui::selectable_row(name.c_str(), selected, {names_width() - ImGui::GetStyle().ItemSpacing.x, height})) {
        editor.selected = row.camera;
    }
    const ImRect strip({axis.x0, y}, {axis.x1, y + height});
    ImGui::SetCursorScreenPos(strip.Min);
    ImGui::PushID(row.camera.c_str());
    const bool clicked = ImGui::InvisibleButton("keys", strip.GetSize());
    ImGui::PopID();
    if (clicked) {
        editor.selected = row.camera;
    }
    const float end = std::clamp(axis.x(camera_length(frames, row, keys)), axis.x0, axis.x1);
    TimelineDrawn* drawn = selected ? &edit.drawn : nullptr;
    if (!keys) {
        draw_block(strip, axis.x0, end, ".glb", drawn);
        ImGui::SetItemTooltip("Camera clip from a .glb (read-only)");
        return;
    }
    if (clicked) {
        if (const auto key = key_near(*keys, axis, ImGui::GetMousePos().x)) {
            pick_key(editor.path, {.id = (*keys)[*key].id, .point = editor::KeyPoint::Eye, .camera = row.camera});
        }
    }
    const float mid = strip.GetCenter().y;
    ImGui::GetWindowDrawList()->AddLine({axis.x0, mid}, {end, mid}, ui::CURVE_COLOUR);
    draw_keys(*keys, axis, strip, picked_key(editor.path, row.camera, *keys), drawn);
}

// How far past its last key an editable path's ruler goes on, as a share of the path, and how far Time may be typed.
constexpr float ROOM_PAST_END = 0.25F;
constexpr float LATEST_S = 3600.0F;

// Shows the scene at `seconds`, past the end of `camera`'s path, and keeps that time for its next key.
void
seek_past(PathEdit& edit, Frames& frames, Timeline& playback, const std::string& camera, float seconds) {
    seconds = editor::rounded(seconds, editor::TIME_STEP_S);
    frames.cover(static_cast<uint32_t>(std::lround(seconds * MS_PER_S)));
    // The frame the path's end will show once a key stands here.
    const int frame = scene_frame(frames, seconds, scene_play(frames, seconds, false));
    edit.past = PastEnd{.camera = camera, .seconds = seconds, .frame = frame};
    playback.seek(frame);
}

// What the scene's rows show: its time, how long it runs, and the camera whose path that is, `keys` when editable.
struct SceneClock {
    float seconds = 0, duration = 0;
    std::string camera = {};
    const CameraKeys* keys = nullptr;
};

void
frame_controls(Editor* editor, Frames& frames, Timeline& playback, const TimeAxis& axis, const SceneClock& clock) {
    const int first = frames.first_seekable();
    const int last = std::max(first, frames.count() - 1);
    const int shown = frames.index() - 1;
    const Reach reach{.duration = clock.duration, .latest = clock.keys ? LATEST_S : clock.duration};
    const Transport ask = transport(axis, playback.playing, clock.seconds, reach, shown <= first, shown >= last);
    if (editor && (ask.toggle || ask.step != 0 || ask.time)) {
        editor->path.past.reset();
    }
    if (ask.toggle) {
        playback.toggle(frames);
    }
    if (editor && clock.keys && ask.time && *ask.time > clock.duration) {
        seek_past(editor->path, frames, playback, clock.camera, *ask.time);
    } else if (ask.step != 0 || ask.time) {
        int target = shown + ask.step;
        if (ask.time && frames.dt_ms() > 0) {
            const auto dt = static_cast<float>(frames.dt_ms());
            target = !clock.camera.empty() ? scene_frame(frames, *ask.time, scene_play(frames, clock.duration, true))
                                           : static_cast<int>(std::lround(*ask.time * MS_PER_S / dt)) - 1;
        }
        playback.seek(std::clamp(target, first, last));
    }
}

// The scene's clock, on the path of the camera whose row is picked when there are rows.
SceneClock
scene_clock(const Editor* editor, const Frames& frames) {
    const uint32_t now = frames.time_ms(frames.index() - 1);
    if (!editor || editor->timeline.cameras.empty()) {
        return {.seconds = static_cast<float>(now) / MS_PER_S,
                .duration = static_cast<float>(frames.time_ms(frames.count() - 1)) / MS_PER_S};
    }
    const TimelineEdit& edit = editor->timeline;
    const auto row = std::ranges::find(edit.cameras, edit.camera, &CameraRow::camera);
    SceneClock clock{.camera = edit.camera, .keys = camera_keys(*editor, edit.camera)};
    clock.duration = camera_length(frames, *row, clock.keys);
    if (clock.keys) {
        clock.seconds = shown_seconds(*editor, edit.camera);
    } else if (const auto ms = static_cast<uint32_t>(std::lround(clock.duration * MS_PER_S)); ms > 0) {
        clock.seconds = static_cast<float>(now % ms) / MS_PER_S;
    }
    return clock;
}

void
draw_scene_rows(Editor* editor, Frames& frames, Timeline& playback) {
    TimelineDrawn empty;
    TimelineDrawn& drawn = editor ? editor->timeline.drawn : empty;
    const bool paths = editor && !editor->timeline.cameras.empty();
    const SceneClock clock = scene_clock(editor, frames);
    if (paths) {
        key_view_key(*editor);
    }
    const ImVec2 origin = ImGui::GetCursorScreenPos();
    const float height = ImGui::GetFrameHeight();
    const float end = clock.keys ? std::max(clock.duration * (1 + ROOM_PAST_END), clock.seconds) : clock.duration;
    drawn.axis = place_axis(0, std::max(end, editor::TIME_STEP_S));
    frame_controls(editor, frames, playback, drawn.axis, clock);
    float bottom = origin.y + height + ImGui::GetStyle().ItemSpacing.y;
    if (paths) {
        for (const CameraRow& row : editor->timeline.cameras) {
            draw_camera_row(*editor, frames, row, bottom);
            bottom += ImGui::GetTextLineHeightWithSpacing();
        }
    } else {
        ImGui::SetCursorScreenPos({origin.x, bottom});
        ui::hint(editor ? "No camera paths or tracks. Play or scrub the scene frames."
                        : "Open the .scene.toml to see camera paths and tracks. This pack plays frames only.");
    }
    draw_playhead(drawn, clock.seconds, origin, bottom);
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

// Takes what the Inspector holds typed for the selected object's field `member` into `placement`; false for nothing.
bool
take_typed(Editor& editor, const std::string& member, editor::Placement* placement) {
    const auto field = std::ranges::find_if(editor::PLACEMENT_FIELDS,
                                            [&](const editor::PlacementField& each) { return member == each.name; });
    const auto by = editor.driven.fields.find(member);
    if (field == editor::PLACEMENT_FIELDS.end() || editor.driven.object != editor.selected
        || by == editor.driven.fields.end()) {
        return false;
    }
    const std::optional<std::array<float, 3>> typed = std::exchange(by->second.typed, std::nullopt);
    if (typed) {
        placement->*field->values = *typed;
    }
    return typed.has_value();
}

} // namespace

void
open_timelines(Editor& editor, std::map<std::string, editor::Timeline> timelines) {
    const std::vector<editor::DirectorSource>& directors = editor.work.docs.scene.directors;
    for (const auto& source : directors) {
        if (timelines.contains(source.director)) {
            continue;
        }
        for (const auto& [role, camera] : source.bind) {
            const auto* object = editor.work.docs.scene.find(camera);
            if (object && object->path_source && (source.keys.empty() || editor.work.docs.paths.contains(camera))) {
                editor.timeline.cameras.push_back({.camera = camera, .director = source.director});
            }
        }
    }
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
    editor::Placement shown = placed->local;
    const bool typed = take_typed(editor, track.member(), &shown);
    // Back in the keys file's frame, which is the scene file's.
    const std::optional<editor::Value> local = field_of(track.member(), engine_frame(editor::to_transform(shown)));
    if (!local || !track.editable()) {
        *why = std::format("Key here keys a placement; {} is not one", track.field);
        return false;
    }
    std::vector<Track> now = timeline->tracks;
    // A key can lie between two frames: the frame nearest it keys it.
    const auto near = std::ranges::find_if(
        track.keys, [&edit](const auto& key) { return std::abs(key.t - edit.time_s) <= edit.frame_s / 2; });
    const float t = near == track.keys.end() ? edit.time_s : near->t;
    size_t index = 0;
    // With nothing typed it keys the curve where it stands. A track without keys has none yet: the object's own place.
    const bool on_curve = !typed && !track.keys.empty();
    const editor::Value value = on_curve ? editor::Curve(track).at(t) : editor::without_offset(track, *local);
    now[*at] = editor::with_key_at(track, t, value, &index);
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

void
draw_timeline(Editor* editor, Frames& frames, Timeline& playback) {
    if (editor) {
        follow_camera(*editor, frames);
        pick_director(*editor, frames);
    }
    if (editor && shown_timeline(*editor)) {
        draw_track_rows(*editor, frames, playback, frames.director_clock(editor->timeline.director));
    } else {
        draw_scene_rows(editor, frames, playback);
    }
}

void
draw_curves(Editor& editor, Frames& frames, Timeline& playback) {
    editor.timeline.drawn.curves = {};
    const editor::Timeline* timeline = shown_timeline(editor);
    if (timeline == nullptr) {
        ui::hint("Choose a director and a track in Timeline. Edit camera path keys in the Inspector.");
        return;
    }
    const std::vector<Track>& tracks = editor.timeline.drag.shown(editor.work, editor.timeline.director);
    const std::optional<size_t> at = selected_index(editor, tracks);
    if (!at) {
        ui::hint("Select a track in the Timeline");
        return;
    }
    const Track& track = tracks[*at];
    if (!track.editable() || track.is_blocks()) {
        ImGui::TextUnformatted(track.name().c_str());
        ImGui::SameLine();
        ImGui::TextDisabled("%s", timeline->object_of(track).c_str());
    }
    if (!track.editable()) {
        ui::hint("A name track: edit its keys in its keys file");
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
        ImGui::TextColored(ImGui::ColorConvertU32ToFloat4(ui::COMPONENT_COLOURS[c]), "%s", COMPONENT_NAMES[c]);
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
    const ImGuiID graph = ImGui::GetID("graph");
    ImCurveEdit::Edit(curves, size, graph);
    ui::curve_marks(graph);
    draw_curve(curves, origin, size, editor.timeline.time_s, editor.timeline.drawn.curves);
    if (position) {
        draw_speed_match(axis, curves.track(), nullptr);
    }
    ImGui::Columns(1);
}

void
observe_timeline(const Editor& editor, const Frames& frames, Observed& seen) {
    observe_drawn(editor.timeline, seen);
    const editor::Timeline* timeline = shown_timeline(editor);
    if (timeline == nullptr) {
        return;
    }
    if (const std::optional<Frames::DirectorClock> clock = frames.director_clock(editor.timeline.director)) {
        seen.director_ms = static_cast<int>(clock->t_ms);
        seen.director_playing = clock->playing;
    }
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
    const std::optional<transformf_t> pose = frames.local_pose(timeline->object_of(track));
    // The mirror is its own inverse: the engine's pose back in the keys file's frame.
    if (const auto local = field_of(member, pose ? engine_frame(*pose) : transformf_identity())) {
        seen.curve_v = components(authored, track.width);
        if (pose) {
            seen.track_error = difference(*local, authored, track.width, member == "rotation");
        }
    }
}

} // namespace loupe::window
