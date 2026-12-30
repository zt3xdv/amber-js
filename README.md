# Amber JS Demo

A React demo of [@zt3xdv/amber-js](https://www.npmjs.com/package/@zt3xdv/amber-js), running the [Amber](https://amber-lang.com) compiler (the language that compiles to Bash) entirely in the browser via WebAssembly.

**Try it live: [zt3xdv.github.io/amber-js](https://zt3xdv.github.io/amber-js)**

[![npm version](https://badge.fury.io/js/%40zt3xdv%2Famber-js.svg)](https://www.npmjs.com/package/@zt3xdv/amber-js)
[![License](https://img.shields.io/badge/License%20amber--js-LGPL%20v3-blue.svg)](https://www.gnu.org/licenses/lgpl-3.0.html)

## What it does

- **Build** - compiles Amber source to Bash, with `minify`, `shebang` and `target` options in a settings popover.
- **Check** - runs the compiler's `check` command, with ANSI diagnostics rendered in the output.
- **Files** - a virtual filesystem (folders, files, upload) passed to the compiler as the Runner's preopened `files`, shared with build and check. Persisted in `localStorage`.

The output panel copies or downloads the result (`output.sh` for builds, `check-output.txt` for checks).

## Running

```sh
npm install
npm run dev    # dev server with HMR
npm run build  # production bundle into dist/
npm start      # serve the production build
```

## Documentation

- Library docs: [github.com/zt3xdv/amber-js/tree/main/docs](https://github.com/zt3xdv/amber-js/tree/main/docs)
- Source and examples: [github.com/zt3xdv/amber-js](https://github.com/zt3xdv/amber-js)
