import * as React from "react";

import { cn } from "~/utils";

import { fieldVariants } from "./field.styles";
import { type FieldOrientationType } from "./field.types";

export type FieldProps = React.ComponentProps<"div"> & {
  /**
   * How the label and the control are placed: `"vertical"` stacks them, `"horizontal"` puts them side by side,
   * `"responsive"` stacks them until the surrounding `FieldGroup` is wide enough to put them side by side.
   * @default "vertical"
   */
  orientation?: FieldOrientationType | null;
};

/**
 * A wrapper that lays out a form control with its label, description and error message.
 *
 * @summary Builds an accessible form field with consistent spacing and error display.
 */
export function Field({ className, orientation = "vertical", ...props }: FieldProps) {
  return (
    <div
      className={cn(fieldVariants({ orientation }), className)}
      data-orientation={orientation}
      data-slot="field"
      role="group"
      {...props}
    />
  );
}
