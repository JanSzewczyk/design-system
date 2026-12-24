import * as React from "react";

import { cn } from "~/utils";

export type BadgeDotProps = React.ComponentProps<"span">;

/**
 * A small dot in the text colour of the badge.
 *
 * @summary Marks a badge with a coloured dot before its label.
 */
export function BadgeDot({ className, ...props }: BadgeDotProps) {
  return (
    <span
      className={cn("size-1.5 rounded-full bg-[currentColor] opacity-75", className)}
      data-slot="badge-dot"
      {...props}
    />
  );
}
