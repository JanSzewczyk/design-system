import * as React from "react";

import { type AlertVariant } from "~/components/alert/alert.types";
import { cn } from "~/utils";

import { alertVariants } from "./alert.styles";

export type AlertProps = React.ComponentProps<"div"> & {
  /**
   * Visual style of the alert: `default` for information, `destructive` for an error.
   * @default "default"
   */
  variant?: AlertVariant;
};

/**
 * A callout box with an optional icon, a title and a description.
 *
 * @summary Shows a message the user should notice next to the content it concerns, such as an error or a warning.
 */
export function Alert({ className, variant = "default", ...props }: AlertProps) {
  return (
    <div
      className={cn(alertVariants({ variant }), className)}
      data-slot="alert"
      data-variant={variant}
      role="alert"
      {...props}
    />
  );
}
