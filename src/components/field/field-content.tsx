import * as React from "react";

import { cn } from "~/utils";

export type FieldContentProps = React.ComponentProps<"div">;

/** Groups the label, description and error next to a control. */
export function FieldContent({ className, ...props }: FieldContentProps) {
  return (
    <div
      className={cn("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", className)}
      data-slot="field-content"
      {...props}
    />
  );
}
