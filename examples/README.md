# amber-js examples

These examples are written for you to check the library functionality, both on Typescript.

```ts
import { Amber } from "@zt3xdv/amber-js";
import fs from "fs/promises";

const wasi = await fs.readFile("dist/amber.wasm");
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
```

(The npm package includes the wasm file, or you could get it from this repo's workflows)

## Running

```bash
bun examples/build.ts
bun examples/errorHandling.ts
```