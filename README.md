[![License](https://img.shields.io/badge/License-LGPL%20v3-blue.svg)](https://www.gnu.org/licenses/lgpl-3.0)
[![npm version](https://badge.fury.io/js/@zt3xdv%2famber-js.svg)](https://www.npmjs.com/package/@zt3xdv%2famber-js)
[![Downloads](https://img.shields.io/npm/dm/@zt3xdv%2famber-js.svg)](https://www.npmjs.com/package/@zt3xdv%2famber-js)
[![CI](https://github.com/zt3xdv/amber-js/actions/workflows/check.yml/badge.svg)](https://github.com/zt3xdv/amber-js/actions/workflows/check.yml)

<div align="center">
    <img src="https://raw.githubusercontent.com/zt3xdv/amber-js/main/assets/amber.png" alt="amber logo" width="250" />
</div>

# amber-js

A JavaScript API for Amber, the programming language that compiles to Bash, running on your favourite runtime or in the browser. Available on [npm](https://www.npmjs.com/package/@zt3xdv%2famber-js).

## Why?

Since [Amber](https://amber-lang.com) can now compile to the `wasm32-wasip1` target (see [this pull request](https://github.com/amber-lang/amber/pull/1267)) we can just use `@bjorn3/browser_wasi_shim` to access the CLI from WASI directly, But yeah this is just a prototype and the cli is pretty limited for this case.

---

Check [examples here](https://github.com/zt3xdv/amber-js/tree/main/examples) and [documentation here](https://github.com/zt3xdv/amber-js/tree/main/docs).
