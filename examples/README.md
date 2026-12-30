# Examples

Small examples showing how to compile [Amber](https://amber-lang.com) code to Bash with this library.

## Quick start

```ts
import { Amber } from "@zt3xdv/amber-js";
import fs from "fs/promises";

const wasi = await fs.readFile("node_modules/@zt3xdv/amber-js/dist/amber.wasm");
const compiler = new Amber({ wasi });

const amberCode = `
fun helloWorld() {
  echo("hello world!!!")
}

main {
  helloWorld()
}
`;

const bashCode = await compiler.build(amberCode);
console.log(bashCode);
```

The npm package includes the wasm file. If you work from this repo, build it first with `npm run build:wasm` (needs Rust with the `wasm32-wasip1` target), or grab it from this repo's workflows.

## The examples

| File | What it shows |
| --- | --- |
| `build.ts` | Compiling a small Amber program to Bash. |
| `errorHandling.ts` | Reading compiler errors from `e.stderr` when the build fails. |
| `runner.ts` | Running the Amber CLI with `Runner`: args, in-memory files, exit code and output. |

## Running

The examples import from `../src/index.ts` to run against the local source, and read `dist/amber.wasm`, so run them from the repo root:

```bash
bun examples/build.ts
bun examples/errorHandling.ts
bun examples/runner.ts
```