import * as React from "react";

import { cn } from "~/utils";

export type ItemTitleProps = React.ComponentProps<"div">;

export function ItemTitle({ className, ...props }: ItemTitleProps) {
  return (
    <div
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-snug font-medium underline-offset-4",
        className
      )}
      data-slot="item-title"
      {...props}
    />
  );
}
