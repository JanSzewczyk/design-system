import * as React from "react";

import { cn } from "~/utils";

export type EmptyProps = React.ComponentProps<"div">;

/**
 * A centred placeholder for a view that has nothing to show yet, with a title, a description and next steps.
 *
 * @summary Shows the empty state of a list, table, search result or page, with what the user can do next.
 */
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
