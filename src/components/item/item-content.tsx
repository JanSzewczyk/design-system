import * as React from "react";

import { cn } from "~/utils";

export type ItemContentProps = React.ComponentProps<"div">;

export function ItemContent({ className, ...props }: ItemContentProps) {
  return (
    <div
      className={cn(
        "flex flex-1 flex-col gap-1 group-data-[size=xs]/item:gap-0 [&+[data-slot=item-content]]:flex-none",
        className
      )}
      data-slot="item-content"
      {...props}
    />
  );
}
