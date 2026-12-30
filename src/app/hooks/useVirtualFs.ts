import { useEffect, useState } from "react";
import type { DirNode } from "../../types/fs";
import { loadJson, saveJson } from "../../utils/storage";
import {
  createNode,
  deleteNode,
  emptyDir,
  fileNode,
  getNode,
  isUnder,
  moveNode,
  updateFile,
} from "../../utils/fsTree";

const initialRoot: DirNode = createNode(
  createNode(
    emptyDir(),
    "lib/greeting.ab",
    fileNode('fun greeting(to) {\n  echo("Hello " + to + "!")\n}\n'),
  ),
  "data/input.txt",
  fileNode("World"),
);

const STORAGE_KEY = "amber-js-demo:fs";

function loadRoot(): DirNode {
  const saved = loadJson<DirNode>(STORAGE_KEY);
  return saved?.kind === "dir" ? saved : initialRoot;
}

export function useVirtualFs() {
  const [root, setRoot] = useState<DirNode>(loadRoot);
  const [selected, setSelected] = useState<string | null>("lib/greeting.ab");

  useEffect(() => {
    saveJson(STORAGE_KEY, root);
  }, [root]);

  function addFile(path: string, content = "") {
    setRoot((current) => createNode(current, path, fileNode(content)));
    setSelected(path);
  }

  function addFolder(path: string) {
    setRoot((current) => createNode(current, path, emptyDir()));
  }

  function remove(path: string) {
    setRoot((current) => deleteNode(current, path));
    setSelected((current) =>
      current && (current === path || isUnder(current, path)) ? null : current,
    );
  }

  function setContent(path: string, content: string) {
    setRoot((current) => updateFile(current, path, content));
  }

  function rename(from: string, to: string): boolean {
    const target = to.trim();
    if (!target || target === from || getNode(root, target)) return false;
    setRoot((current) => moveNode(current, from, target));
    setSelected((current) => {
      if (!current) return current;
      if (current === from) return target;
      if (isUnder(current, from)) return target + current.slice(from.length);
      return current;
    });
    return true;
  }

  const selectedNode = selected ? getNode(root, selected) : undefined;
  const selectedContent =
    selectedNode?.kind === "file" ? selectedNode.content : null;

  return {
    root,
    selected,
    selectedNode,
    selectedContent,
    setSelected,
    addFile,
    addFolder,
    remove,
    rename,
    setContent,
  };
}

export type VirtualFsController = ReturnType<typeof useVirtualFs>;