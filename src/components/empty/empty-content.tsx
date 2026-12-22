import * as React from "react";

import { cn } from "~/utils";

export type EmptyContentProps = React.ComponentProps<"div">;

export function EmptyContent({ className, ...props }: EmptyContentProps) {
  return (
    <div
      className={cn("flex w-full max-w-sm min-w-0 flex-col items-center gap-2.5 text-sm text-balance", className)}
      data-slot="empty-content"
      {...props}
    />
  );
}
