export interface AmberOptions {
  wasi: ArrayBuffer | Uint8Array;
}

export interface CompilerResult {
  ok: boolean;
  code: string;
  stderr: string;
}

export interface CheckResult {
  ok: boolean;
  messages: string;
}

export interface BuildOptions {
  minify?: boolean;
  shebang?: string;
}

export interface DocsOptions {
  usage?: boolean;
}

export interface RunResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export interface RunOptions {
  args: string[];
  stdin?: string;
  files?: Record<string, string>;
}