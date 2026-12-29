#!/bin/bash
# npm prerelease script
WASM_PATH="amber/target/wasm32-wasip1/release/amber.wasm"
DIST_PATH="dist"

mkdir -p "$DIST_PATH"

if [ ! -f "$WASM_PATH" ]; then
  echo "Building Amber from source..."
  npm run build:wasm
else
  echo "WASM file already found on $WASM_PATH, skipping build..."
fi

echo "Copying WASM file to the dist folder..."
cp "amber/target/wasm32-wasip1/release/amber.wasm" "$DIST_PATH/amber.wasm"

echo "Building amber-js..."
npm run build

echo "Done!"
