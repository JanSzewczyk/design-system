import * as React from "react";

import { cn } from "~/utils";

import { FileTreeContext, type FileTreeContextValue } from "./file-tree.context";

export type FileTreeProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  /**
   * Paths of the open folders. Use with `onExpandedChange` to control the state.
   */
  expanded?: Set<string>;
  /**
   * Paths of the folders that are open when the tree is first rendered. Use it when you do not need to control the state.
   * @default new Set()
   */
  defaultExpanded?: Set<string>;
  /**
   * Path of the selected file. The matching `FileTreeFile` is highlighted and gets `aria-current="true"`.
   */
  selectedPath?: string;
  /**
   * Called with the path of a file when the user selects it.
   */
  onSelect?: (path: string) => void;
  /**
   * Called with the new set of open folders when the user opens or closes a folder.
   */
  onExpandedChange?: (expanded: Set<string>) => void;
};

/**
 * A list of files grouped in folders that open and close, with one file selected at a time.
 *
 * @summary Shows a hierarchy of files and folders and lets the user select one.
 */
export function FileTree({
  expanded: controlledExpanded,
  defaultExpanded,
  selectedPath,
  onSelect,
  onExpandedChange,
  className,
  children,
  ...props
}: FileTreeProps) {
  const [internalExpanded, setInternalExpanded] = React.useState(() => defaultExpanded ?? new Set<string>());
  const expandedPaths = controlledExpanded ?? internalExpanded;

  const togglePath = React.useCallback(
    (path: string) => {
      const next = new Set(expandedPaths);

      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }

      if (controlledExpanded === undefined) {
        setInternalExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, expandedPaths, onExpandedChange]
  );

  const contextValue = React.useMemo<FileTreeContextValue>(
    () => ({ expandedPaths, onSelect, selectedPath, togglePath }),
    [expandedPaths, onSelect, selectedPath, togglePath]
  );

  return (
    <FileTreeContext.Provider value={contextValue}>
      <div className={cn("bg-background rounded border font-mono text-sm", className)} data-slot="file-tree" {...props}>
        <div className="p-2">{children}</div>
      </div>
    </FileTreeContext.Provider>
  );
}
