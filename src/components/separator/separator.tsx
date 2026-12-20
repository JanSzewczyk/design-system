import { Separator as SeparatorPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive.Root>;

/**
 * A horizontal or vertical line between pieces of content.
 *
 * @summary Divides groups of content or menu items.
 */
export function Separator({ className, orientation = "horizontal", decorative = false, ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive.Root
      className={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className
      )}
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      {...props}
    />
  );
}
