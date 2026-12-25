import * as React from "react";

import { cn } from "~/utils";

export type FileTreeActionsProps = React.ComponentProps<"div">;

function stopPropagation(event: React.SyntheticEvent) {
  event.stopPropagation();
}

export function FileTreeActions({ className, ...props }: FileTreeActionsProps) {
  return (
    <div
      className={cn("ml-auto flex shrink-0 items-center gap-1", className)}
      data-slot="file-tree-actions"
      onClick={stopPropagation}
      onKeyDown={stopPropagation}
      role="group"
      {...props}
    />
  );
}
