import { Slot } from "radix-ui";
import * as React from "react";
import { cn } from "~/utils";

export type TimelineTimeProps = React.ComponentProps<"time"> & {
  /**
   * Renders the single child element with the part's props instead of a `time`.
   * @default false
   */
  asChild?: boolean;
};

export function TimelineTime({ asChild = false, className, ...props }: TimelineTimeProps) {
  const TimePrimitive = asChild ? Slot.Root : "time";

  return (
    <TimePrimitive data-slot="timeline-time" {...props} className={cn("text-muted-foreground text-xs", className)} />
  );
}
