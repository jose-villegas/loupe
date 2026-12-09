#!/usr/bin/env bash
# Every board recipe on one board: live.yaml on each scene the board's
# render_lab lists, or on the SCENEs given, then switch.yaml from the first
# of them to the second.
# Each run's output goes in OUT/<recipe>-<scene>; it exits 1 when any failed.
# The speed ceilings are the variables below, each overridable from the
# environment.
#
#   tests/stories/board/run.sh STORYBOARD BOARD TOKEN OUT [SCENE...]
#
# It runs inside a command's hold on the board, such as a board job's, whose
# lock token is TOKEN, with the board's development firmware built from the
# autana Loupe pins.
set -u
if [ $# -lt 4 ]; then
    sed -n '2,14p' "$0" >&2
    exit 2
fi
STORYBOARD=$1 BOARD=$2 TOKEN=$3 OUT=$4
shift 4
HERE=$(cd "$(dirname "$0")" && pwd)
AUTANA="$HERE/../../../third_party/autana/tools/autana"

# The ceilings: the board listing's wall time, View to the first frame, the
# live frames a second, and the 95th percentile of a frame's wait from its
# bytes to its draw.
LIST_S=${LIST_S:-3}
FIRST_FRAME_S=${FIRST_FRAME_S:-8}
MIN_FPS=${MIN_FPS:-20}
LATENCY_MS=${LATENCY_MS:-100}

mkdir -p "$OUT"
"$AUTANA" --lock-token "$TOKEN" open "Render Lab" > "$OUT/scenes.log" 2>&1
"$AUTANA" --lock-token "$TOKEN" render scenes >> "$OUT/scenes.log" 2>&1
if [ $# -gt 0 ]; then
    SCENES=("$@")
else
    mapfile -t SCENES < <(sed -n 's/^RENDER scene=\([^ ]*\) .*/\1/p' "$OUT/scenes.log")
fi
if [ ${#SCENES[@]} -lt 2 ]; then
    echo "run.sh: fewer than two scenes; see $OUT/scenes.log" >&2
    exit 1
fi
echo "run.sh: scenes ${SCENES[*]}"

failed=0
# Runs RECIPE with the --set pairs after it, its output in OUT/NAME.
run() {
    local name=$1 recipe=$2
    shift 2
    local sets=()
    for pair in "$@"; do
        sets+=(--set "$pair")
    done
    if "$STORYBOARD" --recipe "$HERE/$recipe" --set "BOARD=$BOARD" "${sets[@]}" --lock-token "$TOKEN" \
        -o "$OUT/$name" --console none > "$OUT/$name.out" 2> "$OUT/$name.err"; then
        echo "run.sh: $name passed"
    else
        echo "run.sh: $name FAILED (exit $?): $(grep -m1 'loupe-storyboard: .*: .*: [^0-9]' "$OUT/$name.err")"
        failed=1
    fi
    grep -h "loupe-storyboard: [A-Z_0-9]* = " "$OUT/$name.out" | sed "s/^loupe-storyboard: /run.sh: $name /"
}

CEILINGS=("LIST_S=$LIST_S" "FIRST_FRAME_S=$FIRST_FRAME_S" "MIN_FPS=$MIN_FPS" "LATENCY_MS=$LATENCY_MS")
for scene in "${SCENES[@]}"; do
    run "live-$scene" live.yaml "SCENE=$scene" "${CEILINGS[@]}"
done
run "switch-${SCENES[0]}-${SCENES[1]}" switch.yaml "SCENE=${SCENES[0]}" "NEXT=${SCENES[1]}" "${CEILINGS[@]}"
exit $failed
