import { Runner } from "./utils/runner";
import type { AmberOptions, BuildOptions, CheckResult, CompilerResult } from "./types/amber";

export class AmberError extends Error {
  constructor(message: string, readonly stderr: string) {
    super(message);
    this.name = "AmberError";
  }
}

export class Amber {
  private runner: Runner;

  constructor(options: AmberOptions) {
    this.runner = new Runner(options.wasi);
  }

  private async compile(args: string[], code: string): Promise<CompilerResult> {
    const result = await this.runner.run({ args, stdin: code });
    const ok = result.exitCode === 0;
    return { ok, code: result.stdout, stderr: result.stderr };
  }

  async build(code: string, options: BuildOptions = {}): Promise<string> {
    const args = ["build", "-"];
    if (options.minify) args.push("--minify");
    if (options.shebang) args.push("--shebang", options.shebang);
    args.push("-");

    const result = await this.compile(args, code);
    if (!result.ok) {
      throw new AmberError("Amber build failed", result.stderr);
    }
    return result.code;
  }

  async check(code: string): Promise<CheckResult> {
    const result = await this.compile(["check", "-"], code);
    return { ok: result.ok, messages: result.stderr || result.stdout };
  }

  async docs(code: string): Promise<string> {
    const result = await this.runner.run({
      args: ["docs", "input.ab", "-"],
      files: { "input.ab": code },
    });
    if (result.exitCode !== 0) {
      throw new AmberError("Amber docs failed", result.stderr);
    }
    return result.stdout;
  }
}