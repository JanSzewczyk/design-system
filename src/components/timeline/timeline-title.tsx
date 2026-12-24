import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type TimelineTitleProps = React.ComponentProps<"div"> & {
  /**
   * Renders the single child element with the part's props instead of a `div`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineTitle({ asChild = false, className, ...props }: TimelineTitleProps) {
  const TitlePrimitive = asChild ? Slot.Root : "div";

  return <TitlePrimitive data-slot="timeline-title" {...props} className={cn("text-base font-medium", className)} />;
}
