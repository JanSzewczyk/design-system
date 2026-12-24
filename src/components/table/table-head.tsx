import * as React from "react";

import { cn } from "~/utils";

export type TableHeadProps = React.ComponentProps<"th">;

export function TableHead({ className, ...props }: TableHeadProps) {
  return (
    <th
      className={cn(
        "text-foreground h-10 px-2 text-start align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pe-0",
        className
      )}
      data-slot="table-head"
      {...props}
    />
  );
}
