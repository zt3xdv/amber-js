# Types

All types live in `src/types/amber.ts` and are exported from the package root.

## AmberOptions

Input for `new Amber({ ... })`.

| Field  | Type                        | Description                          |
| ------ | --------------------------- | ------------------------------------ |
| `wasi` | `ArrayBuffer \| Uint8Array` | The compiler's WebAssembly binary.   |

## BuildOptions

Optional second argument of `amber.build(code, options?)`.

| Field      | Type      | Description                          |
| ---------- | --------- | ------------------------------------ |
| `minify`   | `boolean` | Adds `--minify` to the compiler args.|
| `shebang`  | `string`  | Adds `--shebang <value>` to args.    |

## CompilerResult

Raw output of one compiler invocation. `Amber.build` and `Amber.check` build it internally and do not expose it directly.

| Field    | Type      | Description                            |
| -------- | --------- | -------------------------------------- |
| `ok`     | `boolean` | `true` when the exit code was `0`.     |
| `code`   | `string`  | stdout of the compiler.                |
| `stderr` | `string`  | stderr of the compiler.                |

## CheckResult

Return value of `amber.check(code)`.

| Field      | Type      | Description                                             |
| ---------- | --------- | ------------------------------------------------------- |
| `ok`       | `boolean` | `true` when the check passed.                           |
| `messages` | `string`  | Diagnostics: stderr, or stdout when stderr is empty.    |

## RunOptions

Input for `Runner.run(...)`.

| Field    | Type                      | Description                                    |
| -------- | ------------------------- | ---------------------------------------------- |
| `args`   | `string[]`                | Arguments passed to the program. Required.     |
| `stdin`  | `string`                  | Content fed to stdin. Defaults to `""`.        |
| `files`  | `Record<string, string>`  | Virtual files preopened at `.` for the program. |

## RunResult

Return value of `Runner.run(...)`.

| Field      | Type     | Description              |
| ---------- | -------- | ------------------------ |
| `exitCode` | `number` | Exit code of the program.|
| `stdout`   | `string` | Captured stdout.         |
| `stderr`   | `string` | Captured stderr.         |
