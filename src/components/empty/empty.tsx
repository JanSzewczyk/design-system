import * as React from "react";

import { cn } from "~/utils";

export type EmptyProps = React.ComponentProps<"div">;

export function Empty({ className, ...props }: EmptyProps) {
  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-4 rounded border-dashed p-6 text-center text-balance",
        className
      )}
      data-slot="empty"
      {...props}
    />
  );
}
