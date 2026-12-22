import { Popover as PopoverPrimitive } from "radix-ui";
import * as React from "react";

export type PopoverAnchorProps = React.ComponentProps<typeof PopoverPrimitive.Anchor> & {
  /**
   * Makes the single child element the anchor instead of wrapping it in a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}
