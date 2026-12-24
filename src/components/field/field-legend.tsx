import * as React from "react";

import { cn } from "~/utils";

export type FieldLegendProps = React.ComponentProps<"legend"> & {
  /**
   * Text size: `"legend"` for a section heading, `"label"` to match the size of a `FieldLabel`.
   * @default "legend"
   */
  variant?: "legend" | "label";
};

/** The heading of a `FieldSet`. */
export function FieldLegend({ className, variant = "legend", ...props }: FieldLegendProps) {
  return (
    <legend
      className={cn("mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", className)}
      data-slot="field-legend"
      data-variant={variant}
      {...props}
    />
  );
}
