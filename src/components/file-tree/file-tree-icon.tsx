import * as React from "react";

import { cn } from "~/utils";

export type FileTreeIconProps = React.ComponentProps<"span">;

export function FileTreeIcon({ className, ...props }: FileTreeIconProps) {
  return <span className={cn("shrink-0", className)} data-slot="file-tree-icon" {...props} />;
}
