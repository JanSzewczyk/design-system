import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type SelectLabelProps = React.ComponentProps<typeof SelectPrimitive.Label>;

/** Heading of a `SelectGroup`. Cannot be selected. */
export function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <SelectPrimitive.Label
      className={cn("text-muted-foreground px-1.5 py-1 text-xs", className)}
      data-slot="select-label"
      {...props}
    />
  );
}
