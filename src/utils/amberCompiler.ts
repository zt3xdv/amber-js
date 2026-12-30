// @ts-expect-error the package does not ship types yet
import { Runner } from "@zt3xdv/amber-js";
// @ts-expect-error the bundler turns .wasm imports into an asset path
import wasmPath from "../../node_modules/@zt3xdv/amber-js/dist/amber.wasm";
import type {
  BuildRequest,
  BuildResult,
  CheckRequest,
  CheckResult,
  DownloadProgress,
  RunResult,
  RunnerLike,
} from "../types/amber";

type ProgressHandler = (progress: DownloadProgress) => void;

let runnerPromise: Promise<RunnerLike> | undefined;

async function downloadWasm(onProgress: ProgressHandler): Promise<Uint8Array> {
  const res = await fetch(wasmPath);
  const total = Number(res.headers.get("content-length")) || 0;

  if (!res.body) {
    const bytes = new Uint8Array(await res.arrayBuffer());
    onProgress({ loaded: bytes.byteLength, total: bytes.byteLength });
    return bytes;
  }

  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    loaded += value.byteLength;
    onProgress({ loaded, total });
  }

  const bytes = new Uint8Array(loaded);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

function getRunner(onProgress: ProgressHandler): Promise<RunnerLike> {
  runnerPromise ??= (async () => {
    const wasi = await downloadWasm(onProgress);
    return new Runner(wasi) as RunnerLike;
  })();
  return runnerPromise;
}

async function compile(
  args: string[],
  stdin: string,
  files: Record<string, string> | undefined,
  onProgress: ProgressHandler,
): Promise<RunResult> {
  const wasi = await getRunner(onProgress);
  return wasi.run({ args, stdin, files });
}

// Same args the Amber class builds internally, so virtual files reach the compiler
export async function buildAmber(
  request: BuildRequest,
  onProgress: ProgressHandler = () => {},
): Promise<BuildResult> {
  const args = ["build", "-"];
  if (request.minify) args.push("--minify");
  if (request.target) args.push("--target", request.target);
  if (request.shebang) args.push("--shebang", request.shebang);
  args.push("-");

  const result = await compile(args, request.code, request.files, onProgress);
  if (result.exitCode !== 0) return { ok: false, stderr: result.stderr };
  return { ok: true, bash: result.stdout };
}

export async function checkAmber(
  request: CheckRequest,
  onProgress: ProgressHandler = () => {},
): Promise<CheckResult> {
  const args = ["check", "-"];
  if (request.target) args.push("--target", request.target);

  const result = await compile(args, request.code, request.files, onProgress);
  return {
    ok: result.exitCode === 0,
    messages: result.stderr || result.stdout,
  };
}