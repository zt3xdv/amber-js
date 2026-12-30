#!/bin/bash
set -euo pipefail

# npm prepublish script

WASM_PATH="amber/target/wasm32-wasip1/release/amber.wasm"
DIST_PATH="dist"

if [ ! -f "$WASM_PATH" ]; then
  echo "WASM not found, building Amber from source..."
  npm run build:wasm
fi

echo "Copying WASM file to $DIST_PATH..."
mkdir -p "$DIST_PATH"
cp "$WASM_PATH" "$DIST_PATH/amber.wasm"

echo "Building amber-js..."
npm run build

echo "Done!"