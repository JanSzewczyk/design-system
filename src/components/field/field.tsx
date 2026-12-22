import { type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "~/utils";

import { fieldVariants } from "./field.styles";

export type FieldProps = React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>;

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
