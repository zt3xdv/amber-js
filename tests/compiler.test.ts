import { describe, expect, test } from "bun:test";
import { join } from "path";
import { Amber, AmberError } from "../src/index.ts";

const hello = `fun greeting(to) {
  echo("Hello " + to + "!")
}

main {
  greeting("World")
}`;

const wasm = await Bun.file(join(import.meta.dir, "..", "dist", "amber.wasm")).arrayBuffer();
const amber = new Amber({ wasi: wasm });

describe("Amber.build", () => {
  test("compiles a hello world program to a bash script", async () => {
    const bash = await amber.build(hello);

    expect(bash.startsWith("#!/usr/bin/env bash")).toBe(true);
    expect(bash).toContain("greeting");
    expect(bash).toContain("echo");
  });

  test("replaces the shebang when given one", async () => {
    const bash = await amber.build(hello, { shebang: "#!/usr/bin/env zsh" });

    expect(bash.split("\n")[0]).toBe("#!/usr/bin/env zsh");
  });

  test("compiles for the requested shell target", async () => {
    const bash = await amber.build(hello, { target: "zsh" });

    expect(bash.split("\n")[0]).toBe("#!/usr/bin/env zsh");
  });

  test("rejects with an AmberError carrying the compiler diagnostics", async () => {
    const bad = "fun f() {\n  undefinedFunc(1)\n}\n\nmain {\n  f()\n}";

    const error = await amber.build(bad).catch((e) => e);

    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(AmberError);
    expect(error.stderr).toContain("does not exist");
  });
});

describe("Amber.check", () => {
  test("resolves ok with empty messages for valid code", async () => {
    const result = await amber.check(hello);

    expect(result.ok).toBe(true);
    expect(result.messages).toBe("");
  });

  test("resolves not-ok with the diagnostics for invalid code, without throwing", async () => {
    const result = await amber.check("main { this is invalid }");

    expect(result.ok).toBe(false);
    expect(result.messages.length).toBeGreaterThan(0);
  });

  test("accepts a shell target", async () => {
    const result = await amber.check(hello, { target: "zsh" });

    expect(result.ok).toBe(true);
  });
});