#!/bin/sh
# Moves the autana pin to AUTANA_SHA and commits it with the redrawn doc pictures.
# Does nothing when the pin is already there.
# Run from Loupe's root after replacing docs/shots/*.png with the nightly's
# pictures. RUN_URL names the run that tested the pin. If main has moved,
# the next nightly tries again. Sets the pushed output only after a push.
#
# usage: tools/ci/pin_autana.sh AUTANA_SHA RUN_URL
set -eu
sha=$1
run_url=$2

pin=$(git rev-parse HEAD:third_party/autana)
if [ "$pin" = "$sha" ]; then
    echo "pin already at $sha"
    exit 0
fi

unexpected=$(git diff --cached --name-only --no-renames -- . \
    ':(exclude,glob)third_party/autana' ':(exclude,glob)docs/shots/*.png' &&
    git ls-files --modified --others --exclude-standard -- docs/shots \
        ':(exclude,glob)docs/shots/*.png')
if [ -n "$unexpected" ]; then
    printf '::error::Unexpected paths for the autana pin:\n%s\n' "$unexpected" >&2
    exit 1
fi
git update-index --cacheinfo "160000,$sha,third_party/autana"
git add -- ':(glob)docs/shots/*.png'
short=$(printf '%.9s' "$sha")
git -c user.name='github-actions[bot]' \
    -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
    commit -m "autana: pin to $short" -m "Autana commit: $sha
Nightly run: $run_url"

if output=$(LC_ALL=C git push --porcelain origin HEAD:refs/heads/main 2>&1); then
    printf '%s\n' "$output"
    if [ -n "${GITHUB_OUTPUT:-}" ]; then
        echo 'pushed=true' >> "$GITHUB_OUTPUT"
    fi
else
    printf '%s\n' "$output" >&2
    if printf '%s\n' "$output" | grep -Eq \
        -e '^!.*\[rejected\] \((fetch first|non-fast-forward)\)$' \
        -e "^remote: error: cannot lock ref 'refs/heads/main': is at [0-9a-f]{40} but expected [0-9a-f]{40}[[:space:]]*$"; then
        echo '::notice::main moved during the nightly; the next nightly will retry the pin'
    else
        exit 1
    fi
fi
