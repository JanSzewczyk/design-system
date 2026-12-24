import { Slot } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type BadgeButtonProps = React.ComponentProps<"button"> & {
  /**
   * Renders the single child element with the button's styles instead of a `span`. Pass a native `button`, so the
   * keyboard can reach it.
   * @default false
   */
  asChild?: boolean;
};

/**
 * A small icon button inside a badge.
 *
 * @summary Removes a tag or runs another small action on a badge.
 */
export function BadgeButton({ className, asChild = false, ...props }: BadgeButtonProps) {
  const Comp = asChild ? Slot.Root : "span";
  return (
    <Comp
      className={cn(
        "-me-0.5 inline-flex size-3.5 cursor-pointer items-center justify-center rounded p-0 leading-none opacity-60 transition-all hover:opacity-100 [&>svg]:size-3.5! [&>svg]:opacity-100!",
        className
      )}
      data-slot="badge-button"
      role="button"
      {...props}
    />
  );
}
