import { FileIcon } from "lucide-react";
import * as React from "react";
import { Button } from "~/components/button";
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
      className={cn("flex items-center gap-1", className)}
      data-selected={isSelected || undefined}
      data-slot="file-tree-file"
      {...props}
    >
      <Button
        aria-current={isSelected ? "true" : undefined}
        className={cn("min-w-0 flex-1 justify-start font-normal", isSelected && "bg-accent text-accent-foreground")}
        onClick={() => onSelect?.(path)}
        size="sm"
        variant="ghost"
      >
        <FileTreeIcon>{icon ?? <FileIcon className="text-muted-foreground" />}</FileTreeIcon>
        <FileTreeName>{name}</FileTreeName>
      </Button>
      {children}
    </div>
  );
}
