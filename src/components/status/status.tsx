import { Slot } from "radix-ui";
import * as React from "react";
import { statusVariants } from "~/components/status/status.styles";
import { type StatusVariant } from "~/components/status/status.types";
import { cn } from "~/utils";

export type StatusProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the status styles instead of a `div`.
   * @default false
   */
  asChild?: boolean;
  /**
   * Colour of the pill and its indicator: neutral `default`, or `primary`, `success`, `warning` and `error`.
   * @default "default"
   */
  variant?: StatusVariant;
};

/**
 * A pill with a coloured indicator dot and a label.
 *
 * @summary Shows the state of a system, a service or a process, such as online or failed.
 */
export function Status({ className, variant = "default", asChild, ...rootProps }: StatusProps) {
  const RootPrimitive = asChild ? Slot.Root : "div";

  return (
    <RootPrimitive
      data-slot="status"
      data-variant={variant}
      {...rootProps}
      className={cn(statusVariants({ variant }), className)}
    />
  );
}
