import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import * as React from "react";

import { Button, type ButtonProps } from "~/components/button";
import { cn } from "~/utils";

export type AlertDialogActionProps = React.ComponentProps<typeof AlertDialogPrimitive.Action> & {
  /**
   * Visual style of the button, as on `Button`. Use `error` for a destructive action.
   * @default "default"
   */
  variant?: ButtonProps["variant"];
  /**
   * Height and padding of the button, as on `Button`.
   * @default "default"
   */
  size?: ButtonProps["size"];
};

export function AlertDialogAction({
  className,
  variant = "default",
  size = "default",
  ...props
}: AlertDialogActionProps) {
  return (
    <Button asChild size={size} variant={variant}>
      <AlertDialogPrimitive.Action className={cn(className)} data-slot="alert-dialog-action" {...props} />
    </Button>
  );
}
