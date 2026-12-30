import { Amber, AmberError } from "../src/index.ts";
import fs from "fs/promises";

const wasi = await fs.readFile("dist/amber.wasm");
const compiler = new Amber({ wasi });

const wrongAmberCode = `
fun helloWorld() {
  undefinedFunc("hello world!!!")
}

main {
  helloWorld()
}
`;

try {
  // checking error handling
  const bashCode = await compiler.build(wrongAmberCode);
} catch (e) {
  // e.stderr is the raw error from the Amber CLI itself
  if (e instanceof AmberError) {
    console.log(e.stderr);
  }
}
