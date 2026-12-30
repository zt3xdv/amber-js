import type { DirNode, FileNode, FsNode } from "../types/fs";

export function emptyDir(): DirNode {
  return { kind: "dir", children: {} };
}

export function fileNode(content: string): FileNode {
  return { kind: "file", content };
}

// POSIX-ish: trims segments, drops empty, "." and ".."
export function normalizePath(raw: string): string | null {
  const segs = raw
    .split("/")
    .map((seg) => seg.trim())
    .filter((seg) => seg !== "" && seg !== "." && seg !== "..");
  return segs.length ? segs.join("/") : null;
}

export function sanitizeName(raw: string): string | null {
  const name = raw.trim();
  if (!name || name === "." || name === ".." || name.includes("/")) return null;
  return name;
}

export function parentOf(path: string): string {
  const idx = path.lastIndexOf("/");
  return idx === -1 ? "" : path.slice(0, idx);
}

function segments(path: string): string[] {
  return normalizePath(path)?.split("/") ?? [];
}

export function getNode(root: DirNode, path: string): FsNode | undefined {
  let node: FsNode = root;
  for (const seg of segments(path)) {
    if (node.kind !== "dir") return undefined;
    const next: FsNode | undefined = node.children[seg];
    if (!next) return undefined;
    node = next;
  }
  return node;
}

export function createNode(
  root: DirNode,
  path: string,
  node: FsNode,
): DirNode {
  const [seg, ...rest] = segments(path);
  if (!seg) return root;

  const children = { ...root.children };
  const existing = children[seg];
  if (rest.length === 0) {
    children[seg] = node;
  } else {
    const dir = existing?.kind === "dir" ? existing : emptyDir();
    children[seg] = createNode(dir, rest.join("/"), node);
  }
  return { ...root, children };
}

export function deleteNode(root: DirNode, path: string): DirNode {
  const [seg, ...rest] = segments(path);
  if (!seg) return root;

  const children = { ...root.children };
  const existing = children[seg];
  if (!existing) return root;
  if (rest.length === 0) delete children[seg];
  else if (existing.kind === "dir")
    children[seg] = deleteNode(existing, rest.join("/"));
  return { ...root, children };
}

export function updateFile(
  root: DirNode,
  path: string,
  content: string,
): DirNode {
  return createNode(root, path, fileNode(content));
}

export function moveNode(root: DirNode, from: string, to: string): DirNode {
  const node = getNode(root, from);
  if (!node || !to || getNode(root, to)) return root;
  return createNode(deleteNode(root, from), to, node);
}

export function toFiles(node: FsNode, prefix = ""): Record<string, string> {
  if (node.kind === "file") return prefix ? { [prefix]: node.content } : {};
  const files: Record<string, string> = {};
  for (const [name, child] of Object.entries(node.children)) {
    Object.assign(files, toFiles(child, prefix ? `${prefix}/${name}` : name));
  }
  return files;
}

export function isUnder(path: string, parent: string): boolean {
  return parent === "" || path.startsWith(`${parent}/`);
}