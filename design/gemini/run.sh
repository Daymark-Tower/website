#!/bin/bash
# Generate the website art with Gemini (debug Chrome profile on :9222), reusing the Inkyzoo Gemini tools.
# Usage: design/gemini/run.sh [tag ...]   (default: every prompt without a PNG yet, in name order)
cd "$(dirname "$0")"; G=/home/bhargav/workspace/Application/Game/Inkybeans/Tools/gemini
tags=("$@"); [ ${#tags[@]} -eq 0 ] && for p in prompts/*.txt; do t=$(basename "$p" .txt); [ -e "$t.png" ] || tags+=("$t"); done
for t in "${tags[@]}"; do
  echo "== $t $(date +%T)"
  node $G/newchat.mjs || exit 1
  [ -e "prompts/$t.attach" ] && node $G/attach.mjs $(cat "prompts/$t.attach")
  timeout 420 node $G/genfull.mjs "$t.png" "$(cat prompts/$t.txt)" || { echo "genfull failed for $t, trying grablast"; timeout 60 node $G/grablast.mjs "$t.png"; }
  ls -la "$t.png" 2>/dev/null || echo "MISSING $t"
done
echo "== done $(date +%T)"
