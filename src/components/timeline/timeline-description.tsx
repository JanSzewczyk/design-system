import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type TimelineDescriptionProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineDescription({ asChild = false, className, ...props }: TimelineDescriptionProps) {
  const DescriptionPrimitive = asChild ? Slot.Root : "div";

  return (
    <DescriptionPrimitive
      data-slot="timeline-description"
      {...props}
      className={cn("text-muted-foreground text-sm", className)}
    />
  );
}
