import { Label as LabelPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type LabelProps = React.ComponentProps<typeof LabelPrimitive.Root> & {
  /**
   * The `id` of the control this label names. Leave it out when the control is nested inside the label.
   */
  htmlFor?: string;
  /**
   * Renders the single child element with the label's props and styles instead of a `label`.
   * @default false
   */
  asChild?: boolean;
};

/**
 * An accessible text label for a form control.
 *
 * @summary Names a form control; clicking it focuses or toggles the control.
 */
export function Label({ className, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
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
