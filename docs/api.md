# API

`Amber` compiles [Amber](https://amber-lang.com) source to Bash. This package wraps the compiler in a JavaScript API so you can do it from Node, Bun, or the browser.

All types used here are documented in [types.md](./types.md).

## Creating an instance

```ts
import { Amber } from "@zt3xdv/amber-js";
import fs from "fs/promises";

const wasi = await fs.readFile("node_modules/@zt3xdv/amber-js/dist/amber.wasm"); // or some fetch implementation for the web
const amber = new Amber({ wasi });
```

`AmberOptions` only takes `wasi`: the raw bytes of the compiler wasm binary, as `ArrayBuffer` or `Uint8Array`.

## amber.build(code, options?)

Compiles Amber source and resolves with the generated Bash as a `string`.

```ts
const bash = await amber.build(`fun greeting(to) {
  echo("Hello " + to + "!")
}

main {
  greeting("World")
}`);
```

Options (`BuildOptions`):

- `minify?: boolean` - passes `--minify` to the compiler.
- `shebang?: string` - passes `--shebang <value>` to the compiler.
- `target?: ShellTarget` - passes `--target <shell>` to the compiler (`bash-4.3`, `bash`, `bash-3.2`, `zsh`, `ksh`).

On failure the promise rejects with an `AmberError`:

```ts
import { AmberError } from "@zt3xdv/amber-js";

try {
  await amber.build("var broken");
} catch (err) {
  if (err instanceof AmberError) {
    console.log(err.message); // "Amber build failed"
    console.log(err.stderr); // compiler diagnostics
  }
}
```

## amber.check(code, options?)

Runs the compiler's `check` command over the source and resolves with a `CheckResult`. It never throws on compile errors the result reports them. Options (`CheckOptions`): `target?: ShellTarget`, passes `--target <shell>` to the compiler.

```ts
const { ok, messages } = await amber.check(`main { this is invalid code }`);
// ok: false, messages: compiler diagnostics
```

`messages` is the compiler's stderr falling back to stdout when stderr is empty.

## AmberError

`AmberError` extends `Error` and carries the compiler's `stderr` in a `stderr` property. It is thrown only by `build`.
