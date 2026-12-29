import { Runner } from "../src/index.ts";
import fs from "fs/promises";

const wasi = await fs.readFile("dist/amber.wasm");
const runner = new Runner(wasi);

const { exitCode, stdout, stderr } = await runner.run({
  args: ["build", "test.ab"],
  files: {
    "test.ab": "content",
  },
});

console.log(stdout, stderr);
