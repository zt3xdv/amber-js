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

export type ShellTarget = "bash-4.3" | "bash" | "bash-3.2" | "zsh" | "ksh";

export interface BuildOptions {
  minify?: boolean;
  shebang?: string;
  target?: ShellTarget;
}

export interface CheckOptions {
  target?: ShellTarget;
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