import { Popover as PopoverPrimitive } from "radix-ui";
import * as React from "react";

export type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;

/**
 * A floating panel anchored to a trigger and opened by a click.
 *
 * @summary Shows extra content or a small form next to the element it belongs to, without leaving the page.
 */
export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}
