import { Loader2Icon } from "lucide-react";
import * as React from "react";

import { cn } from "~/utils";

export type SpinnerProps = React.ComponentProps<"svg">;

/**
 * An animated icon that shows a loading state.
 *
 * @summary Shows that something is loading or in progress when its length is unknown.
 */
export function Spinner({ className, ...props }: SpinnerProps) {
  return (
    <Loader2Icon
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      data-slot="spinner"
      role="status"
      {...props}
    />
  );
}
