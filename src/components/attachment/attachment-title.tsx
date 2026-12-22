import * as React from "react";

import { cn } from "~/utils";

export type AttachmentTitleProps = React.ComponentProps<"span">;

export function AttachmentTitle({ className, ...props }: AttachmentTitleProps) {
  return (
    <span
      className={cn(
        "block max-w-full min-w-0 truncate font-medium",
        "group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer",
        className
      )}
      data-slot="attachment-title"
      {...props}
    />
  );
}
