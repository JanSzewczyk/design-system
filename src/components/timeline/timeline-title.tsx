import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type TimelineTitleProps = React.ComponentProps<"div"> & { asChild?: boolean };

export function TimelineTitle({ asChild = false, className, ...props }: TimelineTitleProps) {
  const TitlePrimitive = asChild ? Slot.Root : "div";

  return (
    <TitlePrimitive className={cn("leading-none font-semibold", className)} data-slot="timeline-title" {...props} />
  );
}
