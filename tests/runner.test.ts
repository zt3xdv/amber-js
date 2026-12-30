import { describe, expect, test } from "bun:test";
import { join } from "path";
import { Runner } from "../src/index.ts";

const hello = `fun greeting(to) {
  echo("Hello " + to + "!")
}

main {
  greeting("World")
}`;

const wasm = await Bun.file(join(import.meta.dir, "..", "dist", "amber.wasm")).arrayBuffer();
const runner = new Runner(wasm);

describe("Runner.run", () => {
  test("compiles from stdin and returns the script on stdout", async () => {
    const { exitCode, stdout } = await runner.run({ args: ["build", "-"], stdin: hello });

    expect(exitCode).toBe(0);
    expect(stdout.startsWith("#!/usr/bin/env bash")).toBe(true);
    expect(stdout).toContain("greeting");
  });

  test("serves files from the in-memory directory", async () => {
    const { exitCode, stdout } = await runner.run({
      args: ["build", "main.ab", "-"],
      files: { "main.ab": hello },
    });

    expect(exitCode).toBe(0);
    expect(stdout).toContain("#!/usr/bin/env bash");
  });

  test("returns a non-zero exit code and diagnostics when the file is missing", async () => {
    const { exitCode, stderr } = await runner.run({ args: ["build", "nope.ab"] });

    expect(exitCode).toBe(1);
    expect(stderr.length).toBeGreaterThan(0);
  });

  test("returns a non-zero exit code for an unknown command", async () => {
    const { exitCode } = await runner.run({ args: ["nope"] });

    expect(exitCode).toBe(1);
  });
});