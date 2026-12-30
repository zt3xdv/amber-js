import { useAmber } from "./hooks/useAmber";
import { useVirtualFs } from "./hooks/useVirtualFs";
import { CodeEditor } from "./components/CodeEditor";
import { CompilerSettings } from "./components/CompilerSettings";
import { FilesPanel } from "./components/FilesPanel";
import { OutputPanel } from "./components/OutputPanel";
import { Icon } from "./components/Icon";
import { SettingsMenu } from "./components/SettingsMenu";
import { Tabs } from "./components/Tabs";
import { brokenCode, sampleCode } from "../utils/sampleCode";
import { toFiles } from "../utils/fsTree";

export function App() {
  const amber = useAmber();
  const fs = useVirtualFs();

  const isBuild = amber.tab === "build";
  const hasCustomOptions =
    amber.target !== "bash-4.3" || (isBuild && (amber.minify || amber.shebang !== ""));

  return (
    <main className="app">
      <header className="header">
        <h1>Amber JS Demo</h1>
        <p>Compile Amber to Bash in the browser via WASM.</p>
      </header>

      <section className="panel">
        <div className="toolbar">
          <Tabs active={amber.tab} onChange={amber.setTab} />
          <div className="toolbar-spacer" />
          {amber.tab !== "files" && (
            <>
              <SettingsMenu showCustomDot={hasCustomOptions}>
                <CompilerSettings amber={amber} />
              </SettingsMenu>
              <button
                type="button"
                className="icon-btn icon-btn-accent"
                title={`Run ${amber.tab}`}
                aria-label={`Run ${amber.tab}`}
                disabled={amber.running}
                onClick={() => amber.run(toFiles(fs.root))}
              >
                <Icon name="play" />
              </button>
            </>
          )}
        </div>

        {amber.tab === "files" ? (
          <FilesPanel fs={fs} />
        ) : (
          <div className="workspace">
            <div className="editor-column">
              <CodeEditor value={amber.code} onChange={amber.setCode} />
              <div className="editor-actions">
                <button type="button" className="link" onClick={() => amber.setCode(sampleCode)}>
                  Sample
                </button>
                <button type="button" className="link" onClick={() => amber.setCode(brokenCode)}>
                  Broken code
                </button>
              </div>
            </div>
            <OutputPanel
              running={amber.running}
              result={amber.result}
              progress={amber.progress}
            />
          </div>
        )}
      </section>
    </main>
  );
}