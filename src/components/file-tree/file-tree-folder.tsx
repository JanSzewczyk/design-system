import { ChevronRightIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
import * as React from "react";
import { Button } from "~/components/button";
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
      className={cn("group/folder", className)}
      data-slot="file-tree-folder"
      disabled={disabled}
      onOpenChange={() => togglePath(path)}
      open={isExpanded}
      {...props}
    >
      <CollapsibleTrigger asChild data-slot="file-tree-folder-trigger">
        <Button
          className="aria-expanded:hover:bg-muted dark:aria-expanded:hover:bg-muted/50 w-full justify-start font-normal aria-expanded:bg-transparent"
          size="sm"
          variant="ghost"
        >
          <ChevronRightIcon className="transition-transform group-data-[state=open]/folder:rotate-90" />
          <FileTreeIcon>
            {isExpanded ? (
              <FolderOpenIcon className="text-muted-foreground" />
            ) : (
              <FolderIcon className="text-muted-foreground" />
            )}
          </FileTreeIcon>
          <FileTreeName>{name}</FileTreeName>
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent data-slot="file-tree-folder-content">
        <div className="ml-4 flex flex-col">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
