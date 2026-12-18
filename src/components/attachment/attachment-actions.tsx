import * as React from "react";

import { cn } from "~/utils";

export type AttachmentActionsProps = React.ComponentProps<"div">;

export function AttachmentActions({ className, ...props }: AttachmentActionsProps) {
  return (
    <div
      className={cn(
        "relative z-20 flex shrink-0 items-center",
        "group-data-[orientation=vertical]/attachment:absolute group-data-[orientation=vertical]/attachment:top-3 group-data-[orientation=vertical]/attachment:right-3 group-data-[orientation=vertical]/attachment:gap-1",
        className
      )}
      data-slot="attachment-actions"
      {...props}
    />
  );
}
