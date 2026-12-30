// The window's background job: what it brings is taken once it lands,
// cancel() ends what it runs and it still lands, stop() waits for it to end
// and drops it, and a job started over one still running replaces it.

#include <atomic>
#include <chrono>
#include <future>
#include <optional>
#include <stdexcept>
#include <stop_token>
#include <thread>

#include "checks.hpp"
#include "window/background_job.hpp"
#include "window/demo_project.hpp"

namespace {

constexpr const char TEST[] = "background_job_test";
constexpr loupe::test::Checks check{TEST};
// How long a job may take to land once nothing holds it.
constexpr auto LANDS_WITHIN = std::chrono::seconds(10);

// Whether `job` lands within LANDS_WITHIN.
template <typename T>
bool
lands(const loupe::window::BackgroundJob<T>& job) {
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    while (!job.landed() && (until - std::chrono::steady_clock::now()).count() > 0) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return job.landed();
}

// `job`'s result, taken once it lands; none when it does not within LANDS_WITHIN.
std::optional<int>
landed(loupe::window::BackgroundJob<int>& job) {
    return lands(job) ? job.take() : std::nullopt;
}

// A job that runs until it is stopped: -1 then, or 1 if it ran out of time.
int
until_stopped(const std::stop_token& stop) {
    const auto until = std::chrono::steady_clock::now() + LANDS_WITHIN;
    while (!stop.stop_requested() && std::chrono::steady_clock::now() < until) {
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
    }
    return stop.stop_requested() ? -1 : 1;
}

bool
takes_what_lands() {
    loupe::window::BackgroundJob<int> job;
    bool ok = check(!job.running() && !job.take(), "none started, none to take");
    std::promise<void> go;
    job.start([go = go.get_future().share()](const std::stop_token&) {
        go.wait();
        return 7;
    });
    ok &= check(job.running() && !job.landed() && !job.take(), "running, nothing yet");
    go.set_value();
    ok &= check(lands(job) && job.running(), "landed, not taken yet");
    ok &= check(landed(job) == 7, "what it brought, once it lands");
    ok &= check(!job.running() && !job.landed(), "taken, it runs no more");
    return ok;
}

bool
demo_waits_for_the_answer() {
    using loupe::window::DemoProject;
    DemoProject demos;
    demos.job.start(
        [](const std::stop_token&) { return DemoProject::Landed{.folder = "copy", .why = "", .opened = {}}; });
    bool ok = check(lands(demos.job) && !demos.take(true), "Saving is asking about another close");
    const auto copy = demos.take(false);
    ok &= check(copy && copy->folder == "copy", "after Cancel the copy still asks to open");
    return ok;
}

bool
cancel_ends_it() {
    loupe::window::BackgroundJob<int> job;
    job.start(until_stopped);
    bool ok = check(!job.cancelled(), "not cancelled when started");
    job.cancel();
    ok &= check(job.cancelled(), "cancelled once asked");
    ok &= check(landed(job) == -1, "it saw the stop and landed");
    return ok;
}

bool
stop_waits_and_drops() {
    std::atomic<bool> ended = false;
    loupe::window::BackgroundJob<int> job;
    job.start([&ended](const std::stop_token& stop) {
        const int got = until_stopped(stop);
        ended = true;
        return got;
    });
    job.stop();
    bool ok = check(ended.load(), "stop() returned once the job had ended");
    ok &= check(!job.running() && !job.take(), "and dropped what it brought");
    return ok;
}

bool
a_start_replaces_the_running_one() {
    loupe::window::BackgroundJob<int> job;
    job.start(until_stopped);
    job.start([](const std::stop_token&) { return 2; });
    bool ok = check(!job.cancelled(), "the new one not cancelled");
    ok &= check(landed(job) == 2, "what the new one brought, the first one's dropped");
    return ok;
}

// What a repository holds can make a job throw; the window must not end for it.
bool
one_that_throws_lands() {
    loupe::window::BackgroundJob<int> job;
    job.start([](const std::stop_token&) -> int { throw std::out_of_range("a number too large"); });
    return check(landed(job) == 0, "a job that throws brings nothing, and lands");
}

} // namespace

int
main() {
    bool ok = takes_what_lands();
    ok &= demo_waits_for_the_answer();
    ok &= cancel_ends_it();
    ok &= stop_waits_and_drops();
    ok &= a_start_replaces_the_running_one();
    ok &= one_that_throws_lands();
    return ok ? 0 : 1;
}
