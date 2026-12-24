import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type TimelineHeaderProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineHeader({ asChild = false, className, ...props }: TimelineHeaderProps) {
  const HeaderPrimitive = asChild ? Slot.Root : "div";

  return <HeaderPrimitive data-slot="timeline-header" {...props} className={cn("flex flex-col gap-1", className)} />;
}
