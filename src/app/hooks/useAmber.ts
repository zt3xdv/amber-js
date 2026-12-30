import { useEffect, useState } from "react";
import type {
  BuildRequest,
  CheckRequest,
  CompilerRunResult,
  CompilerTab,
  DownloadProgress,
  ShellTarget,
} from "../../types/amber";
import { buildAmber, checkAmber } from "../../utils/amberCompiler";
import { sampleCode } from "../../utils/sampleCode";
import { loadJson, saveJson } from "../../utils/storage";

const CODE_KEY = "amber-js-demo:code:v2";

export function useAmber() {
  const [code, setCode] = useState(() => loadJson<string>(CODE_KEY) ?? sampleCode);
  const [tab, setTab] = useState<CompilerTab>("build");
  const [minify, setMinify] = useState(false);
  const [shebang, setShebang] = useState("");
  const [target, setTarget] = useState<ShellTarget>("bash-4.3");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<CompilerRunResult | null>(null);
  const [progress, setProgress] = useState<DownloadProgress | null>(null);

  useEffect(() => {
    saveJson(CODE_KEY, code);
  }, [code]);

  async function run(files?: Record<string, string>) {
    setRunning(true);
    setResult(null);
    setProgress(null);
    const onProgress = (value: DownloadProgress) => setProgress(value);
    try {
      if (tab === "build") {
        const request: BuildRequest = { code, minify, shebang, target, files };
        const data = await buildAmber(request, onProgress);
        setResult({ kind: "build", ...data });
      } else {
        const request: CheckRequest = { code, target, files };
        setResult({ kind: "check", ...(await checkAmber(request, onProgress)) });
      }
    } catch (err) {
      const message = String(err);
      if (tab === "build") {
        setResult({ kind: "build", ok: false, stderr: message });
      } else {
        setResult({ kind: "check", ok: false, messages: message });
      }
    } finally {
      setRunning(false);
    }
  }

  return {
    code,
    setCode,
    tab,
    setTab,
    minify,
    setMinify,
    shebang,
    setShebang,
    target,
    setTarget,
    running,
    result,
    progress,
    run,
  };
}

export type AmberController = ReturnType<typeof useAmber>;