#!/bin/sh
# Runs the browser tests (tests/run.js) with Playwright (Apache-2.0) and its Chromium, axe-core (MPL-2.0) and esbuild (MIT,
# the minifier of tools/release.sh, for tests/min.test.js).
#   sh tools/test.sh            every test
#   sh tools/test.sh picker     only the tests whose name contains "picker"
# Playwright is installed outside the repository (no package.json, nothing to commit): in a temporary folder, or in
# PW_DIR when it is set. Where Playwright is already installed globally (require('playwright') works), that one is used.
set -e
cd "$(dirname "$0")/.."
PW_VERSION="${PW_VERSION:-1.63.0}"
AXE_VERSION="${AXE_VERSION:-4.14.1}"
ESBUILD_VERSION="${ESBUILD_VERSION:-0.28.2}"
if ! node -e "require('playwright'); require('axe-core'); require('esbuild')" >/dev/null 2>&1; then
  PW_DIR="${PW_DIR:-${RUNNER_TEMP:-${TMPDIR:-/tmp}}/sav-playwright}"
  if [ ! -d "$PW_DIR/node_modules/playwright" ] || [ ! -d "$PW_DIR/node_modules/axe-core" ] || [ ! -d "$PW_DIR/node_modules/esbuild" ]; then
    echo "Installing Playwright $PW_VERSION, axe-core $AXE_VERSION and esbuild $ESBUILD_VERSION in $PW_DIR"
    npm install --silent --no-save --no-package-lock --no-fund --no-audit --prefix "$PW_DIR" "playwright@$PW_VERSION" "axe-core@$AXE_VERSION" "esbuild@$ESBUILD_VERSION"
  fi
  # the browser and, on CI, the system libraries it needs
  if [ -n "$CI" ]; then "$PW_DIR/node_modules/.bin/playwright" install --with-deps chromium
  else "$PW_DIR/node_modules/.bin/playwright" install chromium; fi
  export NODE_PATH="$PW_DIR/node_modules${NODE_PATH:+:$NODE_PATH}"
fi
node tests/run.js "$@"
