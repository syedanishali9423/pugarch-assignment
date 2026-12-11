#!/usr/bin/env bash
# Usage: ./push_to_github.sh https://github.com/<your-username>/intern-week-1.git
# Makes one commit per day (so Git history looks proper), then pushes to GitHub.
set -e
[ -z "$1" ] && { echo "Give repo URL: ./push_to_github.sh <repo-url>"; exit 1; }
cd "$(dirname "$0")"
[ -d .git ] || git init -b main
git add README.md .gitignore && git commit -m "chore: add project README and gitignore" || true
msgs=("day-01:feat: day 1 - DSA exercises and employee CLI" "day-02:feat: day 2 - Python exercises, management system, CSV analysis"
"day-03:feat: day 3 - data cleaning, analysis and visualizations" "day-04:feat: day 4 - hygiene risk ML model"
"day-05:feat: day 5 - JavaScript employee dashboard" "day-06:feat: day 6 - TypeScript and React dashboard"
"day-07:feat: day 7 - Next.js app and Express API" "day-08:feat: day 8 - SQL and Laravel CRUD API"
"day-09:feat: day 9 - Angular facility inspection dashboard" "day-10:feat: day 10 - final project hygiene risk prediction system")
for m in "${msgs[@]}"; do d="${m%%:*}"; git add "$d"; git commit -m "${m#*:}" || true; done
git remote remove origin 2>/dev/null || true
git remote add origin "$1"
git push -u origin main
