import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

import { Button, type ButtonProps } from "~/components/button";
import { cn } from "~/utils";

export type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogPrimitive.Cancel> & {
  /**
   * Visual style of the button, as on `Button`.
   * @default "outline"
   */
  variant?: ButtonProps["variant"];
  /**
   * Height and padding of the button, as on `Button`.
   * @default "default"
   */
  size?: ButtonProps["size"];
};

export function AlertDialogCancel({
  className,
  variant = "outline",
  size = "default",
  ...props
}: AlertDialogCancelProps) {
  return (
    <Button asChild size={size} variant={variant}>
      <AlertDialogPrimitive.Cancel className={cn(className)} data-slot="alert-dialog-cancel" {...props} />
    </Button>
  );
}
