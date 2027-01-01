import * as React from "react";
import { cn } from "~/utils";

export type ContributionGraphFooterProps = React.ComponentProps<"div">;

export function ContributionGraphFooter({ className, ...props }: ContributionGraphFooterProps) {
  return (
    <div
      className={cn("flex flex-wrap gap-1 whitespace-nowrap sm:gap-x-4", className)}
      data-slot="contribution-graph-footer"
      {...props}
    />
  );
}
