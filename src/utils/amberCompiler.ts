// @ts-expect-error the package does not ship types yet
import { Runner } from "@zt3xdv/amber-js";
// @ts-expect-error the bundler turns .wasm imports into an asset path
import wasmPath from "../../node_modules/@zt3xdv/amber-js/dist/amber.wasm";
import type {
  BuildRequest,
  BuildResult,
  CheckRequest,
  CheckResult,
  RunResult,
  RunnerLike,
} from "../types/amber";

let runner: RunnerLike | undefined;

async function getRunner(): Promise<RunnerLike> {
  if (!runner) {
    const wasi = new Uint8Array(await (await fetch(wasmPath)).arrayBuffer());
    runner = new Runner(wasi) as RunnerLike;
  }
  return runner;
}

async function compile(
  args: string[],
  stdin: string,
  files?: Record<string, string>,
): Promise<RunResult> {
  const wasi = await getRunner();
  return wasi.run({ args, stdin, files });
}

// Same args the Amber class builds internally, so virtual files reach the compiler
export async function buildAmber(request: BuildRequest): Promise<BuildResult> {
  const args = ["build", "-"];
  if (request.minify) args.push("--minify");
  if (request.target) args.push("--target", request.target);
  if (request.shebang) args.push("--shebang", request.shebang);
  args.push("-");

  const result = await compile(args, request.code, request.files);
  if (result.exitCode !== 0) return { ok: false, stderr: result.stderr };
  return { ok: true, bash: result.stdout };
}

export async function checkAmber(request: CheckRequest): Promise<CheckResult> {
  const args = ["check", "-"];
  if (request.target) args.push("--target", request.target);

  const result = await compile(args, request.code, request.files);
  return {
    ok: result.exitCode === 0,
    messages: result.stderr || result.stdout,
  };
}