import * as React from "react";

import { cn } from "~/utils";

export function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      className={cn("text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words", className)}
      data-slot="breadcrumb-list"
      {...props}
    />
  );
}
