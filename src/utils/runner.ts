import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory, wasi as wasiDefs } from "@bjorn3/browser_wasi_shim";
import type { RunOptions, RunResult } from "../types/amber";

const decoder = new TextDecoder();
const encoder = new TextEncoder();

function collectSink(): { fd: ConsoleStdout; text: () => string } {
  const chunks: Uint8Array[] = [];
  let size = 0;
  const fd = new ConsoleStdout((buffer: Uint8Array) => {
    chunks.push(buffer);
    size += buffer.byteLength;
  });
  const text = () => {
    const joined = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      joined.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return decoder.decode(joined);
  };
  return { fd, text };
}

export class Runner {
  private module?: WebAssembly.Module;

  constructor(private wasm: ArrayBuffer | Uint8Array) {}

  async run(options: RunOptions): Promise<RunResult> {
    if (!this.module) {
      this.module = await WebAssembly.compile(this.wasm);
    }

    const stdout = collectSink();
    const stderr = collectSink();
    const stdin = new OpenFile(new File(encoder.encode(options.stdin ?? "")));

    const files = new Map<string, File>();
    for (const [name, content] of Object.entries(options.files ?? {})) {
      files.set(name, new File(encoder.encode(content)));
    }
    const root = new PreopenDirectory(".", files);

    const wasi = new WASI(["amber", ...options.args], [], [stdin, stdout.fd, stderr.fd, root], { debug: typeof process !== "undefined" && !!process.env.AMBER_JS_DEBUG });

    const readlink = wasi.wasiImport.path_readlink;
    if (readlink) {
      wasi.wasiImport.path_readlink = (...args) => {
        const ret = readlink(...args) as number;
        return ret === wasiDefs.ERRNO_NOTSUP ? wasiDefs.ERRNO_INVAL : ret;
      };
    }

    const instance = await WebAssembly.instantiate(this.module, {
      wasi_snapshot_preview1: wasi.wasiImport,
    });

    const exitCode = wasi.start(instance as unknown as Parameters<typeof wasi.start>[0]);
    return { exitCode, stdout: stdout.text(), stderr: stderr.text() };
  }
}