import { ChevronRightIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import * as React from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "~/components/collapsible";
import { cn } from "~/utils";
import { useFileTreeContext } from "./file-tree.context";
import { FileTreeIcon } from "./file-tree-icon";
import { FileTreeName } from "./file-tree-name";

export type FileTreeFolderProps = Omit<
  React.ComponentProps<typeof Collapsible>,
  "open" | "defaultOpen" | "onOpenChange" | "asChild" | "disabled"
> & {
  /**
   * Stops the user from opening or closing the folder.
   * @default false
   */
  disabled?: boolean;
  /**
   * Unique path of the folder. The tree uses it to track whether the folder is open.
   */
  path: string;
  /**
   * Name shown next to the folder icon.
   */
  name: string;
};

export function FileTreeFolder({ path, name, disabled = false, className, children, ...props }: FileTreeFolderProps) {
  const { expandedPaths, togglePath } = useFileTreeContext("FileTreeFolder");
  const isExpanded = expandedPaths.has(path);

  return (
    <Collapsible
      className={className}
      data-slot="file-tree-folder"
      disabled={disabled}
      onOpenChange={() => togglePath(path)}
      open={isExpanded}
      {...props}
    >
      <CollapsibleTrigger asChild data-slot="file-tree-folder-trigger">
        <button
          className="hover:bg-muted/50 focus-visible:ring-ring/50 flex w-full cursor-pointer items-center gap-1 rounded px-2 py-1 text-left transition-colors outline-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50"
          type="button"
        >
          <ChevronRightIcon
            className={cn("text-muted-foreground size-4 shrink-0 transition-transform", isExpanded && "rotate-90")}
          />
          <FileTreeIcon>
            {isExpanded ? (
              <FolderOpenIcon className="text-primary-text size-4" />
            ) : (
              <FolderIcon className="text-primary-text size-4" />
            )}
          </FileTreeIcon>
          <FileTreeName>{name}</FileTreeName>
        </button>
      </CollapsibleTrigger>
      <CollapsibleContent data-slot="file-tree-folder-content">
        <div className="ml-4 border-l pl-2">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
