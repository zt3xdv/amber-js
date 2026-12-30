import { useRef, useState } from "react";
import type { CompilerRunResult } from "../../types/amber";
import { AnsiText } from "./AnsiText";
import { Icon } from "./Icon";

interface OutputPanelProps {
  running: boolean;
  result: CompilerRunResult | null;
}

function resultText(result: CompilerRunResult): string {
  if (result.kind === "build") return result.ok ? result.bash ?? "" : result.stderr ?? "";
  return result.messages;
}

export function OutputPanel({ running, result }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  if (running) {
    return (
      <div className="output output-empty">
        <p>Compiling with the Amber compiler (WASM)…</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="output output-empty">
        <p>Run build or check to see the output here.</p>
      </div>
    );
  }

  const text = resultText(result);
  const title = result.kind === "build" ? "Bash output" : "Check output";

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable outside a secure context
    }
  }

  function download() {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = result!.kind === "build" ? "output.sh" : "check-output.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="output-pane">
      <div className="output-header">
        <span className="output-title">{title}</span>
        <div className="output-actions">
          <button
            type="button"
            className="icon-btn icon-btn-small"
            title={copied ? "Copied!" : "Copy"}
            aria-label="Copy"
            onClick={copy}
          >
            <Icon name={copied ? "check" : "copy"} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-small"
            title="Download"
            aria-label="Download"
            onClick={download}
          >
            <Icon name="download" />
          </button>
        </div>
      </div>

      {result.ok ? (
        <pre className="output output-ok">
          {result.kind === "build"
            ? text || "(empty output)"
            : text
              ? <AnsiText text={text} />
              : "Check passed, no issues found."}
        </pre>
      ) : (
        <pre className="output output-error">
          <AnsiText text={text || "Unknown error"} />
        </pre>
      )}
    </div>
  );
}