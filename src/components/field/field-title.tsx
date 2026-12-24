import * as React from "react";

import { cn } from "~/utils";

export type FieldTitleProps = React.ComponentProps<"div">;

/** Text styled as a label, for the title of a choice card or of a control that a `label` cannot name. */
export function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <div
      className={cn(
        "flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled=true]/field:opacity-50",
        className
      )}
      data-slot="field-label"
      {...props}
    />
  );
}
