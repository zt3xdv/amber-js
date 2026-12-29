[![License](https://img.shields.io/badge/License-LGPL%20v3-blue.svg)](https://www.gnu.org/licenses/lgpl-3.0)

<div align="center">
    <img src="assets/amber.png" alt="amber logo" width="250" />
</div>

# amber-js

A Javascript API for the compiler of the programming language that compiles to Bash.

## Why?

Since [Amber](https://amber-lang.com) can now compile to the `wasm32-wasip1` target (see [this pull request](https://github.com/amber-lang/amber/pull/1267)) we can just use `@bjorn3/browser_wasi_shim` to access the CLI from WASI directly, But yeah this is just a prototype and the cli is pretty limited for this case.

## Examples

Check [examples here](./examples).
