# Runner

`Runner` executes a WebAssembly program in a WASI environment (via `@bjorn3/browser_wasi_shim`) and captures its output. It is what the `Amber` class uses internally to run the compiler binary, but it works with any WASI binary: pass args and stdin, get stdout, stderr and the exit code back.

Types live in [types.md](./types.md).

## Creating an instance

```ts
import { Runner } from "@zt3xdv/amber-js";
import fs from "fs/promises";

const wasi = await fs.readFile("node_modules/@zt3xdv/amber-js/dist/amber.wasm"); // or some fetch implementation for the web
const runner = new Runner(wasi);
```

The constructor takes the raw bytes of the module, as `ArrayBuffer` or `Uint8Array`. Nothing is compiled yet, the bytes stay as they are until the first `run`.

## runner.run(options)

```ts
const { exitCode, stdout, stderr } = await runner.run({
  args: ["build", "-"],
  stdin: `fun greeting(to) { echo("Hello " + to + "!") } main { greeting("World") }`,
  files: {
    "path/to/file.ext": "content",
  },
});
```

Only `args` is required. The rest of the fields behave as follows.

### args

Passed to the program as `argv`, with `"amber"` prepended as `argv[0]`. So `args: ["help"]` reaches the program as `["amber", "help"]`.

### stdin

Fed to the program as stdin through an in-memory file. Defaults to `""` when omitted.

### files

An in-memory directory preopened at `.` for the program. Each key becomes a filename relative to that directory:

```ts
files: {
  "main.ab": ".. echo(\"hi\") ...",
  "data/input.txt": "some text",
}
```

The program sees `./main.ab` and `./data/input.txt`. Writes the program makes stay inside this virtual filesystem.

## Return value

A `RunResult`:

| Field      | Type     | Description                                       |
| ---------- | -------- | ------------------------------------------------- |
| `exitCode` | `number` | Exit code returned by the program.                |
| `stdout`   | `string` | Everything the program wrote to stdout, as UTF-8. |
| `stderr`   | `string` | Everything the program wrote to stderr, as UTF-8. |

`exitCode` is `0` on success; nonzero means failure, and the details are usually in `stderr`.
