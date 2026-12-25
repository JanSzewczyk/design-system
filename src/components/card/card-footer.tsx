import * as React from "react";

import { cn } from "~/utils";

export type CardFooterProps = React.ComponentProps<"div">;

export function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      className={cn("border-border bg-muted/50 flex items-center rounded-b border-t p-(--card-spacing)", className)}
      data-slot="card-footer"
      {...props}
    />
  );
}
