import { Progress as ProgressPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

export type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root>;

/**
 * A bar that shows how much of a task is done.
 *
 * @summary Shows the progress of a task with a known length, such as an upload.
 */
export function Progress({ className, value, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      className={cn("bg-primary/20 relative h-2 w-full overflow-hidden rounded", className)}
      data-slot="progress"
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="bg-primary size-full flex-1 transition-all duration-500 ease-in-out"
        data-slot="progress-indicator"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}
