/*
Proposed syntax for amber-js
    
import { Amber } from "@zt3xdv/amber-js";

// Init the compiler with a valid wasm file
const compiler = new Amber({ wasi: ArrayBuffer });

// Returns: String, the bash compiled code
compiler.build(`main {
  print(1)
}`, { minify: bool });

*/
