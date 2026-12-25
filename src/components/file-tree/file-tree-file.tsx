import { FileIcon } from "lucide-react";
import * as React from "react";
import { cn } from "~/utils";
import { useFileTreeContext } from "./file-tree.context";
import { FileTreeIcon } from "./file-tree-icon";
import { FileTreeName } from "./file-tree-name";

export type FileTreeFileProps = React.ComponentProps<"div"> & {
  /**
   * Unique path of the file. Passed to `onSelect` when the user selects the file and compared with `selectedPath`.
   */
  path: string;
  /**
   * Name shown next to the file icon.
   */
  name: string;
  /**
   * Icon shown before the name.
   * @default <FileIcon />
   */
  icon?: React.ReactNode;
};

export function FileTreeFile({ path, name, icon, className, children, ...props }: FileTreeFileProps) {
  const { selectedPath, onSelect } = useFileTreeContext("FileTreeFile");
  const isSelected = selectedPath === path;

  return (
    <div
      className={cn(
        "hover:bg-muted/50 flex items-center gap-1 rounded transition-colors",
        children ? "pr-2" : null,
        isSelected && "bg-muted",
        className
      )}
      data-selected={isSelected || undefined}
      data-slot="file-tree-file"
      {...props}
    >
      <button
        aria-current={isSelected ? "true" : undefined}
        className="focus-visible:ring-ring/50 flex min-w-0 flex-1 cursor-pointer items-center gap-1 rounded px-2 py-1 text-left outline-none focus-visible:ring-3 [&_svg:not([class*='size-'])]:size-4"
        onClick={() => onSelect?.(path)}
        type="button"
      >
        {/* Spacer for alignment */}
        <span className="size-4 shrink-0" />
        <FileTreeIcon>{icon ?? <FileIcon className="text-muted-foreground size-4" />}</FileTreeIcon>
        <FileTreeName>{name}</FileTreeName>
      </button>
      {children}
    </div>
  );
}
