export interface FileNode {
  kind: "file";
  content: string;
}

export interface DirNode {
  kind: "dir";
  children: Record<string, FsNode>;
}

export type FsNode = FileNode | DirNode;