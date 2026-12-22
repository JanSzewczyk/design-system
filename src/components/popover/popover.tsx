import { Popover as PopoverPrimitive } from "radix-ui";
import * as React from "react";

type PopoverPrimitiveProps = React.ComponentProps<typeof PopoverPrimitive.Root>;

export type PopoverProps = PopoverPrimitiveProps & {
  /**
   * Whether the popover is open. Use it with `onOpenChange` to control the popover.
   */
  open?: PopoverPrimitiveProps["open"];
  /**
   * Whether the popover is open on first render when you do not control it.
   * @default false
   */
  defaultOpen?: PopoverPrimitiveProps["defaultOpen"];
  /**
   * Called with the new open state when the popover asks to open or close.
   */
  onOpenChange?: PopoverPrimitiveProps["onOpenChange"];
  /**
   * Blocks interaction with the rest of the page, hides it from screen readers and keeps focus inside the popover
   * while it is open.
   * @default false
   */
  modal?: PopoverPrimitiveProps["modal"];
};

/**
 * A floating panel anchored to a trigger and opened by a click.
 *
 * @summary Shows extra content or a small form next to the element it belongs to, without leaving the page.
 */
export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}
