#!/usr/bin/env bash
# Prepare a work folder for the renderer: fonts, pf.js bundle, scenes, steps.
# Usage: bash .claude/skills/mashq-rasmi/render/build.sh   (from the repo root)
set -euo pipefail
SK="$(cd "$(dirname "$0")/.." && pwd)"; ROOT="$(cd "$SK/../../.." && pwd)"
WORK="${WORK:-/tmp/mashq-rasmi}"; mkdir -p "$WORK"
cp "$SK/render/flat.html" "$SK/render/shot.cjs" "$WORK/"
cat "$SK"/scenes/*.js > "$WORK/scenes.js"; cp "$SK/scenes/steps.json" "$WORK/"
[ -d "$WORK/node_modules/@fontsource/golos-text" ] || (cd "$WORK" && npm init -y >/dev/null && npm i --silent @fontsource/fira-sans-extra-condensed@5 @fontsource/golos-text@5)
(cd "$ROOT" && npx --yes esbuild "$SK/render/entry.ts" --bundle --format=iife --outfile="$WORK/pf.js" --log-level=warning)
echo "ready: $WORK"
