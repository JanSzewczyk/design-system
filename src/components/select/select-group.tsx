import { Select as SelectPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type SelectGroupProps = React.ComponentProps<typeof SelectPrimitive.Group>;

/** Groups related items under a `SelectLabel`. */
export function SelectGroup({ className, ...props }: SelectGroupProps) {
  return <SelectPrimitive.Group className={cn("scroll-my-1", className)} data-slot="select-group" {...props} />;
}
