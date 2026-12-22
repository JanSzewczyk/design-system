import * as React from "react";

import { cn } from "~/utils";

export type AttachmentGroupProps = React.ComponentProps<"div">;

export function AttachmentGroup({ className, ...props }: AttachmentGroupProps) {
  return (
    <div
      className={cn(
        "scroll-fade-x flex min-w-0 snap-x snap-mandatory scroll-px-1 scrollbar-none gap-3 overflow-x-auto overscroll-x-contain py-1",
        "*:data-[slot=attachment]:flex-none *:data-[slot=attachment]:snap-start",
        className
      )}
      data-slot="attachment-group"
      {...props}
    />
  );
}
