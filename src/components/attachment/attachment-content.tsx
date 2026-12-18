import * as React from "react";

import { cn } from "~/utils";

export type AttachmentContentProps = React.ComponentProps<"div">;

export function AttachmentContent({ className, ...props }: AttachmentContentProps) {
  return (
    <div
      className={cn(
        "max-w-full min-w-0 flex-1 leading-tight group-data-[orientation=vertical]/attachment:px-1",
        className
      )}
      data-slot="attachment-content"
      {...props}
    />
  );
}
