export type ShellTarget = "bash-4.3" | "bash" | "bash-3.2" | "zsh" | "ksh";

export type CompilerTab = "build" | "check" | "files";

export interface BuildRequest {
  code: string;
  minify: boolean;
  shebang: string;
  target: ShellTarget;
  files?: Record<string, string>;
}

export interface CheckRequest {
  code: string;
  target: ShellTarget;
  files?: Record<string, string>;
}

export interface DownloadProgress {
  loaded: number;
  total: number;
}

export interface RunResult {
  exitCode: number;
  stdout: string;
  stderr: string;
}

export interface RunnerLike {
  run(options: {
    args: string[];
    stdin?: string;
    files?: Record<string, string>;
  }): Promise<RunResult>;
}

export interface BuildResult {
  ok: boolean;
  bash?: string;
  stderr?: string;
}

export interface CheckResult {
  ok: boolean;
  messages: string;
}

export type CompilerRunResult =
  | { kind: "build"; ok: boolean; bash?: string; stderr?: string }
  | { kind: "check"; ok: boolean; messages: string };