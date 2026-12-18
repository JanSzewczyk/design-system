import * as React from "react";

import { cn } from "~/utils";

export type FileTreeNameProps = React.ComponentProps<"span">;

export function FileTreeName({ className, ...props }: FileTreeNameProps) {
  return <span className={cn("truncate", className)} data-slot="file-tree-name" {...props} />;
}
