import * as React from "react";

import { cn } from "~/utils";

export type SkeletonProps = React.ComponentProps<"div">;

/**
 * A pulsing placeholder block in the shape of content that is loading.
 *
 * @summary Shows where content will appear while it loads.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div className={cn("bg-muted animate-pulse rounded-md", className)} data-slot="skeleton" {...props} />;
}
