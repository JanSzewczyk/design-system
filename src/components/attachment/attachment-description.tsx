import * as React from "react";

import { cn } from "~/utils";

export type AttachmentDescriptionProps = React.ComponentProps<"span">;

export function AttachmentDescription({ className, ...props }: AttachmentDescriptionProps) {
  return (
    <span
      className={cn(
        "text-muted-foreground mt-0.5 block max-w-full min-w-0 truncate text-xs",
        "group-data-[state=error]/attachment:text-error-text/80",
        className
      )}
      data-slot="attachment-description"
      {...props}
    />
  );
}
