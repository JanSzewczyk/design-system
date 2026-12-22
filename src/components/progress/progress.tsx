import { Progress as ProgressPrimitive } from "radix-ui";
import * as React from "react";

import { cn } from "~/utils";

type ProgressRootProps = React.ComponentProps<typeof ProgressPrimitive.Root>;

type DocumentedRootProps = "value" | "max" | "getValueLabel" | "asChild";

export type ProgressProps = Omit<ProgressRootProps, DocumentedRootProps> & {
  /**
   * How much is done, from 0 to `max`. Without a value the bar is empty and announced as indeterminate.
   */
  value?: ProgressRootProps["value"];
  /**
   * The value announced as complete. It does not scale the bar, which always draws `value` as a percentage. For another
   * scale, keep the default, pass a percentage as `value` and give the real amounts in `getValueLabel`.
   * @default 100
   */
  max?: ProgressRootProps["max"];
  /**
   * Returns the text screen readers announce for the value. By default, the value as a rounded percentage of `max`.
   */
  getValueLabel?: ProgressRootProps["getValueLabel"];
  /**
   * Not supported: the bar renders its own indicator, so `asChild` merges the track into it and the bar loses its shape.
   * @default false
   */
  asChild?: ProgressRootProps["asChild"];
};

/**
 * A bar that shows how much of a task is done.
 *
 * @summary Shows the progress of a task with a known length, such as an upload.
 */
export function Progress({ className, value, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      className={cn("bg-muted relative flex h-1 w-full items-center overflow-x-hidden rounded", className)}
      data-slot="progress"
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="bg-primary size-full flex-1 transition-all"
        data-slot="progress-indicator"
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}
