import * as React from "react";

import { cn } from "~/utils";

export type AlertTitleProps = React.ComponentProps<"div">;

export function AlertTitle({ className, ...props }: AlertTitleProps) {
  return (
    <div
      className={cn(
        "[&_a]:hover:text-foreground font-medium group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3",
        className
      )}
      data-slot="alert-title"
      {...props}
    />
  );
}
