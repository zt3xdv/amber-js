import { useRef, useState } from "react";
import type { VirtualFsController } from "../hooks/useVirtualFs";
import { getNode, isUnder, normalizePath, parentOf, sanitizeName } from "../../utils/fsTree";
import { CodeEditor } from "./CodeEditor";
import { FileTree } from "./FileTree";
import { Icon } from "./Icon";
import { PromptDialog } from "./PromptDialog";

type Prompt =
  | { mode: "create"; kind: "file" | "folder"; prefix: string }
  | { mode: "rename"; path: string };

interface FilesPanelProps {
  fs: VirtualFsController;
}

export function FilesPanel({ fs }: FilesPanelProps) {
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const uploadRef = useRef<HTMLInputElement>(null);
  const selected = fs.selected;

  function handleSelect(path: string) {
    setError("");
    fs.setSelected(path);
    if (getNode(fs.root, path)?.kind === "file") setMobileOpen(true);
  }

  function requestDelete(path: string) {
    setError("");
    fs.remove(path);
    if (selected && isUnder(selected, path)) setMobileOpen(false);
  }

  function submitPrompt(value: string) {
    if (!prompt) return;

    if (prompt.mode === "create") {
      const path = normalizePath(
        prompt.prefix ? `${prompt.prefix}/${value}` : value,
      );
      if (!path) {
        setError("Invalid name");
        return;
      }
      setError("");
      if (prompt.kind === "file") fs.addFile(path);
      else fs.addFolder(path);
      setPrompt(null);
      return;
    }

    const name = sanitizeName(value);
    if (!name) {
      setError("Invalid name");
      return;
    }
    const parent = parentOf(prompt.path);
    const target = parent ? `${parent}/${name}` : name;
    if (!fs.rename(prompt.path, target)) {
      setError(`"${name}" already exists`);
      return;
    }
    setError("");
    setPrompt(null);
  }

  async function upload(list: FileList | null) {
    if (!list) return;
    let folder = "";
    if (selected) {
      folder =
        fs.selectedNode?.kind === "dir" ? selected : parentOf(selected);
    }
    setError("");
    for (const file of Array.from(list)) {
      fs.addFile(folder ? `${folder}/${file.name}` : file.name, await file.text());
    }
    if (uploadRef.current) uploadRef.current.value = "";
  }

  function promptTitle(prompt: Prompt): string {
    if (prompt.mode === "rename") return `Rename ${prompt.path.split("/").pop()}`;
    const where = prompt.prefix ? ` in ${prompt.prefix}` : "";
    return `New ${prompt.kind}${where}`;
  }

  return (
    <div className="files-panel">
      <div className="files-toolbar">
        <button
          type="button"
          className="icon-btn"
          title="Add file"
          aria-label="Add file"
          onClick={() => {
            setError("");
            setPrompt({ mode: "create", kind: "file", prefix: "" });
          }}
        >
          <Icon name="file-plus" />
        </button>
        <button
          type="button"
          className="icon-btn"
          title="Add folder"
          aria-label="Add folder"
          onClick={() => {
            setError("");
            setPrompt({ mode: "create", kind: "folder", prefix: "" });
          }}
        >
          <Icon name="folder-plus" />
        </button>
        <button
          type="button"
          className="icon-btn"
          title="Upload"
          aria-label="Upload"
          onClick={() => uploadRef.current?.click()}
        >
          <Icon name="upload" />
        </button>
        <input
          ref={uploadRef}
          type="file"
          multiple
          hidden
          onChange={(event) => upload(event.target.files)}
        />
        <div className="toolbar-spacer" />
      </div>

      <div className={mobileOpen ? "files-body files-body-open" : "files-body"}>
        <div className="tree-column">
          <FileTree
            root={fs.root}
            selected={selected}
            onSelect={handleSelect}
            onRenameRequest={(path) => {
              setError("");
              setPrompt({ mode: "rename", path });
            }}
            onCreate={(kind, folderPath) => {
              setError("");
              setPrompt({ mode: "create", kind, prefix: folderPath });
            }}
            onDeleteRequest={requestDelete}
          />
          <p className="tree-hint">Files are shared with build &amp; check.</p>
        </div>
        <div className="file-pane">
          {selected && fs.selectedContent !== null ? (
            <>
              <button
                type="button"
                className="file-path"
                onClick={() => setMobileOpen(false)}
              >
                <span className="back-label">
                  <Icon name="chevron-left" size={14} />
                  Back
                </span>
                {selected}
              </button>
              <CodeEditor
                value={fs.selectedContent}
                onChange={(content) => fs.setContent(selected, content)}
              />
            </>
          ) : (
            <div className="file-pane-empty">
              <p>
                {selected
                  ? "Folder selected. Use its menu to create, rename or delete."
                  : "Select a file to edit it, or create a new one."}
              </p>
            </div>
          )}
        </div>
      </div>

      {prompt && (
        <PromptDialog
          key={
            prompt.mode === "create"
              ? `create-${prompt.kind}-${prompt.prefix}`
              : prompt.path
          }
          title={promptTitle(prompt)}
          placeholder={
            prompt.mode === "create"
              ? prompt.kind === "file"
                ? "helper.ab"
                : "utils"
              : "new-name"
          }
          initialValue={
            prompt.mode === "rename"
              ? prompt.path.slice(prompt.path.lastIndexOf("/") + 1)
              : ""
          }
          confirmLabel={prompt.mode === "rename" ? "Rename" : "Create"}
          error={error}
          onSubmit={submitPrompt}
          onCancel={() => {
            setError("");
            setPrompt(null);
          }}
        />
      )}
    </div>
  );
}