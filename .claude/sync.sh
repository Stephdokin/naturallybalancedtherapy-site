#!/bin/bash
# Runs when a Claude session starts here: brings this copy up to date with GitHub.
cd "$(dirname "$0")/.." || exit 0
git fetch -q origin main 2>/dev/null || { echo "Couldn't reach GitHub, so this copy wasn't checked. Work carefully and check again before pushing."; exit 0; }
branch=$(git rev-parse --abbrev-ref HEAD)
behind=$(git rev-list --count HEAD..origin/main)
ahead=$(git rev-list --count origin/main..HEAD)
if [ "$behind" = 0 ]; then echo "This copy matches GitHub (branch $branch, $ahead unpushed commit(s))."; exit 0; fi
if [ "$branch" != main ] || [ -n "$(git status --porcelain)" ] || [ "$ahead" != 0 ]; then
  echo "GitHub has $behind newer change(s), but this copy has its own unsaved or unpushed work (branch $branch). Not updated automatically: tell the person and ask before combining them."
  exit 0
fi
git merge -q --ff-only origin/main && echo "Updated this copy with $behind newer change(s) from GitHub. It now matches."
