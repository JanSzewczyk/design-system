import * as React from "react";

import { cn } from "~/utils";

export type FieldGroupProps = React.ComponentProps<"div">;

/** Stacks fields and is the container that `orientation="responsive"` measures. */
export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <div
      className={cn(
        "group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4",
        className
      )}
      data-slot="field-group"
      {...props}
    />
  );
}
