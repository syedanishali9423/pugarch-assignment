#!/usr/bin/env bash
# Needs Node 18+. Creates a fresh Angular project (facility-inspection) and copies our src/ files over it.
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
npx -y @angular/cli@17 new facility-inspection --routing --style=css --skip-git --skip-tests --defaults
cp -r "$HERE/src/app/." facility-inspection/src/app/
cp "$HERE/src/styles.css" facility-inspection/src/styles.css
echo "Done. Terminal 1: cd ../api-integration && npx json-server@0.17.4 db.json --port 3000"
echo "Terminal 2: cd facility-inspection && npx ng serve --open"
