import * as React from "react";

import { cn } from "~/utils";

export type EmptyDescriptionProps = React.ComponentProps<"p">;

export function EmptyDescription({ className, ...props }: EmptyDescriptionProps) {
  return (
    <div
      className={cn(
        "text-muted-foreground [&>a:hover]:text-primary text-sm/relaxed [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      data-slot="empty-description"
      {...props}
    />
  );
}
