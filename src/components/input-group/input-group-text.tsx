import * as React from "react";

import { cn } from "~/utils";

export type InputGroupTextProps = React.ComponentProps<"span">;

export function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      className={cn(
        "text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      data-slot="input-group-text"
      {...props}
    />
  );
}
