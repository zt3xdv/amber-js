import { useState } from "react";
import type { DirNode, FsNode } from "../../types/fs";
import { Icon } from "./Icon";
import { KebabMenu } from "./KebabMenu";
import type { MenuItem } from "./KebabMenu";

interface SharedProps {
  selected: string | null;
  onSelect: (path: string) => void;
  onRenameRequest: (path: string) => void;
  onCreate: (kind: "file" | "folder", folderPath: string) => void;
  onDeleteRequest: (path: string) => void;
}

interface TreeProps extends SharedProps {
  root: DirNode;
}

function sortedEntries(node: DirNode): [string, FsNode][] {
  return Object.entries(node.children).sort(([aName, a], [bName, b]) => {
    const aDir = a.kind === "dir" ? 0 : 1;
    const bDir = b.kind === "dir" ? 0 : 1;
    if (aDir !== bDir) return aDir - bDir;
    return aName.localeCompare(bName);
  });
}

function menuItemsFor(props: SharedProps, kind: "dir" | "file", path: string): MenuItem[] {
  if (kind === "dir") {
    return [
      { label: "New file", onSelect: () => props.onCreate("file", path) },
      {
        label: "New folder",
        onSelect: () => props.onCreate("folder", path),
        disabled: true,
        title: "TODO: fix folders",
      },
      { label: "Rename", onSelect: () => props.onRenameRequest(path) },
      { label: "Delete", onSelect: () => props.onDeleteRequest(path), danger: true },
    ];
  }
  return [
    { label: "Rename", onSelect: () => props.onRenameRequest(path) },
    { label: "Delete", onSelect: () => props.onDeleteRequest(path), danger: true },
  ];
}

interface RowsProps extends SharedProps {
  node: DirNode;
  path: string;
  depth: number;
  expanded: Set<string>;
  onToggle: (path: string) => void;
}

function Rows({
  node,
  path,
  depth,
  selected,
  onSelect,
  onRenameRequest,
  onCreate,
  onDeleteRequest,
  expanded,
  onToggle,
}: RowsProps) {
  const props: SharedProps = {
    selected,
    onSelect,
    onRenameRequest,
    onCreate,
    onDeleteRequest,
  };

  return (
    <>
      {sortedEntries(node).map(([name, child]) => {
        const childPath = path ? `${path}/${name}` : name;

        if (child.kind === "dir") {
          const open = expanded.has(childPath);
          return (
            <div key={childPath}>
              <div className="tree-row">
                <button
                  type="button"
                  className={
                    selected === childPath
                      ? "tree-item tree-dir tree-selected"
                      : "tree-item tree-dir"
                  }
                  style={{ paddingLeft: depth * 16 + 8 }}
                  onClick={() => {
                    onSelect(childPath);
                    onToggle(childPath);
                  }}
                >
                  <span className="tree-caret">{open ? "▾" : "▸"}</span>
                  <Icon name="folder" size={14} className="tree-icon" />
                  {name}
                </button>
                <KebabMenu items={menuItemsFor(props, "dir", childPath)} />
              </div>
              {open && (
                <Rows
                  node={child}
                  path={childPath}
                  depth={depth + 1}
                  selected={selected}
                  onSelect={onSelect}
                  onRenameRequest={onRenameRequest}
                  onCreate={onCreate}
                  onDeleteRequest={onDeleteRequest}
                  expanded={expanded}
                  onToggle={onToggle}
                />
              )}
            </div>
          );
        }

        return (
          <div className="tree-row" key={childPath}>
            <button
              type="button"
              className={
                selected === childPath
                  ? "tree-item tree-file tree-selected"
                  : "tree-item tree-file"
              }
              style={{ paddingLeft: (depth + 1) * 16 + 8 }}
              onClick={() => onSelect(childPath)}
            >
              <Icon name="file" size={14} className="tree-icon" />
              {name}
            </button>
            <KebabMenu items={menuItemsFor(props, "file", childPath)} />
          </div>
        );
      })}
    </>
  );
}

export function FileTree({
  root,
  selected,
  onSelect,
  onRenameRequest,
  onCreate,
  onDeleteRequest,
}: TreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set([""]));

  function toggle(path: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  }

  return (
    <div className="tree">
      {sortedEntries(root).length === 0 && (
        <p className="tree-empty">Empty filesystem</p>
      )}
      <Rows
        node={root}
        path=""
        depth={0}
        selected={selected}
        onSelect={onSelect}
        onRenameRequest={onRenameRequest}
        onCreate={onCreate}
        onDeleteRequest={onDeleteRequest}
        expanded={expanded}
        onToggle={toggle}
      />
    </div>
  );
}