import { Amber } from "../src/index.ts";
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

console.log(bashCode);
