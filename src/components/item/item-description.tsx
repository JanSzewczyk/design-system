import * as React from "react";

import { cn } from "~/utils";

export type ItemDescriptionProps = React.ComponentProps<"p">;

export function ItemDescription({ className, ...props }: ItemDescriptionProps) {
  return (
    <p
      className={cn(
        "text-muted-foreground line-clamp-2 text-start text-sm leading-normal font-normal group-data-[size=xs]/item:text-xs",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      )}
      data-slot="item-description"
      {...props}
    />
  );
}
