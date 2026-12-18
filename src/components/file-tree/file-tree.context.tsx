import * as React from "react";

const FILE_TREE_ROOT_NAME = "FileTree";

export interface FileTreeContextValue {
  expandedPaths: Set<string>;
  togglePath: (path: string) => void;
  selectedPath?: string;
  onSelect?: (path: string) => void;
}

export const FileTreeContext = React.createContext<FileTreeContextValue | null>(null);

export function useFileTreeContext(consumerName: string) {
  const context = React.useContext(FileTreeContext);

  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${FILE_TREE_ROOT_NAME}\``);
  }

  return context;
}
