import type { AmberController } from "../hooks/useAmber";
import type { ShellTarget } from "../../types/amber";
import { Switch } from "./Switch";

const targets: ShellTarget[] = ["bash-4.3", "bash-3.2", "zsh", "ksh"];

interface CompilerSettingsProps {
  amber: AmberController;
}

export function CompilerSettings({ amber }: CompilerSettingsProps) {
  return (
    <div className="settings-body">
      <label className="settings-row">
        <span className="field-label">Target</span>
        <select
          value={amber.target}
          onChange={(event) =>
            amber.setTarget(event.target.value as ShellTarget)
          }
        >
          {targets.map((target) => (
            <option key={target} value={target}>
              {target}
            </option>
          ))}
        </select>
      </label>

      {amber.tab === "build" && (
        <>
          <div className="settings-row">
            <Switch
              label="Minify"
              checked={amber.minify}
              onChange={amber.setMinify}
            />
          </div>
          <label className="settings-row">
            <span className="field-label">Shebang</span>
            <input
              type="text"
              placeholder="/usr/bin/env bash"
              value={amber.shebang}
              onChange={(event) => amber.setShebang(event.target.value)}
            />
          </label>
        </>
      )}
    </div>
  );
}