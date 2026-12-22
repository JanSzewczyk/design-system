import { Separator as SeparatorPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type PrimitiveSeparatorProps = React.ComponentProps<typeof SeparatorPrimitive.Root>;

export type SeparatorProps = Omit<PrimitiveSeparatorProps, "asChild" | "decorative" | "orientation"> & {
  /**
   * Renders the single child element with the separator's props and styles instead of a `div`.
   * @default false
   */
  asChild?: PrimitiveSeparatorProps["asChild"];
  /**
   * Hides the line from assistive technology. Set it when the line is only visual and the content reads the same
   * without it.
   * @default false
   */
  decorative?: PrimitiveSeparatorProps["decorative"];
  /**
   * Direction of the line. A vertical line takes its height from a flex parent.
   * @default "horizontal"
   */
  orientation?: PrimitiveSeparatorProps["orientation"];
};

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
