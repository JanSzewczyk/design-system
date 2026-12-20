import { Label as ReactLabel } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type LabelProps = React.ComponentProps<typeof ReactLabel.Root>;

/**
 * An accessible text label for a form control.
 *
 * @summary Names a form control; clicking it focuses or toggles the control.
 */
export function Label({ className, ...props }: LabelProps) {
  return (
    <ReactLabel.Root
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none",
        "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      data-slot="label"
      {...props}
    />
  );
}
